export function Navbar() {
  return (
    <div className="p-4 sm:p-6">
      <nav className="flex items-center justify-between max-w-7xl mx-auto bg-white/80 backdrop-blur-md rounded-full px-6 py-4 border-2 border-[#2d2218] shadow-[4px_4px_0px_#2d2218]">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-tighter">🎥</span>
          <span className="font-bold text-xl tracking-tight text-[#2d2218]">TaiVideoNhanh</span>
        </div>
        <div className="hidden md:flex gap-8 font-semibold text-[#6b5a4b]">
          <a href="#features" className="hover:text-[#2d2218] transition-colors">
            Tính Năng
          </a>
          <a href="#pricing" className="hover:text-[#2d2218] transition-colors">
            Bảng Giá
          </a>
          <a
            className="text-[#e65c4f] font-bold hover:text-[#2d2218] transition-colors"
            href="/affiliate"
          >
            🤝 Tiếp Thị (20%)
          </a>
          <a href="#how" className="hover:text-[#2d2218] transition-colors">
            Cách Hoạt Động
          </a>
          <a className="hover:text-[#2d2218] transition-colors" href="/blog">
            Blog
          </a>
        </div>
        <div className="flex items-center gap-4">
          <a
            className="hidden sm:block font-bold text-[#2d2218] hover:opacity-70 transition-opacity"
            href="/login"
          >
            Đăng nhập
          </a>
          <a
            className="bg-[#f6a287] text-[#2d2218] px-5 py-2 rounded-full font-bold border-2 border-[#2d2218] shadow-[2px_2px_0px_#2d2218] hover:translate-y-[2px] hover:shadow-[0px_0px_0px_#2d2218] transition-all"
            href="/login?mode=signup"
          >
            Đăng Ký Nhận 10k
          </a>
        </div>
      </nav>
    </div>
  );
}
