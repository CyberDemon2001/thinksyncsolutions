import { Target, Eye, HeartHandshake, Lightbulb, ShieldCheck, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <section className="px-6 py-20 max-w-7xl mx-auto space-y-20">
      {/* Intro */}
      <div className="text-center space-y-6">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
          About <span className="text-blue-600">ThinkSync Solutions</span>
        </h1>
        <p className="text-gray-600 leading-relaxed max-w-3xl mx-auto text-lg">
          We specialize in building <span className="font-medium">scalable, secure, and future-ready</span>  
          digital solutions. From sleek websites to enterprise systems, our mission is to  
          help businesses grow with innovation at the core.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="grid md:grid-cols-2 gap-10">
        <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-sm hover:shadow-md transition">
          <Target className="text-blue-600 w-10 h-10 mb-4" />
          <h2 className="text-2xl font-semibold mb-3">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed">
            Empower businesses with cutting-edge digital solutions that simplify  
            operations, boost efficiency, and fuel growth — from startups to global enterprises.
          </p>
        </div>

        <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-sm hover:shadow-md transition">
          <Eye className="text-blue-600 w-10 h-10 mb-4" />
          <h2 className="text-2xl font-semibold mb-3">Our Vision</h2>
          <p className="text-gray-600 leading-relaxed">
            To be a global leader in digital transformation, known for creativity,  
            technical expertise, and a human-first approach to technology.
          </p>
        </div>
      </div>

      {/* Core Values */}
      <div>
        <h2 className="text-3xl font-bold text-center mb-12">Our Core Values</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            { icon: Lightbulb, title: "Innovation", desc: "We embrace new technologies to deliver modern solutions." },
            { icon: ShieldCheck, title: "Integrity", desc: "Honesty and transparency guide every project we take." },
            { icon: Users, title: "Collaboration", desc: "We believe in teamwork and building strong partnerships." },
            { icon: HeartHandshake, title: "Customer Focus", desc: "Our clients’ success defines our success." },
            { icon: ShieldCheck, title: "Quality", desc: "Every project undergoes rigorous testing and quality checks." },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="p-6 rounded-2xl bg-white shadow-sm border border-gray-100 hover:shadow-md transition"
            >
              <Icon className="text-blue-600 w-8 h-8 mb-4" />
              <h3 className="font-semibold text-lg mb-2">{title}</h3>
              <p className="text-gray-600 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl p-12 shadow-md">
        <h3 className="text-2xl md:text-3xl font-bold mb-4">Let’s Build the Future Together 🚀</h3>
        <p className="mb-8 max-w-2xl mx-auto text-lg text-blue-100">
          Whether you need a new website, mobile app, or enterprise platform,  
          <span className="font-semibold text-white"> ThinkSync Solutions </span>  
          is here to bring your ideas to life.
        </p>
        <a
          href="/contact"
          className="inline-block px-6 py-3 bg-white text-blue-700 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Contact Us
        </a>
      </div>
    </section>
  );
}
