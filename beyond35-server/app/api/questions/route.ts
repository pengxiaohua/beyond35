import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const tag = searchParams.get("tag");

  const questions = await prisma.question.findMany({
    where: { tags: tag ? { has: tag } : undefined },
    include: { answers: true },
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  return Response.json({ data: questions });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { authorId, title, content, isAnonymous = false, tags = [] } = body ?? {};

  if (!authorId || !title || !content) {
    return new Response(
      JSON.stringify({ error: "Missing required fields" }),
      { status: 400 }
    );
  }

  const q = await prisma.question.create({
    data: { authorId, title, content, isAnonymous, tags },
  });

  return Response.json({ data: q }, { status: 201 });
}

