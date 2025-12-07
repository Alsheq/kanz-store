export default function Home() {
  return (
    <main className="bg-white">

      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center bg-[url('/hero.jpg')] bg-cover bg-center">
        <div className="bg-black/40 w-full h-full absolute"></div>
        <div className="relative z-10 text-center text-white px-4 max-w-2xl">
          <h1 className="text-5xl font-bold mb-4">كنز — مجوهرات تليق بك</h1>
          <p className="text-lg mb-6">تسوقي أحدث تصاميم الذهب الفاخرة</p>
          <a href="#products" className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 rounded text-black font-semibold">
            تسوقي الآن
          </a>
        </div>
      </section>

      {/* Collections */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">تشكيلات كنز</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {["الذهب", "الخواتم", "الأساور"].map((col) => (
            <div key={col} className="relative group">
              <img
                src="/collection.jpg"
                className="rounded-lg group-hover:opacity-80 transition"
              />
              <h3 className="absolute bottom-4 right-4 bg-black/50 text-white px-4 py-2 rounded">
                {col}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">منتجات مميزة</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[1,2,3,4].map((p) => (
            <div key={p} className="border rounded-lg p-4 hover:shadow-lg transition">
              <img src="/product.jpg" className="rounded mb-4" />
              <h4 className="font-semibold mb-2">اسوارة ذهب 21</h4>
              <p className="text-yellow-600 font-bold mb-3">350 ريال</p>
              <button className="w-full py-2 bg-black text-white rounded hover:bg-gray-800">
                إضافة للسلة
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Why Us */}
      <section className="py-16 bg-gray-50 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-10">لماذا كنز؟</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {title: "شحن سريع", desc: "نوصله لباب بيتك بسرعة"},
            {title: "ذهب مضمون", desc: "عيار 18/21/22 معتمد"},
            {title: "استبدال مجاني", desc: "استبدال خلال 7 أيام"}
          ].map((item) => (
            <div key={item.title} className="p-6 bg-white rounded shadow">
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-10 text-center">
        <p>© 2025 كنز — جميع الحقوق محفوظة</p>
      </footer>

    </main>
  );
}
