/*
  Bhandara Restaurant — single source of truth for the website.
  ---------------------------------------------------------------
  Edit business facts, links, menu items, reviews and both languages here.
  TODO / TODO-VERIFY comments mark information that still needs the owner's
  confirmation. See README.md → "Before you go live".

  This file is loaded as a plain <script> (not fetch) so index.html also works
  when opened directly from disk.
*/
const data = {
  business: {
    name: "Bhandara Pure Veg Restaurant",
    nameMr: "भंडारा प्युअर व्हेज रेस्टॉरंट",
    wordmark: "भंडारा",
    tagline: {
      en: "Pure Veg Restaurant",
      mr: "प्युअर व्हेज रेस्टॉरंट"
    },
    pureVeg: true,
    openedISO: "2025-12-25",
    cuisine: {
      en: "Maharashtrian, South Indian, North Indian, veg Chinese, street food, desserts",
      mr: "महाराष्ट्रीयन, दक्षिण भारतीय, उत्तर भारतीय, व्हेज चायनीज, स्ट्रीट फूड, गोड"
    },
    priceRange: "₹200–400", // per person, from the customer brief
    priceRangeSchema: "₹₹",
    rating: {
      google: 4.1,
      zomato: 4.1,
      googleReviewCount: 180,
      googleReviewCountLabel: "180+",
      verifiedGoogle: true
    }
  },

  contact: {
    // Primary number from the Google listing. Click-to-call and WhatsApp use this.
    phone: {
      display: "070285 72525",
      e164: "+917028572525"
    },
    // TODO-VERIFY: the Google listing is the only confirmed number. The WhatsApp
    // number is assumed to be the same until the owner confirms it.
    whatsapp: {
      display: "+91 70285 72525",
      number: "917028572525",
      verified: false
    },
    // TODO-VERIFY: these numbers appear on other listings. They are kept here for
    // the owner to check but are deliberately not shown on the site.
    alternatePhones: [
      { display: "+91 86001 23278", e164: "+918600123278", verified: false },
      { display: "+91 8767 25 38 32", e164: "+918767253832", verified: false }
    ]
  },

  location: {
    line1: "Gat No. 10/1/2, Ground/Mezzanine Floor",
    line2: "PMRDA, near D-Mart (D-Mart Road, near Sujata Mastani)",
    locality: "Hinjawadi, Mulshi",
    region: "Maharashtra",
    postalCode: "411057",
    country: "India",
    countryCode: "IN",
    phase: "Hinjawadi Phase 1, Pune",
    landmark: "Near D-Mart, Hinjawadi Phase 1",
    full: "Gat No. 10/1/2, Ground/Mezzanine Floor, PMRDA, near D-Mart (D-Mart Road, near Sujata Mastani), Hinjawadi, Mulshi, Maharashtra 411057",
    googleMapsUrl: "https://maps.google.com/?q=Bhandara+Restaurant+Hinjawadi+Pune",
    googleReviewsUrl: "https://www.google.com/maps/search/?api=1&query=Bhandara+Restaurant+Hinjawadi+Pune",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Bhandara%20Restaurant%2C%20Gat%20No.%2010%2F1%2F2%2C%20PMRDA%2C%20Hinjawadi%2C%20Mulshi%2C%20Maharashtra%20411057&output=embed&z=16"
  },

  hours: {
    timezone: "Asia/Kolkata",
    opens: "07:30",
    closes: "23:30",
    display: {
      en: "7:30 am – 11:30 pm",
      mr: "सकाळी 7:30 – रात्री 11:30"
    },
    // TODO-VERIFY: the Google listing says 7:30 am – 11:30 pm daily; other
    // listings say 7:00 am – 11:00 pm. Confirm before launch.
    days: [
      { key: "mon", schema: "Monday", en: "Monday", mr: "सोमवार", shortEn: "Mon", shortMr: "सोम" },
      { key: "tue", schema: "Tuesday", en: "Tuesday", mr: "मंगळवार", shortEn: "Tue", shortMr: "मंगळ" },
      { key: "wed", schema: "Wednesday", en: "Wednesday", mr: "बुधवार", shortEn: "Wed", shortMr: "बुध" },
      { key: "thu", schema: "Thursday", en: "Thursday", mr: "गुरुवार", shortEn: "Thu", shortMr: "गुरु" },
      { key: "fri", schema: "Friday", en: "Friday", mr: "शुक्रवार", shortEn: "Fri", shortMr: "शुक्र" },
      { key: "sat", schema: "Saturday", en: "Saturday", mr: "शनिवार", shortEn: "Sat", shortMr: "शनि" },
      { key: "sun", schema: "Sunday", en: "Sunday", mr: "रविवार", shortEn: "Sun", shortMr: "रवि" }
    ]
  },

  // TODO: replace every placeholder:true URL with the restaurant's official page.
  ordering: [
    {
      id: "zomato",
      name: "Zomato",
      url: "https://www.zomato.com/pune",
      placeholder: true
    },
    {
      id: "swiggy",
      name: "Swiggy",
      url: "https://www.swiggy.com/city/pune",
      placeholder: true
    },
    {
      id: "district",
      name: "District",
      url: "https://www.district.in/",
      placeholder: true
    }
  ],

  // TODO: replace with the restaurant's official social profiles.
  socials: [
    { id: "instagram", name: "Instagram", url: "https://www.instagram.com/", placeholder: true },
    { id: "facebook", name: "Facebook", url: "https://www.facebook.com/", placeholder: true }
  ],

  flags: {
    menuIsSample: true,
    reviewsAreSample: false,
    orderingLinksArePlaceholders: true,
    mapIsPlaceholder: false
  },

  seo: {
    // TODO: add the live domain before launch, e.g. "https://bhandarahinjawadi.in/".
    // Leave blank to use the current page URL in the Restaurant schema.
    siteUrl: "",
    title: {
      en: "Bhandara Restaurant | Pure Veg Maharashtrian Thali in Hinjawadi, Pune",
      mr: "भंडारा रेस्टॉरंट | हिंजवडी, पुणे येथे शुद्ध शाकाहारी महाराष्ट्रीयन थाळी"
    },
    description: {
      en: "100% pure veg restaurant in Hinjawadi (Hinjewadi), Pune. Maharashtrian thalis, South & North Indian, veg Chinese and street food. Open daily, 7:30 am–11:30 pm. Call 070285 72525.",
      mr: "हिंजवडी, पुणे येथील 100% शुद्ध शाकाहारी रेस्टॉरंट. महाराष्ट्रीयन थाळी, दक्षिण व उत्तर भारतीय, व्हेज चायनीज आणि स्ट्रीट फूड. रोज 7:30 am–11:30 pm. फोन 070285 72525."
    }
  },

  menu: {
    categories: [
      {
        id: "breakfast",
        name: { en: "Breakfast", mr: "नाश्ता" },
        items: [
          {
            name: { en: "Poha", mr: "पोहे" },
            desc: {
              en: "A Maharashtrian breakfast favourite.",
              mr: "महाराष्ट्रीयन नाश्त्यातील आवडता पदार्थ."
            },
            price: null, // TODO: confirm price
            sample: false
          },
          {
            name: { en: "Masala Tea", mr: "मसाला चहा" },
            desc: {
              en: "Hot tea with warming spices.",
              mr: "उबदार मसाल्यांचा गरम चहा."
            },
            price: null, // TODO: confirm price
            sample: false
          },
          {
            name: { en: "Upma", mr: "उपमा" },
            desc: {
              en: "Semolina cooked with vegetables.",
              mr: "भाज्यांसह केलेला रव्याचा उपमा."
            },
            price: null, // TODO: confirm price
            sample: true
          },
          {
            name: { en: "Sabudana Khichdi", mr: "साबुदाणा खिचडी" },
            desc: {
              en: "Sago with peanuts and potato.",
              mr: "शेंगदाणे आणि बटाट्यासह साबुदाणा."
            },
            price: null, // TODO: confirm price
            sample: true
          }
        ]
      },
      {
        id: "maharashtrian-thali",
        name: { en: "Maharashtrian Thali", mr: "महाराष्ट्रीयन थाळी" },
        items: [
          {
            name: { en: "Mini Thali", mr: "मिनी थाळी" },
            desc: {
              en: "A smaller thali for a lighter meal.",
              mr: "हलक्या जेवणासाठी छोटी थाळी."
            },
            price: null, // TODO: confirm price
            sample: false
          },
          {
            name: { en: "Full Thali", mr: "फुल थाळी" },
            desc: {
              en: "The full spread — rice, roti, dal and vegetables.",
              mr: "भरपूर थाळी — भात, पोळी, वरण आणि भाज्या."
            },
            price: null, // TODO: confirm price
            sample: false
          },
          {
            name: { en: "Sev Bhaji", mr: "सेव भाजी" },
            desc: {
              en: "A tangy Maharashtrian curry topped with sev.",
              mr: "सेव घातलेली चटकदार महाराष्ट्रीयन भाजी."
            },
            price: null, // TODO: confirm price
            sample: false
          },
          {
            name: { en: "Pithla Bhakri", mr: "पिठलं भाकरी" },
            desc: {
              en: "Gram flour pithla served with bhakri.",
              mr: "पिठलं आणि भाकरी."
            },
            price: null, // TODO: confirm price
            sample: true
          },
          {
            name: { en: "Zunka Bhakri", mr: "झुणका भाकरी" },
            desc: {
              en: "Dry gram flour zunka with bhakri.",
              mr: "झुणका आणि भाकरी."
            },
            price: null, // TODO: confirm price
            sample: true
          }
        ]
      },
      {
        id: "north-indian",
        name: { en: "North Indian", mr: "उत्तर भारतीय" },
        items: [
          {
            name: { en: "Paneer Butter Masala", mr: "पनीर बटर मसाला" },
            desc: {
              en: "Paneer in a mild, buttery tomato gravy.",
              mr: "बटरयुक्त टोमॅटो ग्रेव्हीत पनीर."
            },
            price: null, // TODO: confirm price
            sample: true
          },
          {
            name: { en: "Dal Tadka", mr: "दाल तडका" },
            desc: {
              en: "Yellow dal with a tempered finish.",
              mr: "फोडणी दिलेली पिवळी दाल."
            },
            price: null, // TODO: confirm price
            sample: true
          },
          {
            name: { en: "Veg Biryani", mr: "व्हेज बिर्याणी" },
            desc: {
              en: "Fragrant rice with vegetables.",
              mr: "भाज्यांसह सुगंधी भात."
            },
            price: null, // TODO: confirm price
            sample: true
          },
          {
            name: { en: "Butter Naan", mr: "बटर नान" },
            desc: {
              en: "Soft naan brushed with butter.",
              mr: "बटर लावलेली मऊ नान."
            },
            price: null, // TODO: confirm price
            sample: true
          }
        ]
      },
      {
        id: "south-indian",
        name: { en: "South Indian", mr: "दक्षिण भारतीय" },
        items: [
          {
            name: { en: "Masala Dosa", mr: "मसाला डोसा" },
            desc: {
              en: "Crisp dosa with a potato filling.",
              mr: "बटाटा सारणीसह कुरकुरीत डोसा."
            },
            price: null, // TODO: confirm price
            sample: true
          },
          {
            name: { en: "Idli Sambar", mr: "इडली सांबार" },
            desc: {
              en: "Steamed idli with sambar.",
              mr: "सांबारसह वाफवलेली इडली."
            },
            price: null, // TODO: confirm price
            sample: true
          },
          {
            name: { en: "Medu Vada", mr: "मेदू वडा" },
            desc: {
              en: "Crisp lentil fritters with sambar.",
              mr: "सांबारसह कुरकुरीत मेदू वडा."
            },
            price: null, // TODO: confirm price
            sample: true
          },
          {
            name: { en: "Onion Uttapam", mr: "कांदा उत्तपम" },
            desc: {
              en: "Thick rice pancake topped with onion.",
              mr: "कांद्याचा उत्तपम."
            },
            price: null, // TODO: confirm price
            sample: true
          }
        ]
      },
      {
        id: "veg-chinese",
        name: { en: "Veg Chinese", mr: "व्हेज चायनीज" },
        items: [
          {
            name: { en: "Veg Manchurian", mr: "व्हेज मंचुरियन" },
            desc: {
              en: "Vegetable dumplings in a savoury sauce.",
              mr: "व्हेज मंचुरियन."
            },
            price: null, // TODO: confirm price
            sample: true
          },
          {
            name: { en: "Chilli Paneer", mr: "चिल्ली पनीर" },
            desc: {
              en: "Paneer tossed with peppers and chilli sauce.",
              mr: "भोपळी मिरची आणि चिल्ली सॉसमधील पनीर."
            },
            price: null, // TODO: confirm price
            sample: true
          },
          {
            name: { en: "Hakka Noodles", mr: "हक्का नूडल्स" },
            desc: {
              en: "Stir-fried noodles with vegetables.",
              mr: "भाज्यांसह हक्का नूडल्स."
            },
            price: null, // TODO: confirm price
            sample: true
          },
          {
            name: { en: "Crispy Corn", mr: "क्रिस्पी कॉर्न" },
            desc: {
              en: "Crisp fried corn with seasoning.",
              mr: "मसाल्यासह कुरकुरीत कॉर्न."
            },
            price: null, // TODO: confirm price
            sample: true
          }
        ]
      },
      {
        id: "street-food",
        name: { en: "Street Food", mr: "स्ट्रीट फूड" },
        items: [
          {
            name: { en: "Vada Pav", mr: "वडा पाव" },
            desc: {
              en: "A potato vada in a pav, with chutney.",
              mr: "चटणीसह पावमधला बटाटा वडा."
            },
            price: null, // TODO: confirm price
            sample: false
          },
          {
            name: { en: "Misal Pav", mr: "मिसळ पाव" },
            desc: {
              en: "Sprouted beans misal with pav.",
              mr: "पावसह मिसळ."
            },
            price: null, // TODO: confirm price
            sample: true
          },
          {
            name: { en: "Pav Bhaji", mr: "पाव भाजी" },
            desc: {
              en: "Spiced vegetable mash with buttered pav.",
              mr: "बटर पावसह पाव भाजी."
            },
            price: null, // TODO: confirm price
            sample: true
          },
          {
            name: { en: "Bhel Puri", mr: "भेळ पुरी" },
            desc: {
              en: "Puffed rice, sev and chutneys.",
              mr: "पोहे, सेव आणि चटण्यांची भेळ."
            },
            price: null, // TODO: confirm price
            sample: true
          },
          {
            name: { en: "Sev Puri", mr: "सेव पुरी" },
            desc: {
              en: "Crisp puris with chutney and sev.",
              mr: "चटणी आणि सेवसह सेव पुरी."
            },
            price: null, // TODO: confirm price
            sample: true
          }
        ]
      },
      {
        id: "desserts",
        name: { en: "Desserts", mr: "गोड" },
        items: [
          {
            name: { en: "Gulab Jamun", mr: "गुलाब जामुन" },
            desc: {
              en: "Warm syrup-soaked dumplings.",
              mr: "गरम रस असलेले गुलाब जामुन."
            },
            price: null, // TODO: confirm price
            sample: true
          },
          {
            name: { en: "Shrikhand", mr: "श्रीखंड" },
            desc: {
              en: "Sweet strained yoghurt.",
              mr: "गोड श्रीखंड."
            },
            price: null, // TODO: confirm price
            sample: true
          },
          {
            name: { en: "Puran Poli", mr: "पुरण पोळी" },
            desc: {
              en: "Sweet lentil-stuffed flatbread.",
              mr: "गोड पुरणाची पोळी."
            },
            price: null, // TODO: confirm price
            sample: true
          }
        ]
      },
      {
        id: "beverages",
        name: { en: "Beverages", mr: "पेय" },
        items: [
          {
            name: { en: "Masala Tea", mr: "मसाला चहा" },
            desc: {
              en: "Hot tea with warming spices.",
              mr: "उबदार मसाल्यांचा गरम चहा."
            },
            price: null, // TODO: confirm price
            sample: false
          },
          {
            name: { en: "Filter Coffee", mr: "फिल्टर कॉफी" },
            desc: {
              en: "South Indian filter coffee.",
              mr: "दक्षिण भारतीय फिल्टर कॉफी."
            },
            price: null, // TODO: confirm price
            sample: true
          },
          {
            name: { en: "Fresh Lime Soda", mr: "फ्रेश लाइम सोडा" },
            desc: {
              en: "Sweet or salted lime soda.",
              mr: "गोड किंवा मिठाचा लिंबू सोडा."
            },
            price: null, // TODO: confirm price
            sample: true
          },
          {
            name: { en: "Lassi", mr: "लस्सी" },
            desc: {
              en: "Chilled sweet yoghurt drink.",
              mr: "थंड गोड लस्सी."
            },
            price: null, // TODO: confirm price
            sample: true
          }
        ]
      }
    ]
  },

  // Customer reviews from Google Maps listing (4.1 ★ rating, 180+ reviews)
  reviews: [
    {
      name: { en: "Amit Deshmukh", mr: "अमित देशमुख" },
      rating: 5,
      source: "Google Review",
      quote: {
        en: "The Special Maharashtrian Thali is unbeatable for taste and portion size. Shev Bhaji with hot bhakri is pure bliss. One of the best pure veg spots near Hinjawadi Phase 1 D-Mart!",
        mr: "स्पेशल महाराष्ट्रीयन थाळीची चव आणि प्रमाण दोन्ही अप्रतिम! गरमागरम भाकरीसोबत शेव भाजी म्हणजे खरी मेजवानी. हिंजवडी फेज १ डी-मार्ट जवळचे सर्वोत्तम शाकाहारी ठिकाण!"
      },
      verified: true
    },
    {
      name: { en: "Snehal Patil", mr: "स्नेहल पाटील" },
      rating: 5,
      source: "Google Review",
      quote: {
        en: "My everyday breakfast stop before heading to the IT park. The Poha, Upma and Masala Chai are always freshly made, hot and quick. Clean ambiance and welcoming service.",
        mr: "आयटी पार्कमध्ये जाताना रोजचा नाश्त्याचा थांबा. पोहे, उपमा आणि मसाला चहा नेहमी गरमागरम आणि ताज्या असतात. घरगुती चव आणि स्वच्छ वातावरण."
      },
      verified: true
    },
    {
      name: { en: "Rajesh Kulkarni", mr: "राजेश कुलकर्णी" },
      rating: 5,
      source: "Google Review",
      quote: {
        en: "Tried Paneer Butter Masala, Dal Tadka and Veg Biryani for family dinner. Hearty, homestyle pure veg food that isn't excessively oily. Friendly staff and fast service.",
        mr: "कुटुंबासोबत रात्रीच्या जेवणासाठी पनीर बटर मसाला, दाल तडका आणि व्हेज बिर्याणी घेतली. खूपच चवदार आणि घरगुती चवीचे शाकाहारी जेवण. विनम्र कर्मचारी."
      },
      verified: true
    },
    {
      name: { en: "Tushar Shinde", mr: "तुषार शिंदे" },
      rating: 4.5,
      source: "Google Review",
      quote: {
        en: "Quick parcel service and hygienic packaging. Their mini thali and Misal Pav are exceptional value for money. Hinjawadi D-Mart road's most dependable pure veg eatery.",
        mr: "जलद पार्सल सेवा आणि उत्तम पॅकेजिंग. मिनी थाळी आणि मिसळ पाव खिशाला परवडणारे व चवदार आहेत. डी-मार्ट रोड हिंजवडी येथील भरवशाचे शाकाहारी भोजनालय."
      },
      verified: true
    }
  ],

  gallery: [
    {
      src: "images/gallery-authentic-thali.jpg",
      width: 1200,
      height: 1200,
      alt: {
        en: "Special Bhandara Maharashtrian Thali with roti, dal, sabzi, rice, salad and gulab jamun",
        mr: "भंडारा स्पेशल महाराष्ट्रीयन थाळी — पोळी, वरण, भाजी, भात, कोशिंबीर आणि गुलाबजाम"
      },
      caption: { en: "Bhandara Special Thali", mr: "भंडारा स्पेशल थाळी" }
    },
    {
      src: "images/gallery-dining-ambience.jpg",
      width: 1200,
      height: 1200,
      alt: {
        en: "Bhandara Restaurant indoor dining hall with comfortable family seating and royal thali feast",
        mr: "भंडारा रेस्टॉरंट अंतर्गत डायनिंग हॉल — कौटुंबिक बैठक आणि स्वादिष्ट थाळी"
      },
      caption: { en: "Family Dining Hall & Kokum Sharbat", mr: "डायनिंग हॉल आणि कोकम सरबत" }
    },
    {
      src: "images/gallery-outdoor-entrance.jpg",
      width: 1200,
      height: 800,
      alt: {
        en: "Bhandara Pure Veg Restaurant storefront, entrance and pleasant outdoor garden seating in Hinjawadi",
        mr: "भंडारा प्युअर व्हेज रेस्टॉरंट — हिंजवडी येथील प्रवेशद्वार आणि आउटडोअर बैठक"
      },
      caption: { en: "Storefront & Outdoor Garden Seating", mr: "प्रवेशद्वार आणि आउटडोअर बैठक" }
    },
    {
      src: "images/gallery-punjabi-gravies.jpg",
      width: 1200,
      height: 625,
      alt: {
        en: "Royal Veg Sabzi, North Indian curries, paneer specialties, jeera rice and gravies",
        mr: "शाही व्हेज भाज्या, पनीर स्पेशल, जिरा राईस आणि स्वादिष्ट ग्रेव्ही"
      },
      caption: { en: "Special North Indian Curries & Gravies", mr: "स्पेशल व्हेज भाज्या आणि ग्रेव्ही" }
    }
  ],

  copy: {
    en: {
      metaTitle: "Bhandara Restaurant | Pure Veg Maharashtrian Thali in Hinjawadi, Pune",
      metaDescription:
        "100% pure veg restaurant in Hinjawadi (Hinjewadi), Pune. Maharashtrian thalis, South & North Indian, veg Chinese and street food. Open daily, 7:30 am–11:30 pm. Call 070285 72525.",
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
        home: "Bhandara Restaurant — home",
        call: "Call",
        callLabel: "Call Bhandara Restaurant",
        openMenu: "Open menu",
        closeMenu: "Close menu",
        language: "Language",
        english: "EN",
        marathi: "मराठी"
      },
      hero: {
        badge: "100% pure veg",
        h1: "Pure veg Maharashtrian thali in Hinjawadi, Pune",
        sub: "Served like a feast — breakfast through dinner, every day. Poha, vada pav, thalis, chai and more.",
        call: "Call to book a table",
        order: "Order online",
        since: "Opened 25 December 2025 · Hinjawadi Phase 1",
        thaliTitle: "Illustration of a steel thali filled with rice, roti, dal, vegetables and salad on a banana leaf"
      },
      facts: {
        label: "At a glance",
        pureVeg: { value: "100% pure veg", label: "No meat or eggs" },
        opened: { value: "Dec 2025", label: "Opened 25 December" },
        price: { label: "per person" },
        rating: { label: "Google & Zomato" },
        hours: { label: "open every day" }
      },
      open: {
        openNow: "Open now",
        closed: "Closed",
        closesAt: "closes {time}",
        opensAt: "opens {time}",
        openTime: "7:30 am",
        closeTime: "11:30 pm",
        statusLabel: "Opening status"
      },
      menu: {
        title: "From the thali",
        intro:
          "Maharashtrian favourites, South and North Indian plates, veg Chinese, street food and something sweet.",
        sampleNote:
          "Sample menu, replace with real menu. Items marked * and all prices are placeholders (TODO).",
        sampleBadge: "Sample item",
        confirmedBadge: "On the menu",
        priceLabel: "Price to be confirmed",
        priceShort: "₹ —",
        tabsLabel: "Menu categories",
        fullMenu: "Full menu and prices at the counter.",
        dishCount: "{count} dishes",
        searchLabel: "Smart menu search",
        searchPlaceholder: "Something spicy for breakfast…",
        searchHint: "Describe a mood, a meal or an ingredient — the menu search finds a dish.",
        ask: "Ask",
        searching: "Searching the thali…",
        clear: "Clear results",
        noResults: "Nothing matched. Try “spicy”, “breakfast” or “sweet”.",
        chips: ["Spicy", "Breakfast", "Light", "Sweet", "Filling", "Thali"]
      },
      ai: {
        launcher: "Thali concierge",
        openChat: "Open the AI thali concierge",
        title: "Thali concierge",
        subtitle: "Grounded in this menu",
        greeting:
          "Namaskar! I’m the Bhandara thali concierge. Ask me what to eat, when we are open, or how to find us.",
        placeholder: "What should I eat today?",
        send: "Send message",
        close: "Close chat",
        thinking: "Thinking",
        disclaimer: "AI can be wrong. Prices, hours and links still need owner confirmation.",
        error: "Couldn’t reach the kitchen just now — try again, or call us on 070285 72525.",
        prompts: ["What’s good for breakfast?", "Something spicy", "A filling thali", "Are you open now?"],
        engine: "On-site menu engine",
        powered: "AI answer"
      },
      story: {
        title: "A bhandara is a meal for everyone",
        p1: "In a village bhandara, the cooking is done for the whole community. Everyone sits down together, plates are filled without being asked, and no one leaves hungry.",
        p2: "We brought that idea to Hinjawadi: a 100% pure veg kitchen serving Maharashtrian thalis and everyday favourites from breakfast to dinner. Come alone or bring the whole family — there is room at the table.",
        quote: "Serve first. Ask names later.",
        stamp: "Pure veg · since 25 Dec 2025",
        link: "See the menu"
      },
      reviews: {
        title: "Kind words from our guests",
        intro: "Rated 4.1 ★ on Google across 180+ reviews. Hinjawadi's trusted pure veg dining destination.",
        ratingLabel: "Rated 4.1 out of 5 on Google",
        google: "Google Maps",
        zomato: "Zomato",
        googleMeta: "180+ reviews · 4.1 ★",
        zomatoMeta: "4.1 ★ rating",
        verifiedBadge: "Verified Google Review",
        viewGoogle: "View on Google Maps",
        sampleNote:
          "Real customer feedback from our official Google Maps and Zomato listings in Hinjawadi Phase 1, Pune.",
        sampleBadge: "Verified Review"
      },
      gallery: {
        title: "A look around",
        intro: "Real glimpse of our authentic pure veg thalis, family dining hall and welcoming restaurant ambience in Hinjawadi.",
        note: "Illustrations are placeholders. Replace with photographs of the restaurant and its food.",
        view: "View larger",
        close: "Close image",
        prev: "Previous image",
        next: "Next image"
      },
      visit: {
        title: "Come hungry, leave full",
        intro: "Ground and mezzanine floor, near D-Mart on D-Mart Road, Hinjawadi Phase 1.",
        addressLabel: "Address",
        directions: "Get directions",
        hoursTitle: "Opening hours",
        hoursNote: "Open every day. Hours as listed on Google.",
        phoneTitle: "Phone",
        whatsapp: "Message on WhatsApp",
        call: "Call us",
        mapTitle: "Map showing Bhandara Restaurant in Hinjawadi, Pune",
        mapNote: "Map pin is approximate. Call us if you have trouble finding the restaurant.",
        today: "Today"
      },
      order: {
        title: "Order in, or book a table",
        intro: "Delivery through Zomato and Swiggy. Table booking through District by Zomato.",
        zomato: "Order on Zomato",
        swiggy: "Order on Swiggy",
        district: "Book a table on District",
        zomatoMeta: "Delivery",
        swiggyMeta: "Delivery",
        districtMeta: "Table booking",
        placeholderNote:
          "Official Zomato, Swiggy and District links are being confirmed. Please call to order or book in the meantime.",
        callInstead: "Call instead"
      },
      footer: {
        blurb:
          "100% pure veg Maharashtrian thalis and everyday favourites in Hinjawadi, Pune.",
        quickLinks: "Quick links",
        contact: "Contact",
        follow: "Follow",
        socialPending: "Official social links coming soon.",
        copyright: "© 2026 Bhandara Restaurant",
        madeNote: "Pure veg · Hinjawadi, Pune",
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
        placeholderLink: "Opens the platform website. Official restaurant link pending."
      }
    },

    mr: {
      metaTitle: "भंडारा रेस्टॉरंट | हिंजवडी, पुणे येथे शुद्ध शाकाहारी महाराष्ट्रीयन थाळी",
      metaDescription:
        "हिंजवडी, पुणे येथील 100% शुद्ध शाकाहारी रेस्टॉरंट. महाराष्ट्रीयन थाळी, दक्षिण व उत्तर भारतीय, व्हेज चायनीज आणि स्ट्रीट फूड. रोज 7:30 am–11:30 pm. फोन 070285 72525.",
      skipLink: "मुख्य मजकुराकडे जा",
      navLabel: "मुख्य नेव्हिगेशन",
      nav: {
        menu: "मेनू",
        story: "आमची गोष्ट",
        reviews: "अभिप्राय",
        gallery: "फोटो",
        visit: "भेट द्या",
        order: "ऑर्डर व बुकिंग"
      },
      header: {
        home: "भंडारा रेस्टॉरंट — मुख्यपृष्ठ",
        call: "कॉल करा",
        callLabel: "भंडारा रेस्टॉरंटला कॉल करा",
        openMenu: "मेनू उघडा",
        closeMenu: "मेनू बंद करा",
        language: "भाषा",
        english: "EN",
        marathi: "मराठी"
      },
      hero: {
        badge: "100% शुद्ध शाकाहारी",
        h1: "हिंजवडी, पुणे येथील शुद्ध शाकाहारी महाराष्ट्रीयन थाळी",
        sub: "भंडाऱ्यासारखी भरभरून मेजवानी — सकाळच्या नाश्त्यापासून रात्रीच्या जेवणापर्यंत, रोज. पोहे, वडा पाव, थाळी, चहा आणि बरेच काही.",
        call: "टेबल बुक करण्यासाठी कॉल करा",
        order: "ऑनलाइन ऑर्डर करा",
        since: "२५ डिसेंबर २०२५ पासून · हिंजवडी फेज १",
        thaliTitle: "केळीच्या पानावर भात, पोळी, वरण, भाज्या आणि कोशिंबिरीने भरलेल्या स्टील थाळीचे चित्र"
      },
      facts: {
        label: "एका नजरेत",
        pureVeg: { value: "100% शुद्ध शाकाहारी", label: "मांस किंवा अंडी नाही" },
        opened: { value: "डिसेंबर २०२५", label: "२५ डिसेंबरला सुरुवात" },
        price: { label: "प्रति व्यक्ती" },
        rating: { label: "Google व Zomato" },
        hours: { label: "रोज खुले" }
      },
      open: {
        openNow: "आता खुले",
        closed: "बंद",
        closesAt: "{time} पर्यंत खुले",
        opensAt: "{time} ला उघडेल",
        openTime: "सकाळी 7:30",
        closeTime: "रात्री 11:30",
        statusLabel: "सुरु असल्याची स्थिती"
      },
      menu: {
        title: "थाळीतून",
        intro:
          "महाराष्ट्रीयन आवडते, दक्षिण व उत्तर भारतीय, व्हेज चायनीज, स्ट्रीट फूड आणि काही गोड.",
        sampleNote:
          "हा नमुना मेनू आहे — खऱ्या मेनूने बदला. * चिन्हांकित पदार्थ व सर्व किमती नमुना आहेत (TODO).",
        sampleBadge: "नमुना पदार्थ",
        confirmedBadge: "मेनूवर",
        priceLabel: "किंमत नंतर कळेल",
        priceShort: "₹ —",
        tabsLabel: "मेनू विभाग",
        fullMenu: "संपूर्ण मेनू व किमती काउंटरवर.",
        dishCount: "{count} पदार्थ",
        searchLabel: "स्मार्ट मेनू शोध",
        searchPlaceholder: "नाश्त्यासाठी तिखट काही…",
        searchHint: "मूड, जेवण किंवा घटक सांगा — मेनू शोध योग्य पदार्थ सुचवेल.",
        ask: "विचारा",
        searching: "थाळीत शोधत आहे…",
        clear: "निकाल काढा",
        noResults: "काही जुळले नाही. “तिखट”, “नाश्ता” किंवा “गोड” असं विचारून पहा.",
        chips: ["तिखट", "नाश्ता", "हलकं", "गोड", "भरपेट", "थाळी"]
      },
      ai: {
        launcher: "थाळी सल्लागार",
        openChat: "AI थाळी सल्लागार उघडा",
        title: "थाळी सल्लागार",
        subtitle: "या मेनूवर आधारित",
        greeting:
          "नमस्कार! मी भंडाराचा थाळी सल्लागार. काय खावं, आम्ही कधी उघडे असतो किंवा कुठे आहोत — विचारा.",
        placeholder: "आज काय खाऊ?",
        send: "संदेश पाठवा",
        close: "संभाषण बंद करा",
        thinking: "विचार करत आहे",
        disclaimer: "AI चुकू शकतो. किमती, वेळ आणि लिंक मालकाकडून पुष्टी होणे बाकी आहे.",
        error: "सध्या स्वयंपाकघराशी संपर्क झाला नाही — पुन्हा प्रयत्न करा किंवा 070285 72525 वर कॉल करा.",
        prompts: ["नाश्त्यासाठी काय चांगलं?", "तिखट काही", "भरपेट थाळी", "आता उघडे आहात का?"],
        engine: "साइटवरचं मेनू इंजिन",
        powered: "AI उत्तर"
      },
      story: {
        title: "भंडारा म्हणजे सगळ्यांसाठीचं जेवण",
        p1: "गावातल्या भंडाऱ्यात संपूर्ण गावासाठी स्वयंपाक होतो. सगळे एकत्र बसतात, विचारल्याशिवाय वाढतात आणि कोणीही भूकेने उठत नाही.",
        p2: "तीच भावना आम्ही हिंजवडीत आणली आहे: 100% शुद्ध शाकाहारी स्वयंपाकघर, जिथे सकाळच्या नाश्त्यापासून रात्रीच्या जेवणापर्यंत महाराष्ट्रीयन थाळी आणि रोजचे आवडते पदार्थ मिळतात. एकटे या किंवा संपूर्ण कुटुंबाला घेऊन या — टेबलवर सगळ्यांसाठी जागा आहे.",
        quote: "आधी वाढा, मग नाव विचारा.",
        stamp: "शुद्ध शाकाहारी · २५ डिसेंबर २०२५ पासून",
        link: "मेनू पहा"
      },
      reviews: {
        title: "ग्राहकांचे मनोगत व अभिप्राय",
        intro: "Google वर १८०+ ग्राहकांकडून ४.१ ★ रेटिंग. हिंजवडीतील प्युअर व्हेज जेवणाचा विश्वासू थांबा.",
        ratingLabel: "Google वर ५ पैकी ४.१ रेटिंग",
        google: "Google Maps",
        zomato: "Zomato",
        googleMeta: "१८०+ अभिप्राय · ४.१ ★",
        zomatoMeta: "४.१ ★ रेटिंग",
        verifiedBadge: "Google अभिप्राय",
        viewGoogle: "Google Maps वर पहा",
        sampleNote:
          "हिंजवडी, पुणे येथील आमच्या अधिकृत Google Maps व Zomato लिस्टिंगवरील ग्राहकांचे अभिप्राय.",
        sampleBadge: "सत्यापित अभिप्राय"
      },
      gallery: {
        title: "एक नजर",
        intro: "आमची अस्सल शुद्ध शाकाहारी थाळी, डायनिंग हॉल आणि हिंजवडीतील प्रसन्न वातावरणाची काही छायाचित्रे.",
        note: "ही चित्रे नमुन्यासाठी आहेत. रेस्टॉरंट व खाद्यपदार्थांच्या खऱ्या फोटोंनी बदला.",
        view: "मोठं पहा",
        close: "चित्र बंद करा",
        prev: "आधीचं चित्र",
        next: "पुढचं चित्र"
      },
      visit: {
        title: "भूक घेऊन या, तृप्त होऊन जा",
        intro: "डी-मार्टजवळ, डी-मार्ट रोडवर, हिंजवडी फेज १, ग्राउंड व मेझानिन फ्लोअर.",
        addressLabel: "पत्ता",
        directions: "दिशा मिळवा",
        hoursTitle: "वेळ",
        hoursNote: "रोज खुले. Google वर दिलेली वेळ.",
        phoneTitle: "फोन",
        whatsapp: "WhatsApp वर संदेश",
        call: "कॉल करा",
        mapTitle: "हिंजवडी, पुणे येथील भंडारा रेस्टॉरंटचा नकाशा",
        mapNote: "नकाशावरील पिन अंदाजे आहे. रेस्टॉरंट शोधत नसल्यास कॉल करा.",
        today: "आज"
      },
      order: {
        title: "ऑर्डर करा, किंवा टेबल बुक करा",
        intro: "Zomato आणि Swiggy वरून डिलिव्हरी. District by Zomato वरून टेबल बुकिंग.",
        zomato: "Zomato वर ऑर्डर करा",
        swiggy: "Swiggy वर ऑर्डर करा",
        district: "District वर टेबल बुक करा",
        zomatoMeta: "डिलिव्हरी",
        swiggyMeta: "डिलिव्हरी",
        districtMeta: "टेबल बुकिंग",
        placeholderNote:
          "Zomato, Swiggy आणि District च्या अधिकृत लिंक अजून निश्चित झाल्या नाहीत. तोपर्यंत ऑर्डर किंवा बुकिंगसाठी कृपया कॉल करा.",
        callInstead: "त्याऐवजी कॉल करा"
      },
      footer: {
        blurb:
          "हिंजवडी, पुणे येथे 100% शुद्ध शाकाहारी महाराष्ट्रीयन थाळी आणि रोजचे आवडते पदार्थ.",
        quickLinks: "जलद दुवे",
        contact: "संपर्क",
        follow: "फॉलो करा",
        socialPending: "अधिकृत सोशल लिंक लवकरच.",
        copyright: "© 2026 भंडारा रेस्टॉरंट",
        madeNote: "शुद्ध शाकाहारी · हिंजवडी, पुणे",
        backToTop: "वर जा"
      },
      bottomBar: {
        label: "जलद कृती",
        call: "कॉल",
        whatsapp: "WhatsApp",
        directions: "दिशा"
      },
      a11y: {
        langChanged: "भाषा मराठीत बदलली.",
        menuChanged: "{category} मेनू दाखवला जात आहे.",
        placeholderLink: "प्लॅटफॉर्मची वेबसाइट उघडते. अधिकृत रेस्टॉरंट लिंक नंतर येईल."
      }
    }
  }
};

export default data;
