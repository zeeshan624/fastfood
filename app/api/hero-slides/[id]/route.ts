import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { HeroSlide } from "@/lib/models";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  await connectDB();
  const { id } = await params;
  const body = await req.json();
  const slide = await HeroSlide.findByIdAndUpdate(id, body, { new: true, runValidators: true });
  return NextResponse.json(slide);
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  await connectDB();
  const { id } = await params;
  await HeroSlide.findByIdAndDelete(id);
  return NextResponse.json({ success: true });
}
