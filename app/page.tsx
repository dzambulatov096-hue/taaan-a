"use client";

import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Элегантное платье",
    category: "Платья",
    price: 8500,
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800",
  },
  {
    id: 2,
    name: "Женский костюм",
    category: "Костюмы",
    price: 12500,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800",
  },
  {
    id: 3,
    name: "Повседневный образ",
    category: "Повседневная одежда",
    price: 6900,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800",
  },
  {
    id: 4,
    name: "Стильный образ",
    category: "Новинки",
    price: 9900,
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800",
  },
];

export default function Home() {
  const [category, setCategory] = useState("Все");
  const [cart, setCart] = useState<number[]>([]);

  const categories = [
    "Все",
    "Новинки",
    "Платья",
    "Костюмы",
    "Повседневная одежда",
  ];

  const filteredProducts =
    category === "Все"
      ? products
      : products.filter((product) => product.category === category);

  return (
    <main>
      <style jsx global>{`
        * { box-sizing: border-box; }
        body { margin: 0; font-family: Arial, sans-serif; background: #faf8f5; color: #292321; }
        button { cursor: pointer; font-family: inherit; }
        .header { display:flex; justify-content:space-between; align-items:center; padding:22px 7%; border-bottom:1px solid #e9e1dc; background:#faf8f5; }
        .logo { font-family: Georgia,serif; font-size:30px; letter-spacing:5px; }
        .nav { display:flex; gap:28px; font-size:13px; }
        .nav a { color:inherit; text-decoration:none; }
        .hero { min-height:570px; display:flex; align-items:center; padding:70px 10%; background:linear-gradient(90deg,rgba(35,25,24,.65),rgba(35,25,24,.05)),url('https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1800') center/cover; color:white; }
        .hero-content { max-width:520px; }
        .eyebrow { letter-spacing:4px; font-size:11px; }
        .hero h1 { font-family:Georgia,serif; font-weight:400; font-size:clamp(45px,7vw,76px); line-height:1.08; margin:25px 0; }
        .hero p { line-height:1.8; font-size:15px; }
        .main-button { display:inline-block; margin-top:25px; padding:16px 32px; background:#8b5c58; color:white; border:0; text-decoration:none; letter-spacing:2px; font-size:11px; }
        .section { padding:75px 7%; }
        .section-title { text-align:center; font-family:Georgia,serif; font-size:38px; font-weight:400; margin:0 0 12px; }
        .section-subtitle { text-align:center; color:#8c817b; font-size:13px; margin-bottom:38px; }
        .filters { display:flex; justify-content:center; gap:12px; flex-wrap:wrap; margin-bottom:35px; }
        .filter { padding:10px 17px; border:1px solid #ddd2ca; background:transparent; color:#514541; font-size:12px; }
        .filter.active { background:#8b5c58; color:white; border-color:#8b5c58; }
        .grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:22px; }
        .product-image { width:100%; aspect-ratio:3/4; object-fit:cover; background:#eee6df; }
        .product-name { font-family:Georgia,serif; font-size:18px; margin:14px 0 7px; }
        .product-category { color:#988b83; font-size:11px; }
        .product-price { font-size:14px; margin:10px 0; }
        .add-button { width:100%; padding:12px; background:#8b5c58; color:white; border:0; font-size:11px; letter-spacing:1px; }
        .about { background:#eee7e0; text-align:center; padding:75px 10%; }
        .about p { max-width:650px; margin:20px auto; line-height:1.9; color:#756963; font-size:14px; }
        .footer { background:#292321; color:#fff; padding:40px 7%; text-align:center; }
        .footer .logo { font-size:25px; }
        .cart-info { font-size:13px; }
        @media(max-width:800px) { .grid { grid-template-columns:repeat(2,minmax(0,1fr)); gap:15px; } .nav { gap:12px; font-size:11px; } .header { padding:18px 5%; } .hero { min-height:490px; padding:55px 7%; } .section { padding:55px 5%; } }
        @media(max-width:430px) { .logo { font-size:23px; letter-spacing:3px; } .nav { gap:9px; } .nav a { font-size:10px; } .hero h1 { font-size:46px; } .section-title { font-size:31px; } }
      `}</style>

      <header className="header">
        <div className="logo">TAAAN.A</div>
        <nav className="nav">
          <a href="#home">Главная</a>
          <a href="#catalog">Каталог</a>
          <a href="#about">О бренде</a>
        </nav>
        <div className="cart-info">Корзина: {cart.length}</div>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <div className="eyebrow">TAAAN.A COLLECTION</div>
          <h1>Стиль начинается с тебя</h1>
          <p>
            Женственность, элегантность и индивидуальность
            в каждой детали. Открой свою новую коллекцию.
          </p>
          <a href="#catalog" className="main-button">СМОТРЕТЬ КОЛЛЕКЦИЮ</a>
        </div>
      </section>

      <section className="section" id="catalog">
        <h2 className="section-title">Наша коллекция</h2>
        <p className="section-subtitle">Выбери свой неповторимый образ</p>

        <div className="filters">
          {categories.map((item) => (
            <button
              key={item}
              className={`filter ${category === item ? "active" : ""}`}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid">
          {filteredProducts.map((product) => (
            <article key={product.id}>
              <img className="product-image" src={product.image} alt={product.name} />
              <div className="product-name">{product.name}</div>
              <div className="product-category">{product.category}</div>
              <div className="product-price">
                {product.price.toLocaleString("ru-RU")} ₽
              </div>
              <button
                className="add-button"
                onClick={() => setCart((old) => [...old, product.id])}
              >
                ДОБАВИТЬ В КОРЗИНУ
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <h2 className="section-title">О бренде TAAAN.A</h2>
        <p>
          TAAAN.A — пространство женского стиля.
          Мы создаём образы, в которых каждая женщина
          чувствует себя красивой, уверенной и особенной.
        </p>
      </section>

      <footer className="footer">
        <div className="logo">TAAAN.A</div>
        <p>Женская одежда с характером</p>
        <p>© 2026 TAAAN.A. Все права защищены.</p>
      </footer>
    </main>
  );
}
