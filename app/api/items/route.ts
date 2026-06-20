import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { MenuItem } from "@/lib/models";

export async function GET(req: NextRequest) {
  await connectDB();
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const all = searchParams.get("all");
  // admin uses ?all=1 to get all including inactive
  const filter: any = all === "1" ? {} : { active: true };
  if (category && all !== "1") filter.category = category;
  const items = await MenuItem.find(filter).sort({ order: 1, createdAt: -1 });
  return NextResponse.json(items);
}

export async function POST(req: NextRequest) {
  await connectDB();
  const body = await req.json();
  const item = await MenuItem.create(body);
  return NextResponse.json(item, { status: 201 });
}
