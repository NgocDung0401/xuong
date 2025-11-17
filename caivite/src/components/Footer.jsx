function Footer() {
  return (
    <footer className="bg-white border-t mt-10 py-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-2xl font-bold text-blue-600 mb-3">ECMA Travel</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Trải nghiệm những hành trình đáng nhớ cùng dịch vụ du lịch chuyên nghiệp.
            Khám phá – Tận hưởng – Lưu giữ khoảnh khắc tuyệt vời!
          </p>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-gray-700 mb-3">Liên kết nhanh</h4>
          <ul className="text-gray-600 space-y-2 text-sm">
            <li><a href="/" className="hover:text-blue-600 transition">Home</a></li>
            <li><a href="/about" className="hover:text-blue-600 transition">About</a></li>
            <li><a href="/booking" className="hover:text-blue-600 transition">Booking</a></li>
            <li><a href="/contact" className="hover:text-blue-600 transition">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-gray-700 mb-3">Liên hệ</h4>
          <ul className="text-gray-600 space-y-2 text-sm">
            <li>📍 Hà Nội, Việt Nam</li>
            <li>☎ 0123 456 789</li>
            <li>📧 contact@ecmatravel.com</li>
          </ul>
        </div>
      </div>

      <div className="text-center text-gray-500 text-sm mt-10">
        © 2025 ECMA Travel. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;