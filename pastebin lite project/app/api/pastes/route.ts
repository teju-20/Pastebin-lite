import { NextResponse } from "next/server";
import db from "@/lib/db";
import { nanoid } from "nanoid";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const { content, expiryMinutes } = await req.json();

    if (!content || typeof content !== "string") {
      return NextResponse.json(
        { error: "Invalid content" },
        { status: 400 }
      );
    }

    const id = nanoid(8);

    const expiresAt =
      expiryMinutes && Number(expiryMinutes) > 0
        ? Date.now() + Number(expiryMinutes) * 60 * 1000
        : null;

    db.prepare(
      "INSERT INTO pastes (id, content, expiresAt) VALUES (?, ?, ?)"
    ).run(id, content, expiresAt);

    return NextResponse.json({ id });
  } catch (err) {
    console.error("API ERROR:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
