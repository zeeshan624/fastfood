import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { HeroSlide } from "@/lib/models";

export async function GET(req: NextRequest) {
  await connectDB();
  const { searchParams } = new URL(req.url);
  const all = searchParams.get("all");
  const filter = all === "1" ? {} : { active: true };
  const slides = await HeroSlide.find(filter).sort({ order: 1 });
  return NextResponse.json(slides);
}
export async function POST(req: NextRequest) {
  await connectDB();
  const body = await req.json();
  const slide = await HeroSlide.create(body);
  return NextResponse.json(slide, { status: 201 });
}