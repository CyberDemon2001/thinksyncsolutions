export default function Hero() {
  return (
    <section className="relative h-[90vh] flex flex-col justify-center items-center text-center text-gray-900 px-6 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 -z-5">
        <img
          src="/bg1.png"
          alt="Background"
          className="w-full h-full object-cover"
        />
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-white/50" />
      </div>

      {/* Content */}
      <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
        Crafting Tomorrow’s <span className="text-blue-600">Web Experiences</span>
      </h1>

      <p className="text-lg md:text-xl mb-8 max-w-2xl text-gray-700">
        We build modern websites, apps, and cloud solutions that help your
        business grow.
      </p>

      <div className="flex flex-wrap justify-center gap-4">
        <a
          href="/projects"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium shadow hover:bg-blue-700 transition"
        >
          View Our Work
        </a>
        <a
          href="/contact"
          className="px-6 py-3 border border-gray-300 text-gray-800 rounded-lg font-medium hover:bg-gray-100 transition"
        >
          Get in Touch
        </a>
      </div>
    </section>
  );
}
