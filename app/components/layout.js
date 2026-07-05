"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Menu, 
  X, 
  GraduationCap, 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Lock,
  ChevronRight
} from "lucide-react";

export const navMenu = [
  { label: "หน้าแรก", href: "/" },
  { label: "เกี่ยวกับเรา", href: "/about" },
  { label: "ข่าวประชาสัมพันธ์", href: "/news" },
  { label: "บุคลากร", href: "/staff" },
  { label: "แผนกวิชา", href: "/departments" },
  { label: "ติดต่อเรา", href: "/contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        {/* Logo and College Name */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-400 group-hover:bg-sky-500 group-hover:text-slate-950 transition-all duration-300">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <span className="block font-heading text-base font-semibold tracking-wide text-white group-hover:text-sky-400 transition-colors">
              วิทยาลัยพณิชยการธนบุรี
            </span>
            <span className="block text-[10px] tracking-widest text-slate-400 uppercase font-light">
              Thonburi College of Commerce
            </span>
          </div>
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1.5 font-heading">
          {navMenu.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive 
                    ? "text-sky-400 bg-sky-500/10 border border-sky-500/20" 
                    : "text-slate-300 hover:text-white hover:bg-white/5 border border-transparent"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          
          <div className="h-5 w-px bg-white/10 mx-2"></div>
          
          <Link
            href="/admin"
            className="flex items-center gap-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 px-4 py-2 text-xs font-semibold text-slate-950 transition-all shadow-md shadow-sky-500/10 hover:shadow-sky-500/25 active:scale-95"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>ระบบจัดการหลังบ้าน</span>
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button 
            onClick={toggleMenu}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 hover:text-white hover:bg-white/5 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      {isOpen && (
        <div className="md:hidden border-b border-white/10 bg-slate-950/95 backdrop-blur-lg animate-in slide-in-from-top duration-250">
          <div className="space-y-1 px-4 pb-6 pt-3 font-heading">
            {navMenu.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center justify-between rounded-lg px-4 py-3 text-base font-medium transition-all ${
                    isActive 
                      ? "text-sky-400 bg-sky-500/10 border border-sky-500/20" 
                      : "text-slate-300 hover:text-white hover:bg-white/5 border border-transparent"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="h-4 w-4 opacity-50" />
                </Link>
              );
            })}
            <div className="h-px bg-white/10 my-4"></div>
            <Link
              href="/admin"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-400 py-3 text-sm font-semibold text-slate-950 transition-all"
            >
              <Lock className="h-4 w-4" />
              <span>ระบบจัดการหลังบ้าน</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-slate-950/80 px-6 py-16 lg:px-8 font-sans">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <span className="block font-heading text-base font-semibold tracking-wide text-white">
                  วิทยาลัยพณิชยการธนบุรี
                </span>
                <span className="block text-[10px] tracking-widest text-slate-400 uppercase font-light">
                  Thonburi College of Commerce
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              สถาบันเด่น เน้นสร้างนักวิชาชีพ พัฒนาคุณภาพการศึกษาสายอาชีพด้วยเทคโนโลยีที่ทันสมัย
            </p>
            <div className="flex gap-3">
              <a 
                href="https://www.facebook.com/panitthon2023" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 border border-white/10 text-slate-400 hover:bg-sky-500 hover:text-slate-950 hover:border-sky-500 transition-all duration-300"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-heading font-semibold text-white tracking-wider text-sm border-l-2 border-sky-500 pl-2">หน้าหลัก</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              {navMenu.slice(0, 3).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-sky-400 transition-colors duration-200 flex items-center gap-1">
                    <ChevronRight className="h-3 w-3 opacity-50" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-heading font-semibold text-white tracking-wider text-sm border-l-2 border-sky-500 pl-2">ข้อมูลวิทยาลัย</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              {navMenu.slice(3).map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-sky-400 transition-colors duration-200 flex items-center gap-1">
                    <ChevronRight className="h-3 w-3 opacity-50" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="space-y-4">
            <h3 className="font-heading font-semibold text-white tracking-wider text-sm border-l-2 border-sky-500 pl-2">ช่องทางการติดต่อ</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-5 w-5 text-sky-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">508 ซอยจรัญสนิทวงศ์ 13 แขวงวัดท่าพระ เขตบางกอกใหญ่ กรุงเทพมหานคร 10600</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-sky-400 shrink-0" />
                <a href="tel:02-467-0571" className="hover:text-sky-400 transition-colors">02-467-0571</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-sky-400 shrink-0" />
                <a href="mailto:Saraban@panithton.ac.th" className="hover:text-sky-400 transition-colors">Saraban@panithton.ac.th</a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-12 border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Thonburi College of Commerce. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/admin" className="hover:text-slate-400 transition-colors">แผงควบคุมแอดมิน</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
