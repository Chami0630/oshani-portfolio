
import { useState } from "react";
import { Menu, X, Code2 } from "lucide-react";
import { navigationLinks, profile } from "../../data/portfolio";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/[0.07] bg-[#080b14]/80 backdrop-blur-2xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2"
        >
          <div className="rounded-lg border border-purple-400/20 bg-purple-500/10 p-2">
            <Code2 className="text-purple-400" size={22} />
          </div>

          <span className="text-lg font-bold tracking-wide">
            {profile.firstName}
            <span className="text-cyan-400">.</span>
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navigationLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-gray-400 transition hover:text-cyan-400"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden rounded-lg border border-purple-400/30 px-5 py-2.5 text-sm font-semibold text-purple-300 transition hover:bg-purple-500/10 md:block"
        >
          Let's Talk
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-white md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        {menuOpen && (
          <div
            id="mobile-navigation"
            className="absolute left-0 top-full flex w-full flex-col gap-5 border-b border-white/10 bg-[#0c1020] p-6 shadow-xl md:hidden"
          >
            {navigationLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-gray-300 transition hover:text-cyan-400"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="font-semibold text-purple-300"
            >
              Let's Talk
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
