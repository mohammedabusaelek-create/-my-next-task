import { posts } from "@/libary/posts";

export async function GET() {
  return Response.json(posts);
}