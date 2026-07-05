import { Header, Footer } from "@/app/components/layout";
import { staffData } from "@/app/lib/data";
import { 
  User, 
  ShieldCheck, 
  BookOpen, 
  Phone, 
  Mail, 
  Contact,
  Sparkles
} from "lucide-react";

export const metadata = {
  title: "บุคลากร | วิทยาลัยพณิชยการธนบุรี",
  description: "ผู้บริหาร คณะครูอาจารย์ และบุคลากรทางการศึกษาของวิทยาลัยพณิชยการธนบุรี",
};

export default function StaffPage() {
  const { executives, teachers } = staffData;

  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden">
        {/* Banner Section */}
        <section className="relative border-b border-white/10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-950/20 via-slate-950 to-slate-950 px-6 py-20 lg:px-8">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-500/5 rounded-full blur-[100px] pointer-events-none"></div>
          
          <div className="relative z-10 mx-auto max-w-4xl text-center space-y-4">
            <p className="text-xs uppercase tracking-[0.25em] text-sky-400 font-semibold font-heading">
              PEOPLE & STAFF
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white tracking-tight">
              คณะผู้บริหารและคณาจารย์
            </h1>
            <div className="h-1.5 w-16 bg-sky-500 rounded-full mx-auto my-6"></div>
            <p className="max-w-2xl mx-auto text-lg text-slate-300 font-light leading-relaxed">
              บุคลากรทางการศึกษาผู้อยู่เบื้องหลังการพัฒนาความรู้และจริยธรรมของนักเรียนวิทยาลัยพณิชยการธนบุรี
            </p>
          </div>
        </section>

        {/* Executives Section */}
        <section className="px-6 py-24 lg:px-8 max-w-7xl mx-auto">
          <div className="space-y-3 mb-16 text-center">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 mb-2">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h2 className="font-heading text-3xl font-bold text-white tracking-tight">คณะผู้บริหาร</h2>
            <p className="text-sm text-slate-400 max-w-lg mx-auto font-light">
              ผู้นำทิศทางและการบริหารงานของสถาบันเพื่อความเป็นเลิศทางการศึกษา
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 justify-center max-w-5xl mx-auto">
            {executives.map((staff) => (
              <div 
                key={staff.name} 
                className="glass-panel rounded-3xl p-6 md:p-8 flex flex-col items-center text-center space-y-5 shadow-xl relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-sky-500 to-blue-600"></div>
                {/* Photo Placeholder */}
                <div className="h-44 w-44 rounded-2xl bg-gradient-to-br from-sky-500/20 to-slate-900 border border-white/10 flex items-center justify-center overflow-hidden shadow-inner group-hover:scale-105 transition-transform duration-300">
                  <User className="h-20 w-20 text-sky-400/40" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading text-xl font-bold text-white tracking-wide">{staff.name}</h3>
                  <div className="inline-flex rounded-full bg-sky-500/10 border border-sky-500/20 px-3.5 py-1 text-xs font-semibold text-sky-400">
                    {staff.position}
                  </div>
                  <p className="text-xs text-slate-400 font-light">ฝ่ายงาน: {staff.department}</p>
                </div>
                
                <div className="pt-4 border-t border-white/5 w-full flex items-center justify-center gap-3">
                  <button className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 border border-white/10 hover:bg-sky-500 hover:text-slate-950 hover:border-sky-500 transition-all text-slate-400">
                    <Mail className="h-4.5 w-4.5" />
                  </button>
                  <button className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 border border-white/10 hover:bg-sky-500 hover:text-slate-950 hover:border-sky-500 transition-all text-slate-400">
                    <Phone className="h-4.5 w-4.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Teachers Section */}
        <section className="border-t border-white/10 bg-slate-900/30 px-6 py-24 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="space-y-3 mb-16 text-center">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 mb-2">
                <BookOpen className="h-5 w-5" />
              </div>
              <h2 className="font-heading text-3xl font-bold text-white tracking-tight">คณาจารย์และผู้สอน</h2>
              <p className="text-sm text-slate-400 max-w-lg mx-auto font-light">
                ผู้จัดการเรียนรู้ ฝึกทักษะวิชาชีพ และถ่ายทอดเทคโนโลยีสมัยใหม่
              </p>
            </div>

            <div className="grid gap-6 max-w-4xl mx-auto">
              {teachers.map((staff) => (
                <div 
                  key={staff.name} 
                  className="glass-panel rounded-2xl p-5 md:p-6 flex flex-col sm:flex-row items-center justify-between gap-6 hover:border-sky-500/30 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
                    <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-sky-500/15 to-slate-900 border border-white/10 flex items-center justify-center overflow-hidden shrink-0">
                      <User className="h-8 w-8 text-sky-400/30" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-heading text-lg font-bold text-white">{staff.name}</h3>
                      <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-sm">
                        <span className="text-sky-400 font-medium">{staff.position}</span>
                        <span className="text-slate-500 hidden sm:inline">•</span>
                        <span className="text-slate-400 font-light">{staff.department}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 shrink-0">
                    <a 
                      href={`mailto:${staff.name.replace(/[^A-Za-z0-9]/g, "") || "teacher"}@panitthon.ac.th`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white/5 border border-white/10 hover:bg-sky-500/10 hover:border-sky-500/30 px-4 py-2.5 text-xs font-semibold text-slate-300 hover:text-white transition-all cursor-pointer font-heading"
                    >
                      <Contact className="h-3.5 w-3.5 text-sky-400" />
                      <span>ข้อมูลการติดต่อ</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
