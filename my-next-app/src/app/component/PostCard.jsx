import Link from "next/link";

export default function PostCard({ post }) {
  return (
    <div className="card">
      <h2>{post.title}</h2>
      <p>{post.content.slice(0, 100)}...</p>
      <div className="actions">
        <Link href={`/posts/${post.id}`}>Read More</Link>
      </div>
    </div>
  );
}