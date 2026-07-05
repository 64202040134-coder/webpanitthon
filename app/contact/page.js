import { Header, Footer } from "@/app/components/layout";
import { siteContent } from "@/app/lib/data";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  Facebook, 
  Globe 
} from "lucide-react";

export const metadata = {
  title: "ติดต่อเรา | วิทยาลัยพณิชยการธนบุรี",
  description: "ข้อมูลติดต่อแผนที่การเดินทาง และแบบฟอร์มส่งข้อความติดต่อวิทยาลัยพณิชยการธนบุรี",
};

export default function ContactPage() {
  const { contact } = siteContent;

  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden">
        {/* Banner Section */}
        <section className="relative border-b border-white/10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-950/20 via-slate-950 to-slate-950 px-6 py-20 lg:px-8">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-500/5 rounded-full blur-[100px] pointer-events-none"></div>
          
          <div className="relative z-10 mx-auto max-w-4xl text-center space-y-4">
            <p className="text-xs uppercase tracking-[0.25em] text-sky-400 font-semibold font-heading">
              GET IN TOUCH
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white tracking-tight">
              ติดต่อสอบถาม
            </h1>
            <div className="h-1.5 w-16 bg-sky-500 rounded-full mx-auto my-6"></div>
            <p className="max-w-2xl mx-auto text-lg text-slate-300 font-light leading-relaxed">
              เรายินดีตอบทุกข้อสงสัยเกี่ยวกับการเรียนการสอน แผนกวิชาชีพ หรือการสมัครเข้าเรียนต่อ
            </p>
          </div>
        </section>

        {/* Contact Info & Form */}
        <section className="px-6 py-24 lg:px-8 max-w-7xl mx-auto">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            
            {/* Contact Details Card Grid */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <h2 className="font-heading text-2xl font-bold text-white tracking-tight">ข้อมูลช่องทางติดต่อ</h2>
                <p className="text-sm text-slate-400 font-light">สามารถติดต่อสอบถามงานราชการและแผนกต่าง ๆ ได้โดยตรง</p>
              </div>

              <div className="space-y-4">
                {/* Email Card */}
                <div className="glass-panel rounded-2xl p-6 flex gap-4 items-start">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-heading text-sm font-semibold text-slate-400">อีเมลสารบรรณ</h3>
                    <a href={`mailto:${contact.email}`} className="block text-base font-medium text-white hover:text-sky-400 transition-colors">
                      {contact.email}
                    </a>
                  </div>
                </div>

                {/* Phone Card */}
                <div className="glass-panel rounded-2xl p-6 flex gap-4 items-start">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-heading text-sm font-semibold text-slate-400">โทรศัพท์สายตรง</h3>
                    <a href={`tel:${contact.phone}`} className="block text-base font-medium text-white hover:text-sky-400 transition-colors">
                      {contact.phone}
                    </a>
                  </div>
                </div>

                {/* Location Card */}
                <div className="glass-panel rounded-2xl p-6 flex gap-4 items-start">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-heading text-sm font-semibold text-slate-400">ที่อยู่สถาบัน</h3>
                    <p className="text-sm text-slate-300 leading-relaxed font-light">
                      เลขที่ 20 ซอยบางแวก 3 แขวงคูหาสวรรค์ เขตภาษีเจริญ กรุงเทพมหานคร
                    </p>
                  </div>
                </div>

                {/* Operating Hours Card */}
                <div className="glass-panel rounded-2xl p-6 flex gap-4 items-start">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 shrink-0">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-heading text-sm font-semibold text-slate-400">เวลาทำการราชการ</h3>
                    <p className="text-sm text-slate-300 font-light">
                      {contact.hours} (วัน{contact.daysOfWeek === "Monday to Friday" ? "จันทร์ - ศุกร์" : contact.daysOfWeek})
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-6 border-t border-white/5 space-y-4">
                <h3 className="font-heading text-sm font-semibold text-white">ติดตามข่าวสารผ่านโซเชียล</h3>
                <div className="flex flex-wrap gap-3">
                  <a 
                    href={contact.facebook}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#1877f2]/10 border border-[#1877f2]/30 text-[#1877f2] hover:bg-[#1877f2] hover:text-white px-4 py-2 text-xs font-semibold transition-all cursor-pointer"
                  >
                    <Facebook className="h-4 w-4" />
                    <span>Facebook Page</span>
                  </a>
                  <a 
                    href="https://www.panitthon.ac.th"
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:bg-sky-500 hover:text-slate-950 hover:border-sky-500 px-4 py-2 text-xs font-semibold transition-all cursor-pointer"
                  >
                    <Globe className="h-4 w-4" />
                    <span>เว็บไซต์หลักเดิม</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="glass-panel rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 rounded-full blur-2xl"></div>
                
                <h3 className="font-heading text-xl font-bold text-white border-b border-white/10 pb-4 mb-6">
                  ส่งข้อความติดต่อวิทยาลัย
                </h3>

                <form className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider font-heading">
                        ชื่อ-นามสกุล
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="สมชาย ใจดี"
                        className="mt-2 w-full rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-sky-500 focus:bg-slate-900 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider font-heading">
                        เบอร์โทรศัพท์
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="081-234-5678"
                        className="mt-2 w-full rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-sky-500 focus:bg-slate-900 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider font-heading">
                      อีเมลติดต่อกลับ
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="somchai@example.com"
                      className="mt-2 w-full rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-sky-500 focus:bg-slate-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider font-heading">
                      หัวข้อเรื่องที่ติดต่อ
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="สอบถามการสมัครเรียนต่อ ระดับ ปวส."
                      className="mt-2 w-full rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-sky-500 focus:bg-slate-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider font-heading">
                      ข้อความ / รายละเอียด
                    </label>
                    <textarea
                      required
                      placeholder="พิมพ์รายละเอียดข้อคำถามหรือข้อร้องเรียนตรงนี้..."
                      rows={5}
                      className="mt-2 w-full rounded-xl border border-white/10 bg-slate-900/50 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-sky-500 focus:bg-slate-900 focus:outline-none resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 hover:bg-sky-400 py-3.5 font-heading text-sm font-semibold text-slate-950 transition shadow-lg shadow-sky-500/10 hover:shadow-sky-500/20 active:scale-95 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>ส่งข้อความ</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="border-t border-white/10 bg-slate-900/30 px-6 py-24 lg:px-8">
          <div className="max-w-7xl mx-auto space-y-10">
            <div className="text-center md:text-left space-y-2">
              <h2 className="font-heading text-2xl font-bold text-white tracking-tight">แผนที่และการเดินทาง</h2>
              <p className="text-sm text-slate-400 font-light">ตั้งอยู่ที่ซอยจรัญสนิทวงศ์ 13 (ซอยบางแวก) สามารถเดินทางมาด้วยรถสาธารณะหรือรถส่วนตัว</p>
            </div>
            
            <div className="rounded-3xl border border-white/10 overflow-hidden bg-slate-900 h-[450px] shadow-2xl relative">
              <iframe 
                src="https://maps.google.com/maps?q=วิทยาลัยพณิชยการธนบุรี&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="วิทยาลัยพณิชยการธนบุรี Google Maps"
                className="w-full h-full"
              ></iframe>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
