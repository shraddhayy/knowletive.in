"use client";

import Image from "next/image";
import {
  FaUserGraduate,
  FaBriefcase,
  FaChalkboardTeacher,
  FaRocket,
} from "react-icons/fa";

export default function Home() {
  return (
    <main className="bg-white text-gray-900">

      {/* HERO
      <section className="pt-28 pb-20 px-6 md:px-16 max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold">
            Build Your <span className="text-blue-600">Career</span> With Us
          </h1>

          <p className="mt-4 text-gray-600">
            Learn in-demand skills and get placed in top companies.
          </p>

          <div className="mt-6 flex gap-4">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
              Apply Now
            </button>
            <button className="border px-6 py-3 rounded-lg">
              Explore Courses
            </button>
          </div>
        </div>

        <img src="/hero.png" className="rounded-xl shadow-lg" />
      </section> */}

      {/* ================= HERO ================= */}
<section className="pt-28 pb-20 px-6 md:px-16 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

  {/* LEFT CONTENT */}
  <div>
    <h1 className="text-4xl md:text-5xl font-bold leading-tight">
      Build Your <span className="text-blue-600">Career</span> With Us
    </h1>

    <p className="mt-4 text-gray-600 text-lg">
      Learn in-demand skills, get expert mentorship, and land your dream job with confidence.
    </p>

    <div className="mt-6 flex gap-4 flex-wrap">
      <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
        Apply Now
      </button>

      <button className="border px-6 py-3 rounded-lg hover:bg-gray-100 transition">
        Explore Courses
      </button>
    </div>
  </div>

  {/* RIGHT IMAGE */}
  <div className="relative">
    <img
      src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
      alt="Students learning"
      className="rounded-2xl shadow-xl w-full h-[400px] object-cover"
    />

    {/* OPTIONAL SMALL CARD (premium look) */}
    <div className="absolute bottom-4 left-4 bg-white p-4 rounded-xl shadow-md">
      <p className="text-sm font-semibold text-gray-800">
        🎓 5000+ Students Trained
      </p>
    </div>
  </div>

</section>

{/* ================= WHAT WE OFFER (PREMIUM) ================= */}
<section className="py-20 px-6 md:px-16 bg-white">
  <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">
    Why We’re the Best Choice
  </h2>

  <div className="max-w-5xl mx-auto space-y-4">

    {[
      {
        title: "Crafting Unique Career Paths",
        desc: "We help you discover the best career path based on your strengths.",
      },
      {
        title: "Industry-Ready IT Training",
        desc: "Learn trending technologies with real-world projects.",
      },
      {
        title: "Strategic Career Growth Planning",
        desc: "We guide you step-by-step from learning to placement.",
      },
      {
        title: "Maximizing Job Opportunities",
        desc: "Get access to multiple placement opportunities and support.",
      },
    ].map((item, index) => (
      <div
        key={index}
        className={`flex items-center justify-between p-5 rounded-xl border transition ${
          index === 1
            ? "bg-black text-white shadow-lg"
            : "bg-gray-50 hover:bg-gray-100"
        }`}
      >
        <div>
          <h3 className="font-semibold text-lg">{item.title}</h3>
          <p
            className={`text-sm mt-1 ${
              index === 1 ? "text-gray-300" : "text-gray-600"
            }`}
          >
            {item.desc}
          </p>
        </div>

        {/* PLUS ICON */}
        <div
          className={`w-8 h-8 flex items-center justify-center rounded-full ${
            index === 1 ? "bg-white text-black" : "bg-white text-gray-700"
          }`}
        >
          +
        </div>
      </div>
    ))}

  </div>


  {/* ================= HIGHLIGHT CARD ================= */}
  <div className="max-w-5xl mx-auto mt-16">
    <div className="bg-black text-white rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6 shadow-xl">

      <img
        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
        className="w-full md:w-1/3 h-48 object-cover rounded-xl"
        alt="students"
      />

      <div>
        <h3 className="text-2xl font-bold mb-2">
          Digital Learning & Career Growth 🚀
        </h3>

        <p className="text-gray-300 mb-4">
          We combine expert mentorship, practical learning, and placement
          support to help you achieve your career goals faster.
        </p>

        <button className="bg-white text-black px-5 py-2 rounded-lg font-semibold hover:bg-gray-200">
          Explore More →
        </button>
      </div>

    </div>
  </div>
</section>

{/* ================= PROFESSIONAL DEVELOPMENT ================= */}
<section className="py-20 px-6 md:px-16 bg-gray-50">

  {/* HEADING */}
  <div className="text-center mb-14">
    <h2 className="text-3xl md:text-4xl font-bold">
      Professional Development Support 💼
    </h2>
    <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
      We don’t just teach — we prepare you for real-world success with complete career support.
    </p>
  </div>

  {/* TOP FEATURES */}
  <div className="grid md:grid-cols-4 gap-6 mb-16">

    {[
      {
        title: "Skill Development",
        desc: "Master in-demand technical and soft skills.",
      },
      {
        title: "Resume Building",
        desc: "Create ATS-friendly resumes and strong profiles.",
      },
      {
        title: "Interview Coaching",
        desc: "Prepare with mock interviews and expert tips.",
      },
      {
        title: "Networking Support",
        desc: "Connect with industry professionals & recruiters.",
      },
    ].map((item, i) => (
      <div
        key={i}
        className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition text-center"
      >
        <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
        <p className="text-gray-600 text-sm">{item.desc}</p>
      </div>
    ))}

  </div>

  {/* DETAILED SECTION */}
  <div className="grid md:grid-cols-2 gap-10 items-center">

    {/* IMAGE */}
    <img
      src="https://images.unsplash.com/photo-1552664730-d307ca884978"
      alt="career growth"
      className="rounded-xl shadow-lg"
    />

    {/* CONTENT */}
    <div>
      <h3 className="text-2xl font-bold mb-4">
        Complete Career Preparation 🚀
      </h3>

      <p className="text-gray-600 mb-4">
        Our professional development program ensures you are not just technically
        skilled but also industry-ready. From building a powerful resume to cracking
        interviews, we guide you at every step.
      </p>

      <ul className="space-y-3 text-gray-700">
        <li>✔ Hands-on skill development with real projects</li>
        <li>✔ Resume, LinkedIn & portfolio optimization</li>
        <li>✔ Mock interviews with expert feedback</li>
        <li>✔ Networking strategies to get referrals</li>
      </ul>

      <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
        Start Preparation →
      </button>
    </div>

  </div>

</section>

{/* ================= CTA ================= */}
<section className="py-20 px-6 md:px-16">
  <div className="max-w-6xl mx-auto bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-3xl p-10 md:p-16 text-center">

    <h2 className="text-3xl md:text-4xl font-bold mb-4">
      Start Your Career Journey Today 🚀
    </h2>

    <p className="text-lg text-blue-100 mb-8">
      Join thousands of students who transformed their careers.
    </p>

    <div className="flex justify-center gap-4 flex-wrap">
      <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold">
        Book Free Counseling
      </button>

      <button className="border border-white px-6 py-3 rounded-xl font-semibold">
        Explore Courses
      </button>
    </div>

  </div>
</section>
</main>  

  );
}