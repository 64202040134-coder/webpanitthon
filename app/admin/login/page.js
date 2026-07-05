"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase, isSupabaseConfigured } from "@/app/lib/supabase";
import { 
  Lock, 
  Mail, 
  ArrowRight, 
  GraduationCap, 
  AlertCircle,
  Eye,
  EyeOff
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // If already logged in, redirect to admin dashboard
  useEffect(() => {
    async function checkActiveSession() {
      if (isSupabaseConfigured && supabase) {
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
          router.push("/admin");
        }
      } else {
        const mockSession = localStorage.getItem("mock_admin_session");
        if (mockSession === "true") {
          router.push("/admin");
        }
      }
    }
    checkActiveSession();
  }, [router]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isSupabaseConfigured && supabase) {
        // Real Supabase Auth
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          setError(error.message);
        } else {
          router.push("/admin");
        }
      } else {
        // Fallback Mock Auth
        if (email === "admin@panitthon.ac.th" && password === "admin") {
          localStorage.setItem("mock_admin_session", "true");
          router.push("/admin");
        } else {
          setError("อีเมลหรือรหัสผ่านจำลองไม่ถูกต้อง (คำแนะนำ: admin@panitthon.ac.th / admin)");
        }
      }
    } catch (err) {
      setError("เกิดข้อผิดพลาดในการตรวจสอบสิทธิ์ระบบ");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-sky-500/5 blur-[100px] pointer-events-none"></div>

      <div className="w-full max-w-md space-y-8 relative z-10">
        {/* Branding header */}
        <div className="text-center space-y-4">
          <Link href="/" className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-500/10 border border-sky-500/20 text-sky-400 hover:scale-105 transition-transform duration-300">
            <GraduationCap className="h-10 w-10" />
          </Link>
          <div className="space-y-1">
            <h1 className="font-heading text-2xl font-bold tracking-tight text-white">เข้าสู่ระบบหลังบ้าน</h1>
            <p className="text-sm text-slate-400 font-light">วิทยาลัยพณิชยการธนบุรี CMS</p>
          </div>
        </div>

        {/* Login Card */}
        <div className="glass-panel rounded-3xl p-8 shadow-2xl relative">


          {error && (
            <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/5 p-4 flex gap-3 items-start text-xs text-red-400">
              <AlertCircle className="h-5 w-5 shrink-0" />
              <p className="leading-relaxed font-light">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email Field */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider font-heading">
                อีเมลเจ้าหน้าที่
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                  <Mail className="h-5 w-5" />
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@panitthon.ac.th"
                  className="w-full rounded-xl border border-white/10 bg-slate-900/50 pl-10 pr-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-sky-500 focus:bg-slate-900 focus:outline-none"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider font-heading">
                  รหัสผ่าน
                </label>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                  <Lock className="h-5 w-5" />
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-white/10 bg-slate-900/50 pl-10 pr-10 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-sky-500 focus:bg-slate-900 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-500 hover:text-slate-300"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:bg-slate-800 disabled:text-slate-500 py-3.5 font-heading text-sm font-semibold text-slate-950 transition shadow-lg shadow-sky-500/10 hover:shadow-sky-500/20 active:scale-95 cursor-pointer disabled:cursor-not-allowed"
            >
              <span>{loading ? "กำลังตรวจสอบข้อมูล..." : "ลงชื่อเข้าใช้งาน"}</span>
              {!loading && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>
        </div>

        {/* Back Link */}
        <div className="text-center">
          <Link href="/" className="text-sm text-slate-400 hover:text-white transition-colors">
            ← กลับสู่หน้าเว็บภายนอก
          </Link>
        </div>
      </div>
    </main>
  );
}
