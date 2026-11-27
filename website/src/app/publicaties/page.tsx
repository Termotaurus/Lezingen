import React from "react";
import Link from "next/link";

interface PortfolioItem {
  title: string;
  description: string;
  url: string;
  category: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    title: "Je tiener toont je iets heftigs op de gsm. Wat zeg je dan? En vooral: wat niet?",
    description: "Over hoe je als ouder best reageert wanneer je tiener iets verontrustends op de smartphone deelt, en waarom straffen averechts werkt.",
    url: "https://www.mamabaas.be/tieners-huis/algemeen/je-tiener-toont-je-iets-heftigs-op-de-gsm-wat-zeg-je-dan-en-vooral-wat-niet",
    category: "Artikel",
  },
  {
    title: "Podcast: Kids Unplugged",
    description: "In deze podcastreeks word ik geïnterviewd door de organisatie Kids Unplugged Belgium.",
    url: "https://www.kidsunplugged.be/podcast",
    category: "Podcast",
  },
  {
    title: "Onthutsende reacties op sociale media over dodelijk ongeval met tieners",
    description: "Kort interview over hevige reacties online",
    url: "https://www.demorgen.be/nieuws/onthutsende-reacties-op-sociale-media-over-dodelijk-ongeval-met-tieners-ze-beseffen-niet-dat-ze-hier-vrienden-en-familie-mee-raken~bfe2769d/",
    category: "Interview",
  },
  {
    title: "Mediawijsheidexpert Tom Termote: Als je de seksuitleg nog niet gaf, is je kind niet klaar voor een smartphone.",
    description: "Over de vraag wanneer een kind klaar is voor een smartphone en waarom voorbereiding belangrijker is dan leeftijd.",
    url: "https://www.mamabaas.be/momlife/algemeen/mediawijsheidexpert-tom-termote-als-je-de-seksuitleg-nog-niet-gaf-je-kind-niet",
    category: "Artikel",
  },
  {
    title: "Goed genoeg! Over smartphones en waarom voorbereiding alles is",
    description: "Een gesprek over mediawijsheid voor het boek Goed Genoeg van Siska Schoeters.",
    url: "https://podcasts.apple.com/us/podcast/goed-genoeg-over-smartphones-en-waarom-voorbereiding/id1845373049?i=1000752887476",
    category: "Podcast",
  },
  {
    title: "Radio 1: De wereld vandaag",
    description: "Interview over TikTok en Europese regelgeving",
    url: "https://www.vrt.be/vrtmax/luister/radio/d/de-wereld-vandaag~11-10/de-wereld-vandaag~11-35604-0/fragment~b01a5dcb-b666-4242-8f8b-5971785e0475/",
    category: "Interview",
  },
  {
    title: "Interview met de krant De Morgen",
    description: "\"We laten onze kinderen massaal in de steek\": expert over schermgebruik.",
    url: "https://www.demorgen.be/tech-wetenschap/we-laten-onze-kinderen-massaal-in-de-steek-expert-over-schermgebruik~b18931da/",
    category: "Interview",
  },
  {
    title: "Auteur Mamabaas en Tieners in huis",
    description: "Als expert en auteur deel ik mijn inzichten over digitale opvoeding bij Mamabaas.",
    url: "https://www.mamabaas.be/onze-experts/tom-termote",
    category: "Artikel",
  },
  {
    title: "Docent opleiding Elektronica-ICT",
    description: "Docent aan de bacheloropleiding Elektronica-ICT bij VIVES Technology.",
    url: "https://www.vives.be/nl/technology/elektronica-ict",
    category: "Onderwijs",
  },
  {
    title: "Docent opleiding Zorg- en sporttechnologie",
    description: "Docent aan de bacheloropleiding Zorg- en sporttechnologie bij VIVES Gezondheidszorg.",
    url: "https://www.vives.be/nl/gezondheidszorg-technology/sporttechnologie",
    category: "Onderwijs",
  },
  {
    title: "Publiek spreker voor Vives Continue",
    description: "Spreker voor lezingen en workshops op maat bij Vives Continue",
    url: "https://continue.vives.be/nl/opleidingen-op-maat/domein=biologie%20%26%20technologie",
    category: "Onderwijs",
  },
  {
    title: "Podcast - Televisieoptreden Tafel van Gert",
    description: "Kinderen op sociale media: \"Binnen 30 minuten blootgesteld aan schadelijke content.\"",
    url: "https://omny.fm/shows/de-tafel-van-gert/kinderen-op-sociale-media-binnen-30-minuten-blootgesteld-aan-schadelijke-content",
    category: "Podcast",
  },
  {
    title: "Podcast: Ouders komen SAMEN van Mars",
    description: "Te gast in de podcast over opvoeden in een digitaal tijdperk.",
    url: "https://open.spotify.com/episode/5s60mv5CrYB5JPu7EB58r6",
    category: "Podcast",
  },
  {
    title: "Special: Ouders komen SAMEN van Mars",
    description: "\"Snapchat: echt een vuilbak?\" Een waarschuwing voor ouders over de risico's.",
    url: "https://www.mamabaas.be/kids/opvoeding/snapchat-echt-een-vuilbak-tom-termote-waarschuwt-ouders-ze-krijgen-dpics-binnen",
    category: "Podcast",
  },
  {
    title: "Podcast: Ip de kaffie",
    description: "De menselijke factor van cybersecurity: een gesprek over veiligheid en gedrag.",
    url: "https://open.spotify.com/episode/51OVGQuZ1pyyhWaqWO05cG",
    category: "Podcast",
  },
  {
    title: "Op papier Podcast",
    description: "Gesprek over wat mij creatief drijft om te doen wat ik doe",
    url: "https://open.spotify.com/episode/3gFVknsUKXlQ7miBwcrJCq",
    category: "Podcast",
  },
  {
    title: "Podcast: Tweespraak",
    description: "Een gezellige babbel over meer dan mediawijsheid.",
    url: "https://open.spotify.com/episode/48CNTyQ2BhQkCdPNqRm0hl?si=838c483b6e0341a9",
    category: "Podcast",
  },
];

export default function PublicatiesPage() {
  return (
    <section className="py-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-vives-teal mb-4">Online Portfolio</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Een overzicht van interviews, artikels, podcasts en mijn werk in het onderwijs.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {portfolioItems.map((item, index) => (
            <article
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full border border-gray-100"
            >
              <div className="p-6 flex-grow flex flex-col">
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wide text-vives-teal bg-teal-50 rounded-full mb-2">
                    {item.category}
                  </span>
                  <h2 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">
                    {item.title}
                  </h2>
                  <p className="text-gray-600 mb-4 flex-grow">
                    {item.description}
                  </p>
                </div>
                <div className="mt-auto pt-4 border-t border-gray-100">
                  <Link
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-vives-red font-medium hover:text-red-700 transition-colors group"
                  >
                    Lees meer
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 ml-1 transform group-hover:translate-x-1 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
