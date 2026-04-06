export default function TopBar() {
  return (
    <div className="bg-gray-900 text-white text-xs md:text-sm px-4 md:px-10 py-2">

      <div className="flex flex-col md:flex-row justify-between items-center gap-2">

        {/* LEFT SIDE */}
        <div className="text-center md:text-left">
          Email: info@company.com | Phone: +91 9876543210
        </div>

        {/* RIGHT SIDE */}
        <div className="flex gap-4">
          <span className="cursor-pointer hover:text-gray-300">Instagram</span>
          <span className="cursor-pointer hover:text-gray-300">LinkedIn</span>
          <span className="cursor-pointer hover:text-gray-300">Facebook</span>
        </div>

      </div>

    </div>
  );
}