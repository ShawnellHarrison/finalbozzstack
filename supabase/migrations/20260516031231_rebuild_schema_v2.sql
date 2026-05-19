create extension if not exists "pgcrypto";

-- PROFILES
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  avatar_url text,
  bio text,

  creator_monetized boolean default false,
  monetization_plan text default 'free',
  subscription_status text default 'inactive',
  stripe_customer_id text,

  support_cashapp text,
  support_venmo text,
  support_paypal text,
  support_stripe_link text,
  support_kofi text,
  support_buymeacoffee text,
  support_patreon text,
  support_twitch text,
  support_youtube text,
  support_tiktok text,
  support_linktree text,
  support_beacons text,
  support_merch text,
  support_website text,

  created_at timestamptz default now()
);

-- CLIPS
create table if not exists public.clips (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,

  video_url text not null,
  thumbnail_url text,
  title text not null,
  description text,
  game text,

  -- Shorts-style video rules
  duration_seconds int not null default 0 check (duration_seconds <= 60),
  video_width int,
  video_height int,
  aspect_ratio text default '9:16',
  is_vertical boolean default true,

  -- Engagement
  upvotes int default 0,
  saves_count int default 0,
  meme_count int default 0,
  shares_count int default 0,

  -- Competition
  wins int default 0,
  losses int default 0,
  streak int default 0,
  power_level int default 0,
  award_count int default 0,
  view_count int default 0,

  clip_status text default 'active',
  created_at timestamptz default now()
);

-- UPVOTES
create table if not exists public.upvotes (
  id uuid primary key default gen_random_uuid(),
  clip_id uuid references public.clips(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  created_at timestamptz default now(),
  unique (clip_id, user_id)
);

-- MEME-ONLY COMMENTS
create table if not exists public.meme_comments (
  id uuid primary key default gen_random_uuid(),
  clip_id uuid references public.clips(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  meme_type text not null,
  meme_image text,
  created_at timestamptz default now()
);

-- SAVES
create table if not exists public.saves (
  id uuid primary key default gen_random_uuid(),
  clip_id uuid references public.clips(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  created_at timestamptz default now(),
  unique (clip_id, user_id)
);

-- BATTLES
create table if not exists public.battles (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid references public.profiles(id) on delete set null,
  battle_title text,
  clip_a_id uuid references public.clips(id) on delete cascade,
  clip_b_id uuid references public.clips(id) on delete cascade,
  votes_a int default 0,
  votes_b int default 0,
  winner_clip_id uuid references public.clips(id) on delete set null,
  battle_status text default 'active',
  created_at timestamptz default now()
);

-- BATTLE VOTES
create table if not exists public.battle_votes (
  id uuid primary key default gen_random_uuid(),
  battle_id uuid references public.battles(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  voted_clip_id uuid references public.clips(id) on delete cascade,
  created_at timestamptz default now(),
  unique (battle_id, user_id)
);

-- AWARDS
create table if not exists public.awards (
  id uuid primary key default gen_random_uuid(),
  clip_id uuid references public.clips(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  award_name text not null,
  rarity text default 'common',
  created_at timestamptz default now()
);

-- SHARES
create table if not exists public.shares (
  id uuid primary key default gen_random_uuid(),
  clip_id uuid references public.clips(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete set null,
  platform text,
  created_at timestamptz default now()
);

-- RLS
alter table public.profiles enable row level security;
alter table public.clips enable row level security;
alter table public.upvotes enable row level security;
alter table public.meme_comments enable row level security;
alter table public.saves enable row level security;
alter table public.battles enable row level security;
alter table public.battle_votes enable row level security;
alter table public.awards enable row level security;
alter table public.shares enable row level security;

-- POLICIES (drop existing before recreating to keep idempotent)
do $$ begin
  drop policy if exists "Public read profiles" on public.profiles;
  drop policy if exists "Users insert own profile" on public.profiles;
  drop policy if exists "Users update own profile" on public.profiles;
  drop policy if exists "Public read clips" on public.clips;
  drop policy if exists "Users insert own clips" on public.clips;
  drop policy if exists "Users update own clips" on public.clips;
  drop policy if exists "Public read upvotes" on public.upvotes;
  drop policy if exists "Users insert own upvotes" on public.upvotes;
  drop policy if exists "Users delete own upvotes" on public.upvotes;
  drop policy if exists "Public read memes" on public.meme_comments;
  drop policy if exists "Users insert own memes" on public.meme_comments;
  drop policy if exists "Users delete own memes" on public.meme_comments;
  drop policy if exists "Users manage own saves" on public.saves;
  drop policy if exists "Public read battles" on public.battles;
  drop policy if exists "Users create battles" on public.battles;
  drop policy if exists "Battle creator updates battle" on public.battles;
  drop policy if exists "Public read battle votes" on public.battle_votes;
  drop policy if exists "Users vote in battles" on public.battle_votes;
  drop policy if exists "Public read awards" on public.awards;
  drop policy if exists "Users read shares" on public.shares;
  drop policy if exists "Users insert shares" on public.shares;
  -- legacy policy names from v1 migration
  drop policy if exists "Public profiles are viewable by everyone" on public.profiles;
  drop policy if exists "Users can insert own profile" on public.profiles;
  drop policy if exists "Users can update own profile" on public.profiles;
  drop policy if exists "Clips are viewable by everyone" on public.clips;
  drop policy if exists "Authenticated users can insert clips" on public.clips;
  drop policy if exists "Users can update own clips" on public.clips;
  drop policy if exists "Users can delete own clips" on public.clips;
  drop policy if exists "Upvotes are viewable by everyone" on public.upvotes;
  drop policy if exists "Authenticated users can upvote" on public.upvotes;
  drop policy if exists "Users can remove own upvotes" on public.upvotes;
  drop policy if exists "Meme comments are viewable by everyone" on public.meme_comments;
  drop policy if exists "Authenticated users can add meme comments" on public.meme_comments;
  drop policy if exists "Users can delete own meme comments" on public.meme_comments;
  drop policy if exists "Users can view own saves" on public.saves;
  drop policy if exists "Authenticated users can save clips" on public.saves;
  drop policy if exists "Users can remove own saves" on public.saves;
  drop policy if exists "Battles are viewable by everyone" on public.battles;
  drop policy if exists "Authenticated users can create battles" on public.battles;
  drop policy if exists "Battle creator can update battles" on public.battles;
  drop policy if exists "Battle votes viewable by everyone" on public.battle_votes;
  drop policy if exists "Authenticated users can vote in battles" on public.battle_votes;
  drop policy if exists "Awards are viewable by everyone" on public.awards;
  drop policy if exists "Authenticated users can give awards" on public.awards;
end $$;

create policy "Public read profiles" on public.profiles
  for select using (true);

create policy "Users insert own profile" on public.profiles
  for insert with check (auth.uid() = id);

create policy "Users update own profile" on public.profiles
  for update using (auth.uid() = id);

create policy "Public read clips" on public.clips
  for select using (true);

create policy "Users insert own clips" on public.clips
  for insert with check (auth.uid() = user_id);

create policy "Users update own clips" on public.clips
  for update using (auth.uid() = user_id);

create policy "Users delete own clips" on public.clips
  for delete using (auth.uid() = user_id);

create policy "Public read upvotes" on public.upvotes
  for select using (true);

create policy "Users insert own upvotes" on public.upvotes
  for insert with check (auth.uid() = user_id);

create policy "Users delete own upvotes" on public.upvotes
  for delete using (auth.uid() = user_id);

create policy "Public read memes" on public.meme_comments
  for select using (true);

create policy "Users insert own memes" on public.meme_comments
  for insert with check (auth.uid() = user_id);

create policy "Users delete own memes" on public.meme_comments
  for delete using (auth.uid() = user_id);

create policy "Users read own saves" on public.saves
  for select using (auth.uid() = user_id);

create policy "Users insert own saves" on public.saves
  for insert with check (auth.uid() = user_id);

create policy "Users delete own saves" on public.saves
  for delete using (auth.uid() = user_id);

create policy "Public read battles" on public.battles
  for select using (true);

create policy "Users create battles" on public.battles
  for insert with check (auth.uid() = creator_id);

create policy "Battle creator updates battle" on public.battles
  for update using (auth.uid() = creator_id);

create policy "Public read battle votes" on public.battle_votes
  for select using (true);

create policy "Users vote in battles" on public.battle_votes
  for insert with check (auth.uid() = user_id);

create policy "Public read awards" on public.awards
  for select using (true);

create policy "Users give awards" on public.awards
  for insert with check (auth.uid() = user_id);

create policy "Public read shares" on public.shares
  for select using (true);

create policy "Users insert shares" on public.shares
  for insert with check (auth.uid() = user_id or user_id is null);

-- INDEXES
create index if not exists clips_user_id_idx on public.clips(user_id);
create index if not exists clips_game_idx on public.clips(game);
create index if not exists clips_upvotes_idx on public.clips(upvotes desc);
create index if not exists clips_created_at_idx on public.clips(created_at desc);
create index if not exists battles_status_idx on public.battles(battle_status);
create index if not exists awards_clip_id_idx on public.awards(clip_id);
create index if not exists upvotes_clip_id_idx on public.upvotes(clip_id);
create index if not exists meme_comments_clip_id_idx on public.meme_comments(clip_id);

-- AUTO-CREATE PROFILE ON SIGNUP
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  base_username text;
  final_username text;
  attempt int := 0;
begin
  base_username := coalesce(
    nullif(trim(new.raw_user_meta_data->>'username'), ''),
    'player_' || substr(new.id::text, 1, 8)
  );
  base_username := regexp_replace(base_username, '[^a-zA-Z0-9_]', '', 'g');
  base_username := left(base_username, 30);
  if base_username = '' then
    base_username := 'player_' || substr(new.id::text, 1, 8);
  end if;

  final_username := base_username;

  loop
    begin
      insert into public.profiles (id, username)
      values (new.id, final_username)
      on conflict (id) do nothing;
      exit;
    exception
      when unique_violation then
        attempt := attempt + 1;
        if attempt > 5 then
          final_username := base_username || '_' || substr(new.id::text, 1, 8);
          begin
            insert into public.profiles (id, username)
            values (new.id, final_username)
            on conflict (id) do nothing;
          exception when others then
            null;
          end;
          exit;
        end if;
        final_username := base_username || '_' || lpad((floor(random() * 9000) + 1000)::text, 4, '0');
      when others then
        exit;
    end;
  end loop;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
