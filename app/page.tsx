import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export const runtime = "nodejs";

export default async function HomePage() {
  const session = await auth();

  if (session) {
    redirect("/chat");
  } else {
    redirect("/login");
  }
}
