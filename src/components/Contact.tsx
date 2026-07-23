export function Contact() {
  return (
    <section className="contact">
      <div className="container" style={{ textAlign: "center" }}>
        <h2 className="section-title">Cần hỗ trợ?</h2>
        <p style={{ color: "var(--text-secondary)", marginBottom: 24 }}>
          Mình hỗ trợ nhanh qua Messenger. Nhắn tin là được giải đáp ngay!
        </p>
        <a
          href="https://m.me/escbasexyz"
          target="_blank"
          rel="noopener"
          className="btn btn-primary btn-glow"
          style={{ width: "auto", maxWidth: "none", display: "inline-flex" }}
        >
          <i className="fa-brands fa-facebook-messenger" /> Nhắn tin Messenger
        </a>
      </div>
    </section>
  );
}
