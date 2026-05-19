/*
  # Fix "Database error saving new user" on signup

  ## Problem
  The `handle_new_user` trigger inserts into `profiles` using the username from
  `raw_user_meta_data`. If that username is already taken (unique constraint on
  `profiles.username`), the INSERT throws an unhandled exception which propagates
  back to the Supabase auth layer as "Database error saving new user" (HTTP 500).

  ## Changes
  - Rewrites `handle_new_user` to:
    1. Try inserting with the requested username first.
    2. On any unique-violation (username collision) retry up to 5 times by
       appending a random 4-digit suffix: e.g. `xProKillz_4821`.
    3. Wraps everything in an outer EXCEPTION WHEN OTHERS block so a profile
       insertion failure never prevents the auth user from being created.
  - No table or policy changes — schema is unchanged.
*/

CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  base_username text;
  final_username text;
  attempt       int := 0;
BEGIN
  -- Derive base username: prefer explicit metadata value, fall back to email prefix
  base_username := COALESCE(
    NULLIF(trim(new.raw_user_meta_data->>'username'), ''),
    split_part(new.email, '@', 1)
  );

  -- Sanitise: keep only alphanumeric + underscore, limit to 30 chars
  base_username := regexp_replace(base_username, '[^a-zA-Z0-9_]', '', 'g');
  base_username := left(base_username, 30);

  -- Fallback in case sanitisation produces an empty string
  IF base_username = '' THEN
    base_username := 'player';
  END IF;

  final_username := base_username;

  LOOP
    BEGIN
      INSERT INTO public.profiles (id, username, avatar_url)
      VALUES (
        new.id,
        final_username,
        COALESCE(new.raw_user_meta_data->>'avatar_url', '')
      );
      -- Success — exit the loop
      EXIT;
    EXCEPTION
      WHEN unique_violation THEN
        attempt := attempt + 1;
        IF attempt > 5 THEN
          -- Give up on a nice name; use user-id suffix which is guaranteed unique
          final_username := base_username || '_' || substr(new.id::text, 1, 8);
          BEGIN
            INSERT INTO public.profiles (id, username, avatar_url)
            VALUES (new.id, final_username, COALESCE(new.raw_user_meta_data->>'avatar_url', ''));
          EXCEPTION WHEN OTHERS THEN
            -- Profile creation failed entirely; still allow auth user to be created
            NULL;
          END;
          EXIT;
        END IF;
        -- Append a random 4-digit number and retry
        final_username := base_username || '_' || lpad((floor(random() * 9000) + 1000)::text, 4, '0');
      WHEN OTHERS THEN
        -- Any other error: don't block auth signup
        EXIT;
    END;
  END LOOP;

  RETURN new;
END;
$$;

-- Re-attach trigger (idempotent)
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
