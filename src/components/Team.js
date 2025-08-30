"use client";

import Image from "next/image";
import { teamMembers } from "../data/team"; // array of team members

export default function Team() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white" id="team">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-14">
          Meet Our <span className="bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent">Team</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="bg-white/80 backdrop-blur-md shadow-lg rounded-2xl p-6 text-center border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transform transition-all duration-300"
            >
              {/* Profile Image */}
              <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-blue-100 shadow-md hover:scale-105 transition-transform duration-300">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={128}
                  height={128}
                  className="object-cover"
                />
              </div>

              {/* Name & Role */}
              <h3 className="text-2xl font-semibold">{member.name}</h3>
              <p className="text-indigo-600 font-medium">{member.role}</p>
              <p className="text-sm text-gray-500 italic mb-4">{member.specialty}</p>

              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed mb-5">
                {member.description}
              </p>

              {/* Skills */}
              <div className="flex flex-wrap justify-center gap-2 mb-6">
                {member.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="bg-gradient-to-r from-blue-50 to-indigo-50 text-indigo-700 text-xs px-3 py-1 rounded-full shadow-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Social Links */}
              <div className="flex justify-center space-x-4">
                {member.social.linkedin && (
                  <a
                    href={member.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-indigo-600 transition"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      className="w-6 h-6"
                    >
                      <path d="M19 0h-14c-2.76 0-5 
                      2.24-5 5v14c0 2.76 2.24 5 
                      5 5h14c2.76 0 5-2.24 
                      5-5v-14c0-2.76-2.24-5-5-5zm-11 
                      19h-3v-10h3v10zm-1.5-11.27c-.96 
                      0-1.73-.79-1.73-1.73s.77-1.73 
                      1.73-1.73c.95 0 1.73.79 
                      1.73 1.73s-.78 1.73-1.73 
                      1.73zm13.5 11.27h-3v-5.6c0-1.34-.03-3.07-1.87-3.07-1.87 
                      0-2.16 1.46-2.16 2.96v5.71h-3v-10h2.89v1.36h.04c.4-.75 
                      1.39-1.54 2.86-1.54 3.06 0 3.63 2.02 
                      3.63 4.65v5.53z" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
