function Header() {
  return (
    <nav className="bg-white shadow-md py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-600">ECMA Travel</h1>

        {/* Menu */}
        <ul className="flex items-center gap-6 font-medium text-gray-700">
          <li>
            <a href="/" className="hover:text-blue-600 transition">Home</a>
          </li>
          <li>
            <a href="/about" className="hover:text-blue-600 transition">About</a>
          </li>
          <li>
            <a href="/booking" className="hover:text-blue-600 transition">Booking</a>
          </li>
          <li>
            <a href="/contact" className="hover:text-blue-600 transition">Contact</a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Header;