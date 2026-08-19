'use client';

import { useState, type FormEvent } from 'react';

export function HeroSection() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(false);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setError(true);
    }, 2000);
  };

  return (
    <main className="relative px-4 sm:px-6 pt-16 pb-24 text-center flex flex-col items-center overflow-hidden">
      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.2rem] font-extrabold text-[#2d2218] max-w-4xl leading-[1.1] mb-6 tracking-tight z-10 px-2">
        Nền Tảng Tải & Lồng Tiếng Xây Kênh <br className="hidden sm:block" />
        Nhanh – Tiện – Rẻ!
      </h1>
      <p className="text-base sm:text-lg md:text-xl text-[#6b5a4b] max-w-2xl font-medium mb-10 z-10 px-4">
        Tải video chất lượng cao không logo miễn phí. Trí tuệ nhân tạo tự động dịch và lồng tiếng
        Việt chuẩn xác, cực nhanh, cực rẻ giúp bạn sáng tạo nội dung và xây kênh mỗi ngày.
      </p>
      <form className="w-full max-w-2xl relative z-10" onSubmit={handleSubmit}>
        <div className="flex flex-col sm:flex-row gap-4 bg-white p-2 rounded-[2rem] sm:rounded-full border-4 border-dashed border-[#2d2218]">
          <div className="flex-1 flex items-center px-4 py-2">
            <span className="text-2xl mr-3 opacity-50">🔗</span>
            <input
              required
              placeholder="Dán link video Douyin, TikTok, Xiaohongshu..."
              className="w-full bg-transparent border-none outline-none font-medium text-lg text-[#2d2218] placeholder:text-[#a08f7f]"
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-[#d4bca4] text-[#2d2218] px-8 py-4 sm:py-0 rounded-full font-bold text-lg border-2 border-[#2d2218] hover:bg-[#c2aa91] transition-colors disabled:opacity-50"
          >
            {loading ? 'Đang xử lý...' : 'Phân Tích'}
          </button>
        </div>
        <p className="mt-4 text-sm font-semibold text-[#8b7a6b]">
          Hỗ trợ tải từ: Douyin, TikTok, Xiaohongshu, Kuaishou, Bilibili.
        </p>
      </form>
      {error && (
        <div className="mt-8 w-full max-w-2xl p-6 rounded-2xl border-2 border-[#2d2218] shadow-[4px_4px_0px_#2d2218] text-left bg-[#ffcdc2]">
          <h3 className="font-bold text-xl text-[#2d2218] mb-2">❌ Lỗi</h3>
          <p className="text-[#6b5a4b] font-medium mb-4">
            Không thể tải video từ link này. Nền tảng có thể đã chặn hoặc link không hợp lệ.
          </p>
        </div>
      )}
    </main>
  );
}
