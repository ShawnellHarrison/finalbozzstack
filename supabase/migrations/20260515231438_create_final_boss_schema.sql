/*
  # Final Boss - Complete Schema

  ## Tables Created:
  1. profiles - User profiles with monetization settings and social links
  2. clips - Gaming clips with stats (upvotes, wins, losses, streak, power_level)
  3. battles - Clip vs clip battles with voting
  4. upvotes - Clip upvotes (one per user per clip, unique constraint)
  5. meme_comments - Meme-only reactions on clips
  6. awards - Awards given to clips by users
  7. saves - Saved clips per user
  8. battle_votes - Votes cast in battles (one per user per battle)

  ## Security:
  - RLS enabled on all tables
  - Public read for clips, battles, profiles, awards, meme_comments
  - Write restricted to authenticated users on their own data
  - Auto-create profile trigger on new auth user signup

  ## Indexes:
  - clips: user_id, created_at, upvotes
  - battles: creator_id, created_at
  - upvotes: clip_id
  - awards: clip_id
  - meme_comments: clip_id
*/

-- PROFILES TABLE
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username text UNIQUE NOT NULL,
  avatar_url text DEFAULT '',
  bio text DEFAULT '',
  creator_monetized boolean DEFAULT false,
  subscription_status text DEFAULT 'inactive',
  stripe_customer_id text DEFAULT '',
  support_cashapp text DEFAULT '',
  support_venmo text DEFAULT '',
  support_paypal text DEFAULT '',
  support_stripe_link text DEFAULT '',
  support_kofi text DEFAULT '',
  support_buymeacoffee text DEFAULT '',
  support_patreon text DEFAULT '',
  support_twitch text DEFAULT '',
  support_youtube text DEFAULT '',
  support_tiktok text DEFAULT '',
  support_linktree text DEFAULT '',
  support_beacons text DEFAULT '',
  support_merch text DEFAULT '',
  support_website text DEFAULT '',
  total_wins integer DEFAULT 0,
  total_clips integer DEFAULT 0,
  power_level integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by everyone"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- CLIPS TABLE
CREATE TABLE IF NOT EXISTS clips (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  video_url text NOT NULL,
  thumbnail_url text DEFAULT '',
  title text NOT NULL,
  description text DEFAULT '',
  game text DEFAULT '',
  upvotes integer DEFAULT 0,
  wins integer DEFAULT 0,
  losses integer DEFAULT 0,
  streak integer DEFAULT 0,
  power_level integer DEFAULT 0,
  award_count integer DEFAULT 0,
  view_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE clips ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Clips are viewable by everyone"
  ON clips FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can insert clips"
  ON clips FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own clips"
  ON clips FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own clips"
  ON clips FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- BATTLES TABLE
CREATE TABLE IF NOT EXISTS battles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  creator_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  battle_title text NOT NULL,
  clip_a_id uuid REFERENCES clips(id) ON DELETE CASCADE NOT NULL,
  clip_b_id uuid REFERENCES clips(id) ON DELETE CASCADE NOT NULL,
  votes_a integer DEFAULT 0,
  votes_b integer DEFAULT 0,
  winner_clip_id uuid REFERENCES clips(id),
  battle_status text DEFAULT 'active',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE battles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Battles are viewable by everyone"
  ON battles FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can create battles"
  ON battles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = creator_id);

CREATE POLICY "Battle creator can update battles"
  ON battles FOR UPDATE
  TO authenticated
  USING (auth.uid() = creator_id);

-- UPVOTES TABLE
CREATE TABLE IF NOT EXISTS upvotes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  clip_id uuid REFERENCES clips(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(clip_id, user_id)
);

ALTER TABLE upvotes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Upvotes are viewable by everyone"
  ON upvotes FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can upvote"
  ON upvotes FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can remove own upvotes"
  ON upvotes FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- MEME COMMENTS TABLE
CREATE TABLE IF NOT EXISTS meme_comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  clip_id uuid REFERENCES clips(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  meme_type text NOT NULL,
  meme_image text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE meme_comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Meme comments are viewable by everyone"
  ON meme_comments FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can add meme comments"
  ON meme_comments FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own meme comments"
  ON meme_comments FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- AWARDS TABLE
CREATE TABLE IF NOT EXISTS awards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  clip_id uuid REFERENCES clips(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  award_name text NOT NULL,
  rarity text DEFAULT 'common',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE awards ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Awards are viewable by everyone"
  ON awards FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can give awards"
  ON awards FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- SAVES TABLE
CREATE TABLE IF NOT EXISTS saves (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  clip_id uuid REFERENCES clips(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(clip_id, user_id)
);

ALTER TABLE saves ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own saves"
  ON saves FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Authenticated users can save clips"
  ON saves FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can remove own saves"
  ON saves FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- BATTLE VOTES TABLE
CREATE TABLE IF NOT EXISTS battle_votes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  battle_id uuid REFERENCES battles(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  voted_for_clip_id uuid REFERENCES clips(id) NOT NULL,
  vote_category text DEFAULT 'winner',
  created_at timestamptz DEFAULT now(),
  UNIQUE(battle_id, user_id)
);

ALTER TABLE battle_votes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Battle votes viewable by everyone"
  ON battle_votes FOR SELECT
  USING (true);

CREATE POLICY "Authenticated users can vote in battles"
  ON battle_votes FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS clips_user_id_idx ON clips(user_id);
CREATE INDEX IF NOT EXISTS clips_created_at_idx ON clips(created_at DESC);
CREATE INDEX IF NOT EXISTS clips_upvotes_idx ON clips(upvotes DESC);
CREATE INDEX IF NOT EXISTS battles_creator_id_idx ON battles(creator_id);
CREATE INDEX IF NOT EXISTS battles_created_at_idx ON battles(created_at DESC);
CREATE INDEX IF NOT EXISTS upvotes_clip_id_idx ON upvotes(clip_id);
CREATE INDEX IF NOT EXISTS awards_clip_id_idx ON awards(clip_id);
CREATE INDEX IF NOT EXISTS meme_comments_clip_id_idx ON meme_comments(clip_id);

-- Function to auto-create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO profiles (id, username, avatar_url)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)),
    COALESCE(new.raw_user_meta_data->>'avatar_url', '')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
