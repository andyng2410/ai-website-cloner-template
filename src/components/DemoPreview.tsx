"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef } from "react";

type Demo = { label: string; poster: string; src: string };

const DEMOS: Demo[] = [
  { label: "Template 3", poster: "/images/thumbnail3-v2.jpg", src: "/videos/demo3-v2.mp4" },
  { label: "Template 2", poster: "/images/thumbnail2.jpg", src: "/videos/demo2.mp4" },
  { label: "Template 1", poster: "/images/thumbnail.jpg", src: "/videos/demo.mp4" },
];

export function DemoPreview() {
  const videosRef = useRef<(HTMLVideoElement | null)[]>([]);

  const togglePlay = (i: number) => {
    const vid = videosRef.current[i];
    if (!vid) return;
    if (vid.paused) {
      // pause every other demo video first
      videosRef.current.forEach((v, idx) => {
        if (v && idx !== i) v.pause();
      });
      vid.play();
    } else {
      vid.pause();
    }
  };

  return (
    <section className="preview" id="xem-truoc">
      <div className="container">
        <h2 className="section-title">
          Xem <span className="gradient-text">Demo</span>
        </h2>
        <p className="section-subtitle">
          Video mẫu được tạo từ template chỉ trong vài phút với sự hỗ trợ của AI.
        </p>

        <div className="video-grid">
          {DEMOS.map((d, i) => (
            <div className="video-box" key={d.label} onClick={() => togglePlay(i)}>
              <div className="video-label">{d.label}</div>
              <video
                ref={(el) => {
                  videosRef.current[i] = el;
                }}
                className="click-play"
                playsInline
                poster={d.poster}
                preload="metadata"
              >
                <source src={d.src} type="video/mp4" />
                Trình duyệt của bạn không hỗ trợ video.
              </video>
              <div className="play-overlay">
                <i className="fa-solid fa-play" />
              </div>
            </div>
          ))}
        </div>

        <div className="template12-preview-wrap">
          <div className="template12-preview-card">
            <div className="template12-preview-copy">
              <span className="template12-kicker">
                <i className="fa-solid fa-layer-group" /> Preview Template 1/2
              </span>
              <h3>Giao diện preview cơ bản</h3>
            </div>
            <div className="template12-preview-image">
              <img
                src="/images/template12-preview.png"
                alt="Preview Template 1 và Template 2"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
