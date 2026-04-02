import { notFound } from "next/navigation";

async function getPost(id) {
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  const res = await fetch(`${baseUrl}/api/posts/${id}`, {
    cache: "no-store",
  });

  if (res.status === 404) {
    return null;
  }

  if (!res.ok) {
    throw new Error("Failed to fetch post");
  }

  return res.json();
}

export async function generateMetadata({ params }) {
  const post = await getPost(params.id);

  if (!post) {
    return {
      title: "Post Not Found",
      description: "The requested post does not exist",
    };
  }

  return {
    title: post.title,
    description: post.content.slice(0, 120),
  };
}

export default async function PostDetailsPage({ params }) {
  const post = await getPost(params.id);

  if (!post) {
    notFound();
  }

  return (
    <main className="container">
      <div className="post-details">
        <h1>{post.title}</h1>
        <p>{post.content}</p>
      </div>
    </main>
  );
}