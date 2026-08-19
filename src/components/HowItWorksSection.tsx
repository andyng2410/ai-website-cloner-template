interface Step {
  number: string;
  circleClassName: string;
  wrapperClassName: string;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    number: "1",
    circleClassName:
      "w-24 h-24 rounded-full bg-white border-[4px] border-[#2d2218] flex items-center justify-center text-3xl font-black shadow-[4px_4px_0px_#2d2218] mb-6 z-10",
    wrapperClassName: "relative z-10 flex flex-col items-center text-center",
    title: "Dán Link",
    description:
      "Copy link video từ Douyin, TikTok, Xiaohongshu và dán vào hệ thống.",
  },
  {
    number: "2",
    circleClassName:
      "w-24 h-24 rounded-full bg-[#f6a287] border-[4px] border-[#2d2218] flex items-center justify-center text-3xl font-black shadow-[4px_4px_0px_#2d2218] mb-6 z-10",
    wrapperClassName:
      "relative z-10 flex flex-col items-center text-center mt-10 md:mt-0",
    title: "AI Xử Lý",
    description:
      "Hệ thống tải video gốc, tách âm, dịch và lồng tiếng Việt hoàn toàn tự động.",
  },
  {
    number: "3",
    circleClassName:
      "w-24 h-24 rounded-full bg-[#a2d5c6] border-[4px] border-[#2d2218] flex items-center justify-center text-3xl font-black shadow-[4px_4px_0px_#2d2218] mb-6 z-10",
    wrapperClassName:
      "relative z-10 flex flex-col items-center text-center mt-10 md:mt-0",
    title: "Nhận Kết Quả",
    description:
      "Tải video đã hoàn thiện với chất lượng cao nhất, sẵn sàng đăng tải lên các nền tảng.",
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how"
      className="px-6 py-20 bg-[#fdf8ef] border-t-2 border-b-2 border-[#2d2218] my-10"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-5xl font-extrabold text-center mb-16 tracking-tight text-[#2d2218]">
          3 Bước Đơn Giản
        </h2>
        <div className="grid md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-12 h-1 border-t-4 border-dashed border-[#d4bca4] z-0 w-[66%] left-[16.66%]"></div>
          {steps.map((step) => (
            <div key={step.number} className={step.wrapperClassName}>
              <div className={step.circleClassName}>{step.number}</div>
              <h3 className="text-xl font-bold mb-3 text-[#2d2218]">{step.title}</h3>
              <p className="text-[#6b5a4b] font-medium">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
