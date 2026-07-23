/* eslint-disable @next/next/no-img-element */
import { Waitlist } from "./Waitlist";

const CARDS = [
  {
    img: "/images/template3-preview-editor-new-v2.png",
    alt: "Preview Editor mới với caption karaoke",
    icon: "fa-closed-captioning",
    kicker: "Preview Editor mới",
    title: "Caption karaoke nổi bật hơn",
    desc: "Chỉnh màu, nhạc nền, âm thanh slide, phụ đề và script ngay trong Preview Editor.",
  },
  {
    img: "/images/template3-elevenlabs-api-highlight-v2.png",
    alt: "Hỗ trợ ElevenLabs API trong Escbase Template 3",
    icon: "fa-microphone-lines",
    kicker: "ElevenLabs API",
    title: "Render trực tiếp với ElevenLabs API trong Web UI",
    desc: "Chọn ElevenLabs, nhập Voice ID tuỳ chọn, chỉnh tốc độ audio và render bản nét hơn từ giao diện.",
  },
  {
    img: "/images/template3-social-upload-highlight-v2.png",
    alt: "Upload YouTube và Facebook Reels hỗ trợ multichannel",
    icon: "fa-cloud-arrow-up",
    kicker: "Upload social",
    title: "YouTube + Facebook chỉ với một nút",
    desc: "Hỗ trợ nhiều YouTube channel, nhiều Facebook page, metadata và trạng thái Draft/Private để duyệt trước.",
  },
];

const GUIDES = [
  {
    title: "Hướng dẫn sử dụng Template 3 bản 83.v4.86",
    desc: "Xem nhanh cách dùng Web UI để chọn project, render giọng, render video và chuẩn bị upload.",
    src: "/videos/template3-guide-v2.mp4",
  },
  {
    title: "Hướng dẫn sử dụng Template 3 bản 83.v5.86",
    desc: "Xem cách dùng bản 83.v5.86: dán link vào Agent, dựng video tự động, kiểm tra visual và upload YouTube/Facebook.",
    src: "/videos/template3-v5-guide.mp4",
  },
];

export function UpdateShowcase() {
  return (
    <section className="update-showcase" id="template3-update">
      <div className="container">
        <div className="update-heading">
          <span className="update-kicker">
            <i className="fa-solid fa-wand-magic-sparkles" /> Escbase Template 3 —
            83.v5.86
          </span>
          <h2 className="section-title">Bản 83.v5.86 có gì mới?</h2>
          <p className="section-subtitle">
            Preview Editor đẹp hơn, render giọng ElevenLabs qua API và upload
            YouTube/Facebook từ một nơi.
          </p>
        </div>

        <div className="update-grid">
          {CARDS.map((c) => (
            <article className="update-card" key={c.title}>
              <div className="update-image">
                <img src={c.img} alt={c.alt} />
              </div>
              <div className="update-copy">
                <span>
                  <i className={`fa-solid ${c.icon}`} /> {c.kicker}
                </span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            </article>
          ))}
        </div>

        {GUIDES.map((g) => (
          <div className="update-guide" key={g.title}>
            <div className="update-copy update-guide-copy">
              <span>
                <i className="fa-solid fa-circle-play" /> Video hướng dẫn
              </span>
              <h3>{g.title}</h3>
              <p>{g.desc}</p>
            </div>
            <div className="update-guide-video">
              <video
                controls
                playsInline
                poster="/images/template3-guide-thumbnail-v2.png"
                preload="metadata"
              >
                <source src={g.src} type="video/mp4" />
                Trình duyệt của bạn không hỗ trợ video.
              </video>
            </div>
          </div>
        ))}

        <Waitlist />
      </div>
    </section>
  );
}
