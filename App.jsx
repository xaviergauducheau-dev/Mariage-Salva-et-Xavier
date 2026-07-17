import React, { useMemo, useState } from 'react'
import { ArrowRight, CalendarDays, ChevronRight, Clock3, Globe2, MapPin, Menu, Palmtree, Sparkles, X } from 'lucide-react'

const copy = {
  fr: {
    nav: ['Accueil', 'Le mariage', 'Où dormir', 'Préparer son voyage', 'Découvrir le Sénégal', 'FAQ'],
    heroKicker: 'Save the date',
    heroTitle: 'Salva & Xavier',
    heroDate: '16 avril 2027',
    heroLocation: 'La Réserve — Nguekhokhe, Sénégal',
    introTitle: 'Bienvenue !',
    introText:
      "Merci de venir partager ce moment avec nous. Nous sommes très heureux de vous recevoir pour cet heureux évènement. Pour vous accompagner dans l'organisation de votre séjour et vous faire découvrir ce magnifique pays, nous avons imaginé ce guide.",
    introCta: 'Découvrir le guide',
    weddingIntro: 'Quelques repères pour le week-end.',
    friday: 'Vendredi 16 avril 2027',
    saturday: 'Samedi',
    fridayItems: [
      { time: '17h00', title: 'Arrivée des invités', text: "Accueil à La Réserve. Cérémonie et fête jusqu'à l'aube." },
      { time: 'Soirée', title: 'Mariage', text: 'Une soirée pour célébrer, danser et profiter ensemble.' },
    ],
    saturdayItems: [{ time: '11h00 - 17h00', title: 'Brunch', text: 'Un moment plus calme pour se retrouver avant les départs.' }],
    dressTitle: 'Dress code',
    dressWomen: 'Chic, type garden party. Pas de blanc pour les femmes.',
    dressMen: 'Chic, type garden party. Pas de vert pour les hommes.',
    shuttleTitle: 'Navettes',
    shuttleText:
      'Des navettes seront prévues pour les invités logeant à Nguerine, Saly et Somone afin dassurer les trajets aller et retour.',
    stayTitle: 'Où dormir',
    stayIntro:
      'Nous vous conseillons de loger à Nguerine, Saly ou Somone. Vous trouverez ci-dessous une sélection par budget.',
    stayAdvice: 'Pour le petit budget, regardez aussi Airbnb : de nombreuses villas avec piscine sont disponibles à Nguerine et Somone.',
    travelTitle: 'Préparer son voyage',
    travelCards: [
      ['Climat', 'En avril : chaud, agréable et sec.'],
      ['Paiement', "Prévoir un peu d'espèces en plus de la carte bancaire."],
      ['Formalités', 'Vérifier votre passeport et les formalités de voyage avant le départ.'],
      ['Déplacements', 'Taxi ou chauffeur privé recommandés pour plus de confort.'],
      ['Valise', 'Crème solaire, anti-moustique, lunettes et chaussures confortables.'],
      ['Connexion', 'Une eSIM ou une carte locale peut être pratique.'],
    ],
    circuitsTitle: 'Découvrir le Sénégal',
    circuitsSubtitle: 'Trois idées d’itinéraires pour prolonger le voyage.',
    circuitTabs: ['7 jours', '10 jours', '14 jours'],
    experiencesTitle: 'Les expériences à ne pas manquer',
    faqTitle: 'FAQ',
    footer: 'Nous avons hâte de vous retrouver au Sénégal pour partager ce week-end avec vous.',
  },
  it: {
    nav: ['Home', 'Il matrimonio', 'Dove dormire', 'Preparare il viaggio', 'Scoprire il Senegal', 'FAQ'],
    heroKicker: 'Save the date',
    heroTitle: 'Salva & Xavier',
    heroDate: '16 aprile 2027',
    heroLocation: 'La Réserve — Nguekhokhe, Senegal',
    introTitle: 'Benvenuti!',
    introText:
      "Grazie per condividere questo momento con noi. Siamo molto felici di accogliervi per questo lieto evento. Per aiutarvi a organizzare il soggiorno e farvi scoprire questo meraviglioso Paese, abbiamo immaginato questa guida.",
    introCta: 'Scoprire la guida',
    weddingIntro: 'Alcuni riferimenti per il weekend.',
    friday: 'Venerdì 16 aprile 2027',
    saturday: 'Sabato',
    fridayItems: [
      { time: '17:00', title: 'Arrivo degli ospiti', text: "Accoglienza a La Réserve. Cerimonia e festa fino all'alba." },
      { time: 'Sera', title: 'Matrimonio', text: 'Una serata per festeggiare, ballare e stare insieme.' },
    ],
    saturdayItems: [{ time: '11:00 - 17:00', title: 'Brunch', text: 'Un momento più tranquillo per ritrovarsi prima delle partenze.' }],
    dressTitle: 'Dress code',
    dressWomen: 'Elegante, stile garden party. Niente bianco per le donne.',
    dressMen: 'Elegante, stile garden party. Niente verde per gli uomini.',
    shuttleTitle: 'Navette',
    shuttleText:
      'Saranno previste navette per gli ospiti che alloggiano a Nguerine, Saly e Somone per i trasferimenti andata e ritorno.',
    stayTitle: 'Dove dormire',
    stayIntro:
      'Consigliamo di soggiornare a Nguerine, Saly o Somone. Qui sotto troverete una selezione per budget.',
    stayAdvice: 'Per il budget più contenuto, guardate anche Airbnb: molte ville con piscina sono disponibili a Nguerine e Somone.',
    travelTitle: 'Preparare il viaggio',
    travelCards: [
      ['Clima', 'Ad aprile: caldo, piacevole e secco.'],
      ['Pagamenti', 'Meglio avere un po’ di contanti oltre alla carta.'],
      ['Documenti', 'Controllare passaporto e formalità di viaggio prima della partenza.'],
      ['Spostamenti', 'Taxi o autista privato consigliati per maggiore comfort.'],
      ['Valigia', 'Crema solare, repellente, occhiali e scarpe comode.'],
      ['Connessione', 'Una eSIM o una SIM locale può essere utile.'],
    ],
    circuitsTitle: 'Scoprire il Senegal',
    circuitsSubtitle: 'Tre idee di itinerari per prolungare il viaggio.',
    circuitTabs: ['7 giorni', '10 giorni', '14 giorni'],
    experiencesTitle: 'Le esperienze da non perdere',
    faqTitle: 'FAQ',
    footer: 'Non vediamo l’ora di ritrovarvi in Senegal per condividere questo weekend con voi.',
  },
}

const itineraries = {
  fr: {
    '7 jours': [
      ['Dakar', 'Capitale dynamique, marchés, Corniche et cuisine sénégalaise.'],
      ['Île de Gorée', 'Patrimoine UNESCO, Maison des Esclaves et ruelles colorées.'],
      ['Lac Rose', 'Ancien lac salé emblématique, balades en 4x4.'],
      ['Désert de Lompoul', 'Dunes de sable et nuit en bivouac.'],
      ['Saint-Louis', 'Ville coloniale classée UNESCO et balades en calèche.'],
      ['Réserve de Bandia', 'Safari, girafes, rhinocéros, zèbres et antilopes.'],
      ['Saly', 'Station balnéaire pour la plage, les restaurants et la détente.'],
    ],
    '10 jours': [
      ['Dakar', 'Découverte de la capitale et de ses contrastes.'],
      ['Île de Gorée', 'Une étape forte, belle et essentielle.'],
      ['Lac Rose', 'Paysage étonnant et sortie en 4x4.'],
      ['Désert de Lompoul', 'Une nuit inoubliable sous les étoiles.'],
      ['Saint-Louis', 'Architecture coloniale et rythme apaisé.'],
      ['Parc national du Djoudj', "Plus de 400 espèces d'oiseaux, balade en pirogue de novembre à avril."],
      ['Réserve de Bandia', 'Safari facilement accessible depuis la Petite Côte.'],
      ['Delta du Saloum', 'Mangroves, îles, villages sérères et oiseaux.'],
      ['Saly', 'Farniente, restaurants et sports nautiques.'],
    ],
    '14 jours': [
      ['Dakar', 'Capitale, marchés, Corniche et ambiance urbaine.'],
      ['Île de Gorée', 'Mémoire, patrimoine et charme insulaire.'],
      ['Lac Rose', 'Dépaysement total à quelques heures de route.'],
      ['Désert de Lompoul', 'Nuit magique entre dunes et ciel étoilé.'],
      ['Saint-Louis', 'Ville historique et élégante.'],
      ['Parc national du Djoudj', 'Sanctuaire d’oiseaux et nature préservée.'],
      ['Touba', 'Grande Mosquée et haut lieu spirituel.'],
      ['Delta du Saloum', 'Pirogues, mangroves et villages traditionnels.'],
      ['Ziguinchor', 'Capitale de la Casamance et marchés animés.'],
      ['Cap Skirring', 'Plages, cocotiers et farniente au bout du pays.'],
      ['Réserve de Bandia', 'Safari entre deux étapes du voyage.'],
      ['Saly', 'Pause idéale avant ou après le mariage.'],
    ],
  },
  it: {
    '7 jours': [
      ['Dakar', 'Capitale dinamica, mercati, Corniche e cucina senegalese.'],
      ['Isola di Gorée', 'Patrimonio UNESCO, Casa degli Schiavi e vicoli colorati.'],
      ['Lago Rosa', 'Ex lago salato simbolico, escursioni in 4x4.'],
      ['Deserto di Lompoul', 'Dune di sabbia e notte in bivacco.'],
      ['Saint-Louis', 'Città coloniale UNESCO e giri in calesse.'],
      ['Riserva di Bandia', 'Safari, giraffe, rinoceronti, zebre e antilopi.'],
      ['Saly', 'Località balneare per spiaggia, ristoranti e relax.'],
    ],
    '10 jours': [
      ['Dakar', 'Scoperta della capitale e dei suoi contrasti.'],
      ['Isola di Gorée', 'Una tappa forte, bella e importante.'],
      ['Lago Rosa', 'Paesaggio sorprendente e uscita in 4x4.'],
      ['Deserto di Lompoul', 'Una notte indimenticabile sotto le stelle.'],
      ['Saint-Louis', 'Architettura coloniale e ritmo tranquillo.'],
      ['Parco nazionale del Djoudj', "Più di 400 specie di uccelli, gita in piroga da novembre ad aprile."],
      ['Riserva di Bandia', 'Safari facilmente accessibile dalla Petite Côte.'],
      ['Delta del Saloum', 'Mangrovie, isole, villaggi serer e uccelli.'],
      ['Saly', 'Relax, ristoranti e sport acquatici.'],
    ],
    '14 jours': [
      ['Dakar', 'Capitale, mercati, Corniche e atmosfera urbana.'],
      ['Isola di Gorée', 'Memoria, patrimonio e fascino insulare.'],
      ['Lago Rosa', 'Cambio totale di scenario a poche ore di strada.'],
      ['Deserto di Lompoul', 'Notte magica tra dune e cielo stellato.'],
      ['Saint-Louis', 'Città storica ed elegante.'],
      ['Parco nazionale del Djoudj', 'Santuario degli uccelli e natura protetta.'],
      ['Touba', 'Grande Moschea e luogo spirituale di rilievo.'],
      ['Delta del Saloum', 'Piroghe, mangrovie e villaggi tradizionali.'],
      ['Ziguinchor', 'Capitale della Casamance e mercati animati.'],
      ['Cap Skirring', 'Spiagge, palme e relax nella parte più a sud.'],
      ['Riserva di Bandia', 'Safari tra due tappe del viaggio.'],
      ['Saly', 'Pausa perfetta prima o dopo il matrimonio.'],
    ],
  },
}

const hotels = {
  fr: [
    {
      area: 'Nguerine',
      note: 'À privilégier en Airbnb : grand choix de villas abordables avec piscine.',
      groups: [
        { label: 'Petit budget', items: ['Airbnb villas avec piscine', 'Guesthouses locales', 'Maisons de groupe'] },
        { label: 'Confort', items: ['Airbnb de charme', 'Petites villas familiales', 'Séjours entre amis'] },
        { label: 'Luxe', items: ['Villas premium', 'Maisons avec piscine privée', 'Grandes propriétés'] },
      ],
    },
    {
      area: 'Somone',
      note: 'À privilégier en Airbnb : grand choix de villas abordables avec piscine.',
      groups: [
        { label: 'Petit budget', items: ['Airbnb villas avec piscine', 'Guesthouses tranquilles', 'Maisons partagées'] },
        { label: 'Confort', items: ['Villas avec jardin', 'Appartements bien situés', 'Maisons de charme'] },
        { label: 'Luxe', items: ['Villas haut de gamme', 'Résidences premium', 'Séjours vue lagune'] },
      ],
    },
    {
      area: 'Saly',
      note: 'Station balnéaire avec le plus grand choix d’hôtels et de services.',
      groups: [
        { label: '70–90 € / nuit', items: ['West African Beach — ~70–75 €', 'Auberge Keurmariguen — ~75–90 €', 'Hôtel Le Phénix — ~80–90 €'] },
        { label: '90 € et + / nuit', items: ['Royam Hôtel — à partir de 150 €', 'Hôtel Neptune — à partir de 140 €', 'Mövenpick Resort Lamantin Saly — à partir de 270 €', 'The Rhino Resort Hotel & Spa — à partir de 190 €', 'Royal Horizon Baobab — à partir de 135 €'] },
      ],
    },
  ],
  it: [
    {
      area: 'Nguerine',
      note: 'Da privilegiare su Airbnb: ampia scelta di ville accessibili con piscina.',
      groups: [
        { label: 'Budget', items: ['Ville Airbnb con piscina', 'Guesthouse locali', 'Case di gruppo'] },
        { label: 'Comfort', items: ['Airbnb di charme', 'Piccole ville familiari', 'Soggiorni tra amici'] },
        { label: 'Lusso', items: ['Ville premium', 'Case con piscina privata', 'Grandi proprietà'] },
      ],
    },
    {
      area: 'Somone',
      note: 'Da privilegiare su Airbnb: ampia scelta di ville accessibili con piscina.',
      groups: [
        { label: 'Budget', items: ['Ville Airbnb con piscina', 'Guesthouse tranquille', 'Case condivise'] },
        { label: 'Comfort', items: ['Ville con giardino', 'Appartamenti ben posizionati', 'Case di charme'] },
        { label: 'Lusso', items: ['Ville di fascia alta', 'Residenze premium', 'Soggiorni vista laguna'] },
      ],
    },
    {
      area: 'Saly',
      note: 'Località balneare con la più ampia scelta di hotel e servizi.',
      groups: [
        { label: '70–90 € / notte', items: ['West African Beach — ~70–75 €', 'Auberge Keurmariguen — ~75–90 €', 'Hôtel Le Phénix — ~80–90 €'] },
        { label: '90 € e + / notte', items: ['Royam Hôtel — da 150 €', 'Hôtel Neptune — da 140 €', 'Mövenpick Resort Lamantin Saly — da 270 €', 'The Rhino Resort Hotel & Spa — da 190 €', 'Royal Horizon Baobab — da 135 €'] },
      ],
    },
  ],
}

const faq = {
  fr: [
    ['À quelle heure faut-il arriver ?', 'Le vendredi 16 avril 2027 à partir de 17h00.'],
    ['Y aura-t-il des navettes ?', 'Oui, pour les invités qui logent à Nguerine, Saly et Somone.'],
    ['Quel dress code ?', 'Garden party chic. Pas de blanc pour les femmes, pas de vert pour les hommes.'],
    ['Peut-on prolonger le séjour ?', 'Oui, les circuits 7, 10 et 14 jours sont là pour ça.'],
  ],
  it: [
    ['A che ora bisogna arrivare?', 'Venerdì 16 aprile 2027 dalle 17:00.'],
    ['Ci saranno navette?', 'Sì, per gli ospiti che alloggiano a Nguerine, Saly e Somone.'],
    ['Qual è il dress code?', 'Garden party chic. Niente bianco per le donne, niente verde per gli uomini.'],
    ['Si può prolungare il soggiorno?', 'Sì, con gli itinerari di 7, 10 e 14 giorni.'],
  ],
}

const gallery = [
  '/images/la-reserve-hero.jpg',
  '/images/senegal-sunset-cap-skiring.jpg',
  '/images/senegal-savanna.jpg',
  '/images/senegal-monument.jpg',
  '/images/senegal-saly-beach.jpg',
]

export default function App() {
  const [lang, setLang] = useState('fr')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('7 jours')
  const [activeFaq, setActiveFaq] = useState(0)

  const t = copy[lang]
  const heroOverlay = useMemo(
    () => (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,248,235,0.3),rgba(245,235,218,0.88))]" />
        <div className="absolute -left-16 top-10 h-56 w-56 rounded-full bg-[#e8bc74]/20 blur-3xl" />
        <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-[#cd6c4c]/15 blur-3xl" />
      </div>
    ),
    []
  )

  const frame = 'rounded-[2rem] border border-[#e5c892] bg-[#fffaf1]/80 shadow-[0_24px_80px_rgba(78,56,24,0.12)] backdrop-blur'
  const card = 'rounded-[1.5rem] border border-[#ead6ad] bg-white/85 shadow-[0_10px_30px_rgba(78,56,24,0.08)]'

  const navItems = [
    ['#accueil', t.nav[0]],
    ['#mariage', t.nav[1]],
    ['#hebergements', t.nav[2]],
    ['#voyage', t.nav[3]],
    ['#senegal', t.nav[4]],
    ['#faq', t.nav[5]],
  ]

  return (
    <div className="min-h-screen bg-[#f5ebda] text-[#2f2117]">
      <header className="sticky top-0 z-50 border-b border-[#e5c892]/80 bg-[#f7efdfff]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full border border-[#e5c892] bg-white/80 text-[#a76c2b] shadow-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-[0.35em] text-[#a76c2b]">S & X</div>
              <div className="text-sm text-[#7a5b3d]">16 avril 2027 • La Réserve</div>
            </div>
          </div>

          <nav className="hidden items-center gap-6 lg:flex">
            {navItems.map(([href, label]) => (
              <a key={href} href={href} className="text-sm text-[#4c3826] transition hover:text-[#a76c2b]">
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={() => setLang('fr')} className={`rounded-full px-3 py-2 text-xs font-semibold tracking-[0.2em] transition ${lang === 'fr' ? 'bg-[#2f2117] text-white' : 'bg-white/75 text-[#6b4c31]'}`}>FR</button>
            <button onClick={() => setLang('it')} className={`rounded-full px-3 py-2 text-xs font-semibold tracking-[0.2em] transition ${lang === 'it' ? 'bg-[#2f2117] text-white' : 'bg-white/75 text-[#6b4c31]'}`}>IT</button>
            <button onClick={() => setMobileOpen((v) => !v)} className="ml-1 rounded-full border border-[#e5c892] bg-white/80 p-2 lg:hidden" aria-label="Menu">
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-[#e5c892]/80 bg-[#f9f3e7] px-4 py-4 lg:hidden">
            <div className="mx-auto grid max-w-7xl gap-3">
              {navItems.map(([href, label]) => (
                <a key={href} href={href} onClick={() => setMobileOpen(false)} className="rounded-2xl border border-[#ead6ad] bg-white/80 px-4 py-3 text-sm">
                  {label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>
        <section id="accueil" className="relative overflow-hidden px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
          <div className="mx-auto max-w-7xl">
            <div className={`${frame} relative overflow-hidden`}>
              {heroOverlay}
              <div className="grid gap-0 lg:grid-cols-2">
                <div className="relative min-h-[560px] lg:min-h-[760px]">
                  <img src="/images/la-reserve-hero.jpg" alt="La Réserve au Sénégal" className="absolute inset-0 h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2f2117]/25 via-transparent to-white/10" />
                </div>
                <div className="relative flex items-center p-6 sm:p-10 lg:p-14">
                  <div className="max-w-xl">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#e5c892] bg-white/80 px-4 py-2 text-xs uppercase tracking-[0.4em] text-[#a76c2b]">
                      <Sparkles className="h-4 w-4" /> {t.heroKicker}
                    </div>
                    <h1 className="mt-8 text-5xl font-semibold leading-none sm:text-6xl lg:text-7xl" style={{ fontFamily: 'Georgia, serif' }}>
                      {t.heroTitle}
                    </h1>
                    <div className="mt-6 flex flex-wrap gap-3 text-sm text-[#6d5033]">
                      <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 ring-1 ring-[#ead6ad]"><CalendarDays className="h-4 w-4" /> {t.heroDate}</span>
                      <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 ring-1 ring-[#ead6ad]"><MapPin className="h-4 w-4" /> {t.heroLocation}</span>
                    </div>
                    <div className="mt-8 rounded-[1.75rem] border border-[#ead6ad] bg-white/80 p-6 shadow-[0_16px_50px_rgba(78,56,24,0.08)]">
                      <div className="text-2xl font-semibold" style={{ fontFamily: 'Georgia, serif' }}>{t.introTitle}</div>
                      <p className="mt-4 text-base leading-8 text-[#5c422d]">{t.introText}</p>
                      <a href="#mariage" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#2f2117] px-5 py-3 text-sm font-medium text-white transition hover:translate-y-[-1px]">
                        {t.introCta} <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
          <div className="mx-auto max-w-7xl">
            <div className={`${frame} p-6 sm:p-8 lg:p-10`}>
              <div className="text-center">
                <div className="text-xs uppercase tracking-[0.45em] text-[#a76c2b]">Le mariage</div>
                <h2 className="mt-4 text-3xl font-semibold sm:text-4xl" style={{ fontFamily: 'Georgia, serif' }}>{t.weddingIntro}</h2>
              </div>
              <div id="mariage" className="mt-8 grid gap-6 lg:grid-cols-2">
                <ScheduleCard title={t.friday} items={t.fridayItems} />
                <ScheduleCard title={t.saturday} items={t.saturdayItems} />
              </div>
              <div className="mt-6 grid gap-6 lg:grid-cols-2">
                <SimpleInfo title={t.dressTitle} items={[t.dressWomen, t.dressMen]} />
                <SimpleInfo title={t.shuttleTitle} items={[t.shuttleText]} />
              </div>
            </div>
          </div>
        </section>

        <section id="hebergements" className="px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
          <div className="mx-auto max-w-7xl">
            <div className={`${frame} p-6 sm:p-8 lg:p-10`}>
              <SectionHeader title={t.stayTitle} subtitle={t.stayIntro} />
              <p className="mt-4 text-center text-sm leading-7 text-[#6c5138]">{t.stayAdvice}</p>
              <div className="mt-8 grid gap-6 xl:grid-cols-3">
                {hotels[lang].map((area) => (
                  <div key={area.area} className={`${card} p-5 sm:p-6`}>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-2xl font-semibold" style={{ fontFamily: 'Georgia, serif' }}>{area.area}</h3>
                        <p className="mt-2 text-sm leading-7 text-[#6c5138]">{area.note}</p>
                      </div>
                      <div className="rounded-full bg-[#f5ebda] p-3 text-[#a76c2b]"><MapPin className="h-5 w-5" /></div>
                    </div>
                    <div className="mt-5 grid gap-3">
                      {area.groups.map((group) => (
                        <div key={group.label} className="rounded-2xl border border-[#ead6ad] bg-[#fffaf1] p-4">
                          <div className="text-xs uppercase tracking-[0.35em] text-[#a76c2b]">{group.label}</div>
                          <ul className="mt-3 space-y-2 text-sm leading-6 text-[#5c422d]">
                            {group.items.map((item) => (
                              <li key={item} className="flex gap-2">
                                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#cd6c4c]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="voyage" className="px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
          <div className="mx-auto max-w-7xl">
            <div className={`${frame} p-6 sm:p-8 lg:p-10`}>
              <SectionHeader title={t.travelTitle} subtitle={lang === 'fr' ? 'Quelques informations utiles pour bien préparer votre séjour.' : 'Alcune informazioni utili per preparare bene il viaggio.'} />
              <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {t.travelCards.map(([title, text]) => (
                  <div key={title} className={`${card} p-5`}>
                    <div className="flex items-center gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-full bg-[#f5ebda] text-lg">•</div>
                      <h3 className="font-semibold">{title}</h3>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-[#5c422d]">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="senegal" className="px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
          <div className="mx-auto max-w-7xl">
            <div className={`${frame} p-6 sm:p-8 lg:p-10`}>
              <SectionHeader title={t.circuitsTitle} subtitle={t.circuitsSubtitle} />
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {copy[lang].circuitTabs.map((name) => (
                  <button key={name} onClick={() => setActiveTab(name)} className={`rounded-full px-5 py-3 text-sm font-medium transition ${activeTab === name ? 'bg-[#2f2117] text-white' : 'bg-white/80 text-[#5c422d] ring-1 ring-[#ead6ad]'}`}>
                    {name}
                  </button>
                ))}
              </div>
              <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {itineraries[lang][activeTab].map(([city, text], idx) => (
                  <div key={city} className={`${card} p-5`}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-xl font-semibold" style={{ fontFamily: 'Georgia, serif' }}>{city}</h3>
                        <div className="mt-1 text-xs uppercase tracking-[0.35em] text-[#a76c2b]">{idx + 1}</div>
                      </div>
                      <div className="rounded-full bg-[#f5ebda] p-3 text-[#a76c2b]"><Palmtree className="h-5 w-5" /></div>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-[#5c422d]">{text}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-[1.75rem] border border-[#ead6ad] bg-[#fffaf1] p-5 sm:p-6">
                <div className="text-xs uppercase tracking-[0.45em] text-[#a76c2b]">{t.experiencesTitle}</div>
                <div className="mt-4 flex flex-wrap gap-3">
                  {(lang === 'fr'
                    ? ['Traversée vers Gorée', 'Safari à Bandia', 'Nuit dans le désert de Lompoul', 'Balade en pirogue dans le Saloum', 'Déguster un thiéboudiène ou un yassa', 'Admirer un coucher de soleil sur l’Atlantique', 'Rencontrer les habitants dans les villages traditionnels']
                    : ['Traversata verso Gorée', 'Safari a Bandia', 'Notte nel deserto di Lompoul', 'Giro in piroga nel Saloum', 'Assaggiare thiéboudiène o yassa', 'Ammirare il tramonto sull’Atlantico', 'Incontrare gli abitanti nei villaggi tradizionali']
                  ).map((x) => (
                    <span key={x} className="rounded-full border border-[#ead6ad] bg-white px-4 py-2 text-sm text-[#5c422d] shadow-sm">{x}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
          <div className="mx-auto max-w-7xl">
            <div className={`${frame} p-6 sm:p-8 lg:p-10`}>
              <SectionHeader title="La Réserve" subtitle={lang === 'fr' ? "Quelques images pour prolonger l'ambiance du lieu." : 'Alcune immagini per prolungare l’atmosfera del luogo.'} />
              <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {['/images/la-reserve-1.jpg', '/images/la-reserve-2.jpg', '/images/la-reserve-3.jpg', '/images/la-reserve-4.jpg'].map((src, i) => (
                  <PhotoTile key={src} src={src} fallbackLabel={`La Réserve ${i + 1}`} />
                ))}
              </div>
              <div className="mt-10 border-t border-[#ead6ad] pt-8">
                <SectionHeader title={t.sections?.discover ?? t.circuitsTitle} subtitle="" />
                <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  {gallery.slice(1).map((src, i) => (
                    <PhotoTile key={src} src={src} fallbackLabel={['Cap Skirring', 'Savane', 'Monument de la Renaissance', 'Plage de Saly'][i]} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
          <div className="mx-auto max-w-7xl">
            <div className={`${frame} p-6 sm:p-8 lg:p-10`}>
              <SectionHeader title={t.faqTitle} subtitle="" />
              <div className="mt-8 grid gap-4 lg:grid-cols-2">
                {faq[lang].map(([q, a], idx) => (
                  <button key={q} onClick={() => setActiveFaq(activeFaq === idx ? -1 : idx)} className={`${card} w-full p-5 text-left`}>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="text-lg font-semibold">{q}</div>
                        {activeFaq === idx && <p className="mt-3 text-sm leading-7 text-[#5c422d]">{a}</p>}
                      </div>
                      <ChevronRight className={`mt-1 h-5 w-5 text-[#a76c2b] transition ${activeFaq === idx ? 'rotate-90' : ''}`} />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="px-4 pb-10 pt-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-[2rem] border border-[#e5c892] bg-[#2f2117] px-6 py-8 text-center text-white shadow-[0_24px_80px_rgba(45,28,18,0.3)]">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-[#f0c97b]"><Globe2 className="h-7 w-7" /></div>
            <div className="mt-4 text-2xl font-semibold" style={{ fontFamily: 'Georgia, serif' }}>Salva & Xavier</div>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-white/80">{t.footer}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function SectionHeader({ title, subtitle }) {
  return (
    <div className="text-center">
      <div className="text-xs uppercase tracking-[0.45em] text-[#a76c2b]">{title}</div>
      {subtitle ? <p className="mx-auto mt-3 max-w-3xl text-sm leading-7 text-[#6c5138]">{subtitle}</p> : null}
    </div>
  )
}

function ScheduleCard({ title, items }) {
  return (
    <div className="rounded-[1.75rem] border border-[#ead6ad] bg-[#fffaf1] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-2xl font-semibold" style={{ fontFamily: 'Georgia, serif' }}>{title}</h3>
          <div className="mt-1 text-xs uppercase tracking-[0.35em] text-[#a76c2b]">Timeline</div>
        </div>
        <div className="rounded-full bg-[#f5ebda] p-3 text-[#a76c2b]"><Clock3 className="h-5 w-5" /></div>
      </div>
      <div className="mt-5 space-y-4">
        {items.map((item) => (
          <div key={item.title} className="rounded-2xl border border-[#ead6ad] bg-white/90 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="font-semibold">{item.title}</div>
              <div className="rounded-full bg-[#f5ebda] px-3 py-1 text-sm font-medium text-[#7a5b3d]">{item.time}</div>
            </div>
            <p className="mt-2 text-sm leading-7 text-[#5c422d]">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function SimpleInfo({ title, items }) {
  return (
    <div className="rounded-[1.75rem] border border-[#ead6ad] bg-[#fffaf1] p-5 sm:p-6">
      <h3 className="text-2xl font-semibold" style={{ fontFamily: 'Georgia, serif' }}>{title}</h3>
      <div className="mt-4 space-y-3">
        {items.map((x) => (
          <div key={x} className="rounded-2xl border border-[#ead6ad] bg-white/90 p-4 text-sm leading-7 text-[#5c422d]">{x}</div>
        ))}
      </div>
    </div>
  )
}

function PhotoTile({ src, fallbackLabel }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className="group overflow-hidden rounded-[1.5rem] border border-[#ead6ad] bg-[#f3ead8] shadow-[0_10px_30px_rgba(78,56,24,0.08)]">
      <div className="relative aspect-[4/3]">
        {!failed ? (
          <img src={src} alt={fallbackLabel} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" onError={() => setFailed(true)} />
        ) : (
          <div className="flex h-full w-full items-end bg-[linear-gradient(180deg,#f4e4c8,#e7bf79)] p-4">
            <div className="text-sm font-medium text-[#2f2117]">{fallbackLabel}</div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2f2117]/30 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <div className="text-sm font-medium drop-shadow">{fallbackLabel}</div>
        </div>
      </div>
    </div>
  )
}
