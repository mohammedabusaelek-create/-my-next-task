import PostCard from "../component/PostCard";

async function getPosts() {
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

  const res = await fetch(`${baseUrl}/api/posts`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  return res.json();
}

const  HomePage =async()=> {
  const posts = await getPosts();

  return (
    <main className="container">
      <div className="top-bar">
        <h1>My Blog</h1>
      </div>

      <div className="grid">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </main>
  );
}
export default HomePage