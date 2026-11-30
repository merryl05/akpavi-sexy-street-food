import { createFileRoute } from "@tanstack/react-router";
import { Phone, MapPin, Clock, Flame, MessageCircle, Quote, Star, Navigation } from "lucide-react";
import { locations, mapsEmbedUrl, mapsDirectionsUrl, mapsSearchUrl } from "@/lib/locations";
import logo from "@/assets/logo-akpavi-sexy.png.asset.json";
import cuisson from "@/assets/akpavi-sexy-cuisson.jpeg.asset.json";
import assiette from "@/assets/akpavi-sexy-assiette.jpeg.asset.json";
import braise from "@/assets/poissons-braise-charbon.jpeg.asset.json";
import heroVideo from "@/assets/braise-mr-badji.mp4.asset.json";
import spago from "@/assets/spago.jpg";
import chefStand from "@/assets/chef-badji-1.jpeg.asset.json";
import chefGrill from "@/assets/chef-badji-2.jpeg.asset.json";
import menuFlyer from "@/assets/menu-akpavi-sexy.jpeg.asset.json";

const PHONE = "+22890341998";
const wa = (msg: string) => `https://wa.me/22890341998?text=${encodeURIComponent(msg)}`;
const DEFAULT_MSG = "Bonjour Mr Badji ! Je souhaite passer une commande chez AKPAVI Sexy 🐟🔥";

/** Compte TikTok de Mr Badji : c'est là que sortent les actualités du stand. */
const TIKTOK_URL = "https://www.tiktok.com/@mr_badji";
const TIKTOK_HANDLE = "@mr_badji";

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
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "Restaurant", name: "AKPAVI Sexy — Les recettes de Mr Badji", servesCuisine: ["Street food", "Poisson braisé"], telephone: "+228 90 34 19 98", address: { "@type": "PostalAddress", streetAddress: "Amadahomé CAP", addressLocality: "Lomé", addressCountry: "TG" }, sameAs: ["https://www.tiktok.com/@mr_badji"] }) }],
  }),
  component: Index,
});

function WaButton({ msg = DEFAULT_MSG, label = "Commander sur WhatsApp" }: { msg?: string; label?: string }) {
  return (
    <a href={wa(msg)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded bg-primary px-6 py-3 font-bold uppercase tracking-wide text-primary-foreground shadow-lg transition hover:brightness-110">
      <MessageCircle className="h-5 w-5" /> {label}
    </a>
  );
}
function CallButton({ dark = false }: { dark?: boolean }) {
  return (
    <a href={`tel:${PHONE}`} className={`inline-flex min-h-12 items-center justify-center gap-2 rounded border-2 px-6 py-3 font-bold uppercase tracking-wide transition ${dark ? "border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary" : "border-foreground text-foreground hover:bg-foreground hover:text-background"}`}>
      <Phone className="h-5 w-5" /> 90 34 19 98
    </a>
  );
}

function TikTokIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.76-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

const dishes = [
  { img: assiette.url, tag: "Vedette", name: "AKPAVI_sexy", sub: "La braise à l'ivoirienne", desc: "Notre poisson signature mariné aux épices maison, braisé façon Abidjan et servi avec attiéké, oignons, tomates et piment frais." },
  { img: braise.url, tag: "Tradition", name: "100% Braise", sub: "Au charbon de bois", desc: "Le poisson entier saisi lentement sur le vrai charbon de bois : peau croustillante, chair fondante et ce goût fumé inimitable." },
  { img: spago, tag: "Incontournable", name: "Spago_national", sub: "Le spaghetti de la rue", desc: "Spaghetti sauté à la sauce tomate pimentée, poivrons, oignons et œuf. Le classique street food qui cale bien." },
];

type Review = { name: string; place: string; text: string };

/* Profils fictifs : prénoms togolais mélangés à des prénoms français. */
const reviewRowA: Review[] = [
  { name: "Kossi Amegan", place: "Amadahomé", text: "Le poisson est bien braisé, la peau croustille et l’attiéké est frais. Prenez le piment à part !" },
  { name: "Camille Dubois", place: "Lomé", text: "Première fois ici et je suis bluffée. Le goût de la braise est réel, on le sent dès l’entrée." },
  { name: "Afi Kpogo", place: "Agoè", text: "Enfin la vraie braise à Agoè ! Commande sur WhatsApp et poisson encore chaud à la récupération." },
  { name: "Théo Mensah", place: "Amadahomé", text: "Le Spago national est généreux et bien relevé. Parfait après le boulot, je reviens chaque vendredi." },
  { name: "Akouvi Tossou", place: "Agoè", text: "L’AKPAVI Sexy est ma préférée : la marinade est bien parfumée, rien à voir avec les autres." },
  { name: "Élodie Houndété", place: "Bè", text: "Service rapide et emballage propre. Le poisson braisé a très bien supporté le trajet jusqu’à chez moi." },
  { name: "Mawuli Agbeko", place: "Amadahomé", text: "Le poisson braisé au charbon, c’est autre chose. On sent la fumée et la chair reste tendre." },
];

const reviewRowB: Review[] = [
  { name: "Inès Dossou", place: "Agoè", text: "J’ai amené des amis de passage, tout le monde a reservi. Les prix sont honnêtes pour les portions." },
  { name: "Yawo Klutse", place: "Lomé", text: "Le piment maison me plaît, il est fort mais pas brûlant. Je le demande toujours à part." },
  { name: "Manon Aholou", place: "Amadahomé", text: "Commande passée à 20h, récupérée 25 minutes après. C’est rare d’être aussi ponctuel à Lomé." },
  { name: "Koku Edah", place: "Agoè", text: "Le poisson est frais et bien nettoyé. Rien à redire, je commande au moins deux fois par semaine." },
  { name: "Chloé Amegan", place: "Lomé", text: "Le Spago avec l’œuf, c’est mon repas du vendredi. Bien relevé, ça cale jusqu’au soir." },
  { name: "Sena Bouraima", place: "Amadahomé", text: "Ambiance de quartier, vraie braise, et le patron passe voir les clients. Ça change." },
  { name: "Nadège Lawson", place: "Agoè", text: "J’ai pris l’AKPAVI Sexy pour deux et on n’a rien laissé. Attiéké très frais, sauce parfaite." },
];

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="flex w-[280px] shrink-0 flex-col rounded border bg-card p-5 shadow-sm md:w-[360px]">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-display text-lg uppercase text-primary-foreground">{review.name.charAt(0)}</span>
        <div className="min-w-0">
          <p className="font-display text-lg uppercase leading-tight">{review.name}</p>
          <p className="text-[11px] font-bold uppercase tracking-widest text-primary">{review.place}</p>
        </div>
      </div>
      <blockquote className="mt-4 flex-1 text-sm leading-6 text-muted-foreground">« {review.text} »</blockquote>
      <div className="mt-3 flex items-center justify-between gap-3">
        <div className="flex shrink-0 gap-0.5 text-primary" role="img" aria-label="5 étoiles sur 5">
          {Array.from({ length: 5 }).map((_, index) => <Star key={index} className="h-3.5 w-3.5 fill-primary" aria-hidden="true" />)}
        </div>
        <Quote className="h-6 w-6 shrink-0 text-primary/25" aria-hidden="true" />
      </div>
    </article>
  );
}

function MarqueeRow({ items, reverse = false }: { items: Review[]; reverse?: boolean }) {
  return (
    <div className="marquee overflow-hidden">
      <div className={`marquee-track${reverse ? " marquee-track--reverse" : ""}`}>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 gap-5 pr-5 md:gap-6 md:pr-6" aria-hidden={copy === 1 ? true : undefined}>
            {items.map((review) => <ReviewCard key={review.name} review={review} />)}
          </div>
        ))}
      </div>
    </div>
  );
}

function Index() {
  return (
    <div className="font-sans">
      <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2">
          <a href="#" className="flex items-center gap-2"><img src={logo.url} alt="Logo AKPAVI Sexy" className="h-12 w-12 object-contain" /><span className="font-display text-xl uppercase">Mr Badji</span></a>
          <nav className="hidden gap-6 text-sm font-medium uppercase md:flex"><a href="#menu" className="hover:text-primary">Menu</a><a href="#specialites" className="hover:text-primary">Spécialités</a><a href="#chef" className="hover:text-primary">Le chef</a><a href="#actus" className="hover:text-primary">Actus</a><a href="#avis" className="hover:text-primary">Avis</a><a href="#adresses" className="hover:text-primary">Adresses</a><a href="#contact" className="hover:text-primary">Contact</a></nav>
          <div className="flex items-center gap-3">
            <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Voir le compte TikTok de Mr Badji" className="hidden h-10 w-10 items-center justify-center rounded border-2 border-foreground transition hover:bg-foreground hover:text-background md:flex">
              <TikTokIcon className="h-5 w-5" />
            </a>
            <a href={wa(DEFAULT_MSG)} target="_blank" rel="noopener noreferrer" className="rounded bg-primary px-4 py-2 text-sm font-bold uppercase text-primary-foreground">Commander</a>
          </div>
        </div>
      </header>

      <section className="relative isolate overflow-hidden bg-secondary text-secondary-foreground">
        <video
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-60"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={cuisson.url}
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src={heroVideo.url} type="video/mp4" />
        </video>
        <div className="absolute inset-0 -z-10 bg-secondary/55" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-secondary via-secondary/80 to-secondary/20" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-secondary to-transparent" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 md:min-h-[720px] md:grid-cols-2 md:py-24">
          <div>
            <p className="mb-4 flex flex-wrap gap-3 text-sm font-bold uppercase tracking-widest text-primary"><span>#Restaurant</span><span>#StreetFood</span><span>#Lomé</span></p>
            <h1 className="font-display text-4xl uppercase leading-none sm:text-5xl md:text-7xl">Les recettes de <span className="text-primary">Mr Badji</span></h1>
            <p className="mt-4 font-display text-2xl uppercase tracking-wide md:text-3xl">AKPAVI Sexy & poissons braisés</p>
            <p className="mt-4 max-w-md text-secondary-foreground/80">La street food locale qui sent bon la braise. Poisson braisé à l'ivoirienne ou 100% charbon de bois, au cœur de Lomé.</p>
            <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap"><WaButton /><CallButton dark /></div>
            <p className="mt-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-secondary-foreground/60"><Flame className="h-4 w-4 text-primary" />La braise en vrai, chez Mr Badji</p>
          </div>
          <div className="relative mx-auto w-full max-w-[300px] md:max-w-md">
            <div className="absolute -inset-5 rounded-full bg-primary/25 blur-3xl" aria-hidden="true" />
            <div className="relative rounded-full bg-background p-6 shadow-2xl ring-8 ring-primary md:p-8">
              <img src={logo.url} alt="Restaurant AKPAVI Sexy & Poissons braisés" width={500} height={500} className="w-full" />
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="relative scroll-mt-16 overflow-hidden bg-background py-14 md:py-20">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-primary/15 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2">
          <a href={menuFlyer.url} target="_blank" rel="noopener noreferrer" className="group relative mx-auto block w-full max-w-sm md:max-w-md md:-rotate-2 transition duration-500 md:hover:rotate-0" aria-label="Voir l’affiche du menu en grand">
            <div className="absolute -inset-3 rounded bg-primary" aria-hidden="true" />
            <img src={menuFlyer.url} alt="Affiche du menu AKPAVI Sexy et Poisson braisé — Les recettes de Mr Badji" width={1050} height={1439} className="relative w-full rounded shadow-2xl" />
            <span className="relative mt-3 block text-center text-xs font-bold uppercase tracking-widest text-primary-foreground md:hidden">Touchez l’affiche pour l’agrandir</span>
          </a>
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-primary"><Flame className="mr-1 inline h-4 w-4" />Le menu officiel</p>
            <h2 className="mt-2 font-display text-4xl uppercase leading-none sm:text-5xl md:text-6xl">Choisis ton poisson, <span className="text-primary">on s'occupe de la braise</span></h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div><h3 className="font-display text-2xl uppercase">Plats</h3><ul className="mt-2 space-y-1 text-muted-foreground"><li>Poisson braisé 100% charbon de bois</li><li>AKPAVI Sexy (la braise à l'ivoirienne)</li><li>Spago national</li></ul></div>
              <div><h3 className="font-display text-2xl uppercase">Accompagnements</h3><ul className="mt-2 space-y-1 text-muted-foreground"><li>Alloco</li><li>Frites</li><li>Attiéké</li><li>Akpan <span className="font-bold text-primary">(offert)</span></li></ul></div>
            </div>
            <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap"><WaButton msg="Bonjour Mr Badji ! J'ai vu le menu, je souhaite commander :" /><CallButton /></div>
          </div>
        </div>
      </section>

      <section id="specialites" className="scroll-mt-16 mx-auto max-w-6xl px-4 py-20">
        <p className="text-center text-sm font-bold uppercase tracking-widest text-primary"><Flame className="mr-1 inline h-4 w-4" />Nos spécialités</p>
        <h2 className="mt-2 text-center font-display text-4xl uppercase md:text-5xl">Le goût de la braise</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {dishes.map((d) => (
            <article key={d.name} className="group overflow-hidden rounded border bg-card shadow-sm">
              <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                <img src={d.img} alt={d.name} loading="lazy" width={960} height={1280} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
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

      <section id="chef" className="scroll-mt-16 bg-secondary py-16 text-secondary-foreground md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2 md:gap-14">
          <div className="grid grid-cols-5 gap-3">
            <img src={chefGrill.url} alt="Mr Badji en train de badigeonner les poissons sur la braise" loading="lazy" width={720} height={1080} className="col-span-3 row-span-2 h-full w-full rounded object-cover shadow-2xl ring-4 ring-primary" />
            <img src={chefStand.url} alt="Le stand AKPAVI Sexy de nuit, Mr Badji au grill dans la fumée" loading="lazy" width={1080} height={708} className="col-span-2 aspect-[3/4] h-full w-full rounded object-cover object-[45%_center] shadow-xl" />
            <div className="col-span-2 flex flex-col justify-center rounded bg-primary p-4 text-primary-foreground">
              <Flame className="h-6 w-6" />
              <p className="mt-2 font-display text-xl uppercase leading-tight">Cuit devant vous</p>
            </div>
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-primary"><Flame className="mr-1 inline h-4 w-4" />Le chef</p>
            <h2 className="mt-2 font-display text-4xl uppercase leading-none sm:text-5xl md:text-6xl">Mr Badji, <span className="text-primary">aux commandes de la braise</span></h2>
            <p className="mt-6 text-secondary-foreground/80">Chaque soir, c'est Mr Badji lui-même qui marine, badigeonne et retourne les poissons sur le grill. Pas de cuisine cachée : tout se prépare sous vos yeux, sur le vrai charbon, avec ses épices maison.</p>
            <ul className="mt-6 space-y-2 text-sm font-medium uppercase tracking-wide">
              <li className="flex items-center gap-2"><span className="h-2 w-2 shrink-0 rounded-full bg-primary" />Poisson frais préparé sur place</li>
              <li className="flex items-center gap-2"><span className="h-2 w-2 shrink-0 rounded-full bg-primary" />Marinade et piment faits maison</li>
              <li className="flex items-center gap-2"><span className="h-2 w-2 shrink-0 rounded-full bg-primary" />Cuisson minute au charbon de bois</li>
            </ul>
            <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap"><WaButton msg="Bonjour Mr Badji ! Je souhaite commander un poisson braisé." /><CallButton dark /></div>
          </div>
        </div>
      </section>

      <section id="actus" className="scroll-mt-16 bg-background py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="relative overflow-hidden rounded border-2 border-primary bg-secondary p-8 text-secondary-foreground md:p-14">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/25 blur-3xl" aria-hidden="true" />
            <div className="relative grid items-center gap-10 md:grid-cols-[1.2fr_auto] md:gap-14">
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-primary"><Flame className="mr-1 inline h-4 w-4" />Les actualités</p>
                <h2 className="mt-2 font-display text-4xl uppercase leading-none sm:text-5xl md:text-6xl">La braise en vidéo, <span className="text-primary">chez Mr Badji</span></h2>
                <p className="mt-4 max-w-xl text-secondary-foreground/80">C'est sur TikTok que Mr Badji poste les nouveautés du menu, les poissons qui sortent du grill et les soirées au stand. Abonne-toi pour être au courant avant tout le monde.</p>
                <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
                  <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded bg-primary px-6 py-3 font-bold uppercase tracking-wide text-primary-foreground shadow-lg transition hover:brightness-110">
                    <TikTokIcon className="h-5 w-5" /> Suivre {TIKTOK_HANDLE}
                  </a>
                  <CallButton dark />
                </div>
              </div>
              <div className="w-full max-w-xs rounded border-2 border-primary/40 bg-card/5 p-6 text-center">
                <TikTokIcon className="mx-auto h-10 w-10 text-primary" />
                <p className="mt-3 font-display text-2xl uppercase leading-tight">{TIKTOK_HANDLE}</p>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-widest text-primary">AkPAVI_SEXI by mr_Badji</p>
                <dl className="mt-5 space-y-2 text-sm">
                  <div className="flex items-center justify-between gap-3 border-t border-primary/30 pt-2"><dt className="uppercase tracking-wide text-secondary-foreground/60">Abonnés</dt><dd className="font-bold">11,1K</dd></div>
                  <div className="flex items-center justify-between gap-3 border-t border-primary/30 pt-2"><dt className="uppercase tracking-wide text-secondary-foreground/60">J'aime</dt><dd className="font-bold">44K</dd></div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="avis" className="scroll-mt-16 overflow-hidden border-y bg-accent/40 py-20">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-primary"><MessageCircle className="mr-1 inline h-4 w-4" />La parole est à vous</p>
          <h2 className="mt-2 font-display text-4xl uppercase md:text-5xl">Ils ont goûté à la braise</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground">Profils de démonstration : remplacez-les par vos vrais retours clients quand vous le souhaitez.</p>
        </div>
        <div className="mt-12 space-y-5 md:space-y-6">
          <MarqueeRow items={reviewRowA} />
          <MarqueeRow items={reviewRowB} reverse />
        </div>
        <div className="mt-12 text-center">
          <a href={wa("Bonjour Mr Badji ! Je souhaite laisser un avis après ma commande chez AKPAVI Sexy.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded border-2 border-foreground px-6 py-3 font-bold uppercase tracking-wide transition hover:bg-foreground hover:text-background"><MessageCircle className="h-5 w-5" />Donner mon avis</a>
        </div>
      </section>

      <section id="adresses" className="scroll-mt-16 bg-secondary py-20 text-secondary-foreground">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-center text-sm font-bold uppercase tracking-widest text-primary"><MapPin className="mr-1 inline h-4 w-4" />Nous trouver</p>
          <h2 className="mt-2 text-center font-display text-4xl uppercase md:text-5xl">Nos <span className="text-primary">points de vente</span></h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {locations.map((loc) => (
              <article key={loc.id} className="overflow-hidden rounded border-2 border-primary bg-card/5">
                <iframe
                  title={`Carte Google Maps — ${loc.name}`}
                  src={mapsEmbedUrl(loc)}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="h-56 w-full border-0 md:h-64"
                />
                <div className="p-6 md:p-8">
                  <span className="inline-flex items-center gap-2 rounded bg-primary px-3 py-1 text-xs font-bold uppercase text-primary-foreground"><span className="h-2 w-2 animate-pulse rounded-full bg-primary-foreground" />Ouvert</span>
                  <h3 className="mt-4 font-display text-3xl uppercase">{loc.name}</h3>
                  <p className="mt-3 flex items-start gap-2 opacity-80"><MapPin className="mt-1 h-4 w-4 shrink-0" />{loc.landmark}</p>
                  <p className="mt-2 flex items-start gap-2 opacity-80"><Clock className="mt-1 h-4 w-4 shrink-0" />{loc.hours}</p>
                  <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
                    <WaButton msg={loc.waMsg} label="Commander ici" />
                    <a href={mapsDirectionsUrl(loc)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded border-2 border-secondary-foreground px-5 py-3 font-bold uppercase tracking-wide transition hover:bg-secondary-foreground hover:text-secondary">
                      <Navigation className="h-5 w-5" /> Itinéraire
                    </a>
                    <a href={mapsSearchUrl(loc)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 px-1 text-sm font-bold uppercase tracking-wide text-secondary-foreground/70 underline-offset-4 hover:text-primary hover:underline">
                      Voir sur Google Maps
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer id="contact" className="border-t-8 border-primary bg-background pb-20 md:pb-0">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3">
          <div><img src={logo.url} alt="Logo AKPAVI Sexy" className="h-28 w-28 object-contain" /><p className="mt-2 text-sm text-muted-foreground">Les recettes de Mr Badji — #Restaurant #StreetFood à Lomé.</p><a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded border-2 border-foreground px-4 py-2 text-sm font-bold uppercase transition hover:bg-foreground hover:text-background"><TikTokIcon className="h-4 w-4" />TikTok {TIKTOK_HANDLE}</a></div>
          <div><h4 className="font-display text-xl uppercase">Nos spécialités</h4><ul className="mt-3 space-y-1 text-sm text-muted-foreground"><li>AKPAVI_sexy la braise à l'ivoirienne</li><li>100% braise au charbon de bois</li><li>Spago_national</li></ul></div>
          <div><h4 className="font-display text-xl uppercase">Commandes & contact</h4><p className="mt-3 text-2xl font-bold text-primary">+228 90 34 19 98</p><p className="text-sm text-muted-foreground">Appel & WhatsApp</p><div className="mt-4 flex flex-wrap gap-3"><WaButton label="WhatsApp" /><CallButton /></div></div>
        </div>
        <p className="border-t py-4 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} AKPAVI Sexy by Mr Badji</p>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-[minmax(0,1fr)_auto] gap-2 border-t bg-background/95 p-3 shadow-[0_-4px_16px_rgba(0,0,0,0.12)] backdrop-blur md:hidden">
        <a href={wa(DEFAULT_MSG)} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded bg-primary px-4 font-bold uppercase text-primary-foreground"><MessageCircle className="h-5 w-5" />Commander</a>
        <a href={`tel:${PHONE}`} aria-label="Appeler le 90 34 19 98" className="flex min-h-12 w-14 items-center justify-center rounded border-2 border-foreground"><Phone className="h-5 w-5" /></a>
      </div>
    </div>
  );
}
