-- Enable RLS (Row Level Security)
alter table if exists "public"."emissions" enable row level security;
alter table if exists "public"."conversion_factors" enable row level security;
alter table if exists "public"."user_profiles" enable row level security;

-- Create tables
create table if not exists "public"."emissions" (
    "id" uuid default gen_random_uuid() primary key,
    "user_id" uuid references auth.users(id) on delete cascade not null,
    "month" text not null,
    "value" numeric not null,
    "timestamp" timestamptz default now() not null,
    created_at timestamptz default now() not null
);

create table if not exists "public"."conversion_factors" (
    "id" uuid default gen_random_uuid() primary key,
    "level1" text not null,
    "level2" text not null,
    "level3" text,
    "level4" text,
    "uom_value" text not null,
    "conversion_factor" numeric not null,
    "description" text not null,
    created_at timestamptz default now() not null
);

create table if not exists "public"."user_profiles" (
    "id" uuid default gen_random_uuid() primary key,
    "user_id" uuid references auth.users(id) on delete cascade not null unique,
    "company_name" text not null,
    "industry" text,
    created_at timestamptz default now() not null
);

-- Create RLS policies
create policy "Users can view their own emissions"
    on emissions for select
    using (auth.uid() = user_id);

create policy "Users can insert their own emissions"
    on emissions for insert
    with check (auth.uid() = user_id);

create policy "Users can update their own emissions"
    on emissions for update
    using (auth.uid() = user_id);

create policy "Users can delete their own emissions"
    on emissions for delete
    using (auth.uid() = user_id);

create policy "Anyone can view conversion factors"
    on conversion_factors for select
    to authenticated
    using (true);

create policy "Users can view their own profile"
    on user_profiles for select
    using (auth.uid() = user_id);

create policy "Users can update their own profile"
    on user_profiles for update
    using (auth.uid() = user_id);

-- Create indexes
create index if not exists emissions_user_id_idx on emissions(user_id);
create index if not exists emissions_timestamp_idx on emissions(timestamp);
create index if not exists conversion_factors_level1_idx on conversion_factors(level1);
create index if not exists user_profiles_user_id_idx on user_profiles(user_id);