
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import CateringQuote from "../../components/CateringQuote";

const services = {
  "corporate-catering": {
    title: "Corporate Catering Services in Bengaluru",
    heading: "Corporate Catering",
    description:
      "SK Foods provides corporate catering solutions for offices, meetings, corporate events and employee gatherings across Bengaluru.",
    image: "/corporate-meals.jpg",
    items: [
      "Daily corporate meal services",
      "Breakfast, lunch and dinner arrangements",
      "Corporate meetings and event catering",
      "Bulk food orders",
      "Customized food packages",
    ],
  },

  "pantry-management": {
    title: "Corporate Pantry Management in Bengaluru",
    heading: "Pantry Management",
    description:
      "Reliable workplace pantry support with tea, coffee, beverages, snacks and pantry operations for corporate offices.",
    image: "/about-cafeteria.jpg",
    items: [
      "Office tea and coffee services",
      "Pantry staff and daily operations",
      "Snacks and beverage supplies",
      "Pantry inventory management",
      "Workplace refreshment solutions",
    ],
  },

  "corporate-cafeteria": {
    title: "Corporate Cafeteria Services in Bengaluru",
    heading: "Corporate Cafeteria",
    description:
      "SK Foods supports corporate cafeteria operations with fresh food, organized service and workplace dining solutions.",
    image: "/about-cafeteria.jpg",
    items: [
      "Cafeteria food services",
      "Breakfast and lunch counters",
      "Employee dining solutions",
      "Fresh food and beverage counters",
      "Cafeteria operations support",
    ],
  },

  "fresh-juice": {
    title: "Fresh Juice and Beverage Counters in Bengaluru",
    heading: "Fresh Juice & Beverages",
    description:
      "Enjoy fresh juices, fruit cups, refreshing beverages and delicious drink options for corporate workplaces and events.",
    image: "/fruit-counter.jpg",
    items: [
      "Fresh fruit juices",
      "Seasonal fruit cups",
      "Mojitos and mocktails",
      "Milkshakes and beverage options",
      "Corporate juice counters",
    ],
  },

  "healthy-snacks": {
    title: "Healthy Snacks and Sprouts in Bengaluru",
    heading: "Healthy Snacks & Sprouts",
    description:
      "Fresh sprouts, nutritious snacks and delicious food options for offices, workplace counters and corporate events.",
    image: "/fruit cups.jpg",
    items: [
      "Fresh sprouts and salads",
      "Boiled chana and peanuts",
      "Healthy snack varieties",
      "Corn and peanut masala",
      "Fresh fruit and snack options",
    ],
  },

  "tuck-shop": {
    title: "Corporate Tuck Shop Services in Bengaluru",
    heading: "Corporate Tuck Shop",
    description:
      "Convenient workplace tuck shop solutions offering snacks, beverages, bakery products and everyday food options.",
    image: "/juice-shop.jpg",
    items: [
      "Snacks and bakery products",
      "Sandwiches and chaats",
      "Fresh juices and beverages",
      "Daily food counter supplies",
      "Corporate tuck shop operations",
    ],
  },
};

type ServiceSlug = keyof typeof services;

export function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  if (!Object.hasOwn(services, slug)) {
    return { title: "Service Not Found | SK Foods" };
  }

  const service = services[slug as ServiceSlug];

  return {
    title: `${service.title} | SK Foods`,
    description: service.description,
    alternates: {
      canonical: `/services/${slug}`,
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!Object.hasOwn(services, slug)) {
    notFound();
  }

  const service = services[slug as ServiceSlug];

  return (
    <main className="min-h-screen bg-green-50">
      <header className="bg-green-800 py-5 text-center">
        <Link
          href="/"
          className="text-2xl font-extrabold text-white"
        >
          <span className="text-yellow-400">SK</span> Foods
        </Link>

        <p className="text-xs tracking-widest text-yellow-200">
          CORPORATE CATERING & FOOD SOLUTIONS
        </p>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <Link
          href="/#services"
          className="font-semibold text-green-700 hover:text-green-900"
        >
          ← Back to Services
        </Link>

        <div className="mt-8 grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="font-semibold uppercase tracking-widest text-green-700">
              SK Foods | Bengaluru
            </p>

            <h1 className="mt-4 text-4xl font-extrabold text-green-800 md:text-5xl">
              {service.heading}
            </h1>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              {service.description}
            </p>

            <a
              href="https://wa.me/919603022970?text=Hello%20SK%20Foods%2C%20I%20am%20interested%20in%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-lg bg-yellow-400 px-8 py-4 font-bold text-black transition hover:bg-yellow-300"
            >
              Enquire on WhatsApp
            </a>
          </div>

          <div className="relative h-80 overflow-hidden rounded-2xl shadow-xl">
            <Image
              src={service.image}
              alt={service.heading}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-16 rounded-2xl bg-white p-8 shadow-md">
          <h2 className="text-3xl font-bold text-green-800">
            What We Offer
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {service.items.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <span className="font-bold text-green-700">✓</span>
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Corporate Catering Menu and Quote Request */}
        {slug === "corporate-catering" && <CateringQuote />}

        <div className="mt-12 rounded-2xl bg-green-800 p-10 text-center">
          <h2 className="text-3xl font-bold text-white">
            Looking for Food Solutions for Your Business?
          </h2>

          <p className="mt-4 text-green-100">
            Contact SK Foods to discuss your requirements.
          </p>

          <a
            href="mailto:info@sk-foods.co.in"
            className="mt-6 inline-block rounded-lg bg-yellow-400 px-8 py-3 font-bold text-black hover:bg-yellow-300"
          >
            Send an Enquiry
          </a>
        </div>
      </section>

      <footer className="bg-green-950 px-6 py-6 text-center text-sm text-white">
        © 2026 SK Foods. All Rights Reserved.

        <p className="mt-2 text-green-200">
          info@sk-foods.co.in | +91 96030 22970
        </p>
      </footer>
    </main>
  );
}
