
import { Code2 } from "lucide-react";
import { profile } from "../../data/portfolio";

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080b14] px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <a href="#home" className="flex items-center gap-2">
          <Code2 className="text-purple-400" size={22} />
          <span className="font-bold">
            {profile.firstName}.
          </span>
        </a>

        <p className="text-center text-sm text-gray-500">
          © {new Date().getFullYear()} {profile.name}.
          All rights reserved.
        </p>

        <a
          href="#home"
          className="text-sm text-cyan-400 hover:text-purple-400"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

export default Footer;
