/* eslint-disable @next/next/no-img-element */
export function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-brand-row">
          <a className="hero-brand-link" href="/">
            <img src="/seo/logo-escbase.ico" alt="Escbase" />
            <span>Escbase Template</span>
          </a>
        </div>
        <div className="hero-badge-row">
          <div className="hero-badge">
            <i className="fa-solid fa-bolt" /> Template viral + Web UI render tự động
          </div>
        </div>
        <h1 className="hero-title">
          Tạo <span className="hero-video">Video</span>{" "}
          <span className="hero-viral">Viral</span>
          <br />
          Chỉ Trong 10 Phút
        </h1>
        <p className="hero-desc">
          Template tạo video với AI gồm các scene đã được tối ưu sẵn: hook giật
          gân, hiệu ứng animation, âm thanh chuyển cảnh, script voiceover 90 giây.
        </p>

        <div className="hero-cta-group">
          <a href="#bang-gia" className="btn btn-primary btn-glow">
            <i className="fa-solid fa-cart-shopping" /> Mua Template 1 — 49.000đ
          </a>
          <a href="#template3-update" className="btn btn-ghost">
            <i className="fa-solid fa-wand-magic-sparkles" /> Xem bản 83.v5.86
          </a>
          <a href="#xem-truoc" className="btn btn-ghost">
            <i className="fa-solid fa-play" /> Xem trước
          </a>
        </div>
        <div className="hero-trust">
          <div className="trust-item">
            <i className="fa-solid fa-check-circle" /> Mua 1 lần, dùng mãi mãi
          </div>
          <div className="trust-item">
            <i className="fa-solid fa-check-circle" /> Có Web UI render tự động
          </div>
          <div className="trust-item">
            <i className="fa-solid fa-check-circle" /> Có thể tạo free 0 giới hạn
          </div>
        </div>
      </div>
    </section>
  );
}
