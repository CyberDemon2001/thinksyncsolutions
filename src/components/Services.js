"use client";
import { useState } from "react";
import { services } from "../data/services";
import * as Icons from "lucide-react";

export default function Services() {
  const [showAll, setShowAll] = useState(false);
  const visibleServices = showAll ? services : services.slice(0, 3);

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-gray-100" id="services">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-extrabold mb-14 text-gray-800">
          💡 Our Services
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {visibleServices.map((service, index) => {
            const Icon = Icons[service.icon] || Icons.Globe;
            return (
              <div
                key={index}
                className="group relative p-8 bg-white/70 backdrop-blur-xl border border-gray-200 rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="flex justify-center mb-6">
                  <div className="p-5 rounded-full bg-gradient-to-tr from-indigo-500 to-blue-500 text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-10 h-10" />
                  </div>
                </div>

                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>

                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full group-hover:w-2/3 transition-all duration-500"></div>
              </div>
            );
          })}
        </div>

        {services.length > 3 && (
          <div className="mt-12">
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-blue-500 text-white rounded-xl shadow-md hover:shadow-lg transition"
            >
              {showAll ? "Show Less" : "See More"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
