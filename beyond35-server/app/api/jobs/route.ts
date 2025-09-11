import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";

const mockJobs = [
  {
    id: "mock-job-1",
    title: "前端工程师（可远程）",
    company: "Beyond Tech",
    city: "远程",
    description: "React/Taro，长期兼职/全职均可",
    tags: ["远程", "前端"],
    status: "APPROVED",
    createdAt: new Date().toISOString(),
  },
  {
    id: "mock-job-2",
    title: "全栈工程师（35+ 友好）",
    company: "Friendly Co.",
    city: "上海",
    description: "Next.js/Prisma，注重经验和业务",
    tags: ["全栈", "35+友好"],
    status: "APPROVED",
    createdAt: new Date().toISOString(),
  },
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status") ?? "APPROVED";
    const remote = searchParams.get("remote");
    const partTime = searchParams.get("partTime");
    const diplomaFriendly = searchParams.get("diplomaFriendly");
    const ageFriendly35Plus = searchParams.get("ageFriendly35Plus");
    const city = searchParams.get("city");
    const keyword = searchParams.get("keyword");

    const jobs = await prisma.job.findMany({
      where: {
        status: status as any,
        remote: remote ? remote === "true" : undefined,
        partTime: partTime ? partTime === "true" : undefined,
        diplomaFriendly: diplomaFriendly ? diplomaFriendly === "true" : undefined,
        ageFriendly35Plus: ageFriendly35Plus ? ageFriendly35Plus === "true" : undefined,
        city: city ?? undefined,
        OR: keyword
          ? [
              { title: { contains: keyword, mode: "insensitive" } },
              { company: { contains: keyword, mode: "insensitive" } },
              { description: { contains: keyword, mode: "insensitive" } },
            ]
          : undefined,
      },
      orderBy: { createdAt: "desc" },
      take: 50,
    });

    if (process.env.NODE_ENV !== "production" && jobs.length === 0) {
      return Response.json({ data: mockJobs });
    }

    return Response.json({ data: jobs });
  } catch (error) {
    console.error("[GET /api/jobs] failed:", error);
    if (process.env.NODE_ENV !== "production") {
      return Response.json({ data: mockJobs });
    }
    return new Response(
      JSON.stringify({ error: "Internal Server Error" }),
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  // TODO: auth; for now accept hrId from body
  const {
    hrId,
    title,
    company,
    city,
    salaryMin,
    salaryMax,
    remote = false,
    partTime = false,
    diplomaFriendly = false,
    ageFriendly35Plus = false,
    description,
    tags = [],
    status = "PENDING",
  } = body ?? {};

  if (!hrId || !title || !company || !description) {
    return new Response(
      JSON.stringify({ error: "Missing required fields" }),
      { status: 400 }
    );
  }

  const job = await prisma.job.create({
    data: {
      hrId,
      title,
      company,
      city,
      salaryMin,
      salaryMax,
      remote,
      partTime,
      diplomaFriendly,
      ageFriendly35Plus,
      description,
      tags,
      status,
    },
  });

  return Response.json({ data: job }, { status: 201 });
}

