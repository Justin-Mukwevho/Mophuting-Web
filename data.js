const STORE_CONFIG = {
  name: "Mma Mophuting's Kitchen",
  tagline: "Good Food • Great Flavour • Always Fresh",
  phoneDisplay: "062 122 9048",
  whatsappNumber: "27621229048",
  address: "7527 Silver Avenue, Gaufi le African Shop, Springs",
  shortAddress: "7527 Silver Avenue, Gaufi le African Shop",
  deliveryArea: "around Platinum & nearby Springs",
  freeDeliveryThreshold: 75,
  deliveryFee: 12,
  extendedDeliveryFee: 20,
  extendedFreeThreshold: 120,
  autoFinalizeMinutes: 15,
  // Smart Delivery Zones measured from 7527 Silver Avenue, Springs
  deliveryZones: [
    {
      id: "platinum-core",
      label: "Platinum & Silver Ave",
      distanceKm: 0.9,
      etaMins: "15–25 min",
      tier: "local",
      keywords: ["platinum", "silver", "african shop", "gaufi", "ext 2"]
    },
    {
      id: "payneville",
      label: "Payneville",
      distanceKm: 1.8,
      etaMins: "20–30 min",
      tier: "local",
      keywords: ["payneville"]
    },
    {
      id: "bakerton",
      label: "Bakerton",
      distanceKm: 2.4,
      etaMins: "20–30 min",
      tier: "local",
      keywords: ["bakerton"]
    },
    {
      id: "gugulethu-everest",
      label: "Gugulethu & Everest",
      distanceKm: 3.3,
      etaMins: "25–35 min",
      tier: "extended",
      keywords: ["gugulethu", "everest"]
    },
    {
      id: "geduld-cbd",
      label: "Geduld & Springs Central",
      distanceKm: 4.6,
      etaMins: "30–40 min",
      tier: "extended",
      keywords: ["geduld", "springs", "cbd", "central", "selection"]
    },
    {
      id: "out-of-range",
      label: "Outside Springs delivery area (Pickup only)",
      distanceKm: 6.8,
      etaMins: "Pickup",
      tier: "out",
      keywords: ["kwa-thema", "kwathema", "tsakane", "brakpan", "nigel", "benoni"]
    }
  ],
  // 0 = Sunday, 1 = Monday ... 6 = Saturday (24h format)
  hours: {
    0: { label: "Sunday", open: "08:30", close: "20:00" },
    1: { label: "Monday", open: "06:00", close: "20:00" },
    2: { label: "Tuesday", open: "06:00", close: "20:00" },
    3: { label: "Wednesday", open: "06:00", close: "20:00" },
    4: { label: "Thursday", open: "06:00", close: "20:00" },
    5: { label: "Friday", open: "06:00", close: "22:00" },
    6: { label: "Saturday", open: "08:30", close: "22:00" }
  }
};

const MENU_CATEGORIES = [
  {
    id: "kotas",
    title: "Kotas",
    shortTitle: "Kotas",
    defaultImg: "images/kota-beef.jpg",
    subtitle: "Freshly quartered loaf filled to order",
    items: [
      { id: "k1", num: "01", name: "Kota 1", desc: "Bread, Atchar, Chips", price: 20, img: "images/kota-classic.jpg" },
      { id: "k2", num: "02", name: "Kota 2", desc: "Bread, Atchar, French, Chips", price: 23, img: "images/kota-classic.jpg" },
      { id: "k3", num: "03", name: "Kota 3", desc: "Bread, Atchar, Cheese, Chips, French", price: 28, img: "images/kota-cheese.jpg" },
      { id: "k4", num: "04", name: "Kota 4", desc: "Bread, Atchar, Cheese", price: 25, img: "images/kota-cheese.jpg" },
      { id: "k5", num: "05", name: "Kota 5", desc: "Bread, Atchar, French, Cheese, Vienna, Chips", price: 38, img: "images/kota-cheese.jpg" },
      { id: "k6", num: "06", name: "Kota 6", desc: "Bread, Atchar, French, Cheese, Russian, Chips", price: 48, img: "images/kota-russian.jpg", featured: true },
      { id: "k7", num: "07", name: "Kota 7", desc: "Bread, Atchar, Russian, Chips", price: 35, img: "images/kota-russian.jpg" },
      { id: "k8", num: "08", name: "Kota 8", desc: "Bread, Atchar, French, Cheese, Chicken Pattie, Chips", price: 40, img: "images/kota-chicken.jpg" },
      { id: "k9", num: "09", name: "Kota 9", desc: "Bread, Atchar, French, Cheese, Beef Pattie, Chips", price: 45, img: "images/kota-beef.jpg" },
      { id: "k10", num: "10", name: "Kota 10", desc: "Bread, Atchar, French, Cheese, Egg, Chips", price: 30, img: "images/kota-cheese.jpg" },
      { id: "k11", num: "11", name: "Kota 11", desc: "Bread, Atchar, French, Cheese, Russian, Chips, Egg", price: 47, img: "images/kota-russian.jpg" },
      { id: "k12", num: "12", name: "Kota 12", desc: "Bread, Atchar, French, Cheese, Vienna, Russian, Chips", price: 52, img: "images/kota-russian.jpg" },
      { id: "k13", num: "13", name: "Kota 13", desc: "Bread, Atchar, French, Cheese, Chicken Pattie, Vienna, Russian, Chips", price: 62, img: "images/kota-chicken.jpg" },
      { id: "k14", num: "14", name: "Kota 14", desc: "Bread, Atchar, French, Cheese, Beef Pattie, Vienna, Russian, Chips", price: 67, img: "images/kota-beef.jpg" },
      { id: "k15", num: "15", name: "Kota 15", desc: "Bread, Atchar, French, Cheese, Egg, Beef Pattie, Russian, Vienna, Chips", price: 75, img: "images/kota-beef.jpg", featured: true }
    ]
  },
  {
    id: "dagwoods",
    title: "Dagwoods",
    shortTitle: "Dagwoods",
    defaultImg: "images/dagwood-deluxe.jpg",
    subtitle: "Toasted triple-decker sandwiches with crisp lettuce",
    items: [
      { id: "d1", num: "01", name: "Dagwood 1", desc: "Lettuce, Chicken Pattie, Cheese, Egg", price: 40, img: "images/dagwood-chicken.jpg" },
      { id: "d2", num: "02", name: "Dagwood 2", desc: "Lettuce, Chicken Pattie, Cheese, Egg, Chips", price: 50, img: "images/dagwood-chicken.jpg" },
      { id: "d3", num: "03", name: "Dagwood 3", desc: "Lettuce, Chicken Pattie, Double Cheese, Egg, Onion Ring, Chips", price: 65, img: "images/dagwood-deluxe.jpg", featured: true },
      { id: "d4", num: "04", name: "Dagwood 4", desc: "Lettuce, Double Chicken Pattie, Double Cheese, Double Egg, Onion Ring, Chips", price: 90, img: "images/dagwood-deluxe.jpg" },
      { id: "d5", num: "05", name: "Dagwood 5", desc: "Lettuce, Double Beef Pattie, Double Cheese, Double Egg, Onion Ring, Chips", price: 100, img: "images/dagwood-beef.jpg" },
      { id: "d6", num: "06", name: "Dagwood 6", desc: "Lettuce, Beef Pattie, Cheese, Egg", price: 50, img: "images/dagwood-beef.jpg" },
      { id: "d7", num: "07", name: "Dagwood 7", desc: "Lettuce, Beef Pattie, Cheese, Egg, Chips", price: 55, img: "images/dagwood-beef.jpg" }
    ]
  },
  {
    id: "hot-food",
    title: "Hot Food",
    shortTitle: "Hot Food",
    defaultImg: "images/pap-steak.jpg",
    subtitle: "Served with pap, ting, mabele, rice, or ledambi",
    items: [
      { id: "h1", num: "01", name: "Steak and Fries", desc: "Flame-grilled steak served with chips", price: 75, img: "images/steak-fries.jpg" },
      { id: "h2", num: "02", name: "Quarter Leg and Fries", desc: "Seasoned chicken quarter leg with chips", price: 70, img: "images/chicken-quarter.jpg" },
      { id: "h3", num: "03", name: "4 Chicken Wings and Fries", desc: "4 crispy wings served with chips", price: 75, img: "images/chicken-wings.jpg" },
      { id: "h4", num: "04", name: "Steak and 2 Chicken Wings", desc: "Grilled steak paired with 2 wings", price: 80, img: "images/steak-fries.jpg" },
      { id: "h5", num: "05", name: "Quarter Leg", desc: "Single chicken quarter leg", price: 45, img: "images/chicken-quarter.jpg" },
      { id: "h6", num: "06", name: "Chicken Wing", desc: "Single chicken wing", price: 15, img: "images/chicken-wings.jpg" },
      { id: "h7", num: "07", name: "Pap, Steak, 2 Salads and Gravy", desc: "Full plate with pap, steak, 2 salads, and gravy", price: 80, img: "images/pap-steak.jpg", featured: true },
      { id: "h8", num: "08", name: "Pap, Quarter Leg, 2 Salads and Gravy", desc: "Full plate with pap, quarter leg, 2 salads, and gravy", price: 75, img: "images/pap-chicken.jpg" },
      { id: "h9", num: "09", name: "Ledambi Dumpling, 2 Salads and Stew", desc: "Steamed dumpling served with 2 salads and stew", price: 80, img: "images/dumpling-stew.jpg" },
      { id: "h10", num: "10", name: "Pap / Mabele / Rice", desc: "Single starch portion", price: 15, img: "images/starch-bowl.jpg" },
      { id: "h11", num: "11", name: "Dumpling Cup", desc: "Single dumpling portion", price: 10, img: "images/dumpling-stew.jpg" }
    ]
  },
  {
    id: "extras",
    title: "Extras",
    shortTitle: "Extras",
    defaultImg: "images/chips.jpg",
    subtitle: "Sides and extra fillings",
    items: [
      { id: "e1", num: "01", name: "Cheese Slice", desc: "Extra slice of cheddar cheese", price: 5, img: "images/cheese.jpg" },
      { id: "e2", num: "02", name: "Egg", desc: "Fresh fried egg", price: 7, img: "images/fried-egg.jpg" },
      { id: "e3", num: "03", name: "French Polony", desc: "Extra slice of french polony", price: 5, img: "images/sausage.jpg" },
      { id: "e4", num: "04", name: "Atchar Portion", desc: "Extra scoop of spicy mango atchar", price: 5, img: "images/atchar-relish.jpg" },
      { id: "e5", num: "05", name: "Vienna", desc: "Single fried vienna sausage", price: 10, img: "images/sausage.jpg" },
      { id: "e6", num: "06", name: "Russian", desc: "Single fried russian sausage", price: 18, img: "images/sausage.jpg" },
      { id: "e7", num: "07", name: "Chicken Pattie", desc: "Extra seasoned chicken pattie", price: 15, img: "images/pattie.jpg" },
      { id: "e8", num: "08", name: "Beef Pattie", desc: "Extra flame-grilled beef pattie", price: 20, img: "images/pattie.jpg" },
      { id: "e9", num: "09", name: "Side Salad", desc: "Chakalaka, coleslaw, or beetroot portion", price: 12, img: "images/side-salad.jpg" },
      { id: "e10", num: "10", name: "Small Chips", desc: "Side portion of golden slap chips", price: 20, img: "images/chips.jpg" },
      { id: "e11", num: "11", name: "Large Chips", desc: "Sharing portion of golden slap chips", price: 35, img: "images/chips.jpg" }
    ]
  },
  {
    id: "refreshments",
    title: "Drinks",
    shortTitle: "Drinks",
    defaultImg: "images/soda-can.jpg",
    subtitle: "Chilled cans, water, and 2L bottles",
    items: [
      { id: "r1", num: "01", name: "Assorted Can 500ml", desc: "Coke, Fanta, Sprite, Stoney, or Twist (500ml)", price: 15, img: "images/soda-can.jpg" },
      { id: "r2", num: "02", name: "Assorted Can 300ml", desc: "Chilled 300ml soft drink can", price: 12, img: "images/soda-can.jpg" },
      { id: "r3", num: "03", name: "Bottled Still Water 500ml", desc: "Chilled 500ml spring water", price: 10, img: "images/water-bottle.jpg" },
      { id: "r4", num: "04", name: "100% Fruit Juice 330ml", desc: "Chilled assorted fruit juice can", price: 16, img: "images/fruit-juice.jpg" },
      { id: "r5", num: "05", name: "Energy Drink 500ml", desc: "Chilled 500ml energy drink can", price: 18, img: "images/energy-drink.jpg" },
      { id: "r6", num: "06", name: "Assorted Cold Drink 2L", desc: "2-litre soft drink bottle to share", price: 28, img: "images/soda-bottle.jpg" }
    ]
  }
];
