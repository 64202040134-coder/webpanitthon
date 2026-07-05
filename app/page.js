import Link from "next/link";
import { Header, Footer } from "./components/layout";
import { systemLinks } from "./lib/data";
import { getNews } from "./lib/db";
import { 
  ArrowRight, 
  BookOpen, 
  Calendar, 
  Phone, 
  Mail, 
  MapPin, 
  ChevronRight, 
  Award, 
  Users, 
  Clock,
  Sparkles
} from "lucide-react";

export default async function Home() {
  const newsItems = await getNews();
  const featuredNews = newsItems.slice(0, 3);

  const stats = [
    { value: "69+", label: "ปีแห่งประวัติศาสตร์การศึกษา", icon: Clock },
    { value: "9+", label: "แผนกวิชาชีพทันสมัย", icon: BookOpen },
    { value: "10,000+", label: "ศิษย์เก่าและนักศึกษาประสบความสำเร็จ", icon: Users },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 px-6 lg:px-8 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-950/40 via-slate-950 to-slate-950">
          {/* Background glows */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-sky-500/10 blur-[120px] pointer-events-none glow-blue"></div>
          
          <div className="relative z-10 mx-auto max-w-7xl w-full grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-8 text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1.5 text-xs sm:text-sm text-sky-300 font-heading font-medium tracking-wide">
                <Sparkles className="h-4 w-4 text-sky-400" />
                <span>วิทยาลัยพณิชยการธนบุรี โฉมใหม่</span>
              </div>
              <div className="space-y-4">
                <h1 className="font-heading text-4xl sm:text-6xl font-bold leading-tight tracking-tight text-white">
                  สถาบันเด่น <br />
                  <span className="bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
                    เน้นสร้างนักวิชาชีพ
                  </span>
                </h1>
                <p className="max-w-xl text-lg text-slate-300 leading-relaxed font-light">
                  มุ่งมั่นพัฒนาคุณภาพการศึกษาสายอาชีพด้านบริหารธุรกิจ การท่องเที่ยว เทคโนโลยี และโลจิสติกส์ ด้วยการสอนที่ทันสมัยเพื่อตลาดแรงงานยุคดิจิทัล
                </p>
              </div>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link 
                  href="/news" 
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-400 px-6 py-3.5 font-heading text-sm font-semibold text-slate-950 transition shadow-lg shadow-sky-500/20 hover:shadow-sky-500/40 active:scale-95 cursor-pointer"
                >
                  <span>อ่านข่าวประชาสัมพันธ์</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link 
                  href="/contact" 
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 hover:border-sky-500/30 bg-white/5 hover:bg-sky-500/5 px-6 py-3.5 font-heading text-sm font-medium text-slate-200 hover:text-white transition cursor-pointer"
                >
                  <span>ติดต่อสอบถาม</span>
                </Link>
              </div>
            </div>

            {/* Stats Panel */}
            <div className="lg:col-span-5 w-full">
              <div className="glass-panel rounded-3xl p-8 space-y-6 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 rounded-full blur-2xl"></div>
                <h3 className="font-heading text-lg font-semibold text-slate-200 border-b border-white/10 pb-4">
                  ข้อมูลพื้นฐานวิทยาลัย
                </h3>
                <div className="space-y-6">
                  {stats.map((stat, idx) => {
                    const Icon = stat.icon;
                    return (
                      <div key={idx} className="flex items-center gap-4 group">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/10 border border-sky-500/20 text-sky-400 group-hover:bg-sky-500 group-hover:text-slate-950 transition-all duration-300">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-white tracking-tight">{stat.value}</div>
                          <div className="text-sm text-slate-400">{stat.label}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured News Section */}
        <section className="relative border-t border-white/10 bg-slate-900/30 px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-sky-400 font-semibold font-heading">
                  NEWS & EVENTS
                </p>
                <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  ข่าวเด่น / ประชาสัมพันธ์ล่าสุด
                </h2>
              </div>
              <Link 
                href="/news" 
                className="group inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-sky-400 hover:text-sky-300 transition-colors"
              >
                <span>ดูข่าวทั้งหมด</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {featuredNews.length > 0 ? (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {featuredNews.map((news) => (
                  <Link key={news.id} href={`/news/${news.id}`} className="group cursor-pointer">
                    <article className="glass-panel glass-panel-hover h-full flex flex-col rounded-2xl overflow-hidden shadow-lg">
                      {/* Image container */}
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
                          <h3 className="font-heading text-lg font-semibold text-white group-hover:text-sky-400 transition-colors line-clamp-2 leading-snug">
                            {news.title}
                          </h3>
                          <p className="text-sm text-slate-400 line-clamp-3 leading-relaxed">
                            {news.excerpt || news.content}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 pt-2 border-t border-white/5 text-xs text-slate-500">
                          <Calendar className="h-3.5 w-3.5 text-sky-500/60" />
                          <time>
                            {new Date(news.date).toLocaleDateString("th-TH", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </time>
                        </div>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="glass-panel rounded-2xl p-12 text-center">
                <p className="text-slate-400">ยังไม่มีข่าวสารในระบบขณะนี้</p>
              </div>
            )}
          </div>
        </section>

        {/* System Links Shortcuts */}
        <section className="relative px-6 py-24 lg:px-8 border-t border-white/10 bg-slate-950">
          <div className="mx-auto max-w-7xl">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
              <p className="text-xs uppercase tracking-[0.25em] text-sky-400 font-semibold font-heading">
                PORTALS & SYSTEM LINKS
              </p>
              <h2 className="font-heading text-3xl font-bold text-white tracking-tight">
                ทางลัดระบบสารสนเทศ
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed font-light">
                เข้าถึงระบบงานวิทยาลัยและการบริหารการศึกษาออนไลน์อย่างสะดวกรวดเร็ว
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {systemLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group glass-panel glass-panel-hover rounded-2xl p-6 shadow-md cursor-pointer flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="text-4xl filter grayscale group-hover:grayscale-0 transition-all duration-300">
                      {link.icon}
                    </div>
                    <h3 className="font-heading text-base font-semibold text-white group-hover:text-sky-400 transition-colors">
                      {link.name}
                    </h3>
                  </div>
                  <div className="mt-6 flex items-center justify-end text-xs font-semibold text-sky-400 group-hover:text-sky-300 transition-colors">
                    <span>เปิดระบบ</span>
                    <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Contact Banner */}
        <section className="border-t border-white/10 bg-gradient-to-b from-slate-900/40 to-slate-950 px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-5xl rounded-3xl glass-panel p-8 md:p-12 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center gap-10">
            <div className="absolute top-0 left-0 w-48 h-48 bg-sky-500/5 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="flex-1 space-y-4">
              <p className="text-xs uppercase tracking-[0.25em] text-sky-400 font-semibold font-heading">
                GET IN TOUCH
              </p>
              <h2 className="font-heading text-3xl font-bold text-white tracking-tight">
                สนใจติดต่อ / สมัครเรียน
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed font-light">
                หากท่านมีข้อสงสัยหรือต้องการสอบถามรายละเอียดเพิ่มเติมเกี่ยวกับการเรียนการสอน แผนกวิชาชีพ หรือระบบรับสมัคร สามารถส่งข้อความหรือเดินทางมาวิทยาลัยได้ทันที
              </p>
            </div>
            
            <div className="shrink-0 flex flex-col gap-4 w-full md:w-auto font-heading">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-400 px-6 py-3.5 text-sm font-semibold text-slate-950 transition shadow-lg active:scale-95 cursor-pointer text-center"
              >
                <MapPin className="h-4 w-4" />
                <span>ดูแผนที่และการติดต่อ</span>
              </Link>
              <a
                href="tel:02-467-0571"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-6 py-3.5 text-sm font-semibold text-slate-200 transition active:scale-95 text-center"
              >
                <Phone className="h-4 w-4 text-sky-400" />
                <span>โทรสายตรง: 02-467-0571</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
