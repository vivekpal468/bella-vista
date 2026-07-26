const HeroContent = () => {
  return (
    <div className="flex flex-col justify-center text-white">
      <p className="mb-3 text-lg font-medium text-primary">
        Welcome to
      </p>

      <h1 className="mb-6 font-heading text-5xl font-bold leading-tight md:text-7xl">
        Bella Vista
        <br />
        Restaurant
      </h1>

      <p className="mb-8 max-w-xl text-lg leading-8 text-gray-300">
        Experience fine dining with fresh ingredients,
        unforgettable flavours, and a warm atmosphere.
      </p>

      <div className="flex flex-wrap gap-4">
        <button className="rounded-xl bg-primary px-8 py-4 font-semibold text-black transition hover:scale-105">
          Book a Table
        </button>

        <button className="rounded-xl border border-primary px-8 py-4 font-semibold text-primary transition hover:bg-primary hover:text-black">
          Explore Menu
        </button>
      </div>
    </div>
  );
};

export default HeroContent;