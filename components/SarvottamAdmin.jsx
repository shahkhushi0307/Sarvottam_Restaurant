"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { createClient } from "@supabase/supabase-js";
import MENU_CATEGORIES_DEFAULT from "@/lib/menu-data";

/* ============================================================
   1. SUPABASE CLIENT (Null-safe)
   ============================================================ */
let supabaseClient = null;

export function getSupabase() {
  if (typeof window === "undefined") {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return null;
    return createClient(url, key);
  }
  if (!supabaseClient) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return null;
    supabaseClient = createClient(url, key);
  }
  return supabaseClient;
}

/* ============================================================
   2. PRICING LOGIC
   ============================================================ */
export function pricing(item, offer = null) {
  const rawPrice = item?.price != null ? Number(item.price) : null;
  if (rawPrice == null || isNaN(rawPrice) || rawPrice <= 0) {
    return {
      price: null,
      originalPrice: null,
      discountPercent: 0,
      hasDiscount: false,
      isNull: true,
      label: "Ask at counter"
    };
  }

  const itemDiscount = Number(item?.discount_percent ?? item?.discountPercent ?? 0);
  const siteDiscount = offer?.is_active && Number(offer?.discount_percent) > 0 ? Number(offer.discount_percent) : 0;
  const activePercent = itemDiscount > 0 ? itemDiscount : siteDiscount;

  if (activePercent > 0 && activePercent < 100) {
    const discountedPrice = Math.round(rawPrice * (1 - activePercent / 100));
    return {
      price: discountedPrice,
      originalPrice: rawPrice,
      discountPercent: activePercent,
      hasDiscount: true,
      isNull: false,
      isSiteOffer: itemDiscount === 0 && siteDiscount > 0
    };
  }

  return {
    price: rawPrice,
    originalPrice: rawPrice,
    discountPercent: 0,
    hasDiscount: false,
    isNull: false
  };
}

/* ============================================================
   3. usePublicMenu HOOK (Live Realtime + Fallback)
   ============================================================ */
export function usePublicMenu() {
  const [dishes, setDishes] = useState([]);
  const [offer, setOffer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isLive, setIsLive] = useState(false);

  const categories = useMemo(() => {
    if (!isLive || dishes.length === 0) {
      return MENU_CATEGORIES_DEFAULT;
    }

    const catMap = new Map();
    MENU_CATEGORIES_DEFAULT.forEach((c) => {
      catMap.set(c.id, {
        id: c.id,
        name: c.name,
        subtitle: c.subtitle,
        items: []
      });
    });

    dishes.forEach((d) => {
      const catId = d.category || "paneer-main-course";
      if (!catMap.has(catId)) {
        catMap.set(catId, {
          id: catId,
          name: {
            en: catId.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
            gu: d.name_mr || catId
          },
          items: []
        });
      }

      const guName = d.name_gu || d.name_mr || d.name;
      const guDesc = d.description_gu || d.description_mr || d.description || "";

      catMap.get(catId).items.push({
        id: d.id,
        name: { en: d.name, gu: guName },
        gujaratiName: guName,
        price: d.price != null ? Number(d.price) : null,
        discount_percent: d.discount_percent || 0,
        gravy: d.gravy || null,
        desc: {
          en: d.description || "",
          gu: guDesc
        },
        image: d.image_url || "/images/menu/thali.jpg",
        sample: Boolean(d.is_sample),
        available: d.is_available !== false,
        featured: Boolean(d.is_featured)
      });
    });

    const activeCategories = Array.from(catMap.values()).filter((c) => c.items.length > 0);
    return activeCategories.length > 0 ? activeCategories : MENU_CATEGORIES_DEFAULT;
  }, [dishes, isLive]);

  const fetchMenu = useCallback(async () => {
    const supabase = getSupabase();
    if (!supabase) {
      setLoading(false);
      setIsLive(false);
      return;
    }

    try {
      const { data: offerData, error: offerError } = await supabase
        .from("site_offer")
        .select("*")
        .eq("id", 1)
        .single();

      if (!offerError && offerData) {
        setOffer(offerData);
      }

      const { data: menuData, error: menuError } = await supabase
        .from("menu_items")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true });

      if (menuError) throw menuError;

      if (menuData && menuData.length > 0) {
        setDishes(menuData);
        setIsLive(true);
      } else {
        setIsLive(false);
      }
    } catch (err) {
      console.warn("Could not load live menu from Supabase, using local menu data:", err?.message || err);
      setError("Using offline menu");
      setIsLive(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMenu();

    const supabase = getSupabase();
    if (!supabase) return;

    const channel = supabase
      .channel("menu-and-offers")
      .on("postgres_changes", { event: "*", schema: "public", table: "menu_items" }, () => {
        fetchMenu();
      })
      .on("postgres_changes", { event: "*", schema: "public", table: "site_offer" }, () => {
        fetchMenu();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchMenu]);

  return {
    dishes,
    categories,
    offer,
    loading,
    error,
    isLive,
    refetch: fetchMenu
  };
}

/* ============================================================
   4. OfferBanner COMPONENT
   ============================================================ */
export function OfferBanner({ offer, lang = "en" }) {
  if (!offer || !offer.is_active || !offer.discount_percent) return null;

  const title = lang === "gu" ? (offer.title_mr || offer.title) : offer.title;
  const text = lang === "gu" ? (offer.banner_text_mr || offer.banner_text) : offer.banner_text;

  return (
    <div className="sr-offer-banner" role="banner" aria-label="Restaurant Offer">
      <div className="sr-offer-banner__glow" aria-hidden="true" />
      <div className="sr-offer-banner__content">
        <span className="sr-offer-banner__badge">
          {offer.discount_percent}% OFF
        </span>
        <div className="sr-offer-banner__copy">
          <strong>{title}</strong>
          {text && <span> — {text}</span>}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   5. DishCard COMPONENT
   ============================================================ */
export function DishCard({ item, offer = null, lang = "en", onEdit = null }) {
  const priceInfo = pricing(item, offer);
  const name = lang === "gu" ? (item.gujaratiName || item.name?.gu || item.name?.en || item.name) : (item.name?.en || item.name);
  const gujaratiSubtitle = item.gujaratiName || item.name?.gu;
  const desc = lang === "gu" ? (item.desc?.gu || item.description_mr || item.desc?.en) : (item.desc?.en || item.description);

  return (
    <article className="dish hover-lift" data-item-id={item.id}>
      <div className="dish__image image-reveal">
        <img
          src={item.image || item.image_url || "/images/menu/thali.jpg"}
          alt={name || "Dish image"}
          loading="lazy"
          width="400"
          height="300"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/images/menu/thali.jpg";
          }}
        />
        <div className="dish__image-overlay" />
        <div className="dish__veg-badge" aria-label="100% Pure Veg" title="100% Pure Veg">
          <span className="dish__veg-dot" />
        </div>

        <div className="dish__price-tag price-tag">
          {priceInfo.isNull ? (
            <span>{lang === "gu" ? "કાઉન્ટર પર ભાવ" : "Ask at counter"}</span>
          ) : priceInfo.hasDiscount ? (
            <div className="dish__price-discounted">
              <span className="dish__price-current">₹{priceInfo.price}</span>
              <del className="dish__price-old">₹{priceInfo.originalPrice}</del>
              <span className="dish__price-badge">
                {priceInfo.discountPercent}% OFF
              </span>
            </div>
          ) : (
            <span>₹{priceInfo.price}</span>
          )}
        </div>
      </div>

      <div className="dish__body">
        <div className="dish__top">
          <h3 className="dish__name">{name}</h3>
          <span className="dish__price">
            {priceInfo.isNull ? (
              <small>{lang === "gu" ? "કાઉન્ટર પર ભાવ" : "Ask at counter"}</small>
            ) : priceInfo.hasDiscount ? (
              <>
                <del className="dish__price-strike">₹{priceInfo.originalPrice}</del>{" "}
                <strong className="dish__price-gold">₹{priceInfo.price}</strong>
              </>
            ) : (
              `₹${priceInfo.price}`
            )}
          </span>
        </div>

        {gujaratiSubtitle && lang !== "gu" && (
          <div className="dish__marathi" lang="gu">{gujaratiSubtitle}</div>
        )}

        {desc && <p className="dish__desc">{desc}</p>}

        <div className="dish__foot">
          <span className="dish__house">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            {lang === "gu" ? "શુદ્ધ શાકાહારી" : "Pure Veg · Rate + GST"}
          </span>

          {onEdit && (
            <button
              type="button"
              className="sr-admin-edit-btn"
              onClick={() => onEdit(item)}
              aria-label={`Edit ${name}`}
            >
              ✏️ Edit
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

/* ============================================================
   6. ADMIN PANEL (Mobile-first, 375px phone optimized)
   ============================================================ */
const CATEGORY_OPTIONS = [
  { value: "fix-lunch", label: "Fix Lunch (ફિક્સ લંચ)" },
  { value: "soup", label: "Soup (સુપ)" },
  { value: "appetizer", label: "Appetizer & Beverages (એપેટાઈઝર)" },
  { value: "salad-raita-papad", label: "Salad / Raita / Papad (સલાડ / પાપડ)" },
  { value: "tandoori-starter", label: "Tandoori Starter (તંદુરી સ્ટાર્ટર)" },
  { value: "chinese-starter", label: "Chinese Starter (ચાઈનીઝ સ્ટાર્ટર)" },
  { value: "chinese-rice-noodles", label: "Chinese Rice & Noodles (ચાઈનીઝ રાઈસ / નુડલ્સ)" },
  { value: "kofta", label: "Kofta (કોફતા)" },
  { value: "paneer-main-course", label: "Paneer Main Course (પનીર મેઇન કોર્સ)" },
  { value: "veg-khajana", label: "Veg Khajana (વેજ ખજાના)" },
  { value: "kaju-khajana", label: "Kaju Khajana (કાજુ ખજાના)" },
  { value: "tandoori-roti", label: "Tandoori Roti & Breads (તંદુરી રોટી)" },
  { value: "rice", label: "Rice & Biryani (રાઈસ અને બિરયાની)" },
  { value: "dal", label: "Dal (દાલ)" },
  { value: "desserts", label: "Desserts & Ice Cream (મીઠાઈ અને આઈસ્ક્રીમ)" }
];

export function AdminPanel() {
  const [session, setSession] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [activeTab, setActiveTab] = useState("menu");

  const [items, setItems] = useState([]);
  const [offer, setOffer] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  const [editingItem, setEditingItem] = useState(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  const [newDish, setNewDish] = useState({
    name: "",
    name_mr: "",
    category: "paneer-main-course",
    price: "",
    discount_percent: "0",
    description: "",
    description_mr: "",
    image_url: "",
    is_available: true
  });

  const supabase = getSupabase();

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      setAuthError("Supabase credentials not configured in environment variables. Please check .env.local.");
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session?.user) {
        verifyAdmin(session.user);
      } else {
        setLoading(false);
      }
    });

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session?.user) {
        verifyAdmin(session.user);
      } else {
        setIsAdmin(false);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  const verifyAdmin = async (user) => {
    if (!supabase || !user) return;
    try {
      const { data, error } = await supabase
        .from("admins")
        .select("id, email")
        .eq("id", user.id)
        .single();

      if (error || !data) {
        setIsAdmin(false);
        setAuthError("Access denied: You are signed in, but your account is not registered in the 'admins' table.");
      } else {
        setIsAdmin(true);
        setAuthError("");
        fetchAdminData();
      }
    } catch {
      setIsAdmin(false);
      setAuthError("Could not verify admin access privileges.");
    } finally {
      setLoading(false);
    }
  };

  const fetchAdminData = async () => {
    if (!supabase) return;
    try {
      const [itemsRes, offerRes] = await Promise.all([
        supabase.from("menu_items").select("*").order("sort_order", { ascending: true }).order("created_at", { ascending: false }),
        supabase.from("site_offer").select("*").eq("id", 1).single()
      ]);

      if (itemsRes.data) setItems(itemsRes.data);
      if (offerRes.data) setOffer(offerRes.data);
    } catch (err) {
      console.error("Error loading admin data:", err);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setLoading(true);
    setAuthError("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      setAuthError(error.message || "Invalid credentials. Please verify your email and password.");
      setLoading(false);
      return;
    }

    if (data?.user) {
      await verifyAdmin(data.user);
    }
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setSession(null);
    setIsAdmin(false);
    setAuthError("");
  };

  const handlePhotoUpload = async (file, onDone) => {
    if (!file || !supabase) return;
    setUploadingPhoto(true);
    setStatusMsg("Uploading photo...");

    try {
      const ext = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${ext}`;
      const filePath = `dishes/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from("dish-photos")
        .upload(filePath, file, { cacheControl: "3600", upsert: false });

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from("dish-photos").getPublicUrl(filePath);
      onDone(data.publicUrl);
      setStatusMsg("Photo uploaded successfully!");
      setTimeout(() => setStatusMsg(""), 3000);
    } catch (err) {
      alert("Photo upload failed: " + (err.message || "Unknown error"));
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleAddDish = async (e) => {
    e.preventDefault();
    if (!supabase) return;

    try {
      const priceVal = newDish.price.trim() === "" ? null : Number(newDish.price);
      const discountVal = Number(newDish.discount_percent || 0);

      const payload = {
        name: newDish.name.trim(),
        name_mr: newDish.name_mr.trim() || null,
        category: newDish.category,
        price: priceVal,
        discount_percent: discountVal,
        description: newDish.description.trim() || null,
        description_mr: newDish.description_mr.trim() || null,
        image_url: newDish.image_url.trim() || null,
        is_available: Boolean(newDish.is_available),
        is_sample: false
      };

      const { error } = await supabase.from("menu_items").insert([payload]);
      if (error) throw error;

      setStatusMsg(`"${newDish.name}" added to menu!`);
      setNewDish({
        name: "",
        name_mr: "",
        category: "paneer-main-course",
        price: "",
        discount_percent: "0",
        description: "",
        description_mr: "",
        image_url: "",
        is_available: true
      });
      setActiveTab("menu");
      fetchAdminData();
      setTimeout(() => setStatusMsg(""), 4000);
    } catch (err) {
      alert("Error adding dish: " + err.message);
    }
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!supabase || !editingItem) return;

    try {
      const priceVal = editingItem.price === "" || editingItem.price == null ? null : Number(editingItem.price);
      const discountVal = Number(editingItem.discount_percent || 0);

      const payload = {
        name: editingItem.name,
        name_mr: editingItem.name_mr,
        category: editingItem.category,
        price: priceVal,
        discount_percent: discountVal,
        description: editingItem.description,
        description_mr: editingItem.description_mr,
        image_url: editingItem.image_url,
        is_available: editingItem.is_available,
        updated_at: new Date().toISOString()
      };

      const { error } = await supabase
        .from("menu_items")
        .update(payload)
        .eq("id", editingItem.id);

      if (error) throw error;

      setStatusMsg(`Updated "${editingItem.name}"!`);
      setEditingItem(null);
      fetchAdminData();
      setTimeout(() => setStatusMsg(""), 4000);
    } catch (err) {
      alert("Error saving: " + err.message);
    }
  };

  const toggleAvailable = async (dish) => {
    if (!supabase) return;
    const nextState = !dish.is_available;
    try {
      const { error } = await supabase
        .from("menu_items")
        .update({ is_available: nextState, updated_at: new Date().toISOString() })
        .eq("id", dish.id);

      if (error) throw error;
      setItems((prev) => prev.map((item) => (item.id === dish.id ? { ...item, is_available: nextState } : item)));
    } catch (err) {
      alert("Could not update status: " + err.message);
    }
  };

  const handleDeleteDish = async (dish) => {
    if (!supabase) return;
    if (!confirm(`Are you sure you want to permanently delete "${dish.name}"?`)) return;

    try {
      const { error } = await supabase.from("menu_items").delete().eq("id", dish.id);
      if (error) throw error;
      setItems((prev) => prev.filter((item) => item.id !== dish.id));
      setStatusMsg(`Deleted "${dish.name}".`);
      setTimeout(() => setStatusMsg(""), 3000);
    } catch (err) {
      alert("Delete failed: " + err.message);
    }
  };

  const handleSaveOffer = async (e) => {
    e.preventDefault();
    if (!supabase || !offer) return;

    try {
      const payload = {
        is_active: Boolean(offer.is_active),
        title: offer.title || "Special Offer",
        title_mr: offer.title_mr || "ખાસ ઓફર",
        discount_percent: Number(offer.discount_percent || 0),
        banner_text: offer.banner_text || "",
        banner_text_mr: offer.banner_text_mr || "",
        updated_at: new Date().toISOString()
      };

      const { error } = await supabase
        .from("site_offer")
        .update(payload)
        .eq("id", 1);

      if (error) throw error;
      setStatusMsg("Site-wide offer updated!");
      setTimeout(() => setStatusMsg(""), 4000);
    } catch (err) {
      alert("Failed to update offer: " + err.message);
    }
  };

  const filteredItems = useMemo(() => {
    if (!searchTerm.trim()) return items;
    const term = searchTerm.toLowerCase();
    return items.filter(
      (item) =>
        item.name?.toLowerCase().includes(term) ||
        item.name_mr?.toLowerCase().includes(term) ||
        item.category?.toLowerCase().includes(term)
    );
  }, [items, searchTerm]);

  if (!session || !isAdmin) {
    return (
      <div className="sr-admin-root">
        <meta name="robots" content="noindex, nofollow" />
        <AdminStyles />
        <div className="sr-admin-login-wrap">
          <div className="sr-admin-login-card">
            <div className="sr-admin-badge">સર્વોત્તમ</div>
            <h1>Owner Admin Portal</h1>
            <p className="sr-admin-sub">Manage menu items, prices, discounts and site offers for The Sarvottam Restaurant.</p>

            {authError && <div className="sr-admin-alert sr-admin-alert--error">{authError}</div>}

            <form onSubmit={handleLogin} className="sr-admin-form">
              <label>
                <span>Email</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jayeshvaniya55@gmail.com"
                  required
                  autoComplete="email"
                />
              </label>

              <label>
                <span>Password</span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  autoComplete="current-password"
                />
              </label>

              <button type="submit" className="sr-admin-btn sr-admin-btn--primary" disabled={loading}>
                {loading ? "Checking credentials…" : "Sign In to Admin"}
              </button>
            </form>

            <div className="sr-admin-login-foot">
              <small>Protected administrative area for The Sarvottam Restaurant, Godadara, Surat.</small>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="sr-admin-root">
      <meta name="robots" content="noindex, nofollow" />
      <AdminStyles />

      <header className="sr-admin-header">
        <div className="sr-admin-header__brand">
          <img
            src="/images/sarvottam-logo.svg"
            alt="The Sarvottam Restaurant Pure Veg"
            className="sr-admin-logo-mark"
            style={{ width: "36px", height: "36px", borderRadius: "8px", objectFit: "cover" }}
          />
          <div>
            <strong>The Sarvottam Restaurant</strong>
            <small>Owner Control Panel · Godadara, Surat</small>
          </div>
        </div>

        <button type="button" onClick={handleLogout} className="sr-admin-btn sr-admin-btn--sm sr-admin-btn--ghost">
          Sign Out
        </button>
      </header>

      {statusMsg && (
        <div className="sr-admin-toast" role="status">
          ✓ {statusMsg}
        </div>
      )}

      <nav className="sr-admin-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "menu"}
          className={`sr-admin-tab ${activeTab === "menu" ? "is-active" : ""}`}
          onClick={() => setActiveTab("menu")}
        >
          Menu Dishes ({items.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "add"}
          className={`sr-admin-tab ${activeTab === "add" ? "is-active" : ""}`}
          onClick={() => setActiveTab("add")}
        >
          + Add New Dish
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "offer"}
          className={`sr-admin-tab ${activeTab === "offer" ? "is-active" : ""}`}
          onClick={() => setActiveTab("offer")}
        >
          Site-Wide Offer {offer?.is_active && <span className="sr-admin-dot" />}
        </button>
      </nav>

      <main className="sr-admin-body">
        {activeTab === "menu" && (
          <div className="sr-admin-section">
            <div className="sr-admin-search-bar">
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by dish name or category (e.g. Paneer, Kaju, Fix Lunch)..."
                className="sr-admin-search-input"
              />
              <span className="sr-admin-count">{filteredItems.length} items</span>
            </div>

            <div className="sr-admin-dishes-list">
              {filteredItems.map((dish) => {
                const priceInfo = pricing(dish, offer);
                return (
                  <div key={dish.id} className={`sr-admin-item-card ${!dish.is_available ? "is-hidden" : ""}`}>
                    <div className="sr-admin-item-media">
                      <img
                        src={dish.image_url || "/images/menu/thali.jpg"}
                        alt={dish.name}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/images/menu/thali.jpg";
                        }}
                      />
                      {!dish.is_available && <span className="sr-admin-badge-hidden">Hidden</span>}
                    </div>

                    <div className="sr-admin-item-details">
                      <div className="sr-admin-item-title-row">
                        <h4>{dish.name}</h4>
                        {dish.name_mr && <span className="sr-admin-item-gu">{dish.name_mr}</span>}
                      </div>

                      <div className="sr-admin-item-cat">
                        {dish.category} · {dish.is_sample ? "Sample" : "Live Menu"}
                      </div>

                      <div className="sr-admin-item-pricing">
                        {priceInfo.isNull ? (
                          <span className="sr-admin-price-null">Ask at counter</span>
                        ) : priceInfo.hasDiscount ? (
                          <span className="sr-admin-price-active">
                            <strong>₹{priceInfo.price}</strong>
                            <del>₹{priceInfo.originalPrice}</del>
                            <em className="sr-admin-tag-discount">{priceInfo.discountPercent}% OFF</em>
                          </span>
                        ) : (
                          <span className="sr-admin-price-regular">₹{priceInfo.price}</span>
                        )}
                      </div>
                    </div>

                    <div className="sr-admin-item-actions">
                      <button
                        type="button"
                        onClick={() => setEditingItem({ ...dish })}
                        className="sr-admin-btn sr-admin-btn--sm sr-admin-btn--primary"
                      >
                        Edit Price / Info
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleAvailable(dish)}
                        className={`sr-admin-btn sr-admin-btn--sm ${
                          dish.is_available ? "sr-admin-btn--outline" : "sr-admin-btn--accent"
                        }`}
                      >
                        {dish.is_available ? "Hide Dish" : "Show Dish"}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteDish(dish)}
                        className="sr-admin-btn sr-admin-btn--sm sr-admin-btn--danger"
                        title="Delete dish"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "add" && (
          <div className="sr-admin-section">
            <div className="sr-admin-card-box">
              <h3>Add New Dish to Sarvottam Menu</h3>
              <p className="sr-admin-hint">Fill in the dish information. Changes appear live on the public website.</p>

              <form onSubmit={handleAddDish} className="sr-admin-grid-form">
                <div className="sr-admin-field">
                  <label htmlFor="dish-name">English Name *</label>
                  <input
                    id="dish-name"
                    type="text"
                    required
                    placeholder="e.g. Sp. Paneer Sarvottam or Kaju Curry"
                    value={newDish.name}
                    onChange={(e) => setNewDish({ ...newDish, name: e.target.value })}
                  />
                </div>

                <div className="sr-admin-field">
                  <label htmlFor="dish-name-gu">Gujarati Name (ગુજરાતી નામ)</label>
                  <input
                    id="dish-name-gu"
                    type="text"
                    placeholder="દા.ત. સ્પે. પનીર સર્વોત્તમ"
                    value={newDish.name_mr}
                    onChange={(e) => setNewDish({ ...newDish, name_mr: e.target.value })}
                  />
                </div>

                <div className="sr-admin-field">
                  <label htmlFor="dish-category">Category *</label>
                  <select
                    id="dish-category"
                    value={newDish.category}
                    onChange={(e) => setNewDish({ ...newDish, category: e.target.value })}
                  >
                    {CATEGORY_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sr-admin-field-row">
                  <div className="sr-admin-field">
                    <label htmlFor="dish-price">Price (₹)</label>
                    <input
                      id="dish-price"
                      type="number"
                      step="1"
                      min="0"
                      placeholder="Leave blank for 'Ask at counter'"
                      value={newDish.price}
                      onChange={(e) => setNewDish({ ...newDish, price: e.target.value })}
                    />
                  </div>

                  <div className="sr-admin-field">
                    <label htmlFor="dish-discount">% Discount</label>
                    <input
                      id="dish-discount"
                      type="number"
                      min="0"
                      max="90"
                      placeholder="0"
                      value={newDish.discount_percent}
                      onChange={(e) => setNewDish({ ...newDish, discount_percent: e.target.value })}
                    />
                  </div>
                </div>

                <div className="sr-admin-field">
                  <label htmlFor="dish-desc">English Description</label>
                  <textarea
                    id="dish-desc"
                    rows="2"
                    placeholder="Short appetizing description..."
                    value={newDish.description}
                    onChange={(e) => setNewDish({ ...newDish, description: e.target.value })}
                  />
                </div>

                <div className="sr-admin-field">
                  <label htmlFor="dish-desc-gu">Gujarati Description (ગુજરાતી વર્ણન)</label>
                  <textarea
                    id="dish-desc-gu"
                    rows="2"
                    placeholder="વાનગીનું વર્ણન..."
                    value={newDish.description_mr}
                    onChange={(e) => setNewDish({ ...newDish, description_mr: e.target.value })}
                  />
                </div>

                <div className="sr-admin-field">
                  <label>Dish Photo (Upload or Paste URL)</label>
                  <div className="sr-admin-photo-upload-wrap">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handlePhotoUpload(file, (url) => setNewDish({ ...newDish, image_url: url }));
                      }}
                      className="sr-admin-file-input"
                    />
                    <input
                      type="url"
                      placeholder="Or paste image URL (Unsplash / CDN)..."
                      value={newDish.image_url}
                      onChange={(e) => setNewDish({ ...newDish, image_url: e.target.value })}
                    />
                  </div>
                  {newDish.image_url && (
                    <div className="sr-admin-photo-preview">
                      <img src={newDish.image_url} alt="Preview" />
                      <span>Photo Preview</span>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={uploadingPhoto}
                  className="sr-admin-btn sr-admin-btn--primary sr-admin-btn--lg"
                >
                  Save & Publish Dish
                </button>
              </form>
            </div>
          </div>
        )}

        {activeTab === "offer" && offer && (
          <div className="sr-admin-section">
            <div className="sr-admin-card-box">
              <h3>Site-Wide Promotion & Offer Banner</h3>
              <p className="sr-admin-hint">
                Turn on to display an announcement banner across the top of the menu and apply a restaurant-wide
                discount to all eligible dishes.
              </p>

              <form onSubmit={handleSaveOffer} className="sr-admin-grid-form">
                <div className="sr-admin-toggle-field">
                  <label className="sr-admin-switch">
                    <input
                      type="checkbox"
                      checked={offer.is_active}
                      onChange={(e) => setOffer({ ...offer, is_active: e.target.checked })}
                    />
                    <span className="sr-admin-slider" />
                  </label>
                  <span>
                    <strong>{offer.is_active ? "Offer is LIVE on public site" : "Offer is currently OFF"}</strong>
                    <small>Toggle to show or hide the banner on the menu</small>
                  </span>
                </div>

                <div className="sr-admin-field">
                  <label htmlFor="offer-discount">Discount Percentage (% OFF)</label>
                  <input
                    id="offer-discount"
                    type="number"
                    min="1"
                    max="90"
                    value={offer.discount_percent}
                    onChange={(e) => setOffer({ ...offer, discount_percent: Number(e.target.value) })}
                  />
                </div>

                <div className="sr-admin-field">
                  <label htmlFor="offer-title">Banner Heading (English)</label>
                  <input
                    id="offer-title"
                    type="text"
                    value={offer.title || ""}
                    onChange={(e) => setOffer({ ...offer, title: e.target.value })}
                  />
                </div>

                <div className="sr-admin-field">
                  <label htmlFor="offer-title-gu">Banner Heading (ગુજરાતી)</label>
                  <input
                    id="offer-title-gu"
                    type="text"
                    value={offer.title_mr || ""}
                    onChange={(e) => setOffer({ ...offer, title_mr: e.target.value })}
                  />
                </div>

                <div className="sr-admin-field">
                  <label htmlFor="offer-text">Banner Announcement Message (English)</label>
                  <textarea
                    id="offer-text"
                    rows="2"
                    value={offer.banner_text || ""}
                    onChange={(e) => setOffer({ ...offer, banner_text: e.target.value })}
                  />
                </div>

                <div className="sr-admin-field">
                  <label htmlFor="offer-text-gu">Banner Announcement Message (ગુજરાતી)</label>
                  <textarea
                    id="offer-text-gu"
                    rows="2"
                    value={offer.banner_text_mr || ""}
                    onChange={(e) => setOffer({ ...offer, banner_text_mr: e.target.value })}
                  />
                </div>

                <button type="submit" className="sr-admin-btn sr-admin-btn--primary sr-admin-btn--lg">
                  Save Offer Settings
                </button>
              </form>
            </div>
          </div>
        )}

        {editingItem && (
          <div className="sr-admin-modal-overlay" onClick={() => setEditingItem(null)}>
            <div className="sr-admin-modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="sr-admin-modal-head">
                <h3>Edit: {editingItem.name}</h3>
                <button
                  type="button"
                  className="sr-admin-btn sr-admin-btn--sm sr-admin-btn--ghost"
                  onClick={() => setEditingItem(null)}
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSaveEdit} className="sr-admin-grid-form">
                <div className="sr-admin-field">
                  <label>Dish Name (English)</label>
                  <input
                    type="text"
                    required
                    value={editingItem.name}
                    onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                  />
                </div>

                <div className="sr-admin-field">
                  <label>Gujarati Name (ગુજરાતી)</label>
                  <input
                    type="text"
                    value={editingItem.name_mr || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, name_mr: e.target.value })}
                  />
                </div>

                <div className="sr-admin-field-row">
                  <div className="sr-admin-field">
                    <label>Price in ₹</label>
                    <input
                      type="number"
                      step="1"
                      min="0"
                      value={editingItem.price ?? ""}
                      onChange={(e) => setEditingItem({ ...editingItem, price: e.target.value })}
                    />
                  </div>

                  <div className="sr-admin-field">
                    <label>% Discount (Item level)</label>
                    <input
                      type="number"
                      min="0"
                      max="90"
                      value={editingItem.discount_percent ?? 0}
                      onChange={(e) => setEditingItem({ ...editingItem, discount_percent: Number(e.target.value) })}
                    />
                  </div>
                </div>

                <div className="sr-admin-field">
                  <label>Category</label>
                  <select
                    value={editingItem.category}
                    onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                  >
                    {CATEGORY_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sr-admin-field">
                  <label>Photo</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handlePhotoUpload(file, (url) => setEditingItem({ ...editingItem, image_url: url }));
                    }}
                  />
                  <input
                    type="url"
                    placeholder="Photo URL"
                    value={editingItem.image_url || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, image_url: e.target.value })}
                  />
                </div>

                <div className="sr-admin-field">
                  <label className="sr-admin-checkbox-label">
                    <input
                      type="checkbox"
                      checked={editingItem.is_available !== false}
                      onChange={(e) => setEditingItem({ ...editingItem, is_available: e.target.checked })}
                    />
                    <span>Available on menu (uncheck to temporarily hide from guests)</span>
                  </label>
                </div>

                <div className="sr-admin-modal-actions">
                  <button type="submit" className="sr-admin-btn sr-admin-btn--primary">
                    Save Changes
                  </button>
                  <button
                    type="button"
                    className="sr-admin-btn sr-admin-btn--outline"
                    onClick={() => setEditingItem(null)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

/* ============================================================
   7. STYLES
   ============================================================ */
export function AdminStyles() {
  return (
    <style dangerouslySetInnerHTML={{ __html: `
      /* Admin tokens matching The Sarvottam Restaurant design system */
      .sr-admin-root {
        --admin-bg: #070b08;
        --admin-panel: #0d1510;
        --admin-panel-hover: #131f18;
        --admin-border: rgba(255, 178, 63, 0.22);
        --admin-gold: #f6be5a;
        --admin-gold-hover: #ffd98a;
        --admin-cream: #fff3dc;
        --admin-muted: rgba(255, 243, 220, 0.65);
        --admin-danger: #ef4444;
        --admin-success: #22c55e;

        background-color: var(--admin-bg);
        color: var(--admin-cream);
        min-height: 100vh;
        font-family: inherit;
        padding-bottom: 5rem;
      }

      .sr-offer-banner {
        position: relative;
        overflow: hidden;
        margin-bottom: 2rem;
        padding: 1rem 1.25rem;
        border-radius: 14px;
        background: linear-gradient(135deg, rgba(91, 44, 111, 0.14), rgba(245, 158, 11, 0.12));
        border: 1px solid rgba(91, 44, 111, 0.4);
        box-shadow: 0 10px 30px -10px rgba(91, 44, 111, 0.2);
      }
      .sr-offer-banner__glow {
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at 20% 50%, rgba(245, 158, 11, 0.16), transparent 70%);
        pointer-events: none;
      }
      .sr-offer-banner__content {
        position: relative;
        display: flex;
        align-items: center;
        gap: 0.85rem;
        flex-wrap: wrap;
      }
      .sr-offer-banner__badge {
        display: inline-block;
        padding: 0.3rem 0.65rem;
        border-radius: 99px;
        background: linear-gradient(135deg, #ffd98a, #f29a2e);
        color: #1a1004;
        font-weight: 800;
        font-size: 0.82rem;
        letter-spacing: 0.04em;
      }
      .sr-offer-banner__copy { font-size: 0.95rem; color: var(--cream); }
      .sr-offer-banner__copy strong { color: #5b2c6f; }

      .sr-admin-edit-btn {
        background: none;
        border: 1px solid var(--admin-border);
        color: var(--admin-gold);
        padding: 0.2rem 0.6rem;
        border-radius: 6px;
        font-size: 0.75rem;
        cursor: pointer;
        margin-left: auto;
      }

      .sr-admin-login-wrap {
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        padding: 1.5rem;
      }
      .sr-admin-login-card {
        width: 100%;
        max-width: 420px;
        background: var(--admin-panel);
        border: 1px solid var(--admin-border);
        border-radius: 20px;
        padding: clamp(1.5rem, 5vw, 2.5rem);
        box-shadow: 0 25px 60px -15px rgba(0, 0, 0, 0.8);
      }
      .sr-admin-badge {
        display: inline-block;
        padding: 0.35rem 0.8rem;
        background: rgba(246, 190, 90, 0.15);
        color: var(--admin-gold);
        border: 1px solid var(--admin-border);
        border-radius: 99px;
        font-weight: 700;
        font-size: 0.85rem;
        margin-bottom: 1rem;
      }
      .sr-admin-login-card h1 { font-size: 1.65rem; margin: 0 0 0.5rem; color: var(--admin-cream); }
      .sr-admin-sub { font-size: 0.9rem; color: var(--admin-muted); margin: 0 0 1.5rem; line-height: 1.5; }
      .sr-admin-login-foot { margin-top: 1.75rem; text-align: center; color: var(--admin-muted); font-size: 0.78rem; }
      .sr-admin-form { display: grid; gap: 1rem; }
      .sr-admin-form label { display: grid; gap: 0.35rem; font-size: 0.85rem; font-weight: 600; color: var(--admin-gold); }
      .sr-admin-form input {
        width: 100%; padding: 0.75rem 0.9rem; background: rgba(7, 11, 8, 0.7);
        border: 1px solid var(--admin-border); border-radius: 8px; color: var(--admin-cream); font-size: 16px;
      }

      .sr-admin-header {
        display: flex; align-items: center; justify-content: space-between;
        padding: 1rem 1.5rem; border-bottom: 1px solid var(--admin-border);
        background: rgba(13, 21, 16, 0.85); backdrop-filter: blur(12px);
        position: sticky; top: 0; z-index: 50;
      }
      .sr-admin-header__brand { display: flex; align-items: center; gap: 0.75rem; }
      .sr-admin-logo-mark {
        width: 38px; height: 38px; border-radius: 10px;
        background: rgba(246, 190, 90, 0.15); color: var(--admin-gold);
        border: 1px solid var(--admin-border);
      }
      .sr-admin-header__brand strong { display: block; font-size: 0.95rem; color: var(--admin-cream); }
      .sr-admin-header__brand small { color: var(--admin-muted); font-size: 0.75rem; }

      .sr-admin-tabs {
        display: flex; gap: 0.5rem; padding: 1rem 1.5rem 0; overflow-x: auto;
        border-bottom: 1px solid var(--admin-border); -webkit-overflow-scrolling: touch;
      }
      .sr-admin-tab {
        background: none; border: none; border-bottom: 2px solid transparent;
        color: var(--admin-muted); padding: 0.75rem 1rem; font-size: 0.92rem; font-weight: 600;
        cursor: pointer; white-space: nowrap; position: relative; min-height: 44px;
      }
      .sr-admin-tab.is-active { color: var(--admin-gold); border-bottom-color: var(--admin-gold); }
      .sr-admin-dot {
        display: inline-block; width: 8px; height: 8px; background: var(--admin-success);
        border-radius: 50%; margin-left: 0.4rem;
      }

      .sr-admin-body { max-width: 900px; margin: 0 auto; padding: 1.5rem 1rem; }
      .sr-admin-search-bar { display: flex; align-items: center; gap: 0.85rem; margin-bottom: 1.25rem; flex-wrap: wrap; }
      .sr-admin-search-input {
        flex: 1; min-width: 240px; min-height: 44px; padding: 0.75rem 1rem; border-radius: 10px;
        border: 1px solid var(--admin-border); background: var(--admin-panel); color: var(--admin-cream); font-size: 16px;
      }
      .sr-admin-count { font-size: 0.85rem; color: var(--admin-muted); }

      .sr-admin-dishes-list { display: grid; gap: 0.85rem; }
      .sr-admin-item-card {
        display: grid; grid-template-columns: 84px 1fr auto; gap: 1rem; align-items: center;
        background: var(--admin-panel); border: 1px solid rgba(255, 178, 63, 0.14);
        border-radius: 14px; padding: 0.85rem; transition: border-color 0.2s;
      }
      .sr-admin-item-card:hover { border-color: var(--admin-border); }
      .sr-admin-item-card.is-hidden { opacity: 0.6; border-style: dashed; }
      .sr-admin-item-media { position: relative; width: 84px; height: 72px; border-radius: 8px; overflow: hidden; background: #000; }
      .sr-admin-item-media img { width: 100%; height: 100%; object-fit: cover; }
      .sr-admin-badge-hidden {
        position: absolute; inset: 0; background: rgba(0, 0, 0, 0.65); color: #fff;
        display: grid; place-items: center; font-size: 0.7rem; font-weight: 700; text-transform: uppercase;
      }
      .sr-admin-item-details h4 { margin: 0; font-size: 1rem; color: var(--admin-cream); }
      .sr-admin-item-title-row { display: flex; align-items: baseline; gap: 0.5rem; flex-wrap: wrap; }
      .sr-admin-item-gu { font-size: 0.85rem; color: var(--admin-gold); }
      .sr-admin-item-cat { font-size: 0.75rem; color: var(--admin-muted); margin: 0.2rem 0; }
      .sr-admin-item-pricing { font-size: 0.95rem; margin-top: 0.2rem; }
      .sr-admin-price-regular { font-weight: 700; color: var(--admin-gold); }
      .sr-admin-price-null { font-size: 0.82rem; color: var(--admin-muted); font-style: italic; }
      .sr-admin-price-active strong { color: var(--admin-gold); margin-right: 0.35rem; }
      .sr-admin-price-active del { color: var(--admin-muted); font-size: 0.85em; margin-right: 0.4rem; }
      .sr-admin-tag-discount {
        font-style: normal; font-size: 0.72rem; font-weight: 700;
        background: #e2762a; color: #fff; padding: 0.15rem 0.4rem; border-radius: 4px;
      }
      .sr-admin-item-actions { display: flex; flex-direction: column; gap: 0.4rem; }

      .sr-admin-card-box {
        background: var(--admin-panel); border: 1px solid var(--admin-border);
        border-radius: 16px; padding: clamp(1.25rem, 4vw, 2rem);
      }
      .sr-admin-card-box h3 { margin: 0 0 0.35rem; font-size: 1.35rem; color: var(--admin-cream); }
      .sr-admin-hint { font-size: 0.85rem; color: var(--admin-muted); margin: 0 0 1.5rem; line-height: 1.5; }

      .sr-admin-grid-form { display: grid; gap: 1.15rem; }
      .sr-admin-field { display: grid; gap: 0.4rem; }
      .sr-admin-field label { font-size: 0.85rem; font-weight: 600; color: var(--admin-gold); }
      .sr-admin-field input, .sr-admin-field select, .sr-admin-field textarea {
        width: 100%; padding: 0.75rem 0.9rem; background: rgba(7, 11, 8, 0.7);
        border: 1px solid var(--admin-border); border-radius: 8px;
        color: var(--admin-cream); font-size: 16px; box-sizing: border-box;
      }
      .sr-admin-field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 0.85rem; }
      .sr-admin-photo-upload-wrap { display: grid; gap: 0.5rem; }
      .sr-admin-photo-preview { display: flex; align-items: center; gap: 0.75rem; margin-top: 0.5rem; }
      .sr-admin-photo-preview img { width: 64px; height: 64px; object-fit: cover; border-radius: 6px; border: 1px solid var(--admin-border); }

      .sr-admin-btn {
        display: inline-flex; align-items: center; justify-content: center;
        min-height: 44px; padding: 0.65rem 1.25rem; border-radius: 8px;
        font-weight: 600; font-size: 0.92rem; cursor: pointer; border: none;
        transition: background 0.2s, transform 0.15s; text-decoration: none;
      }
      .sr-admin-btn--sm { min-height: 36px; padding: 0.4rem 0.75rem; font-size: 0.82rem; }
      .sr-admin-btn--lg { min-height: 50px; font-size: 1.05rem; }
      .sr-admin-btn--primary { background: linear-gradient(135deg, #ffd98a, #f29a2e); color: #161005; }
      .sr-admin-btn--primary:hover { background: linear-gradient(135deg, #ffe0a3, #f5a842); }
      .sr-admin-btn--outline { background: none; border: 1px solid var(--admin-border); color: var(--admin-cream); }
      .sr-admin-btn--ghost { background: none; color: var(--admin-muted); }
      .sr-admin-btn--ghost:hover { color: var(--admin-cream); }
      .sr-admin-btn--danger { background: rgba(239, 68, 68, 0.15); color: #fca5a5; border: 1px solid rgba(239, 68, 68, 0.35); }
      .sr-admin-btn--accent { background: rgba(34, 197, 94, 0.15); color: #86efac; border: 1px solid rgba(34, 197, 94, 0.35); }

      .sr-admin-toggle-field {
        display: flex; align-items: center; gap: 1rem; padding: 0.85rem;
        border: 1px solid var(--admin-border); border-radius: 10px; background: rgba(7, 11, 8, 0.5);
      }
      .sr-admin-switch { position: relative; display: inline-block; width: 52px; height: 28px; flex-shrink: 0; }
      .sr-admin-switch input { opacity: 0; width: 0; height: 0; }
      .sr-admin-slider {
        position: absolute; cursor: pointer; inset: 0; background-color: #374151;
        transition: 0.3s; border-radius: 34px;
      }
      .sr-admin-slider:before {
        position: absolute; content: ""; height: 20px; width: 20px; left: 4px; bottom: 4px;
        background-color: white; transition: 0.3s; border-radius: 50%;
      }
      .sr-admin-switch input:checked + .sr-admin-slider { background-color: var(--admin-gold); }
      .sr-admin-switch input:checked + .sr-admin-slider:before { transform: translateX(24px); }
      .sr-admin-toggle-field strong { display: block; font-size: 0.95rem; }
      .sr-admin-toggle-field small { color: var(--admin-muted); }

      .sr-admin-toast {
        position: fixed; bottom: 1.5rem; right: 1.5rem; background: #166534; color: #dcfce7;
        padding: 0.85rem 1.25rem; border-radius: 8px; box-shadow: 0 10px 25px rgba(0, 0, 0, 0.6);
        z-index: 999; font-weight: 600; animation: srFadeIn 0.3s ease;
      }
      .sr-admin-alert { padding: 0.85rem 1rem; border-radius: 8px; font-size: 0.85rem; margin-bottom: 1rem; }
      .sr-admin-alert--error { background: rgba(239, 68, 68, 0.15); border: 1px solid rgba(239, 68, 68, 0.4); color: #fca5a5; }

      .sr-admin-modal-overlay {
        position: fixed; inset: 0; background: rgba(0, 0, 0, 0.75); backdrop-filter: blur(8px);
        display: grid; place-items: center; padding: 1rem; z-index: 100;
      }
      .sr-admin-modal-content {
        background: var(--admin-panel); border: 1px solid var(--admin-border);
        border-radius: 16px; width: 100%; max-width: 520px; max-height: 90vh;
        overflow-y: auto; padding: 1.5rem; box-shadow: 0 25px 60px rgba(0, 0, 0, 0.9);
      }
      .sr-admin-modal-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.25rem; }
      .sr-admin-modal-head h3 { margin: 0; font-size: 1.25rem; color: var(--admin-cream); }
      .sr-admin-modal-actions { display: flex; gap: 0.75rem; margin-top: 1.5rem; }
      .sr-admin-checkbox-label { display: flex; align-items: center; gap: 0.6rem; cursor: pointer; }
      .sr-admin-checkbox-label input { width: auto; }

      @keyframes srFadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }

      @media (max-width: 520px) {
        .sr-admin-item-card { grid-template-columns: 70px 1fr; gap: 0.75rem; }
        .sr-admin-item-actions { grid-column: 1 / -1; flex-direction: row; flex-wrap: wrap; }
        .sr-admin-field-row { grid-template-columns: 1fr; }
      }
    `}} />
  );
}
