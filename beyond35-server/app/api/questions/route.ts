import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";

const mockQuestions = [
  {
    id: "mock-q-1",
    title: "35+ 如何准备前端面试？",
    content: "从项目梳理到八股文如何取舍...",
    tags: ["面试", "35+"],
    answers: [],
    createdAt: new Date().toISOString(),
  },
  {
    id: "mock-q-2",
    title: "转远程工作的可行路径？",
    content: "有哪些靠谱的远程平台与避坑点...",
    tags: ["远程", "职场"],
    answers: [],
    createdAt: new Date().toISOString(),
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const tag = searchParams.get("tag");

    const questions = await prisma.question.findMany({
      where: { tags: tag ? { has: tag } : undefined },
      include: { answers: true },
      orderBy: { createdAt: "desc" },
      take: 50,
    });

    if (process.env.NODE_ENV !== "production" && questions.length === 0) {
      return Response.json({ data: mockQuestions });
    }

    return Response.json({ data: questions });
  } catch (error) {
    console.error("[GET /api/questions] failed:", error);
    if (process.env.NODE_ENV !== "production") {
      return Response.json({ data: mockQuestions });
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

