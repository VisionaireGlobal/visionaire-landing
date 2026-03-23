import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  const { email } = await req.json();

  const filePath = path.join(process.cwd(), "data/users.json");

  if (!fs.existsSync(filePath)) {
    return Response.json({ premium: false });
  }

  const users = JSON.parse(fs.readFileSync(filePath, "utf-8"));

  const user = users.find((u: any) => u.email === email);

  return Response.json({ premium: user?.premium || false });
}
