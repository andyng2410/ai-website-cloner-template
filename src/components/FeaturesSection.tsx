interface Feature {
  emoji: string;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    emoji: "🚀",
    title: "Tốc độ chớp nhoáng",
    description:
      "Tải video góc cực nhanh. Hệ thống lồng tiếng AI xử lý 1 video chỉ trong vòng 1-2 phút.",
  },
  {
    emoji: "🗣️",
    title: "Giọng đọc siêu thực",
    description:
      "Sử dụng công nghệ AI hàng đầu (Vbee, OpenAI) cho ra giọng đọc tự nhiên như người thật.",
  },
  {
    emoji: "💰",
    title: "Chi phí siêu rẻ",
    description:
      "Tải video miễn phí 100%. Lồng tiếng chỉ 3.000đ/video. Thanh toán linh hoạt qua VietQR.",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="px-6 py-20 bg-[#2d2218] text-[#f3efe8] rounded-t-[3rem] sm:rounded-[3rem] mx-2 mb-10"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-5xl font-extrabold text-center mb-16 tracking-tight">
          Tại sao chọn TaiVideoNhanh?
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-[#3e3125] p-8 rounded-3xl border-2 border-[#5c4a38]"
            >
              <div className="text-4xl mb-4">{feature.emoji}</div>
              <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
              <p className="text-[#a89b8d] font-medium leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
