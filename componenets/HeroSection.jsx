export default function HeroSection() {
  return (
    <section
      className="h-[80vh] bg-cover bg-center flex items-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d')",
      }}
    >
      <div className="bg-black/60 w-full h-full flex items-center">
        <div className="text-white px-12 max-w-xl">

          <h1 className="text-5xl font-bold mb-4">
            Build Your Career With Experts
          </h1>
 
          <p className="text-lg mb-6">
            Learn modern technologies and get placement support
            from industry professionals.
          </p>

          <button className="bg-blue-600 px-6 py-3 rounded-lg text-lg hover:bg-blue-700 transition">
            Apply Now
          </button>

        </div>
      </div>
    </section>
  );
}