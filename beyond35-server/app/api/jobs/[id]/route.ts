import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";

type Params = { params: { id: string } };

export async function GET(_req: NextRequest, { params }: Params) {
  const job = await prisma.job.findUnique({ where: { id: params.id } });
  if (!job) return new Response(null, { status: 404 });
  return Response.json({ data: job });
}

export async function PATCH(request: NextRequest, { params }: Params) {
  const body = await request.json();
  try {
    const job = await prisma.job.update({
      where: { id: params.id },
      data: body,
    });
    return Response.json({ data: job });
  } catch (e) {
    return new Response(JSON.stringify({ error: "Not found" }), { status: 404 });
  }
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  try {
    await prisma.job.delete({ where: { id: params.id } });
    return new Response(null, { status: 204 });
  } catch (e) {
    return new Response(JSON.stringify({ error: "Not found" }), { status: 404 });
  }
}

