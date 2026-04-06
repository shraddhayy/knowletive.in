"use client";

import Image from "next/image";

export default function ServicesSection() {
  const services = [
    {
      title: "IT Courses",
      description: "Learn industry-ready skills with our expert-led IT courses.",
      items: ["MERN Stack", "Data Analytics", "Data Science", "Full Stack Java"],
      img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
    },
    {
      title: "Career Counseling",
      description: "Get expert guidance to choose the right career path.",
      items: ["10th Students", "12th Students", "Graduation"],
      img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    },
    {
      title: "Admission Counseling",
      description: "We help you secure admission in top colleges.",
      items: ["Engineering", "Medical", "MBA", "BPharm"],
      img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b",
    },
    {
      title: "Overseas Education",
      description: "Study abroad with complete support and guidance.",
      items: ["Countries", "500+ Universities", "Visa Support"],
      img: "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d",
    },
    {
      title: "IT Internships",
      description: "Gain real-world experience with live projects.",
      items: ["Live Projects", "Certification", "Placement Support"],
      img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    },
    {
      title: "Digital Products",
      description: "Access high-quality digital learning resources.",
      items: ["Graphics Templates", "eBooks", "Video Courses"],
      img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    },
  ];

  return (
    <section className="py-12 px-6 md:px-16 bg-white">
      <h2 className="text-3xl font-bold text-center mb-10">
        Our Services
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
          >
            {/* IMAGE */}
            <Image
              src="/vercel.svg"
              alt="Vercel Logo"
              width={100}
              height={24}
              style={{ width: "auto", height: "auto" }}
          />

            <div className="p-5">
              {/* TITLE */}
              <h3 className="text-xl font-semibold mb-2">
                {service.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-gray-600 text-sm mb-3">
                {service.description}
              </p>

              {/* ITEMS */}
              <ul className="text-sm text-gray-700 mb-4">
                {service.items.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>

              {/* BUTTON */}
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Read More →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
