"use client";

import { useEffect, useState, useCallback, useMemo, useRef } from "react";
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
/**
 * Calculates current price, strike-through original price, and active discounts.
 * Respects item-level discount first, then site-wide offer.
 */
export function pricing(item, offer = null) {
  const rawPrice = item?.price != null ? Number(item.price) : null;
  if (rawPrice == null || isNaN(rawPrice) || rawPrice <= 0) {
    return {
      price: null,
      originalPrice: null,
      discountPercent: 0,
      hasDiscount: false,
      isNull: true,
      label: "Price at the counter"
    };
  }

  const itemDiscount = Number(item?.discount_percent ?? item?.discountPercent ?? 0);
  const siteDiscount = offer?.is_active && Number(offer?.discount_percent) > 0 ? Number(offer.discount_percent) : 0;

  // Item discount takes precedence, otherwise site offer applies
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

  // Group flat dishes into structured categories matching our UI tabs
  const categories = useMemo(() => {
    if (!isLive || dishes.length === 0) {
      return MENU_CATEGORIES_DEFAULT;
    }

    // Build categories based on active items
    const catMap = new Map();
    // Pre-populate with our standard known category metadata
    MENU_CATEGORIES_DEFAULT.forEach((c) => {
      catMap.set(c.id, {
        id: c.id,
        name: c.name,
        items: []
      });
    });

    dishes.forEach((d) => {
      const catId = d.category || "maharashtrian-dishes";
      if (!catMap.has(catId)) {
        // dynamic new category if added
        catMap.set(catId, {
          id: catId,
          name: {
            en: catId.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
            mr: d.name_mr || catId
          },
          items: []
        });
      }

      catMap.get(catId).items.push({
        id: d.id,
        name: { en: d.name, mr: d.name_mr || d.name },
        marathiName: d.name_mr || d.name,
        price: d.price != null ? Number(d.price) : null,
        discount_percent: d.discount_percent || 0,
        desc: {
          en: d.description || "",
          mr: d.description_mr || d.description || ""
        },
        image: d.image_url || "/images/menu/placeholder.svg",
        sample: Boolean(d.is_sample),
        available: d.is_available !== false,
        featured: Boolean(d.is_featured)
      });
    });

    // Only return categories that have available dishes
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
      // 1. Fetch site offer
      const { data: offerData, error: offerError } = await supabase
        .from("site_offer")
        .select("*")
        .eq("id", 1)
        .single();

      if (!offerError && offerData) {
        setOffer(offerData);
      }

      // 2. Fetch available dishes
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

    // Realtime subscription for instant updates on phone or desktop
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

  const title = lang === "mr" ? (offer.title_mr || offer.title) : offer.title;
  const text = lang === "mr" ? (offer.banner_text_mr || offer.banner_text) : offer.banner_text;

  return (
    <div className="bh-offer-banner" role="banner" aria-label="Restaurant Offer">
      <div className="bh-offer-banner__glow" aria-hidden="true" />
      <div className="bh-offer-banner__content">
        <span className="bh-offer-banner__badge">
          {offer.discount_percent}% OFF
        </span>
        <div className="bh-offer-banner__copy">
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
  const name = lang === "mr" ? (item.marathiName || item.name?.mr) : (item.name?.en || item.name);
  const marathiSubtitle = item.marathiName || item.name?.mr;
  const desc = lang === "mr" ? (item.desc?.mr || item.description_mr) : (item.desc?.en || item.description);

  return (
    <article className="dish hover-lift" data-item-id={item.id}>
      <div className="dish__image image-reveal">
        <img
          src={item.image || item.image_url || "/images/menu/placeholder.svg"}
          alt={name || "Dish image"}
          loading="lazy"
          width="400"
          height="300"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/images/menu/placeholder.svg";
          }}
        />
        <div className="dish__image-overlay" />
        <div className="dish__veg-badge" aria-label="100% Pure Veg" title="100% Pure Veg">
          <span className="dish__veg-dot" />
        </div>

        {/* Price tag with discount badge */}
        <div className="dish__price-tag price-tag">
          {priceInfo.isNull ? (
            <span>{lang === "mr" ? "काउंटीवर किंमत" : "Price at counter"}</span>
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
              <small>{lang === "mr" ? "काउंटीवर किंमत" : "Price at counter"}</small>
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

        {marathiSubtitle && lang !== "mr" && (
          <div className="dish__marathi">{marathiSubtitle}</div>
        )}

        {desc && <p className="dish__desc">{desc}</p>}

        <div className="dish__foot">
          {item.sample ? (
            <span className="pill-sample">* {lang === "mr" ? "नमुना मेनू" : "Sample dish"}</span>
          ) : (
            <span className="dish__house">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              {lang === "mr" ? "पुष्टी केलेली रेसिपी" : "Pure Veg Signature"}
            </span>
          )}

          {onEdit && (
            <button
              type="button"
              className="bh-admin-edit-btn"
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
export function AdminPanel() {
  const [session, setSession] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [activeTab, setActiveTab] = useState("menu"); // "menu" | "add" | "offer"

  // Live admin data
  const [items, setItems] = useState([]);
  const [offer, setOffer] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  // Edit modal / inline edit state
  const [editingItem, setEditingItem] = useState(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  // New dish form state
  const [newDish, setNewDish] = useState({
    name: "",
    name_mr: "",
    category: "maharashtrian-dishes",
    price: "",
    discount_percent: "0",
    description: "",
    description_mr: "",
    image_url: "",
    is_available: true
  });

  const supabase = getSupabase();

  // Load active session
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

  // Check admins table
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

  // Login handler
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

  // Logout handler
  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setSession(null);
    setIsAdmin(false);
    setAuthError("");
  };

  // Photo upload to public "dish-photos" bucket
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

  // Add dish handler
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
        category: "maharashtrian-dishes",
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

  // Save edited dish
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

  // Toggle availability (hide / unhide)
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

  // Delete dish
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

  // Save site-wide offer
  const handleSaveOffer = async (e) => {
    e.preventDefault();
    if (!supabase || !offer) return;

    try {
      const payload = {
        is_active: Boolean(offer.is_active),
        title: offer.title || "Special Offer",
        title_mr: offer.title_mr || "खास ऑफर",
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

  // Filtered dishes for search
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

  // LOGIN SCREEN
  if (!session || !isAdmin) {
    return (
      <div className="bh-admin-root">
        <meta name="robots" content="noindex, nofollow" />
        <AdminStyles />
        <div className="bh-admin-login-wrap">
          <div className="bh-admin-login-card">
            <div className="bh-admin-badge">भंडारा</div>
            <h1>Owner Admin Portal</h1>
            <p className="bh-admin-sub">Manage menu items, prices, discounts and site offers.</p>

            {authError && <div className="bh-admin-alert bh-admin-alert--error">{authError}</div>}

            <form onSubmit={handleLogin} className="bh-admin-form">
              <label>
                <span>Email</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="owner@bhandara.in"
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

              <button type="submit" className="bh-admin-btn bh-admin-btn--primary" disabled={loading}>
                {loading ? "Checking credentials…" : "Sign In to Admin"}
              </button>
            </form>

            <div className="bh-admin-login-foot">
              <small>Protected administrative area for Bhandara Restaurant Hinjawadi.</small>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // LOGGED IN DASHBOARD
  return (
    <div className="bh-admin-root">
      <meta name="robots" content="noindex, nofollow" />
      <AdminStyles />

      <header className="bh-admin-header">
        <div className="bh-admin-header__brand">
          <img
            src="/images/logo.png"
            alt="Bhandara Pure Veg"
            className="bh-admin-logo-mark"
            style={{ width: "36px", height: "36px", borderRadius: "8px", objectFit: "cover" }}
          />
          <div>
            <strong>Bhandara Pure Veg Restaurant</strong>
            <small>Owner Control Panel · Hinjawadi</small>
          </div>
        </div>

        <button type="button" onClick={handleLogout} className="bh-admin-btn bh-admin-btn--sm bh-admin-btn--ghost">
          Sign Out
        </button>
      </header>

      {statusMsg && (
        <div className="bh-admin-toast" role="status">
          ✓ {statusMsg}
        </div>
      )}

      <nav className="bh-admin-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "menu"}
          className={`bh-admin-tab ${activeTab === "menu" ? "is-active" : ""}`}
          onClick={() => setActiveTab("menu")}
        >
          Menu Dishes ({items.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "add"}
          className={`bh-admin-tab ${activeTab === "add" ? "is-active" : ""}`}
          onClick={() => setActiveTab("add")}
        >
          + Add New Dish
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "offer"}
          className={`bh-admin-tab ${activeTab === "offer" ? "is-active" : ""}`}
          onClick={() => setActiveTab("offer")}
        >
          Site-Wide Offer {offer?.is_active && <span className="bh-admin-dot" />}
        </button>
      </nav>

      <main className="bh-admin-body">
        {/* TAB 1: MENU LIST */}
        {activeTab === "menu" && (
          <div className="bh-admin-section">
            <div className="bh-admin-search-bar">
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by dish name or category (e.g. Thali, Paneer, Misal)..."
                className="bh-admin-search-input"
              />
              <span className="bh-admin-count">{filteredItems.length} items</span>
            </div>

            <div className="bh-admin-dishes-list">
              {filteredItems.map((dish) => {
                const priceInfo = pricing(dish, offer);
                return (
                  <div key={dish.id} className={`bh-admin-item-card ${!dish.is_available ? "is-hidden" : ""}`}>
                    <div className="bh-admin-item-media">
                      <img
                        src={dish.image_url || "/images/menu/placeholder.svg"}
                        alt={dish.name}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "/images/menu/placeholder.svg";
                        }}
                      />
                      {!dish.is_available && <span className="bh-admin-badge-hidden">Hidden</span>}
                    </div>

                    <div className="bh-admin-item-details">
                      <div className="bh-admin-item-title-row">
                        <h4>{dish.name}</h4>
                        {dish.name_mr && <span className="bh-admin-item-mr">{dish.name_mr}</span>}
                      </div>

                      <div className="bh-admin-item-cat">
                        {dish.category} · {dish.is_sample ? "Sample Starter" : "Custom Added"}
                      </div>

                      <div className="bh-admin-item-pricing">
                        {priceInfo.isNull ? (
                          <span className="bh-admin-price-null">Price at counter</span>
                        ) : priceInfo.hasDiscount ? (
                          <span className="bh-admin-price-active">
                            <strong>₹{priceInfo.price}</strong>
                            <del>₹{priceInfo.originalPrice}</del>
                            <em className="bh-admin-tag-discount">{priceInfo.discountPercent}% OFF</em>
                          </span>
                        ) : (
                          <span className="bh-admin-price-regular">₹{priceInfo.price}</span>
                        )}
                      </div>
                    </div>

                    <div className="bh-admin-item-actions">
                      <button
                        type="button"
                        onClick={() => setEditingItem({ ...dish })}
                        className="bh-admin-btn bh-admin-btn--sm bh-admin-btn--primary"
                      >
                        Edit Price / Info
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleAvailable(dish)}
                        className={`bh-admin-btn bh-admin-btn--sm ${
                          dish.is_available ? "bh-admin-btn--outline" : "bh-admin-btn--accent"
                        }`}
                      >
                        {dish.is_available ? "Hide Dish" : "Show Dish"}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteDish(dish)}
                        className="bh-admin-btn bh-admin-btn--sm bh-admin-btn--danger"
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

        {/* TAB 2: ADD DISH */}
        {activeTab === "add" && (
          <div className="bh-admin-section">
            <div className="bh-admin-card-box">
              <h3>Add New Dish to Bhandara Menu</h3>
              <p className="bh-admin-hint">Fill in the dish information. Changes appear live on the public website.</p>

              <form onSubmit={handleAddDish} className="bh-admin-grid-form">
                <div className="bh-admin-field">
                  <label htmlFor="dish-name">English Name *</label>
                  <input
                    id="dish-name"
                    type="text"
                    required
                    placeholder="e.g. Masala Dosa or Special Thali"
                    value={newDish.name}
                    onChange={(e) => setNewDish({ ...newDish, name: e.target.value })}
                  />
                </div>

                <div className="bh-admin-field">
                  <label htmlFor="dish-name-mr">Marathi Name (मराठी नाव)</label>
                  <input
                    id="dish-name-mr"
                    type="text"
                    placeholder="उदा. मसाला डोसा किंवा स्पेशल थाळी"
                    value={newDish.name_mr}
                    onChange={(e) => setNewDish({ ...newDish, name_mr: e.target.value })}
                  />
                </div>

                <div className="bh-admin-field">
                  <label htmlFor="dish-category">Category *</label>
                  <select
                    id="dish-category"
                    value={newDish.category}
                    onChange={(e) => setNewDish({ ...newDish, category: e.target.value })}
                  >
                    <option value="thali-limited">Thali Limited (थाळी)</option>
                    <option value="bhandara-special">Bhandara Special (भंडारा स्पेशल)</option>
                    <option value="maharashtrian-dishes">Maharashtrian Dishes (महाराष्ट्रीयन पदार्थ)</option>
                    <option value="punjabi-dishes">Punjabi Dishes (पंजाबी पदार्थ)</option>
                    <option value="snacks">Snacks & Chaat (नाश्ता व चाट)</option>
                    <option value="pav-bhaji">Pav Bhaji (पाव भाजी)</option>
                    <option value="chinese">Chinese (चायनीज)</option>
                    <option value="dal">Dal (दाल)</option>
                    <option value="rice">Rice (भात व बिर्याणी)</option>
                    <option value="roti">Roti / Naan (पोळी व नान)</option>
                    <option value="sweet">Sweet (गोड पदार्थ)</option>
                    <option value="sandwich">Sandwich (सँडविच)</option>
                    <option value="milkshake">Milkshake (मिल्कशेक)</option>
                    <option value="hot-cold-drinks">Hot / Cold Drinks (चहा व पेये)</option>
                    <option value="soup">Soup (सूप)</option>
                    <option value="raita-salad">Raita / Salad (कोशिंबीर)</option>
                    <option value="papad">Papad (पापड)</option>
                  </select>
                </div>

                <div className="bh-admin-field-row">
                  <div className="bh-admin-field">
                    <label htmlFor="dish-price">Price (₹)</label>
                    <input
                      id="dish-price"
                      type="number"
                      step="1"
                      min="0"
                      placeholder="Leave blank for 'Price at counter'"
                      value={newDish.price}
                      onChange={(e) => setNewDish({ ...newDish, price: e.target.value })}
                    />
                  </div>

                  <div className="bh-admin-field">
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

                <div className="bh-admin-field">
                  <label htmlFor="dish-desc">English Description</label>
                  <textarea
                    id="dish-desc"
                    rows="2"
                    placeholder="Short appetizing description..."
                    value={newDish.description}
                    onChange={(e) => setNewDish({ ...newDish, description: e.target.value })}
                  />
                </div>

                <div className="bh-admin-field">
                  <label htmlFor="dish-desc-mr">Marathi Description (मराठी वर्णन)</label>
                  <textarea
                    id="dish-desc-mr"
                    rows="2"
                    placeholder="स्वादिष्ट पदार्थाचे वर्णन..."
                    value={newDish.description_mr}
                    onChange={(e) => setNewDish({ ...newDish, description_mr: e.target.value })}
                  />
                </div>

                {/* Photo Upload Section */}
                <div className="bh-admin-field">
                  <label>Dish Photo (Upload or Paste URL)</label>
                  <div className="bh-admin-photo-upload-wrap">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handlePhotoUpload(file, (url) => setNewDish({ ...newDish, image_url: url }));
                      }}
                      className="bh-admin-file-input"
                    />
                    <input
                      type="url"
                      placeholder="Or paste image URL (Unsplash / CDN)..."
                      value={newDish.image_url}
                      onChange={(e) => setNewDish({ ...newDish, image_url: e.target.value })}
                    />
                  </div>
                  {newDish.image_url && (
                    <div className="bh-admin-photo-preview">
                      <img src={newDish.image_url} alt="Preview" />
                      <span>Photo Preview</span>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={uploadingPhoto}
                  className="bh-admin-btn bh-admin-btn--primary bh-admin-btn--lg"
                >
                  Save & Publish Dish
                </button>
              </form>
            </div>
          </div>
        )}

        {/* TAB 3: SITE-WIDE OFFER */}
        {activeTab === "offer" && offer && (
          <div className="bh-admin-section">
            <div className="bh-admin-card-box">
              <h3>Site-Wide Promotion & Offer Banner</h3>
              <p className="bh-admin-hint">
                Turn on to display an announcement banner across the top of the menu and apply a restaurant-wide
                discount to all eligible dishes.
              </p>

              <form onSubmit={handleSaveOffer} className="bh-admin-grid-form">
                <div className="bh-admin-toggle-field">
                  <label className="bh-admin-switch">
                    <input
                      type="checkbox"
                      checked={offer.is_active}
                      onChange={(e) => setOffer({ ...offer, is_active: e.target.checked })}
                    />
                    <span className="bh-admin-slider" />
                  </label>
                  <span>
                    <strong>{offer.is_active ? "Offer is LIVE on public site" : "Offer is currently OFF"}</strong>
                    <small>Toggle to show or hide the banner on the menu</small>
                  </span>
                </div>

                <div className="bh-admin-field">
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

                <div className="bh-admin-field">
                  <label htmlFor="offer-title">Banner Heading (English)</label>
                  <input
                    id="offer-title"
                    type="text"
                    value={offer.title || ""}
                    onChange={(e) => setOffer({ ...offer, title: e.target.value })}
                  />
                </div>

                <div className="bh-admin-field">
                  <label htmlFor="offer-title-mr">Banner Heading (मराठी)</label>
                  <input
                    id="offer-title-mr"
                    type="text"
                    value={offer.title_mr || ""}
                    onChange={(e) => setOffer({ ...offer, title_mr: e.target.value })}
                  />
                </div>

                <div className="bh-admin-field">
                  <label htmlFor="offer-text">Banner Announcement Message (English)</label>
                  <textarea
                    id="offer-text"
                    rows="2"
                    value={offer.banner_text || ""}
                    onChange={(e) => setOffer({ ...offer, banner_text: e.target.value })}
                  />
                </div>

                <div className="bh-admin-field">
                  <label htmlFor="offer-text-mr">Banner Announcement Message (मराठी)</label>
                  <textarea
                    id="offer-text-mr"
                    rows="2"
                    value={offer.banner_text_mr || ""}
                    onChange={(e) => setOffer({ ...offer, banner_text_mr: e.target.value })}
                  />
                </div>

                <button type="submit" className="bh-admin-btn bh-admin-btn--primary bh-admin-btn--lg">
                  Save Offer Settings
                </button>
              </form>
            </div>
          </div>
        )}

        {/* EDIT MODAL */}
        {editingItem && (
          <div className="bh-admin-modal-overlay" onClick={() => setEditingItem(null)}>
            <div className="bh-admin-modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="bh-admin-modal-head">
                <h3>Edit: {editingItem.name}</h3>
                <button
                  type="button"
                  className="bh-admin-btn bh-admin-btn--sm bh-admin-btn--ghost"
                  onClick={() => setEditingItem(null)}
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSaveEdit} className="bh-admin-grid-form">
                <div className="bh-admin-field">
                  <label>Dish Name (English)</label>
                  <input
                    type="text"
                    required
                    value={editingItem.name}
                    onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                  />
                </div>

                <div className="bh-admin-field">
                  <label>Marathi Name (मराठी)</label>
                  <input
                    type="text"
                    value={editingItem.name_mr || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, name_mr: e.target.value })}
                  />
                </div>

                <div className="bh-admin-field-row">
                  <div className="bh-admin-field">
                    <label>Price in ₹ (leave blank for 'Price at counter')</label>
                    <input
                      type="number"
                      step="1"
                      min="0"
                      value={editingItem.price ?? ""}
                      onChange={(e) => setEditingItem({ ...editingItem, price: e.target.value })}
                    />
                  </div>

                  <div className="bh-admin-field">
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

                <div className="bh-admin-field">
                  <label>Category</label>
                  <select
                    value={editingItem.category}
                    onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                  >
                    <option value="thali-limited">Thali Limited (थाळी)</option>
                    <option value="bhandara-special">Bhandara Special (भंडारा स्पेशल)</option>
                    <option value="maharashtrian-dishes">Maharashtrian Dishes (महाराष्ट्रीयन पदार्थ)</option>
                    <option value="punjabi-dishes">Punjabi Dishes (पंजाबी पदार्थ)</option>
                    <option value="snacks">Snacks & Chaat (नाश्ता व चाट)</option>
                    <option value="pav-bhaji">Pav Bhaji (पाव भाजी)</option>
                    <option value="chinese">Chinese (चायनीज)</option>
                    <option value="dal">Dal (दाल)</option>
                    <option value="rice">Rice (भात व बिर्याणी)</option>
                    <option value="roti">Roti / Naan (पोळी व नान)</option>
                    <option value="sweet">Sweet (गोड पदार्थ)</option>
                    <option value="sandwich">Sandwich (सँडविच)</option>
                    <option value="milkshake">Milkshake (मिल्कशेक)</option>
                    <option value="hot-cold-drinks">Hot / Cold Drinks (चहा व पेये)</option>
                    <option value="soup">Soup (सूप)</option>
                    <option value="raita-salad">Raita / Salad (कोशिंबीर)</option>
                    <option value="papad">Papad (पापड)</option>
                  </select>
                </div>

                <div className="bh-admin-field">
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

                <div className="bh-admin-field">
                  <label className="bh-admin-checkbox-label">
                    <input
                      type="checkbox"
                      checked={editingItem.is_available !== false}
                      onChange={(e) => setEditingItem({ ...editingItem, is_available: e.target.checked })}
                    />
                    <span>Available on menu (uncheck to temporarily hide from guests)</span>
                  </label>
                </div>

                <div className="bh-admin-modal-actions">
                  <button type="submit" className="bh-admin-btn bh-admin-btn--primary">
                    Save Changes
                  </button>
                  <button
                    type="button"
                    className="bh-admin-btn bh-admin-btn--outline"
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
   7. STYLES (Mobile-first, phone 375px+ tested, 16px min inputs)
   ============================================================ */
export function AdminStyles() {
  return (
    <style dangerouslySetInnerHTML={{ __html: `
      /* Admin tokens matching Bhandara design system */
      .bh-admin-root {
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

      /* Offer Banner at top of menu */
      .bh-offer-banner {
        position: relative;
        overflow: hidden;
        margin-bottom: 2rem;
        padding: 1rem 1.25rem;
        border-radius: 14px;
        background: linear-gradient(135deg, rgba(246, 190, 90, 0.16), rgba(242, 154, 46, 0.08));
        border: 1px solid var(--admin-gold);
        box-shadow: 0 10px 30px -10px rgba(246, 190, 90, 0.3);
      }
      .bh-offer-banner__glow {
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at 20% 50%, rgba(246, 190, 90, 0.2), transparent 70%);
        pointer-events: none;
      }
      .bh-offer-banner__content {
        position: relative;
        display: flex;
        align-items: center;
        gap: 0.85rem;
        flex-wrap: wrap;
      }
      .bh-offer-banner__badge {
        display: inline-block;
        padding: 0.3rem 0.65rem;
        border-radius: 99px;
        background: linear-gradient(135deg, #ffd98a, #f29a2e);
        color: #1a1004;
        font-weight: 800;
        font-size: 0.82rem;
        letter-spacing: 0.04em;
        box-shadow: 0 4px 12px rgba(246, 190, 90, 0.4);
      }
      .bh-offer-banner__copy {
        font-size: 0.95rem;
        color: var(--admin-cream);
      }
      .bh-offer-banner__copy strong {
        color: var(--admin-gold);
      }

      /* Price discount badges on public cards */
      .dish__price-discounted {
        display: inline-flex;
        align-items: baseline;
        gap: 0.4rem;
      }
      .dish__price-current {
        color: var(--admin-gold);
        font-weight: 700;
      }
      .dish__price-old {
        opacity: 0.6;
        font-size: 0.78em;
      }
      .dish__price-badge {
        font-size: 0.65rem;
        font-weight: 800;
        background: #e2762a;
        color: #fff;
        padding: 0.1rem 0.35rem;
        border-radius: 4px;
        margin-left: 0.1rem;
      }
      .dish__price-strike {
        opacity: 0.55;
        font-size: 0.85em;
        margin-right: 0.25rem;
      }
      .dish__price-gold {
        color: var(--admin-gold);
      }
      .bh-admin-edit-btn {
        background: none;
        border: 1px solid var(--admin-border);
        color: var(--admin-gold);
        padding: 0.2rem 0.6rem;
        border-radius: 6px;
        font-size: 0.75rem;
        cursor: pointer;
        margin-left: auto;
      }

      /* Login Screen */
      .bh-admin-login-wrap {
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        padding: 1.5rem;
      }
      .bh-admin-login-card {
        width: 100%;
        max-width: 420px;
        background: var(--admin-panel);
        border: 1px solid var(--admin-border);
        border-radius: 20px;
        padding: clamp(1.5rem, 5vw, 2.5rem);
        box-shadow: 0 25px 60px -15px rgba(0, 0, 0, 0.8);
      }
      .bh-admin-badge {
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
      .bh-admin-login-card h1 {
        font-size: 1.65rem;
        margin: 0 0 0.5rem;
        color: var(--admin-cream);
      }
      .bh-admin-sub {
        font-size: 0.9rem;
        color: var(--admin-muted);
        margin: 0 0 1.5rem;
        line-height: 1.5;
      }
      .bh-admin-login-foot {
        margin-top: 1.75rem;
        text-align: center;
        color: var(--admin-muted);
        font-size: 0.78rem;
      }

      /* Header & Nav */
      .bh-admin-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 1rem 1.5rem;
        border-bottom: 1px solid var(--admin-border);
        background: rgba(13, 21, 16, 0.85);
        backdrop-filter: blur(12px);
        position: sticky;
        top: 0;
        z-index: 50;
      }
      .bh-admin-header__brand {
        display: flex;
        align-items: center;
        gap: 0.75rem;
      }
      .bh-admin-logo-mark {
        width: 38px;
        height: 38px;
        border-radius: 10px;
        background: rgba(246, 190, 90, 0.15);
        color: var(--admin-gold);
        display: grid;
        place-items: center;
        font-weight: 700;
        font-size: 1.15rem;
        border: 1px solid var(--admin-border);
      }
      .bh-admin-header__brand strong {
        display: block;
        font-size: 0.95rem;
        color: var(--admin-cream);
      }
      .bh-admin-header__brand small {
        color: var(--admin-muted);
        font-size: 0.75rem;
      }

      /* Tabs */
      .bh-admin-tabs {
        display: flex;
        gap: 0.5rem;
        padding: 1rem 1.5rem 0;
        overflow-x: auto;
        border-bottom: 1px solid var(--admin-border);
        -webkit-overflow-scrolling: touch;
      }
      .bh-admin-tab {
        background: none;
        border: none;
        border-bottom: 2px solid transparent;
        color: var(--admin-muted);
        padding: 0.75rem 1rem;
        font-size: 0.92rem;
        font-weight: 600;
        cursor: pointer;
        white-space: nowrap;
        position: relative;
        min-height: 44px; /* Touch target */
      }
      .bh-admin-tab.is-active {
        color: var(--admin-gold);
        border-bottom-color: var(--admin-gold);
      }
      .bh-admin-dot {
        display: inline-block;
        width: 8px;
        height: 8px;
        background: var(--admin-success);
        border-radius: 50%;
        margin-left: 0.4rem;
      }

      /* Body & Layout */
      .bh-admin-body {
        max-width: 900px;
        margin: 0 auto;
        padding: 1.5rem 1rem;
      }
      .bh-admin-search-bar {
        display: flex;
        align-items: center;
        gap: 0.85rem;
        margin-bottom: 1.25rem;
        flex-wrap: wrap;
      }
      .bh-admin-search-input {
        flex: 1;
        min-width: 240px;
        min-height: 44px;
        padding: 0.75rem 1rem;
        border-radius: 10px;
        border: 1px solid var(--admin-border);
        background: var(--admin-panel);
        color: var(--admin-cream);
        font-size: 16px; /* Prevents iOS auto-zoom */
      }
      .bh-admin-count {
        font-size: 0.85rem;
        color: var(--admin-muted);
      }

      /* Item Cards in List */
      .bh-admin-dishes-list {
        display: grid;
        gap: 0.85rem;
      }
      .bh-admin-item-card {
        display: grid;
        grid-template-columns: 84px 1fr auto;
        gap: 1rem;
        align-items: center;
        background: var(--admin-panel);
        border: 1px solid rgba(255, 178, 63, 0.14);
        border-radius: 14px;
        padding: 0.85rem;
        transition: border-color 0.2s;
      }
      .bh-admin-item-card:hover {
        border-color: var(--admin-border);
      }
      .bh-admin-item-card.is-hidden {
        opacity: 0.6;
        border-style: dashed;
      }
      .bh-admin-item-media {
        position: relative;
        width: 84px;
        height: 72px;
        border-radius: 8px;
        overflow: hidden;
        background: #000;
      }
      .bh-admin-item-media img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .bh-admin-badge-hidden {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.65);
        color: #fff;
        display: grid;
        place-items: center;
        font-size: 0.7rem;
        font-weight: 700;
        text-transform: uppercase;
      }
      .bh-admin-item-details h4 {
        margin: 0;
        font-size: 1rem;
        color: var(--admin-cream);
      }
      .bh-admin-item-title-row {
        display: flex;
        align-items: baseline;
        gap: 0.5rem;
        flex-wrap: wrap;
      }
      .bh-admin-item-mr {
        font-size: 0.85rem;
        color: var(--admin-gold);
      }
      .bh-admin-item-cat {
        font-size: 0.75rem;
        color: var(--admin-muted);
        margin: 0.2rem 0;
      }
      .bh-admin-item-pricing {
        font-size: 0.95rem;
        margin-top: 0.2rem;
      }
      .bh-admin-price-regular {
        font-weight: 700;
        color: var(--admin-gold);
      }
      .bh-admin-price-null {
        font-size: 0.82rem;
        color: var(--admin-muted);
        font-style: italic;
      }
      .bh-admin-price-active strong {
        color: var(--admin-gold);
        margin-right: 0.35rem;
      }
      .bh-admin-price-active del {
        color: var(--admin-muted);
        font-size: 0.85em;
        margin-right: 0.4rem;
      }
      .bh-admin-tag-discount {
        font-style: normal;
        font-size: 0.72rem;
        font-weight: 700;
        background: #e2762a;
        color: #fff;
        padding: 0.15rem 0.4rem;
        border-radius: 4px;
      }

      .bh-admin-item-actions {
        display: flex;
        flex-direction: column;
        gap: 0.4rem;
      }

      /* Card Boxes & Forms */
      .bh-admin-card-box {
        background: var(--admin-panel);
        border: 1px solid var(--admin-border);
        border-radius: 16px;
        padding: clamp(1.25rem, 4vw, 2rem);
      }
      .bh-admin-card-box h3 {
        margin: 0 0 0.35rem;
        font-size: 1.35rem;
        color: var(--admin-cream);
      }
      .bh-admin-hint {
        font-size: 0.85rem;
        color: var(--admin-muted);
        margin: 0 0 1.5rem;
        line-height: 1.5;
      }

      /* Forms & Inputs — 16px min prevents iOS zoom */
      .bh-admin-grid-form {
        display: grid;
        gap: 1.15rem;
      }
      .bh-admin-field {
        display: grid;
        gap: 0.4rem;
      }
      .bh-admin-field label {
        font-size: 0.85rem;
        font-weight: 600;
        color: var(--admin-gold);
      }
      .bh-admin-field input,
      .bh-admin-field select,
      .bh-admin-field textarea {
        width: 100%;
        padding: 0.75rem 0.9rem;
        background: rgba(7, 11, 8, 0.7);
        border: 1px solid var(--admin-border);
        border-radius: 8px;
        color: var(--admin-cream);
        font-size: 16px; /* 16px min for mobile touch */
        box-sizing: border-box;
      }
      .bh-admin-field-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0.85rem;
      }
      .bh-admin-photo-upload-wrap {
        display: grid;
        gap: 0.5rem;
      }
      .bh-admin-photo-preview {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        margin-top: 0.5rem;
      }
      .bh-admin-photo-preview img {
        width: 64px;
        height: 64px;
        object-fit: cover;
        border-radius: 6px;
        border: 1px solid var(--admin-border);
      }

      /* Buttons — min 44px for thumb tap */
      .bh-admin-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 44px;
        padding: 0.65rem 1.25rem;
        border-radius: 8px;
        font-weight: 600;
        font-size: 0.92rem;
        cursor: pointer;
        border: none;
        transition: background 0.2s, transform 0.15s;
        text-decoration: none;
      }
      .bh-admin-btn--sm {
        min-height: 36px;
        padding: 0.4rem 0.75rem;
        font-size: 0.82rem;
      }
      .bh-admin-btn--lg {
        min-height: 50px;
        font-size: 1.05rem;
      }
      .bh-admin-btn--primary {
        background: linear-gradient(135deg, #ffd98a, #f29a2e);
        color: #161005;
      }
      .bh-admin-btn--primary:hover {
        background: linear-gradient(135deg, #ffe0a3, #f5a842);
      }
      .bh-admin-btn--outline {
        background: none;
        border: 1px solid var(--admin-border);
        color: var(--admin-cream);
      }
      .bh-admin-btn--ghost {
        background: none;
        color: var(--admin-muted);
      }
      .bh-admin-btn--ghost:hover {
        color: var(--admin-cream);
      }
      .bh-admin-btn--danger {
        background: rgba(239, 68, 68, 0.15);
        color: #fca5a5;
        border: 1px solid rgba(239, 68, 68, 0.35);
      }
      .bh-admin-btn--accent {
        background: rgba(34, 197, 94, 0.15);
        color: #86efac;
        border: 1px solid rgba(34, 197, 94, 0.35);
      }

      /* Toggle switch */
      .bh-admin-toggle-field {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 0.85rem;
        border: 1px solid var(--admin-border);
        border-radius: 10px;
        background: rgba(7, 11, 8, 0.5);
      }
      .bh-admin-switch {
        position: relative;
        display: inline-block;
        width: 52px;
        height: 28px;
        flex-shrink: 0;
      }
      .bh-admin-switch input {
        opacity: 0;
        width: 0;
        height: 0;
      }
      .bh-admin-slider {
        position: absolute;
        cursor: pointer;
        inset: 0;
        background-color: #374151;
        transition: 0.3s;
        border-radius: 34px;
      }
      .bh-admin-slider:before {
        position: absolute;
        content: "";
        height: 20px;
        width: 20px;
        left: 4px;
        bottom: 4px;
        background-color: white;
        transition: 0.3s;
        border-radius: 50%;
      }
      .bh-admin-switch input:checked + .bh-admin-slider {
        background-color: var(--admin-gold);
      }
      .bh-admin-switch input:checked + .bh-admin-slider:before {
        transform: translateX(24px);
      }
      .bh-admin-toggle-field strong {
        display: block;
        font-size: 0.95rem;
      }
      .bh-admin-toggle-field small {
        color: var(--admin-muted);
      }

      /* Toast & Alerts */
      .bh-admin-toast {
        position: fixed;
        bottom: 1.5rem;
        right: 1.5rem;
        background: #166534;
        color: #dcfce7;
        padding: 0.85rem 1.25rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.6);
        z-index: 999;
        font-weight: 600;
        animation: bhFadeIn 0.3s ease;
      }
      .bh-admin-alert {
        padding: 0.85rem 1rem;
        border-radius: 8px;
        font-size: 0.85rem;
        margin-bottom: 1rem;
      }
      .bh-admin-alert--error {
        background: rgba(239, 68, 68, 0.15);
        border: 1px solid rgba(239, 68, 68, 0.4);
        color: #fca5a5;
      }

      /* Modal for editing */
      .bh-admin-modal-overlay {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.75);
        backdrop-filter: blur(8px);
        display: grid;
        place-items: center;
        padding: 1rem;
        z-index: 100;
      }
      .bh-admin-modal-content {
        background: var(--admin-panel);
        border: 1px solid var(--admin-border);
        border-radius: 16px;
        width: 100%;
        max-width: 520px;
        max-height: 90vh;
        overflow-y: auto;
        padding: 1.5rem;
        box-shadow: 0 25px 60px rgba(0, 0, 0, 0.9);
      }
      .bh-admin-modal-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 1.25rem;
      }
      .bh-admin-modal-head h3 {
        margin: 0;
        font-size: 1.25rem;
        color: var(--admin-cream);
      }
      .bh-admin-modal-actions {
        display: flex;
        gap: 0.75rem;
        margin-top: 1.5rem;
      }

      @keyframes bhFadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }

      /* Mobile 375px adjustments */
      @media (max-width: 520px) {
        .bh-admin-item-card {
          grid-template-columns: 70px 1fr;
          gap: 0.75rem;
        }
        .bh-admin-item-actions {
          grid-column: 1 / -1;
          flex-direction: row;
          flex-wrap: wrap;
        }
        .bh-admin-field-row {
          grid-template-columns: 1fr;
        }
      }
    `}} />
  );
}
