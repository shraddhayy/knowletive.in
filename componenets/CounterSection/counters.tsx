"use client";

export default function Counters() {
  const stats = [
    { number: "1000+", label: "Students" },
    { number: "500+", label: "Universities" },
    { number: "50+", label: "Courses" },
    { number: "10+", label: "Years Experience" },
  ];

  return (
    <section className="bg-gray-100 py-10 px-6 md:px-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {stats.map((item, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-600">
              {item.number}
            </h2>
            <p className="text-gray-600 mt-2">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}