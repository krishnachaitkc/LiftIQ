export default function Stats() {
  return (
    <section className="bg-zinc-950 py-24">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 text-center">

        <div>
          <h2 className="text-5xl font-bold text-green-500">10K+</h2>
          <p className="text-zinc-400 mt-3">Workout Sessions</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold text-green-500">95%</h2>
          <p className="text-zinc-400 mt-3">Goal Completion</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold text-green-500">500+</h2>
          <p className="text-zinc-400 mt-3">Exercises</p>
        </div>

        <div>
          <h2 className="text-5xl font-bold text-green-500">24/7</h2>
          <p className="text-zinc-400 mt-3">Analytics</p>
        </div>

      </div>
    </section>
  );
}