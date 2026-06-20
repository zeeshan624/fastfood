import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { MenuItem } from "@/lib/models";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  await connectDB();
  const { id } = await params;
  const item = await MenuItem.findById(id);
  if (!item) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(item);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  await connectDB();
  const { id } = await params;
  const body = await req.json();
  const item = await MenuItem.findByIdAndUpdate(id, body, { new: true, runValidators: true });
  return NextResponse.json(item);
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  await connectDB();
  const { id } = await params;
  await MenuItem.findByIdAndDelete(id);
  return NextResponse.json({ success: true });
}
