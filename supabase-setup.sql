-- ============================================================
-- Bhandara Restaurant — Supabase Database Setup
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
  title_mr text default 'खास ऑफर',
  discount_percent numeric default 10,
  banner_text text default 'Enjoy 10% off on all dine-in orders today! Pure veg feast in Hinjawadi.',
  banner_text_mr text default 'आजच्या सर्व जेवणावर १०% सूट! हिंजवडीत शुद्ध शाकाहारी मेजवानी.',
  updated_at timestamptz default now()
);

-- Insert default single site_offer record
insert into public.site_offer (id, is_active, title, title_mr, discount_percent, banner_text, banner_text_mr)
values (1, false, 'Special Offer', 'खास ऑफर', 10, 'Enjoy 10% off on all orders today! Pure veg feast in Hinjawadi.', 'आजच्या सर्व जेवणावर १०% सूट! हिंजवडीत शुद्ध शाकाहारी मेजवानी.')
on conflict (id) do nothing;

create table if not exists public.menu_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  name_mr text,
  category text not null,
  description text,
  description_mr text,
  price numeric, -- null indicates "Price at the counter"
  discount_percent numeric default 0,
  image_url text,
  is_available boolean default true,
  is_featured boolean default false,
  is_sample boolean default false,
  sort_order integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Index for quick category queries & search
create index if not exists idx_menu_items_category on public.menu_items(category);
create index if not exists idx_menu_items_available on public.menu_items(is_available);

-- 2. Row Level Security (RLS)
alter table public.admins enable row level security;
alter table public.site_offer enable row level security;
alter table public.menu_items enable row level security;

-- Admins table policies
create policy "Admins can view their own record"
  on public.admins for select
  using (auth.uid() = id);

-- Site Offer policies: public read, admin-only write
create policy "Anyone can read site offer"
  on public.site_offer for select
  using (true);

create policy "Admins can update site offer"
  on public.site_offer for all
  using (auth.uid() in (select id from public.admins))
  with check (auth.uid() in (select id from public.admins));

-- Menu Items policies: public read, admin-only insert/update/delete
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

-- Storage policies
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

-- 4. Enable Realtime on menu_items and site_offer
alter publication supabase_realtime add table public.menu_items, public.site_offer;

-- 5. Starter dishes
insert into public.menu_items (name, name_mr, category, description, description_mr, price, discount_percent, image_url, is_available, is_featured, is_sample) values
-- Thalis & Maharashtrian
('Full Thali', 'फुल थाळी', 'thali-limited', 'Complete spread — rice, rotis, dal, 2 sabjis, papad and sweet.', 'भरपूर थाळी — भात, पोळी, वरण, २ भाज्या, पापड आणि गोड पदार्थ.', 160, 0, 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80', true, true, false),
('Mini Thali', 'मिनी थाळी', 'thali-limited', 'Balanced thali for a lighter meal with fresh seasonal sabji.', 'हलक्या जेवणासाठी ताजी भाजी, वरण, पोळी आणि भाताची छोटी थाळी.', 110, 0, 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=800&q=80', true, false, false),
('Special Thali', 'स्पेशल थाळी', 'thali-limited', 'Royal feast with paneer subji, Maharashtrian special, choice of sweet and accompaniments.', 'पनीर भाजी, खास महाराष्ट्रीयन पदार्थ, गोड आणि इतर पदार्थांसह शाही मेजवानी.', 220, 0, 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=800&q=80', true, true, false),
('Sev Bhaji', 'सेव भाजी', 'bhandara-special', 'Spicy Khandeshi rassa topped with crunchy ratlami sev.', 'झणझणीत खान्देशी रस्सा आणि कुरकुरीत तिखट शेव.', 140, 0, 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80', true, true, false),
('Pithla Bhakri', 'पिठलं भाकरी', 'bhandara-special', 'Traditional Maharashtrian gram flour pithla served hot with fresh bhakri and thecha.', 'गरमागरम झणझणीत पिठलं, खमंग भाकरी आणि ठेचा.', 130, 0, 'https://images.unsplash.com/photo-1617692855027-33b14f061079?auto=format&fit=crop&w=800&q=80', true, true, false),
('Bharli Vangi', 'भरली वांगी', 'bhandara-special', 'Baby brinjals stuffed with peanut, sesame, and Maharashtrian goda masala.', 'शेंगदाणे, तीळ आणि गोडा मसाल्याने भरलेली चवदार वांगी.', 150, 0, 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80', true, false, false),

-- Breakfast & Snacks
('Poha', 'कांदा पोहे', 'maharashtrian-dishes', 'Beaten rice tempered with mustard, curry leaves, onions, peanuts, and lemon.', 'मोहरी, कढीपत्ता, कांदा, शेंगदाणे आणि लिंबूसह वाफाळलेले पोहे.', 40, 0, 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80', true, false, false),
('Misal Pav', 'मिसळ पाव', 'snacks', 'Fiery sprouted bean usal topped with farsan, onions, lemon and served with soft pav.', 'झणझणीत उसळ, फरसाण, कांदा आणि मऊ पावासह अस्सल मिसळ.', 80, 0, 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80', true, true, false),
('Vada Pav', 'वडा पाव', 'snacks', 'Crispy golden spiced potato fritter in fresh pav with fiery garlic chutney.', 'गरम बटाटा वडा, मऊ पाव आणि झणझणीत लसूण चटणी.', 25, 0, 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80', true, false, false),
('Pav Bhaji', 'पाव भाजी', 'pav-bhaji', 'Spiced buttery mash of fresh vegetables served with golden toasted pav.', 'अमूल बटरने भरलेली चटकदार भाजी आणि बटर पाव.', 120, 0, 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80', true, false, false),

-- North Indian & Dal
('Paneer Butter Masala', 'पनीर बटर मसाला', 'punjabi-dishes', 'Soft paneer cubes in a rich, buttery tomato gravy.', 'लोणीयुक्त मखमली टोमॅटो ग्रेव्हीत मऊ पनीर.', 190, 0, 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80', true, true, false),
('Dal Tadka', 'दाल तडका', 'dal', 'Yellow toor dal tempered with sizzling desi ghee, garlic, and cumin.', 'शुद्ध तुपात लसूण, जिरे आणि मिरचीची फोडणी दिलेली दाल.', 120, 0, 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80', true, false, false),
('Veg Biryani', 'व्हेज बिर्याणी', 'rice', 'Fragrant basmati rice layered with vegetables, whole spices and caramelized onions.', 'सुगंधी बासुमती तांदूळ आणि भाज्यांची दम बिर्याणी.', 160, 0, 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80', true, false, false),

-- Chinese & Sweets
('Veg Manchurian', 'व्हेज मंचुरियन', 'chinese', 'Crispy vegetable dumplings in spicy and tangy Indo-Chinese gravy.', 'चटपटीत आणि मसालेदार चायनीज ग्रेव्हीत व्हेज मंचुरियन.', 140, 0, 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=80', true, false, false),
('Hakka Noodles', 'हक्का नूडल्स', 'chinese', 'Wok-tossed noodles with fresh julienned vegetables and scallions.', 'भाज्यांसह कढईत परतलेले स्वादिष्ट हक्का नूडल्स.', 130, 0, 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80', true, false, false),
('Gulab Jamun', 'गुलाब जामुन', 'sweet', 'Warm khoya dumplings soaked in fragrant cardamom and rose sugar syrup.', 'वेलची व गुलाबाच्या पाकात भिजवलेले गरम गुलाब जामुन (२ नग).', 50, 0, 'https://images.unsplash.com/photo-1668236534990-21a473f3241b?auto=format&fit=crop&w=800&q=80', true, false, false),
('Puran Poli', 'पुरण पोळी', 'sweet', 'Traditional sweet jaggery and chana dal flatbread glistening with pure ghee.', 'शुद्ध तुपासह मऊ पुरण पोळी.', 60, 0, 'https://images.unsplash.com/photo-1617692855027-33b14f061079?auto=format&fit=crop&w=800&q=80', true, false, false),
('Masala Tea', 'मसाला चहा', 'hot-cold-drinks', 'Hot cutting chai brewed with crushed ginger and aromatic whole spices.', 'आले आणि मसाल्यांचा वाफाळलेला गरमागरम चहा.', 20, 0, 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80', true, false, false)
on conflict do nothing;

-- ============================================================
-- HOW TO ADD AN ADMIN USER:
-- 1. In Supabase Dashboard -> Authentication -> Users, click "Add User" -> "Create User"
--    Enter the owner's email and password.
-- 2. Copy the newly created User UID.
-- 3. Run this query in SQL Editor (replace with actual UID and email):
--    INSERT INTO public.admins (id, email) VALUES ('USER_UID_HERE', 'owner@example.com');
-- ============================================================
