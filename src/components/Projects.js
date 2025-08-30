"use client";

import Link from "next/link";
import { projects } from "../data/projects";
import Image from "next/image";

export default function Projects() {
  // Only take first 3 projects for homepage preview
  const previewProjects = projects.slice(0, 3);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-4xl font-bold mb-6 text-gray-900">
          Featured Projects
        </h2>

        {/* Short Description */}
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          Explore some of our recent work in web, mobile, and enterprise
          solutions. Each project reflects our commitment to quality and
          innovation.
        </p>

        {/* Project Cards (Preview Only) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          {previewProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition"
            >
              {/* Image */}
              <div className="h-40 w-full overflow-hidden">
               <Image
                 src={project.image}
                 alt={project.title}
                 className="h-full w-full object-cover hover:scale-105 transition-transform duration-300"
               />
              </div>

              {/* Content (shortened) */}
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-500">{project.category}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <Link
          href="/projects"
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold shadow hover:bg-blue-700 transition"
        >
          View All Projects
        </Link>
      </div>
    </section>
  );
}
