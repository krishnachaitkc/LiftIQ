export default function Navbar() {
  return (
    <nav className="w-full h-20 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between px-10">
      <h1 className="text-3xl font-bold text-green-500">
        LiftIQ
      </h1>

      <div className="flex items-center gap-8 text-white">
        <a href="/">Home</a>
        <a href="#">Features</a>
        <a href="#">About</a>
        <button className="bg-green-500 px-5 py-2 rounded-lg text-black font-semibold hover:bg-green-400 transition">
          Get Started
        </button>
      </div>
    </nav>
  );
}