
import { LanguageSelector } from "./LanguageSelector";

export function Header() {
  return (
    <header className="w-full border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">

        {/* Logo */}
        <a
          href="/"
          className="text-2xl font-bold text-purple-700"
        >
          Skyjo
        </a>

        {/* Navigation */}
        <nav className="flex flex-wrap items-center gap-5">
          <a
            href="/"
            className="text-gray-700 transition hover:text-purple-700"
          >
            Home
          </a>

          <a
            href="/about"
            className="text-gray-700 transition hover:text-purple-700"
          >
            About
          </a>

          <a
            href="/leaderboard"
            className="text-gray-700 transition hover:text-purple-700"
          >
            Leaderboard
          </a>

          <a
            href="/profile"
            className="text-gray-700 transition hover:text-purple-700"
          >
            Profile
          </a>
        </nav>

        {/* Language selector */}
        <LanguageSelector />

      </div>
    </header>
  );
}