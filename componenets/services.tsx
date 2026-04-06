// "use client";

// import Image from "next/image";

// export default function Services() {
//   const services = [
//     {
//       title: "IT Courses",
//       desc: "Learn industry-ready skills with expert-led courses.",
//       img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
//     },
//     {
//       title: "Career Counseling",
//       desc: "Get guidance to choose the right career path.",
//       img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
//     },
//     {
//       title: "Admission Counseling",
//       desc: "Get help with college admissions and applications.",
//       img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b",
//     },
//     {
//       title: "Overseas Education",
//       desc: "Study abroad with complete support and guidance.",
//       img: "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d",
//     },
//     {
//       title: "Internships",
//       desc: "Gain real-world experience with top companies.",
//       img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
//     },
//     {
//       title: "Digital Products",
//       desc: "Access tools and resources for your growth.",
//       img: "https://images.unsplash.com/photo-1518770660439-4636190af475",
//     },
//   ];

//   return (
//     <section className="px-6 md:px-16 py-12">
//       <h2 className="text-2xl md:text-4xl font-bold text-center mb-10">
//         Our Services
//       </h2>

//       <div className="grid md:grid-cols-3 gap-6">
//         {services.map((item, index) => (
//           <div
//             key={index}
//             className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
//           >
//             <Image
//               src={item.img}
//               alt={item.title}
//               width={400}
//               height={250}
//               className="w-full h-[250px] object-cover"
//             />

//             <div className="p-4">
//               <h3 className="text-lg font-semibold">{item.title}</h3>
//               <p className="text-gray-600 mt-2 text-sm">{item.desc}</p>

//               <button className="mt-4 text-blue-600 font-medium">
//                 Read More →
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }
"use client";

import Image from "next/image";

export default function Services() {
  const services = [
    {
      title: "IT Courses",
      desc: "Learn industry-ready skills with expert-led courses.",
      img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    },
    {
      title: "Career Counseling",
      desc: "Get guidance to choose the right career path.",
      img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    },
    {
      title: "Admission Counseling",
      desc: "Get help with college admissions and applications.",
      img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b",
    },
    {
      title: "Overseas Education",
      desc: "Study abroad with complete support and guidance.",
      img: "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d",
    },
    {
      title: "Internships",
      desc: "Gain real-world experience with top companies.",
      img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    },
    {
      title: "Digital Products",
      desc: "Access tools and resources for your growth.",
      img: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    },
  ];

  return (
    <section className="px-6 md:px-16 py-12">
      <h2 className="text-2xl md:text-4xl font-bold text-center mb-10">
        Our Services
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {services.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
          >
            <Image
              src={item.img}
              alt={item.title}
              width={400}
              height={250}
              className="w-full h-[250px] object-cover"
            />

            <div className="p-4">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-gray-600 mt-2 text-sm">{item.desc}</p>

              <button className="mt-4 text-blue-600 font-medium">
                Read More →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}