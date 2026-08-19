export function FinalCtaSection() {
  return (
    <section className="px-6 py-20 bg-[#f6a287] text-center">
      <h2 className="text-3xl md:text-4xl font-extrabold text-[#2d2218] mb-4">
        Sẵn Sàng Xây Kênh Tiện Lợi & Hiệu Quả?
      </h2>
      <p className="text-[#4a3b2c] font-medium mb-10 max-w-xl mx-auto">
        Đăng ký ngay hôm nay để nhận 10.000đ trải nghiệm miễn phí lồng tiếng AI.
      </p>
      <a
        className="inline-block bg-[#2d2218] text-white px-10 py-5 rounded-full font-bold text-lg border-2 border-[#2d2218] shadow-[4px_4px_0px_#6b5a4b] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#6b5a4b] transition-all"
        href="/login?mode=signup"
      >
        Bắt Đầu Ngay - Miễn Phí
      </a>
    </section>
  );
}
