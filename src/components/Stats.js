"use client";
import * as Icons from "lucide-react";
import { stats } from "../data/stats";

export default function Stats() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-12">
          🚀 Our Performance Stats
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {stats.map((stat, index) => {
            const Icon = Icons[stat.icon] || Icons.Star;
            return (
              <div
                key={index}
                className="p-6 bg-white rounded-2xl shadow-md hover:shadow-lg transition"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-full bg-gradient-to-tr from-indigo-500 to-blue-500 text-white shadow-lg">
                    <Icon className="w-8 h-8" />
                  </div>
                </div>
                <h3 className="text-2xl font-extrabold text-gray-900">
                  {stat.number}
                </h3>
                <p className="text-gray-600 mt-1">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
