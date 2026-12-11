
import {
  FolderGit2,
  Code2,
  ExternalLink,
  Clock,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";

const projects = [
  {
    title: "NYC SmartDocs System",
    category: "Document Management System",
    description:
      "A document and file management system developed for the National Youth Corps, Wariyapola, to support office document handling and record management.",
    technologies: [
      "Laravel 12",
      "PHP",
      "MySQL",
      "Bootstrap",
      "JavaScript",
    ],
    status: "Development Completed – Awaiting Official Handover",
    image: "/images/projects/nyc-smartdocs.png",
  },
  {
    title: "SmartVolt Attendance Management System",
    category: "Attendance Management System",
    description:
      "A Laravel-based attendance management project developed as part of my software development portfolio.",
    technologies: [
      "Laravel 12",
      "PHP",
      "MySQL",
      "Dompdf",
      "QR Code",
    ],
    status: "Project developed – deployment status to be confirmed",
    image: "/images/projects/smartvolt .jpeg",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-alt section-padding">
      <div className="section-container">
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            title="Featured"
            highlight="Projects"
            description="A selection of software projects that demonstrate my learning and development experience."
          />
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-7">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.12}>
              <article className="glass-card project-card overflow-hidden h-full">
                <div className="relative aspect-video bg-[#111827] overflow-hidden">
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    className="w-full h-full object-cover"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />

                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-center text-slate-500">
                     
                      
                    </div>
                  </div>
                </div>

                <div className="p-6 md:p-8">
                  <p className="text-xs uppercase tracking-widest text-violet-400 mb-3">
                    {project.category}
                  </p>

                  <h3 className="text-xl md:text-2xl font-bold mb-4">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 leading-7 text-sm mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-3 py-2 rounded-md bg-white/5 border border-white/10 text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-start gap-2 text-xs text-slate-400 border-t border-white/10 pt-5">
                    {project.title === "NYC SmartDocs System" ? (
                      <Clock size={16} className="text-amber-400 shrink-0" />
                    ) : (
                      <Code2 size={16} className="text-violet-400 shrink-0" />
                    )}
                    <span>{project.status}</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="text-center text-xs text-slate-500 mt-8">
          Project screenshots and additional technical details can be added
          as verified materials become available.
        </p>
      </div>
    </section>
  );
}
