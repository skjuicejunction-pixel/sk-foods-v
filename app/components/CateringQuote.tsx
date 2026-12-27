
"use client";

import { useState } from "react";

const menu = {
  Breakfast: [
    "Idli",
    "Medu Vada",
    "Plain Dosa",
    "Masala Dosa",
    "Pesarattu",
    "Pongal",
    "Upma",
    "Poori",
    "Chapati",
    "Paratha",
  ],
  "Veg Meals & Lunch": [
    "South Indian Veg Meals",
    "Andhra Meals",
    "Mini Meals",
    "Executive Meals",
    "Rice",
    "Dal",
    "Sambar",
    "Rasam",
    "Vegetable Curry",
    "Curd Rice",
  ],
  "Non-Veg Meals": [
    "Chicken Meals",
    "Chicken Biryani",
    "Egg Biryani",
    "Chicken Curry",
    "Fish Meals",
    "Mutton Biryani",
  ],
  "Snacks & Fast Food": [
    "Samosa",
    "Veg Puff",
    "Egg Puff",
    "Sandwich",
    "Veg Burger",
    "French Fries",
    "Cutlet",
    "Spring Roll",
  ],
  "Chaats & Street Food": [
    "Pani Puri",
    "Bhel Puri",
    "Dahi Puri",
    "Sev Puri",
    "Masala Puri",
    "Vada Pav",
    "Punugulu",
  ],
  "Healthy Snacks & Sprouts": [
    "Boiled Channa",
    "Boiled Peanuts",
    "Channa Sprouts",
    "Green Gram Sprouts",
    "Peanut Masala",
    "Corn Masala",
    "Chennai Masala",
    "Fresh Sprouts Salad",
    "Fruit Cups",
  ],
  "Fresh Juices & Beverages": [
    "Mosambi Juice",
    "Orange Juice",
    "Watermelon Juice",
    "Pomegranate Juice",
    "Pineapple Juice",
    "Mixed Fruit Juice",
    "Mango Juice",
    "Lemon Mint Juice",
    "Mojito",
    "Mocktails",
    "Milkshakes",
    "Tea",
    "Coffee",
    "Buttermilk",
  ],
  "Bakery & Desserts": [
    "Veg Sandwich",
    "Chocolate Pastry",
    "Black Forest Pastry",
    "Cup Cakes",
    "Brownies",
    "Donuts",
    "Cookies",
    "Birthday Cakes",
    "Ice Cream",
  ],
};

export default function CateringQuote() {
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [people, setPeople] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [requirements, setRequirements] = useState("");

  const selectedCount = Object.keys(selected).length;

  function updateItem(item: string, quantity: number) {
    setSelected((previous) => {
      const updated = { ...previous };

      if (quantity <= 0) {
        delete updated[item];
      } else {
        updated[item] = quantity;
      }

      return updated;
    });
  }

  function submitQuote(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (selectedCount === 0) {
      alert("Please select at least one menu item.");
      return;
    }

    const items = Object.entries(selected)
      .map(([item, quantity]) => `${item} - ${quantity}`)
      .join("\n");

    const message = `
SK FOODS - CORPORATE CATERING QUOTE REQUEST

Company: ${company}
Contact Person: ${name}
Phone: ${phone}
Number of People: ${people}
Event / Delivery Date: ${date}
Delivery Location: ${location}

SELECTED MENU ITEMS:
${items}

Additional Requirements:
${requirements}

Please share your quotation.

Thank you.
`;

    window.open(
      `https://wa.me/919603022970?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  }

  return (
    <section className="mt-16 rounded-2xl bg-white p-6 shadow-lg md:p-10">
      <div className="text-center">
        <p className="font-semibold uppercase tracking-widest text-green-700">
          SK Foods Catering Menu
        </p>

        <h2 className="mt-3 text-3xl font-extrabold text-green-800 md:text-4xl">
          Select Your Food Requirements
        </h2>

        <p className="mt-4 text-gray-600">
          Explore our menu, select the items you need and request
          a customised quotation from SK Foods.
        </p>

        <p className="mt-3 text-sm font-semibold text-green-700">
          No prices displayed. Final quotation will be shared by SK Foods.
        </p>
      </div>

      <div className="mt-8 rounded-xl bg-green-50 p-4 text-center">
        <span className="font-bold text-green-800">
          Selected Items: {selectedCount}
        </span>
      </div>

      <div className="mt-8 space-y-8">
        {Object.entries(menu).map(([category, items]) => (
          <div key={category}>
            <h3 className="mb-4 border-b-2 border-green-100 pb-3 text-xl font-bold text-green-800">
              {category}
            </h3>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 p-3 hover:border-green-500"
                >
                  <label
                    htmlFor={item}
                    className="flex-1 text-sm font-medium text-gray-700"
                  >
                    {item}
                  </label>

                  <input
                    id={item}
                    type="number"
                    min="0"
                    placeholder="Qty"
                    value={selected[item] ?? ""}
                    onChange={(e) =>
                      updateItem(item, Number(e.target.value))
                    }
                    className="w-20 rounded-lg border border-gray-300 p-2 text-center text-sm text-gray-800 outline-none focus:border-green-600"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={submitQuote} className="mt-12 space-y-5">
        <h3 className="text-2xl font-bold text-green-800">
          Request Your Quotation
        </h3>

        <div className="grid gap-5 md:grid-cols-2">
          <input
            required
            placeholder="Company Name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="rounded-lg border p-3 text-gray-800"
          />

          <input
            required
            placeholder="Contact Person Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-lg border p-3 text-gray-800"
          />

          <input
            required
            type="tel"
            placeholder="Contact Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="rounded-lg border p-3 text-gray-800"
          />

          <input
            required
            type="number"
            min="1"
            placeholder="Number of People"
            value={people}
            onChange={(e) => setPeople(e.target.value)}
            className="rounded-lg border p-3 text-gray-800"
          />

          <input
            required
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-lg border p-3 text-gray-800"
          />

          <input
            required
            placeholder="Delivery Location / Office Address"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="rounded-lg border p-3 text-gray-800"
          />
        </div>

        <textarea
          rows={4}
          placeholder="Additional requirements, dietary preferences or instructions"
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
          className="w-full rounded-lg border p-3 text-gray-800"
        />

        <button
          type="submit"
          className="w-full rounded-xl bg-green-700 px-6 py-4 font-bold text-white transition hover:bg-green-800"
        >
          Request a Quote on WhatsApp →
        </button>

        <p className="text-center text-xs text-gray-500">
          Your selected items and requirements will be shared with SK Foods
          through WhatsApp. No order is confirmed until SK Foods accepts it.
        </p>
      </form>
    </section>
  );
}
