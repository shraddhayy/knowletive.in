// export default function Footer() {
//   return (
//     <footer className="bg-gray-900 text-white px-10 py-8">

//       <div className="grid md:grid-cols-3 gap-8">

//         <div>
//           <h2 className="text-xl font-bold mb-3">MyCompany</h2>
//           <p>Helping students build strong careers in IT.</p>
//         </div>

//         <div>
//           <h2 className="font-semibold mb-3">Quick Links</h2>
//           <ul className="space-y-2">
//             <li>Home</li>
//             <li>Services</li>
//             <li>Blogs</li>
//             <li>Contact</li>
//           </ul>
//         </div>

//         <div>
//           <h2 className="font-semibold mb-3">Contact</h2>
//           <p>Email: info@company.com</p>
//           <p>Phone: +91 9876543210</p>
//         </div>

//       </div>

//       <div className="text-center mt-6 text-sm">
//         © 2026 MyCompany. All Rights Reserved.
//       </div>

//     </footer>
//   );
// }
"use client";

import { FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white px-6 md:px-16 py-12">

      {/* TOP GRID */}
      <div className="grid md:grid-cols-4 gap-10 border-b border-gray-700 pb-10">

        {/* BRAND */}
        <div>
          <h2 className="text-2xl font-bold mb-3 text-blue-500">
            MyCompany
          </h2>
          <p className="text-gray-400 text-sm">
            Empowering students with skills, mentorship, and career opportunities
            to succeed in the tech industry.
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4 mt-4 text-lg">
            <FaInstagram className="cursor-pointer hover:text-pink-500 transition" />
            <FaLinkedin className="cursor-pointer hover:text-blue-400 transition" />
            <FaYoutube className="cursor-pointer hover:text-red-500 transition" />
          </div>
        </div>

        {/* LINKS */}
        <div>
          <h3 className="font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Courses</li>
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* SERVICES */}
        <div>
          <h3 className="font-semibold mb-4">Our Services</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>IT Training</li>
            <li>Internships</li>
            <li>Career Counseling</li>
            <li>Study Abroad</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="font-semibold mb-4">Contact Us</h3>
          <p className="text-gray-400 text-sm mb-2">
            📍 Pune, India
          </p>
          <p className="text-gray-400 text-sm mb-2">
            📞 +91 9876543210
          </p>
          <p className="text-gray-400 text-sm">
            ✉ info@company.com
          </p>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="flex flex-col md:flex-row justify-between items-center mt-6 text-gray-500 text-sm">

        <p>© 2026 MyCompany. All Rights Reserved.</p>

        <div className="flex gap-4 mt-3 md:mt-0">
          <span className="hover:text-white cursor-pointer">Privacy Policy</span>
          <span className="hover:text-white cursor-pointer">Terms</span>
        </div>

      </div>

    </footer>
  );
}