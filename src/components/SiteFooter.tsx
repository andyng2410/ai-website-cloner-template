/* eslint-disable @next/next/no-img-element */
export function SiteFooter() {
  return (
    <footer className="footer" id="site-footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <a href="#" className="logo logo-center">
              <img
                src="/seo/logo-escbase.ico"
                alt="Escbase"
                style={{ width: 32, height: 32, borderRadius: 8, objectFit: "cover" }}
              />
              <span>Escbase</span>
            </a>
            <p>Template tạo video viral với AI. Tạo bởi Escbase.</p>
            <label className="footer-language">
              <span className="language-flag" aria-hidden="true">
                🇻🇳
              </span>
              <select
                className="language-select"
                aria-label="Chọn ngôn ngữ"
                defaultValue="vi"
              >
                <option value="vi">Tiếng Việt</option>
                <option value="en">English</option>
              </select>
            </label>
          </div>
          <div className="footer-links">
            <a href="#tinh-nang">Tính năng</a>
            <a href="#faq">FAQ</a>
            <a href="/affiliate">Affiliate</a>
            <a href="/terms">Điều khoản</a>
            <a href="/policy">Chính sách</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>@Escbase. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
