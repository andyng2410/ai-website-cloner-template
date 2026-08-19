export function Footer() {
  return (
    <footer className="px-6 py-12 bg-[#2d2218] text-[#d9cfc5]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">🎬</span>
            <span className="font-bold text-xl text-white">TaiVideoNhanh</span>
          </div>
          <p className="text-sm leading-relaxed">
            Nền tảng tải video không logo và lồng tiếng AI tiện dụng, hiệu quả.
            Giải pháp tối ưu cho nhà sáng tạo nội dung, Affiliate Marketer và
            người xây kênh.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-white mb-4">Tính Năng</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                className="hover:text-white transition-colors"
                href="/tai-video-douyin-khong-logo"
              >
                Tải video Douyin không logo
              </a>
            </li>
            <li>
              <a
                className="hover:text-white transition-colors"
                href="/tai-video-tiktok-khong-logo"
              >
                Tải video TikTok không watermark
              </a>
            </li>
            <li>
              <a
                className="hover:text-white transition-colors"
                href="/tai-video-xiaohongshu"
              >
                Tải video Xiaohongshu chất lượng cao
              </a>
            </li>
            <li>
              <a
                className="hover:text-white transition-colors"
                href="/tai-video-kuaishou-khong-logo"
              >
                Tải video Kuaishou không logo
              </a>
            </li>
            <li>
              <a
                className="hover:text-white transition-colors"
                href="/tai-video-bilibili"
              >
                Tải video Bilibili HD
              </a>
            </li>
            <li>
              <a
                className="hover:text-white transition-colors"
                href="/tai-video-facebook-hd"
              >
                Tải video Facebook HD
              </a>
            </li>
            <li>
              <a
                className="hover:text-white transition-colors"
                href="/tai-video-youtube"
              >
                Tải video YouTube MP4
              </a>
            </li>
            <li>
              <a
                className="hover:text-white transition-colors"
                href="/viet-hoa-anh-xiaohongshu"
              >
                Việt hóa ảnh Xiaohongshu AI
              </a>
            </li>
            <li>Lồng tiếng Việt tự động bằng AI</li>
            <li>Tạo phụ đề tiếng Việt tự động</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-white mb-4">Liên Kết</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#features" className="hover:text-white transition-colors">
                Tính năng
              </a>
            </li>
            <li>
              <a href="#pricing" className="hover:text-white transition-colors">
                Bảng giá
              </a>
            </li>
            <li>
              <a href="#how" className="hover:text-white transition-colors">
                Cách hoạt động
              </a>
            </li>
            <li>
              <a className="hover:text-white transition-colors" href="/login">
                Đăng nhập / Đăng ký
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#4a3b2c] pt-8 text-center text-sm">
        <p>
          © 2026 TaiVideoNhanh.com — Công cụ tiện dụng, hiệu quả giúp bạn xây
          kênh dễ dàng.
        </p>
      </div>
    </footer>
  );
}
