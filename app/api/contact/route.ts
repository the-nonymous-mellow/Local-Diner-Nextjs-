// app/api/contact/route.ts
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    // Example: You can process the contact form here
    const { name, email, message } = data;

    // For now, just return the data as a confirmation
    return NextResponse.json({ success: true, received: { name, email, message } });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Invalid request" }, { status: 400 });
  }
}
