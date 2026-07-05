import Link from "next/link";
import { Header, Footer } from "@/app/components/layout";
import { getNews, getNewsById } from "@/app/lib/db";
import { 
  Calendar, 
  ArrowLeft, 
  BookOpen, 
  Facebook, 
  FileText, 
  Download, 
  Share2,
  Bookmark
} from "lucide-react";

export const metadata = {
  title: "รายละเอียดข่าว | วิทยาลัยพณิชยการธนบุรี",
  description: "รายละเอียดข่าวประชาสัมพันธ์และประกาศทางการจากวิทยาลัยพณิชยการธนบุรี",
};

export async function generateStaticParams() {
  const newsItems = await getNews();
  return newsItems.map((news) => ({
    id: news.id.toString(),
  }));
}

export default async function NewsDetailPage({ params }) {
  const { id } = await params;
  const newsId = Number(id);
  const news = await getNewsById(newsId);

  if (!news) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-slate-950 px-6 py-24 lg:px-8 flex items-center justify-center">
          <div className="mx-auto max-w-md text-center space-y-6 glass-panel rounded-3xl p-8">
            <BookOpen className="h-12 w-12 text-sky-500/40 mx-auto" />
            <h1 className="font-heading text-2xl font-bold text-white">ไม่พบข้อมูลข่าวสาร</h1>
            <p className="text-slate-400 text-sm">ข่าวสารหลักที่คุณกำลังเข้าถึงไม่มีอยู่ในฐานข้อมูลของระบบหลังบ้านวิทยาลัย</p>
            <Link 
              href="/news" 
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-400 px-6 py-3 font-heading text-sm font-semibold text-slate-950 transition cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>กลับหน้าข่าวประชาสัมพันธ์</span>
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const allNews = await getNews();
  const otherNews = allNews.filter((item) => item.id !== news.id).slice(0, 3);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden pb-16">
        {/* Breadcrumb Navigation */}
        <section className="border-b border-white/10 bg-slate-950/80 px-6 py-4 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-400 font-heading">
              <Link href="/" className="transition hover:text-white hover:underline">หน้าแรก</Link>
              <span>/</span>
              <Link href="/news" className="transition hover:text-white hover:underline">ข่าวสาร</Link>
              <span>/</span>
              <span className="text-white truncate max-w-[200px] sm:max-w-xs">{news.title}</span>
            </div>
          </div>
        </section>

        {/* Article Details */}
        <section className="px-6 py-16 lg:px-8">
          <article className="mx-auto max-w-4xl space-y-8">
            {/* Header info */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex rounded-full bg-sky-500/10 border border-sky-500/20 px-3.5 py-1 text-xs font-semibold text-sky-400 uppercase tracking-wider">
                  {news.category}
                </span>
                <div className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-500">
                  <Calendar className="h-4 w-4 text-sky-500/60" />
                  <time>
                    {new Date(news.date).toLocaleDateString("th-TH", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                </div>
              </div>
              <h1 className="font-heading text-2xl sm:text-4xl font-bold text-white leading-snug">
                {news.title}
              </h1>
            </div>

            {/* Featured Image */}
            <div className="rounded-3xl border border-white/10 overflow-hidden bg-slate-900/40 p-3 sm:p-4 shadow-xl">
              {news.image ? (
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-950">
                  <img 
                    src={news.image} 
                    alt={news.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-full h-96 rounded-2xl bg-gradient-to-br from-sky-500/10 via-slate-900 to-slate-950 flex items-center justify-center border border-white/5">
                  <BookOpen className="h-20 w-20 text-sky-500/20" />
                </div>
              )}
            </div>

            {/* Article Content */}
            <div className="prose prose-invert max-w-none text-slate-300 font-light text-base sm:text-lg leading-relaxed whitespace-pre-line py-4">
              {news.content}
            </div>

            {/* Attachment File Card */}
            {news.file_url && (
              <div className="rounded-2xl border border-sky-500/20 bg-sky-500/5 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-inner">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
                    <FileText className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-heading text-base font-semibold text-white">เอกสารแนบข่าวประชาสัมพันธ์</h4>
                    <p className="text-xs text-slate-400 font-light">สามารถดาวน์โหลดเอกสารประกาศฉบับเต็มเพื่ออ่านเพิ่มเติม</p>
                  </div>
                </div>
                
                <a 
                  href={news.file_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-400 px-5 py-3 text-xs font-semibold text-slate-950 transition shadow-md shadow-sky-500/10 hover:shadow-sky-500/20 active:scale-95 cursor-pointer font-heading"
                >
                  <Download className="h-4 w-4" />
                  <span>ดาวน์โหลดประกาศ (PDF)</span>
                </a>
              </div>
            )}

            {/* Sharing Bar */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-sm text-slate-400">
              <Link 
                href="/news" 
                className="inline-flex items-center gap-2 hover:text-sky-400 transition-colors duration-200"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>กลับไปหน้าประกาศทั้งหมด</span>
              </Link>
              
              <div className="flex items-center gap-2">
                <span className="text-xs">แชร์ข่าวประชาสัมพันธ์:</span>
                <a 
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 border border-white/10 text-slate-400 hover:bg-sky-500 hover:text-slate-950 hover:border-sky-500 transition-all duration-300"
                >
                  <Facebook className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Related Articles */}
            {otherNews.length > 0 && (
              <div className="mt-16 border-t border-white/10 pt-16 space-y-6">
                <div className="flex items-center gap-2">
                  <Bookmark className="h-5 w-5 text-sky-400" />
                  <h2 className="font-heading text-2xl font-bold text-white tracking-tight">ข่าวสารอื่นๆ ที่เกี่ยวข้อง</h2>
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                  {otherNews.map((item) => (
                    <Link key={item.id} href={`/news/${item.id}`}>
                      <div className="group glass-panel glass-panel-hover rounded-2xl p-5 shadow-md flex flex-col justify-between h-full space-y-4">
                        <div className="space-y-3">
                          <span className="inline-flex rounded-full bg-sky-500/10 border border-sky-500/25 px-2.5 py-0.5 text-[10px] font-semibold text-sky-400 uppercase tracking-wide">
                            {item.category}
                          </span>
                          <h3 className="font-heading text-sm font-bold text-slate-200 group-hover:text-sky-400 transition-colors line-clamp-2 leading-snug">
                            {item.title}
                          </h3>
                        </div>
                        <time className="text-[10px] text-slate-500 mt-2 block">
                          {new Date(item.date).toLocaleDateString("th-TH")}
                        </time>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </article>
        </section>
      </main>
      <Footer />
    </>
  );
}
