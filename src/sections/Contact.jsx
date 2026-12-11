
import { motion } from "motion/react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  ArrowUpRight,
} from "lucide-react";

import { FaGithub, FaLinkedinIn } from "react-icons/fa";

import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "chamikaoshani860@gmail.com",
    href: "mailto:chamikaoshani860@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+94 779084640",
    href: "tel:+94 779084640",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Kurunegala",
    href: null,
  },
];

const socialLinks = [
  {
    name: "GitHub",
    icon: FaGithub,
    href: "https://github.com/Chami0630",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedinIn,
    href: "https://www.linkedin.com/in/oshanivithanage/",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section-padding">
      <div className="container-custom">

        <Reveal>
          <SectionHeading
            eyebrow="GET IN TOUCH"
            title="Let's Work"
            highlight="Together"
            description="Have an opportunity or a project in mind? I'd love to hear from you."
          />
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12 mt-12">

          {/* Contact Information */}
          <Reveal>
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Contact Information
              </h3>

              <p className="text-slate-400 leading-relaxed mb-8">
                I am open to suitable job opportunities in web development
                and software engineering. Feel free to contact me.
              </p>

              <div className="space-y-5">
                {contactDetails.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-4"
                    >
                      <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                        <Icon className="text-purple-400" size={21} />
                      </div>

                      <div>
                        <p className="text-sm text-slate-500">
                          {item.label}
                        </p>

                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-slate-200 hover:text-purple-400 transition-colors"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-slate-200">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Social Links */}
              <div className="mt-10">
                <h4 className="text-white font-semibold mb-4">
                  Connect With Me
                </h4>

                <div className="flex gap-4">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;

                    return (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        title={social.name}
                        className="w-12 h-12 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:bg-purple-500/20 hover:border-purple-400/50 transition-all duration-300"
                      >
                        <Icon size={22} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact Card */}
          <Reveal delay={0.15}>
            <div className="glass-card p-8 rounded-2xl border border-white/10">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center mb-6">
                <Send size={25} className="text-white" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">
                Let's Start a Conversation
              </h3>

              <p className="text-slate-400 leading-relaxed mb-8">
                Whether you have a job opportunity, a project idea,
                or simply want to connect, my inbox is always open.
              </p>

              <a
                href="mailto:chamikaoshani860@gmail.com"
                className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-semibold hover:opacity-90 transition-opacity"
              >
                Send Me an Email
                <ArrowUpRight size={18} />
              </a>

              <div className="mt-10 pt-6 border-t border-white/10">
                <p className="text-sm text-slate-500">
                  Current Status
                </p>

                <div className="flex items-center gap-2 mt-2">
                  <span className="w-2 h-2 rounded-full bg-green-400" />
                  <span className="text-slate-300 text-sm">
                    Open to suitable job opportunities
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
