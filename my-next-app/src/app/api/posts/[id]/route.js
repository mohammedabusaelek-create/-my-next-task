import { posts } from "@/libary/posts";

export async function GET(_, { params }) {
  const id = Number(params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return Response.json({ message: "Post not found" }, { status: 404 });
  }

  return Response.json(post);
}