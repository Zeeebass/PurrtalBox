-- Run this once on an existing Purrtal Box database.
-- Fresh installations already include this column in supabase_schema.sql.
alter table game_state
  add column if not exists zilean_answered boolean not null default false;
