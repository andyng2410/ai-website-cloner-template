const FEATURES = [
  {
    icon: "fa-wand-magic-sparkles",
    iconClass: "icon-1",
    title: "7 Scene Chuẩn Viral",
    desc: "Cấu trúc đã được test: Hook → Giải thích → Highlight → Luồng ý kiến → Hệ quả → CTA. Tỷ lệ giữ chân cao nhất.",
  },
  {
    icon: "fa-music",
    iconClass: "icon-2",
    title: "Âm Thanh Tích Hợp",
    desc: "Nhạc nền 5 thể loại (Ambient, Cinematic, Lo-fi, Piano, Dark). Hiệu ứng chuyển cảnh + reveal element đồng bộ.",
  },
  {
    icon: "fa-pen-nib",
    iconClass: "icon-3",
    title: "Script Voiceover 90s",
    desc: "Kịch bản được viết sẵn, khớp chính xác từng element trong video. Đưa vào ElevenLabs là ra audio cuốn hút.",
  },
  {
    icon: "fa-palette",
    iconClass: "icon-4",
    title: "Theme Tùy Chỉnh Dễ Dàng",
    desc: "Chỉ cần sửa 5 biến màu là có theme mới. Hỗ trợ Dark, Neon, Ice, Custom.",
  },
  {
    icon: "fa-robot",
    iconClass: "icon-5",
    title: "Tạo Video 7 Scene Với AI",
    desc: "AI tự động viết kịch bản, thiết kế scene và phối màu chủ đạo. Bạn chỉ cần cung cấp URL chủ đề, còn lại để AI lo.",
  },
  {
    icon: "fa-infinity",
    iconClass: "icon-6",
    title: "Mua 1 Lần Dùng Mãi Mãi",
    desc: "Không phí hàng tháng. Tạo vô số video từ 1 template.",
  },
  {
    icon: "fa-display",
    iconClass: "icon-5",
    title: "Web UI Quản Lý Dự Án",
    desc: "Quản lí nhiều dự án, xem trước nội dung và render video ngay trên máy bằng giao diện trực quan.",
  },
  {
    icon: "fa-coins",
    iconClass: "icon-1",
    title: "Không Tốn Thêm Phí API",
    desc: "Mua template xong bắt đầu tạo video ngay. Không cần trả thêm đồng nào cho AI tools.",
  },
  {
    icon: "fa-gift",
    iconClass: "icon-4",
    title: "Video Miễn Phí Không Giới Hạn",
    desc: "Tận dụng credits miễn phí hàng tuần/tháng của AI providers: 6–8 video/tuần với Gmail, 3–4 video/tháng với ElevenLabs.",
  },
];

export function Features() {
  return (
    <section className="features" id="tinh-nang">
      <div className="container">
        <h2 className="section-title">
          Tại sao chọn <span className="gradient-text">Escbase?</span>
        </h2>

        <div className="feature-grid">
          {FEATURES.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className={`feature-icon ${f.iconClass}`}>
                <i className={`fa-solid ${f.icon}`} />
              </div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
