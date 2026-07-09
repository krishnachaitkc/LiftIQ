import { Activity, Dumbbell, Utensils } from "lucide-react";

export default function Features() {
  return (
    <section className="bg-zinc-950 py-24 px-8">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-white text-center">
          Everything You Need
        </h2>

        <p className="text-zinc-400 text-center mt-5 text-lg">
          Built for people who want data-driven fitness.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-20">

          <div className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 hover:border-green-500 transition">
            <Dumbbell size={40} className="text-green-500 mb-6" />

            <h3 className="text-white text-2xl font-bold">
              Workout Tracking
            </h3>

            <p className="text-zinc-400 mt-4">
              Log workouts with sets, reps, weight, RPE and progressive overload.
            </p>
          </div>

          <div className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 hover:border-green-500 transition">
            <Utensils size={40} className="text-green-500 mb-6" />

            <h3 className="text-white text-2xl font-bold">
              Nutrition Intelligence
            </h3>

            <p className="text-zinc-400 mt-4">
              Simply type foods like "100g peanuts" and get estimated nutrition.
            </p>
          </div>

          <div className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 hover:border-green-500 transition">
            <Activity size={40} className="text-green-500 mb-6" />

            <h3 className="text-white text-2xl font-bold">
              Analytics Dashboard
            </h3>

            <p className="text-zinc-400 mt-4">
              Track progress using charts, trends and personal records.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}