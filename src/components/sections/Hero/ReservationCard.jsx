const ReservationCard = () => {
  return (
    <div className="rounded-3xl border border-primary/30 bg-black/60 p-8 backdrop-blur-md">
      <h2 className="mb-6 text-center font-heading text-3xl font-bold text-white">
        Book a Table
      </h2>

      <form className="space-y-4">
        <input
          type="date"
          className="w-full rounded-lg border border-gray-700 bg-transparent p-3 text-white outline-none focus:border-primary"
        />

        <input
          type="time"
          className="w-full rounded-lg border border-gray-700 bg-transparent p-3 text-white outline-none focus:border-primary"
        />

        <input
          type="number"
          placeholder="Number of Guests"
          className="w-full rounded-lg border border-gray-700 bg-transparent p-3 text-white placeholder-gray-400 outline-none focus:border-primary"
        />

        <input
          type="text"
          placeholder="Your Name"
          className="w-full rounded-lg border border-gray-700 bg-transparent p-3 text-white placeholder-gray-400 outline-none focus:border-primary"
        />

        <input
          type="tel"
          placeholder="Phone Number"
          className="w-full rounded-lg border border-gray-700 bg-transparent p-3 text-white placeholder-gray-400 outline-none focus:border-primary"
        />

        <button
          type="submit"
          className="w-full rounded-xl bg-primary py-4 font-semibold text-black transition hover:scale-[1.02]"
        >
          Book Now
        </button>
      </form>
    </div>
  );
};

export default ReservationCard;