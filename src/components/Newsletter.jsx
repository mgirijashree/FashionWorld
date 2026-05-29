function Newsletter() {
  return (
    <section className="py-10 text-center px-4">
      <h1 className="text-3xl md:text-5xl font-bold">
        Subscribe to Our Newsletter
      </h1>

      <p className="text-gray-500 text-lg md:text-xl mt-4">
        Be the first to know about new collections and exclusive offers
      </p>

      {/* Responsive Container: Stacked on mobile, side-by-side on md+ */}
      <div className="mt-10 flex flex-col md:flex-row justify-center gap-4 md:gap-0">
        <input
          type="email"
          placeholder="Enter your email"
          // w-full on small, max-w-lg (or similar) on medium
          className="w-full md:w-[500px] border border-gray-300 px-5 py-3 md:py-4 text-lg md:text-xl outline-none"
        />

        <button className="bg-red-400 hover:bg-red-500 text-white px-8 py-3 md:py-0 text-xl md:text-2xl">
          Subscribe
        </button>
      </div>
    </section>
  );
}

export default Newsletter;