/*
  The Sarvottam Restaurant — real menu data (single source of truth).
  --------------------------------------------------------------------
  Extracted directly from The Sarvottam Restaurant's Google Maps Menu tab
  and official printed menu cards (Raj Empire, Godadara, Surat).
  All rates are in INR (+ GST as printed on the menu card).
  Gravy indicators from the printed menu: R = Red, B = Brown, G = Green.
*/

const MENU_CATEGORIES = [
  {
    id: "fix-lunch",
    name: { en: "Fix Lunch (11 AM – 3 PM)", gu: "ફિક્સ લંચ (૧૧ થી ૩)" },
    subtitle: {
      en: "Served afternoon 11:00 am to 3:00 pm (not available on festivals)",
      gu: "બપોરે ૧૧:૦૦ થી ૩:૦૦ વાગ્યા સુધી (તહેવારોના દિવસે બંધ)"
    },
    items: [
      {
        name: { en: "Golden Lunch (L.T.D.)", gu: "ગોલ્ડન લંચ (લિમિટેડ)" },
        gujaratiName: "ગોલ્ડન લંચ (લિમિટેડ)",
        price: 210,
        desc: {
          en: "Soup, Paneer Sabji, Veg. Sabji, Dal Fry, Rice, Roasted Papad, Roti, One Sweet & Buttermilk / Ice Cream (Limited).",
          gu: "સુપ, પનીર સબ્જી, વેજ. સબ્જી, દાલ ફ્રાય, રાઈસ, રોસ્ટેડ પાપડ, રોટી, એક સ્વીટ અને છાશ / આઈસ્ક્રીમ (લિમિટેડ)."
        },
        image: "/images/menu/thali.jpg",
        featured: true,
        sample: false
      },
      {
        name: { en: "Silver Lunch (L.T.D.)", gu: "સિલ્વર લંચ (લિમિટેડ)" },
        gujaratiName: "સિલ્વર લંચ (લિમિટેડ)",
        price: 180,
        desc: {
          en: "Paneer Sabji, Veg. Sabji, Dal Fry, Jeera Rice, Roasted Papad, Roti, Buttermilk & One Sweet (Limited).",
          gu: "પનીર સબ્જી, વેજ. સબ્જી, દાલ ફ્રાય, જીરા રાઈસ, રોસ્ટેડ પાપડ, રોટી, છાશ અને એક સ્વીટ (લિમિટેડ)."
        },
        image: "/images/gallery-authentic-thali.jpg",
        featured: true,
        sample: false
      }
    ]
  },
  {
    id: "soup",
    name: { en: "Soup", gu: "સુપ" },
    items: [
      {
        name: { en: "Cream Of Tomato Soup", gu: "ક્રીમ ટોમેટો સુપ" },
        gujaratiName: "ક્રીમ ટોમેટો સુપ",
        price: 90,
        desc: { en: "Velvety tomato soup finished with fresh cream and croutons.", gu: "તાજા ક્રીમ અને ક્રૂટોન્સ સાથે ક્રીમી ટોમેટો સુપ." },
        image: "/images/menu/dal-tadka.jpg",
        sample: false
      },
      {
        name: { en: "Hot N Sour Soup", gu: "હોટ એન્ડ શોર સુપ" },
        gujaratiName: "હોટ એન્ડ શોર સુપ",
        price: 99,
        desc: { en: "Tangy and peppery Indo-Chinese vegetable broth.", gu: "તીખો અને ચટપટો ઈન્ડો-ચાઈનીઝ વેજ સુપ." },
        image: "/images/menu/veg-manchurian.jpg",
        sample: false
      },
      {
        name: { en: "Manchow Soup", gu: "મન્ચાઉ સુપ" },
        gujaratiName: "મન્ચાઉ સુપ",
        price: 99,
        desc: { en: "Garlic-soy vegetable soup topped with crispy fried noodles.", gu: "ક્રિસ્પી નૂડલ્સ સાથે ગાર્લિક-સોયા વેજ મન્ચાઉ સુપ." },
        image: "/images/menu/hakka-noodles.jpg",
        featured: true,
        sample: false
      },
      {
        name: { en: "Lemon Coriander Soup", gu: "લેમન કોરીંડર સુપ" },
        gujaratiName: "લેમન કોરીંડર સુપ",
        price: 85,
        desc: { en: "Light clear soup infused with fresh lemon juice and coriander.", gu: "તાજા લીંબુ અને કોથમીરની સુગંધવાળો હળવો સુપ." },
        image: "/images/menu/dal-tadka.jpg",
        sample: false
      },
      {
        name: { en: "Veg. Noodles Soup", gu: "વેજ. નુડલ્સ સુપ" },
        gujaratiName: "વેજ. નુડલ્સ સુપ",
        price: 90,
        desc: { en: "Comforting vegetable broth simmered with soft noodles.", gu: "તાજા શાકભાજી અને નૂડલ્સ સાથે ગરમાગરમ સુપ." },
        image: "/images/menu/hakka-noodles.jpg",
        sample: false
      },
      {
        name: { en: "Mushroom Soup", gu: "મશરૂમ સુપ" },
        gujaratiName: "મશરૂમ સુપ",
        price: 110,
        desc: { en: "Rich creamy soup prepared with tender button mushrooms.", gu: "તાજા મશરૂમમાંથી બનાવેલો ક્રીમી અને સ્વાદિષ્ટ સુપ." },
        image: "/images/menu/dal-tadka.jpg",
        sample: false
      }
    ]
  },
  {
    id: "appetizer",
    name: { en: "Appetizer & Beverages", gu: "એપેટાઈઝર અને પીણાં" },
    items: [
      {
        name: { en: "Lassi", gu: "લસ્સી" },
        gujaratiName: "લસ્સી",
        price: 65,
        desc: { en: "Chilled whipped sweet yoghurt lassi.", gu: "ઠંડી અને મીઠી તાજી દહીંની લસ્સી." },
        image: "/images/menu/thali.jpg",
        sample: false
      },
      {
        name: { en: "Mawa Lassi", gu: "માવા લસ્સી" },
        gujaratiName: "માવા લસ્સી",
        price: 85,
        desc: { en: "Rich creamy lassi blended with sweet mawa.", gu: "સ્વાદિષ્ટ માવા સાથે ઘટ્ટ અને ક્રીમી લસ્સી." },
        image: "/images/menu/thali.jpg",
        sample: false
      },
      {
        name: { en: "Special Lassi", gu: "સ્પેશિયલ લસ્સી" },
        gujaratiName: "સ્પેશિયલ લસ્સી",
        price: 100,
        desc: { en: "House special thick lassi garnished with dry fruits.", gu: "ડ્રાયફ્રૂટ્સથી સજાવેલી હાઉસ સ્પેશિયલ લસ્સી." },
        image: "/images/menu/thali.jpg",
        sample: false
      },
      {
        name: { en: "Butter Milk", gu: "છાશ" },
        gujaratiName: "છાશ",
        price: 30,
        desc: { en: "Refreshing spiced chaas tempered with roasted cumin.", gu: "શેકેલા જીરા અને મસાલા સાથે ઠંડી છાશ." },
        image: "/images/menu/thali.jpg",
        sample: false
      },
      {
        name: { en: "Cold Drinks", gu: "કોલ્ડ્રીંકસ" },
        gujaratiName: "કોલ્ડ્રીંકસ",
        price: 20,
        desc: { en: "Chilled aerated soft beverages.", gu: "ઠંડા સોફ્ટ ડ્રિંક્સ." },
        image: "/images/menu/thali.jpg",
        sample: false
      },
      {
        name: { en: "Mineral Water", gu: "મીનરલ વોટર" },
        gujaratiName: "મીનરલ વોટર",
        price: 20,
        desc: { en: "Sealed packaged drinking water bottle.", gu: "સીલબંધ મિનરલ વોટર બોટલ." },
        image: "/images/menu/thali.jpg",
        sample: false
      }
    ]
  },
  {
    id: "salad-raita-papad",
    name: { en: "Salad / Raita / Papad", gu: "સલાડ / રાઈતા / પાપડ" },
    items: [
      {
        name: { en: "Green Salad", gu: "ગ્રીન સલાડ" },
        gujaratiName: "ગ્રીન સલાડ",
        price: 70,
        desc: { en: "Crisp cucumber, tomato, carrot, beet and lemon wedges.", gu: "કાકડી, ટામેટા, ગાજર અને લીંબુ સાથે તાજું ગ્રીન સલાડ." },
        image: "/images/fresh-koshimbir-bowl.png",
        sample: false
      },
      {
        name: { en: "Tomato Salad", gu: "ટોમેટો સલાડ" },
        gujaratiName: "ટોમેટો સલાડ",
        price: 50,
        desc: { en: "Freshly sliced ripe tomatoes seasoned lightly.", gu: "તાજા કાપેલા ટામેટાનું હળવું મસાલેદાર સલાડ." },
        image: "/images/fresh-koshimbir-bowl.png",
        sample: false
      },
      {
        name: { en: "Boondi Raita", gu: "બુંદી રાઈતા" },
        gujaratiName: "બુંદી રાઈતા",
        price: 70,
        desc: { en: "Chilled whisked curd topped with crisp spiced boondi.", gu: "મસાલેદાર બુંદી સાથે ઠંડુ અને સ્વાદિષ્ટ દહીં રાઈતું." },
        image: "/images/fresh-koshimbir-bowl.png",
        sample: false
      },
      {
        name: { en: "Veg. Raita", gu: "વેજ. રાઈતા" },
        gujaratiName: "વેજ. રાઈતા",
        price: 70,
        desc: { en: "Cooling yoghurt mixed with finely diced garden vegetables.", gu: "ઝીણા સમારેલા શાકભાજી સાથે ઠંડુ વેજ રાઈતું." },
        image: "/images/fresh-koshimbir-bowl.png",
        sample: false
      },
      {
        name: { en: "Roasted Papad", gu: "રોસ્ટેડ પાપડ" },
        gujaratiName: "રોસ્ટેડ પાપડ",
        price: 20,
        desc: { en: "Crisp flame-roasted urad papad.", gu: "તાવે શેકેલો ક્રિસ્પી પાપડ." },
        image: "/images/menu/thali.jpg",
        sample: false
      },
      {
        name: { en: "Fry Papad", gu: "ફ્રાય પાપડ" },
        gujaratiName: "ફ્રાય પાપડ",
        price: 25,
        desc: { en: "Golden deep-fried crunchy papad.", gu: "સોનેરી તળેલો કુરકુરો પાપડ." },
        image: "/images/menu/thali.jpg",
        sample: false
      },
      {
        name: { en: "Masala Papad", gu: "મસાલા પાપડ" },
        gujaratiName: "મસાલા પાપડ",
        price: 40,
        desc: { en: "Fried papad topped with spiced onion, tomato, sev and coriander.", gu: "ડુંગળી, ટામેટા, સેવ અને મસાલાથી સજાવેલો ફ્રાય મસાલા પાપડ." },
        image: "/images/menu/sev-bhaji.jpg",
        featured: true,
        sample: false
      },
      {
        name: { en: "Roasted Masala Papad", gu: "રોસ્ટેડ મસાલા પાપડ" },
        gujaratiName: "રોસ્ટેડ મસાલા પાપડ",
        price: 40,
        desc: { en: "Roasted papad loaded with tangy onion-tomato salsa.", gu: "શેકેલા પાપડ પર ચટપટો ડુંગળી-ટામેટાનો મસાલો." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Cheese Masala Papad", gu: "ચીઝ મસાલા પાપડ" },
        gujaratiName: "ચીઝ મસાલા પાપડ",
        price: 60,
        desc: { en: "Masala papad finished with generous grated cheese.", gu: "ભરપૂર ગ્રેટેડ ચીઝ સાથે સ્પેશિયલ મસાલા પાપડ." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Curd", gu: "દહીં" },
        gujaratiName: "દહીં",
        price: 55,
        desc: { en: "Fresh set homestyle plain curd bowl.", gu: "તાજું અને ઘટ્ટ સાદું દહીં." },
        image: "/images/fresh-koshimbir-bowl.png",
        sample: false
      },
      {
        name: { en: "French Fry", gu: "ફ્રેન્ચ ફ્રાય" },
        gujaratiName: "ફ્રેન્ચ ફ્રાય",
        price: 100,
        desc: { en: "Golden crispy salted potato fries.", gu: "ગરમાગરમ અને ક્રિસ્પી સોલ્ટેડ ફ્રેન્ચ ફ્રાય." },
        image: "/images/menu/vada-pav.jpg",
        sample: false
      }
    ]
  },
  {
    id: "tandoori-starter",
    name: { en: "Tandoori Starter", gu: "તંદુરી સ્ટાર્ટર" },
    items: [
      {
        name: { en: "Paneer Tikka Dry (8 Pcs.)", gu: "પનીર ટીક્કા ડ્રાય" },
        gujaratiName: "પનીર ટીક્કા ડ્રાય",
        price: 250,
        desc: { en: "Char-grilled cottage cheese cubes marinated in spiced yoghurt.", gu: "દહીં અને મસાલામાં મેરીનેટ કરી તંદુરમાં શેકેલા ૮ પનીર ટિક્કા." },
        image: "/images/menu/paneer-butter-masala.jpg",
        featured: true,
        sample: false
      },
      {
        name: { en: "Paneer Lasaniya Dry", gu: "પનીર લસનીયા ડ્રાય" },
        gujaratiName: "પનીર લસનીયા ડ્રાય",
        price: 245,
        desc: { en: "Smoky tandoor-roasted paneer coated in bold garlic spices.", gu: "લસણ અને સ્પાઈસી મસાલાના સ્વાદ સાથે તંદુરી પનીર." },
        image: "/images/menu/chilli-paneer.jpg",
        sample: false
      },
      {
        name: { en: "Paneer Pudina", gu: "પનીર ફુદીના" },
        gujaratiName: "પનીર ફુદીના",
        price: 245,
        desc: { en: "Mint-and-coriander marinated paneer skewers roasted in clay oven.", gu: "તાજા ફુદીના અને કોથમીરના મસાલામાં શેકેલું પનીર." },
        image: "/images/menu/chilli-paneer.jpg",
        sample: false
      },
      {
        name: { en: "Raja Kabab Dry", gu: "રાજા કબાબ ડ્રાય" },
        gujaratiName: "રાજા કબાબ ડ્રાય",
        price: 200,
        desc: { en: "Signature vegetable and paneer skewers grilled to perfection.", gu: "શાકભાજી અને પનીરમાંથી બનાવેલા ખાસ તંદુરી રાજા કબાબ." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      }
    ]
  },
  {
    id: "chinese-starter",
    name: { en: "Chinese Starter", gu: "ચાઈનીઝ સ્ટાર્ટર" },
    items: [
      {
        name: { en: "Mushroom Salt & Pepper", gu: "મશરૂમ સોલ્ટ & પેપર" },
        gujaratiName: "મશરૂમ સોલ્ટ & પેપર",
        price: 210,
        desc: { en: "Crisp tossed mushrooms with cracked black pepper and spring onions.", gu: "ક્રિસ્પી મશરૂમ સાથે મરી અને લીલી ડુંગળીનો તડકો." },
        image: "/images/menu/veg-manchurian.jpg",
        sample: false
      },
      {
        name: { en: "Mushroom Manchurian Dry", gu: "મશરૂમ મન્ચુરીયન ડ્રાય" },
        gujaratiName: "મશરૂમ મન્ચુરીયન ડ્રાય",
        price: 200,
        desc: { en: "Crispy mushrooms glazed in classic soy-garlic Manchurian sauce.", gu: "સોયા-ગાર્લિક મન્ચુરીયન સોસમાં ટોસ કરેલા મશરૂમ." },
        image: "/images/menu/veg-manchurian.jpg",
        sample: false
      },
      {
        name: { en: "Paneer Salt & Pepper", gu: "પનીર સોલ્ટ & પેપર" },
        gujaratiName: "પનીર સોલ્ટ & પેપર",
        price: 220,
        desc: { en: "Wok-tossed crispy paneer with crushed pepper and aromatics.", gu: "ક્રિસ્પી પનીર અને તાજા મરીનો ચટપટો સ્ટાર્ટર." },
        image: "/images/menu/chilli-paneer.jpg",
        sample: false
      },
      {
        name: { en: "Paneer 65", gu: "પનીર ૬૫" },
        gujaratiName: "પનીર ૬૫",
        price: 220,
        desc: { en: "Crispy spiced paneer tossed with curry leaves and red chillies.", gu: "મીઠા લીમડા અને લાલ મરચાના તડકા સાથે સ્પાઈસી પનીર ૬૫." },
        image: "/images/menu/chilli-paneer.jpg",
        sample: false
      },
      {
        name: { en: "Paneer Chilly Dry", gu: "પનીર ચીલ્લી ડ્રાય" },
        gujaratiName: "પનીર ચીલ્લી ડ્રાય",
        price: 210,
        desc: { en: "Crispy paneer tossed with bell peppers, onions and spicy chilli-soy glaze.", gu: "કેપ્સિકમ, ડુંગળી અને તીખા ચીલ્લી સોસમાં પનીર ચીલ્લી ડ્રાય." },
        image: "/images/menu/chilli-paneer.jpg",
        featured: true,
        sample: false
      },
      {
        name: { en: "Paneer Chilly Gravy", gu: "પનીર ચીલ્લી ગ્રેવી" },
        gujaratiName: "પનીર ચીલ્લી ગ્રેવી",
        price: 200,
        desc: { en: "Soft paneer cubes in thick, zesty garlic-chilli gravy.", gu: "તીખી અને સ્વાદિષ્ટ ગાર્લિક-ચીલ્લી ગ્રેવીમાં પનીર." },
        image: "/images/menu/chilli-paneer.jpg",
        sample: false
      },
      {
        name: { en: "Paneer Manchurian Dry", gu: "પનીર મન્ચુરીયન ડ્રાય" },
        gujaratiName: "પનીર મન્ચુરીયન ડ્રાય",
        price: 200,
        desc: { en: "Paneer cubes tossed in aromatic Indo-Chinese Manchurian glaze.", gu: "ઈન્ડો-ચાઈનીઝ મન્ચુરીયન સોસમાં ટોસ કરેલું પનીર." },
        image: "/images/menu/chilli-paneer.jpg",
        sample: false
      },
      {
        name: { en: "Paneer Schezwan", gu: "પનીર સેઝવાન" },
        gujaratiName: "પનીર સેઝવાન",
        price: 205,
        desc: { en: "Fiery red Schezwan-style tossed cottage cheese.", gu: "તીખા અને લસણિયા સેઝવાન સોસમાં પનીર." },
        image: "/images/menu/chilli-paneer.jpg",
        sample: false
      },
      {
        name: { en: "Veg. Manchurian Dry", gu: "વેજ. મન્ચુરીયન ડ્રાય" },
        gujaratiName: "વેજ. મન્ચુરીયન ડ્રાય",
        price: 145,
        desc: { en: "Crispy vegetable balls wok-tossed in ginger-garlic soy sauce.", gu: "ક્રિસ્પી વેજ બોલ્સ અને ગાર્લિક-સોયા સોસનું પરફેક્ટ સ્ટાર્ટર." },
        image: "/images/menu/veg-manchurian.jpg",
        featured: true,
        sample: false
      },
      {
        name: { en: "Veg. Manchurian Gravy", gu: "વેજ. મન્ચુરીયન ગ્રેવી" },
        gujaratiName: "વેજ. મન્ચુરીયન ગ્રેવી",
        price: 140,
        desc: { en: "Vegetable dumplings simmered in rich savoury Manchurian gravy.", gu: "ગરમાગરમ અને સ્વાદિષ્ટ મન્ચુરીયન ગ્રેવી સાથે વેજ બોલ્સ." },
        image: "/images/menu/veg-manchurian.jpg",
        sample: false
      },
      {
        name: { en: "Veg. Crispy", gu: "વેજ. ક્રિસ્પી" },
        gujaratiName: "વેજ. ક્રિસ્પી",
        price: 180,
        desc: { en: "Batter-fried assorted vegetables tossed in tangy sweet-spicy sauce.", gu: "ચટપટા અને ક્રિસ્પી શાકભાજીનું લોકપ્રિય ચાઈનીઝ સ્ટાર્ટર." },
        image: "/images/menu/veg-manchurian.jpg",
        sample: false
      },
      {
        name: { en: "Veg. 65", gu: "વેજ. ૬૫" },
        gujaratiName: "વેજ. ૬૫",
        price: 170,
        desc: { en: "Crisp vegetable bites tossed in spicy South-meets-Chinese seasoning.", gu: "તીખા મસાલા અને મીઠા લીમડાના તડકા સાથે વેજ. ૬૫." },
        image: "/images/menu/veg-manchurian.jpg",
        sample: false
      }
    ]
  },
  {
    id: "chinese-rice-noodles",
    name: { en: "Chinese Rice & Noodles", gu: "ચાઈનીઝ રાઈસ : નુડલ્સ" },
    items: [
      {
        name: { en: "Veg. Hakka Noodles", gu: "વેજ. હક્કા નુડલ્સ" },
        gujaratiName: "વેજ. હક્કા નુડલ્સ",
        price: 170,
        desc: { en: "Wok-tossed noodles with julienned cabbage, carrots, capsicum and soy.", gu: "તાજા શાકભાજી સાથે કડાઈમાં બનાવેલા સ્વાદિષ્ટ હક્કા નૂડલ્સ." },
        image: "/images/menu/hakka-noodles.jpg",
        featured: true,
        sample: false
      },
      {
        name: { en: "Singapori Noodles", gu: "સીંગાપુરી નુડલ્સ" },
        gujaratiName: "સીંગાપુરી નુડલ્સ",
        price: 165,
        desc: { en: "Spiced golden curry-style noodles tossed with crunchy veggies.", gu: "હળવા સ્પાઈસી મસાલા અને શાકભાજી સાથે સીંગાપુરી નૂડલ્સ." },
        image: "/images/menu/hakka-noodles.jpg",
        sample: false
      },
      {
        name: { en: "Chinese Bhel", gu: "ચાઈનીઝ ભેળ" },
        gujaratiName: "ચાઈનીઝ ભેળ",
        price: 180,
        desc: { en: "Crunchy fried noodles tossed with shredded veggies and Schezwan chutney.", gu: "ક્રિસ્પી નૂડલ્સ, કોબી અને સેઝવાન ચટણી સાથે ચટપટી ચાઈનીઝ ભેળ." },
        image: "/images/menu/hakka-noodles.jpg",
        sample: false
      },
      {
        name: { en: "Chinese Fried Rice", gu: "ચાઈનીઝ ફ્રાઈડ રાઈસ" },
        gujaratiName: "ચાઈનીઝ ફ્રાઈડ રાઈસ",
        price: 165,
        desc: { en: "Aromatic wok-tossed rice with finely chopped vegetables and soy.", gu: "શાકભાજી અને ચાઈનીઝ સોસ સાથે સુગંધિત ફ્રાઈડ રાઈસ." },
        image: "/images/menu/veg-biryani.jpg",
        sample: false
      },
      {
        name: { en: "Schezwan Fried Rice", gu: "સેઝવાન ફ્રાઈડ રાઈસ" },
        gujaratiName: "સેઝવાન ફ્રાઈડ રાઈસ",
        price: 180,
        desc: { en: "Fiery wok-tossed rice infused with house Schezwan chilli paste.", gu: "તીખા સેઝવાન સોસ અને શાકભાજી સાથે સેઝવાન ફ્રાઈડ રાઈસ." },
        image: "/images/menu/veg-biryani.jpg",
        sample: false
      },
      {
        name: { en: "Mushroom Fried Rice", gu: "મશરૂમ ફ્રાઈડ રાઈસ" },
        gujaratiName: "મશરૂમ ફ્રાઈડ રાઈસ",
        price: 190,
        desc: { en: "Savoury fried rice loaded with tender sliced mushrooms.", gu: "તાજા મશરૂમ અને શાકભાજી સાથે મશરૂમ ફ્રાઈડ રાઈસ." },
        image: "/images/menu/veg-biryani.jpg",
        sample: false
      },
      {
        name: { en: "Singapori Fried Rice", gu: "સીંગાપુરી ફ્રાઈડ રાઈસ" },
        gujaratiName: "સીંગાપુરી ફ્રાઈડ રાઈસ",
        price: 170,
        desc: { en: "Flavourful Singapori-spiced fried rice with veggies.", gu: "ખાસ સીંગાપુરી મસાલા સાથે ફ્લેવરફુલ ફ્રાઈડ રાઈસ." },
        image: "/images/menu/veg-biryani.jpg",
        sample: false
      },
      {
        name: { en: "Veg. Fried Rice", gu: "વેજ. ફ્રાઈડ રાઈસ" },
        gujaratiName: "વેજ. ફ્રાઈડ રાઈસ",
        price: 160,
        desc: { en: "Classic vegetable fried rice tossed on high flame.", gu: "તાજા શાકભાજી સાથે ક્લાસિક વેજ. ફ્રાઈડ રાઈસ." },
        image: "/images/menu/veg-biryani.jpg",
        sample: false
      },
      {
        name: { en: "Veg. Manchurian Fried Rice", gu: "વેજ. મન્ચુરીયન ફ્રાઈડ રાઈસ" },
        gujaratiName: "વેજ. મન્ચુરીયન ફ્રાઈડ રાઈસ",
        price: 185,
        desc: { en: "Vegetable fried rice combined with crispy Manchurian balls.", gu: "વેજ ફ્રાઈડ રાઈસ અને મન્ચુરીયન બોલ્સનું કોમ્બો." },
        image: "/images/menu/veg-manchurian.jpg",
        sample: false
      },
      {
        name: { en: "Veg. Tripple Fry Rice", gu: "વેજ. ત્રિપલ રાઈસ" },
        gujaratiName: "વેજ. ત્રિપલ રાઈસ",
        price: 210,
        desc: { en: "Three-in-one Schezwan fried rice, noodles and rich gravy topped with crispy noodles.", gu: "સેઝવાન રાઈસ, નૂડલ્સ અને ગ્રેવીનું ત્રિપલ કોમ્બિનેશન." },
        image: "/images/menu/hakka-noodles.jpg",
        featured: true,
        sample: false
      }
    ]
  },
  {
    id: "kofta",
    name: { en: "Kofta", gu: "કોફતા" },
    items: [
      {
        name: { en: "Kaju Kofta", gu: "કાજુ કોફતા" },
        gujaratiName: "કાજુ કોફતા",
        price: 200,
        gravy: "B",
        desc: { en: "Cashew-enriched dumplings simmered in creamy brown gravy.", gu: "રિચ બ્રાઉન ગ્રેવીમાં કાજુ અને માવાના કોફતા." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Cheese Kofta", gu: "ચીઝ કોફતા" },
        gujaratiName: "ચીઝ કોફતા",
        price: 195,
        gravy: "R",
        desc: { en: "Melt-in-mouth cheese koftas served in rich red tomato gravy.", gu: "લાલ મસાલેદાર ગ્રેવીમાં ચીઝથી ભરપૂર કોફતા." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Malai Kofta (Sweet)", gu: "મલાઇ કોફતા (સ્વીટ)" },
        gujaratiName: "મલાઇ કોફતા (સ્વીટ)",
        price: 180,
        gravy: "B",
        desc: { en: "Soft paneer-khoya dumplings in mildly sweet velvety gravy.", gu: "હળવી મીઠાશવાળી ક્રીમી બ્રાઉન ગ્રેવીમાં મલાઈ કોફતા." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Paneer Kofta", gu: "પનીર કોફતા" },
        gujaratiName: "પનીર કોફતા",
        price: 185,
        gravy: "B",
        desc: { en: "Golden paneer dumplings finished in spiced onion-cashew gravy.", gu: "સ્વાદિષ્ટ બ્રાઉન ગ્રેવીમાં પનીર કોફતા." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Nargisi Kofta", gu: "નર્ગીસ કોફતા" },
        gujaratiName: "નર્ગીસ કોફતા",
        price: 170,
        gravy: "G",
        desc: { en: "Stuffed vegetable koftas served in vibrant green spinach-herb gravy.", gu: "તાજી પાલક-કોથમીરની ગ્રીન ગ્રેવીમાં નર્ગીસ કોફતા." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Veg. Kofta", gu: "વેજ. કોફતા" },
        gujaratiName: "વેજ. કોફતા",
        price: 170,
        gravy: "B",
        desc: { en: "Mixed vegetable kofta balls simmered in classic Punjabi brown gravy.", gu: "પંજાબી બ્રાઉન ગ્રેવીમાં વેજ. કોફતા." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      }
    ]
  },
  {
    id: "paneer-main-course",
    name: { en: "Paneer Main Course", gu: "પનીર મેઇન કોર્સ" },
    items: [
      {
        name: { en: "Sp. Today Paneer", gu: "સ્પે. ટુડે પનીર" },
        gujaratiName: "સ્પે. ટુડે પનીર",
        price: 270,
        gravy: "R",
        desc: { en: "Chef's daily signature paneer preparation in rich red gravy.", gu: "શેફની ખાસ રેસીપી મુજબ રિચ રેડ ગ્રેવીમાં સ્પેશિયલ પનીર." },
        image: "/images/menu/paneer-butter-masala.jpg",
        featured: true,
        sample: false
      },
      {
        name: { en: "Sp. Paneer Lavabdar", gu: "સ્પે. પનીર લવાબદાર" },
        gujaratiName: "સ્પે. પનીર લવાબદાર",
        price: 250,
        gravy: "B",
        desc: { en: "Rich, creamy cashew-onion gravy studded with soft paneer.", gu: "ક્રીમી અને મસાલેદાર બ્રાઉન ગ્રેવીમાં સ્પે. પનીર લવાબદાર." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Sp. Paneer Sarvottam", gu: "સ્પે. પનીર સર્વોત્તમ" },
        gujaratiName: "સ્પે. પનીર સર્વોત્તમ",
        price: 250,
        desc: { en: "House signature royal paneer delicacy named after The Sarvottam Restaurant.", gu: "સર્વોત્તમ રેસ્ટોરન્ટની ખાસ ઓળખ સમાન શાહી પનીર સ્પેશિયલ." },
        image: "/images/gallery-punjabi-gravies.jpg",
        featured: true,
        sample: false
      },
      {
        name: { en: "Sp. Paneer Takatak", gu: "સ્પે. પનીર ટકાટક" },
        gujaratiName: "સ્પે. પનીર ટકાટક",
        price: 240,
        gravy: "R",
        desc: { en: "Tawa-seared paneer tossed with aromatic tomatoes and spices.", gu: "તવા પર મસાલા સાથે બનાવેલું ચટપટું સ્પે. પનીર ટકાટક." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Sp. Paneer Pasanda", gu: "સ્પે. પનીર પસંદા" },
        gujaratiName: "સ્પે. પનીર પસંદા",
        price: 220,
        gravy: "B",
        desc: { en: "Stuffed paneer sandwiches in velvety royal cashew gravy.", gu: "કાજુની મખમલી ગ્રેવીમાં સ્ટફ્ડ પનીર પસંદા." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Paneer Lasniya", gu: "પનીર લસણીયા" },
        gujaratiName: "પનીર લસણીયા",
        price: 200,
        gravy: "B",
        desc: { en: "Garlic-forward Punjabi brown gravy with succulent paneer.", gu: "લસણના તીખા તડકા સાથે પનીર લસણીયા." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Paneer Chatpata", gu: "પનીર ચટપટા" },
        gujaratiName: "પનીર ચટપટા",
        price: 190,
        gravy: "R",
        desc: { en: "Tangy and spicy red masala paneer curry.", gu: "ચટપટી અને તીખી લાલ ગ્રેવીમાં પનીર." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Paneer Balti", gu: "પનીર બાલ્ટી" },
        gujaratiName: "પનીર બાલ્ટી",
        price: 185,
        gravy: "B",
        desc: { en: "Traditional stir-cooked balti masala paneer in brown gravy.", gu: "ખાસ બાલ્ટી મસાલા અને બ્રાઉન ગ્રેવીમાં પનીર." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Paneer Tawa", gu: "પનીર તવા" },
        gujaratiName: "પનીર તવા",
        price: 195,
        gravy: "R",
        desc: { en: "Griddled cottage cheese with peppers and spiced red gravy.", gu: "તવા પર શેકેલું મસાલેદાર પનીર." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Paneer Handi", gu: "પનીર હાન્ડી" },
        gujaratiName: "પનીર હાન્ડી",
        price: 185,
        gravy: "G",
        desc: { en: "Slow-simmered paneer in aromatic green herb handi gravy.", gu: "હાંડીમાં ધીમા તાપે પકાવેલું ગ્રીન ગ્રેવી પનીર." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Paneer Kadai", gu: "પનીર કડાઈ" },
        gujaratiName: "પનીર કડાઈ",
        price: 195,
        gravy: "B",
        desc: { en: "Cottage cheese cooked with roasted coriander seeds and capsicum.", gu: "કેપ્સિકમ અને કડાઈ મસાલા સાથે પનીર કડાઈ." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Paneer Rajwadi", gu: "પનીર રજવાડી" },
        gujaratiName: "પનીર રજવાડી",
        price: 195,
        gravy: "B",
        desc: { en: "Royal Gujarati-Punjabi style rich brown gravy paneer.", gu: "શાહી રજવાડી મસાલા સાથે બ્રાઉન ગ્રેવીમાં પનીર." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Paneer Patiyala", gu: "પનીર પટીયાલા" },
        gujaratiName: "પનીર પટીયાલા",
        price: 200,
        gravy: "B",
        desc: { en: "Rich Patiala-style paneer rolled with savoury filling in brown gravy.", gu: "પટિયાલા સ્ટાઈલ સ્પેશિયલ સ્ટફ્ડ પનીર સબ્જી." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Paneer Shahi", gu: "પનીર શાહી" },
        gujaratiName: "પનીર શાહી",
        price: 180,
        gravy: "G",
        desc: { en: "Mildly spiced royal green gravy with soft paneer cubes.", gu: "શાહી મસાલા અને ગ્રીન ગ્રેવીમાં પनीर." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Paneer Toofani", gu: "પનીર તુફાની" },
        gujaratiName: "પનીર તુફાની",
        price: 185,
        gravy: "R",
        desc: { en: "Bold, spicy red-gravy paneer curry for spice lovers.", gu: "તીખા અને જોરદાર સ્વાદવાળું પનીર તુફાની." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Paneer Angara", gu: "પનીર અંગારા" },
        gujaratiName: "પનીર અંગારા",
        price: 220,
        gravy: "R",
        desc: { en: "Charcoal-smoked spicy red masala paneer curry.", gu: "કોલસાની સ્મોકી સુગંધ સાથે સ્પાઈસી પનીર અંગારા." },
        image: "/images/menu/paneer-butter-masala.jpg",
        featured: true,
        sample: false
      },
      {
        name: { en: "Paneer Tikka Masala", gu: "પનીર ટીકા મસાલા" },
        gujaratiName: "પનીર ટીકા મસાલા",
        price: 170,
        gravy: "R",
        desc: { en: "Tandoor-charred paneer tikka simmered in spiced red tomato gravy.", gu: "તંદુરી પનીર ટિક્કા સાથે મસાલેદાર લાલ ગ્રેવી." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Paneer Butter Masala", gu: "પનીર બટર મસાલા" },
        gujaratiName: "પનીર બટર મસાલા",
        price: 185,
        gravy: "R",
        desc: { en: "All-time favourite creamy butter-tomato gravy with soft paneer.", gu: "બટર અને ટામેટાની મખમલી ગ્રેવીમાં પનીર બટર મસાલા." },
        image: "/images/menu/paneer-butter-masala.jpg",
        featured: true,
        sample: false
      },
      {
        name: { en: "Paneer Hara Masala", gu: "પનીર હરા મસાલા" },
        gujaratiName: "પનીર હરા મસાલા",
        price: 160,
        gravy: "G",
        desc: { en: "Fresh green herb and spinach gravy cooked with cottage cheese.", gu: "તાજા લીલા મસાલા અને પાલકની ગ્રીન ગ્રેવીમાં પનીર." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Paneer Bhurji", gu: "પનીર ભુરજી" },
        gujaratiName: "પનીર ભુરજી",
        price: 210,
        gravy: "B",
        desc: { en: "Scrambled fresh paneer sautéed with onions, tomatoes and spices.", gu: "ડુંગળી, ટામેટા અને મસાલામાં બનાવેલી સ્વાદિષ્ટ પનીર ભુરજી." },
        image: "/images/menu/paneer-butter-masala.jpg",
        featured: true,
        sample: false
      },
      {
        name: { en: "Paneer Palak", gu: "પનીર પાલક" },
        gujaratiName: "પનીર પાલક",
        price: 165,
        gravy: "G",
        desc: { en: "Classic nutritious spinach puree cooked with garlic and paneer.", gu: "તાજી પાલકની ગ્રીન ગ્રેવીમાં પનીર પાલક." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Paneer Mutter Masala", gu: "પનીર મટર મસાલા" },
        gujaratiName: "પનીર મટર મસાલા",
        price: 165,
        gravy: "B",
        desc: { en: "Green peas and paneer simmered in homestyle spiced brown gravy.", gu: "તાજા વટાણા અને પનીરની મસાલેદાર સબ્જી." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Paneer Korma", gu: "પનીર કોરમા" },
        gujaratiName: "પનીર કોરમા",
        price: 175,
        gravy: "B",
        desc: { en: "Mild, aromatic nutty brown gravy with paneer cubes.", gu: "કાજુ-બદામના હળવા મસાલાવાળી ગ્રેવીમાં પનીર કોરમા." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Cheese Butter Masala", gu: "ચીઝ બટર મસાલા" },
        gujaratiName: "ચીઝ બટર મસાલા",
        price: 230,
        gravy: "R",
        desc: { en: "Rich buttery red tomato gravy loaded with melted cheese.", gu: "બટર અને ચીઝથી ભરપૂર મખમલી લાલ ગ્રેવી." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Cheese Paneer Masala", gu: "ચીઝ પનીર મસાલા" },
        gujaratiName: "ચીઝ પનીર મસાલા",
        price: 230,
        gravy: "B",
        desc: { en: "Double delight of cheese and paneer in spiced brown gravy.", gu: "ચીઝ અને પનીર બંનેના સ્વાદ સાથે રિચ બ્રાઉન ગ્રેવી." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Chana Paneer", gu: "ચના પનીર" },
        gujaratiName: "ચના પનીર",
        price: 160,
        gravy: "R",
        desc: { en: "Hearty chickpeas and paneer cooked in tangy red masala.", gu: "છોલે ચણા અને પનીરની ચટપટી લાલ ગ્રેવી સબ્જી." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      }
    ]
  },
  {
    id: "veg-khajana",
    name: { en: "Veg Khajana", gu: "વેજ ખજાના" },
    items: [
      {
        name: { en: "Sp. Veg. Today", gu: "સ્પે. વેજ. ટુડે" },
        gujaratiName: "સ્પે. વેજ. ટુડે",
        price: 250,
        desc: { en: "Chef's special mixed vegetable platter of the day.", gu: "શેફની આજની ખાસ મિક્સ વેજ. સ્પેશિયલ સબ્જી." },
        image: "/images/gallery-punjabi-gravies.jpg",
        featured: true,
        sample: false
      },
      {
        name: { en: "Sp. Veg. Sarvottam", gu: "સ્પે. વેજ. સર્વોત્તમ" },
        gujaratiName: "સ્પે. વેજ. સર્વોત્તમ",
        price: 220,
        desc: { en: "The Sarvottam Restaurant's signature multi-vegetable curry.", gu: "સર્વોત્તમ રેસ્ટોરન્ટની ખાસ ઓળખ સમાન સ્પે. વેજ. સબ્જી." },
        image: "/images/gallery-punjabi-gravies.jpg",
        featured: true,
        sample: false
      },
      {
        name: { en: "Sp. Veg. Chatpata", gu: "સ્પે. વેજ. ચટપટા" },
        gujaratiName: "સ્પે. વેજ. ચટપટા",
        price: 175,
        gravy: "R",
        desc: { en: "Zesty mixed vegetables in tangy red masala.", gu: "તીખી અને ચટપટી લાલ ગ્રેવીમાં મિક્સ વેજ." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Sp. Veg. Lasaniya", gu: "સ્પે. વેજ. લસણીયા" },
        gujaratiName: "સ્પે. વેજ. લસણીયા",
        price: 175,
        gravy: "B",
        desc: { en: "Garlic-infused vegetable medley in spiced brown gravy.", gu: "લસણના સ્વાદિષ્ટ તડકા સાથે સ્પે. વેજ. લસણીયા." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Veg. Handi", gu: "વેજ. હાન્ડી" },
        gujaratiName: "વેજ. હાન્ડી",
        price: 165,
        gravy: "G",
        desc: { en: "Assorted garden vegetables slow-cooked in green handi gravy.", gu: "ગ્રીન હાંડી ગ્રેવીમાં ધીમા તાપે પકાવેલા શાકભાજી." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Veg. Kadai", gu: "વેજ. કડાઈ" },
        gujaratiName: "વેજ. કડાઈ",
        price: 165,
        gravy: "B",
        desc: { en: "Fresh vegetables tossed with crushed coriander and kadai spices.", gu: "કડાઈ મસાલા અને કેપ્સિકમ સાથે મિક્સ વેજ." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Veg. Kolhapuri", gu: "વેજ. કોલ્હાપુરી" },
        gujaratiName: "વેજ. કોલ્હાપુરી",
        price: 170,
        gravy: "R",
        desc: { en: "Spicy Kolhapuri-style mixed vegetables in bold red gravy.", gu: "તીખા કોલ્હાપુરી મસાલા સાથે લાલ ગ્રેવીમાં વેજ." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Veg. Hyderabadi", gu: "વેજ. હૈદરાબાદી" },
        gujaratiName: "વેજ. હૈદરાબાદી",
        price: 160,
        gravy: "G",
        desc: { en: "Fragrant spinach-mint green gravy with crisp seasonal veggies.", gu: "પાલક-ફુદીનાની ગ્રીન ગ્રેવીમાં વેજ. હૈદરાબાદી." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Veg. Toofani", gu: "વેજ. તુફાની" },
        gujaratiName: "વેજ. તુફાની",
        price: 170,
        gravy: "R",
        desc: { en: "Fiery red curry packed with vibrant spiced vegetables.", gu: "તીખા સ્વાદના શોખીનો માટે સ્પાઈસી વેજ. તુફાની." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Veg. Jaipuri", gu: "વેજ. જયપુરી" },
        gujaratiName: "વેજ. જયપુરી",
        price: 155,
        gravy: "B",
        desc: { en: "Rajasthani-inspired vegetable curry with roasted papad crumble.", gu: "પાપડ અને રાજસ્થાની મસાલાના સ્વાદ સાથે વેજ. જયપુરી." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Veg. Makhanwala", gu: "વેજ. મખનવાલા" },
        gujaratiName: "વેજ. મખનવાલા",
        price: 160,
        gravy: "R",
        desc: { en: "Mixed vegetables simmered in rich buttery tomato makhani gravy.", gu: "મખમલી બટર-ટામેટા ગ્રેવીમાં વેજ. મખનવાલા." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Veg. Tava Masala", gu: "વેજ. તવા મસાલા" },
        gujaratiName: "વેજ. તવા મસાલા",
        price: 170,
        gravy: "R",
        desc: { en: "Tawa-roasted veggies cooked in thick spiced red masala.", gu: "તવા પર બનાવેલી ચટપટી વેજ. તવા મસાલા." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Veg. Hangama", gu: "વેજ. હંગામા" },
        gujaratiName: "વેજ. હંગામા",
        price: 170,
        gravy: "B",
        desc: { en: "Chef's rich multi-spice brown curry with assorted vegetables.", gu: "ખાસ બ્રાઉન ગ્રેવીમાં મસાલેદાર વેજ. હંગામા." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Veg. Hara Masala", gu: "વેજ. હરા મસાલા" },
        gujaratiName: "વેજ. હરા મસાલા",
        price: 155,
        gravy: "G",
        desc: { en: "Fresh green coriander and spinach gravy with mixed vegetables.", gu: "લીલા ધાણા અને પાલકની ગ્રીન ગ્રેવીમાં વેજ." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Veg. Kheema Masala", gu: "વેજ. ખીમા મસાલા" },
        gujaratiName: "વેજ. ખીમા મસાલા",
        price: 175,
        gravy: "B",
        desc: { en: "Finely minced soy & veggies slow-cooked in bold Punjabi masala.", gu: "ઝીણા સમારેલા શાકભાજી અને પંજાબી મસાલામાં વેજ. ખીમા." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Mix Vegetable", gu: "મિક્સ વેજીટેબલ" },
        gujaratiName: "મિક્સ વેજીટેબલ",
        price: 155,
        gravy: "B",
        desc: { en: "Seasonal vegetables cooked in homestyle brown onion-tomato gravy.", gu: "તાજા શાકભાજીની ક્લાસિક મિક્સ વેજ. સબ્જી." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Mushroom Butter Masala", gu: "મશરૂમ બટર મસાલા" },
        gujaratiName: "મશરૂમ બટર મસાલા",
        price: 200,
        gravy: "R",
        desc: { en: "Tender mushrooms in rich buttery tomato gravy.", gu: "બટર અને ટામેટાની લાલ ગ્રેવીમાં મશરૂમ બટર મસાલા." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Mushroom Mutter Masala", gu: "મશરૂમ મટર મસાલા" },
        gujaratiName: "મશરૂમ મટર મસાલા",
        price: 195,
        gravy: "B",
        desc: { en: "Mushrooms and sweet green peas in spiced brown gravy.", gu: "મશરૂમ અને વટાણાની સ્વાદિષ્ટ બ્રાઉન ગ્રેવી સબ્જી." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Methi Malai Mutter Masala", gu: "મેથી મલાઈ મટર મસાલા" },
        gujaratiName: "મેથી મલાઈ મટર મસાલા",
        price: 160,
        gravy: "B",
        desc: { en: "Fenugreek leaves and green peas in rich creamy masala.", gu: "મેથી, મલાઈ અને વટાણાની સુગંધિત સબ્જી." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Punjabi Dum Aloo", gu: "પંજાબી દમ આલુ" },
        gujaratiName: "પંજાબી દમ આલુ",
        price: 155,
        gravy: "R",
        desc: { en: "Baby potatoes slow-simmered in aromatic Punjabi red gravy.", gu: "પંજાબી લાલ ગ્રેવીમાં દમ પર પકાવેલા બટાટા." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Chana Masala", gu: "ચના મસાલા" },
        gujaratiName: "ચના મસાલા",
        price: 140,
        gravy: "R",
        desc: { en: "Tangy North Indian chickpea curry finished with dry mango and ginger.", gu: "ચટપટા પંજાબી મસાલામાં બનાવેલો ચના મસાલા." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Jeera Aloo", gu: "જીરા આલુ" },
        gujaratiName: "જીરા આલુ",
        price: 140,
        gravy: "B",
        desc: { en: "Dry sautéed potatoes tempered with roasted cumin and turmeric.", gu: "જીરા અને હળદરના વઘાર સાથે સૂકી બટાટાની ભાજી." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Aloo Gobi", gu: "આલુ ગોબી" },
        gujaratiName: "આલુ ગોબી",
        price: 140,
        gravy: "B",
        desc: { en: "Cauliflower florets and potatoes sautéed with aromatic spices.", gu: "ફ્લાવર અને બટાટાની સ્વાદિષ્ટ સબ્જી." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Aloo Mutter", gu: "આલુ મટર" },
        gujaratiName: "આલુ મટર",
        price: 140,
        gravy: "B",
        desc: { en: "Potatoes and green peas in classic spiced homestyle gravy.", gu: "બટાટા અને વટાણાની ઘરગથ્થુ સ્વાદની સબ્જી." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Aloo Palak", gu: "આલુ પાલક" },
        gujaratiName: "આલુ પાલક",
        price: 140,
        gravy: "G",
        desc: { en: "Potatoes cooked in nutritious garlicky green spinach gravy.", gu: "તાજી પાલકની ગ્રીન ગ્રેવીમાં આલુ પાલક." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Plain Palak", gu: "પ્લેન પાલક" },
        gujaratiName: "પ્લેન પાલક",
        price: 130,
        gravy: "G",
        desc: { en: "Smooth tempered spinach puree with roasted garlic.", gu: "લસણના વઘાર સાથે સાદી અને પૌષ્ટિક પાલક." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Bhindi Masala", gujaratiName: "ભીંડી મસાલા", gu: "ભીંડી મસાલા" },
        price: 150,
        gravy: "R",
        desc: { en: "Fresh okra sautéed with onions, tomatoes and tangy masala.", gu: "ડુંગળી-ટામેટા અને મસાલા સાથે ભીંડી મસાલા." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Bhindi Fry", gu: "ભીંડી ફ્રાય" },
        gujaratiName: "ભીંડી ફ્રાય",
        price: 170,
        desc: { en: "Crisp pan-fried okra dusted with house spices.", gu: "ક્રિસ્પી તળેલી મસાલેદાર ભીંડી ફ્રાય." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Sev Tomato / Masala", gu: "સેવ ટામેટા / મસાલા" },
        gujaratiName: "સેવ ટામેટા / મસાલા",
        price: 120,
        gravy: "R",
        desc: { en: "Beloved Kathiyawadi-Surat style tangy tomato curry topped with crunchy sev.", gu: "સુરતી-કાઠિયાવાડી સ્વાદની ચટપટી સેવ ટામેટાની સબ્જી." },
        image: "/images/menu/sev-bhaji.jpg",
        featured: true,
        sample: false
      },
      {
        name: { en: "Sev Bhaji", gu: "સેવ ભાજી" },
        gujaratiName: "સેવ ભાજી",
        price: 120,
        gravy: "B",
        desc: { en: "Spiced brown masala curry topped with thick ratlami sev.", gu: "મસાલેદાર બ્રાઉન ગ્રેવીમાં કુરકુરી સેવ ભાજી." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      },
      {
        name: { en: "Dahi Fry", gu: "દહીં ફ્રાય" },
        gujaratiName: "દહીં ફ્રાય",
        price: 110,
        desc: { en: "Kathiyawadi tempered yoghurt with cumin, curry leaves and mild spices.", gu: "જીરા, મીઠા લીમડા અને મસાલાના વઘાર સાથે દહીં ફ્રાય." },
        image: "/images/menu/dal-tadka.jpg",
        sample: false
      }
    ]
  },
  {
    id: "kaju-khajana",
    name: { en: "Kaju Khajana", gu: "કાજુ ખજાના" },
    items: [
      {
        name: { en: "Sp. Kaju Cheese Masala", gu: "સ્પે. કાજુ ચીઝ મસાલા" },
        gujaratiName: "સ્પે. કાજુ ચીઝ મસાલા",
        price: 280,
        gravy: "B",
        desc: { en: "Royal roasted cashews and rich melted cheese in velvety brown gravy.", gu: "શેકેલા કાજુ અને ચીઝથી ભરપૂર શાહી બ્રાઉન ગ્રેવી સબ્જી." },
        image: "/images/menu/paneer-butter-masala.jpg",
        featured: true,
        sample: false
      },
      {
        name: { en: "Sp. Kaju Angara", gu: "સ્પે. કાજુ અંગારા" },
        gujaratiName: "સ્પે. કાજુ અંગારા",
        price: 230,
        gravy: "R",
        desc: { en: "Smoky char-infused spicy red gravy with crunchy cashews.", gu: "સ્મોકી ફ્લેવર અને તીખી લાલ ગ્રેવીમાં સ્પે. કાજુ અંગારા." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Khoya Kaju (Sweet)", gu: "ખોયા કાજુ (સ્વીટ)" },
        gujaratiName: "ખોયા કાજુ (સ્વીટ)",
        price: 190,
        gravy: "B",
        desc: { en: "Rich, mildly sweet creamy mawa gravy studded with golden cashews.", gu: "માવા અને કાજુની મીઠી મખમલી ગ્રેવીમાં ખોયા કાજુ." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Kaju Curry", gu: "કાજુ કરી" },
        gujaratiName: "કાજુ કરી",
        price: 195,
        gravy: "B",
        desc: { en: "Customer-favourite roasted whole cashews in spiced brown gravy.", gu: "શેકેલા આખા કાજુ સાથે સ્વાદિષ્ટ પંજાબી કાજુ કરી." },
        image: "/images/menu/paneer-butter-masala.jpg",
        featured: true,
        sample: false
      },
      {
        name: { en: "Kaju Masala (Spicy)", gu: "કાજુ મસાલા (તીખું)" },
        gujaratiName: "કાજુ મસાલા (તીખું)",
        price: 210,
        gravy: "R",
        desc: { en: "Whole cashews simmered in bold, spiced red masala gravy.", gu: "તીખા લાલ મસાલામાં બનાવેલી કાજુ મસાલા સબ્જી." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Paneer Kaju Masala", gu: "પનીર કાજુ મસાલા" },
        gujaratiName: "પનીર કાજુ મસાલા",
        price: 220,
        gravy: "B",
        desc: { en: "Soft paneer cubes and whole cashews in rich brown gravy.", gu: "પનીર અને કાજુ બંનેની જોડી સાથે રિચ બ્રાઉન ગ્રેવી." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Kaju Kadai", gu: "કાજુ કડાઈ" },
        gujaratiName: "કાજુ કડાઈ",
        price: 205,
        gravy: "B",
        desc: { en: "Cashews tossed with bell peppers and freshly pounded kadai spices.", gu: "કેપ્સિકમ અને કડાઈ મસાલા સાથે કાજુ કડાઈ." },
        image: "/images/menu/paneer-butter-masala.jpg",
        sample: false
      },
      {
        name: { en: "Kaju Garden", gu: "કાજુ ગાર્ડન" },
        gujaratiName: "કાજુ ગાર્ડન",
        price: 220,
        gravy: "G",
        desc: { en: "Whole cashews served in vibrant spinach-coriander green gravy.", gu: "તાજા લીલા મસાલાની ગ્રીન ગ્રેવીમાં કાજુ ગાર્ડન." },
        image: "/images/menu/sev-bhaji.jpg",
        sample: false
      }
    ]
  },
  {
    id: "tandoori-roti",
    name: { en: "Tandoori Roti & Breads", gu: "તંદુરી રોટી અને બ્રેડ" },
    items: [
      {
        name: { en: "Plain Tandoori", gu: "પ્લેન તંદુરી" },
        gujaratiName: "પ્લેન તંદુરી",
        price: 20,
        desc: { en: "Crisp whole-wheat tandoori roti baked in clay oven.", gu: "તંદુરમાં શેકેલી સાદી ઘઉંની રોટી." },
        image: "/images/menu/thali.jpg",
        sample: false
      },
      {
        name: { en: "Butter Tandoori", gu: "બટર તંદુરી" },
        gujaratiName: "બટર તંદુરી",
        price: 23,
        desc: { en: "Warm tandoori roti brushed with melted butter.", gu: "માખણ લગાવેલી ગરમાગરમ તંદુરી રોટી." },
        image: "/images/menu/thali.jpg",
        sample: false
      },
      {
        name: { en: "Plain Tava Chapati", gu: "પ્લેન તવા ચપાટી" },
        gujaratiName: "પ્લેન તવા ચપાટી",
        price: 15,
        desc: { en: "Soft homestyle whole-wheat phulka chapati.", gu: "ઘર જેવી નરમ પ્લેન તવા ચપાટી." },
        image: "/images/menu/thali.jpg",
        sample: false
      },
      {
        name: { en: "Butter Tava Chapati", gu: "બટર તવા ચપાટી" },
        gujaratiName: "બટર તવા ચપાટી",
        price: 17,
        desc: { en: "Soft tawa chapati finished with butter.", gu: "બટર લગાવેલી નરમ તવા ચપાટી." },
        image: "/images/menu/thali.jpg",
        sample: false
      },
      {
        name: { en: "Plain Paratha", gu: "પ્લેન પરોઠા" },
        gujaratiName: "પ્લેન પરોઠા",
        price: 35,
        desc: { en: "Flaky layered whole-wheat paratha.", gu: "પડવાળો પ્લેન પરોઠો." },
        image: "/images/menu/thali.jpg",
        sample: false
      },
      {
        name: { en: "Butter Paratha", gu: "બટર પરોઠા" },
        gujaratiName: "બટર પરોઠા",
        price: 40,
        desc: { en: "Golden layered paratha topped with butter.", gu: "બટર સાથે ક્રિસ્પી બટર પરોઠો." },
        image: "/images/menu/thali.jpg",
        sample: false
      },
      {
        name: { en: "Stuff Paratha", gu: "સ્ટફ પરોઠા" },
        gujaratiName: "સ્ટફ પરોઠા",
        price: 90,
        desc: { en: "Generous paratha stuffed with spiced vegetables and paneer.", gu: "મસાલેદાર શાકભાજીના સ્ટફિંગ સાથે સ્ટફ પરોઠા." },
        image: "/images/menu/thali.jpg",
        sample: false
      },
      {
        name: { en: "Aloo Paratha", gu: "આલુ પરોઠા" },
        gujaratiName: "આલુ પરોઠા",
        price: 80,
        desc: { en: "Hearty Punjabi potato-stuffed paratha.", gu: "મસાલેદાર બટાટાના સ્ટફિંગ સાથે પંજાબી આલુ પરોઠા." },
        image: "/images/menu/thali.jpg",
        sample: false
      },
      {
        name: { en: "Plain Naan", gu: "પ્લેન નાન" },
        gujaratiName: "પ્લેન નાન",
        price: 35,
        desc: { en: "Soft leavened tandoor-baked flatbread.", gu: "તંદુરમાં શેકેલી નરમ પ્લેન નાન." },
        image: "/images/menu/thali.jpg",
        sample: false
      },
      {
        name: { en: "Butter Naan", gu: "બટર નાન" },
        gujaratiName: "બટર નાન",
        price: 40,
        desc: { en: "Pillow-soft naan brushed generously with butter.", gu: "બટર લગાવેલી નરમ અને સ્વાદિષ્ટ બટર નાન." },
        image: "/images/menu/thali.jpg",
        featured: true,
        sample: false
      },
      {
        name: { en: "Stuff Naan", gu: "સ્ટફ નાન" },
        gujaratiName: "સ્ટફ નાન",
        price: 90,
        desc: { en: "Tandoori naan stuffed with seasoned spiced filling.", gu: "મસાલેદાર સ્ટફિંગ સાથે તંદુરી સ્ટફ નાન." },
        image: "/images/menu/thali.jpg",
        sample: false
      },
      {
        name: { en: "Cheese Naan", gu: "ચીઝ નાન" },
        gujaratiName: "ચીઝ નાન",
        price: 95,
        desc: { en: "Warm naan generously filled with melted cheese.", gu: "ગરમાગરમ મેલ્ટેડ ચીઝથી ભરપૂર ચીઝ નાન." },
        image: "/images/menu/thali.jpg",
        sample: false
      },
      {
        name: { en: "Garlic Naan", gu: "ગાર્લિક નાન" },
        gujaratiName: "ગાર્લિક નાન",
        price: 75,
        desc: { en: "Crisp-edged naan topped with roasted garlic, coriander and butter.", gu: "શેકેલા લસણ, કોથમીર અને બટર સાથે ગાર્લિક નાન." },
        image: "/images/menu/thali.jpg",
        sample: false
      },
      {
        name: { en: "Plain Kulcha", gu: "પ્લેન કુલચા" },
        gujaratiName: "પ્લેન કુલચા",
        price: 45,
        desc: { en: "Soft baked tandoori kulcha bread.", gu: "નરમ પ્લેન તંદુરી કુલચા." },
        image: "/images/menu/thali.jpg",
        sample: false
      },
      {
        name: { en: "Butter Kulcha", gu: "બટર કુલચા" },
        gujaratiName: "બટર કુલચા",
        price: 50,
        desc: { en: "Fluffy kulcha glazed with melted butter.", gu: "બટર લગાવેલા નરમ કુલચા." },
        image: "/images/menu/thali.jpg",
        sample: false
      },
      {
        name: { en: "Stuff Kulcha", gu: "સ્ટફ કુલચા" },
        gujaratiName: "સ્ટફ કુલચા",
        price: 90,
        desc: { en: "Stuffed kulcha packed with spiced potato-paneer masala.", gu: "મસાલેદાર સ્ટફિંગ સાથે પંજાબી સ્ટફ કુલચા." },
        image: "/images/menu/thali.jpg",
        sample: false
      },
      {
        name: { en: "Roti Basket (5 Types)", gu: "રોટી બાસ્કેટ (૫ ટાઈપ)" },
        gujaratiName: "રોટી બાસ્કેટ (૫ ટાઈપ)",
        price: 160,
        desc: { en: "Assorted family basket of five signature tandoori breads.", gu: "પરિવાર માટે ૫ વિવિધ પ્રકારની રોટી-નાનનું ખાસ બાસ્કેટ." },
        image: "/images/menu/thali.jpg",
        featured: true,
        sample: false
      }
    ]
  },
  {
    id: "rice",
    name: { en: "Rice & Biryani", gu: "રાઈસ અને બિરયાની" },
    items: [
      {
        name: { en: "Steam Rice", gu: "સ્ટીમ રાઈસ" },
        gujaratiName: "સ્ટીમ રાઈસ",
        price: 90,
        desc: { en: "Fluffy steamed long-grain basmati rice.", gu: "તાજા બાસમતી ચોખાનો સાદો સ્ટીમ રાઈસ." },
        image: "/images/steamed-rice-bowl.png",
        sample: false
      },
      {
        name: { en: "Jeera Rice", gu: "જીરા રાઈસ" },
        gujaratiName: "જીરા રાઈસ",
        price: 100,
        desc: { en: "Fragrant basmati rice tempered with cumin seeds and ghee.", gu: "ઘી અને જીરાના વઘાર સાથે સુગંધિત જીરા રાઈસ." },
        image: "/images/steamed-rice-bowl.png",
        sample: false
      },
      {
        name: { en: "Masala Rice", gu: "મસાલા રાઈસ" },
        gujaratiName: "મસાલા રાઈસ",
        price: 130,
        desc: { en: "Spiced rice tossed with aromatic masalas and herbs.", gu: "તીખા મસાલા અને કોથમીર સાથે ચટપટો મસાલા રાઈસ." },
        image: "/images/menu/veg-biryani.jpg",
        sample: false
      },
      {
        name: { en: "Veg Pulav", gu: "વેજ પુલાવ" },
        gujaratiName: "વેજ પુલાવ",
        price: 135,
        desc: { en: "Long-grain basmati rice cooked with garden vegetables and whole spices.", gu: "તાજા શાકભાજી અને આખા મસાલા સાથે વેજ પુલાવ." },
        image: "/images/menu/veg-biryani.jpg",
        sample: false
      },
      {
        name: { en: "Veg. Paneer Pulav", gu: "વેજ. પનીર પુલાવ" },
        gujaratiName: "વેજ. પનીર પુલાવ",
        price: 180,
        desc: { en: "Fragrant vegetable pulav enriched with golden paneer cubes.", gu: "પનીર અને શાકભાજી સાથે સ્વાદિષ્ટ પનીર પુલાવ." },
        image: "/images/menu/veg-biryani.jpg",
        sample: false
      },
      {
        name: { en: "Kashmiri Pulav", gu: "કાશ્મીરી પુલાવ" },
        gujaratiName: "કાશ્મીરી પુલાવ",
        price: 145,
        desc: { en: "Mildly sweet saffron pulav studded with dry fruits and cashews.", gu: "કેસર, કાજુ અને ડ્રાયફ્રૂટ્સ સાથે મીઠો કાશ્મીરી પુલાવ." },
        image: "/images/menu/veg-biryani.jpg",
        sample: false
      },
      {
        name: { en: "Kaju Pulav", gu: "કાજુ પુલાવ" },
        gujaratiName: "કાજુ પુલાવ",
        price: 175,
        desc: { en: "Aromatic basmati pulav loaded with ghee-roasted whole cashews.", gu: "ઘીમાં શેકેલા કાજુ સાથે સ્પેશિયલ કાજુ પુલાવ." },
        image: "/images/menu/veg-biryani.jpg",
        sample: false
      },
      {
        name: { en: "Veg. Biryani", gu: "વેજ. બિરયાની" },
        gujaratiName: "વેજ. બિરયાની",
        price: 155,
        desc: { en: "Layered basmati rice and spiced vegetables served with raita.", gu: "મસાલેદાર શાકભાજી અને બાસમતી ચોખાની દમ બિરયાની." },
        image: "/images/menu/veg-biryani.jpg",
        featured: true,
        sample: false
      },
      {
        name: { en: "Veg. Hyderabadi Biryani", gu: "વેજ. હૈદરાબાદી બિરયાની" },
        gujaratiName: "વેજ. હૈદરાબાદી બિરયાની",
        price: 160,
        desc: { en: "Spicy mint-and-coriander layered Hyderabadi style veg biryani.", gu: "ફુદીના અને હૈદરાબાદી મસાલાની સુગંધિત વેજ બિરયાની." },
        image: "/images/menu/veg-biryani.jpg",
        sample: false
      },
      {
        name: { en: "Veg. Dum Handi Biryani", gu: "વેજ. દમ હાન્ડી બિરયાની" },
        gujaratiName: "વેજ. દમ હાન્ડી બિરયાની",
        price: 170,
        desc: { en: "Slow-cooked aromatic dum biryani sealed in a traditional handi.", gu: "હાંડીમાં દમ પર પકાવેલી શાહી વેજ બિરયાની." },
        image: "/images/menu/veg-biryani.jpg",
        sample: false
      }
    ]
  },
  {
    id: "dal",
    name: { en: "Dal", gu: "દાલ" },
    items: [
      {
        name: { en: "Dal Fry", gu: "દાલ ફ્રાય" },
        gujaratiName: "દાલ ફ્રાય",
        price: 90,
        desc: { en: "Creamy yellow lentils sautéed with onion, tomato and cumin.", gu: "ડુંગળી-ટામેટા અને જીરાના વઘાર સાથે સ્વાદિષ્ટ દાલ ફ્રાય." },
        image: "/images/menu/dal-tadka.jpg",
        sample: false
      },
      {
        name: { en: "Dal Tadka", gu: "દાલ તડકા" },
        gujaratiName: "દાલ તડકા",
        price: 100,
        desc: { en: "Yellow lentils finished with sizzling garlic and red chilli tadka.", gu: "લસણ અને લાલ મરચાના તડકા સાથે ગરમાગરમ દાલ તડકા." },
        image: "/images/menu/dal-tadka.jpg",
        featured: true,
        sample: false
      },
      {
        name: { en: "Dal Palak", gu: "દાલ પાલક" },
        gujaratiName: "દાલ પાલક",
        price: 120,
        desc: { en: "Wholesome lentils simmered with fresh spinach and garlic.", gu: "તાજી પાલક અને લસણના તડકા સાથે પૌષ્ટિક દાલ પાલક." },
        image: "/images/menu/dal-tadka.jpg",
        sample: false
      },
      {
        name: { en: "Dal Fry Butter", gu: "દાલ ફ્રાય બટર" },
        gujaratiName: "દાલ ફ્રાય બટર",
        price: 125,
        desc: { en: "Rich dal fry finished with a generous swirl of butter.", gu: "ભરપૂર બટરના સ્વાદ સાથે રિચ દાલ ફ્રાય બટર." },
        image: "/images/menu/dal-tadka.jpg",
        sample: false
      }
    ]
  },
  {
    id: "desserts",
    name: { en: "Desserts & Ice Cream", gu: "મીઠાઈ અને આઈસ્ક્રીમ" },
    items: [
      {
        name: { en: "1 Plate Gulab Jamun", gu: "ગુલાબ જાંબુ (૧ પ્લેટ)" },
        gujaratiName: "ગુલાબ જાંબુ (૧ પ્લેટ)",
        price: 30,
        desc: { en: "Warm syrup-soaked golden khoya dumplings.", gu: "ગરમાગરમ ચાસણીમાં ડૂબેલા નરમ ગુલાબ જાંબુ." },
        image: "/images/menu/gulab-jamun.jpg",
        featured: true,
        sample: false
      },
      {
        name: { en: "Vanilla Ice Cream", gu: "વેનીલા આઈસ્ક્રીમ" },
        gujaratiName: "વેનીલા આઈસ્ક્રીમ",
        price: 40,
        desc: { en: "Classic creamy vanilla scoop.", gu: "ક્લાસિક ક્રીમી વેનીલા આઈસ્ક્રીમ." },
        image: "/images/menu/gulab-jamun.jpg",
        sample: false
      },
      {
        name: { en: "Strawberry Ice Cream", gu: "સ્ટ્રોબેરી આઈસ્ક્રીમ" },
        gujaratiName: "સ્ટ્રોબેરી આઈસ્ક્રીમ",
        price: 45,
        desc: { en: "Sweet fruity strawberry ice cream scoop.", gu: "મીઠો અને તાજો સ્ટ્રોબેરી આઈસ્ક્રીમ." },
        image: "/images/menu/gulab-jamun.jpg",
        sample: false
      },
      {
        name: { en: "Chocolate Ice Cream", gu: "ચોકલેટ આઈસ્ક્રીમ" },
        gujaratiName: "ચોકલેટ આઈસ્ક્રીમ",
        price: 50,
        desc: { en: "Rich cocoa chocolate ice cream scoop.", gu: "રિચ ચોકલેટ આઈસ્ક્રીમ." },
        image: "/images/menu/gulab-jamun.jpg",
        sample: false
      },
      {
        name: { en: "Kaju Draksh Ice Cream", gu: "કાજુ દ્રાક્ષ આઈસ્ક્રીમ" },
        gujaratiName: "કાજુ દ્રાક્ષ આઈસ્ક્રીમ",
        price: 60,
        desc: { en: "Creamy ice cream loaded with cashews and sweet raisins.", gu: "કાજુ અને મીઠી દ્રાક્ષથી ભરપૂર આઈસ્ક્રીમ." },
        image: "/images/menu/gulab-jamun.jpg",
        sample: false
      },
      {
        name: { en: "American Nuts Ice Cream", gu: "અમેરિકન નટ્સ આઈસ્ક્રીમ" },
        gujaratiName: "અમેરિકન નટ્સ આઈસ્ક્રીમ",
        price: 65,
        desc: { en: "Loaded nutty ice cream with crunchy roasted bits.", gu: "રોસ્ટેડ નટ્સ અને ક્રીમ સાથે અમેરિકન નટ્સ." },
        image: "/images/menu/gulab-jamun.jpg",
        sample: false
      },
      {
        name: { en: "Kesar Pista Ice Cream", gu: "કેસર પિસ્તા આઈસ્ક્રીમ" },
        gujaratiName: "કેસર પિસ્તા આઈસ્ક્રીમ",
        price: 65,
        desc: { en: "Saffron-infused ice cream garnished with pistachio slivers.", gu: "શાહી કેસર અને પિસ્તાના સ્વાદ સાથે આઈસ્ક્રીમ." },
        image: "/images/menu/gulab-jamun.jpg",
        sample: false
      },
      {
        name: { en: "Rajbhog Ice Cream", gu: "રાજભોગ આઈસ્ક્રીમ" },
        gujaratiName: "રાજભોગ આઈસ્ક્રીમ",
        price: null,
        desc: { en: "Royal saffron, cardamom and dry-fruit ice cream.", gu: "કેસર, એલચી અને ડ્રાયફ્રૂટ્સથી ભરપૂર રાજભોગ." },
        image: "/images/menu/gulab-jamun.jpg",
        sample: false
      },
      {
        name: { en: "Cherry Jelly Ice Cream", gu: "ચેરી જેલી આઈસ્ક્રીમ" },
        gujaratiName: "ચેરી જેલી આઈસ્ક્રીમ",
        price: null,
        desc: { en: "Creamy ice cream swirled with sweet cherry jelly.", gu: "ચેરી અને જેલી સાથે સ્વાદિષ્ટ આઈસ્ક્રીમ." },
        image: "/images/menu/gulab-jamun.jpg",
        sample: false
      },
      {
        name: { en: "Butter Scotch Ice Cream", gu: "બટર સ્કોચ આઈસ્ક્રીમ" },
        gujaratiName: "બટર સ્કોચ આઈસ્ક્રીમ",
        price: null,
        desc: { en: "Caramelised butterscotch ice cream with praline crunch.", gu: "ક્રંચી પ્રેલાઈન સાથે બટર સ્કોચ આઈસ્ક્રીમ." },
        image: "/images/menu/gulab-jamun.jpg",
        sample: false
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
