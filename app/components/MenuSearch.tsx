
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  menuItems,
  menuCategories,
  searchMenuItems,
} from "@/app/data/menu";
import { useCartStore } from "@/store/cartStore";

export default function MenuSearch({
  initialCategory = "All Menus",
}: {
  initialCategory?: string;
}) {
  const pathname = usePathname();

  // Detect category from the current URL
  const routeSlug = pathname.split("/").filter(Boolean).pop();

  const routeCategory = menuCategories.find(
    (category) => category.slug === routeSlug
  )?.name;

  const selectedCategory = routeCategory || initialCategory;

  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(selectedCategory);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [visibleCount, setVisibleCount] = useState(24);

  const addItem = useCartStore((state) => state.addItem);
  const cartItems = useCartStore((state) => state.items);

  // Update selected category when the URL changes
  useEffect(() => {
    setActiveCategory(selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    setVisibleCount(24);
  }, [query, activeCategory]);

  // Filter menu items by search and category
  const results = useMemo(() => {
    let filtered = query.trim()
      ? searchMenuItems(query)
      : menuItems;

    if (activeCategory !== "All Menus") {
      filtered = filtered.filter(
        (item) => item.section === activeCategory
      );
    }

    return filtered;
  }, [query, activeCategory]);

  const visibleItems = results.slice(0, visibleCount);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  function addToCart(item: (typeof menuItems)[number]) {
    const quantity = quantities[item.id] || 1;

    addItem({
      id: item.id,
      name: item.name,
      category: item.category,
      quantity,
    });

    setQuantities((previous) => ({
      ...previous,
      [item.id]: 1,
    }));
  }

  return (
    <section className="py-12">
      <div className="mx-auto max-w-7xl px-4">

        <div className="mb-8 text-center">
          <h2 className="text-3xl font-extrabold text-green-800 md:text-4xl">
            Explore Our Food Menu
          </h2>

          <p className="mt-3 text-gray-600">
            Search our complete food menu and add your requirements
            to one quotation cart.
          </p>
        </div>

        <div className="sticky top-20 z-20 rounded-2xl bg-white p-4 shadow-lg">

          <div className="flex items-center gap-3 rounded-xl border border-gray-300 px-4 py-3">
            <span className="text-xl">🔍</span>

            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Bonda, Chicken 65, Orange Juice..."
              className="w-full bg-transparent text-gray-800 outline-none"
            />

            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="font-semibold text-green-700"
              >
                Clear
              </button>
            )}
          </div>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-2">

            <button
              type="button"
              onClick={() => setActiveCategory("All Menus")}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold ${
                activeCategory === "All Menus"
                  ? "bg-green-700 text-white"
                  : "bg-green-50 text-green-800"
              }`}
            >
              All Menus
            </button>

            {menuCategories.map((category) => (
              <button
                type="button"
                key={category.slug}
                onClick={() => setActiveCategory(category.name)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold ${
                  activeCategory === category.name
                    ? "bg-green-700 text-white"
                    : "bg-green-50 text-green-800"
                }`}
              >
                {category.name}
              </button>
            ))}

          </div>
        </div>

        <div className="mb-5 mt-8 flex items-center justify-between gap-3">

          <p className="font-semibold text-gray-700">
            {results.length} menu items found
          </p>

          <Link
            href="/cart"
            className="rounded-full bg-green-700 px-5 py-2 text-sm font-bold text-white shadow hover:bg-green-800"
          >
            View Cart ({cartCount}) →
          </Link>

        </div>

        {results.length === 0 ? (

          <div className="rounded-2xl bg-gray-50 p-10 text-center">

            <h3 className="text-xl font-bold text-gray-800">
              Item not found?
            </h3>

            <p className="mt-2 text-gray-600">
              Tell us what you need. SK Foods will try to arrange
              your requested food item.
            </p>

            <button
              type="button"
              onClick={() => {
                const message = `Hello SK Foods, I am looking for: ${query}`;

                window.open(
                  `https://wa.me/919603022970?text=${encodeURIComponent(message)}`,
                  "_blank"
                );
              }}
              className="mt-5 rounded-xl bg-green-700 px-6 py-3 font-bold text-white"
            >
              Request Custom Food Item
            </button>

          </div>

        ) : (

          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

              {visibleItems.map((item) => {
                const cartItem = cartItems.find(
                  (cart) => cart.id === item.id
                );

                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:shadow-lg"
                  >

                    <div className="flex items-start justify-between gap-2">

                      <div>
                        <h3 className="font-bold text-gray-800">
                          {item.name}
                        </h3>

                        <p className="mt-1 text-xs text-green-700">
                          {item.section} · {item.category}
                        </p>
                      </div>

                      {cartItem && (
                        <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-bold text-green-800">
                          In Cart: {cartItem.quantity}
                        </span>
                      )}

                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3">

                      <input
                        type="number"
                        min="1"
                        value={quantities[item.id] ?? 1}
                        onChange={(e) =>
                          setQuantities((previous) => ({
                            ...previous,
                            [item.id]: Math.max(
                              1,
                              Number(e.target.value) || 1
                            ),
                          }))
                        }
                        className="w-20 rounded-lg border border-gray-300 p-2 text-center text-gray-800"
                      />

                      <button
                        type="button"
                        onClick={() => addToCart(item)}
                        className="rounded-lg bg-green-700 px-4 py-2 font-semibold text-white hover:bg-green-800"
                      >
                        + Add to Cart
                      </button>

                    </div>
                  </div>
                );
              })}

            </div>

            {results.length > visibleCount && (
              <div className="mt-8 text-center">

                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount((previous) => previous + 24)
                  }
                  className="rounded-xl bg-green-700 px-8 py-3 font-bold text-white shadow-md hover:bg-green-800"
                >
                  Show More Items (
                  {Math.min(24, results.length - visibleCount)} more)
                </button>

              </div>
            )}

          </>
        )}

        <p className="mt-8 text-center text-sm text-gray-500">
          No prices displayed. Final quotation will be prepared by SK Foods.
        </p>

      </div>
    </section>
  );
}
