import type { AreaLocaleCopy, AreaFaq } from '../types';

const permits: AreaFaq = ['¿Qué trámites italianos deben comprobarse antes de la obra?', 'La CILA (comunicación de inicio de obras certificada por un técnico), la SCIA (declaración certificada de inicio de actividad) y el permesso di costruire (permiso de construcción) son procedimientos italianos. Su aplicación depende de la intervención, del inmueble y de las posibles restricciones. El técnico habilitado designado comprueba el caso concreto y los trámites necesarios antes de las obras.', { guide: 'permits', label: 'Guía de comunicaciones y permisos de obra italianos', italianLabel: 'Guía de comunicaciones y permisos de obra italianos (en italiano)' }];

export const es: AreaLocaleCopy = {
  ui: {
    areasLabel: 'Cuatro áreas', about: 'Quiénes somos', request: 'Solicitar una valoración', home: 'Inicio', menu: 'Menú',
    offerHeading: 'Qué realizamos', processHeading: 'Cómo trabajamos', faqHeading: 'Preguntas frecuentes',
    priceHeading: 'Precios', priceText: 'Cada proyecto recibe un presupuesto dedicado, solo después de valorar el inmueble y el encargo. No publicamos tarifas ni precios orientativos.',
    readMore: 'Saber más', ctaHeading: 'Cuéntenos sobre su inmueble', ctaText: 'Indique ubicación, estado actual y objetivo: le explicamos cómo seguir y qué hay que valorar.',
    breadcrumbLabel: 'Ruta de navegación', articleArea: 'Área', pillarLink: 'Ir al área', articlesArchive: 'Artículos',
    fourAreasHeading: 'Cuatro maneras de trabajar con nosotros', fourAreasIntro: 'Elija el área más cercana a su proyecto: cada página explica qué hacemos, cómo y con quién.',
    needsHeading: '¿Desde dónde parte?',
    needs: [
      ['Vivo en el extranjero y compro en Sicilia', 'Visita técnica antes de comprar, obra seguida a distancia por fases, un único interlocutor.'],
      ['Soy arquitecto o interiorista', 'Piezas de hormigón, piedra volcánica y mayólica según sus planos, con el Atelier Marenetto y condiciones para estudios a petición.'],
      ['Tengo una casa en Cefalù y quiero revalorizarla', 'Reforma específica y, si quiere alquilarla, gestión con el socio Cefalù Apartments, sin rentas prometidas.'],
    ],
    needsCta: ['Comprar y reformar', 'Atelier para profesionales', 'Gestión de alquiler vacacional'],
    projects: { title: 'Proyectos Marenetto Build – página en preparación', description: 'Página en preparación: solo publicaremos proyectos con fotos auténticas y permiso de los clientes. Mientras tanto, descríbanos su inmueble.', h1: 'Proyectos en preparación', text: 'Aquí reuniremos trabajos reales, documentados con fotografías auténticas y publicados solo con permiso de los clientes. Hasta entonces, la página queda vacía a propósito.' },
  },
  areas: {
    villas: {
      slug: 'villas-y-casas-de-campo-sicilia', nav: 'Villas y casas de campo', tagline: 'Casas de campo, masserie, villas con vistas al mar y casas históricas',
      title: 'Villas y casas de campo en Sicilia: reforma llave en mano',
      description: 'Rehabilitación de casas de campo y masserie, villas con vistas al mar llave en mano y casas históricas en Cefalù y las Madonie. Presupuesto tras valoración.',
      h1: 'Villas y casas de campo', lede: 'Rehabilitamos casas de campo y masserie, construimos y reformamos villas frente al mar y devolvemos la vida a palacios y casas de los cascos históricos. Una sola constructora coordina oficios y profesionales designados. Acompañamos a propietarios que quieren vivir o reformar en Cefalù, en la costa y en las Madonie.',
      scope: 'Trabajamos sobre todo en un radio de unos 60 km de Cefalù, entre la costa y las Madonie; los proyectos más lejanos se estudian a petición. Proyecto y dirección de obra corresponden a los profesionales habilitados designados.',
      offer: [
        ['Villas con vistas al mar llave en mano', 'Construcción o reforma integral, de la estructura a los acabados, con funciones definidas en cada fase.'],
        ['Palacios y casas en cascos históricos', 'Revocos de cal, aislamiento compatible con muros antiguos y logística para calles estrechas.'],
        ['Rehabilitación de casas de campo y masserie', 'Refuerzos, cubiertas, piedra y acabados en edificios rurales, tras las comprobaciones técnicas necesarias.'],
      ],
      process: [
        ['Visita y escucha', 'Visitamos el inmueble o partimos de fotos y documentos para conocer objetivos y límites.'],
        ['Proyecto y mediciones', 'Con el proyectista designado definimos trabajos, fases y presupuesto dedicado.'],
        ['Obra y entrega', 'Un interlocutor único, actualizaciones acordadas y entrega con los acabados elegidos.'],
      ],
      faq: [
        permits,
        ['¿Trabajan fuera de Cefalù?', 'Sí, los proyectos más allá de nuestra zona habitual de unos 60 km se valoran caso por caso, incluidos desplazamientos y logística.'],
        ['¿Se ocupan también del proyecto?', 'Coordinamos a los profesionales habilitados designados: arquitecto, ingeniero, aparejador y geólogo si hace falta.'],
        ['¿Cuánto cuesta reformar una villa?', 'Depende del estado, la superficie y los acabados: damos un presupuesto dedicado tras la valoración.'],
      ],
    },
    outdoors: {
      slug: 'exteriores-de-lujo', nav: 'Exteriores de lujo', tagline: 'Piscinas, cocinas exteriores, jardines, piedra y terrazas',
      title: 'Exteriores de lujo en Cefalù: piscinas, jardín y piedra',
      description: 'Piscinas y pool houses, cocinas exteriores del Atelier, diseño de jardines, obras en piedra, fachadas y terrazas para villas en Cefalù y alrededores.',
      h1: 'Exteriores de lujo', lede: 'En Sicilia la vida se hace fuera. Construimos piscinas, jardines, terrazas y obras en piedra pensadas para el sol, el viento y el salitre. Ayudamos a propietarios de villas en Cefalù y alrededores a coordinar espacios exteriores, materiales y accesos.',
      scope: 'Las obras exteriores se realizan sobre todo en un radio de unos 60 km de Cefalù. Las cocinas exteriores del Atelier Marenetto también se realizan en el extranjero, con logística y desplazamiento definidos por proyecto.',
      offer: [
        ['Piscinas y pool houses', 'Vasos, coronaciones, solárium y salas técnicas, tras comprobar terreno, accesos y drenajes.'],
        ['Cocinas exteriores', 'Cocinas de obra, hornos de leña y encimeras de piedra volcánica o mayólica, con el Atelier Marenetto.'],
        ['Diseño de jardines', 'Jardines mediterráneos, caminos e iluminación, con jardineros de nuestra red.'],
        ['Obras en piedra y fachadas', 'Muros de piedra seca, revestimientos, fachadas y recuperación de piedra existente.'],
        ['Terrazas', 'Pavimentos exteriores, impermeabilización, pérgolas bioclimáticas y toldos.'],
      ],
      process: [
        ['Levantamiento del espacio', 'Medidas, orientación, pendientes y accesos para máquinas y materiales.'],
        ['Propuesta y materiales', 'Piedras y superficies adecuadas al clima costero, con presupuesto dedicado.'],
        ['Ejecución', 'Ejecución por fases e indicaciones de mantenimiento a largo plazo.'],
      ],
      faq: [
        ['¿Una piscina necesita permisos?', permits[1], permits[2]],
        ['¿Dónde realizan obras exteriores?', 'Sobre todo en un radio de unos 60 km de Cefalù, entre la costa y las Madonie. Más lejos, valoramos el proyecto, los desplazamientos y la logística antes del presupuesto.'],
        ['¿Hacen cocinas exteriores fuera de Italia?', 'Sí, a través del Atelier: materiales preparados en Sicilia, enviados y montados por nuestro equipo, tras estudiar el lugar.'],
        ['¿Tienen precios orientativos?', 'No. Cada exterior recibe un presupuesto dedicado tras la valoración.'],
      ],
    },
    surfaces: {
      slug: 'superficies-y-muebles-a-medida', nav: 'Superficies y muebles', tagline: 'Microcemento, muebles de hormigón, resinas e impresos',
      title: 'Microcemento, resinas y muebles de hormigón a medida',
      description: 'Microcemento sin obras de demolición, muebles de hormigón y microcemento a medida, suelos de diseño en resina e impresos. Muebles enviados a todo el mundo.',
      h1: 'Superficies y muebles a medida', lede: 'Superficies continuas y piezas hechas a mano: microcemento en suelos y paredes, mesas, encimeras y lavabos de hormigón, resinas e impresos para interior y exterior. Para propietarios y proyectistas distinguimos la aplicación local en Cefalù de los muebles fabricados sobre plano en Sicilia.',
      scope: 'La aplicación de superficies se realiza sobre todo en un radio de unos 60 km de Cefalù. Los muebles de hormigón y microcemento se fabrican por encargo y se envían o instalan en todo el mundo, con logística acordada.',
      offer: [
        ['Microcemento', 'Revestimientos continuos en suelos, paredes y baños, a menudo sin demoler, tras comprobar el soporte.'],
        ['Muebles de hormigón y microcemento', 'Mesas, encimeras, barras y lavabos según planos, fabricados en Sicilia y enviados en caja.'],
        ['Suelos de resina e impresos', 'Resina decorativa en interior y hormigón impreso en exterior, con pautas de mantenimiento.'],
      ],
      process: [
        ['Muestras y soporte', 'Valoramos el soporte existente y, si lo desea, preparamos muestras de color y acabado.'],
        ['Planos y presupuesto', 'Medidas, detalles y plazos por escrito para cada proyecto, con presupuesto dedicado.'],
        ['Aplicación o envío', 'Aplicación en obra, o fabricación, embalaje, envío y montaje opcional.'],
      ],
      faq: [
        ['¿Puedo solicitar muestras de color y acabado?', 'Sí, preparamos muestras a petición tras valorar el soporte existente y las necesidades del proyecto.'],
        ['¿El microcemento se aplica sobre baldosas existentes?', 'A menudo sí, si el soporte es estable: lo comprobamos antes de confirmarlo.'],
        ['¿Envían muebles al extranjero?', 'Sí, en caja con montaje opcional; logística y destino se valoran por proyecto.'],
        ['¿Cuánto cuesta el metro cuadrado?', 'No publicamos precios por m²: el presupuesto depende de soporte, superficie y acabado.'],
      ],
    },
    investment: {
      slug: 'comprar-reformar-alquilar-cefalu', nav: 'Comprar y alquilar', tagline: 'Visita antes de comprar, obra a distancia, gestión de alquiler',
      title: 'Comprar, reformar y alquilar una casa en Cefalù',
      description: 'Visita técnica antes de comprar, obra seguida a distancia por fases, contratista general llave en mano y gestión vacacional con Cefalù Apartments.',
      h1: 'Comprar, reformar, alquilar', lede: 'De la visita antes de la escritura a las llaves de su casa de vacaciones: una constructora que dirige la obra mientras usted vive fuera y, al terminar, un socio distinto para la gestión del alquiler. Acompañamos a compradores y propietarios en la zona de Cefalù, separando obras, comprobaciones profesionales y gestión.',
      scope: 'La obra se realiza sobre todo en un radio de unos 60 km de Cefalù. No somos inmobiliaria ni prometemos rentas: la gestión del alquiler corresponde al socio Cefalù Apartments con un acuerdo aparte.',
      offer: [
        ['Visita técnica antes de comprar', 'Visitamos el inmueble con usted o por usted y señalamos qué deben comprobar los técnicos y el notario designados.'],
        ['Obra a distancia por fases (SAL)', 'Mediciones por fases; cada fase alcanzada se documenta con fotos e informe del director de obra. Entre fases, novedades por WhatsApp; cambios acordados con usted y el director de obra.'],
        ['Gestión de casa vacacional', 'Con Cefalù Apartments, socio distinto de la constructora: CIN, plataformas, limpieza y check-in con acuerdo propio.'],
        ['Contratista general llave en mano', 'Un único interlocutor que coordina empresas, artesanos y profesionales de la red.'],
      ],
      process: [
        ['Antes de comprar', 'Visita y primeras indicaciones sobre posibles obras, sin sustituir las comprobaciones profesionales.'],
        ['Obra por fases', 'Fases de las mediciones, fotos e informe en cada fase, un solo interlocutor.'],
        ['Tras la entrega', 'Si lo desea, presentación al socio Cefalù Apartments para la gestión.'],
      ],
      faq: [
        permits,
        ['¿Puedo seguir la obra sin viajar a Sicilia?', 'Sí: cada fase se documenta con fotos e informe del director de obra, con novedades por WhatsApp entre medias.'],
        ['¿Garantizan ingresos por alquiler?', 'No. Cefalù Apartments gestiona el inmueble con un acuerdo aparte, sin rentabilidad garantizada.'],
        ['¿En qué idiomas puedo comunicarme?', 'El equipo y el socio hablan italiano, inglés, francés, neerlandés y español; no necesariamente cada persona todos.'],
      ],
    },
  },
};
