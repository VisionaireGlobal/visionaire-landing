import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";

export async function POST(req: Request) {
  const { email } = await req.json();

  await addDoc(collection(db, "investors"), {
    email,
    createdAt: new Date(),
  });

  return NextResponse.json({ success: true });
}
