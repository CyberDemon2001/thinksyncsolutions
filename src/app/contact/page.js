import { MapPin, Mail, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <section className="p-12 max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
      {/* Contact Form */}
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
        <h1 className="text-3xl font-bold text-blue-600 mb-6">
          Get in Touch
        </h1>
        <form className="space-y-5">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <input
            type="text"
            placeholder="Phone Number"
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
          <textarea
            placeholder="Your Message"
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            rows="5"
          ></textarea>
          <button
            type="submit"
            className="w-full px-6 py-3 bg-blue-600 text-white font-medium rounded-lg shadow hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>
      </div>

      {/* Contact Info */}
      <div className="flex flex-col justify-center bg-gray-50 rounded-2xl shadow-inner p-8 border border-gray-200">
        <h2 className="text-2xl font-bold text-blue-600 mb-6">
          Contact Information
        </h2>
        <div className="space-y-4 text-gray-700">
          <p className="flex items-center gap-3">
            <MapPin className="text-blue-600" size={20} /> Moradabad, India
          </p>
          <p className="flex items-center gap-3">
            <Mail className="text-blue-600" size={20} /> team.thinksync.solutions@gmail.com
          </p>
          <p className="flex items-center gap-3">
            <Phone className="text-blue-600" size={20} /> +91 98765 43210
          </p>
        </div>
      </div>
    </section>
  );
}
