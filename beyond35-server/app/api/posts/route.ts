import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";

const mockPosts = [
  {
    id: "mock-post-1",
    title: "如何转型到前端工程师？",
    content: "分享我的转型路径与资源清单...",
    tags: ["转型", "前端"],
    createdAt: new Date().toISOString(),
  },
  {
    id: "mock-post-2",
    title: "副业接单需要注意什么",
    content: "从平台选择到风险规避的一些经验...",
    tags: ["副业", "经验分享"],
    createdAt: new Date().toISOString(),
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const tag = searchParams.get("tag");

    const posts = await prisma.post.findMany({
      where: {
        tags: tag ? { has: tag } : undefined,
      },
      orderBy: { createdAt: "desc" },
      take: 50,
    });

    if (process.env.NODE_ENV !== "production" && posts.length === 0) {
      return Response.json({ data: mockPosts });
    }

    return Response.json({ data: posts });
  } catch (error) {
    console.error("[GET /api/posts] failed:", error);
    if (process.env.NODE_ENV !== "production") {
      return Response.json({ data: mockPosts });
    }
    return new Response(
      JSON.stringify({ error: "Internal Server Error" }),
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { authorId, title, content, isAnonymous = false, tags = [] } = body ?? {};

  if (!authorId || !content) {
    return new Response(
      JSON.stringify({ error: "Missing required fields" }),
      { status: 400 }
    );
  }

  const post = await prisma.post.create({
    data: { authorId, title, content, isAnonymous, tags },
  });

  return Response.json({ data: post }, { status: 201 });
}

