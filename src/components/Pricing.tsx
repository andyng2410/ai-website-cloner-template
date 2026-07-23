"use client";
import { useState } from "react";

const ROWS = [
  { icon: "fa-bullseye", label: "Mục tiêu" },
  { icon: "fa-robot", label: "Workflow AI" },
  { icon: "fa-wand-magic-sparkles", label: "Visual" },
  { icon: "fa-eye", label: "Preview" },
  { icon: "fa-video", label: "Render" },
  { icon: "fa-display", label: "Web UI" },
  { icon: "fa-user-check", label: "Phù hợp" },
] as const;

type Feat = { value: string; muted?: boolean };

type Card = {
  id: number;
  cardClass?: string;
  badge?: { text: string; premium?: boolean };
  title: string;
  subtitle: string;
  amount: string;
  original: string;
  feats: Feat[];
  cta: string;
};

const CARDS: Card[] = [
  {
    id: 1,
    title: "Template 1",
    subtitle: "Bản cơ bản + được nâng cấp",
    amount: "49.000",
    original: "49.000đ",
    cta: "Mua Template 1",
    feats: [
      { value: "Bản cơ bản để bắt đầu" },
      { value: "Cơ bản" },
      { value: "Đủ dùng" },
      { value: "Mở thủ công" },
      { value: "Ghép với audio thủ công", muted: true },
      { value: "Chưa có", muted: true },
      { value: "Người mới thử template" },
    ],
  },
  {
    id: 2,
    cardClass: "pricing-pro",
    badge: { text: "Pro" },
    title: "Template 2",
    subtitle: "Bản đẹp hơn + được nâng cấp",
    amount: "69.000",
    original: "69.000đ",
    cta: "Mua Template 2",
    feats: [
      { value: "Nhiều animation hơn" },
      { value: "Chạy nhanh hơn" },
      { value: "Nhiều animation hơn" },
      { value: "Mở thủ công" },
      { value: "Ghép với audio thủ công", muted: true },
      { value: "Chưa có", muted: true },
      { value: "Muốn bản đẹp hơn" },
    ],
  },
  {
    id: 3,
    cardClass: "pricing-premium",
    badge: { text: "83.v5.86", premium: true },
    title: "Template 3",
    subtitle: "Bản mới nhất + được nâng cấp",
    amount: "199.000",
    original: "199.000đ",
    cta: "Mua Template 3",
    feats: [
      { value: "Bản đầy đủ, mới nhất" },
      { value: "Thêm X workflow mới" },
      { value: "Sáng tạo + caption" },
      { value: "Có Editor trong Preview" },
      { value: "Web UI render tự động" },
      { value: "Quản lí nhiều project" },
      { value: "Muốn bản đẹp, rảnh tay" },
    ],
  },
];

export function Pricing() {
  const [paying, setPaying] = useState(false);
  const [promo, setPromo] = useState<Record<number, { text: string; kind: string }>>(
    {},
  );

  const startPayment = () => {
    setPaying(true);
    // Demo clone: no PayOS backend — simulate the link-creation loading state.
    setTimeout(() => setPaying(false), 1400);
  };

  const applyPromo = (e: React.FormEvent, id: number, code: string) => {
    e.preventDefault();
    if (!code.trim()) return;
    setPromo((p) => ({ ...p, [id]: { text: "Mã không hợp lệ hoặc đã hết hạn.", kind: "bad" } }));
  };

  return (
    <section className="pricing" id="bang-gia">
      <div className="container">
        <h2 className="section-title">
          Mua Ngay <span className="gradient-text">Hôm Nay</span>
        </h2>
        <p className="section-subtitle">
          Chọn phiên bản phù hợp với nhu cầu làm video của bạn.
        </p>

        <div className="pricing-grid">
          {CARDS.map((card) => (
            <PricingCard
              key={card.id}
              card={card}
              promoStatus={promo[card.id]}
              onPromo={applyPromo}
              onBuy={startPayment}
            />
          ))}
        </div>
      </div>

      <div className={`loading-overlay${paying ? " active" : ""}`} id="loadingOverlay">
        <div className="spinner" />
        <p>Đang tạo link thanh toán...</p>
      </div>
    </section>
  );
}

function PricingCard({
  card,
  promoStatus,
  onPromo,
  onBuy,
}: {
  card: Card;
  promoStatus?: { text: string; kind: string };
  onPromo: (e: React.FormEvent, id: number, code: string) => void;
  onBuy: (id: number) => void;
}) {
  const [code, setCode] = useState("");
  return (
    <div className={`pricing-card${card.cardClass ? " " + card.cardClass : ""}`}>
      {card.badge && (
        <div className={`pricing-badge${card.badge.premium ? " premium" : ""}`}>
          {card.badge.text}
        </div>
      )}
      <div className="pricing-card-header">
        <h3>{card.title}</h3>
        <p>{card.subtitle}</p>
      </div>
      <div className="price">
        <span className="currency">₫</span>
        <span className="amount">{card.amount}</span>
        <span className="original-price">{card.original}</span>
      </div>
      <ul className="pricing-features">
        {ROWS.map((row, i) => (
          <li key={row.label}>
            <span>
              <i className={`fa-solid ${row.icon}`} /> {row.label}
            </span>
            <strong className={card.feats[i].muted ? "muted-value" : undefined}>
              {card.feats[i].value}
            </strong>
          </li>
        ))}
      </ul>
      <form className="card-promo-form" onSubmit={(e) => onPromo(e, card.id, code)}>
        <label htmlFor={`promoCodeInput${card.id}`}>
          <i className="fa-solid fa-ticket" /> Promo
        </label>
        <div className="card-promo-row">
          <input
            className="promo-code-input"
            id={`promoCodeInput${card.id}`}
            name="promo"
            type="text"
            autoComplete="off"
            placeholder="Nhập mã"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <button type="submit" aria-label="Áp dụng mã promo" title="Áp dụng mã promo">
            <i className="fa-solid fa-check" />
          </button>
        </div>
        <div className={`promo-status${promoStatus?.kind ? " " + promoStatus.kind : ""}`}>
          {promoStatus?.text}
        </div>
      </form>
      <button
        className="btn btn-primary btn-large btn-glow"
        onClick={() => onBuy(card.id)}
      >
        <i className="fa-solid fa-cart-shopping" /> {card.cta}
      </button>
      <p className="card-note">Sản phẩm cần dùng trên máy tính để chỉnh sửa.</p>
    </div>
  );
}
