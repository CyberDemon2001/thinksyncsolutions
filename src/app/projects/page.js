"use client";

import { projects } from "../../data/projects";
import { ExternalLink } from "lucide-react";

export default function Projects() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-center mb-14 text-gray-800">
          🚀 Our Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white/70 backdrop-blur-lg border border-gray-200 shadow-md rounded-2xl overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              {/* Project Image */}
              <div className="h-52 w-full overflow-hidden relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transform hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>

              {/* Project Content */}
              <div className="p-6 flex flex-col justify-between h-72">
                <div>
                  <h3 className="text-xl font-bold text-gray-800">
                    {project.title}
                  </h3>
                  <p className="text-sm text-indigo-600 font-medium">
                    {project.category}
                  </p>
                  <p className="mt-3 text-gray-600 text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5">
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((t, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 text-xs bg-indigo-50 text-indigo-700 rounded-full font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Footer Section */}
                  <div className="flex items-center justify-between">
                    {project.stats && (
                      <span className="text-sm font-semibold text-gray-700">
                        {project.stats}
                      </span>
                    )}
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-indigo-600 font-medium hover:text-indigo-800 transition"
                    >
                      View <ExternalLink className="w-4 h-4 ml-1" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
