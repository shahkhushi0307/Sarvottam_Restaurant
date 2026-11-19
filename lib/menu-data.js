/*
  Bhandara Restaurant — menu data (single source of truth).
  ----------------------------------------------------------
  Categories and items follow the structure of the printed menu.
  Items with `price: null` need the actual price confirmed
  from the 15 menu images. Image placeholders are used until
  real food photographs are provided.
*/

const MENU_CATEGORIES = [
  {
    id: "chinese",
    name: { en: "Chinese", mr: "चायनीज" },
    items: [
      {
        name: { en: "Veg Manchurian", mr: "व्हेज मंचुरियन" },
        marathiName: "व्हेज मंचुरियन",
        price: null,
        desc: {
          en: "Vegetable dumplings in a savoury sauce.",
          mr: "भाज्यांच्या गोळ्यांची स्वादिष्ट सॉस."
        },
        image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Chilli Paneer", mr: "चिल्ली पनीर" },
        marathiName: "चिल्ली पनीर",
        price: null,
        desc: {
          en: "Paneer tossed with peppers and chilli sauce.",
          mr: "भोपळी मिरची आणि चिल्ली सॉसमधील पनीर."
        },
        image: "https://images.unsplash.com/photo-1567184109191-378be2342250?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Hakka Noodles", mr: "हक्का नूडल्स" },
        marathiName: "हक्का नूडल्स",
        price: null,
        desc: {
          en: "Stir-fried noodles with vegetables.",
          mr: "भाज्यांसह हक्का नूडल्स."
        },
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Crispy Corn", mr: "क्रिस्पी कॉर्न" },
        marathiName: "क्रिस्पी कॉर्न",
        price: null,
        desc: {
          en: "Crisp fried corn with seasoning.",
          mr: "मसाल्यासह कुरकुरीत कॉर्न."
        },
        image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80",
        sample: true
      }
    ]
  },
  {
    id: "punjabi-dishes",
    name: { en: "Punjabi Dishes", mr: "पंजाबी पदार्थ" },
    items: [
      {
        name: { en: "Paneer Butter Masala", mr: "पनीर बटर मसाला" },
        marathiName: "पनीर बटर मसाला",
        price: null,
        desc: {
          en: "Paneer in a mild, buttery tomato gravy.",
          mr: "बटरयुक्त टोमॅटो ग्रेव्हीत पनीर."
        },
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Paneer Tikka Masala", mr: "पनीर टिक्का मसाला" },
        marathiName: "पनीर टिक्का मसाला",
        price: null,
        desc: {
          en: "Grilled paneer in a rich masala gravy.",
          mr: "ग्रिल केलेला पनीर आणि समृद्ध मसाला ग्रेवी."
        },
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Dal Makhani", mr: "दाल मखनी" },
        marathiName: "दाल मखनी",
        price: null,
        desc: {
          en: "Black lentils slow-cooked with butter and cream.",
          mr: "बटर आणि क्रीमसह मंदपणे स्वयंपाक केलेली काळी दाल."
        },
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Chole Bhature", mr: "चोले भटूरे" },
        marathiName: "चोले भटूरे",
        price: null,
        desc: {
          en: "Spiced chickpeas with fluffy fried bread.",
          mr: "मसालेदार कबळी आणि मऊ तळलेली पोळी."
        },
        image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80",
        sample: true
      }
    ]
  },
  {
    id: "dal",
    name: { en: "Dal", mr: "दाल" },
    items: [
      {
        name: { en: "Dal Tadka", mr: "दाल तडका" },
        marathiName: "दाल तडका",
        price: null,
        desc: {
          en: "Yellow dal with a tempered finish.",
          mr: "फोडणी दिलेली पिवळी दाल."
        },
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Dal Fry", mr: "दाल फ्राय" },
        marathiName: "दाल फ्राय",
        price: null,
        desc: {
          en: "Lentils tempered with cumin and garlic.",
          mr: "जीरे आणि लसणासह फोडणी केलेली दाल."
        },
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80",
        sample: true
      }
    ]
  },
  {
    id: "family-dishes",
    name: { en: "Family Dishes", mr: "कुटुंबीय पदार्थ" },
    items: [
      {
        name: { en: "Family Thali", mr: "कुटुंब थाळी" },
        marathiName: "कुटुंब थाळी",
        price: null,
        desc: {
          en: "A generous spread for the whole family.",
          mr: "संपूर्ण कुटुंबासाठी भरपूर थाळी."
        },
        image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Veg Platter", mr: "शाकाहारी प्लॅटर" },
        marathiName: "शाकाहारी प्लॅटर",
        price: null,
        desc: {
          en: "Assorted vegetables and curries for sharing.",
          mr: "शेअर करण्यासाठी विविध भाज्या आणि कारी."
        },
        image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80",
        sample: true
      }
    ]
  },
  {
    id: "rice",
    name: { en: "Rice", mr: "भात" },
    items: [
      {
        name: { en: "Veg Biryani", mr: "व्हेज बिर्याणी" },
        marathiName: "व्हेज बिर्याणी",
        price: null,
        desc: {
          en: "Fragrant rice with vegetables.",
          mr: "भाज्यांसह सुगंधी भात."
        },
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Jeera Rice", mr: "जीरा भात" },
        marathiName: "जीरा भात",
        price: null,
        desc: {
          en: "Basmati rice with cumin tempering.",
          mr: "जीऱ्यासह बासमती भात."
        },
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Plain Rice", mr: "साधा भात" },
        marathiName: "साधा भात",
        price: null,
        desc: {
          en: "Steamed basmati rice.",
          mr: "वाफवलेला बासमती भात."
        },
        image: "https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?auto=format&fit=crop&w=800&q=80",
        sample: true
      }
    ]
  },
  {
    id: "sweet",
    name: { en: "Sweet", mr: "गोड" },
    items: [
      {
        name: { en: "Gulab Jamun", mr: "गुलाब जामुन" },
        marathiName: "गुलाब जामुन",
        price: null,
        desc: {
          en: "Warm syrup-soaked dumplings.",
          mr: "गरम रस असलेले गुलाब जामुन."
        },
        image: "https://images.unsplash.com/photo-1668236534990-21a473f3241b?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Shrikhand", mr: "श्रीखंड" },
        marathiName: "श्रीखंड",
        price: null,
        desc: {
          en: "Sweet strained yoghurt.",
          mr: "गोड श्रीखंड."
        },
        image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Puran Poli", mr: "पुरण पोळी" },
        marathiName: "पुरण पोळी",
        price: null,
        desc: {
          en: "Sweet lentil-stuffed flatbread.",
          mr: "गोड पुरणाची पोळी."
        },
        image: "https://images.unsplash.com/photo-1617692855027-33b14f061079?auto=format&fit=crop&w=800&q=80",
        sample: true
      }
    ]
  },
  {
    id: "extra",
    name: { en: "Extra", mr: "अतिरिक्त" },
    items: [
      {
        name: { en: "Extra Roti", mr: "अतिरिक्त पोळी" },
        marathiName: "अतिरिक्त पोळी",
        price: null,
        desc: {
          en: "Additional whole wheat flatbread.",
          mr: "अतिरिक्त गहू पोळी."
        },
        image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Extra Rice", mr: "अतिरिक्त भात" },
        marathiName: "अतिरिक्त भात",
        price: null,
        desc: {
          en: "Additional serving of steamed rice.",
          mr: "अतिरिक्त वाफवलेला भात."
        },
        image: "https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?auto=format&fit=crop&w=800&q=80",
        sample: true
      }
    ]
  },
  {
    id: "milkshake",
    name: { en: "Milkshake", mr: "मिल्कशेक" },
    items: [
      {
        name: { en: "Mango Milkshake", mr: "आंबा मिल्कशेक" },
        marathiName: "आंबा मिल्कशेक",
        price: null,
        desc: {
          en: "Chilled mango milkshake.",
          mr: "थंड आंब्याचा मिल्कशेक."
        },
        image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Chocolate Milkshake", mr: "चॉकलेट मिल्कशेक" },
        marathiName: "चॉकलेट मिल्कशेक",
        price: null,
        desc: {
          en: "Rich chocolate milkshake.",
          mr: "समृद्ध चॉकलेट मिल्कशेक."
        },
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Strawberry Milkshake", mr: "स्ट्रॉबेरी मिल्कशेक" },
        marathiName: "स्ट्रॉबेरी मिल्कशेक",
        price: null,
        desc: {
          en: "Fresh strawberry milkshake.",
          mr: "ताजी स्ट्रॉबेरी मिल्कशेक."
        },
        image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Butterscotch Milkshake", mr: "बटरस्कॉच मिल्कशेक" },
        marathiName: "बटरस्कॉच मिल्कशेक",
        price: null,
        desc: {
          en: "Creamy butterscotch milkshake.",
          mr: "क्रीमी बटरस्कॉच मिल्कशेक."
        },
        image: "https://images.unsplash.com/photo-1553787499-6f9133860278?auto=format&fit=crop&w=800&q=80",
        sample: true
      }
    ]
  },
  {
    id: "dessert-ice-cream",
    name: { en: "Dessert / Ice Cream", mr: "गोड / आइसकREAM" },
    items: [
      {
        name: { en: "Vanilla Ice Cream", mr: "व्हॅनिला आइसकREAM" },
        marathiName: "व्हॅनिला आइसकREAM",
        price: null,
        desc: {
          en: "Classic vanilla ice cream.",
          mr: "क्लासिक व्हॅनिला आइसकREAM."
        },
        image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Chocolate Ice Cream", mr: "चॉकलेट आइसकREAM" },
        marathiName: "चॉकलेट आइसकREAM",
        price: null,
        desc: {
          en: "Rich chocolate ice cream.",
          mr: "समृद्ध चॉकलेट आइसकREAM."
        },
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Butterscotch Ice Cream", mr: "बटरस्कॉच आइसकREAM" },
        marathiName: "बटरस्कॉच आइसकREAM",
        price: null,
        desc: {
          en: "Creamy butterscotch ice cream.",
          mr: "क्रीमी बटरस्कॉच आइसकREAM."
        },
        image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=800&q=80",
        sample: true
      }
    ]
  },
  {
    id: "bhandara-special",
    name: { en: "Bhandara Special Dishes", mr: "भंडारा स्पेशल पदार्थ" },
    items: [
      {
        name: { en: "Sev Bhaji", mr: "सेव भाजी" },
        marathiName: "सेव भाजी",
        price: null,
        desc: {
          en: "A tangy Maharashtrian curry topped with sev.",
          mr: "सेव घातलेली चटकदार महाराष्ट्रीयन भाजी."
        },
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Pithla Bhakri", mr: "पिठलं भाकरी" },
        marathiName: "पिठलं भाकरी",
        price: null,
        desc: {
          en: "Gram flour pithla served with bhakri.",
          mr: "पिठलं आणि भाकरी."
        },
        image: "https://images.unsplash.com/photo-1617692855027-33b14f061079?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Zunka Bhakri", mr: "झुणका भाकरी" },
        marathiName: "झुणका भाकरी",
        price: null,
        desc: {
          en: "Dry gram flour zunka with bhakri.",
          mr: "झुणका आणि भाकरी."
        },
        image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Bharli Vangi", mr: "भरली वांगी" },
        marathiName: "भरली वांगी",
        price: null,
        desc: {
          en: "Stuffed brinjal in Maharashtrian style.",
          mr: "महाराष्ट्रीयन शैलीत भरलेली वांगी."
        },
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
        sample: true
      }
    ]
  },
  {
    id: "snacks",
    name: { en: "Snacks", mr: "नाश्ता / स्नॅक्स" },
    items: [
      {
        name: { en: "Vada Pav", mr: "वडा पाव" },
        marathiName: "वडा पाव",
        price: null,
        desc: {
          en: "A potato vada in a pav, with chutney.",
          mr: "चटणीसह पावमधला बटाटा वडा."
        },
        image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Misal Pav", mr: "मिसळ पाव" },
        marathiName: "मिसळ पाव",
        price: null,
        desc: {
          en: "Sprouted beans misal with pav.",
          mr: "पावसह मिसळ."
        },
        image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Samosa", mr: "समोसा" },
        marathiName: "समोसा",
        price: null,
        desc: {
          en: "Crispy fried pastry with spiced filling.",
          mr: "मसालेदार भर瓦सह कुरकुरीत तळलेला पेस्ट्री."
        },
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Bhel Puri", mr: "भेळ पुरी" },
        marathiName: "भेळ पुरी",
        price: null,
        desc: {
          en: "Puffed rice, sev and chutneys.",
          mr: "पोहे, सेव आणि चटण्यांची भेळ."
        },
        image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Sev Puri", mr: "सेव पुरी" },
        marathiName: "सेव पुरी",
        price: null,
        desc: {
          en: "Crisp puris with chutney and sev.",
          mr: "चटणी आणि सेवसह सेव पुरी."
        },
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
        sample: true
      }
    ]
  },
  {
    id: "sandwich",
    name: { en: "Sandwich", mr: "सँडविच" },
    items: [
      {
        name: { en: "Veg Sandwich", mr: "शाकाहारी सँडविच" },
        marathiName: "शाकाहारी सँडविच",
        price: null,
        desc: {
          en: "Grilled vegetable sandwich with cheese.",
          mr: "चीजसह ग्रिल केलेल्या भाज्यांचा सँडविच."
        },
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Cheese Sandwich", mr: "चीज सँडविच" },
        marathiName: "चीज सँडविच",
        price: null,
        desc: {
          en: "Toasted cheese sandwich.",
          mr: "टोस्ट केलेला चीज सँडविच."
        },
        image: "https://images.unsplash.com/photo-1554433607-66b5efe9d304?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Club Sandwich", mr: "क्लब सँडविच" },
        marathiName: "क्लब सँडविच",
        price: null,
        desc: {
          en: "Triple-decker sandwich with vegetables.",
          mr: "त्रि-स्तरीय भाज्यांचा सँडविच."
        },
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80",
        sample: true
      }
    ]
  },
  {
    id: "pav-bhaji",
    name: { en: "Pav Bhaji", mr: "पाव भाजी" },
    items: [
      {
        name: { en: "Pav Bhaji", mr: "पाव भाजी" },
        marathiName: "पाव भाजी",
        price: null,
        desc: {
          en: "Spiced vegetable mash with buttered pav.",
          mr: "बटर पावसह पाव भाजी."
        },
        image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Cheese Pav Bhaji", mr: "चीज पाव भाजी" },
        marathiName: "चीज पाव भाजी",
        price: null,
        desc: {
          en: "Pav bhaji topped with grated cheese.",
          mr: "चीज घातलेला पाव भाजी."
        },
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Jain Pav Bhaji", mr: "जैन पाव भाजी" },
        marathiName: "जैन पाव भाजी",
        price: null,
        desc: {
          en: "Onion-garlic free pav bhaji.",
          mr: "कांदा-लसणाशिवाय पाव भाजी."
        },
        image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80",
        sample: true
      }
    ]
  },
  {
    id: "juice",
    name: { en: "Juice", mr: "रस" },
    items: [
      {
        name: { en: "Fresh Orange Juice", mr: "ताजी संत्र्याचा रस" },
        marathiName: "ताजी संत्र्याचा रस",
        price: null,
        desc: {
          en: "Freshly squeezed orange juice.",
          mr: "ताजी काढलेली संत्र्याची रस."
        },
        image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Mango Juice", mr: "आंब्याचा रस" },
        marathiName: "आंब्याचा रस",
        price: null,
        desc: {
          en: "Fresh mango juice.",
          mr: "ताज्या आंब्याचा रस."
        },
        image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Mixed Fruit Juice", mr: "मिश्रित फळांचा रस" },
        marathiName: "मिश्रित फळांचा रस",
        price: null,
        desc: {
          en: "Blend of seasonal fruits.",
          mr: "ऋतूच्या फळांचे मिश्रण."
        },
        image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80",
        sample: true
      }
    ]
  },
  {
    id: "mocktails-mojitos",
    name: { en: "Mocktails / Mojitos", mr: "मॉकटेल / मोजिटो" },
    items: [
      {
        name: { en: "Virgin Mojito", mr: "वर्जिन मोजिटो" },
        marathiName: "वर्जिन मोजिटो",
        price: null,
        desc: {
          en: "Mint, lime and soda mocktail.",
          mr: "पुदिना, लिंबू आणि सोडा मॉकटेल."
        },
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Blue Curacao Mocktail", mr: "ब्ल्यू क्युराकाओ मॉकटेल" },
        marathiName: "ब्ल्यू क्युराकाओ मॉकटेल",
        price: null,
        desc: {
          en: "Blue citrus mocktail.",
          mr: "निळा सायट्रस मॉकटेल."
        },
        image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Strawberry Mojito", mr: "स्ट्रॉबेरी मोजिटो" },
        marathiName: "स्ट्रॉबेरी मोजिटो",
        price: null,
        desc: {
          en: "Strawberry mint mocktail.",
          mr: "स्ट्रॉबेरी पुदिना मॉकटेल."
        },
        image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=800&q=80",
        sample: true
      }
    ]
  },
  {
    id: "hot-cold-drinks",
    name: { en: "Hot / Cold Drinks", mr: "उष्ण / थंड पेय" },
    items: [
      {
        name: { en: "Masala Tea", mr: "मसाला चहा" },
        marathiName: "मसाला चहा",
        price: null,
        desc: {
          en: "Hot tea with warming spices.",
          mr: "उबदार मसाल्यांचा गरम चहा."
        },
        image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Filter Coffee", mr: "फिल्टर कॉफी" },
        marathiName: "फिल्टर कॉफी",
        price: null,
        desc: {
          en: "South Indian filter coffee.",
          mr: "दक्षिण भारतीय फिल्टर कॉफी."
        },
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Cold Coffee", mr: "थंड कॉफी" },
        marathiName: "थंड कॉफी",
        price: null,
        desc: {
          en: "Iced coffee with milk.",
          mr: "दुधासह आइस्ड कॉफी."
        },
        image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Lassi", mr: "लस्सी" },
        marathiName: "लस्सी",
        price: null,
        desc: {
          en: "Chilled sweet yoghurt drink.",
          mr: "थंड गोड लस्सी."
        },
        image: "https://images.unsplash.com/photo-1571006687000-84a5113eb674?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Fresh Lime Soda", mr: "फ्रेश लाइम सोडा" },
        marathiName: "फ्रेश लाइम सोडा",
        price: null,
        desc: {
          en: "Sweet or salted lime soda.",
          mr: "गोड किंवा मिठाचा लिंबू सोडा."
        },
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
        sample: true
      }
    ]
  },
  {
    id: "maharashtrian-dishes",
    name: { en: "Maharashtrian Dishes", mr: "महाराष्ट्रीयन पदार्थ" },
    items: [
      {
        name: { en: "Poha", mr: "पोहे" },
        marathiName: "पोहे",
        price: null,
        desc: {
          en: "A Maharashtrian breakfast favourite.",
          mr: "महाराष्ट्रीयन नाश्त्यातील आवडता पदार्थ."
        },
        image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Upma", mr: "उपमा" },
        marathiName: "उपमा",
        price: null,
        desc: {
          en: "Semolina cooked with vegetables.",
          mr: "भाज्यांसह केलेला रव्याचा उपमा."
        },
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Sabudana Khichdi", mr: "साबुदाणा खिचडी" },
        marathiName: "साबुदाणा खिचडी",
        price: null,
        desc: {
          en: "Sago with peanuts and potato.",
          mr: "शेंगदाणे आणि बटाट्यासह साबुदाणा."
        },
        image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Misal Pav", mr: "मिसळ पाव" },
        marathiName: "मिसळ पाव",
        price: null,
        desc: {
          en: "Sprouted beans misal with pav.",
          mr: "पावसह मिसळ."
        },
        image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80",
        sample: true
      }
    ]
  },
  {
    id: "soup",
    name: { en: "Soup", mr: "सूप" },
    items: [
      {
        name: { en: "Tomato Soup", mr: "टोमॅटो सूप" },
        marathiName: "टोमॅटो सूप",
        price: null,
        desc: {
          en: "Creamy tomato soup.",
          mr: "क्रीमी टोमॅटो सूप."
        },
        image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Sweet Corn Soup", mr: "स्वीट कॉर्न सूप" },
        marathiName: "स्वीट कॉर्न सूप",
        price: null,
        desc: {
          en: "Sweet corn and vegetable soup.",
          mr: "स्वीट कॉर्न आणि भाज्यांचा सूप."
        },
        image: "https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Manchow Soup", mr: "मंचो सूप" },
        marathiName: "मंचो सूप",
        price: null,
        desc: {
          en: "Spicy Chinese vegetable soup.",
          mr: "तिखट व्हेज चायनीज सूप."
        },
        image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80",
        sample: true
      }
    ]
  },
  {
    id: "raita-salad",
    name: { en: "Raita / Salad", mr: "रायता / सलाद" },
    items: [
      {
        name: { en: "Onion Raita", mr: "कांदा रायता" },
        marathiName: "कांदा रायता",
        price: null,
        desc: {
          en: "Yoghurt with onion and spices.",
          mr: "कांदा आणि मसाल्यासह दही."
        },
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Cucumber Raita", mr: "खीरा रायता" },
        marathiName: "खीरा रायता",
        price: null,
        desc: {
          en: "Yoghurt with cucumber and herbs.",
          mr: "खीरा आणि तुळसासह दही."
        },
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Kachumber Salad", mr: "कचंबर सलाद" },
        marathiName: "कचंबर सलाद",
        price: null,
        desc: {
          en: "Chopped cucumber, tomato and onion.",
          mr: "कापलेली खीरा, टोमॅटो आणि कांदा."
        },
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
        sample: true
      }
    ]
  },
  {
    id: "papad",
    name: { en: "Papad", mr: "पापड" },
    items: [
      {
        name: { en: "Roasted Papad", mr: "भाजलेला पापड" },
        marathiName: "भाजलेला पापड",
        price: null,
        desc: {
          en: "Crispy roasted lentil papad.",
          mr: "कुरकुरीत भाजलेले पापड."
        },
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Masala Papad", mr: "मसाला पापड" },
        marathiName: "मसाला पापड",
        price: null,
        desc: {
          en: "Papad topped with onion, tomato and spices.",
          mr: "कांदा, टोमॅटो आणि मसाल्यासह पापड."
        },
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80",
        sample: true
      }
    ]
  },
  {
    id: "thali-limited",
    name: { en: "Thali Limited", mr: "मर्यादित थाळी" },
    items: [
      {
        name: { en: "Mini Thali", mr: "मिनी थाळी" },
        marathiName: "मिनी थाळी",
        price: null,
        desc: {
          en: "A smaller thali for a lighter meal.",
          mr: "हलक्या जेवणासाठी छोटी थाळी."
        },
        image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Full Thali", mr: "फुल थाळी" },
        marathiName: "फुल थाळी",
        price: null,
        desc: {
          en: "The full spread — rice, roti, dal and vegetables.",
          mr: "भरपूर थाळी — भात, पोळी, वरण आणि भाज्या."
        },
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Special Thali", mr: "स्पेशल थाळी" },
        marathiName: "स्पेशल थाळी",
        price: null,
        desc: {
          en: "Premium thali with extra items.",
          mr: "अतिरिक्त पदार्थांसह प्रीमियम थाळी."
        },
        image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=800&q=80",
        sample: true
      }
    ]
  },
  {
    id: "roti",
    name: { en: "Roti", mr: "पोळी" },
    items: [
      {
        name: { en: "Tandoori Roti", mr: "तंदुरी पोळी" },
        marathiName: "तंदुरी पोळी",
        price: null,
        desc: {
          en: "Whole wheat flatbread from the tandoor.",
          mr: "तंदूरातील गहू पोळी."
        },
        image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Butter Roti", mr: "बटर पोळी" },
        marathiName: "बटर पोळी",
        price: null,
        desc: {
          en: "Roti brushed with butter.",
          mr: "बटर लावलेली पोळी."
        },
        image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Garlic Naan", mr: "लसण नान" },
        marathiName: "लसण नान",
        price: null,
        desc: {
          en: "Garlic-flavoured naan bread.",
          mr: "लसण चवीचा नान."
        },
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
        sample: true
      },
      {
        name: { en: "Butter Naan", mr: "बटर नान" },
        marathiName: "बटर नान",
        price: null,
        desc: {
          en: "Soft naan brushed with butter.",
          mr: "बटर लावलेली मऊ नान."
        },
        image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80",
        sample: true
      }
    ]
  }
];

export default MENU_CATEGORIES;

export function menuItemsFlat() {
  return MENU_CATEGORIES.flatMap((category) =>
    category.items.map((item) => ({
      ...item,
      categoryId: category.id,
      categoryName: category.name
    }))
  );
}