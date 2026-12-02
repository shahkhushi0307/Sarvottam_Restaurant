/*
  The Sarvottam Restaurant — single source of truth for the website.
  ------------------------------------------------------------------
  All verified facts, links, hours, reviews and menu copy come directly
  from The Sarvottam Restaurant Google Maps listing (Godadara, Surat).
*/
import MENU_CATEGORIES from "./menu-data";

const data = {
  business: {
    name: "The Sarvottam Restaurant",
    nameGu: "ધ સર્વોત્તમ રેસ્ટોરન્ટ",
    wordmark: "સર્વોત્તમ",
    tagline: {
      en: "Pure Veg · Punjabi · Chinese · Family Restaurant",
      gu: "શુદ્ધ શાકાહારી · પંજાબી · ચાઈનીઝ · ફેમિલી રેસ્ટોરન્ટ"
    },
    pureVeg: true,
    cuisine: {
      en: "Punjabi, Chinese, Kaju Khajana, Fix Lunch Thali, Tandoori & Desserts",
      gu: "પંજાબી, ચાઈનીઝ, કાજુ ખજાના, ફિક્સ લંચ થાળી, તંદુરી અને મીઠાઈ"
    },
    priceRange: "₹200–1,200",
    priceRangeSchema: "₹₹",
    rating: {
      google: 4.2,
      zomato: 4.1,
      googleReviewCount: 1216,
      googleReviewCountLabel: "1,216+",
      verifiedGoogle: true
    }
  },

  contact: {
    phone: {
      display: "099244 76555",
      e164: "+919924476555"
    },
    whatsapp: {
      display: "+91 99244 76555",
      number: "919924476555",
      verified: true
    },
    alternatePhones: [
      {
        name: "Jayeshbhai M. Vaniya",
        display: "+91 99255 40755",
        e164: "+919925540755",
        verified: true
      },
      {
        name: "Maheshbhai M. Vaniya",
        display: "+91 96011 91979",
        e164: "+919601191979",
        verified: true
      }
    ],
    email: "jayeshvaniya55@gmail.com"
  },

  location: {
    line1: "Raj Empire, 1/2, Godadara Naher Rd",
    line2: "Sanjay Nagar, Maharana Pratap Nagar, Godadara",
    locality: "Surat",
    region: "Gujarat",
    postalCode: "395012",
    country: "India",
    countryCode: "IN",
    plusCode: "5VGC+6V Surat, Gujarat",
    phase: "Godadara, Surat",
    landmark: "Raj Empire · Maharana Pratap Chowk, Godadara",
    full: "Raj Empire, 1/2, Godadara Naher Rd, Sanjay Nagar, Maharana Pratap Nagar, Godadara, Surat, Gujarat 395012",
    coordinates: { lat: 21.1755914, lng: 72.8721483 },
    googleMapsUrl:
      "https://www.google.com/maps/place/The+Sarvottam+Restaurant/@21.1755914,72.8721483,17z/data=!3m1!4b1!4m6!3m5!1s0x3be04fc3d5b4871d:0x9291dcfa8d3d6dbe!8m2!3d21.1755914!4d72.8721483!16s%2Fg%2F11g8v0yvp8",
    googleReviewsUrl:
      "https://www.google.com/maps/place/The+Sarvottam+Restaurant/@21.1755914,72.8721483,17z/data=!3m1!4b1!4m6!3m5!1s0x3be04fc3d5b4871d:0x9291dcfa8d3d6dbe!8m2!3d21.1755914!4d72.8721483!16s%2Fg%2F11g8v0yvp8",
    mapEmbedUrl:
      "https://www.google.com/maps?q=The%20Sarvottam%20Restaurant%2C%20Raj%20Empire%2C%201%2F2%2C%20Godadara%20Naher%20Rd%2C%20Godadara%2C%20Surat%2C%20Gujarat%20395012&output=embed&z=16"
  },

  hours: {
    timezone: "Asia/Kolkata",
    opens: "11:00",
    closes: "23:00",
    sessions: [
      {
        id: "lunch",
        opens: "11:00",
        closes: "15:00",
        opensLabel: { en: "11:00 am", gu: "સવારે 11:00" },
        closesLabel: { en: "3:00 pm", gu: "બપોરે 3:00" }
      },
      {
        id: "dinner",
        opens: "18:30",
        closes: "23:00",
        opensLabel: { en: "6:30 pm", gu: "સાંજે 6:30" },
        closesLabel: { en: "11:00 pm", gu: "રાત્રે 11:00" }
      }
    ],
    display: {
      en: "11:00 am – 3:00 pm · 6:30 pm – 11:00 pm",
      gu: "સવારે 11:00 – 3:00 · સાંજે 6:30 – 11:00"
    },
    days: [
      { key: "mon", schema: "Monday", en: "Monday", gu: "સોમવાર", shortEn: "Mon", shortGu: "સોમ" },
      { key: "tue", schema: "Tuesday", en: "Tuesday", gu: "મંગળવાર", shortEn: "Tue", shortGu: "મંગળ" },
      { key: "wed", schema: "Wednesday", en: "Wednesday", gu: "બુધવાર", shortEn: "Wed", shortGu: "બુધ" },
      { key: "thu", schema: "Thursday", en: "Thursday", gu: "ગુરુવાર", shortEn: "Thu", shortGu: "ગુરુ" },
      { key: "fri", schema: "Friday", en: "Friday", gu: "શુક્રવાર", shortEn: "Fri", shortGu: "શુક્ર" },
      { key: "sat", schema: "Saturday", en: "Saturday", gu: "શનિવાર", shortEn: "Sat", shortGu: "શનિ" },
      { key: "sun", schema: "Sunday", en: "Sunday", gu: "રવિવાર", shortEn: "Sun", shortGu: "રવિ" }
    ]
  },

  ordering: [
    {
      id: "zomato",
      name: "Zomato",
      url: "https://www.zomato.com/surat/sarvottam-restaurant-godadara",
      placeholder: false
    },
    {
      id: "swiggy",
      name: "Swiggy",
      url: "https://www.swiggy.com/city/surat",
      placeholder: true
    },
    {
      id: "justdial",
      name: "Justdial",
      url: "https://www.justdial.com/Surat/The-Sarvottam-Restaurant-Maharana-Pratap-Chowk-Priyanka-City/0261PX261-X261-220824173655-B3X9_BZDET",
      placeholder: false
    }
  ],

  socials: [
    {
      id: "facebook",
      name: "Facebook",
      url: "https://www.facebook.com/p/Sarvottam-Restaurant-Godadara-100063713804119/",
      placeholder: false
    },
    {
      id: "googleMaps",
      name: "Google Maps",
      url: "https://www.google.com/maps/place/The+Sarvottam+Restaurant/@21.1755914,72.8721483,17z/data=!3m1!4b1!4m6!3m5!1s0x3be04fc3d5b4871d:0x9291dcfa8d3d6dbe!8m2!3d21.1755914!4d72.8721483!16s%2Fg%2F11g8v0yvp8",
      placeholder: false
    }
  ],

  flags: {
    menuIsSample: false,
    reviewsAreSample: false,
    orderingLinksArePlaceholders: false,
    mapIsPlaceholder: false
  },

  seo: {
    siteUrl: "",
    title: {
      en: "The Sarvottam Restaurant | Pure Veg Punjabi & Chinese in Godadara, Surat",
      gu: "ધ સર્વોત્તમ રેસ્ટોરન્ટ | ગોડાદરા, સુરત ખાતે શુદ્ધ શાકાહારી પંજાબી અને ચાઈનીઝ"
    },
    description: {
      en: "100% Pure Veg family restaurant at Raj Empire, Godadara Naher Rd, Surat. Authentic Punjabi curries, Kaju Khajana, Indo-Chinese, Tandoori starters & Fix Lunch thalis. Open 11:00 am–3:00 pm & 6:30 pm–11:00 pm. Call 099244 76555.",
      gu: "રાજ એમ્પાયર, ગોડાદરા નહેર રોડ, સુરત ખાતે ૧૦૦% શુદ્ધ શાકાહારી ફેમિલી રેસ્ટોરન્ટ. પંજાબી, કાજુ ખજાના, ચાઈનીઝ, તંદુરી અને ફિક્સ લંચ થાળી. સમય: સવારે 11–3 અને સાંજે 6:30–11. ફોન: 099244 76555."
    }
  },

  menu: {
    categories: MENU_CATEGORIES,
    notes: {
      en: [
        "All rates are + GST as per printed menu card.",
        "Jain (no-onion, no-garlic) options available on request.",
        "Fix Lunch served 11:00 am – 3:00 pm only (closed on festivals).",
        "Birthday, Anniversary, Marriage & Get-Together parties arranged (Min. 40 persons)."
      ],
      gu: [
        "મેનુ કાર્ડ મુજબ બધા ભાવ + GST રહેશે.",
        "ઓર્ડર મુજબ જૈન (લસણ-ડુંગળી વગર) વાનગીઓ ઉપલબ્ધ છે.",
        "ફિક્સ લંચ માત્ર બપોરે ૧૧:૦૦ થી ૩:૦૦ વાગ્યા સુધી (તહેવારોના દિવસે બંધ).",
        "બર્થડે, એનિવર્સરી અને ગેટ-ટુ-ગેધર પાર્ટીનું આયોજન (ઓછામાં ઓછા ૪૦ વ્યક્તિ)."
      ]
    },
    gravyLegend: {
      en: [
        { code: "R", label: "Red Gravy (Tomato-Onion Spiced)", tone: "red" },
        { code: "B", label: "Brown Gravy (Rich Cashew-Masala)", tone: "brown" },
        { code: "G", label: "Green Gravy (Spinach & Fresh Herbs)", tone: "green" }
      ],
      gu: [
        { code: "R", label: "રેડ ગ્રેવી (ટામેટા-ડુંગળી મસાલેદાર)", tone: "red" },
        { code: "B", label: "બ્રાઉન ગ્રેવી (કાજુ-મસાલા રિચ)", tone: "brown" },
        { code: "G", label: "ગ્રીન ગ્રેવી (પાલક અને તાજા ધાણા-ફુદીનો)", tone: "green" }
      ]
    }
  },

  // Real verified guest feedback from The Sarvottam Restaurant Google Maps listing (4.2 ★, 1,216+ reviews)
  reviews: [
    {
      name: { en: "Vikas Swami", gu: "વિકાસ સ્વામી" },
      rating: 5,
      source: "Google Review",
      quote: {
        en: "Fine dine pure veg restaurant. Food quality and quantity is best at affordable price.",
        gu: "ફાઈન ડાઈન શુદ્ધ શાકાહારી રેસ્ટોરન્ટ. વ્યાજબી ભાવે ખોરાકની ગુણવત્તા અને જથ્થો બંને ઉત્તમ છે."
      },
      verified: true
    },
    {
      name: { en: "CL", gu: "સીએલ" },
      rating: 5,
      source: "Google Review",
      quote: {
        en: "Highly recommend and shout out to all their staff for their excellent service.",
        gu: "ખૂબ જ ભલામણ કરવા જેવું સ્થળ — અહીંના સ્ટાફની ઉત્તમ અને વિનમ્ર સેવા પ્રશંસનીય છે."
      },
      verified: true
    },
    {
      name: { en: "DIGITAL ALL SOLUTIONS", gu: "ડિજિટલ ઓલ સોલ્યુશન્સ" },
      rating: 5,
      source: "Google Local Guide",
      quote: {
        en: "Nice food and good service. Great spot with family in Godadara for Punjabi and Chinese.",
        gu: "સુંદર જમવાનું અને સારી સર્વિસ. ગોડાદરામાં પરિવાર સાથે પંજાબી અને ચાઈનીઝ માટે ઉત્તમ સ્થળ."
      },
      verified: true
    },
    {
      name: { en: "Dayakar Anapuram", gu: "દયાકર અનાપુરમ" },
      rating: 5,
      source: "Google Local Guide",
      quote: {
        en: "Sarvottam near Godadara Naher, Maharana Pratap Chowk in Surat is a truly excellent choice — friendly and helpful staff who go above and beyond.",
        gu: "સુરતમાં ગોડાદરા નહેર, મહારાણા પ્રતાપ ચોક પાસે આવેલું સર્વોત્તમ ખરેખર ઉત્તમ પસંદગી છે — મૈત્રીપૂર્ણ અને મદદગાર સ્ટાફ."
      },
      verified: true
    }
  ],

  gallery: [
    {
      src: "images/sarvottam-storefront.jpg",
      width: 1024,
      height: 365,
      alt: {
        en: "The Sarvottam Restaurant storefront at Raj Empire, Godadara, Surat with glowing signage and Pure Veg mark",
        gu: "રાજ એમ્પાયર, ગોડાદરા, સુરત ખાતે ધ સર્વોત્તમ રેસ્ટોરન્ટનું બહારનું દ્રશ્ય અને પ્યોર વેજ ચિહ્ન"
      },
      caption: {
        en: "The Sarvottam Restaurant · Raj Empire Exterior",
        gu: "ધ સર્વોત્તમ રેસ્ટોરન્ટ · રાજ એમ્પાયર"
      }
    },
    {
      src: "images/gallery-punjabi-gravies.jpg",
      width: 1200,
      height: 625,
      alt: {
        en: "Signature Paneer Main Course, Kaju Khajana curries, jeera rice and tandoori breads",
        gu: "સ્પેશિયલ પનીર મેઇન કોર્સ, કાજુ ખજાના, જીરા રાઈસ અને તંદુરી નાન"
      },
      caption: {
        en: "Paneer & Kaju Khajana Specialties",
        gu: "પનીર અને કાજુ ખજાના સ્પેશિયલ"
      }
    },
    {
      src: "images/gallery-dining-ambience.jpg",
      width: 1200,
      height: 1200,
      alt: {
        en: "Family dining hall at The Sarvottam Restaurant with booth seating and warm lighting",
        gu: "ધ સર્વોત્તમ રેસ્ટોરન્ટનો આરામદાયક ફેમિલી ડાઈનિંગ હોલ"
      },
      caption: {
        en: "Family Dining & Party Hall",
        gu: "ફેમિલી ડાઈનિંગ અને પાર્ટી હોલ"
      }
    },
    {
      src: "images/gallery-authentic-thali.jpg",
      width: 1200,
      height: 1200,
      alt: {
        en: "Golden & Silver Fix Lunch Thali served fresh between 11 am and 3 pm",
        gu: "બપોરે ૧૧ થી ૩ સુધી પીરસાતી ગોલ્ડન અને સિલ્વર ફિક્સ લંચ થાળી"
      },
      caption: {
        en: "Golden & Silver Fix Lunch Thali",
        gu: "ગોલ્ડન અને સિલ્વર ફિક્સ લંચ થાળી"
      }
    }
  ],

  copy: {
    en: {
      metaTitle: "The Sarvottam Restaurant | Pure Veg Punjabi & Chinese in Godadara, Surat",
      metaDescription:
        "100% Pure Veg family restaurant at Raj Empire, Godadara Naher Rd, Surat. Punjabi, Chinese, Kaju Khajana, Fix Lunch & Desserts. Open 11:00 am–3:00 pm & 6:30 pm–11:00 pm. Call 099244 76555.",
      skipLink: "Skip to main content",
      navLabel: "Primary navigation",
      nav: {
        menu: "Menu",
        story: "Our story",
        reviews: "Reviews",
        gallery: "Gallery",
        visit: "Visit",
        order: "Order & book"
      },
      header: {
        home: "The Sarvottam Restaurant — home",
        call: "Call",
        callLabel: "Call The Sarvottam Restaurant",
        openMenu: "Open menu",
        closeMenu: "Close menu",
        language: "Language",
        english: "EN",
        gujarati: "ગુજરાતી"
      },
      hero: {
        badge: "100% pure veg",
        h1: "Pure veg Punjabi, Chinese & family dining in Godadara, Surat",
        sub: "Serving good food with authentic taste — from Golden Fix Lunch thalis to Sp. Paneer Sarvottam, Kaju Khajana, Tandoori starters and sizzling Chinese.",
        call: "Call to book a table",
        order: "Explore menu & order",
        since: "Raj Empire, Godadara Naher Rd · 4.2 ★ (1,216+ Reviews)",
        thaliTitle: "Illustration of a golden pure veg feast served on a brass thali"
      },
      facts: {
        label: "At a glance",
        pureVeg: { value: "100% pure veg", label: "Vegetarian & Jain options" },
        opened: { value: "15 Categories", label: "Punjabi · Chinese · Fix Lunch" },
        price: { label: "per person" },
        rating: { label: "1,216+ Google reviews" },
        hours: { label: "Lunch & Dinner daily" }
      },
      open: {
        openNow: "Open now",
        closed: "Closed",
        closesAt: "closes {time}",
        opensAt: "opens {time}",
        openTime: "11:00 am",
        closeTime: "11:00 pm",
        statusLabel: "Opening status"
      },
      menu: {
        title: "The Sarvottam Menu Card",
        intro:
          "Authentic Punjabi curries, Kaju Khajana, Indo-Chinese starters, Tandoori breads, Fix Lunch thalis and desserts. All prices as printed (+ GST).",
        sampleNote:
          "Official menu & rates (+ GST) from The Sarvottam Restaurant, Raj Empire, Godadara.",
        sampleBadge: "House special",
        confirmedBadge: "Menu rate + GST",
        priceLabel: "Ask at counter",
        priceShort: "₹ —",
        tabsLabel: "Menu categories",
        fullMenu: "Rates + GST · Jain (no onion-garlic) options available on request.",
        dishCount: "{count} dishes",
        searchLabel: "Smart menu search",
        searchPlaceholder: "Search Paneer Sarvottam, Kaju Curry, Fix Lunch, Manchow…",
        searchHint: "Search any dish, gravy style (Red, Brown, Green), or pick a category tab below.",
        ask: "Search",
        searching: "Searching the menu…",
        clear: "Clear results",
        noResults: "Nothing matched. Try “Paneer”, “Kaju”, “Manchurian” or “Thali”.",
        chips: ["Paneer", "Kaju", "Chinese", "Fix Lunch", "Roti", "Biryani"]
      },
      ai: {
        launcher: "Sarvottam Concierge",
        openChat: "Open The Sarvottam Restaurant AI concierge",
        title: "Sarvottam Concierge",
        subtitle: "Grounded in our real Surat menu",
        greeting:
          "Namaste! Welcome to The Sarvottam Restaurant, Godadara, Surat. Ask me for Punjabi or Chinese recommendations, Fix Lunch timings, Jain dishes, or directions.",
        placeholder: "What should I order today?",
        send: "Send message",
        close: "Close chat",
        thinking: "Thinking",
        disclaimer: "AI answers are grounded in our menu card. Rates are + GST.",
        error: "Couldn’t reach the kitchen just now — please try again or call 099244 76555.",
        prompts: ["What’s in Fix Lunch?", "Best Paneer dish?", "Jain options?", "Are you open now?"],
        engine: "On-site menu engine",
        powered: "AI answer"
      },
      story: {
        title: "Taste the goodness, feel the difference",
        p1: "At The Sarvottam Restaurant in Raj Empire, Godadara, every meal is prepared fresh in our 100% pure vegetarian kitchen — from rich Punjabi Paneer & Kaju Khajana gravies to smoky Tandoori starters and fiery Indo-Chinese.",
        p2: "Whether you drop in for an afternoon Golden Fix Lunch, bring the family for dinner, or host a 40+ guest birthday, anniversary or get-together in our party hall, warm hospitality awaits.",
        quote: "We serving good food — taste the goodness, feel the difference.",
        stamp: "Pure Veg · Raj Empire, Godadara, Surat",
        link: "Explore the full menu"
      },
      reviews: {
        title: "Kind words from our guests",
        intro: "Rated 4.2 ★ on Google across 1,216+ reviews. Godadara's beloved pure veg family dining destination.",
        ratingLabel: "Rated 4.2 out of 5 on Google",
        google: "Google Maps",
        zomato: "Zomato",
        googleMeta: "1,216+ reviews · 4.2 ★",
        zomatoMeta: "Godadara, Surat",
        verifiedBadge: "Verified Google Review",
        viewGoogle: "View on Google Maps",
        sampleNote:
          "Genuine guest reviews from our Google Maps listing at Raj Empire, Godadara Naher Rd, Surat.",
        sampleBadge: "Google Review"
      },
      gallery: {
        title: "A look inside & out",
        intro: "See our storefront at Raj Empire, Godadara along with our signature Paneer & Kaju Khajana dishes, Fix Lunch thalis and family dining hall.",
        note: "Click any photo to inspect it full-screen.",
        view: "View larger",
        close: "Close image",
        prev: "Previous image",
        next: "Next image"
      },
      visit: {
        title: "Visit us in Godadara, Surat",
        intro: "Raj Empire, 1/2, Godadara Naher Rd, Maharana Pratap Nagar, Godadara, Surat 395012. Free parking & wheelchair-accessible seating.",
        addressLabel: "Address",
        directions: "Get directions",
        hoursTitle: "Opening hours",
        hoursNote: "Open daily for Lunch (11:00 am – 3:00 pm) & Dinner (6:30 pm – 11:00 pm).",
        phoneTitle: "Phone",
        whatsapp: "Message on WhatsApp",
        call: "Call 099244 76555",
        mapTitle: "Map showing The Sarvottam Restaurant at Raj Empire, Godadara, Surat",
        mapNote: "Plus Code: 5VGC+6V Surat, Gujarat · Plenty of free parking available.",
        today: "Today"
      },
      order: {
        title: "Order online or reserve your table",
        intro: "Order via Zomato or call us directly for dine-in reservations, takeaway parcels, and party bookings (min. 40 guests).",
        zomato: "Order on Zomato",
        swiggy: "Search on Swiggy",
        justdial: "View on Justdial",
        zomatoMeta: "Official Listing",
        swiggyMeta: "Delivery",
        justdialMeta: "Verified Listing",
        placeholderNote:
          "For birthday, anniversary & marriage party bookings (min. 40 persons) or instant table reservations, call 099244 76555 / 99255 40755.",
        callInstead: "Call 099244 76555"
      },
      footer: {
        blurb:
          "100% Pure Veg Punjabi, Chinese & Family Restaurant at Raj Empire, Godadara Naher Rd, Surat.",
        quickLinks: "Quick links",
        contact: "Contact",
        follow: "Connect",
        socialPending: "Customer Care: 099244 76555 · Jayeshbhai: 99255 40755 · Maheshbhai: 96011 91979",
        copyright: "© 2026 The Sarvottam Restaurant",
        madeNote: "Pure Veg · Godadara, Surat",
        backToTop: "Back to top"
      },
      bottomBar: {
        label: "Quick actions",
        call: "Call",
        whatsapp: "WhatsApp",
        directions: "Directions"
      },
      a11y: {
        langChanged: "Language changed to English.",
        menuChanged: "Showing {category} menu.",
        placeholderLink: "Opens the platform website."
      }
    },

    gu: {
      metaTitle: "ધ સર્વોત્તમ રેસ્ટોરન્ટ | ગોડાદરા, સુરત ખાતે શુદ્ધ શાકાહારી પંજાબી અને ચાઈનીઝ",
      metaDescription:
        "રાજ એમ્પાયર, ગોડાદરા નહેર રોડ, સુરત ખાતે ૧૦૦% શુદ્ધ શાકાહારી ફેમિલી રેસ્ટોરન્ટ. પંજાબી, ચાઈનીઝ, કાજુ ખજાના અને ફિક્સ લંચ. સમય: 11:00 am–3:00 pm અને 6:30 pm–11:00 pm. ફોન: 099244 76555.",
      skipLink: "મુખ્ય સામગ્રી પર જાઓ",
      navLabel: "મુખ્ય નેવિગેશન",
      nav: {
        menu: "મેનુ",
        story: "અમારી વાત",
        reviews: "અભિપ્રાય",
        gallery: "ફોટો",
        visit: "મુલાકાત લો",
        order: "ઓર્ડર અને બુકિંગ"
      },
      header: {
        home: "ધ સર્વોત્તમ રેસ્ટોરન્ટ — હોમ",
        call: "કૉલ કરો",
        callLabel: "ધ સર્વોત્તમ રેસ્ટોરન્ટને કૉલ કરો",
        openMenu: "મેનુ ખોલો",
        closeMenu: "મેનુ બંધ કરો",
        language: "ભાષા",
        english: "EN",
        gujarati: "ગુજરાતી"
      },
      hero: {
        badge: "૧૦૦% શુદ્ધ શાકાહારી",
        h1: "ગોડાદરા, સુરત ખાતે શુદ્ધ શાકાહારી પંજાબી, ચાઈનીઝ અને ફેમિલી રેસ્ટોરન્ટ",
        sub: "અસલ સ્વાદ અને શુદ્ધતાનો સંગમ — બપોરે ગોલ્ડન ફિક્સ લંચથી લઈને સ્પે. પનીર સર્વોત્તમ, કાજુ ખજાના, તંદુરી સ્ટાર્ટર અને ગરમાગરમ ચાઈનીઝ.",
        call: "ટેબલ બુક કરવા કૉલ કરો",
        order: "મેનુ જુઓ અને ઓર્ડર કરો",
        since: "રાજ એમ્પાયર, ગોડાદરા નહેર રોડ · 4.2 ★ (1,216+ રિવ્યુ)",
        thaliTitle: "પિત્તળની થાળીમાં પીરસાયેલા શુદ્ધ શાકાહારી ભોજનનું ચિત્ર"
      },
      facts: {
        label: "એક નજરમાં",
        pureVeg: { value: "૧૦૦% શુદ્ધ શાકાહારી", label: "જૈન વાનગીઓ ઉપલબ્ધ" },
        opened: { value: "૧૫ વિભાગ", label: "પંજાબી · ચાઈનીઝ · ફિક્સ લંચ" },
        price: { label: "પ્રતિ વ્યક્તિ" },
        rating: { label: "1,216+ Google રિવ્યુ" },
        hours: { label: "દરરોજ લંચ અને ડિનર" }
      },
      open: {
        openNow: "અત્યારે ખુલ્લું છે",
        closed: "બંધ છે",
        closesAt: "{time} સુધી ખુલ્લું",
        opensAt: "{time} વાગ્યે ખુલશે",
        openTime: "સવારે 11:00",
        closeTime: "રાત્રે 11:00",
        statusLabel: "રેસ્ટોરન્ટ સમય સ્થિતિ"
      },
      menu: {
        title: "સર્વોત્તમ મેનુ કાર્ડ",
        intro:
          "અસલ પંજાબી સબ્જી, કાજુ ખજાના, ચાઈનીઝ સ્ટાર્ટર, તંદુરી રોટી, ફિક્સ લંચ થાળી અને મીઠાઈ. બધા ભાવ મેનુ કાર્ડ મુજબ (+ GST).",
        sampleNote:
          "ધ સર્વોત્તમ રેસ્ટોરન્ટ, રાજ એમ્પાયર, ગોડાદરાનું સત્તાવાર મેનુ કાર્ડ (+ GST).",
        sampleBadge: "ખાસ વાનગી",
        confirmedBadge: "મેનુ ભાવ + GST",
        priceLabel: "કાઉન્ટર પર પૂછો",
        priceShort: "₹ —",
        tabsLabel: "મેનુ વિભાગો",
        fullMenu: "બધા ભાવ + GST · ઓર્ડર મુજબ જૈન વાનગીઓ ઉપલબ્ધ છે.",
        dishCount: "{count} વાનગીઓ",
        searchLabel: "સ્માર્ટ મેનુ સર્ચ",
        searchPlaceholder: "પનીર સર્વોત્તમ, કાજુ કરી, ફિક્સ લંચ, મન્ચાઉ શોધો…",
        searchHint: "કોઈપણ વાનગી અથવા ગ્રેવી (Red, Brown, Green) શોધો અથવા નીચેથી વિભાગ પસંદ કરો.",
        ask: "શોધો",
        searching: "મેનુમાં શોધી રહ્યા છીએ…",
        clear: "સર્ચ સાફ કરો",
        noResults: "કંઈ મળ્યું નથી. “Paneer”, “Kaju”, “Manchurian” અથવા “Lunch” શોધી જુઓ.",
        chips: ["પનીર", "કાજુ", "ચાઈનીઝ", "ફિક્સ લંચ", "રોટી", "બિરયાની"]
      },
      ai: {
        launcher: "સર્વોત્તમ સહાયક",
        openChat: "સર્વોત્તમ AI સહાયક ખોલો",
        title: "સર્વોત્તમ સહાયક",
        subtitle: "અમારા અસલ મેનુ પર આધારિત",
        greeting:
          "નમસ્તે! ધ સર્વોત્તમ રેસ્ટોરન્ટ, ગોડાદરા, સુરતમાં આપનું સ્વાગત છે. પંજાબી, ચાઈનીઝ, ફિક્સ લંચ અથવા જૈન વાનગીઓ વિશે પૂછો.",
        placeholder: "આજે શું જમવું જોઈએ?",
        send: "સંદેશ મોકલો",
        close: "ચેટ બંધ કરો",
        thinking: "વિચારી રહ્યા છીએ",
        disclaimer: "AI માહિતી અમારા મેનુ કાર્ડ પર આધારિત છે. બધા ભાવ + GST.",
        error: "અત્યારે સંપર્ક થઈ શક્યો નથી — કૃપા કરીને 099244 76555 પર કૉલ કરો.",
        prompts: ["ફિક્સ લંચમાં શું છે?", "બેસ્ટ પનીર સબ્જી?", "જૈન વાનગી મળશે?", "અત્યારે ખુલ્લું છે?"],
        engine: "મેનુ સર્ચ એન્જિન",
        powered: "AI જવાબ"
      },
      story: {
        title: "શુદ્ધ સ્વાદ અને પરિવાર જેવી મહેમાનગતિ",
        p1: "રાજ એમ્પાયર, ગોડાદરા ખાતે આવેલા ધ સર્વોત્તમ રેસ્ટોરન્ટમાં અમારા ૧૦૦% શુદ્ધ શાકાહારી રસોડામાં દરેક વાનગી તાજી બનાવવામાં આવે છે — પનીર અને કાજુ ખજાનાથી લઈને તંદુરી અને ચાઈનીઝ સુધી.",
        p2: "બપોરે ગોલ્ડન ફિક્સ લંચ હોય, પરિવાર સાથે ડિનર હોય કે ૪૦+ મહેમાનો માટે બર્થડે અને એનિવર્સરી પાર્ટી — અમારો હોલ અને સ્ટાફ આપના સ્વાગત માટે તૈયાર છે.",
        quote: "અમે ઉત્તમ ભોજન પીરસીએ છીએ — શુદ્ધતા અને સ્વાદનો અનુભવ કરો.",
        stamp: "૧૦૦% શુદ્ધ શાકાહારી · રાજ એમ્પાયર, ગોડાદરા",
        link: "સંપૂર્ણ મેનુ જુઓ"
      },
      reviews: {
        title: "અમારા મહેમાનોના અભિપ્રાય",
        intro: "Google પર 1,216+ રિવ્યુ સાથે 4.2 ★ રેટિંગ. ગોડાદરા, સુરતનું વિશ્વાસપાત્ર શુદ્ધ શાકાહારી ફેમિલી રેસ્ટોરન્ટ.",
        ratingLabel: "Google પર ૫ માંથી ૪.૨ રેટિંગ",
        google: "Google Maps",
        zomato: "Zomato",
        googleMeta: "1,216+ રિવ્યુ · 4.2 ★",
        zomatoMeta: "ગોડાદરા, સુરત",
        verifiedBadge: "Google રિવ્યુ",
        viewGoogle: "Google Maps પર જુઓ",
        sampleNote:
          "રાજ એમ્પાયર, ગોડાદરા નહેર રોડ, સુરત ખાતેના અમારા સત્તાવાર Google Maps લિસ્ટિંગ પરથી ગ્રાહકોના રિવ્યુ.",
        sampleBadge: "Google રિવ્યુ"
      },
      gallery: {
        title: "રેસ્ટોરન્ટની એક ઝલક",
        intro: "રાજ એમ્પાયર ખાતે અમારા રેસ્ટોરન્ટનો બહારનો દેખાવ, પનીર અને કાજુ ખજાના વાનગીઓ, ફિક્સ લંચ અને ફેમિલી ડાઈનિંગ હોલ.",
        note: "મોટો ફોટો જોવા માટે કોઈપણ ફોટા પર ક્લિક કરો.",
        view: "મોટું જુઓ",
        close: "ફોટો બંધ કરો",
        prev: "પાછલો ફોટો",
        next: "આગળનો ફોટો"
      },
      visit: {
        title: "ગોડાદરા, સુરત ખાતે મુલાકાત લો",
        intro: "રાજ એમ્પાયર, ૧/૨, ગોડાદરા નહેર રોડ, મહારાણા પ્રતાપ ચોક પાસે, ગોડાદરા, સુરત 395012. ફ્રી પાર્કિંગ અને વ્હીલચેર સુવિધા ઉપલબ્ધ.",
        addressLabel: "સરનામું",
        directions: "નકશામાં રસ્તો જુઓ",
        hoursTitle: "સમય",
        hoursNote: "દરરોજ ખુલ્લું: લંચ (11:00 am – 3:00 pm) અને ડિનર (6:30 pm – 11:00 pm).",
        phoneTitle: "ફોન",
        whatsapp: "WhatsApp પર મેસેજ કરો",
        call: "કૉલ 099244 76555",
        mapTitle: "રાજ એમ્પાયર, ગોડાદરા, સુરત ખાતે ધ સર્વોત્તમ રેસ્ટોરન્ટનો નકશો",
        mapNote: "Plus Code: 5VGC+6V Surat, Gujarat · વિશાળ ફ્રી પાર્કિંગ ઉપલબ્ધ.",
        today: "આજે"
      },
      order: {
        title: "ઓનલાઈન ઓર્ડર કરો અથવા ટેબલ બુક કરો",
        intro: "Zomato પરથી ઓર્ડર કરો અથવા ટેબલ બુકિંગ, પાર્સલ અને પાર્ટી ઓર્ડર (ઓછામાં ઓછા ૪૦ વ્યક્તિ) માટે સીધો કૉલ કરો.",
        zomato: "Zomato પર ઓર્ડર કરો",
        swiggy: "Swiggy પર શોધો",
        justdial: "Justdial પર જુઓ",
        zomatoMeta: "સત્તાવાર લિસ્ટિંગ",
        swiggyMeta: "ડિલિવરી",
        justdialMeta: "વેરિફાઈડ લિસ્ટિંગ",
        placeholderNote:
          "બર્થડે, એનિવર્સરી અને પાર્ટી બુકિંગ (ઓછામાં ઓછા ૪૦ વ્યક્તિ) માટે 099244 76555 / 99255 40755 પર કૉલ કરો.",
        callInstead: "કૉલ 099244 76555"
      },
      footer: {
        blurb:
          "રાજ એમ્પાયર, ગોડાદરા નહેર રોડ, સુરત ખાતે ૧૦૦% શુદ્ધ શાકાહારી પંજાબી, ચાઈનીઝ અને ફેમિલી રેસ્ટોરન્ટ.",
        quickLinks: "ઝડપી લિંક્સ",
        contact: "સંપર્ક",
        follow: "જોડાઓ",
        socialPending: "કસ્ટમર કેર: 099244 76555 · જયેશભાઈ: 99255 40755 · મહેશભાઈ: 96011 91979",
        copyright: "© 2026 ધ સર્વોત્તમ રેસ્ટોરન્ટ",
        madeNote: "શુદ્ધ શાકાહારી · ગોડાદરા, સુરત",
        backToTop: "ઉપર જાઓ"
      },
      bottomBar: {
        label: "ઝડપી ક્રિયાઓ",
        call: "કૉલ",
        whatsapp: "WhatsApp",
        directions: "નકશો"
      },
      a11y: {
        langChanged: "ભાષા ગુજરાતીમાં બદલાઈ ગઈ છે.",
        menuChanged: "{category} મેનુ બતાવવામાં આવી રહ્યું છે.",
        placeholderLink: "પ્લેટફોર્મની વેબસાઈટ ખોલે છે."
      }
    }
  }
};

export default data;
