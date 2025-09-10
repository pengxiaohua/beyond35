import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const tag = searchParams.get("tag");

  const posts = await prisma.post.findMany({
    where: {
      tags: tag ? { has: tag } : undefined,
    },
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  return Response.json({ data: posts });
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

