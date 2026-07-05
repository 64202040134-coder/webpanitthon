"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase, isSupabaseConfigured } from "@/app/lib/supabase";
import { createNewsItem, uploadFile } from "@/app/lib/db";
import { 
  ArrowLeft, 
  Save, 
  Image as ImageIcon, 
  FileText, 
  Loader2,
  AlertCircle,
  CheckCircle
} from "lucide-react";

export default function NewNewsPage() {
  const router = useRouter();
  
  // Form States
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("ข่าวประชาสัมพันธ์");
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);

  // Status States
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Auth Check
  useEffect(() => {
    async function checkAuth() {
      let isAuthenticated = false;

      if (isSupabaseConfigured && supabase) {
        const { data: { session } } = await supabase.auth.getSession();
        if (session) isAuthenticated = true;
      } else {
        const mockSession = localStorage.getItem("mock_admin_session");
        if (mockSession === "true") isAuthenticated = true;
      }

      if (!isAuthenticated) {
        router.push("/admin/login");
      } else {
        setLoading(false);
      }
    }
    checkAuth();
  }, [router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);

    try {
      let imageUrl = "";
      let fileUrl = "";

      // 1. Upload Cover Image if selected
      if (imageFile) {
        const { publicUrl, error: uploadErr } = await uploadFile(imageFile, "news-assets");
        if (uploadErr) {
          throw new Error("อัปโหลดรูปภาพปกไม่สำเร็จ: " + uploadErr.message);
        }
        imageUrl = publicUrl;
      }

      // 2. Upload PDF Attachment if selected
      if (pdfFile) {
        const { publicUrl, error: uploadErr } = await uploadFile(pdfFile, "news-assets");
        if (uploadErr) {
          throw new Error("อัปโหลดไฟล์ PDF ไม่สำเร็จ: " + uploadErr.message);
        }
        fileUrl = publicUrl;
      }

      // 3. Save News data
      const { data, error: dbErr } = await createNewsItem({
        title,
        category,
        content,
        image_url: imageUrl,
        file_url: fileUrl,
      });

      if (dbErr) {
        throw new Error(dbErr.message);
      }

      setSuccess("บันทึกข่าวประชาสัมพันธ์สำเร็จแล้ว! กำลังกลับหน้าแดชบอร์ด...");
      setTimeout(() => {
        router.push("/admin");
      }, 1500);

    } catch (err) {
      setError(err.message || "เกิดข้อผิดพลาดในการบันทึกข้อมูล");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center">
        <div className="text-center space-y-3">
          <Loader2 className="h-8 w-8 animate-spin text-sky-500 mx-auto" />
          <p className="text-sm text-slate-400">กำลังตรวจสอบสิทธิ์...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10 font-sans">
      <div className="mx-auto max-w-3xl space-y-8">
        
        {/* Header */}
        <div className="flex items-center gap-4 border-b border-white/10 pb-6">
          <Link 
            href="/admin" 
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 transition"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.25em] text-sky-400 font-semibold font-heading">CREATE ARTICLE</p>
            <h1 className="font-heading text-2xl font-bold text-white">เขียนข่าวสารใหม่</h1>
          </div>
        </div>

        {/* Status Messages */}
        {error && (
          <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-4 flex gap-3 items-start text-sm text-red-400">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <p className="leading-relaxed font-light">{error}</p>
          </div>
        )}

        {success && (
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 flex gap-3 items-start text-sm text-emerald-400">
            <CheckCircle className="h-5 w-5 shrink-0" />
            <p className="leading-relaxed font-semibold">{success}</p>
          </div>
        )}

        {/* Creation Form */}
        <div className="glass-panel rounded-3xl p-6 md:p-8 shadow-2xl relative">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Title input */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider font-heading">
                หัวข้อข่าวสาร
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="ป้อนหัวข้อข่าวสารประชาสัมพันธ์ตรงนี้..."
                className="w-full rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-sky-500 focus:bg-slate-900 focus:outline-none"
              />
            </div>

            {/* Category selection */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider font-heading">
                หมวดหมู่ข่าวสาร
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-sky-500 focus:bg-slate-900 focus:outline-none"
              >
                <option value="ข่าวประชาสัมพันธ์">ข่าวประชาสัมพันธ์</option>
                <option value="ประกาศ">ประกาศทั่วไป</option>
                <option value="จัดซื้อจัดจ้าง">ข่าวจัดซื้อจัดจ้าง</option>
              </select>
            </div>

            {/* Content textarea */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider font-heading">
                เนื้อหาข่าวสาร
              </label>
              <textarea
                required
                rows={10}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="รายละเอียดประกาศหรือเนื้อหาข่าวฉบับเต็ม..."
                className="w-full rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-sky-500 focus:bg-slate-900 focus:outline-none resize-y"
              ></textarea>
            </div>

            {/* File uploads */}
            <div className="grid gap-6 md:grid-cols-2">
              
              {/* Cover Image Upload */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider font-heading flex items-center gap-1">
                  <ImageIcon className="h-4 w-4 text-sky-400" />
                  <span>รูปปกข่าวประชาสัมพันธ์</span>
                </label>
                <div className="border border-white/10 bg-slate-900/30 rounded-xl p-4 flex flex-col items-center justify-center text-center hover:border-sky-500/30 transition-colors relative cursor-pointer group">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImageFile(e.target.files[0])}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div className="space-y-1">
                    <p className="text-xs text-slate-300 font-semibold group-hover:text-sky-400 transition-colors">
                      {imageFile ? imageFile.name : "คลิกเพื่อเลือกไฟล์รูปภาพ"}
                    </p>
                    <p className="text-[10px] text-slate-500">รองรับ JPG, PNG, WEBP</p>
                  </div>
                </div>
              </div>

              {/* PDF Document Upload */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider font-heading flex items-center gap-1">
                  <FileText className="h-4 w-4 text-sky-400" />
                  <span>ไฟล์แนบ PDF (ถ้ามี)</span>
                </label>
                <div className="border border-white/10 bg-slate-900/30 rounded-xl p-4 flex flex-col items-center justify-center text-center hover:border-sky-500/30 transition-colors relative cursor-pointer group">
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => setPdfFile(e.target.files[0])}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div className="space-y-1">
                    <p className="text-xs text-slate-300 font-semibold group-hover:text-sky-400 transition-colors">
                      {pdfFile ? pdfFile.name : "คลิกเพื่อเลือกไฟล์เอกสาร"}
                    </p>
                    <p className="text-[10px] text-slate-500">รองรับเฉพาะเอกสาร PDF เท่านั้น</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Form submit */}
            <div className="pt-4 border-t border-white/5 flex gap-3">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-400 disabled:bg-slate-800 disabled:text-slate-500 py-3.5 font-heading text-sm font-semibold text-slate-950 transition shadow-lg active:scale-95 cursor-pointer disabled:cursor-not-allowed"
              >
                {saving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>กำลังอัปโหลดและบันทึก...</span>
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    <span>บันทึกข้อมูลข่าวสาร</span>
                  </>
                )}
              </button>
              
              <Link
                href="/admin"
                className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-6 py-3.5 text-sm font-semibold text-slate-300 transition active:scale-95"
              >
                ยกเลิก
              </Link>
            </div>

          </form>
        </div>

      </div>
    </main>
  );
}
