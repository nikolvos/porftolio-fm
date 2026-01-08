import { OrganicBackground } from "./OrganicBackground";

export function NewProjectsSection() {
  const projects = [
    {
      title: "Lorem ipsum dolor sit amet",
      description:
        "Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      year: "2025",
    },
    {
      title: "Ut enim ad minim veniam",
      description:
        "Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      year: "2025",
    },
    {
      title: "Duis aute irure dolor",
      description:
        "In reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      year: "2024",
    },
    {
      title: "Excepteur sint occaecat",
      description:
        "Cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
      year: "2024",
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen bg-orange-100 text-stone-700 p-10 w-full relative"
    >
      <OrganicBackground variant="black" />

      <div className="ml-auto mr-auto w-3/5 ">
        <h2 className="text-6xl mb-12">Projects</h2>

        <div className="space-y-8 max-w-3xl ">
          {projects.map((project, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-2xl group-hover:text-black transition-colors">
                  {project.title}
                </h3>
                <span className="text-sm opacity-60">{project.year}</span>
              </div>
              <p className="text-stone-700 leading-relaxed">
                {project.description}
              </p>
              <div className="h-px bg-orange-400 mt-6" />
            </div>
          ))}
        </div>

        <div className="mt-16">
          <a
            href="#"
            className="inline-block border-2 border-white px-8 py-3 rounded-full hover:bg-white hover:text-orange-600 transition-all"
          >
            View All Projects →
          </a>
        </div>
      </div>
    </section>
  );
}
