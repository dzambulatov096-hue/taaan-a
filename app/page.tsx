"use client";

import { useMemo, useState } from "react";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  badge?: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "Элегантное платье",
    category: "Платья",
    price: 5900,
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800",
    badge: "NEW",
  },
  {
    id: 2,
    name: "Классический костюм",
    category: "Костюмы",
    price: 8900,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800",
  },
  {
    id: 3,
    name: "Бежевое пальто",
    category: "Верхняя одежда",
    price: 12500,
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800",
  },
  {
    id: 4,
    name: "Повседневный образ",
    category: "Костюмы",
    price: 7200,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800",
  },
  {
    id: 5,
    name: "Вечернее платье",
    category: "Платья",
    price: 9900,
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800",
  },
  {
    id: 6,
    name: "Стильный образ",
    category: "Аксессуары",
    price: 4500,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800",
  },
];

const categories = ["Все", "Платья", "Костюмы", "Верхняя одежда", "Аксессуары"];

export default function Home() {
  const [category, setCategory] = useState("Все");
  const [cart, setCart] = useState<number[]>([]);

  const filteredProducts = useMemo(
    () =>
      category === "Все"
        ? products
        : products.filter((product) => product.category === category),
    [category]
  );

  const money = (price: number) =>
    new Intl.NumberFormat("ru-RU").format(price) + " ₽";

  return (
    <main className="min-h-screen bg-[#f8f6f2] text-[#25231f]">
      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f8f6f2]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-2xl font-semibold tracking-[0.18em]"
          >
            TAAAN.A
          </button>
          <nav className="hidden gap-8 text-sm md:flex">
            <a href="#catalog">Каталог</a>
            <a href="#about">О бренде</a>
            <a href="#contacts">Контакты</a>
          </nav>
          <a href="#catalog" className="text-sm">
            Корзина ({cart.length})
          </a>
        </div>
      </header>

      <section className="relative flex min-h-[570px] items-center overflow-hidden bg-[#d9d0c4] md:min-h-[690px]">
        <img
          src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1800"
          alt="Коллекция TAAAN.A"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="relative mx-auto w-full max-w-7xl px-6 py-24 text-white">
          <p className="mb-5 text-xs tracking-[0.4em]">NEW COLLECTION</p>
          <h1 className="max-w-2xl text-5xl font-light leading-tight md:text-7xl">
            Твой стиль.
            <br />
            Твоя индивидуальность.
          </h1>
          <p className="mt-6 max-w-md text-sm text-white/85">
            Открой коллекцию женской одежды TAAAN.A.
            Создавай образы, которые отражают тебя.
          </p>
          <a
            href="#catalog"
            className="mt-9 inline-block bg-white px-9 py-4 text-xs font-semibold tracking-[0.18em] text-black transition hover:bg-[#e9dfd2]"
          >
            СМОТРЕТЬ КОЛЛЕКЦИЮ
          </a>
        </div>
      </section>

      <section id="catalog" className="mx-auto max-w-7xl px-5 py-20">
        <div className="mb-10 text-center">
          <p className="text-xs tracking-[0.35em] text-[#9b8068]">
            TAAAN.A COLLECTION
          </p>
          <h2 className="mt-3 text-3xl font-light md:text-4xl">
            Новая коллекция
          </h2>
          <p className="mt-3 text-sm text-gray-500">
            Найди образ, который подходит именно тебе
          </p>
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`border px-5 py-3 text-xs transition ${
                category === item
                  ? "border-black bg-black text-white"
                  : "border-black/20 bg-transparent hover:border-black"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-8">
          {filteredProducts.map((product) => (
            <article key={product.id} className="group">
              <div className="relative aspect-[3/4] overflow-hidden bg-[#e9e3dc]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                {product.badge && (
                  <span className="absolute left-3 top-3 bg-white px-3 py-2 text-[10px] tracking-widest">
                    {product.badge}
                  </span>
                )}
              </div>
              <div className="pt-4">
                <p className="text-[10px] uppercase tracking-widest text-gray-500">
                  {product.category}
                </p>
                <h3 className="mt-2 text-sm md:text-base">{product.name}</h3>
                <p className="mt-2 text-sm font-semibold">
                  {money(product.price)}
                </p>
                <button
                  onClick={() => setCart((current) => [...current, product.id])}
                  className="mt-4 w-full border border-black px-3 py-3 text-[10px] tracking-widest transition hover:bg-black hover:text-white"
                >
                  ДОБАВИТЬ В КОРЗИНУ
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="bg-[#e9e3dc] px-6 py-20 text-center">
        <p className="text-xs tracking-[0.35em] text-[#9b8068]">OUR PHILOSOPHY</p>
        <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-light leading-relaxed md:text-5xl">
          Красота в деталях.
          <br />
          Уверенность в каждом образе.
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-gray-600">
          TAAAN.A — одежда для женщин, которые ценят индивидуальность,
          комфорт и стиль.
        </p>
      </section>

      <footer id="contacts" className="bg-[#25231f] px-6 py-14 text-center text-white">
        <h2 className="text-2xl tracking-[0.2em]">TAAAN.A</h2>
        <p className="mt-4 text-sm text-white/60">
          Женская одежда. Твой стиль — твоя индивидуальность.
        </p>
        <p className="mt-8 text-xs tracking-widest text-white/40">
          © 2026 TAAAN.A. ALL RIGHTS RESERVED.
        </p>
      </footer>
    </main>
  );
}