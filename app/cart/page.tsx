
"use client";

import { useEffect, useState } from "react";
import { useCartStore } from "@/store/cartStore";

export default function CartPage() {
  const { items, updateQuantity, removeItem } = useCartStore();

  const [mounted, setMounted] = useState(false);

  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [people, setPeople] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [requirements, setRequirements] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const today = (() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  })();

  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  function submitQuote(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (items.length === 0) {
      alert("Please add menu items to your cart.");
      return;
    }

    if (!date || date < today) {
      alert("Please select today or a future event date.");
      return;
    }

    const formattedDate = new Date(
      `${date}T00:00:00`
    ).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

    const selectedItems = items
      .map(
        (item, index) =>
          `${String(index + 1).padStart(2, "0")}. ${item.name}\n     Category: ${item.category}\n     Quantity: ${item.quantity}`
      )
      .join("\n\n");

    const divider = "━━━━━━━━━━━━━━━━━━━━━━";

    const message = `
🟢 *SK FOODS*
*CORPORATE CATERING & FOOD SOLUTIONS*
Fresh Food • Trusted Service • Reliable Delivery

${divider}

📋 *QUOTATION REQUEST*

Dear SK Foods Team,

Please find below our quotation requirements.

${divider}

👤 *01. CUSTOMER DETAILS*

🏢 *Company:* ${company}
👨 *Contact Person:* ${name}
📱 *Mobile:* ${phone}
📧 *Email:* ${email || "Not provided"}

${divider}

📅 *02. EVENT / DELIVERY DETAILS*

👥 *Number of People:* ${people}
📆 *Event Date:* ${formattedDate}
📍 *Delivery Location:*
${location}

${divider}

🍽️ *03. SELECTED MENU ITEMS*

${selectedItems}

${divider}

📝 *04. ADDITIONAL REQUIREMENTS*

${requirements.trim() || "No additional requirements."}

${divider}

📊 *ORDER SUMMARY*

Total Menu Types: ${items.length}
Total Item Quantity: ${totalItems}

${divider}

💬 *QUOTATION REQUEST*

Please review the above requirements and share your best quotation, including delivery charges and applicable GST.

Thank you for choosing SK Foods!

*SK FOODS*
📞 +91 96030 22970
📞 +91 96061 17074
📧 info@sk-foods.co.in
🌐 www.sk-foods.co.in

_Fresh Food. Trusted Service. Lasting Partnerships._
`;

    window.open(
      `https://wa.me/919603022970?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  }

  return (
    <main className="min-h-screen bg-green-50 px-4 py-16">
      <div className="mx-auto max-w-5xl">

        {/* Page Heading */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-green-800">
            Your Quotation Cart
          </h1>

          <p className="mt-3 text-gray-600">
            Review your selected items and request a customised quotation.
          </p>
        </div>

        {/* Selected Cart Items */}
        <section className="rounded-2xl bg-white p-6 shadow-lg md:p-8">

          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-green-800">
              Selected Menu Items
            </h2>

            <span className="rounded-full bg-green-100 px-4 py-2 font-semibold text-green-800">
              {totalItems} Items
            </span>
          </div>

          {items.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-lg text-gray-600">
                Your cart is currently empty.
              </p>

              <a
                href="/menu/special-snacks"
                className="mt-5 inline-block rounded-lg bg-green-700 px-6 py-3 font-bold text-white"
              >
                Explore Our Menu
              </a>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4"
                >
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800">
                      {item.name}
                    </h3>

                    <p className="text-sm text-green-700">
                      {item.category}
                    </p>
                  </div>

                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) =>
                      updateQuantity(
                        item.id,
                        Math.max(1, Number(e.target.value))
                      )
                    }
                    className="w-20 rounded-lg border p-2 text-center text-gray-800"
                  />

                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="rounded-lg bg-red-50 px-4 py-2 font-semibold text-red-600 hover:bg-red-100"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Quotation Form */}
        {items.length > 0 && (
          <form
            onSubmit={submitQuote}
            className="mt-8 space-y-5 rounded-2xl bg-white p-6 shadow-lg md:p-8"
          >
            <h2 className="text-2xl font-bold text-green-800">
              Request Your Quotation
            </h2>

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
                placeholder="Contact Person"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-lg border p-3 text-gray-800"
              />

              <input
                required
                type="tel"
                placeholder="Mobile Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="rounded-lg border p-3 text-gray-800"
              />

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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

              <div>
                <label className="mb-2 block font-semibold text-gray-700">
                  Event / Delivery Date
                </label>

                <input
                  required
                  type="date"
                  min={today}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-lg border p-3 text-gray-800"
                />

                <p className="mt-1 text-xs text-gray-500">
                  Past dates are not accepted.
                </p>
              </div>

            </div>

            <input
              required
              placeholder="Delivery Location / Office Address"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full rounded-lg border p-3 text-gray-800"
            />

            <textarea
              rows={4}
              placeholder="Additional requirements, food preferences or instructions"
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              className="w-full rounded-lg border p-3 text-gray-800"
            />

            <button
              type="submit"
              className="w-full rounded-xl bg-green-700 px-6 py-4 font-bold text-white hover:bg-green-800"
            >
              Submit Quotation Request on WhatsApp →
            </button>

            <p className="text-center text-xs text-gray-500">
              No prices displayed. Your quotation will be prepared by SK Foods.
              Your order is not confirmed until accepted by SK Foods.
            </p>

          </form>
        )}

      </div>
    </main>
  );
}