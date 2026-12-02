-- ============================================================
-- The Sarvottam Restaurant — Supabase Database Setup
-- Run this script in your Supabase project's SQL Editor.
-- ============================================================

-- 1. Create tables
create table if not exists public.admins (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  created_at timestamptz default now()
);

create table if not exists public.site_offer (
  id integer primary key default 1 check (id = 1),
  is_active boolean default false,
  title text default 'Special Offer',
  title_mr text default 'ખાસ ઓફર',
  discount_percent numeric default 10,
  banner_text text default 'Enjoy 10% off on all dine-in orders today at The Sarvottam Restaurant, Godadara!',
  banner_text_mr text default 'ધ સર્વોત્તમ રેસ્ટોરન્ટ, ગોડાદરા ખાતે આજે બધા ડાઇન-ઇન ઓર્ડર પર ૧૦% ડિસ્કાઉન્ટ!',
  updated_at timestamptz default now()
);

insert into public.site_offer (id, is_active, title, title_mr, discount_percent, banner_text, banner_text_mr)
values (
  1,
  false,
  'Special Offer',
  'ખાસ ઓફર',
  10,
  'Enjoy 10% off on all dine-in orders today at The Sarvottam Restaurant, Godadara!',
  'ધ સર્વોત્તમ રેસ્ટોરન્ટ, ગોડાદરા ખાતે આજે બધા ડાઇન-ઇન ઓર્ડર પર ૧૦% ડિસ્કાઉન્ટ!'
)
on conflict (id) do nothing;

create table if not exists public.menu_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  name_mr text,
  category text not null,
  gravy text, -- 'R', 'B', or 'G'
  description text,
  description_mr text,
  price numeric,
  discount_percent numeric default 0,
  image_url text,
  is_available boolean default true,
  is_featured boolean default false,
  is_sample boolean default false,
  sort_order integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists idx_menu_items_category on public.menu_items(category);
create index if not exists idx_menu_items_available on public.menu_items(is_available);

-- 2. Row Level Security (RLS)
alter table public.admins enable row level security;
alter table public.site_offer enable row level security;
alter table public.menu_items enable row level security;

create policy "Admins can view their own record"
  on public.admins for select
  using (auth.uid() = id);

create policy "Anyone can read site offer"
  on public.site_offer for select
  using (true);

create policy "Admins can update site offer"
  on public.site_offer for all
  using (auth.uid() in (select id from public.admins))
  with check (auth.uid() in (select id from public.admins));

create policy "Anyone can read menu items"
  on public.menu_items for select
  using (true);

create policy "Admins can insert menu items"
  on public.menu_items for insert
  with check (auth.uid() in (select id from public.admins));

create policy "Admins can update menu items"
  on public.menu_items for update
  using (auth.uid() in (select id from public.admins))
  with check (auth.uid() in (select id from public.admins));

create policy "Admins can delete menu items"
  on public.menu_items for delete
  using (auth.uid() in (select id from public.admins));

-- 3. Storage bucket: dish-photos
insert into storage.buckets (id, name, public)
values ('dish-photos', 'dish-photos', true)
on conflict (id) do update set public = true;

create policy "Public can view dish photos"
  on storage.objects for select
  using (bucket_id = 'dish-photos');

create policy "Admins can upload dish photos"
  on storage.objects for insert
  with check (
    bucket_id = 'dish-photos'
    and auth.uid() in (select id from public.admins)
  );

create policy "Admins can update dish photos"
  on storage.objects for update
  using (
    bucket_id = 'dish-photos'
    and auth.uid() in (select id from public.admins)
  );

create policy "Admins can delete dish photos"
  on storage.objects for delete
  using (
    bucket_id = 'dish-photos'
    and auth.uid() in (select id from public.admins)
  );

-- 4. Enable Realtime
alter publication supabase_realtime add table public.menu_items, public.site_offer;

-- 5. Starter Signature Dishes (The Sarvottam Restaurant, Surat)
insert into public.menu_items (name, name_mr, category, gravy, description, description_mr, price, discount_percent, image_url, is_available, is_featured, is_sample) values
('Golden Lunch (L.T.D.)', 'ગોલ્ડન લંચ (લિમિટેડ)', 'fix-lunch', null, 'Soup, Paneer Sabji, Veg. Sabji, Dal Fry, Rice, Roasted Papad, Roti, One Sweet & Buttermilk / Ice Cream.', 'સુપ, પનીર સબ્જી, વેજ. સબ્જી, દાલ ફ્રાય, રાઈસ, રોસ્ટેડ પાપડ, રોટી, સ્વીટ અને છાશ / આઈસ્ક્રીમ.', 210, 0, '/images/menu/thali.jpg', true, true, false),
('Silver Lunch (L.T.D.)', 'સિલ્વર લંચ (લિમિટેડ)', 'fix-lunch', null, 'Paneer Sabji, Veg. Sabji, Dal Fry, Jeera Rice, Roasted Papad, Roti, Buttermilk & One Sweet.', 'પનીર સબ્જી, વેજ. સબ્જી, દાલ ફ્રાય, જીરા રાઈસ, રોસ્ટેડ પાપડ, રોટી, છાશ અને એક સ્વીટ.', 180, 0, '/images/gallery-authentic-thali.jpg', true, true, false),
('Sp. Paneer Sarvottam', 'સ્પે. પનીર સર્વોત્તમ', 'paneer-main-course', null, 'House signature royal paneer delicacy named after The Sarvottam Restaurant.', 'સર્વોત્તમ રેસ્ટોરન્ટની ખાસ ઓળખ સમાન શાહી પનીર સ્પેશિયલ.', 250, 0, '/images/gallery-punjabi-gravies.jpg', true, true, false),
('Sp. Kaju Cheese Masala', 'સ્પે. કાજુ ચીઝ મસાલા', 'kaju-khajana', 'B', 'Royal roasted cashews and rich melted cheese in velvety brown gravy.', 'શેકેલા કાજુ અને ચીઝથી ભરપૂર શાહી બ્રાઉન ગ્રેવી સબ્જી.', 280, 0, '/images/menu/paneer-butter-masala.jpg', true, true, false),
('Kaju Curry', 'કાજુ કરી', 'kaju-khajana', 'B', 'Customer-favourite roasted whole cashews in spiced brown gravy.', 'શેકેલા આખા કાજુ સાથે સ્વાદિષ્ટ પંજાબી કાજુ કરી.', 195, 0, '/images/menu/paneer-butter-masala.jpg', true, true, false),
('Paneer Tikka Dry (8 Pcs.)', 'પનીર ટીક્કા ડ્રાય', 'tandoori-starter', null, 'Char-grilled cottage cheese cubes marinated in spiced yoghurt.', 'તંદુરમાં શેકેલા ૮ પનીર ટિક્કા.', 250, 0, '/images/menu/paneer-butter-masala.jpg', true, true, false),
('Paneer Chilly Dry', 'પનીર ચીલ્લી ડ્રાય', 'chinese-starter', null, 'Crispy paneer tossed with bell peppers, onions and spicy chilli-soy glaze.', 'કેપ્સિકમ, ડુંગળી અને તીખા ચીલ્લી સોસમાં પનીર ચીલ્લી ડ્રાય.', 210, 0, '/images/menu/chilli-paneer.jpg', true, true, false),
('Veg. Manchurian Dry', 'વેજ. મન્ચુરીયન ડ્રાય', 'chinese-starter', null, 'Crispy vegetable balls wok-tossed in ginger-garlic soy sauce.', 'ક્રિસ્પી વેજ બોલ્સ અને ગાર્લિક-સોયા સોસનું પરફેક્ટ સ્ટાર્ટર.', 145, 0, '/images/menu/veg-manchurian.jpg', true, true, false),
('Manchow Soup', 'મન્ચાઉ સુપ', 'soup', null, 'Garlic-soy vegetable soup topped with crispy fried noodles.', 'ક્રિસ્પી નૂડલ્સ સાથે ગાર્લિક-સોયા વેજ મન્ચાઉ સુપ.', 99, 0, '/images/menu/hakka-noodles.jpg', true, true, false),
('Dal Tadka', 'દાલ તડકા', 'dal', null, 'Yellow lentils finished with sizzling garlic and red chilli tadka.', 'લસણ અને લાલ મરચાના તડકા સાથે ગરમાગરમ દાલ તડકા.', 100, 0, '/images/menu/dal-tadka.jpg', true, true, false)
on conflict do nothing;
