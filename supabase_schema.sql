-- Purrtal Box MVP Supabase schema (three chapter digits plus configured opening digit; secret Zilean epilogue)
-- Fresh-install proposal, not a migration for an existing database.
-- zilean_scanned unlocks the secret portal after all three main completions.
-- zilean_answered records the solved final count question.
-- zilean_final_complete records completion of the remaining final dialogue.

create table if not exists game_state (
  id bigint primary key generated always as identity,
  game_key text unique not null,
  zilean_scanned boolean not null default false,
  yuumi_complete boolean not null default false,
  morgana_complete boolean not null default false,
  lux_complete boolean not null default false,
  zilean_answered boolean not null default false,
  zilean_final_complete boolean not null default false,
  yuumi_digit int,
  morgana_digit int,
  lux_digit int,
  updated_at timestamptz not null default now()
);

create table if not exists game_events (
  id bigint primary key generated always as identity,
  game_key text not null,
  event_type text not null,
  metadata jsonb,
  created_at timestamptz not null default now()
);

-- Suggested initial row:
-- insert into game_state (game_key) values ('purrtal-box-01');

-- The Next.js server uses the service role. Browsers have no direct table access.
alter table game_state enable row level security;
alter table game_events enable row level security;
revoke all on game_state from anon, authenticated;
revoke all on game_events from anon, authenticated;

-- Set the three real digits on the singleton row before going live.
-- This schema intentionally does not provide invented production digits.
