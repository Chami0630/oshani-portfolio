
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 py-24 bg-[#080b14]"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">

        {/* Profile Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative w-44 h-44 md:w-52 md:h-52 mx-auto mb-8"
        >
          {/* Gradient Glow */}
          <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-violet-600 via-purple-500 to-cyan-400 blur-xl opacity-40" />

          {/* Gradient Border */}
          <div className="relative w-full h-full rounded-full p-[4px] bg-gradient-to-br from-violet-500 via-purple-400 to-cyan-400">
            <img
  src="/images/profile/profile.jpeg"
  alt="Chamika Oshani - Profile"
  className="w-full h-full rounded-full object-cover object-center border-4 border-[#080b14]"
/>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-violet-400 font-medium mb-6 tracking-widest uppercase text-sm"
        >
          Welcome to my portfolio
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-5xl md:text-7xl font-bold leading-tight mb-6"
        >
          Hi, I'm{" "}
          <span className="gradient-text">Chamika Oshani</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-2xl md:text-3xl text-slate-300 mb-6"
        >
          Web Developer & IT Undergraduate
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed mb-10"
        >
          I build modern, user-friendly web applications and enjoy turning
          ideas into practical digital solutions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <a href="#projects" className="primary-button">
            Explore My Work <ArrowDown size={18} />
          </a>

          <a href="#contact" className="secondary-button">
            Contact Me
          </a>
        </motion.div>

      </div>
    </section>
  );
}
