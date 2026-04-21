import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const edits = await prisma.edit.findMany({
      orderBy: { createdAt: "desc" },
      take: 100,
      include: {
        image: {
          select: { filename: true, originalPath: true },
        },
      },
    });
    return NextResponse.json({ edits });
  } catch {
    return NextResponse.json({ edits: [] });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { filename, originalPath, tool, params, outputPath, processingTime } = body;

    let image = await prisma.image.findFirst({ where: { filename } });
    if (!image) {
      image = await prisma.image.create({ data: { filename, originalPath } });
    }

    const edit = await prisma.edit.create({
      data: {
        imageId: image.id,
        tool,
        params: typeof params === "string" ? params : JSON.stringify(params),
        outputPath,
        processingTime: processingTime ?? 0,
      },
    });

    return NextResponse.json({ edit });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
