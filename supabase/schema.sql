create table if not exists public.site_content (
  id text primary key,
  content jsonb not null,
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.blogs (
  slug text primary key,
  title text not null,
  excerpt text not null,
  category text not null,
  read_time text not null,
  published_at date not null,
  cover_image text not null,
  content text not null,
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists blogs_published_at_idx on public.blogs (published_at desc);

create table if not exists public.waitlist (
  id text primary key,
  name text not null,
  email text not null unique,
  message text not null default '',
  created_at timestamptz not null,
  ip_hash text not null
);

create index if not exists waitlist_created_at_idx on public.waitlist (created_at desc);

create table if not exists public.admin_config (
  id text primary key,
  installed boolean not null default false,
  email text not null default '',
  password_hash text not null default '',
  storage_mode text not null default 'supabase' check (storage_mode in ('json', 'supabase')),
  created_at timestamptz,
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.admin_sessions (
  token_hash text primary key,
  created_at timestamptz not null,
  expires_at timestamptz not null
);

create index if not exists admin_sessions_expires_at_idx on public.admin_sessions (expires_at);

insert into storage.buckets (id, name, public)
values ('uploads', 'uploads', true)
on conflict (id) do update set public = excluded.public;
