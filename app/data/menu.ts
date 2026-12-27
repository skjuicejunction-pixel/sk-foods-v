
export type MenuItem = {
  id: string;
  name: string;
  category: string;
  section: string;
  keywords: string[];
};

export const menuCategories = [
  { name: "Breakfast", slug: "breakfast" },
  { name: "Lunch & Dinner", slug: "lunch-dinner" },
  { name: "Special Snacks", slug: "special-snacks" },
  { name: "Andhra Specials", slug: "andhra-specials" },
  { name: "Healthy Sprouts & Snacks", slug: "healthy-snacks" },
  { name: "Chaats", slug: "chaats" },
  { name: "Sandwiches & Burgers", slug: "sandwiches-burgers" },
  { name: "Pastries & Bakery", slug: "bakery" },
  { name: "Fresh Juices", slug: "fresh-juices" },
  { name: "Mojitos & Mocktails", slug: "mojitos-mocktails" },
  { name: "Ice Creams & Desserts", slug: "desserts" },
  { name: "Tea & Coffee", slug: "tea-coffee" },
  { name: "Corporate Events", slug: "corporate-events" },
  { name: "Bulk Food Orders", slug: "bulk-food-orders" },
];

const catalogue: MenuItem[] = [];

function addItems(
  section: string,
  category: string,
  names: string[]
) {
  names.forEach((name, index) => {
    const id = `${section}-${category}-${index + 1}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-");

    catalogue.push({
      id,
      name,
      category,
      section,
      keywords: [
        name.toLowerCase(),
        ...name.toLowerCase().split(" "),
      ],
    });
  });
}

// BREAKFAST

addItems("Breakfast", "South Indian", [
  "Idli",
  "Mini Idli",
  "Thatte Idli",
  "Ghee Idli",
  "Sambar Idli",
  "Medu Vada",
  "Masala Vada",
  "Plain Dosa",
  "Masala Dosa",
  "Ghee Roast Dosa",
  "Onion Dosa",
  "Set Dosa",
  "Rava Dosa",
  "Mysore Masala Dosa",
  "Pesarattu",
  "Pongal",
  "Ven Pongal",
  "Upma",
  "Rava Upma",
  "Poori",
  "Chapati",
  "Parotta",
  "Uttapam",
  "Onion Uttapam",
  "Mysore Bonda",
]);

addItems("Breakfast", "North Indian & Continental", [
  "Aloo Paratha",
  "Gobi Paratha",
  "Paneer Paratha",
  "Veg Sandwich",
  "Cheese Sandwich",
  "Bread Omelette",
  "Boiled Eggs",
  "Scrambled Eggs",
  "French Toast",
  "Pancakes",
  "Waffles",
  "Veg Toast",
  "Corn Sandwich",
  "Hash Browns",
  "Breakfast Combo",
]);

// LUNCH AND DINNER

addItems("Lunch & Dinner", "Vegetarian Meals", [
  "South Indian Veg Meals",
  "Andhra Veg Meals",
  "Mini Meals",
  "Executive Veg Meals",
  "North Indian Thali",
  "Chapati Meals",
  "Paratha Meals",
  "Veg Biryani",
  "Paneer Biryani",
  "Veg Pulao",
  "Jeera Rice",
  "Curd Rice",
  "Sambar Rice",
  "Tomato Rice",
  "Lemon Rice",
  "Tamarind Rice",
  "Dal Rice",
  "Palak Paneer",
  "Paneer Butter Masala",
  "Mixed Vegetable Curry",
  "Aloo Gobi",
  "Chana Masala",
  "Dal Tadka",
  "Sambar",
  "Rasam",
]);

addItems("Lunch & Dinner", "Non-Vegetarian Meals", [
  "Chicken Meals",
  "Andhra Chicken Meals",
  "Chicken Biryani",
  "Hyderabadi Chicken Biryani",
  "Boneless Chicken Biryani",
  "Chicken Pulao",
  "Mutton Biryani",
  "Egg Biryani",
  "Fish Meals",
  "Fish Biryani",
  "Chicken Curry",
  "Andhra Chicken Curry",
  "Butter Chicken",
  "Pepper Chicken Curry",
  "Mutton Curry",
  "Fish Curry",
  "Egg Curry",
  "Boiled Egg",
  "Chicken Fry",
  "Fish Fry",
]);

// SPECIAL VEG SNACKS

addItems("Special Snacks", "Veg Snacks", [
  "Aloo Bonda",
  "Mysore Bonda",
  "Mysore Masala Bonda",
  "Mangalore Bonda",
  "Onion Bonda",
  "Punugulu",
  "Goli Baje",
  "Aloo Samosa",
  "Mini Samosa",
  "Onion Samosa",
  "Veg Puff",
  "Paneer Puff",
  "Pizza Puff",
  "Veg Cutlet",
  "Paneer Cutlet",
  "Corn Cutlet",
  "Veg Spring Roll",
  "Cheese Corn Balls",
  "Potato Wedges",
  "French Fries",
  "Peri Peri Fries",
  "Veg Nuggets",
  "Veg Momos",
  "Fried Veg Momos",
  "Steamed Veg Momos",
  "Gobi Manchurian",
  "Chilli Gobi",
  "Veg Manchurian",
  "Paneer Manchurian",
  "Paneer Tikka",
  "Paneer Pakoda",
  "Onion Pakoda",
  "Mirchi Bajji",
  "Banana Bajji",
  "Aloo Bajji",
  "Masala Vada",
  "Medu Vada",
  "Maddur Vada",
  "Dal Vada",
  "Mini Idli Fry",
  "Dhokla",
  "Khandvi",
  "Bread Roll",
  "Cheese Balls",
  "Makhana Fry",
  "Masala Peanuts",
  "Roasted Peanuts",
  "Veg Burger",
  "Aloo Tikki Burger",
  "Mini Pizza",
  "Cheese Pizza",
  "Veg Kathi Roll",
  "Paneer Roll",
  "Veg Frankie",
  "Veg Hot Dog",
  "Veg Fingers",
  "Chilli Potato",
  "Honey Chilli Potato",
  "Crispy Corn",
  "Baby Corn Fry",
]);

// SPECIAL NON-VEG SNACKS

addItems("Special Snacks", "Non-Veg Snacks", [
  "Chicken Puff",
  "Chicken Samosa",
  "Chicken Cutlet",
  "Chicken Burger",
  "Chicken Popcorn",
  "Chicken Nuggets",
  "Chicken Strips",
  "Chicken Fingers",
  "Chicken 65",
  "Chicken Lollipop",
  "Chicken Wings",
  "Chicken Tikka",
  "Chicken Kebab",
  "Chicken Seekh Kebab",
  "Chicken Momos",
  "Fried Chicken Momos",
  "Steamed Chicken Momos",
  "Chilli Chicken",
  "Pepper Chicken",
  "Garlic Chicken",
  "Chicken Manchurian",
  "Chicken Fry",
  "Chicken Pakoda",
  "Chicken Roll",
  "Chicken Kathi Roll",
  "Chicken Shawarma",
  "Chicken Mayo Sandwich",
  "Chicken Hot Dog",
  "Chicken Meatballs",
  "Chicken Quesadilla",
  "Egg Puff",
  "Egg Roll",
  "Egg Bajji",
  "Egg Cutlet",
  "Egg Sandwich",
  "Egg Bonda",
  "Egg Omelette",
  "Fish Fingers",
  "Fish Cutlet",
  "Fish Fry",
  "Fish Tikka",
  "Fish Pakoda",
  "Prawn Fry",
  "Prawn Popcorn",
  "Prawn Cutlet",
  "Prawn Koliwada",
  "Crispy Fish",
  "Chilli Fish",
  "Pepper Fish",
  "Chicken Cheese Balls",
  "Chicken Spring Roll",
  "Chicken Frankie",
  "Chicken Wrap",
  "Chicken Nuggets Spicy",
  "Chicken 65 Boneless",
  "Chicken Pepper Fry",
  "Chicken Lollipop Spicy",
  "Chicken Seekh Roll",
  "Fish Roll",
  "Prawn Roll",
]);

// HEALTHY SPROUTS AND SNACKS

addItems("Healthy Sprouts & Snacks", "Boiled & Plain Items", [
  "Boiled White Channa",
  "Boiled Black Channa",
  "Boiled Peanuts",
  "Boiled Green Gram",
  "Boiled Horse Gram",
  "Boiled Green Peas",
  "Boiled Sweet Corn",
  "Boiled Rajma",
  "Boiled Lobia",
  "Boiled Mixed Beans",
  "Plain Sweet Corn",
  "Plain Makhana",
  "Roasted Makhana",
  "Roasted Chickpeas",
]);

addItems("Healthy Sprouts & Snacks", "Fresh Sprouts", [
  "Green Gram Sprouts",
  "Black Channa Sprouts",
  "White Channa Sprouts",
  "Peanut Sprouts",
  "Mixed Bean Sprouts",
  "Moong Sprouts",
  "Lentil Sprouts",
  "Mixed Sprouts Salad",
  "Sprouts Vegetable Bowl",
  "Sprouts Fruit Bowl",
  "Channa Sprouts Salad",
  "Peanut Sprouts Salad",
  "Moong Sprouts Salad",
  "Healthy Protein Bowl",
]);

addItems("Healthy Sprouts & Snacks", "Masala & Oil-Fried Snacks", [
  "Channa Masala Fry",
  "Black Channa Masala",
  "Peanut Masala Oil Fry",
  "Green Gram Masala Fry",
  "Chennai Masala",
  "Moong Sprouts Oil Fry",
  "Mixed Sprouts Oil Fry",
  "Corn Masala",
  "Butter Corn",
  "Peri Peri Corn",
  "Pepper Corn",
  "Chilli Garlic Corn",
  "Peanut Sundal",
  "Garlic Peanut Fry",
  "Roasted Masala Peanuts",
  "Horse Gram Masala",
  "Green Peas Masala",
  "Rajma Masala Snack",
  "Lobia Masala",
  "Makhana Masala",
]);

addItems("Healthy Sprouts & Snacks", "Healthy Bowls & Salads", [
  "Cucumber Salad",
  "Carrot Salad",
  "Tomato Salad",
  "Beetroot Salad",
  "Pomegranate Bowl",
  "Sweet Corn Salad",
  "Peanut Salad",
  "Mixed Vegetable Salad",
  "Channa Chaat",
  "Sprouts Bhel",
  "Sprouts Sev Chaat",
  "Moong Sprouts Chaat",
  "Fruit Salad",
  "Fresh Fruit Cup",
]);

// CHAATS

addItems("Chaats", "Street Food", [
  "Pani Puri",
  "Bhel Puri",
  "Dahi Puri",
  "Sev Puri",
  "Masala Puri",
  "Aloo Puri",
  "Ragda Puri",
  "Papdi Chaat",
  "Dahi Papdi Chaat",
  "Samosa Chaat",
  "Aloo Tikki Chaat",
  "Raj Kachori",
  "Dahi Bhalla",
  "Vada Pav",
  "Dabeli",
  "Pav Bhaji",
  "Corn Chaat",
  "Peanut Chaat",
  "Channa Chaat",
  "Sprouts Chaat",
  "Punugulu Chaat",
  "Cutlet Chaat",
  "Basket Chaat",
  "Sev Batata Puri",
  "Jhal Muri",
]);

// SANDWICHES AND BURGERS

addItems("Sandwiches & Burgers", "Sandwiches", [
  "Veg Sandwich",
  "Grilled Veg Sandwich",
  "Cheese Sandwich",
  "Club Sandwich",
  "Corn Sandwich",
  "Paneer Sandwich",
  "Bombay Sandwich",
  "Mayonnaise Sandwich",
  "Chutney Sandwich",
  "Coleslaw Sandwich",
  "Chicken Sandwich",
  "Chicken Mayo Sandwich",
  "Egg Sandwich",
  "Grilled Chicken Sandwich",
]);

addItems("Sandwiches & Burgers", "Burgers & Rolls", [
  "Veg Burger",
  "Cheese Burger",
  "Paneer Burger",
  "Aloo Tikki Burger",
  "Chicken Burger",
  "Double Chicken Burger",
  "Veg Kathi Roll",
  "Paneer Roll",
  "Chicken Kathi Roll",
  "Egg Roll",
  "Chicken Shawarma",
  "Paneer Wrap",
  "Chicken Wrap",
  "Veg Frankie",
  "Chicken Frankie",
]);

// BAKERY AND DESSERTS

addItems("Pastries & Bakery", "Bakery", [
  "Veg Puff",
  "Egg Puff",
  "Chicken Puff",
  "Paneer Puff",
  "Plum Cake",
  "Chocolate Brownie",
  "Chocolate Pastry",
  "Black Forest Pastry",
  "White Forest Pastry",
  "Red Velvet Pastry",
  "Pineapple Pastry",
  "Butterscotch Pastry",
  "Cup Cake",
  "Donut",
  "Croissant",
  "Garlic Bread",
  "Cheese Garlic Bread",
  "Cookies",
  "Muffins",
  "Tea Cake",
  "Birthday Cake",
  "Customised Cake",
  "Chocolate Cake",
  "Vanilla Cake",
  "Black Forest Cake",
]);

// FRESH JUICES

addItems("Fresh Juices", "Fruit Juices", [
  "Sweet Lime Juice",
  "Mosambi Juice",
  "Orange Juice",
  "Watermelon Juice",
  "Muskmelon Juice",
  "Pineapple Juice",
  "Pomegranate Juice",
  "Grape Juice",
  "Apple Juice",
  "Guava Juice",
  "Papaya Juice",
  "Mango Juice",
  "Chikoo Juice",
  "Tender Coconut Water",
  "Lemon Juice",
  "Lemon Mint Juice",
  "Strawberry Juice",
  "Kiwi Juice",
  "Litchi Juice",
  "Dragon Fruit Juice",
  "Mixed Fruit Juice",
  "Banana Juice",
  "Black Grape Juice",
  "Pear Juice",
  "Amla Juice",
  "Carrot Juice",
  "Beetroot Juice",
  "Cucumber Juice",
  "ABC Juice",
  "Carrot Beetroot Juice",
  "Carrot Apple Juice",
  "Pineapple Mint Juice",
  "Orange Carrot Juice",
  "Cucumber Mint Juice",
  "Ginger Lemon Juice",
]);

addItems("Fresh Juices", "Milkshakes & Smoothies", [
  "Vanilla Milkshake",
  "Chocolate Milkshake",
  "Strawberry Milkshake",
  "Mango Milkshake",
  "Banana Milkshake",
  "Chikoo Milkshake",
  "Oreo Milkshake",
  "KitKat Milkshake",
  "Cold Coffee",
  "Badam Milkshake",
  "Pista Milkshake",
  "Dry Fruit Milkshake",
  "Dates Milkshake",
  "Apple Milkshake",
  "Papaya Milkshake",
  "Mixed Fruit Milkshake",
  "Mango Smoothie",
  "Banana Smoothie",
  "Strawberry Smoothie",
  "Blueberry Smoothie",
  "Pineapple Smoothie",
  "Mixed Fruit Smoothie",
  "Chocolate Smoothie",
  "Peanut Butter Smoothie",
  "Green Smoothie",
]);

// MOJITOS AND MOCKTAILS

addItems("Mojitos & Mocktails", "Mojitos", [
  "Classic Mint Mojito",
  "Virgin Mojito",
  "Blue Lagoon Mojito",
  "Strawberry Mojito",
  "Watermelon Mojito",
  "Green Apple Mojito",
  "Mango Mojito",
  "Pineapple Mojito",
  "Kiwi Mojito",
  "Blackcurrant Mojito",
  "Litchi Mojito",
  "Passion Fruit Mojito",
  "Lemon Mint Mojito",
  "Orange Mojito",
  "Rose Mojito",
]);

addItems("Mojitos & Mocktails", "Mocktails & Iced Tea", [
  "Blue Lagoon Mocktail",
  "Sunrise Mocktail",
  "Virgin Pina Colada",
  "Fruit Punch",
  "Strawberry Mocktail",
  "Watermelon Mocktail",
  "Green Apple Mocktail",
  "Mango Mocktail",
  "Pineapple Mocktail",
  "Kiwi Mocktail",
  "Blackcurrant Mocktail",
  "Litchi Mocktail",
  "Peach Iced Tea",
  "Lemon Iced Tea",
  "Green Iced Tea",
  "Classic Iced Tea",
]);

// ICE CREAMS AND DESSERTS

addItems("Ice Creams & Desserts", "Ice Creams", [
  "Vanilla Ice Cream",
  "Chocolate Ice Cream",
  "Strawberry Ice Cream",
  "Mango Ice Cream",
  "Butterscotch Ice Cream",
  "Blackcurrant Ice Cream",
  "Pistachio Ice Cream",
  "Cookies & Cream Ice Cream",
  "Pista Kulfi",
  "Malai Kulfi",
  "Mango Kulfi",
  "Chocolate Sundae",
  "Brownie Sundae",
  "Fruit Sundae",
  "Falooda",
]);

// TEA AND COFFEE

addItems("Tea & Coffee", "Hot & Cold Beverages", [
  "Regular Tea",
  "Masala Tea",
  "Ginger Tea",
  "Lemon Tea",
  "Green Tea",
  "Black Tea",
  "Filter Coffee",
  "South Indian Filter Coffee",
  "Instant Coffee",
  "Black Coffee",
  "Milk Coffee",
  "Cold Coffee",
  "Badam Milk",
  "Rose Milk",
  "Buttermilk",
  "Jaljeera",
  "Nannari Sarbath",
  "Aam Panna",
]);

// ANDHRA SPECIALS

addItems("Andhra Specials", "Andhra Tiffins & Snacks", [
  "Pesarattu",
  "Upma Pesarattu",
  "MLA Pesarattu",
  "Karam Dosa",
  "Ghee Karam Dosa",
  "Rayalaseema Ragi Sangati",
  "Andhra Punugulu",
  "Andhra Garelu",
  "Ulli Garelu",
  "Minapa Garelu",
  "Palli Chutney",
  "Allam Pachadi",
  "Gongura Pachadi",
  "Avakaya Pickle",
  "Andhra Chicken Pickle",
  "Mirchi Bajji",
  "Onion Pakoda",
  "Ulavacharu",
  "Andhra Chicken Fry",
  "Guntur Chicken Fry",
  "Royyala Iguru",
  "Gongura Chicken",
  "Gongura Mutton",
  "Natu Kodi Pulusu",
  "Andhra Fish Pulusu",
  "Andhra Veg Meals",
  "Andhra Non Veg Meals",
  "Ragi Sangati & Natu Kodi",
]);

// CORPORATE EVENTS

addItems("Corporate Events", "Event Catering Packages", [
  "Corporate Breakfast Package",
  "Corporate Lunch Package",
  "Corporate Dinner Package",
  "Office Tea & Coffee Package",
  "Meeting Snacks Package",
  "Conference Food Package",
  "Training Session Refreshments",
  "Corporate Birthday Celebration",
  "Employee Appreciation Food Package",
  "Festival Celebration Food Package",
  "Corporate High Tea Package",
  "Fresh Juice Counter Package",
  "Live Chaat Counter Package",
  "Live Dosa Counter Package",
  "Corporate Event Custom Menu",
]);

// BULK FOOD ORDERS

addItems("Bulk Food Orders", "Bulk Food Packages", [
  "Bulk Breakfast Orders",
  "Bulk Idli & Vada Orders",
  "Bulk Dosa Orders",
  "Bulk Veg Meals",
  "Bulk Non Veg Meals",
  "Bulk Biryani Orders",
  "Bulk Chicken Snacks",
  "Bulk Veg Snacks",
  "Bulk Sprouts & Healthy Snacks",
  "Bulk Sandwich Orders",
  "Bulk Burger Orders",
  "Bulk Fresh Juice Orders",
  "Bulk Tea & Coffee Orders",
  "Bulk Bakery & Pastry Orders",
  "Bulk Birthday Party Food Orders",
  "Bulk Wedding Food Orders",
  "Bulk Festival Food Orders",
  "Custom Bulk Food Requirements",
]);
export const menuItems = catalogue;

export function searchMenuItems(query: string): MenuItem[] {
  const term = query.trim().toLowerCase();

  if (!term) return [];

  return menuItems.filter((item) => {
    const searchableText = [
      item.name,
      item.category,
      item.section,
      ...item.keywords,
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(term);
  });
}

export function getMenuItemsBySection(section: string): MenuItem[] {
  return menuItems.filter((item) => item.section === section);
}

export function getMenuItemsByCategory(category: string): MenuItem[] {
  return menuItems.filter((item) => item.category === category);
}