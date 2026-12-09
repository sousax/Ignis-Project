-- Esquema do Supabase. RLS ligado e sem policy: só a service role (servidor) grava e lê.

create table ignis_interests (
  email text not null,
  piece_slug text not null,
  size text not null,
  created_at timestamptz not null default now(),
  primary key (email, piece_slug)
);

create table ignis_waitlist (
  email text primary key,
  created_at timestamptz not null default now()
);

alter table ignis_interests enable row level security;
alter table ignis_waitlist enable row level security;
