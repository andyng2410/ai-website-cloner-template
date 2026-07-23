const FAQS: { q: string; a: React.ReactNode }[] = [
  {
    q: "Tôi không biết code thì dùng được không?",
    a: "Hoàn toàn được! Mọi thao tác đều được AI hỗ trợ tự động. Sau khi mua, bạn chỉ cần đọc hướng dẫn đi kèm và làm theo từng bước. Không cần viết code hay thiết kế từ đầu.",
  },
  {
    q: "Đối với việc sử dụng Template 1 hoặc Template 2?",
    a: (
      <>
        Bạn <strong>nên dùng máy tính</strong> để chỉnh sửa template với AI cho dễ
        dàng. Tuy nhiên, sau khi chỉnh xong bạn có thể render/ghép video trên điện
        thoại bằng Adobe Premiere (đã có trên mobile và ghép video miễn phí).
      </>
    ),
  },
  {
    q: "Ngoài Antigravity thì dùng coding agent khác được không?",
    a: "Hoàn toàn được. Template không bị khoá vào Antigravity; bạn có thể dùng các coding agent như ChatGPT Codex, Claude Code, Codex CLI hoặc agent tương tự để đọc workflow, tạo slide, sửa nội dung và render video.",
  },
  {
    q: "Có dùng remote agent trên điện thoại để làm video được không?",
    a: "Được. Cách này phù hợp nếu bạn muốn dùng điện thoại để ra lệnh làm video. Bạn có thể dùng các remote agent như OpenClaw, Hermes, ChatGPT Codex hoặc agent điều khiển từ xa tương tự: bạn nhập yêu cầu trên mobile, chốt script, agent tự tạo slide, render video, thậm chí upload lên kênh cho bạn. Đây cũng chính là tương lai Escbase hướng tới.",
  },
  {
    q: "Mua xong nhận sản phẩm như thế nào?",
    a: "Sau khi thanh toán thành công qua PayOS, bạn sẽ được chuyển đến trang tải xuống để tải toàn bộ source code + Hướng dẫn sử dụng. Với Template 3 có thêm Video hướng dẫn sử dụng chi tiết.",
  },
  {
    q: "Có giới hạn số video tạo ra không?",
    a: "Không giới hạn! Mua 1 lần, bạn có thể tạo vô số video từ template này. Hoàn toàn không có phí ẩn hay phí hàng tháng.",
  },
  {
    q: "Không tốn thêm phí API là sao?",
    a: (
      <>
        Mua template xong bạn có thể bắt đầu tạo video ngay mà không cần trả thêm
        bất kỳ khoản phí nào cho AI tools. Nếu biết tận dụng credits miễn phí hàng
        tuần, hàng tháng của các nhà cung cấp AI, bạn có thể tạo video miễn phí
        không giới hạn. Ví dụ: 1 acc Gmail thông thường có thể edit được{" "}
        <strong>6–8 video/tuần</strong>, tạo voice với ElevenLabs{" "}
        <strong>3–4 video/tháng</strong> (10.000 credits/tháng).
      </>
    ),
  },
];

export function Faq() {
  return (
    <section className="faq" id="faq">
      <div className="container">
        <h2 className="section-title">
          Câu hỏi <span className="gradient-text">thường gặp</span>
        </h2>

        <div className="faq-list">
          {FAQS.map((item) => (
            <details className="faq-item" key={item.q}>
              <summary>
                <span>{item.q}</span>
                <i className="fa-solid fa-chevron-down" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
