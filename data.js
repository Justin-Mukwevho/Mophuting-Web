const STORE_CONFIG = {
  name: "Mma Mophuting's Kitchen",
  tagline: "Good Food • Great Flavour • Always Fresh",
  phoneDisplay: "062 122 9048",
  whatsappNumber: "27621229048",
  address: "7527 Silver Avenue, Gaufi le African Shop",
  deliveryArea: "around Platinum",
  freeDeliveryThreshold: 75,
  deliveryFee: 12,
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
    title: "Main Menu (Kotas)",
    subtitle: "Classic kasi kotas built to order",
    items: [
      { id: "k1", num: "01", name: "Kota 1", desc: "Bread, Atchar, Chips", price: 20 },
      { id: "k2", num: "02", name: "Kota 2", desc: "Bread, Atchar, French, Chips", price: 23 },
      { id: "k3", num: "03", name: "Kota 3", desc: "Bread, Atchar, Cheese, Chips, French", price: 28 },
      { id: "k4", num: "04", name: "Kota 4", desc: "Bread, Atchar, Cheese", price: 25 },
      { id: "k5", num: "05", name: "Kota 5", desc: "Bread, Atchar, French, Cheese, Vienna, Chips", price: 38 },
      { id: "k6", num: "06", name: "Kota 6", desc: "Bread, Atchar, French, Cheese, Russian, Chips", price: 48 },
      { id: "k7", num: "07", name: "Kota 7", desc: "Bread, Atchar, Russian, Chips", price: 35 },
      { id: "k8", num: "08", name: "Kota 8", desc: "Bread, Atchar, French, Cheese, Chicken Pattie, Chips", price: 40 },
      { id: "k9", num: "09", name: "Kota 9", desc: "Bread, Atchar, French, Cheese, Beef Pattie, Chips", price: 45 },
      { id: "k10", num: "10", name: "Kota 10", desc: "Bread, Atchar, French, Cheese, Egg, Chips", price: 30 },
      { id: "k11", num: "11", name: "Kota 11", desc: "Bread, Atchar, French, Cheese, Russian, Chips, Egg", price: 47 },
      { id: "k12", num: "12", name: "Kota 12", desc: "Bread, Atchar, French, Cheese, Vienna, Russian, Chips", price: 52 },
      { id: "k13", num: "13", name: "Kota 13", desc: "Bread, Atchar, French, Cheese, Chicken Pattie, Vienna, Russian, Chips", price: 62 },
      { id: "k14", num: "14", name: "Kota 14", desc: "Bread, Atchar, French, Cheese, Beef Pattie, Vienna, Russian, Chips", price: 67 },
      { id: "k15", num: "15", name: "Kota 15", desc: "Bread, Atchar, French, Cheese, Egg, Beef Pattie, Russian, Vienna, Chips", price: 75 }
    ]
  },
  {
    id: "dagwoods",
    title: "Dagwood Menu",
    subtitle: "Stacked fresh with toasted bread and crisp lettuce",
    items: [
      { id: "d1", num: "01", name: "Dagwood 1", desc: "Lettuce, Chicken Pattie, Cheese, Egg", price: 40 },
      { id: "d2", num: "02", name: "Dagwood 2", desc: "Lettuce, Chicken Pattie, Cheese, Egg, Chips", price: 50 },
      { id: "d3", num: "03", name: "Dagwood 3", desc: "Lettuce, Chicken Pattie, Double Cheese, Egg, Onion Ring, Chips", price: 65 },
      { id: "d4", num: "04", name: "Dagwood 4", desc: "Lettuce, Double Chicken Pattie, Double Cheese, Double Egg, Onion Ring, Chips", price: 90 },
      { id: "d5", num: "05", name: "Dagwood 5", desc: "Lettuce, Double Beef Pattie, Double Cheese, Double Egg, Onion Ring, Chips", price: 100 },
      { id: "d6", num: "06", name: "Dagwood 6", desc: "Lettuce, Beef Pattie, Cheese, Egg", price: 50 },
      { id: "d7", num: "07", name: "Dagwood 7", desc: "Lettuce, Beef Pattie, Cheese, Egg, Chips", price: 55 }
    ]
  },
  {
    id: "hot-food",
    title: "Hot Food",
    subtitle: "Starch options: Pap, Ting, Mabele, Rice, or Ledambi",
    items: [
      { id: "h1", num: "01", name: "Steak and Fries", desc: "Flame-grilled steak served with chips", price: 75 },
      { id: "h2", num: "02", name: "Quarter Leg and Fries", desc: "Seasoned chicken quarter leg with chips", price: 70 },
      { id: "h3", num: "03", name: "4 Chicken Wings and Fries", desc: "4 crispy wings served with chips", price: 75 },
      { id: "h4", num: "04", name: "Steak and 2 Chicken Wings", desc: "Grilled steak paired with 2 wings", price: 80 },
      { id: "h5", num: "05", name: "Quarter Leg", desc: "Single chicken quarter leg", price: 45 },
      { id: "h6", num: "06", name: "Chicken Wing", desc: "Single chicken wing", price: 15 },
      { id: "h7", num: "07", name: "Pap, Steak, 2 Salads and Gravy", desc: "Full plate with pap, steak, 2 salads, and gravy", price: 80 },
      { id: "h8", num: "08", name: "Pap, Quarter Leg, 2 Salads and Gravy", desc: "Full plate with pap, quarter leg, 2 salads, and gravy", price: 75 },
      { id: "h9", num: "09", name: "Ledambi Dumpling, 2 Salads and Stew", desc: "Steamed dumpling served with 2 salads and stew", price: 80 },
      { id: "h10", num: "10", name: "Pap / Mabele / Rice", desc: "Single starch portion", price: 15 },
      { id: "h11", num: "11", name: "Dumpling Cup", desc: "Single dumpling portion", price: 10 }
    ]
  },
  {
    id: "extras",
    title: "Extras",
    subtitle: "Add to any kota, dagwood,