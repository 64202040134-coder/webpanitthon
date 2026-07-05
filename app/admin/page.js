"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase, isSupabaseConfigured } from "@/app/lib/supabase";
import { getNews, deleteNewsItem } from "@/app/lib/db";
import { 
  Plus, 
  Edit, 
  Trash2, 
  LogOut, 
  Globe, 
  FileText, 
  PlusCircle, 
  Image as ImageIcon,
  AlertCircle,
  Clock,
  ExternalLink
} from "lucide-react";

export default function AdminDashboard() {
  const router = useRouter();
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  // Authentication check and data fetch
  useEffect(() => {
    async function checkAuthAndLoadData() {
      try {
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
          return;
        }

        // Load news items
        const data = await getNews();
        setNews(data);
      } catch (err) {
        console.error("Dashboard init error:", err);
      } finally {
        setLoading(false);
      }
    }

    checkAuthAndLoadData();
  }, [router]);

  const handleLogout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    } else {
      localStorage.removeItem("mock_admin_session");
    }
    router.push("/admin/login");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("คุณแน่ใจหรือไม่ว่าต้องการลบข่าวประชาสัมพันธ์นี้?")) return;
    
    setDeletingId(id);
    try {
      const { error } = await deleteNewsItem(id);
      if (error) {
        alert("เกิดข้อผิดพลาดในการลบข่าว: " + error.message);
      } else {
        // Update local state
        setNews(news.filter(item => item.id !== id));
      }
    } catch (err) {
      console.error("Delete error:", err);
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-sky-500 border-t-transparent mx-auto"></div>
          <p className="text-sm text-slate-400 font-heading">กำลังโหลดข้อมูลระบบหลังบ้าน...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-10 font-sans">
      <div className="mx-auto max-w-6xl space-y-8">
        
        {/* Dashboard Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/10 pb-6">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.25em] text-sky-400 font-semibold font-heading">ADMIN PANEL</p>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-white">ระบบจัดการข้อมูลและข่าวสาร</h1>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <Link 
              href="/" 
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-4 py-2.5 text-xs font-semibold text-slate-300 transition"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>ดูหน้าเว็บหลัก</span>
            </Link>
            <button 
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500 hover:text-slate-950 hover:border-red-500 px-4 py-2.5 text-xs font-semibold transition-all cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>ออกจากระบบ</span>
            </button>
          </div>
        </div>

        {/* Dashboard Actions */}
        <div className="flex justify-between items-center bg-slate-900/40 rounded-2xl border border-white/5 p-4">
          <div className="text-sm text-slate-400 font-light">
            มีข่าวประชาสัมพันธ์ทั้งหมด <span className="text-white font-semibold">{news.length}</span> รายการ
          </div>
          
          <Link 
            href="/admin/news/new"
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 px-4 py-2.5 text-xs font-semibold text-slate-950 transition shadow-md shadow-sky-500/10 hover:shadow-sky-500/25 active:scale-95 cursor-pointer font-heading"
          >
            <Plus className="h-4 w-4" />
            <span>เพิ่มข่าวประชาสัมพันธ์</span>
          </Link>
        </div>

        {/* News Table/List */}
        {news.length > 0 ? (
          <div className="glass-panel rounded-3xl overflow-hidden shadow-xl border border-white/10">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5 font-heading text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    <th className="py-4 px-6">รูปปก</th>
                    <th className="py-4 px-6">หัวข้อข่าวสาร</th>
                    <th className="py-4 px-6">หมวดหมู่</th>
                    <th className="py-4 px-6">วันที่อัปเดต</th>
                    <th className="py-4 px-6 text-right">การจัดการ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-sm text-slate-300">
                  {news.map((item) => (
                    <tr key={item.id} className="hover:bg-white/5 transition-colors">
                      {/* Image Thumbnail */}
                      <td className="py-4 px-6">
                        <div className="h-12 w-20 rounded-lg bg-slate-900 border border-white/5 overflow-hidden flex items-center justify-center shrink-0">
                          {item.image ? (
                            <img 
                              src={item.image} 
                              alt="" 
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <ImageIcon className="h-5 w-5 text-slate-700" />
                          )}
                        </div>
                      </td>
                      
                      {/* Title */}
                      <td className="py-4 px-6 max-w-xs md:max-w-md">
                        <div className="font-semibold text-white truncate leading-snug">{item.title}</div>
                        {item.file_url && (
                          <div className="inline-flex items-center gap-1 text-[10px] text-sky-400 mt-1 font-light bg-sky-500/5 px-2 py-0.5 rounded border border-sky-500/10">
                            <FileText className="h-3 w-3" />
                            <span>มีไฟล์ PDF แนบ</span>
                          </div>
                        )}
                      </td>
                      
                      {/* Category */}
                      <td className="py-4 px-6">
                        <span className="inline-flex rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                          {item.category}
                        </span>
                      </td>
                      
                      {/* Date */}
                      <td className="py-4 px-6 text-slate-400 text-xs">
                        <div className="flex items-center gap-1 font-light">
                          <Clock className="h-3.5 w-3.5 text-slate-500" />
                          <span>
                            {new Date(item.date).toLocaleDateString("th-TH")}
                          </span>
                        </div>
                      </td>
                      
                      {/* Actions */}
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link 
                            href={`/admin/news/edit/${item.id}`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 border border-white/10 hover:bg-sky-500/10 hover:border-sky-500/30 text-slate-300 hover:text-sky-400 transition"
                            title="แก้ไขข่าว"
                          >
                            <Edit className="h-4.5 w-4.5" />
                          </Link>
                          <button 
                            disabled={deletingId === item.id}
                            onClick={() => handleDelete(item.id)}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 border border-white/10 hover:bg-red-500/10 hover:border-red-500/30 text-slate-400 hover:text-red-400 disabled:opacity-50 transition cursor-pointer"
                            title="ลบข่าว"
                          >
                            <Trash2 className="h-4.5 w-4.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="glass-panel rounded-3xl p-16 text-center max-w-xl mx-auto space-y-4">
            <AlertCircle className="h-12 w-12 text-slate-600 mx-auto" />
            <h3 className="font-heading text-lg font-bold text-white">ยังไม่มีข่าวสารในระบบ</h3>
            <p className="text-slate-400 text-sm">กรุณากดปุ่มเพิ่มข่าวประชาสัมพันธ์เพื่อป้อนบทความแรกของวิทยาลัย</p>
          </div>
        )}
      </div>
    </main>
  );
}
