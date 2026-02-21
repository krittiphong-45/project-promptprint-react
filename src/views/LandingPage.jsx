import { useState } from "react";
import { Link } from "react-router-dom";

const LandingPage = () => {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");

  const handleChange = (event) => {
    setText(event.target.value);
  };

  const hadeleSubmit = (event) => {
    if (event) event.preventDefault();
    if (text.toLocaleLowerCase().trim() === "space") {
      setOpen(true);
      setText("");
    } else {
      setOpen(false);
      alert("Please retype");
    }
  };
  // ฟังก์ชันดักจับการกด Enter ใน Input
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      hadeleSubmit();
      setText("");
    }
  };
  return (
    <main className="min-h-screen ">
      {/* ==================== HERO SECTION ==================== */}
      <header className="min-h-screen w-full  flex bg-cover bg-center rounded-3xl bg-[url(https://res.cloudinary.com/dqvnspanc/image/upload/v1769151961/Desktop_-_1_nasmfr.png)] ">
        <section className="w-full flex flex-col justify-evenly gap-4 items-center md:flex-row">
          <div className="w-[40%] h-1/2 flex items-center justify-center  max-md:w-[90%]">
            {/* logo 3d */}
            <div className="relative">
              <img
                src="HomeWhiteTshirt1.png"
                alt="shirt"
                className="filter drop-shadow-[0_35px_35px_rgba(0,0,0,0.8)] w-full"
              />
              <div className="absolute top-25 -right-32 max-md:top-18 max-md:left-18">
                {open && (
                  <img
                    src="unnamed1.png"
                    alt="space design"
                    className="w-[50%]  opacity-90 mix-blend-multiply transition-all duration-500 scale-110"
                  />
                )}
              </div>
            </div>
          </div>
          {/* Content Overlay */}

          <div className="w-[90%] min-h-1/2  bg-gray-100/20 shadow-xl  rounded-3xl md:w-[50%] md:h-[60%] md:justify-center">
            <div className="h-full flex flex-col gap-2 items-center justify-center text-white px-4">
              {/* Header Text */}
              <div className="flex  flex-col justify-center text-center mb-8 space-y-4">
                <h1 className="text-2xl md:text-4xl  font-bold leading-tight">
                  Wear Your Imagination. Powered by AI.
                </h1>
                <div className="flex justify-center text-black">
                  <input
                    type="text"
                    value={text}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    className="block w-[90%] pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-full leading-5 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 sm:text-sm md:text-2xl"
                    placeholder="Type 'space' to design..."
                  />
                </div>
              </div>
              {/* Call-to-Action Button */}
              <button
                onClick={hadeleSubmit}
                className=" mb-2 py-4 px-12 bg-blue-500 text-xl font-bold  rounded-2xl hover:bg-linear-to-br from-blue-950 to-indigo-600 transition-colors"
              >
                Get Start
              </button>
            </div>
          </div>
        </section>
      </header>

      {/* ==================== FEATURES SECTION ==================== */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature 1 - Design */}
          <div className="text-center p-6 bg-white rounded-3xl shadow-md hover:shadow-xl transition-shadow duration-300">
            <div className="text-5xl mb-4">🎨</div>
            <h3 className="text-xl font-bold mb-2 text-gray-800">ออกแบบง่าย</h3>
            <p className="text-gray-600">
              ระบบออกแบบที่ใช้งานง่าย
              <br />
              ทำเองได้ทันที ไม่ต้องมีความรู้ด้านดีไซน์
            </p>
          </div>

          {/* Feature 2 - Speed */}
          <div className="text-center p-6 bg-white  rounded-3xl shadow-md hover:shadow-xl transition-shadow duration-300">
            <div className="text-5xl mb-4">⚡</div>
            <h3 className="text-xl font-bold mb-2 text-gray-800">ส่งไว</h3>
            <p className="text-gray-600">
              ผลิตและจัดส่งรวดเร็ว
              <br />
              ได้ของภายใน 3-5 วันทำการ
            </p>
          </div>

          {/* Feature 3 - Price */}
          <div className="text-center p-6 bg-white  rounded-3xl shadow-md hover:shadow-xl transition-shadow duration-300">
            <div className="text-5xl mb-4">💰</div>
            <h3 className="text-xl font-bold mb-2 text-gray-800">
              ราคาประหยัด
            </h3>
            <p className="text-gray-600">
              เริ่มต้นเพียง 200 บาท
              <br />
              คุณภาพดี ราคาย่อมเยา
            </p>
          </div>
        </div>
      </div>

      {/* ==================== POPULAR PRODUCTS SECTION ==================== */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-800">
            สินค้าราคาพิเศษพร้อมสกรีน
          </h2>
          <p className="text-center text-gray-600 mb-12">
            เสื้อยืดสกรีนคุณภาพสูง ดีไซน์สวย ราคาประหยัด
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                id: 1,
                name: "TC คอกลม สีขาว",
                price: "250",
                image: "White-Disc.png",
              },
              {
                id: 2,
                name: "TC คอกลม สีดำ",
                price: "250",
                image: "Black-Disc.png",
              },
              {
                id: 3,
                name: "เสื้อยืด Oversized",
                price: "290",
                image: "Red-Oversize.png",
              },
              {
                id: 4,
                name: "เสื้อคู่ สกรีน",
                price: "350",
                image: "Couple.png",
              },
            ].map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer hover:-translate-y-1 "
              >
                <div className="h-80 md:h-64 bg-linear-to-br from-gray-200 to-gray-300 flex items-center justify-center overflow-hidden ">
                  <img
                    src={`/${product.image}`}
                    alt={product.name}
                    className="w-full h-full object-cover max-md:object-[20%_20%]"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-bold mb-2 text-gray-800">
                    {product.name}
                  </h4>
                  <p className="text-red-600 font-bold text-lg">
                    ฿{product.price}
                  </p>
                  <button className="mt-3 w-full bg-blue-500 py-2 rounded-xl transition-colors hover:bg-linear-to-br from-blue-950 to-indigo-600">
                    <Link
                      to="login"
                      className="lg:block text-lg font-bold text-white hover:text-violet-600  transition-colors"
                    >
                      Details
                    </Link>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ==================== TESTIMONIALS SECTION (Optional) ==================== */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
          Review
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: "Mix, Netherland",
              rating: 5,
              comment: "คุณภาพดีมาก ราคาไม่แพง จัดส่งรวดเร็ว",
            },
            {
              name: "Juang, Bankgok",
              rating: 5,
              comment: "ออกแบบง่าย ได้เสื้อสวยตามใจ",
            },
            {
              name: "Ying, Prathumthani",
              rating: 5,
              comment: "บริการดี แอดมินตอบเร็ว ประทับใจมาก",
            },
          ].map((review, index) => (
            <div key={index} className="bg-white p-6 rounded-3xl shadow-md">
              <div className="flex mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400">
                    ⭐
                  </span>
                ))}
              </div>
              <p className="text-gray-600 mb-4 italic">"{review.comment}"</p>
              <p className="font-bold text-gray-800">- {review.name}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};
export default LandingPage;
