import "./globals.css";
import Navbar from "@/components/Navbar";
import Background from "@/components/Background";
import Tracker from "@/components/Tracker";
import SystemStatus from "@/components/SystemStatus";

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
        <SystemStatus />
        {children}
      </body>
    </html>
  );
}
