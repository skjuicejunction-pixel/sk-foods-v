
"use client";

import { useEffect, useState, type FormEvent } from "react";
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

  // Get today's date in local time
  const today = (() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  })();

  // Calculate total quantity
  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Submit quotation request
  function submitQuote(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (items.length === 0) {
      alert("Please add menu items to your cart.");
      return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!/^[A-Za-z ]{1,60}$/.test(name.trim())) {
      alert("Please enter a valid contact person name using letters only.");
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
          `${String(index + 1).padStart(2, "0")}. ${item.name}\n   Category: ${item.category}\n   Quantity: ${item.quantity}`
      )
      .join("\n\n");

    const divider = "━━━━━━━━━━━━━━━━━━━━━━";

    const message = `
🟢 *SK FOODS*
*CORPORATE CATERING & FOOD SOLUTIONS*
Fresh Food • Trusted Service • Reliable Delivery

${divider}

*QUOTATION REQUEST*

Dear SK Foods Team,

We would like to request a quotation for the following requirements. Please review the details below and share your best quotation.

${divider}

👤 *01. CUSTOMER DETAILS*

🏢 *Company:* ${company.trim()}
👨 *Contact Person:* ${name.trim()}
📱 *Mobile:* ${phone}
📧 *Email:* ${email.trim() || "Not provided"}

${divider}

📅 *02. EVENT / DELIVERY DETAILS*

👥 *Number of People:* ${people}
📆 *Event Date:* ${formattedDate}
📍 *Delivery Location:*
${location.trim()}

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

*QUOTATION REQUEST*

Kindly share your best quotation, including delivery charges and applicable GST.

Thank you for considering SK Foods. We look forward to your response.

*SK FOODS*
📞 +91 96030 22970
📞 +91 96061 17074
📧 info@sk-foods.co.in
🌐 https://sk-foods.co.in

_Fresh Food. Trusted Service. Lasting Partnerships._
`;

    window.open(
      `https://wa.me/919603022970?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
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
          <div className="mb-6 flex items-center justify-between gap-3">
            <h2 className="text-2xl font-bold text-green-800">
              Selected Menu Items
            </h2>

            <span className="shrink-0 rounded-full bg-green-100 px-4 py-2 font-semibold text-green-800">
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
                  className="flex flex-col gap-4 rounded-xl border border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  {/* Product Details */}
                  <div className="min-w-0 flex-1">
                    <h3 className="break-words font-bold text-gray-800">
                      {item.name}
                    </h3>

                    <p className="text-sm text-green-700">
                      {item.category}
                    </p>
                  </div>

                  {/* Quantity and Remove Buttons */}
                  <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end sm:gap-3">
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
                      aria-label={`Quantity for ${item.name}`}
                      className="w-20 shrink-0 rounded-lg border border-gray-300 p-2 text-center text-gray-800 sm:w-24"
                    />

                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="min-w-[104px] shrink-0 rounded-lg bg-red-50 px-4 py-2 font-semibold text-red-600 hover:bg-red-100 sm:min-w-[112px]"
                    >
                      Remove
                    </button>
                  </div>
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

              {/* Company Name */}
              <input
                required
                type="text"
                placeholder="Company Name"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="rounded-lg border p-3 text-gray-800"
              />

              {/* Contact Person */}
              <input
                required
                type="text"
                placeholder="Contact Person"
                value={name}
                maxLength={60}
                pattern="[A-Za-z ]+"
                title="Please enter letters and spaces only."
                onChange={(e) =>
                  setName(
                    e.target.value.replace(/[^a-zA-Z ]/g, "")
                  )
                }
                className="rounded-lg border p-3 text-gray-800"
              />

              {/* Mobile Number */}
              <div>
                <input
                  required
                  type="tel"
                  inputMode="numeric"
                  placeholder="10-Digit Mobile Number"
                  value={phone}
                  maxLength={10}
                  minLength={10}
                  pattern="[0-9]{10}"
                  title="Please enter exactly 10 digits."
                  onChange={(e) =>
                    setPhone(
                      e.target.value.replace(/\D/g, "").slice(0, 10)
                    )
                  }
                  className="w-full rounded-lg border p-3 text-gray-800"
                />

                <p className="mt-1 text-xs text-gray-500">
                  Enter exactly 10 digits.
                </p>
              </div>

              {/* Email */}
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-lg border p-3 text-gray-800"
              />

              {/* Number of People */}
              <input
                required
                type="number"
                min="1"
                placeholder="Number of People"
                value={people}
                onChange={(e) => setPeople(e.target.value)}
                className="rounded-lg border p-3 text-gray-800"
              />

              {/* Event Date */}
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

            {/* Delivery Location */}
            <input
              required
              type="text"
              placeholder="Delivery Location / Office Address"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full rounded-lg border p-3 text-gray-800"
            />

            {/* Additional Requirements */}
            <textarea
              rows={4}
              placeholder="Additional requirements, food preferences or instructions"
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              className="w-full rounded-lg border p-3 text-gray-800"
            />

            {/* Submit */}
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
