import "./globals.css";
import Navbar from "@/components/Navbar";
import Background from "@/components/Background";
import Tracker from "@/components/Tracker";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="relative bg-black text-white">
        <Background />
        <Navbar />
        <Tracker />
        {children}
      </body>
    </html>
  );
}
