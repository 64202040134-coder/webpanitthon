import { Prompt, Sarabun } from "next/font/google";
import "./globals.css";

const prompt = Prompt({
  variable: "--font-prompt",
  subsets: ["latin", "thai"],
  weight: ["300", "400", "500", "600", "700"],
});

const sarabun = Sarabun({
  variable: "--font-sarabun",
  subsets: ["latin", "thai"],
  weight: ["300", "400", "500", "600"],
});

export const metadata = {
  title: "วิทยาลัยพณิชยการธนบุรี | Thonburi College of Commerce",
  description: "เว็บไซต์โฉมใหม่วิทยาลัยพณิชยการธนบุรี ทันสมัย ใช้งานง่าย พร้อมระบบจัดการข่าวสารหลังบ้าน",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="th"
      className={`${prompt.variable} ${sarabun.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
