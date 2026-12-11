
import { ArrowUp, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#080b14] border-t border-white/10 px-6 py-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5">

        <p className="text-sm text-slate-500 text-center">
          © {new Date().getFullYear()} Chamika Oshani. All rights reserved.
        </p>

        <p className="flex items-center gap-2 text-sm text-slate-500">
          Designed & Built with
          <Heart size={15} className="text-violet-400" />
          using React
        </p>

        <a
          href="#home"
          aria-label="Back to top"
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-violet-400 transition-colors"
        >
          Back to Top <ArrowUp size={16} />
        </a>

      </div>
    </footer>
  );
}
