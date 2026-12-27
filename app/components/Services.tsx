
import Link from "next/link";

const menuCategories = [
  { name: "Breakfast", icon: "🍳", slug: "breakfast" },
  { name: "Lunch & Dinner", icon: "🍛", slug: "lunch-dinner" },
  { name: "Special Snacks", icon: "⭐", slug: "special-snacks" },
  { name: "Andhra Specials", icon: "🍚", slug: "andhra-specials" },
  { name: "Healthy Sprouts & Snacks", icon: "🌱", slug: "healthy-snacks" },
  { name: "Chaats", icon: "🥙", slug: "chaats" },
  { name: "Sandwiches & Burgers", icon: "🥪", slug: "sandwiches-burgers" },
  { name: "Pastries & Bakery", icon: "🧁", slug: "bakery" },
  { name: "Fresh Juices & Mocktails", icon: "🥤", slug: "juices-mocktails" },
  { name: "Tea & Coffee", icon: "☕", slug: "tea-coffee" },
  { name: "Corporate Events & Parties", icon: "🎉", slug: "corporate-events" },
  { name: "Birthday Events", icon: "🎂", slug: "birthday-events" },
];

const businessServices = [
  { name: "Tuck Shop Services", icon: "🏪", url: "/services/tuck-shop" },
  { name: "Pantry Management", icon: "☕", url: "/services/pantry-management" },
  { name: "Corporate Cafeteria", icon: "🍽️", url: "/services/corporate-cafeteria" },
  { name: "Bulk Food Orders", icon: "📦", url: "/menu/bulk-food-orders" },
];

const cardClass =
  "block rounded-2xl bg-white p-6 text-center shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl";

export default function Services() {
  return (
    <section
      id="services"
      className="bg-gradient-to-b from-white to-green-50 py-20"
    >
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center text-4xl font-bold text-green-700 md:text-5xl">
          Our Services & Menu
        </h2>

        <p className="mx-auto mb-12 mt-4 max-w-3xl text-center text-gray-600">
          Explore SK Foods' complete food menu and corporate food solutions.
          Select your favourite items and request a customised quotation.
        </p>

        <h3 className="mb-6 text-2xl font-bold text-green-800">
          Explore Our Food Menu
        </h3>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
          {menuCategories.map((category) => (
            <Link
              key={category.slug}
              href={`/menu/${category.slug}`}
              className={cardClass}
            >
              <div className="mb-4 text-4xl">{category.icon}</div>
              <h4 className="text-lg font-semibold text-green-700">
                {category.name}
              </h4>
              <p className="mt-3 text-sm text-gray-500">
                Explore Menu & Quote →
              </p>
            </Link>
          ))}
        </div>

        <h3 className="mb-6 mt-16 text-2xl font-bold text-green-800">
          Our Corporate Food Services
        </h3>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {businessServices.map((service) => (
            <Link
              key={service.name}
              href={service.url}
              className={cardClass}
            >
              <div className="mb-4 text-4xl">{service.icon}</div>
              <h4 className="text-lg font-semibold text-green-700">
                {service.name}
              </h4>
              <p className="mt-3 text-sm text-gray-500">
                Explore Service →
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}