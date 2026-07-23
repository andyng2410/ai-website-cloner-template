"use client";
import { useState } from "react";

export function Waitlist() {
  const [email, setEmail] = useState("");
  const [received, setReceived] = useState(false);
  const [status, setStatus] = useState<{ text: string; kind: string }>({
    text: "",
    kind: "",
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    // Demo clone: no backend — acknowledge locally.
    setReceived(true);
    setStatus({ text: "Cảm ơn bạn! Chúng tôi sẽ gửi cập nhật sớm nhất.", kind: "good" });
  };

  return (
    <div className="update-waitlist" id="email">
      <div>
        <span className="update-kicker">
          <i className="fa-solid fa-envelope-open-text" /> Nhận cập nhật
        </span>
        <h3>Muốn nhận cập nhật và đợt giảm giá tiếp theo?</h3>
      </div>
      <form className="update-waitlist-form" onSubmit={onSubmit}>
        <label htmlFor="updateWaitlistEmail">Email nhận thông báo</label>
        <div className="update-waitlist-row">
          <input
            id="updateWaitlistEmail"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="email@example.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit">Nhận cập nhật</button>
        </div>
        <div
          className={`update-waitlist-received${received ? "" : " hidden"}`}
          aria-live="polite"
        >
          <i className="fa-solid fa-circle-check" />
          <span>Đã nhận email</span>
        </div>
        <p className="update-consent">
          Không spam. Email chỉ dùng để gửi thông báo cập nhật/ưu đãi Escbase
          Template 3.
        </p>
        <p
          className={`update-waitlist-status${status.kind ? " " + status.kind : ""}`}
          aria-live="polite"
        >
          {status.text}
        </p>
      </form>
    </div>
  );
}
