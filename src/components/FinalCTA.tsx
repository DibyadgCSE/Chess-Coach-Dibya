import Reveal from "./Reveal";
import WhatsAppButton from "./WhatsAppButton";

export default function FinalCTA() {
  return (
    <section className="container-px mx-auto max-w-6xl py-24 md:py-32">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-forest px-8 py-16 text-center text-ivory md:px-16 md:py-24">
          {/* Decorative board grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            aria-hidden
            style={{
              backgroundImage:
                "linear-gradient(var(--color-ivory) 1px, transparent 1px), linear-gradient(90deg, var(--color-ivory) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-medium leading-tight tracking-tight md:text-5xl">
              Ready to level up your game?
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-lg text-ivory/75">
              Send me a message on WhatsApp and let's talk about where you are and
              where you want to be. The first conversation is free — no commitment.
            </p>
            <div className="mt-9 flex justify-center">
              <WhatsAppButton
                label="Start the conversation"
                className="bg-brass text-ink hover:bg-brass-light"
              />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
