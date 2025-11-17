import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  const tours = [
    {
      id: 1,
      title: "Khám phá Phú Quốc 3N2Đ",
      price: 4500000,
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
      description:
        "Tận hưởng vẻ đẹp hoang sơ của đảo ngọc, tham quan VinWonders, Grand World và lặn ngắm san hô.",
    },
    {
      id: 2,
      title: "Hà Giang – Vòng cung Đông Bắc",
      price: 4200000,
      image:
        "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1200&q=80",
      description:
        "Trải nghiệm cao nguyên đá Đồng Văn, cột cờ Lũng Cú và những con đường uốn lượn hùng vĩ.",
    },
    {
      id: 3,
      title: "Đà Lạt mộng mơ 4 ngày 3 đêm",
      price: 4200000,
      image:
        "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1200&q=80",
      description:
        "Check-in vườn hoa, Thung Lũng Tình Yêu và tận hưởng không khí se lạnh đặc trưng của cao nguyên.",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />

<div className="w-full px-4">
        <h1 className="text-3xl font-bold text-blue-600 text-center my-6">
          Khám phá sản phẩm ECMA-WD20306
        </h1>

        <p className="text-md text-gray-700 text-center max-w-3xl mx-auto">
          Hãy tận hưởng trải nghiệm du lịch chuyên nghiệp, mang lại cho bạn những
          khoảnh khắc tuyệt vời và nâng tầm cuộc sống. Chúng tôi cam kết mang đến
          những chuyến đi đáng nhớ, giúp bạn khám phá thế giới theo cách hoàn hảo
          nhất.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 my-10">
          {tours.map((tour) => (
            <div
              key={tour.id}
              className="bg-white rounded-2xl shadow hover:shadow-lg transition p-4"
            >
              <img
                src={tour.image}
                alt={tour.title}
                className="w-full h-48 object-cover rounded-xl"
              />

              <h3 className="font-semibold text-lg mt-3">{tour.title}</h3>
              <p className="text-gray-600 text-sm mt-1">{tour.description}</p>

              <p className="text-blue-600 font-bold mt-3">
                {tour.price.toLocaleString()}đ
              </p>

              <button className="mt-4 w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-xl font-medium transition">
                Xem chi tiết
              </button>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default App;
