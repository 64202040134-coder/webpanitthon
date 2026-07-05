import { Header, Footer } from "@/app/components/layout";
import { programsData } from "@/app/lib/data";
import { 
  BookOpen, 
  Languages, 
  Calculator, 
  TrendingUp, 
  FileText, 
  Laptop, 
  Store, 
  Compass, 
  Truck,
  Sparkles,
  ArrowRight,
  ClipboardCheck,
  Award,
  Users
} from "lucide-react";

export const metadata = {
  title: "แผนกวิชา | วิทยาลัยพณิชยการธนบุรี",
  description: "สาขาและแผนกวิชาการเรียนการสอนระดับ ปวช. และ ปวส. ของวิทยาลัยพณิชยการธนบุรี",
};

// Map department codes to Lucide icons
const iconMap = {
  "SCI-001": BookOpen,
  "LANG-001": Languages,
  "ACC-001": Calculator,
  "BUS-001": TrendingUp,
  "SEC-001": FileText,
  "IT-001": Laptop,
  "RET-001": Store,
  "TOU-001": Compass,
  "LOG-001": Truck,
};

export default function DepartmentsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden">
        {/* Banner Section */}
        <section className="relative border-b border-white/10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-950/20 via-slate-950 to-slate-950 px-6 py-20 lg:px-8">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-500/5 rounded-full blur-[100px] pointer-events-none"></div>
          
          <div className="relative z-10 mx-auto max-w-4xl text-center space-y-4">
            <p className="text-xs uppercase tracking-[0.25em] text-sky-400 font-semibold font-heading">
              ACADEMIC DEPARTMENTS
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white tracking-tight">
              แผนกวิชาที่เปิดสอน
            </h1>
            <div className="h-1.5 w-16 bg-sky-500 rounded-full mx-auto my-6"></div>
            <p className="max-w-2xl mx-auto text-lg text-slate-300 font-light leading-relaxed">
              ศึกษาหลักสูตรประกาศนียบัตรวิชาชีพ (ปวช.) และประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.) ที่เน้นทักษะวิชาชีพและตอบสนองตลาดแรงงานสากล
            </p>
          </div>
        </section>

        {/* Departments Grid */}
        <section className="px-6 py-24 lg:px-8 max-w-7xl mx-auto">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {programsData.map((program) => {
              const IconComponent = iconMap[program.code] || BookOpen;
              return (
                <div 
                  key={program.code} 
                  className="group relative glass-panel glass-panel-hover rounded-3xl p-6 md:p-8 flex flex-col justify-between overflow-hidden"
                >
                  {/* Subtle background glow on card hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-sky-500/5 opacity-0 group-hover:opacity-100 transition duration-300"></div>
                  
                  <div className="relative z-10 space-y-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-500/10 border border-sky-500/20 text-sky-400 group-hover:bg-sky-500 group-hover:text-slate-950 transition-all duration-300 shadow-md">
                      <IconComponent className="h-7 w-7" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-heading text-lg font-bold text-white group-hover:text-sky-400 transition-colors">
                        {program.name}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed font-light">
                        {program.description}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                    <span className="text-xs font-semibold text-sky-400 bg-sky-500/10 border border-sky-500/20 px-3 py-1 rounded-full">
                      รหัสสาขา: {program.code}
                    </span>
                    <button className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-slate-400 group-hover:bg-sky-500 group-hover:text-slate-950 transition-all duration-300">
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Enrollment Guide */}
        <section className="border-t border-white/10 bg-slate-900/30 px-6 py-24 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-3 mb-16">
              <p className="text-xs uppercase tracking-[0.25em] text-sky-400 font-semibold font-heading">
                ADMISSION GUIDE
              </p>
              <h2 className="font-heading text-3xl font-bold text-white tracking-tight">
                ขั้นตอนและเกณฑ์การรับสมัคร
              </h2>
              <p className="max-w-xl mx-auto text-sm text-slate-400 font-light">
                เตรียมความพร้อมเพื่อเข้าเรียนต่อในวิทยาลัยพณิชยการธนบุรี
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
              <div className="glass-panel rounded-2xl p-8 relative overflow-hidden flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 font-bold font-heading text-lg">
                    1
                  </div>
                  <h3 className="font-heading text-lg font-bold text-white">เลือกสาขาและระดับชั้น</h3>
                  <p className="text-sm text-slate-400 leading-relaxed font-light">
                    ศึกษาแผนการเรียนวิชาชีพที่เหมาะสมกับความถนัด ทั้งระดับ ปวช. (ม.3) และระดับ ปวส. (ม.6/ปวช.)
                  </p>
                </div>
                <div className="text-xs text-sky-400/60 font-semibold">ขั้นตอนแรก</div>
              </div>

              <div className="glass-panel rounded-2xl p-8 relative overflow-hidden flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 font-bold font-heading text-lg">
                    2
                  </div>
                  <h3 className="font-heading text-lg font-bold text-white">ยื่นเอกสารการสมัคร</h3>
                  <p className="text-sm text-slate-400 leading-relaxed font-light">
                    ส่งหลักฐานการศึกษา ใบรับรองคะแนน สำเนาบัตรประชาชน และรูปถ่ายผ่านเว็บไซต์ระบบรับสมัครออนไลน์
                  </p>
                </div>
                <div className="text-xs text-sky-400/60 font-semibold">ขั้นตอนสอง</div>
              </div>

              <div className="glass-panel rounded-2xl p-8 relative overflow-hidden flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 font-bold font-heading text-lg">
                    3
                  </div>
                  <h3 className="font-heading text-lg font-bold text-white">สอบสัมภาษณ์และขึ้นทะเบียน</h3>
                  <p className="text-sm text-slate-400 leading-relaxed font-light">
                    เข้าร่วมการสอบสัมภาษณ์และชำระค่าธรรมเนียมการศึกษาเพื่อเป็นนักเรียน-นักศึกษาอย่างสมบูรณ์
                  </p>
                </div>
                <div className="text-xs text-sky-400/60 font-semibold">ขั้นตอนสุดท้าย</div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
