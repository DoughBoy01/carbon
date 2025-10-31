-- Create BEIS factors table with lowercase column names
create table if not exists "public"."beis_factors" (
    "uid" uuid default gen_random_uuid() primary key,
    "Scope" text not null,
    "category" text not null,
    "subcategory" text not null,
    "activity" text not null,
    "unit" text not null,
    "conversion_factor" numeric not null,
    "description" text,
    created_at timestamptz default now() not null
);

-- Enable RLS
alter table if exists "public"."beis_factors" enable row level security;

-- Create policy for read access
create policy "Anyone can view BEIS factors"
    on beis_factors for select
    to authenticated
    using (true);

-- Create indexes
create index if not exists beis_factors_scope_idx on beis_factors("Scope");
create index if not exists beis_factors_category_idx on beis_factors(category);