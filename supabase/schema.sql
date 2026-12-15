-- Chạy file này trong Supabase › SQL Editor một lần khi tạo dự án.

create table if not exists guests (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  grp text not null check (grp in ('gia-dinh','ho-hang','thay-co','anh-chi','ban-be','em')),
  display_name text not null,
  recipient text not null,
  self text not null,
  message text default '',
  invitation text default '',
  party_size int default 1,
  status text default 'moi',
  views int default 0,
  created_at timestamptz default now()
);

create table if not exists rsvps (
  id uuid primary key default gen_random_uuid(),
  guest_id uuid references guests(id) on delete set null,
  guest_name text not null,
  attending boolean not null,
  people int default 1,
  note text default '',
  created_at timestamptz default now()
);

create table if not exists wishes (
  id uuid primary key default gen_random_uuid(),
  guest_id uuid references guests(id) on delete set null,
  name text not null,
  message text not null,
  hidden boolean default false,
  created_at timestamptz default now()
);

create table if not exists settings (
  key text primary key,
  value jsonb not null
);

create or replace function add_view(guest_id uuid) returns void
language sql as $$ update guests set views = views + 1 where id = guest_id $$;

-- Chỉ máy chủ (khoá service role) được đọc/ghi. Trình duyệt không truy cập trực tiếp.
alter table guests enable row level security;
alter table rsvps enable row level security;
alter table settings enable row level security;
alter table wishes enable row level security;

-- Cấp quyền cho khoá máy chủ (secret / service_role).
-- Dự án Supabase mới không tự cấp quyền trên bảng cho các vai trò API.
grant usage on schema public to service_role;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
grant execute on function add_view(uuid) to service_role;

-- Nâng cấp (chạy nếu bảng guests đã tạo từ bản cũ): thêm nhóm "anh-chi" và "em".
alter table guests drop constraint if exists guests_grp_check;
alter table guests add constraint guests_grp_check
  check (grp in ('gia-dinh','ho-hang','thay-co','anh-chi','ban-be','em'));

-- Nâng cấp: lưu bút (chạy được nhiều lần, không ảnh hưởng dữ liệu cũ).
create table if not exists wishes (
  id uuid primary key default gen_random_uuid(),
  guest_id uuid references guests(id) on delete set null,
  name text not null,
  message text not null,
  hidden boolean default false,
  created_at timestamptz default now()
);
alter table wishes enable row level security;
grant all on table wishes to service_role;
