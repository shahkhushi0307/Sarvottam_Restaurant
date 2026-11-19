# Bhandara Restaurant — Owner Admin System Testing & Setup Guide

This guide walks you through setting up Supabase, deploying to Vercel, and testing all owner administrative features.

---

## 1. Initial Supabase Setup (One-time)

1. **Create a Supabase Project**:
   - Go to [supabase.com](https://supabase.com) and create a new project (e.g., `bhandara-restaurant`).
   - Note your **Project URL** and **anon public key** from *Project Settings > API*.

2. **Execute the Database Schema**:
   - In Supabase, open the **SQL Editor**.
   - Copy and paste the entire contents of `supabase-setup.sql` into the editor and click **Run**.
   - This creates:
     - `menu_items`, `site_offer`, and `admins` tables with Row Level Security (RLS).
     - The public `dish-photos` storage bucket.
     - Realtime publication on `menu_items` and `site_offer`.
     - Starter Bhandara dishes with Marathi and English names.

3. **Create the Owner Admin Account**:
   - In Supabase, navigate to **Authentication > Users** and click **Add User > Create User**.
   - Enter the owner's email and password.
   - Copy the newly created user's **UID**.
   - In the **SQL Editor**, run:
     ```sql
     INSERT INTO public.admins (id, email)
     VALUES ('YOUR_USER_UID_HERE', 'owner@example.com');
     ```

4. **Configure Environment Variables**:
   - For local development, copy `.env.example` to `.env.local`:
     ```bash
     NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
     ```
   - For production on **Vercel**:
     - Go to your project on Vercel > **Settings > Environment Variables**.
     - Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
     - Trigger a redeployment.

---

## 2. Testing Checklist

Use this checklist to verify the admin system:

### 🔒 Access Control & Security
- [ ] **Private / Incognito Window**: Open `/admin` in a private window. Confirm the login form displays and that dishes or settings cannot be viewed or edited without signing in.
- [ ] **Invalid Password**: Enter the owner email with a wrong password. Confirm an error message is displayed and access is denied.
- [ ] **SEO & Search Engines**: Inspect the page source of `/admin`. Confirm `<meta name="robots" content="noindex, nofollow" />` is present. Check `/robots.txt` and confirm `Disallow: /admin`. Confirm `/admin` does not appear in `/sitemap.xml`, the navbar, or the footer.

### 📱 Mobile-First Phone Experience (375px)
- [ ] Open `/admin` in Chrome DevTools responsive mode at **375px width** (iPhone SE).
- [ ] Confirm there is **no horizontal scrolling**.
- [ ] Confirm all input fields are at least `16px` font size (preventing iOS auto-zoom).
- [ ] Confirm buttons have a minimum touch target of `44px` for easy tapping.

### 🍲 Menu & Price Management
- [ ] **Change a Price**: On the admin panel, edit an existing dish (e.g. change *Sev Bhaji* to ₹150). Open the homepage in another tab/window; confirm the price updates live without refreshing the page.
- [ ] **Item-Level Discount**: In the edit modal, set `% Discount` to `10` on a dish. Verify the card shows the original price struck through (`₹150`), the discounted price (`₹135`), and a `10% OFF` badge.
- [ ] **Add a Dish with Photo**:
  - Go to **+ Add New Dish**.
  - Fill in English name, Marathi name (e.g. *मसाला डोसा*), category, and price.
  - Upload a food photograph from your phone or file picker.
  - Click **Save & Publish Dish**.
  - Check the public menu to verify the new dish appears in its category tab.
- [ ] **Hide / Show a Dish**: Tap **Hide Dish** on any item. Verify the dish disappears from the public menu and Thali Concierge recommendations within a few seconds. Tap **Show Dish** to restore it.
- [ ] **Price at Counter**: Set a dish's price to blank. Confirm the public card displays *"Price at the counter"* (or *"काउंटीवर किंमत"* in Marathi).

### 🏷️ Site-Wide Offer Banner
- [ ] Go to the **Site-Wide Offer** tab in the admin panel.
- [ ] Toggle the offer switch to **ON**, set a discount (e.g. `10%`), and click **Save Offer Settings**.
- [ ] View the public homepage. Confirm the gold promotion banner appears at the top of the menu with Marathi and English text.
- [ ] Toggle the offer **OFF** and confirm the banner disappears immediately.

### 🤖 Thali Concierge Integration
- [ ] Click the floating **Thali Concierge** button.
- [ ] Ask for recommendations (e.g., *"What spicy food do you recommend?"*).
- [ ] Confirm the concierge quotes prices and active discounts accurately according to live data.
- [ ] Confirm hidden dishes are never recommended.

---

## 3. Fallback Safety

- [ ] If Supabase credentials are missing or the database is temporarily unreachable, the public menu safely falls back to local starter dishes so visitors never see a broken page.
