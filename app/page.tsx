export default function Home() {
  return (
    <main className="min-h-screen relative z-10">
      {/* Hero Section */}
      <section className="glass mx-auto max-w-3xl mt-16 flex flex-col items-center justify-center h-[60vh] text-center space-y-6 p-10 rounded-xl">
        <h1 className="text-4xl font-bold">Welcome to HFlix 🎬</h1>
        <p className="text-muted-foreground max-w-md">
          Stream your favorite shows and movies anytime, anywhere.
        </p>
        <button className="px-6 py-3 bg-accent text-white font-semibold rounded-md hover:opacity-90 transition">
          Get Started
        </button>
      </section>

      {/* Card Row */}
      <section className="px-8 py-12">
        <h2 className="text-2xl font-semibold mb-4">Trending Now</h2>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="card glass w-48 h-64 flex items-center justify-center rounded-xl"
            >
              <span className="text-muted-foreground">Movie {i + 1}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
