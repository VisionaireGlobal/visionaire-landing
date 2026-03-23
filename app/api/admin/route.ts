import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

export async function GET() {
  const snap = await getDocs(collection(db, "waitlist"));

  return NextResponse.json(
    snap.docs.map((d) => ({ id: d.id, ...d.data() }))
  );
}
