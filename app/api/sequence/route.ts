import { Resend } from "resend";
import { app } from "@/lib/firebase";
import {
  getFirestore,
  collection,
  getDocs,
  updateDoc,
  doc
} from "firebase/firestore";

const resend = new Resend(process.env.RESEND_API_KEY);
const db = getFirestore(app);

export async function GET() {
  try {
    const snapshot = await getDocs(collection(db, "waitlist"));
    const now = new Date();

    for (const user of snapshot.docs) {
      const data = user.data();

      if (!data.lastEmailSent) continue;

      const last = data.lastEmailSent.toDate();
      const diffHours = (now.getTime() - last.getTime()) / (1000 * 60 * 60);

      // ✅ DAY 1 EMAIL (after 24h)
      if (data.stage === "day0" && diffHours >= 24) {
        await resend.emails.send({
          from: "Visionaire <hello@visionaireglobal.in>",
          to: data.email,
          subject: "Visionaire is evolving ⚡",
          html: `
            <h2>The next phase begins</h2>
            <p>We are building something beyond conventional AI.</p>
            <b>Stay close.</b>
          `,
        });

        await updateDoc(doc(db, "waitlist", user.id), {
          stage: "day1",
          lastEmailSent: new Date()
        });

        continue;
      }

      // ✅ DAY 3 EMAIL (after 48h)
      if (data.stage === "day1" && diffHours >= 48) {
        await resend.emails.send({
          from: "Visionaire <hello@visionaireglobal.in>",
          to: data.email,
          subject: "Something big is coming 🚀",
          html: `
            <h2>You’re still early</h2>
            <p>We’re unlocking powerful systems soon.</p>
          `,
        });

        await updateDoc(doc(db, "waitlist", user.id), {
          stage: "day3",
          lastEmailSent: new Date()
        });

        continue;
      }

      // ✅ DAY 7 EMAIL (after 96h)
      if (data.stage === "day3" && diffHours >= 96) {
        await resend.emails.send({
          from: "Visionaire <hello@visionaireglobal.in>",
          to: data.email,
          subject: "Final early access window ⚡",
          html: `
            <h2>This is your moment</h2>
            <p>Early access is about to open.</p>
          `,
        });

        await updateDoc(doc(db, "waitlist", user.id), {
          stage: "done",
          lastEmailSent: new Date()
        });
      }
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("SEQUENCE ERROR:", error);
    return Response.json({ success: false, error });
  }
}
