
import type { Metadata } from "next";
import MenuSearch from "@/app/components/MenuSearch";
import { menuCategories } from "@/app/data/menu";
import { notFound } from "next/navigation";

const categoryDescriptions: Record<string, string> = {
  breakfast:
    "Explore breakfast menus from SK Foods in Bengaluru, including idli, dosa, vada and other South Indian breakfast options.",

  "lunch-dinner":
    "Discover lunch and dinner food options from SK Foods for offices, corporate teams and bulk food orders in Bengaluru.",

  "special-snacks":
    "Explore delicious vegetarian and non-vegetarian snacks from SK Foods for offices, events and bulk orders in Bengaluru.",

  "andhra-specials":
    "Discover authentic Andhra food specialities from SK Foods, with delicious regional dishes for offices and events.",

  "healthy-snacks":
    "Explore boiled snacks, fresh sprouts, healthy bowls, salads and nutritious snacks from SK Foods in Bengaluru.",

  chaats:
    "Enjoy popular Indian street food and chaat varieties from SK Foods, including pani puri, bhel puri and more.",

  "sandwiches-burgers":
    "Explore sandwiches, burgers, rolls and wraps from SK Foods for office snacks, events and bulk orders.",

  bakery:
    "Discover pastries, bakery products and delicious treats from SK Foods for corporate events and celebrations.",

  "fresh-juices":
    "Explore fresh fruit juices, vegetable juices, milkshakes and smoothies from SK Foods in Bengaluru.",

  "mojitos-mocktails":
    "Discover refreshing mojitos, mocktails and iced tea varieties from SK Foods for events and corporate gatherings.",

  desserts:
    "Explore ice creams, kulfi, sundaes, falooda and delicious desserts from SK Foods.",

  "tea-coffee":
    "Discover tea, coffee, badam milk, buttermilk and refreshing beverages from SK Foods for offices and events.",

  "corporate-events":
    "Explore customised corporate breakfast, lunch, dinner, meeting snacks and event catering packages from SK Foods.",

  "bulk-food-orders":
    "Order bulk breakfast, meals, biryani, snacks, juices and customised food packages from SK Foods in Bengaluru.",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const category = menuCategories.find(
    (item) => item.slug === slug
  );

  if (!category) {
    return {
      title: "Menu Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const description =
    categoryDescriptions[slug] ??
    `Explore ${category.name} from SK Foods in Bengaluru. Add your food requirements to our quotation cart for a customised quotation.`;

  const pageTitle = `${category.name} in Bengaluru`;

  return {
    title: pageTitle,
    description,

    alternates: {
      canonical: `/menu/${slug}`,
    },

    keywords: [
      category.name,
      `${category.name} Bengaluru`,
      `${category.name} Bangalore`,
      "SK Foods",
      "Corporate Food Services",
      "Food Catering Bengaluru",
    ],

    openGraph: {
      title: `${pageTitle} | SK Foods`,
      description,
      url: `https://sk-foods.co.in/menu/${slug}`,
      siteName: "SK Foods",
      locale: "en_IN",
      type: "website",
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function CategoryMenuPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const category = menuCategories.find(
    (item) => item.slug === slug
  );

  if (!category) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-green-50">
      <section className="bg-green-800 px-6 py-16 text-center text-white">
        <p className="font-semibold uppercase tracking-widest text-yellow-300">
          SK Foods Menu
        </p>

        <h1 className="mt-3 text-4xl font-extrabold md:text-5xl">
          {category.name}
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-green-50">
          Explore our delicious {category.name} collection.
          Add your requirements to the quotation cart.
        </p>

        <p className="mt-4 font-semibold text-yellow-300">
          No prices displayed · Customised quotations available
        </p>
      </section>

      <MenuSearch
  key={category.slug}
  initialCategory={category.name}
/>
    </main>
  );
}
