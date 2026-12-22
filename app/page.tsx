const links = [
  { icon: "💼", title: "Portfolio", url: "example.com", href: "https://example.com" },
  { icon: "🐙", title: "GitHub", url: "github.com", href: "https://github.com" },
  { icon: "𝕏", title: "Twitter", url: "x.com", href: "https://x.com" },
  { icon: "▶️", title: "YouTube", url: "youtube.com", href: "https://youtube.com" },
  { icon: "✉️", title: "Email", url: "hello@example.com", href: "mailto:hello@example.com" },
];

export default function Home() {
  return (
    <main
      className="min-h-screen text-white"
      style={{ background: "linear-gradient(160deg, #0a0a0a 0%, #1a0a0c 55%, #2a0d12 100%)" }}
    >
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-up { opacity: 0; animation: fadeUp 0.6s ease forwards; }
      `}</style>

      <div className="mx-auto max-w-[480px] px-5 py-12">
        <section className="fade-up flex flex-col items-center text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#E50914] bg-neutral-900 text-2xl font-bold">
            YN
          </div>
          <h1 className="mt-4 text-2xl font-bold">Your Name</h1>
          <p className="mt-1 text-sm text-neutral-300">Vibe Coder ✨ | Building cool stuff with AI</p>
        </section>

        <section className="mt-8 flex flex-col gap-3">
          {links.map((link, i) => (
            <a
              key={link.title}
              href={link.href}
              className="fade-up flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition duration-200 hover:scale-105 hover:shadow-[0_0_20px_rgba(229,9,20,0.5)] active:scale-95"
              style={{ animationDelay: `${(i + 1) * 120}ms` }}
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E50914]/80 text-lg">
                {link.icon}
              </span>
              <span className="flex flex-col">
                <span className="font-semibold">{link.title}</span>
                <span className="text-sm text-neutral-300">{link.url}</span>
                <span className="mt-1 text-xs text-orange-300">🔥 100+ clicks</span>
              </span>
            </a>
          ))}
        </section>

        <footer className="mt-10 text-center text-xs text-neutral-400">Made with 💚 and vibes</footer>
      </div>
    </main>
  );
}