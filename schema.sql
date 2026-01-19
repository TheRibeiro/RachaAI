-- Criar tabela profiles (perfis)
create table public.profiles (
  id uuid references auth.users not null primary key,
  username text unique,
  pix_key text,
  updated_at timestamp with time zone,
  
  constraint username_length check (char_length(username) >= 3)
);

-- Habilitar Row Level Security (RLS)
alter table public.profiles enable row level security;

-- Criar políticas para profiles
create policy "Perfis públicos são visíveis por todos."
  on profiles for select
  using ( true );

create policy "Usuários podem inserir seu próprio perfil."
  on profiles for insert
  with check ( auth.uid() = id );

create policy "Usuários podem atualizar seu próprio perfil."
  on profiles for update
  using ( auth.uid() = id );

-- Criar tabela groups (grupos)
create table public.groups (
  id uuid default gen_random_uuid() primary key,
  owner_id uuid references public.profiles(id) not null,
  service_name text not null,
  total_value numeric not null,
  slots integer not null,
  payment_day integer not null,
  
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Habilitar RLS para groups
alter table public.groups enable row level security;

create policy "Grupos são visíveis por todos."
  on groups for select
  using ( true );

create policy "Usuários podem criar grupos."
  on groups for insert
  with check ( auth.uid() = owner_id );

-- Criar tabela memberships (membros)
create table public.memberships (
  id uuid default gen_random_uuid() primary key,
  group_id uuid references public.groups(id) not null,
  user_id uuid references public.profiles(id),
  status text check (status in ('pending', 'paid')) default 'pending',
  invite_link text,
  
  joined_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Habilitar RLS para memberships
alter table public.memberships enable row level security;

create policy "Membros são visíveis por todos"
    on memberships for select
    using ( true );

create policy "Usuários podem entrar em grupos"
    on memberships for insert
    with check ( auth.uid() = user_id );
