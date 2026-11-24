import { createFileRoute } from "@tanstack/react-router";
import { Phone, MapPin, Clock, Flame, MessageCircle, Quote, Star } from "lucide-react";
import logo from "@/assets/logo-akpavi-sexy.png.asset.json";
import poisson from "@/assets/poisson-braise.jpg";
import charbon from "@/assets/braise-charbon.jpg";
import spago from "@/assets/spago.jpg";

const PHONE = "+22890341998";
const wa = (msg: string) => `https://wa.me/22890341998?text=${encodeURIComponent(msg)}`;
const DEFAULT_MSG = "Bonjour Mr Badji ! Je souhaite passer une commande chez AKPAVI Sexy 🐟🔥";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AKPAVI Sexy — Poisson braisé street food à Lomé | Mr Badji" },
      { name: "description", content: "Les recettes de Mr Badji : AKPAVI Sexy, poisson braisé à l'ivoirienne ou 100% charbon de bois, et Spago national. Amadahomé CAP & Agoè, Lomé. Commandez sur WhatsApp." },
      { property: "og:title", content: "AKPAVI Sexy — Les recettes de Mr Badji" },
      { property: "og:description", content: "Street food à Lomé : poisson braisé et Spago national. Commandez au 90 34 19 98." },
      { property: "og:type", content: "restaurant" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "Restaurant", name: "AKPAVI Sexy — Les recettes de Mr Badji", servesCuisine: ["Street food", "Poisson braisé"], telephone: "+228 90 34 19 98", address: { "@type": "PostalAddress", streetAddress: "Amadahomé CAP", addressLocality: "Lomé", addressCountry: "TG" } }) }],
  }),
  component: Index,
});

function WaButton({ msg = DEFAULT_MSG, label = "Commander sur WhatsApp" }: { msg?: string; label?: string }) {
  return (
    <a href={wa(msg)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded bg-primary px-6 py-3 font-bold uppercase tracking-wide text-primary-foreground shadow-lg transition hover:brightness-110">
      <MessageCircle className="h-5 w-5" /> {label}
    </a>
  );
}
function CallButton({ dark = false }: { dark?: boolean }) {
  return (
    <a href={`tel:${PHONE}`} className={`inline-flex items-center gap-2 rounded border-2 px-6 py-3 font-bold uppercase tracking-wide transition ${dark ? "border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary" : "border-foreground text-foreground hover:bg-foreground hover:text-background"}`}>
      <Phone className="h-5 w-5" /> 90 34 19 98
    </a>
  );
}

const dishes = [
  { img: poisson, tag: "Vedette", name: "AKPAVI_sexy", sub: "La braise à l'ivoirienne", desc: "Notre poisson signature mariné aux épices maison, braisé façon Abidjan et servi avec attiéké, oignons, tomates et piment frais." },
  { img: charbon, tag: "Tradition", name: "100% Braise", sub: "Au charbon de bois", desc: "Le poisson entier saisi lentement sur le vrai charbon de bois : peau croustillante, chair fondante et ce goût fumé inimitable." },
  { img: spago, tag: "Incontournable", name: "Spago_national", sub: "Le spaghetti de la rue", desc: "Spaghetti sauté à la sauce tomate pimentée, poivrons, oignons et œuf. Le classique street food qui cale bien." },
];

const reviews = [
  { name: "Mawuli", place: "Amadahomé", text: "Le poisson est bien braisé, la peau croustille et l’attiéké est frais. Je recommande l’AKPAVI Sexy avec le piment à part !" },
  { name: "Afi", place: "Agoè", text: "Enfin la vraie braise à Agoè ! Commande simple sur WhatsApp et poisson encore chaud à la récupération." },
  { name: "Kossi", place: "Lomé", text: "Le Spago est généreux et bien relevé. Une adresse street food que je garde pour mes soirées à Lomé." },
];

function Index() {
  return (
    <div className="font-sans">
      <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2">
          <a href="#" className="flex items-center gap-2"><img src={logo.url} alt="Logo AKPAVI Sexy" className="h-12 w-12 object-contain" /><span className="font-display text-xl uppercase">Mr Badji</span></a>
          <nav className="hidden gap-6 text-sm font-medium uppercase md:flex"><a href="#specialites" className="hover:text-primary">Spécialités</a><a href="#avis" className="hover:text-primary">Avis</a><a href="#adresses" className="hover:text-primary">Adresses</a><a href="#contact" className="hover:text-primary">Contact</a></nav>
          <a href={wa(DEFAULT_MSG)} target="_blank" rel="noopener noreferrer" className="rounded bg-primary px-4 py-2 text-sm font-bold uppercase text-primary-foreground">Commander</a>
        </div>
      </header>

      <section className="relative overflow-hidden bg-secondary text-secondary-foreground">
        <img src={charbon} alt="" width={1280} height={960} className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="mb-4 flex gap-3 text-sm font-bold uppercase tracking-widest text-primary"><span>#Restaurant</span><span>#StreetFood</span><span>#Lomé</span></p>
            <h1 className="font-display text-5xl uppercase leading-none md:text-7xl">Les recettes de <span className="text-primary">Mr Badji</span></h1>
            <p className="mt-4 font-display text-2xl uppercase tracking-wide md:text-3xl">AKPAVI Sexy & poissons braisés</p>
            <p className="mt-4 max-w-md opacity-80">La street food locale qui sent bon la braise. Poisson braisé à l'ivoirienne ou 100% charbon de bois, au cœur de Lomé.</p>
            <div className="mt-8 flex flex-wrap gap-3"><WaButton /><CallButton dark /></div>
          </div>
          <div className="mx-auto w-full max-w-sm rounded-full bg-background p-6 shadow-2xl ring-8 ring-primary">
            <img src={logo.url} alt="Restaurant AKPAVI Sexy & Poissons braisés" className="w-full" />
          </div>
        </div>
      </section>

      <section id="specialites" className="mx-auto max-w-6xl px-4 py-20">
        <p className="text-center text-sm font-bold uppercase tracking-widest text-primary"><Flame className="mr-1 inline h-4 w-4" />Nos spécialités</p>
        <h2 className="mt-2 text-center font-display text-4xl uppercase md:text-5xl">Le goût de la braise</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {dishes.map((d) => (
            <article key={d.name} className="group overflow-hidden rounded border bg-card shadow-sm">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={d.img} alt={d.name} loading="lazy" width={1280} height={960} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute left-3 top-3 rounded bg-primary px-2 py-1 text-xs font-bold uppercase text-primary-foreground">{d.tag}</span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl uppercase">{d.name}</h3>
                <p className="font-bold text-primary">{d.sub}</p>
                <p className="mt-3 text-sm text-muted-foreground">{d.desc}</p>
                <a href={wa(`Bonjour ! Je voudrais commander : ${d.name} (${d.sub}).`)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm font-bold uppercase text-primary hover:underline"><MessageCircle className="h-4 w-4" />Commander ce plat</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="avis" className="border-y bg-accent/40 py-20">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-center text-sm font-bold uppercase tracking-widest text-primary"><MessageCircle className="mr-1 inline h-4 w-4" />La parole est à vous</p>
          <h2 className="mt-2 text-center font-display text-4xl uppercase md:text-5xl">Ils ont goûté à la braise</h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-sm text-muted-foreground">Exemples de présentation, à remplacer par vos vrais retours clients.</p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {reviews.map((review) => (
              <article key={review.name} className="flex h-full flex-col rounded border bg-card p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-primary" role="img" aria-label="5 étoiles sur 5">
                    {Array.from({ length: 5 }).map((_, index) => <Star key={index} className="h-4 w-4 fill-primary" aria-hidden="true" />)}
                  </div>
                  <Quote className="h-8 w-8 text-primary/30" aria-hidden="true" />
                </div>
                <blockquote className="mt-5 flex-1 text-sm leading-7 text-muted-foreground">« {review.text} »</blockquote>
                <footer className="mt-6 border-t pt-4">
                  <p className="font-display text-xl uppercase">{review.name}</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-primary">{review.place}</p>
                </footer>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a href={wa("Bonjour Mr Badji ! Je souhaite laisser un avis après ma commande chez AKPAVI Sexy.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded border-2 border-foreground px-6 py-3 font-bold uppercase tracking-wide transition hover:bg-foreground hover:text-background"><MessageCircle className="h-5 w-5" />Donner mon avis</a>
          </div>
        </div>
      </section>

      <section id="adresses" className="bg-secondary py-20 text-secondary-foreground">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center font-display text-4xl uppercase md:text-5xl">Nos <span className="text-primary">points de vente</span></h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded border-2 border-primary p-8">
              <span className="inline-flex items-center gap-2 rounded bg-primary px-3 py-1 text-xs font-bold uppercase text-primary-foreground"><span className="h-2 w-2 animate-pulse rounded-full bg-primary-foreground" />Ouvert</span>
              <h3 className="mt-4 font-display text-3xl uppercase">Amadahomé CAP</h3>
              <p className="mt-3 flex items-center gap-2 opacity-80"><MapPin className="h-4 w-4" />Amadahomé, au niveau du CAP — Lomé</p>
              <p className="mt-2 flex items-center gap-2 opacity-80"><Clock className="h-4 w-4" />Tous les jours, du soir jusqu'à tard</p>
              <div className="mt-6"><WaButton msg="Bonjour ! Je souhaite commander au point Amadahomé CAP." label="Commander ici" /></div>
            </div>
            <div className="rounded border-2 border-primary p-8">
              <span className="inline-flex items-center gap-2 rounded bg-primary px-3 py-1 text-xs font-bold uppercase text-primary-foreground"><span className="h-2 w-2 animate-pulse rounded-full bg-primary-foreground" />Ouvert</span>
              <h3 className="mt-4 font-display text-3xl uppercase">Agoè</h3>
              <p className="mt-3 flex items-center gap-2 opacity-80"><MapPin className="h-4 w-4" />Agoè — Lomé</p>
              <p className="mt-2 flex items-center gap-2 opacity-80"><Clock className="h-4 w-4" />Tous les jours, du soir jusqu'à tard</p>
              <div className="mt-6"><WaButton msg="Bonjour ! Je souhaite commander au point Agoè." label="Commander ici" /></div>
            </div>
          </div>
        </div>
      </section>

      <footer id="contact" className="border-t-8 border-primary bg-background">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3">
          <div><img src={logo.url} alt="Logo AKPAVI Sexy" className="h-28 w-28 object-contain" /><p className="mt-2 text-sm text-muted-foreground">Les recettes de Mr Badji — #Restaurant #StreetFood à Lomé.</p></div>
          <div><h4 className="font-display text-xl uppercase">Nos spécialités</h4><ul className="mt-3 space-y-1 text-sm text-muted-foreground"><li>AKPAVI_sexy la braise à l'ivoirienne</li><li>100% braise au charbon de bois</li><li>Spago_national</li></ul></div>
          <div><h4 className="font-display text-xl uppercase">Commandes & contact</h4><p className="mt-3 text-2xl font-bold text-primary">+228 90 34 19 98</p><p className="text-sm text-muted-foreground">Appel & WhatsApp</p><div className="mt-4 flex flex-wrap gap-3"><WaButton label="WhatsApp" /><CallButton /></div></div>
        </div>
        <p className="border-t py-4 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} AKPAVI Sexy by Mr Badji</p>
      </footer>
    </div>
  );
}
