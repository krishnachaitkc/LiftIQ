export default function Sidebar() {
  return (
    <aside className="w-64 bg-zinc-900 border-r border-zinc-800 text-white p-6">
      <h2 className="text-2xl font-bold text-green-500 mb-8">
        LiftIQ
      </h2>

      <div className="space-y-4">
        <p>Dashboard</p>
        <p>Workout</p>
        <p>Nutrition</p>
        <p>Analytics</p>
        <p>Profile</p>
      </div>
    </aside>
  );
}