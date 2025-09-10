import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";

type Params = { params: { id: string } };

export async function GET(_req: NextRequest, { params }: Params) {
  const post = await prisma.post.findUnique({ where: { id: params.id } });
  if (!post) return new Response(null, { status: 404 });
  return Response.json({ data: post });
}

export async function PATCH(request: NextRequest, { params }: Params) {
  const body = await request.json();
  try {
    const post = await prisma.post.update({
      where: { id: params.id },
      data: body,
    });
    return Response.json({ data: post });
  } catch (e) {
    return new Response(JSON.stringify({ error: "Not found" }), { status: 404 });
  }
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  try {
    await prisma.post.delete({ where: { id: params.id } });
    return new Response(null, { status: 204 });
  } catch (e) {
    return new Response(JSON.stringify({ error: "Not found" }), { status: 404 });
  }
}

