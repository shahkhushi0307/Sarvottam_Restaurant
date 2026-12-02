# The Sarvottam Restaurant — Owner Admin System Testing & Setup Guide

This guide walks you through setting up Supabase, deploying to Vercel, and testing all owner administrative features for **The Sarvottam Restaurant** (Godadara, Surat).

---

## 1. Initial Supabase Setup (One-time)

1. **Create a Supabase Project**:
   - Go to [supabase.com](https://supabase.com) and create a new project (e.g., `sarvottam-restaurant`).
   - Note your **Project URL** and **anon public key** from *Project Settings > API*.

2. **Execute the Database Schema**:
   - In Supabase, open the **SQL Editor**.
   - Copy and paste the entire contents of `supabase-setup.sql` into the editor and click **Run**.
   - This creates:
     - `menu_items`, `site_offer`, and `admins` tables with Row Level Security (RLS).
     - The public `dish-photos` storage bucket.
     - Realtime publication on `menu_items` and `site_offer`.
     - Starter signature dishes for The Sarvottam Restaurant with Gujarati and English names.

3. **Create the Owner Admin Account**:
   - In Supabase, navigate to **Authentication > Users** and click **Add User > Create User**.
   - Enter the owner's email and password.
   - Copy the newly created user's **UID**.
   - In the **SQL Editor**, run:
     ```sql
     INSERT INTO public.admins (id, email)
     VALUES ('YOUR_USER_UID_HERE', 'jayeshvaniya55@gmail.com');
     ```

4. **Configure Environment Variables**:
   - Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local` (and in Vercel Project Settings for production).

---

## 2. Testing Checklist

### 🔒 Access Control & Security
- [ ] **Private / Incognito Window**: Open `/admin` in a private window. Confirm the login form displays and dishes cannot be edited without signing in.
- [ ] **SEO & Search Engines**: Confirm `<meta name="robots" content="noindex, nofollow" />` is present on `/admin` and `/robots.txt` includes `Disallow: /admin`.

### 📱 Mobile-First Phone Experience (375px)
- [ ] Open `/admin` and `/` at **375px width**. Confirm zero horizontal scrolling, >=16px inputs, and >=44px touch targets.

### 🍲 Menu & Price Management
- [ ] **Change a Price**: Edit an existing dish (e.g., *Sp. Paneer Sarvottam* or *Kaju Curry*) and confirm live updates.
- [ ] **Add / Hide Dish**: Add a dish with English & Gujarati names, category, gravy indicator, and price, or toggle visibility.

### 🏷️ Site-Wide Offer Banner
- [ ] Toggle the **Site-Wide Offer** switch to **ON** and verify the promotion banner renders above the menu.

### 🤖 Sarvottam Concierge Integration
- [ ] Click the floating **Sarvottam Concierge** button and ask about Fix Lunch, Paneer dishes, Jain options, or opening hours.

---

## 3. Fallback Safety

- [ ] If Supabase credentials are missing or unreachable, the public site falls back cleanly to `lib/menu-data.js`.
