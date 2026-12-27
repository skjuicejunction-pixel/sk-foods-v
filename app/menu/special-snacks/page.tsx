
import MenuSearch from "@/app/components/MenuSearch";

export default function SpecialSnacksPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-green-50">
      <section className="bg-green-800 px-6 py-16 text-center text-white">
        <p className="font-semibold uppercase tracking-widest text-yellow-300">
          SK Foods Speciality
        </p>

        <h1 className="mt-3 text-4xl font-extrabold md:text-5xl">
          Special Snacks Menu
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-green-50">
          Explore our wide range of vegetarian and non-vegetarian
          snacks for corporate offices, meetings, parties and events.
        </p>

        <p className="mt-4 font-semibold text-yellow-300">
          No prices displayed · Customised bulk quotations available
        </p>
      </section>

      <MenuSearch />
    </main>
  );
}