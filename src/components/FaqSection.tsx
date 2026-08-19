import type { FaqItem } from "@/types/content";

const faqItems: FaqItem[] = [
  {
    question: "TaiVideoNhanh là gì?",
    answer:
      "TaiVideoNhanh là nền tảng SaaS cho phép bạn tải video từ Douyin, TikTok, Xiaohongshu không có logo/watermark hoàn toàn miễn phí. Ngoài ra, hệ thống còn hỗ trợ tự động dịch và lồng tiếng Việt bằng trí tuệ nhân tạo (AI) với chi phí chỉ 3.000đ/video.",
  },
  {
    question: "Tải video có miễn phí không?",
    answer:
      "Có! Tính năng tải video gốc (không logo, chất lượng cao) là hoàn toàn miễn phí, không giới hạn số lượng, không cần đăng ký tài khoản.",
  },
  {
    question: "Lồng tiếng AI hoạt động như thế nào?",
    answer:
      "Hệ thống sử dụng AI của OpenAI để dịch nội dung từ tiếng Trung sang tiếng Việt, sau đó dùng công nghệ Text-to-Speech (TTS) của Vbee để tạo giọng đọc tiếng Việt tự nhiên và ghép vào video gốc. Toàn bộ quá trình diễn ra tự động chỉ trong 1-2 phút.",
  },
  {
    question: "Giá lồng tiếng là bao nhiêu?",
    answer:
      "Mỗi video lồng tiếng có giá 3.000đ, không phân biệt độ dài. Khi đăng ký tài khoản mới, bạn được tặng ngay 10.000đ (tương đương 3 video miễn phí) để trải nghiệm.",
  },
  {
    question: "Tôi có thể nạp tiền bằng cách nào?",
    answer:
      "Hiện tại TaiVideoNhanh hỗ trợ nạp tiền qua chuyển khoản ngân hàng (VietQR). Số dư được cộng tự động ngay sau khi hệ thống nhận được giao dịch.",
  },
  {
    question: "Video lồng tiếng có thể dùng cho mục đích gì?",
    answer:
      "Bạn có thể dùng video đã lồng tiếng để đăng lên Facebook, TikTok, YouTube, Instagram phục vụ kinh doanh Affiliate Marketing, xây dựng Fanpage bán hàng, hoặc tạo nội dung cho kênh cá nhân.",
  },
  {
    question: "TaiVideoNhanh có hỗ trợ những nền tảng nào?",
    answer:
      "Hiện tại hệ thống hỗ trợ tải video từ Douyin, TikTok, Xiaohongshu, Kuaishou, Weibo và Bilibili. Chúng tôi liên tục cập nhật thêm các nền tảng mới.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="px-6 py-24 max-w-4xl mx-auto">
      <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-12 text-[#2d2218]">
        Câu Hỏi Thường Gặp
      </h2>
      <div className="max-w-3xl mx-auto space-y-4">
        {faqItems.map((item) => (
          <details
            key={item.question}
            className="group bg-white rounded-2xl border-2 border-[#2d2218] shadow-[3px_3px_0px_#2d2218] overflow-hidden"
          >
            <summary className="cursor-pointer px-6 py-5 font-bold text-[#2d2218] text-left flex items-center justify-between gap-4">
              <span>{item.question}</span>
              <span className="text-xl shrink-0 group-open:rotate-45 transition-transform">
                +
              </span>
            </summary>
            <div className="px-6 pb-5 text-[#6b5a4b] font-medium text-sm leading-relaxed border-t-2 border-dashed border-[#e5dcd3] pt-4">
              {item.answer}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
