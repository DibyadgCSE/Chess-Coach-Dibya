import { credentials } from "../data/content";

export default function Hero() {
  return (
    <section id="top" className="on-forest bg-forest pt-16 text-chalk">
      <div className="lg:grid lg:min-h-[min(78svh,46rem)] lg:grid-cols-2">
        <div className="flex items-center px-6 py-12 md:px-10 lg:justify-end lg:py-10 lg:pr-0">
          {/* Half of the 76rem page width, so the copy lines up with the sections below. */}
          <div className="w-full lg:max-w-[35.5rem]">
            <h1 className="max-w-[17ch] font-display text-[2.5rem] font-medium leading-[1.04] tracking-[-0.02em] sm:text-[3.25rem] xl:text-6xl">
              Help your child play their best tournament chess
            </h1>
            <p className="mt-5 max-w-[30rem] lg:max-xl:max-w-[26rem] text-lg leading-7 text-chalk-soft">
              One-to-one online coaching, month after month, built around your child’s own games.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#contact" className="btn bg-chalk text-ink hover:bg-white">
                Apply for your child
              </a>
              <a href="#results" className="btn border border-chalk/30 hover:bg-forest-raised">
                See student results
              </a>
            </div>
            {/* Word for word from Mrs. R.'s review in testimonials.ts. */}
            <figure className="mt-7 max-w-[30rem] lg:max-xl:max-w-[26rem] border-t border-chalk/20 pt-5">
              <blockquote className="text-balance text-lg leading-7">
                “My son began rated 1326 elo and has achieved a high of 1912.”
              </blockquote>
              <figcaption className="mt-1 text-[0.9375rem] leading-6 text-chalk-soft">
                Mrs. R., parent of Chauncey R.
              </figcaption>
            </figure>
            <p className="mt-2 text-[0.9375rem] leading-6 text-chalk-soft">
              Are you an adult player?{" "}
              <a href="#adult-improver" className="inline-flex min-h-11 items-center text-chalk underline underline-offset-4">
                See the adult program
              </a>
            </p>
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
        <dl className="wrap grid grid-cols-2 gap-x-6 gap-y-6 py-6 lg:grid-cols-4">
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
