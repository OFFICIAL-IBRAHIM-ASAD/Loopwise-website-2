import Scene from "@/components/Scene";
const steps = [
  ["Customer joins", "They scan your QR code and enter their name, email and phone number."],
  ["Card goes to their wallet", "Apple Wallet, Google Wallet or a web card. No app to download."],
  ["Staff verify each visit", "A quick scan by your team adds a stamp."],
  ["You bring them back", "See visit history, group customers and send campaigns."],
];
const btn = "rounded-full px-6 py-3 font-medium";
export default function Home() {
  return (
    <main>
      <nav className="sticky top-0 z-10 flex items-center justify-between bg-paper/90 px-6 py-4 backdrop-blur">
        <a href="#" className="font-display text-2xl font-extrabold">loopwise</a>
        <a href="#how" className="ml-auto mr-6">How it works</a>
        <a href="#start" className={`${btn} bg-pine text-paper`}>Get started</a>
      </nav>
      <section className="mx-auto grid max-w-7xl items-center gap-6 px-6 py-10 lg:grid-cols-2">
        <div>
          <h1 className="font-display text-6xl font-extrabold leading-[0.95] tracking-tight md:text-8xl">Make every customer come back.</h1>
          <p className="my-8 max-w-md text-lg">Digital loyalty cards, automated rewards and clear customer insights, all in one platform.</p>
          <a href="#start" className={`${btn} mr-3 inline-block bg-gold`}>Get started</a>
          <a href="#how" className={`${btn} inline-block border border-pine`}>See how it works</a>
        </div>
        <figure>
          <div className="h-[520px] md:h-[640px]" role="img" aria-label="Phone with a loyalty card collecting stamps, beside a merchant dashboard"><Scene /></div>
          <figcaption className="text-center text-sm opacity-70">Illustrative demo data</figcaption>
        </figure>
      </section>
      <section id="how" className="bg-pine px-6 py-24 text-paper">
        <ol className="mx-auto max-w-4xl">
          {steps.map(([t, b], i) => (
            <li key={t} className="grid gap-2 border-t border-paper/20 py-8 md:grid-cols-[4rem_1fr_1fr]">
              <span className="font-display text-3xl text-gold">{i + 1}</span>
              <h2 className="font-display text-3xl font-bold">{t}</h2><p>{b}</p>
            </li>
          ))}
        </ol>
      </section>
      <section id="start" className="px-6 py-32 text-center">
        <h2 className="mx-auto max-w-3xl font-display text-5xl font-extrabold">Your next loyal customer is one visit away.</h2>
        <p className="mt-6">Sign-up and demo booking are coming soon.</p>
      </section>
    </main>
  );
}
