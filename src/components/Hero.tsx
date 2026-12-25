import { site } from "../data/site";

export default function Hero() {
  return (
    <section id="top" className="on-forest bg-forest pt-16 text-chalk">
      <div className="lg:grid lg:min-h-[min(80svh,48rem)] lg:grid-cols-2">
        <div className="flex items-center px-6 py-12 md:px-10 lg:justify-end lg:py-16 lg:pr-0">
          {/* Half of the 76rem page width, so the copy lines up with the sections below. */}
          <div className="w-full lg:max-w-[35.5rem]">
            <h1 className="max-w-[12ch] font-display text-[2.75rem] font-medium leading-[1.04] tracking-[-0.02em] sm:text-6xl xl:text-[4.25rem]">
              Chess coaching that shows up in your rating
            </h1>
            <p className="mt-6 max-w-[30rem] lg:max-xl:max-w-[26rem] text-lg leading-7 text-chalk-soft">
              One-to-one online lessons for US juniors and adults, built around your own games by a
              2000+ FIDE rated player. The first conversation is free.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="btn bg-chalk text-ink hover:bg-white">
                Start with a free chat
              </a>
              <a href="#results" className="btn border border-chalk/30 hover:bg-forest-raised">
                See student results
              </a>
            </div>
          </div>
        </div>
        <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-auto">
          <img
            src="/dibya-at-the-board.webp"
            alt="Dibya studying the position during a tournament game"
            width={990}
            height={995}
            className="absolute inset-0 h-full w-full object-cover object-[50%_20%]"
          />
        </div>
      </div>

      <div className="border-t border-chalk/15">
        <dl className="wrap grid grid-cols-2 gap-x-6 gap-y-6 py-8 lg:grid-cols-4">
          {site.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm text-chalk-soft">{s.label}</dt>
              <dd className="font-display text-3xl font-medium leading-none tabular-nums">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
