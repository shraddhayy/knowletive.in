// import Navbar from "../../componenets/Navbar";
// import Image from "next/image";

// export default function AboutPage() {
//   return (
//     <div className="px-6 md:px-16 py-12 max-w-6xl mx-auto">

//       {/* HEADING */}
//       <h1 className="text-3xl md:text-4xl font-bold text-center mb-8">
//         About Us
//       </h1>

//       {/* SECTION 1 */}
//       <div className="grid md:grid-cols-2 gap-10 items-center">

//         <Image
//           src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
//           alt="About"
//           width={500}
//           height={300}
//           className="rounded-lg w-full object-cover"
//         />

//         <div>
//           <h2 className="text-2xl font-semibold mb-4">
//             Who We Are
//           </h2>

//           <p className="text-gray-600 leading-relaxed">
//             We are a passionate team dedicated to providing high-quality
//             education, career guidance, and digital solutions. Our goal is to
//             help students and professionals achieve their dreams through
//             innovative learning methods.
//           </p>
//         </div>

//       </div>

//       {/* SECTION 2 */}
//       <div className="mt-12 text-center">
//         <h2 className="text-2xl font-semibold mb-4">
//           Our Mission
//         </h2>

//         <p className="text-gray-600 max-w-3xl mx-auto">
//           Our mission is to empower individuals with the right skills and
//           knowledge to succeed in today’s competitive world. We focus on
//           practical learning, real-world experience, and career growth.
//         </p>
//       </div>

//     </div>
//   );
// }
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="px-6 md:px-16 py-12 space-y-16">

      {/* HERO SECTION */}
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">
          About Our Company
        </h1>
        <p className="text-gray-600">
          We help students and professionals achieve their career goals
          through expert guidance, quality education, and real-world exposure.
        </p>
      </div>

      {/* WHO WE ARE */}
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <Image
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          alt="team"
          width={500}
          height={300}
          className="rounded-xl w-full object-cover"
        />

        <div>
          <h2 className="text-2xl font-semibold mb-4">
            Who We Are
          </h2>
          <p className="text-gray-600 leading-relaxed">
           Knowletive Services helps institutes ,colleges , companies and individual fresher graduate students mainly from IT industry  with the new emerging demands of the market. We help them getting trained and placed with great technical as well as life skills with the analysis of the current market stats. 
 You can Contact us for 
A] Placement support programs for training institutes, colleges and companies.
B] Training for latest technical subjects.
C] Training for all interpersonal skills for students as well as professionals. 
D] Helps student and parents for right career planning.
E]  Helps students to choose from more than 3000+ career options. 
F]  Helps Student to choose from over 400+ Universities world wide.

You can connce our career advisor at 9970600116
          </p>
        </div>
      </div>

      {/* MISSION & VISION */}
      <div className="grid md:grid-cols-2 gap-10">
        <div className="bg-gray-100 p-6 rounded-xl">
          <h3 className="text-xl font-semibold mb-3">Our Mission</h3>
          <p className="text-gray-600">
            To empower individuals with practical skills and knowledge to
            succeed in their careers.
          </p>
        </div>

        <div className="bg-gray-100 p-6 rounded-xl">
          <h3 className="text-xl font-semibold mb-3">Our Vision</h3>
          <p className="text-gray-600">
            To become a leading global platform for education, career guidance,
            and professional growth.
          </p>
        </div>
      </div>

      {/* WHY CHOOSE US */}
      <div>
        <h2 className="text-2xl font-semibold text-center mb-10">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div className="shadow-md p-6 rounded-xl">
            <h3 className="font-semibold mb-2">Expert Mentors</h3>
            <p className="text-gray-600 text-sm">
              Learn from industry professionals.
            </p>
          </div>

          <div className="shadow-md p-6 rounded-xl">
            <h3 className="font-semibold mb-2">Career Support</h3>
            <p className="text-gray-600 text-sm">
              Get guidance for jobs and internships.
            </p>
          </div>

          <div className="shadow-md p-6 rounded-xl">
            <h3 className="font-semibold mb-2">Global Opportunities</h3>
            <p className="text-gray-600 text-sm">
              Study and work abroad with support.
            </p>
          </div>
        </div>
      </div>

      {/* STATS SECTION */}
      <div className="grid md:grid-cols-4 gap-6 text-center">
        <div>
          <h2 className="text-3xl font-bold text-blue-600">500+</h2>
          <p className="text-gray-600">Students</p>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-blue-600">50+</h2>
          <p className="text-gray-600">Courses</p>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-blue-600">20+</h2>
          <p className="text-gray-600">Countries</p>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-blue-600">100%</h2>
          <p className="text-gray-600">Support</p>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center">
        <h2 className="text-2xl font-semibold mb-4">
          Start Your Journey With Us
        </h2>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
          Get Started
        </button>
      </div>

    </div>
  );
}