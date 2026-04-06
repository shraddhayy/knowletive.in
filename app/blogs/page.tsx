// import Image from "next/image";
// import { blogs } from "../../componenets/data/blog"; 

// export default function BlogsPage() {
//   return (
//     <div className="px-6 md:px-16 py-12 max-w-6xl mx-auto">

//       <h1 className="text-3xl md:text-4xl font-bold mb-10 text-center">
//         Our Blogs
//       </h1>

//       <div className="grid md:grid-cols-3 gap-8">
//         {blogs.map((blog) => (
//           <div
//             key={blog.id}
//             className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition"
//           >
//             <Image
//               src={blog.img}
//               alt={blog.title}
//               width={400}
//               height={250}
//               className="w-full h-[220px] object-cover"
//             />

//             <div className="p-4">
//               <h2 className="text-lg font-semibold">
//                 {blog.title}
//               </h2>

//               <p className="text-gray-600 text-sm mt-2">
//                 {blog.desc}
//               </p>


import Image from "next/image";
import Link from "next/link";
import { blogs } from "../../componenets/data/blog";


export default function BlogsPage() {
  return (
    <div className="px-6 md:px-16 py-12 max-w-6xl mx-auto">

      <h1 className="text-3xl md:text-4xl font-bold mb-10 text-center">
        Our Blogs
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          
          <Link key={blog.id} href={`/blogs/${blog.id}`}>
            <div className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition cursor-pointer">
              
              <Image
                src={blog.img}
                alt={blog.title}
                width={400}
                height={250}
                className="w-full h-[220px] object-cover"
              />

              <div className="p-4">
                <h2 className="text-lg font-semibold">
                  {blog.title}
                </h2>

                <p className="text-gray-600 text-sm mt-2">
                  {blog.desc}
                </p>

                <p className="mt-3 text-gray-700 text-sm line-clamp-3">
                  {blog.content}
                </p>
              </div>

            </div>
          </Link>

        ))}
      </div>

    </div>
  );
}