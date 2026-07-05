import { Header, Footer } from "@/app/components/layout";
import { aboutContent } from "@/app/lib/data";
import { 
  Award, 
  Eye, 
  Compass, 
  Target,
  GraduationCap
} from "lucide-react";

export const metadata = {
  title: "เกี่ยวกับวิทยาลัย | วิทยาลัยพณิชยการธนบุรี",
  description: "ปรัชญา วิสัยทัศน์ อัตลักษณ์ และประวัติความเป็นมาของวิทยาลัยพณิชยการธนบุรี",
};

export default function AboutPage() {
  const { philosophy, vision, identity } = aboutContent;

  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden">
        {/* Banner Section */}
        <section className="relative border-b border-white/10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-950/20 via-slate-950 to-slate-950 px-6 py-20 lg:px-8">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-500/5 rounded-full blur-[100px] pointer-events-none"></div>
          
          <div className="relative z-10 mx-auto max-w-4xl text-center space-y-4">
            <p className="text-xs uppercase tracking-[0.25em] text-sky-400 font-semibold font-heading">
              ABOUT US
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white tracking-tight">
              เกี่ยวกับวิทยาลัย
            </h1>
            <div className="h-1.5 w-16 bg-sky-500 rounded-full mx-auto my-6"></div>
            <p className="max-w-2xl mx-auto text-lg text-slate-300 font-light leading-relaxed">
              ประวัติความเป็นมา ปรัชญา วิสัยทัศน์ และอัตลักษณ์ความเป็นพณิชยการธนบุรี
            </p>
          </div>
        </section>

        {/* Philosophy & Vision Section */}
        <section className="px-6 py-24 lg:px-8 max-w-7xl mx-auto grid gap-12 md:grid-cols-2">
          {/* Philosophy Card */}
          <div className="glass-panel glass-panel-hover rounded-3xl p-8 md:p-10 shadow-xl flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 rounded-full blur-2xl group-hover:bg-sky-500/10 transition-all"></div>
            <div className="space-y-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-500/10 border border-sky-500/20 text-sky-400">
                <Award className="h-7 w-7" />
              </div>
              <div className="space-y-3">
                <h2 className="font-heading text-2xl font-bold text-white">{philosophy.title}</h2>
                <div className="h-1 w-10 bg-sky-500 rounded-full"></div>
              </div>
              <p className="text-lg text-slate-200 leading-relaxed font-medium">
                “{philosophy.content}”
              </p>
            </div>
            <div className="mt-8 text-xs text-sky-400/60 font-heading">ปรัชญาประจำวิทยาลัย</div>
          </div>

          {/* Vision Card */}
          <div className="glass-panel glass-panel-hover rounded-3xl p-8 md:p-10 shadow-xl flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-all"></div>
            <div className="space-y-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                <Eye className="h-7 w-7" />
              </div>
              <div className="space-y-3">
                <h2 className="font-heading text-2xl font-bold text-white">{vision.title}</h2>
                <div className="h-1 w-10 bg-blue-500 rounded-full"></div>
              </div>
              <p className="text-base text-slate-300 leading-relaxed font-light">
                {vision.content}
              </p>
            </div>
            <div className="mt-8 text-xs text-blue-400/60 font-heading">วิสัยทัศน์และเป้าหมาย</div>
          </div>
        </section>

        {/* Identity & Uniqueness Section */}
        <section className="border-t border-white/10 bg-slate-900/30 px-6 py-24 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-3 mb-16">
              <p className="text-xs uppercase tracking-[0.25em] text-sky-400 font-semibold font-heading">
                IDENTITY & UNIQUENESS
              </p>
              <h2 className="font-heading text-3xl font-bold text-white tracking-tight">
                อัตลักษณ์ และ เอกลักษณ์
              </h2>
              <p className="max-w-xl mx-auto text-sm text-slate-400">
                คุณสมบัติและคุณลักษณะอันโดดเด่นของบุคลากรและสถานศึกษา
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
              {identity.items.map((item, idx) => (
                <div 
                  key={item.name} 
                  className="glass-panel rounded-2xl p-8 relative overflow-hidden flex gap-5 items-start"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 shrink-0 mt-1">
                    {idx === 0 ? <Compass className="h-6 w-6" /> : <Target className="h-6 w-6" />}
                  </div>
                  <div className="space-y-3">
                    <h3 className="font-heading text-xl font-bold text-white tracking-wide">{item.name}</h3>
                    <p className="text-base text-slate-300 leading-relaxed font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* History / Background Section */}
        <section className="border-t border-white/10 px-6 py-24 lg:px-8 max-w-7xl mx-auto">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs uppercase tracking-[0.25em] text-sky-400 font-semibold font-heading">
                OUR HISTORY
              </p>
              <h2 className="font-heading text-3xl font-bold text-white tracking-tight">
                ประวัติความเป็นมาของวิทยาลัย
              </h2>
              <div className="space-y-4 text-slate-300 font-light text-base leading-relaxed">
                <p>
                  วิทยาลัยพณิชยการธนบุรี ได้รับการสถาปนาขึ้นตามประกาศกระทรวงศึกษาธิการเมื่อวันที่ 23 กุมภาพันธ์ พ.ศ. 2500 เดิมชื่อว่า “โรงเรียนพณิชยการธนบุรี” โดยพระมหาระมัด โชติปาโล อดีตเจ้าอาวาสวัดบางแวก ได้เล็งเห็นถึงความสำคัญของการขยายโอกาสการศึกษาแก่เยาวชนในพื้นที่ธนบุรี จึงได้มอบที่ดินพร้อมอาคารไม้ที่รวบรวมทุนสร้างให้กับกระทรวงศึกษาธิการ
                </p>
                <p>
                  ต่อมาใน พ.ศ. 2514 โรงเรียนพณิชยการธนบุรีได้รับการอนุมัติให้ยกฐานะขึ้นเป็น “วิทยาลัยพณิชยการธนบุรี” และเปิดทำการเรียนการสอนในระดับที่สูงขึ้นเพื่อเสริมสร้างบุคลากรสายวิชาชีพด้านการค้าและเทคโนโลยีที่มีประสิทธิภาพสูงให้กับประเทศไทย
                </p>
              </div>
            </div>
            
            <div className="lg:col-span-5 relative">
              <div className="glass-panel rounded-3xl p-6 shadow-2xl space-y-4">
                <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-sky-500/20 via-slate-900 to-slate-950 border border-white/10 flex items-center justify-center overflow-hidden">
                  <GraduationCap className="h-16 w-16 text-sky-500/40" />
                </div>
                <div className="text-center">
                  <p className="text-xs text-slate-400">สถาบันการอาชีวศึกษากรุงเทพมหานคร</p>
                  <p className="text-sm font-semibold text-white mt-1">วิทยาลัยพณิชยการธนบุรี</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
