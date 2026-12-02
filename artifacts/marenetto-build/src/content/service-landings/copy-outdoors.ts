// Roadbook SEO punti 10 e 11: pagine servizio Impermeabilizzazioni e terrazzi; Piscine in muratura.
// Solo servizi già dichiarati sul sito (area Esterni: terrazze e impermeabilizzazioni, piscine e pool house)
// e conoscenza tecnica generale. Nessun prezzo, anno, lavoro, marchio o recensione inventati.
import type { ServiceLandingCopy, ServiceLandingLocale } from './index';

const PHONE = '+39 333 936 3007';

export type OutdoorLandingId = 'service-waterproofing' | 'service-pools';

export const OUTDOOR_LANDING_COPY: Record<ServiceLandingLocale, Record<OutdoorLandingId, ServiceLandingCopy>> = {
  it: {
    'service-waterproofing': {
      slug: 'impermeabilizzazione-terrazzi-cefalu',
      title: 'Impermeabilizzazione terrazzi a Cefalù | Marenetto Build',
      description: 'Impermeabilizzazione di terrazzi, balconi e tetti piani a Cefalù e dintorni: ricerca della causa, pendenze, guaine, soglie e pavimento. Sopralluogo.',
      nav: 'Impermeabilizzazioni e terrazzi',
      kicker: 'Marenetto Build · Impermeabilizzazioni a Cefalù',
      h1: 'Impermeabilizzazione di terrazzi e balconi a Cefalù',
      lead: 'Macchie sul soffitto sotto il terrazzo, intonaco che si gonfia, piastrelle che si staccano: sono segnali che l’acqua entra dove non dovrebbe. Prima cerchiamo la causa, poi proponiamo l’intervento giusto per terrazzi, balconi, lastrici solari e tetti piani di Cefalù, della costa e delle Madonie.',
      scope: 'Lavoriamo soprattutto entro circa 60 km da Cefalù. Alcune lavorazioni le svolgono imprese specializzate della nostra rete: lo precisiamo nel preventivo, prima dell’accordo.',
      serviceType: ['Impermeabilizzazione terrazzi', 'Impermeabilizzazione balconi', 'Impermeabilizzazione tetti piani e lastrici solari', 'Rifacimento pavimenti esterni', 'Ricerca della causa delle infiltrazioni'],
      sections: [
        { heading: 'Prima la causa, poi la guaina', paragraphs: [
          'Un’infiltrazione sotto un terrazzo non dipende sempre dal pavimento. L’acqua può entrare da una soglia, da un parapetto, da un pluviale intasato, da un giunto o da una crepa nell’intonaco, e comparire anche lontano dal punto d’ingresso.',
          'Per questo al sopralluogo guardiamo il terrazzo e i locali sottostanti insieme: pendenze, scarichi, raccordi con i muri, soglie delle porte finestre e stato del pavimento. Se serve, proponiamo verifiche più approfondite prima di demolire.',
        ] },
        { heading: 'Cosa può comprendere il lavoro', paragraphs: [
          'Non esiste un intervento unico per tutti i terrazzi. A seconda dello stato e della causa, il lavoro può comprendere:',
        ], bullets: [
          'rimozione del pavimento e del massetto degradati;',
          'nuove pendenze verso scarichi e bocchettoni;',
          'impermeabilizzazione con guaina o con prodotti liquidi, risvoltata su muri e parapetti;',
          'sistemazione di soglie, gocciolatoi, scossaline e pluviali;',
          'nuovo pavimento esterno, oppure un rivestimento pedonabile sopra la nuova impermeabilizzazione.',
        ] },
        { heading: 'Senza demolire il pavimento?', paragraphs: [
          'Quando il pavimento è ben aderente e le pendenze funzionano, si può valutare un’impermeabilizzazione applicata sopra le piastrelle esistenti, con prodotti adatti al passaggio e al sole. Si evitano macerie e tempi lunghi.',
          'Se invece l’acqua è già entrata nel massetto, se le pendenze sono sbagliate o se le piastrelle suonano vuote, coprire il problema non basta: in quel caso consigliamo di rifare gli strati sotto il pavimento.',
        ] },
        { heading: 'Sole, salsedine e pioggia', paragraphs: [
          'Sulla costa il sole d’estate, la salsedine e le piogge intense d’inverno mettono alla prova guaine, sigillature e giunti. Nei paesi più alti delle Madonie contano anche il freddo e il gelo.',
          'Per questo scegliamo materiali adatti all’esterno e all’esposizione del terrazzo, e lasciamo a fine lavori le indicazioni per la manutenzione: pulizia degli scarichi, controllo dei giunti e delle sigillature.',
        ] },
        { heading: 'Condominio, permessi e bonus', paragraphs: [
          'Se il terrazzo copre un appartamento di altri, ad esempio in condominio, chiarisci prima chi decide e chi paga: lo stabiliscono il regolamento e la legge, non l’impresa. Nei centri storici e nelle zone vincolate anche materiali e colori possono avere regole.',
          'Le detrazioni fiscali per i lavori sulla casa cambiano nel tempo: prima di iniziare verifica con il tuo tecnico o commercialista quali si applicano al tuo caso.',
        ] },
      ],
      processHeading: 'Come lavoriamo',
      process: [
        ['Foto e racconto', 'Ci mandi foto del terrazzo e delle macchie nei locali sotto, e ci dici quando compaiono: dopo la pioggia, sempre, d’inverno.'],
        ['Sopralluogo', 'Controlliamo pendenze, scarichi, soglie, raccordi e pavimento, e cerchiamo il punto da cui entra l’acqua.'],
        ['Preventivo scritto', 'Descriviamo strati, materiali, chi esegue ogni parte e tempi indicativi, distinguendo riparazione e rifacimento.'],
        ['Lavori e consegna', 'Proteggiamo gli ambienti, eseguiamo gli strati previsti e a fine lavori lasciamo le indicazioni di manutenzione.'],
      ],
      priceHeading: 'Quanto costa impermeabilizzare un terrazzo?',
      price: 'Dipende dalla superficie, dallo stato del pavimento e del massetto, dalle pendenze, dagli accessi e dal sistema scelto: per questo non pubblichiamo prezzi al metro quadro. Dopo il sopralluogo ricevi un preventivo scritto e dettagliato.',
      faqHeading: 'Domande frequenti su impermeabilizzazioni e terrazzi',
      faq: [
        ['Si può impermeabilizzare il terrazzo senza togliere il pavimento?', 'A volte sì, se le piastrelle sono ben aderenti e le pendenze funzionano. Se l’acqua è già nel massetto, conviene rifare gli strati sotto il pavimento.'],
        ['Da dove entra l’acqua se il pavimento sembra integro?', 'Spesso da soglie, parapetti, scarichi, giunti o crepe nei muri. Per questo al sopralluogo controlliamo tutto il terrazzo, non solo il pavimento.'],
        ['Quanto dura un’impermeabilizzazione?', 'Dipende dal sistema, dalla posa e dalla manutenzione. Pulire gli scarichi e controllare giunti e sigillature aiuta a farla durare.'],
        ['Fate anche balconi e tetti piani?', 'Sì: balconi, terrazzi, lastrici solari e coperture piane, soprattutto entro circa 60 km da Cefalù.'],
        ['Posso mandarvi delle foto prima del sopralluogo?', 'Sì, sono utili: foto del terrazzo, delle macchie nei locali sotto e degli scarichi.'],
      ],
      relatedHeading: 'Approfondisci',
      zonesHeading: 'Dove impermeabilizziamo terrazzi e balconi',
      zonesText: 'Cefalù, la costa e i paesi delle Madonie: ogni zona ha il suo clima e le sue case. Scegli la tua per leggere cosa conviene chiarire prima dei lavori.',
      ctaHeading: 'Hai infiltrazioni dal terrazzo?',
      ctaText: `Mandaci qualche foto del terrazzo e delle macchie, oppure chiamaci al ${PHONE} (lunedì-sabato, 8-20). Fissiamo un sopralluogo.`,
      cta: 'Chiedi un sopralluogo',
    },
    'service-pools': {
      slug: 'piscine-in-muratura-cefalu',
      title: 'Piscine in muratura a Cefalù e dintorni | Marenetto Build',
      description: 'Piscine in muratura e cemento armato a Cefalù, sulla costa e nelle Madonie: fattibilità, permessi, vasca, bordi, solarium e locale tecnico. Sopralluogo.',
      nav: 'Piscine in muratura',
      kicker: 'Marenetto Build · Piscine a Cefalù',
      h1: 'Piscine in muratura a Cefalù, sulla costa e nelle Madonie',
      lead: 'Costruiamo piscine in muratura e cemento armato per ville e case di campagna a Cefalù e dintorni: vasca, bordi, solarium e locale tecnico. Prima di scavare verifichiamo con il tecnico terreno, accessi, drenaggi e permessi, perché è da lì che dipende tutto il resto.',
      scope: 'Le opere edili esterne si eseguono soprattutto entro circa 60 km da Cefalù. Impianti di filtrazione e finiture particolari possono essere affidati a imprese specializzate della nostra rete: lo precisiamo nel preventivo, prima dell’accordo.',
      serviceType: ['Piscine in muratura', 'Piscine in cemento armato', 'Bordi e solarium', 'Locali tecnici per piscina', 'Pool house'],
      sections: [
        { heading: 'Perché una piscina in muratura', paragraphs: [
          'Una piscina in muratura o in cemento armato si costruisce sul posto: forma, misure, profondità e scale si adattano al terreno e alla casa, anche su lotti in pendenza o con viste da rispettare.',
          'Il rivestimento della vasca (mosaico, piastrelle, intonaci o membrane specifiche) e i materiali dei bordi si scelgono insieme, pensando al sole, alla salsedine e alla manutenzione negli anni.',
        ] },
        { heading: 'Prima dello scavo: le verifiche', paragraphs: [
          'Una piscina tocca terreno, acqua, elettricità e paesaggio. Prima di confermare il progetto verifichiamo con il tecnico incaricato:',
        ], bullets: [
          'tipo di terreno e pendenze, con il geologo quando serve;',
          'accessi per escavatori, autobetoniere e materiali;',
          'scarico dell’acqua, drenaggi e dove posizionare il locale tecnico;',
          'distanze dai confini e vincoli paesaggistici della zona;',
          'disponibilità di acqua ed energia per il riempimento e gli impianti.',
        ] },
        { heading: 'Permessi e vincoli', paragraphs: [
          'Per costruire una piscina serve di regola un titolo edilizio, e nelle zone vincolate (frequenti sulla costa e nel Parco delle Madonie) anche l’autorizzazione paesaggistica. Le pratiche le firma un tecnico abilitato; noi coordiniamo il cantiere con lui.',
          'Non diamo per scontato che una piscina sia libera da permessi: ogni caso va verificato sul luogo e con l’ufficio competente prima di iniziare.',
        ] },
        { heading: 'Bordi, solarium e locale tecnico', paragraphs: [
          'Intorno alla vasca servono superfici antiscivolo che non scottino al sole, pendenze che allontanino l’acqua e percorsi comodi dalla casa. Spesso si progettano insieme alla piscina anche il solarium, la doccia esterna e una pool house.',
          'Il locale tecnico ospita pompe e filtri: va posizionato in modo che sia accessibile per la manutenzione, ben ventilato e il meno visibile possibile. Lo prevediamo fin dall’inizio, non a lavori finiti.',
        ] },
      ],
      processHeading: 'Come lavoriamo',
      process: [
        ['Sopralluogo', 'Vediamo il terreno, gli accessi e lo spazio intorno alla casa e raccogliamo le tue idee su misure e uso.'],
        ['Verifiche e progetto', 'Con il tecnico incaricato definiamo fattibilità, permessi e progetto della vasca e degli spazi intorno.'],
        ['Preventivo scritto', 'Descriviamo scavo, struttura, impermeabilizzazione, impianti, rivestimenti e chi esegue ogni parte, con tempi indicativi.'],
        ['Cantiere e consegna', 'Eseguiamo i lavori per fasi, collaudiamo la tenuta e gli impianti e lasciamo le indicazioni di manutenzione.'],
      ],
      priceHeading: 'Quanto costa una piscina in muratura?',
      price: 'Dipende da misure e profondità, terreno, accessi, impianti, rivestimento e opere intorno alla vasca: per questo non pubblichiamo prezzi indicativi. Dopo il sopralluogo e le verifiche ricevi un preventivo scritto che separa vasca, impianti e sistemazioni esterne.',
      faqHeading: 'Domande frequenti sulle piscine in muratura',
      faq: [
        ['Serve un permesso per costruire una piscina?', 'Di regola sì, e nelle zone vincolate serve anche l’autorizzazione paesaggistica. Il tecnico abilitato verifica il caso concreto prima dei lavori.'],
        ['Si può fare una piscina su un terreno in pendenza?', 'Spesso sì, con le opere di sostegno necessarie. Fattibilità e struttura vanno verificate dal tecnico e, quando serve, dal geologo.'],
        ['Meglio una piscina in muratura o prefabbricata?', 'La muratura si adatta a forme e terreni particolari; altri sistemi possono essere più rapidi. Al sopralluogo valutiamo quale conviene nel tuo caso.'],
        ['Realizzate anche bordi, solarium e pool house?', 'Sì, li progettiamo insieme alla vasca, così percorsi, pendenze e impianti funzionano come un unico spazio.'],
        ['Lavorate anche nelle Madonie?', 'Sì, soprattutto entro circa 60 km da Cefalù, sulla costa e nei paesi delle Madonie.'],
      ],
      relatedHeading: 'Approfondisci',
      zonesHeading: 'Dove costruiamo piscine',
      zonesText: 'Lavoriamo a Cefalù e nei comuni vicini, dal mare alle Madonie. Scegli la tua zona per leggere cosa conviene sapere prima dei lavori.',
      ctaHeading: 'Stai pensando a una piscina?',
      ctaText: `Mandaci la posizione del terreno e qualche foto dello spazio, oppure chiamaci al ${PHONE} (lunedì-sabato, 8-20). Fissiamo un sopralluogo.`,
      cta: 'Chiedi un sopralluogo',
    },
  },
  en: {
    'service-waterproofing': {
      slug: 'terrace-waterproofing-cefalu',
      title: 'Terrace waterproofing in Cefalù, Sicily | Marenetto Build',
      description: 'Terrace, balcony and flat roof waterproofing in Cefalù, Sicily: we find the cause of the leak, then fix falls, membranes, thresholds and paving. Site visit.',
      nav: 'Waterproofing and terraces',
      kicker: 'Marenetto Build · Waterproofing in Cefalù',
      h1: 'Terrace and balcony waterproofing in Cefalù, Sicily',
      lead: 'Stains on the ceiling below a terrace, swelling plaster, tiles coming loose: these are signs that water is getting in where it should not. We find the cause first, then propose the right repair for terraces, balconies and flat roofs in Cefalù, along the coast and in the Madonie.',
      scope: 'We work mainly within about 60 km of Cefalù. Some tasks are carried out by specialist firms in our network: we state this in the quotation, before any agreement.',
      serviceType: ['Terrace waterproofing', 'Balcony waterproofing', 'Flat roof waterproofing', 'Outdoor paving replacement', 'Finding the cause of leaks'],
      sections: [
        { heading: 'Cause first, membrane second', paragraphs: [
          'A leak under a terrace does not always come from the paving. Water can enter through a threshold, a parapet, a blocked downpipe, a joint or a crack in the render, and show up far from where it gets in.',
          'So during the site visit we look at the terrace and the rooms below together: falls, drains, junctions with walls, French window thresholds and the condition of the paving. Where needed, we suggest further checks before anything is demolished.',
        ] },
        { heading: 'What the work can include', paragraphs: [
          'There is no single solution for every terrace. Depending on its condition and the cause, the work can include:',
        ], bullets: [
          'removing damaged paving and screed;',
          'new falls towards drains and outlets;',
          'waterproofing with a membrane or liquid-applied system, turned up walls and parapets;',
          'fixing thresholds, drip edges, flashings and downpipes;',
          'new outdoor paving, or a walkable coating over the new waterproofing.',
        ] },
        { heading: 'Without removing the tiles?', paragraphs: [
          'When the tiles are well bonded and the falls work, a waterproofing system applied over the existing paving can be considered, using products made for foot traffic and sun. This avoids rubble and long works.',
          'If water has already reached the screed, the falls are wrong or the tiles sound hollow, covering the problem is not enough: in that case we recommend redoing the layers beneath the paving.',
        ] },
        { heading: 'Sun, salt air and rain', paragraphs: [
          'On the coast, summer sun, salt air and heavy winter rain test membranes, sealants and joints. In the higher Madonie villages, cold and frost also matter.',
          'So we choose materials suited to outdoor use and to the terrace’s exposure, and at handover we leave maintenance instructions: keeping drains clear and checking joints and sealants.',
        ] },
        { heading: 'Shared buildings, permits and incentives', paragraphs: [
          'If the terrace sits above someone else’s flat, for example in a condominium, clarify first who decides and who pays: that is set by the building rules and the law, not by the builder. In historic centres and protected areas, materials and colours may also be restricted.',
          'Tax incentives for home improvements in Italy change over time: before starting, check with your engineer or accountant which ones apply to your case.',
        ] },
      ],
      processHeading: 'How we work',
      process: [
        ['Photos and description', 'Send us photos of the terrace and of the stains in the rooms below, and tell us when they appear: after rain, always, in winter.'],
        ['Site visit', 'We check falls, drains, thresholds, junctions and paving, and look for where the water gets in.'],
        ['Written quotation', 'We describe layers, materials, who carries out each part and indicative timing, separating repair from replacement.'],
        ['Works and handover', 'We protect the rooms, carry out the layers specified and leave maintenance instructions at handover, even if you live abroad.'],
      ],
      priceHeading: 'How much does terrace waterproofing cost?',
      price: 'It depends on the area, the condition of paving and screed, the falls, access and the chosen system, so we do not publish prices per square metre. After the site visit you receive a detailed written quotation.',
      faqHeading: 'Waterproofing and terraces: frequently asked questions',
      faq: [
        ['Can a terrace be waterproofed without removing the tiles?', 'Sometimes, if the tiles are well bonded and the falls work. If water is already in the screed, it is better to redo the layers beneath the paving.'],
        ['Where does water get in if the paving looks fine?', 'Often through thresholds, parapets, drains, joints or cracks in walls. That is why we check the whole terrace, not just the paving.'],
        ['How long does waterproofing last?', 'It depends on the system, the installation and maintenance. Keeping drains clear and checking joints and sealants helps it last.'],
        ['Do you also work on balconies and flat roofs?', 'Yes: balconies, terraces and flat roofs, mainly within about 60 km of Cefalù.'],
        ['Can you manage the work while I live abroad?', 'Yes. We send updates during the works and agree in advance how and when to keep you informed.'],
      ],
      relatedHeading: 'Read more',
      zonesHeading: 'Where we waterproof terraces and balconies',
      zonesText: 'Cefalù, the coast and the Madonie villages: each area has its own climate and building types. Choose yours to read what is worth clarifying before work starts.',
      ctaHeading: 'Water coming through from the terrace?',
      ctaText: `Send us a few photos of the terrace and the stains, or call ${PHONE} (Monday to Saturday, 8am to 8pm). We will arrange a site visit.`,
      cta: 'Request a site visit',
    },
    'service-pools': {
      slug: 'concrete-swimming-pools-cefalu',
      title: 'Concrete swimming pools in Cefalù, Sicily | Marenetto Build',
      description: 'Built-in concrete swimming pools in Cefalù, on the coast and in the Madonie, Sicily: feasibility, permits, pool shell, edges, sun deck and plant room.',
      nav: 'Swimming pools',
      kicker: 'Marenetto Build · Pools in Cefalù',
      h1: 'Concrete swimming pools in Cefalù and the Madonie',
      lead: 'We build masonry and reinforced concrete swimming pools for villas and country houses in and around Cefalù: pool shell, edges, sun deck and plant room. Before digging we check ground, access, drainage and permits with the engineer, because everything else depends on them.',
      scope: 'Outdoor building work is carried out mainly within about 60 km of Cefalù. Filtration systems and special finishes may be entrusted to specialist firms in our network: we state this in the quotation, before any agreement.',
      serviceType: ['Masonry swimming pools', 'Reinforced concrete swimming pools', 'Pool edges and sun decks', 'Pool plant rooms', 'Pool houses'],
      sections: [
        { heading: 'Why a built-in concrete pool', paragraphs: [
          'A masonry or reinforced concrete pool is built on site: shape, size, depth and steps adapt to the land and the house, including sloping plots or views to preserve.',
          'The pool lining (mosaic, tiles, render or specific membranes) and the edge materials are chosen together, with sun, salt air and long-term maintenance in mind.',
        ] },
        { heading: 'Before digging: the checks', paragraphs: [
          'A pool involves ground, water, electricity and landscape. Before confirming the design, we check with the appointed engineer:',
        ], bullets: [
          'soil type and slopes, with a geologist where needed;',
          'access for excavators, concrete mixers and materials;',
          'water discharge, drainage and where to place the plant room;',
          'distances from boundaries and local landscape restrictions;',
          'water and power supply for filling and equipment.',
        ] },
        { heading: 'Permits and restrictions', paragraphs: [
          'Building a pool in Italy normally requires a building permit, and in protected areas (common on the coast and in the Madonie Park) landscape approval as well. A qualified professional signs these; we coordinate the site with them.',
          'We never assume a pool is exempt from permits: each case is checked on site and with the relevant office before work starts.',
        ] },
        { heading: 'Edges, sun deck and plant room', paragraphs: [
          'Around the pool you need non-slip surfaces that stay cool in the sun, falls that carry water away and easy paths from the house. Sun deck, outdoor shower and a pool house are often designed together with the pool.',
          'The plant room houses pumps and filters: it should be easy to reach for maintenance, well ventilated and as discreet as possible. We plan it from the start, not after the works.',
        ] },
      ],
      processHeading: 'How we work',
      process: [
        ['Site visit', 'We look at the land, access and the space around the house and gather your ideas on size and use.'],
        ['Checks and design', 'With the appointed engineer we define feasibility, permits and the design of the pool and surroundings.'],
        ['Written quotation', 'We describe excavation, structure, waterproofing, equipment, finishes and who carries out each part, with indicative timing.'],
        ['Works and handover', 'We build in stages, test watertightness and equipment, and leave maintenance instructions, even if you live abroad.'],
      ],
      priceHeading: 'How much does a concrete pool cost?',
      price: 'It depends on size and depth, ground, access, equipment, lining and the work around the pool, so we do not publish indicative prices. After the site visit and checks you receive a written quotation separating pool, equipment and landscaping.',
      faqHeading: 'Concrete swimming pools: frequently asked questions',
      faq: [
        ['Do I need a permit to build a pool in Sicily?', 'Normally yes, and in protected areas landscape approval is needed too. A qualified professional checks the specific case before work starts.'],
        ['Can a pool be built on sloping land?', 'Often yes, with the necessary retaining works. Feasibility and structure must be checked by the engineer and, where needed, a geologist.'],
        ['Concrete or prefabricated pool?', 'Concrete adapts to unusual shapes and sites; other systems can be quicker. During the site visit we assess which suits your case.'],
        ['Do you also build edges, sun decks and pool houses?', 'Yes, we design them together with the pool, so paths, falls and equipment work as one space.'],
        ['Can you manage the work while I live abroad?', 'Yes. We send updates during the works and agree in advance how and when to keep you informed.'],
      ],
      relatedHeading: 'Read more',
      zonesHeading: 'Where we build swimming pools',
      zonesText: 'We work in Cefalù and the nearby towns, from the coast to the Madonie mountains. Choose your area to read what is worth knowing before work starts.',
      ctaHeading: 'Thinking about a pool?',
      ctaText: `Send us the location of the land and a few photos of the space, or call ${PHONE} (Monday to Saturday, 8am to 8pm). We will arrange a site visit.`,
      cta: 'Request a site visit',
    },
  },
};
