const posts = [
  {
    id: "DhJJZ6UCI6I",
    name: "Коллекция TAAAN.A",
    category: "NEW COLLECTION",
  },
  {
    id: "DhDJanPoKDR",
    name: "Образы TAAAN.A",
    category: "WOMEN'S STYLE",
  },
  {
    id: "DhLYkzvnh_D",
    name: "Новая подборка",
    category: "FASHION",
  },
  {
    id: "Dg2wJP5Ajpa",
    name: "Коллекция showroom",
    category: "STYLE",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f6f1] text-[#25231f]">

      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f8f6f1]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <a href="#" className="text-2xl font-semibold tracking-[0.2em]">
            TAAAN.A
          </a>

          <nav className="hidden gap-8 text-xs tracking-widest md:flex">
            <a href="#collection">КОЛЛЕКЦИЯ</a>
            <a href="#about">О БРЕНДЕ</a>
            <a href="#contacts">КОНТАКТЫ</a>
          </nav>

          <a
            href="https://www.instagram.com/taaan.a/"
            target="_blank"
            rel="noreferrer"
            className="text-xs tracking-widest"
          >
            INSTAGRAM ↗
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#ded5c9] px-6 py-32 text-center md:py-48">
        <div className="relative mx-auto max-w-4xl">
          <p className="text-xs tracking-[0.5em] text-[#806d5b]">
            WOMEN'S FASHION
          </p>

          <h1 className="mt-8 text-6xl font-light tracking-[0.12em] md:text-8xl">
            TAAAN.A
          </h1>

          <div className="mx-auto mt-8 h-px w-20 bg-[#9d8975]" />

          <p className="mt-8 text-sm tracking-[0.15em] md:text-base">
            ТВОЙ СТИЛЬ — ТВОЯ ИНДИВИДУАЛЬНОСТЬ
          </p>

          <a
            href="#collection"
            className="mt-12 inline-block bg-[#25231f] px-10 py-5 text-xs tracking-[0.2em] text-white transition hover:bg-[#806d5b]"
          >
            ОТКРЫТЬ КОЛЛЕКЦИЮ
          </a>
        </div>
      </section>

      <section id="collection" className="mx-auto max-w-7xl px-5 py-20">
        <div className="mb-14 text-center">
          <p className="text-xs tracking-[0.4em] text-[#9d8975]">
            DISCOVER TAAAN.A
          </p>

          <h2 className="mt-5 text-3xl font-light tracking-wider md:text-5xl">
            Наша коллекция
          </h2>

          <p className="mt-5 text-sm text-gray-500">
            Стиль, который говорит за тебя
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
          {posts.map((post) => (
            <article key={post.id} className="overflow-hidden">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs tracking-[0.2em]">
                  {post.category}
                </span>
                <span className="text-xs text-gray-400">TAAAN.A</span>
              </div>

              <div className="overflow-hidden border border-black/10 bg-white">
                <iframe
                  src={`https://www.instagram.com/p/${post.id}/embed/`}
                  title={post.name}
                  className="w-full"
                  height="620"
                  loading="lazy"
                  allowFullScreen
                  scrolling="no"
                />
              </div>

              <h3 className="mt-4 text-lg font-light">
                {post.name}
              </h3>

              <a
                href={`https://www.instagram.com/p/${post.id}/`}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block text-xs tracking-widest underline underline-offset-4"
              >
                СМОТРЕТЬ ПУБЛИКАЦИЮ ↗
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="bg-[#e8e0d6] px-6 py-24 text-center">
        <p className="text-xs tracking-[0.4em] text-[#806d5b]">
          ABOUT TAAAN.A
        </p>

        <h2 className="mx-auto mt-7 max-w-2xl text-3xl font-light leading-relaxed md:text-5xl">
          Элегантность начинается с тебя
        </h2>

        <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-gray-600">
          TAAAN.A — пространство женского стиля,
          индивидуальности и красоты.
          Выбирай образы, которые отражают именно тебя.
        </p>
      </section>

      <section id="contacts" className="px-6 py-20 text-center">
        <h2 className="text-3xl font-light tracking-[0.2em]">
          TAAAN.A
        </h2>

        <p className="mt-5 text-sm text-gray-500">
          Твой стиль — твоя индивидуальность.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-5 text-xs tracking-widest">
          <a
            href="https://www.instagram.com/taaan.a/"
            target="_blank"
            rel="noreferrer"
          >
            @TAAAN.A ↗
          </a>

          <a
            href="https://www.instagram.com/showroom_taaana/"
            target="_blank"
            rel="noreferrer"
          >
            @SHOWROOM_TAAANA ↗
          </a>
        </div>
      </section>

      <footer className="bg-[#25231f] px-5 py-8 text-center text-xs tracking-widest text-white/60">
        © 2026 TAAAN.A
      </footer>

    </main>
  );
}