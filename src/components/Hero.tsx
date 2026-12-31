import { credentials } from "../data/content";

export default function Hero() {
  return (
    <section id="top" className="on-forest bg-forest pt-16 text-chalk">
      <div className="lg:grid lg:min-h-[min(80svh,48rem)] lg:grid-cols-2">
        <div className="flex items-center px-6 py-12 md:px-10 lg:justify-end lg:py-16 lg:pr-0">
          {/* Half of the 76rem page width, so the copy lines up with the sections below. */}
          <div className="w-full lg:max-w-[35.5rem]">
            <h1 className="max-w-[13ch] font-display text-[2.75rem] font-medium leading-[1.04] tracking-[-0.02em] sm:text-6xl xl:text-[4.25rem]">
              Serious chess coaching for ambitious juniors
            </h1>
            <p className="mt-6 max-w-[30rem] lg:max-xl:max-w-[26rem] text-lg leading-7 text-chalk-soft">
              Ongoing one-to-one lessons online for US tournament kids, and for adults who want to
              improve. Every plan is built from the player's own games.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="btn bg-chalk text-ink hover:bg-white">
                Apply for coaching
              </a>
              <a href="#results" className="btn border border-chalk/30 hover:bg-forest-raised">
                See student results
              </a>
            </div>
          </div>
        </div>
        {/* On desktop the 33rem limit ends the photo in line with the page content below. */}
        <div className="relative mx-6 mb-8 aspect-square overflow-hidden rounded-2xl sm:aspect-[4/3] md:mx-10 md:mb-12 lg:my-10 lg:aspect-auto lg:max-w-[33rem]">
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
        <dl className="wrap grid grid-cols-2 gap-x-6 gap-y-6 py-8 lg:grid-cols-5">
          {credentials.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-sm text-chalk-soft">{s.label}</dt>
              <dd className="font-display text-2xl font-medium leading-none tabular-nums sm:text-3xl">{s.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
