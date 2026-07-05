import Link from "next/link";
import { Header, Footer } from "@/app/components/layout";
import { getNews } from "@/app/lib/db";
import { Calendar, BookOpen, ArrowRight } from "lucide-react";

export const metadata = {
  title: "ข่าวประชาสัมพันธ์ | วิทยาลัยพณิชยการธนบุรี",
  description: "ข่าวประกาศ ข่าวประชาสัมพันธ์ ข่าวจัดซื้อจัดจ้าง และกิจกรรมล่าสุดของวิทยาลัยพณิชยการธนบุรี",
};

export default async function NewsPage() {
  const newsItems = await getNews();

  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden">
        {/* Banner Section */}
        <section className="relative border-b border-white/10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-950/20 via-slate-950 to-slate-950 px-6 py-20 lg:px-8">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-500/5 rounded-full blur-[100px] pointer-events-none"></div>
          
          <div className="relative z-10 mx-auto max-w-4xl text-center space-y-4">
            <p className="text-xs uppercase tracking-[0.25em] text-sky-400 font-semibold font-heading">
              NEWS & ANNOUNCEMENTS
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white tracking-tight">
              ข่าวประชาสัมพันธ์
            </h1>
            <div className="h-1.5 w-16 bg-sky-500 rounded-full mx-auto my-6"></div>
            <p className="max-w-2xl mx-auto text-lg text-slate-300 font-light leading-relaxed">
              เกาะติดกิจกรรมล่าสุด ข่าวประกาศจากทางวิทยาลัย และโครงการจัดซื้อจัดจ้างต่าง ๆ
            </p>
          </div>
        </section>

        {/* News List */}
        <section className="px-6 py-24 lg:px-8 max-w-7xl mx-auto">
          {newsItems.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {newsItems.map((news) => (
                <Link key={news.id} href={`/news/${news.id}`} className="group cursor-pointer">
                  <article className="glass-panel glass-panel-hover h-full flex flex-col rounded-2xl overflow-hidden shadow-lg">
                    {/* Image Container */}
                    <div className="relative aspect-video w-full bg-slate-900 overflow-hidden border-b border-white/10">
                      {news.image ? (
                        <img 
                          src={news.image} 
                          alt={news.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-sky-500/20 to-slate-900 flex items-center justify-center">
                          <BookOpen className="h-10 w-10 text-sky-500/40" />
                        </div>
                      )}
                      <span className="absolute top-4 left-4 z-10 inline-flex rounded-full bg-sky-500 px-3 py-1 text-xs font-semibold text-slate-950 uppercase tracking-wider">
                        {news.category}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <h3 className="font-heading text-lg font-bold text-white group-hover:text-sky-400 transition-colors line-clamp-2 leading-snug">
                          {news.title}
                        </h3>
                        <p className="text-sm text-slate-400 line-clamp-3 leading-relaxed font-light">
                          {news.excerpt || news.content}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-white/5 text-xs text-slate-500">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-sky-500/60" />
                          <time>
                            {new Date(news.date).toLocaleDateString("th-TH", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </time>
                        </div>
                        <span className="font-semibold text-sky-400 group-hover:text-sky-300 flex items-center gap-0.5">
                          <span>อ่านต่อ</span>
                          <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          ) : (
            <div className="glass-panel rounded-3xl p-16 text-center max-w-xl mx-auto space-y-4">
              <BookOpen className="h-12 w-12 text-slate-600 mx-auto" />
              <h3 className="font-heading text-lg font-bold text-white">ไม่มีข่าวสารในระบบ</h3>
              <p className="text-slate-400 text-sm">ปัจจุบันยังไม่มีข่าวสารหรือประกาศกิจกรรมใหม่เผยแพร่บนหน้าเว็บ</p>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
