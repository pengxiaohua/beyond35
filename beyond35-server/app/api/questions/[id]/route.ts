import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";

type Params = { params: { id: string } };

export async function GET(_req: NextRequest, { params }: Params) {
  const question = await prisma.question.findUnique({
    where: { id: params.id },
    include: { answers: true },
  });
  if (!question) return new Response(null, { status: 404 });
  return Response.json({ data: question });
}

export async function PATCH(request: NextRequest, { params }: Params) {
  const body = await request.json();
  try {
    const question = await prisma.question.update({
      where: { id: params.id },
      data: body,
    });
    return Response.json({ data: question });
  } catch (e) {
    return new Response(JSON.stringify({ error: "Not found" }), { status: 404 });
  }
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  try {
    await prisma.question.delete({ where: { id: params.id } });
    return new Response(null, { status: 204 });
  } catch (e) {
    return new Response(JSON.stringify({ error: "Not found" }), { status: 404 });
  }
}

