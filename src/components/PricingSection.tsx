export function PricingSection() {
  return (
    <section id="pricing" className="px-6 py-20 max-w-5xl mx-auto">
      <h2 className="text-3xl sm:text-5xl font-extrabold text-center mb-4 tracking-tight text-[#2d2218]">
        Bảng Giá Đơn Giản
      </h2>
      <p className="text-[#6b5a4b] font-medium text-lg text-center mb-16 max-w-2xl mx-auto">
        Thanh toán theo mức sử dụng, không cần gói cước cố định hàng tháng.
      </p>
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="bg-white p-8 rounded-[2rem] border-[3px] border-[#2d2218] shadow-[8px_8px_0px_#2d2218] flex flex-col">
          <h3 className="text-2xl font-black text-[#2d2218] mb-2">Tải Video Gốc</h3>
          <div className="text-[#6b5a4b] font-medium mb-6">Dành cho nhu cầu cơ bản</div>
          <div className="text-5xl font-black text-[#2d2218] mb-8">
            0đ <span className="text-lg font-medium text-[#8b7a6b]">/ video</span>
          </div>
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-start gap-3 font-medium text-[#4a3b2c]">
              <span className="text-[#f6a287] font-black">✓</span> Tải không có logo/watermark
            </li>
            <li className="flex items-start gap-3 font-medium text-[#4a3b2c]">
              <span className="text-[#f6a287] font-black">✓</span> Chất lượng cao nhất
            </li>
            <li className="flex items-start gap-3 font-medium text-[#4a3b2c]">
              <span className="text-[#f6a287] font-black">✓</span> Hỗ trợ 5+ nền tảng
            </li>
            <li className="flex items-start gap-3 font-medium text-[#4a3b2c]">
              <span className="text-[#f6a287] font-black">✓</span> Không giới hạn số lượng
            </li>
          </ul>
          <a
            href="#"
            className="text-center w-full bg-[#fdf9f1] text-[#2d2218] px-6 py-4 rounded-xl font-bold border-2 border-[#2d2218] hover:bg-[#e5dcd3] transition-colors"
          >
            Dùng Ngay
          </a>
        </div>
        <div className="bg-[#2d2218] text-white p-8 rounded-[2rem] border-[3px] border-[#2d2218] shadow-[8px_8px_0px_#f6a287] flex flex-col relative transform md:-translate-y-4">
          <div className="absolute -top-4 right-8 bg-[#f6a287] text-[#2d2218] px-4 py-1 rounded-full text-sm font-black border-2 border-[#2d2218] transform rotate-3">
            ĐƯỢC ƯA CHUỘNG
          </div>
          <h3 className="text-2xl font-black mb-2 text-white">Lồng Tiếng AI</h3>
          <div className="text-[#a89b8d] font-medium mb-6">
            Dành cho người kiếm tiền online
          </div>
          <div className="text-5xl font-black mb-8 text-white">
            3.000đ <span className="text-lg font-medium text-[#a89b8d]">/ video</span>
          </div>
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-start gap-3 font-medium text-[#d9cfc5]">
              <span className="text-[#a2d5c6] font-black">✓</span> Mọi tính năng của gói Tải Video Gốc
            </li>
            <li className="flex items-start gap-3 font-medium text-[#d9cfc5]">
              <span className="text-[#a2d5c6] font-black">✓</span> Tự động dịch sang Tiếng Việt
            </li>
            <li className="flex items-start gap-3 font-medium text-[#d9cfc5]">
              <span className="text-[#a2d5c6] font-black">✓</span> Lồng tiếng Việt cực tự nhiên
            </li>
            <li className="flex items-start gap-3 font-medium text-[#d9cfc5]">
              <span className="text-[#a2d5c6] font-black">✓</span> Tự động gắn phụ đề
            </li>
          </ul>
          <a
            className="text-center w-full bg-[#f6a287] text-[#2d2218] px-6 py-4 rounded-xl font-bold border-2 border-[#2d2218] hover:bg-[#e09177] transition-colors shadow-[4px_4px_0px_#2d2218]"
            href="/login?mode=signup"
          >
            Đăng Ký & Nhận 10k
          </a>
        </div>
      </div>
    </section>
  );
}
