"use client";
import { useParams } from 'next/navigation';


const posts = [
  {
    slug: "react-hooks", 
    title: "React Hooks",
    content: "Hooks are used to manage state..."
  },
  {
    slug: "career-path",
    title: "Next.js Guide",
    content: "Next.js is a React framework..."
  }
];

export default function Page(){
    const params = useParams();
  const post = posts.find(p => p.slug === params.slug);
  console.log("Post Title:" , post)
  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </div>
  );
}

