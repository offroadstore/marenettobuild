import type { AreaLocaleCopy, AreaFaq } from '../types';

const permits: AreaFaq = ['Que procedimentos italianos devem ser verificados antes da obra?', 'A CILA (comunicação de início de obras atestada por um técnico), a SCIA (declaração certificada de início de atividade) e o permesso di costruire (licença de construção) são procedimentos italianos. A sua aplicação depende da intervenção, do imóvel e das eventuais restrições. O técnico habilitado designado verifica o caso concreto e os procedimentos necessários antes das obras.', { guide: 'permits', label: 'Guia de comunicações e licenças de obras italianas', italianLabel: 'Guia de comunicações e licenças de obras italianas (em italiano)' }];

export const pt: AreaLocaleCopy = {
  ui: {
    areasLabel: 'Quatro áreas', about: 'Quem somos', request: 'Pedir uma avaliação', home: 'Início', menu: 'Menu',
    offerHeading: 'O que realizamos', processHeading: 'Como procedemos', faqHeading: 'Perguntas frequentes',
    priceHeading: 'Preços', priceText: 'Cada projeto recebe um orçamento dedicado, apenas após avaliação do imóvel e do pedido. Não publicamos tabelas nem preços indicativos.',
    readMore: 'Saber mais', ctaHeading: 'Fale-nos do seu imóvel', ctaText: 'Indique localização, estado atual e objetivo: explicamos como avançar e o que é preciso avaliar.',
    breadcrumbLabel: 'Percurso', articleArea: 'Área', pillarLink: 'Ver a área', articlesArchive: 'Artigos',
    fourAreasHeading: 'Quatro formas de trabalhar connosco', fourAreasIntro: 'Escolha a área mais próxima do seu projeto: cada página explica o que fazemos, como e com quem.',
    needsHeading: 'De onde parte?',
    needs: [
      ['Vivo no estrangeiro e compro na Sicília', 'Visita técnica antes da compra, obra acompanhada à distância por fases, um único interlocutor.'],
      ['Sou arquiteto ou designer de interiores', 'Peças em betão, pedra de lava e majólica segundo os seus desenhos, com o Atelier Marenetto e condições para gabinetes a pedido.'],
      ['Tenho uma casa em Cefalù e quero valorizá-la', 'Renovação dirigida e, se a quiser arrendar, gestão com o parceiro Cefalù Apartments, sem rendimentos prometidos.'],
    ],
    needsCta: ['Comprar e renovar', 'Atelier para profissionais', 'Gestão de arrendamento turístico'],
    projects: { title: 'Projetos Marenetto Build – página em preparação', description: 'Página em preparação: só publicaremos projetos com fotografias autênticas e autorização dos clientes. Entretanto, descreva-nos o seu imóvel.', h1: 'Projetos em preparação', text: 'Aqui reuniremos trabalhos reais, documentados com fotografias autênticas e publicados apenas com autorização dos clientes. Até lá, a página fica vazia de propósito.' },
  },
  areas: {
    villas: {
      slug: 'moradias-e-casas-de-campo-sicilia', nav: 'Moradias e casas de campo', tagline: 'Casas de campo, masserie, moradias com vista mar e casas históricas',
      title: 'Moradias e casas de campo na Sicília: chave na mão',
      description: 'Recuperação de casas de campo e masserie, moradias com vista mar chave na mão e casas históricas em Cefalù e nas Madonie. Orçamento após avaliação.',
      h1: 'Moradias e casas de campo', lede: 'Recuperamos casas de campo e masserie, construímos e renovamos moradias viradas para o mar e devolvemos vida a palácios e casas dos centros históricos. Uma só empresa coordena as especialidades e os técnicos nomeados. Acompanhamos proprietários que querem habitar ou renovar em Cefalù, na costa e nas Madonie.',
      scope: 'Trabalhamos sobretudo num raio de cerca de 60 km de Cefalù, entre a costa e as Madonie; projetos mais distantes são avaliados a pedido. Projeto e direção de obra cabem aos profissionais habilitados nomeados.',
      offer: [
        ['Moradias com vista mar chave na mão', 'Construção ou renovação completa, da estrutura aos acabamentos, com funções definidas em cada fase.'],
        ['Palácios e casas em centros históricos', 'Rebocos de cal, isolamento compatível com alvenarias antigas e logística para ruas estreitas.'],
        ['Recuperação de casas de campo e masserie', 'Reforços, coberturas, pedra e acabamentos em edifícios rurais, após as verificações técnicas necessárias.'],
      ],
      process: [
        ['Visita e escuta', 'Visitamos o imóvel ou partimos de fotografias e documentos.'],
        ['Projeto e medições', 'Com o projetista nomeado definimos trabalhos, fases e orçamento dedicado.'],
        ['Obra e entrega', 'Um interlocutor único, atualizações acordadas e entrega com os acabamentos escolhidos.'],
      ],
      faq: [
        permits,
        ['Trabalham fora de Cefalù?', 'Sim, projetos além da nossa zona habitual de cerca de 60 km são avaliados caso a caso, incluindo deslocações e logística.'],
        ['Tratam também do projeto?', 'Coordenamos os profissionais habilitados nomeados: arquiteto, engenheiro, topógrafo e geólogo quando necessário.'],
        ['Quanto custa renovar uma moradia?', 'Depende do estado, da área e dos acabamentos: o orçamento dedicado surge apenas após avaliação.'],
      ],
    },
    outdoors: {
      slug: 'exteriores-de-luxo', nav: 'Exteriores de luxo', tagline: 'Piscinas, cozinhas exteriores, jardins, pedra e terraços',
      title: 'Exteriores de luxo em Cefalù: piscina, jardim e pedra',
      description: 'Piscinas e pool houses, cozinhas exteriores do Atelier, design de jardins, obras em pedra, fachadas e terraços para moradias em Cefalù e arredores.',
      h1: 'Exteriores de luxo', lede: 'Na Sicília, a vida faz-se lá fora. Construímos piscinas, jardins, terraços e obras em pedra pensadas para o sol, o vento e a maresia. Ajudamos proprietários de moradias em Cefalù e arredores a coordenar espaços exteriores, materiais e acessos.',
      scope: 'As obras exteriores realizam-se sobretudo num raio de cerca de 60 km de Cefalù. As cozinhas exteriores do Atelier Marenetto também se fazem no estrangeiro, com logística e deslocação definidas por projeto.',
      offer: [
        ['Piscinas e pool houses', 'Tanques, capeamentos, solários e casas técnicas, após verificar terreno, acessos e drenagem.'],
        ['Cozinhas exteriores', 'Cozinhas em alvenaria, fornos a lenha e bancadas em pedra de lava ou majólica, com o Atelier Marenetto.'],
        ['Design de jardins', 'Jardins mediterrânicos, caminhos e iluminação, com jardineiros da nossa rede.'],
        ['Obras em pedra e fachadas', 'Muros de pedra seca, revestimentos, fachadas e recuperação da pedra existente.'],
        ['Terraços', 'Pavimentos exteriores, impermeabilização, pérgolas bioclimáticas e toldos.'],
      ],
      process: [
        ['Levantamento do espaço', 'Medidas, exposição, pendentes e acessos para máquinas e materiais.'],
        ['Proposta e materiais', 'Pedras e superfícies adequadas ao clima costeiro, com orçamento dedicado.'],
        ['Execução', 'Execução por fases e indicações de manutenção a longo prazo.'],
      ],
      faq: [
        ['Uma piscina precisa de licença?', permits[1], permits[2]],
        ['Onde realizam obras exteriores?', 'Sobretudo num raio de cerca de 60 km de Cefalù, entre a costa e as Madonie. Mais longe, avaliamos o projeto, as deslocações e a logística antes do orçamento.'],
        ['Fazem cozinhas exteriores fora de Itália?', 'Sim, através do Atelier: materiais preparados na Sicília, enviados e montados pela nossa equipa, após estudo do local.'],
        ['Têm preços indicativos?', 'Não. Cada exterior recebe um orçamento dedicado após avaliação.'],
      ],
    },
    surfaces: {
      slug: 'superficies-e-mobiliario-por-medida', nav: 'Superfícies e mobiliário', tagline: 'Microcimento, mobiliário em betão, resinas e impressos',
      title: 'Microcimento, resinas e mobiliário em betão por medida',
      description: 'Microcimento sem demolições, mobiliário em betão e microcimento por medida, pavimentos de design em resina e betão impresso. Envio para todo o mundo.',
      h1: 'Superfícies e mobiliário por medida', lede: 'Superfícies contínuas e peças feitas à mão: microcimento em pavimentos e paredes, mesas, bancadas e lavatórios em betão, resinas e impressos para interior e exterior. Para proprietários e projetistas distinguimos a aplicação local na zona de Cefalù do mobiliário fabricado segundo desenho na Sicília.',
      scope: 'A aplicação de superfícies faz-se sobretudo num raio de cerca de 60 km de Cefalù. O mobiliário em betão e microcimento é feito por encomenda e enviado ou instalado em todo o mundo, com logística acordada.',
      offer: [
        ['Microcimento', 'Revestimentos contínuos em pavimentos, paredes e casas de banho, muitas vezes sem demolir, após verificar o suporte.'],
        ['Mobiliário em betão e microcimento', 'Mesas, bancadas, balcões e lavatórios segundo desenho, produzidos na Sicília e enviados em caixa.'],
        ['Pavimentos em resina e impressos', 'Resina decorativa no interior e betão impresso no exterior, com indicações de manutenção.'],
      ],
      process: [
        ['Amostras e suporte', 'Avaliamos o suporte existente e, a pedido, preparamos amostras de cor e acabamento.'],
        ['Desenho e orçamento', 'Medidas, detalhes e prazos escritos para cada projeto, com orçamento dedicado.'],
        ['Aplicação ou envio', 'Aplicação no local, ou produção, embalagem, envio e montagem opcional.'],
      ],
      faq: [
        ['Posso pedir amostras de cor e acabamento?', 'Sim, preparamos amostras a pedido após avaliar o suporte existente e as necessidades do projeto.'],
        ['O microcimento aplica-se sobre azulejos existentes?', 'Muitas vezes sim, se o suporte for estável: verificamos antes de confirmar.'],
        ['Enviam mobiliário para o estrangeiro?', 'Sim, em caixa com montagem opcional; logística e destino avaliados por projeto.'],
        ['Quanto custa o metro quadrado?', 'Não publicamos preços por m²: o orçamento depende do suporte, da área e do acabamento.'],
      ],
    },
    investment: {
      slug: 'comprar-renovar-arrendar-cefalu', nav: 'Comprar e arrendar', tagline: 'Visita antes da compra, obra à distância, gestão de arrendamento',
      title: 'Comprar, renovar e arrendar casa em Cefalù',
      description: 'Visita técnica antes da compra, obra acompanhada à distância por fases, empreiteiro geral chave na mão e gestão turística com Cefalù Apartments.',
      h1: 'Comprar, renovar, arrendar', lede: 'Da visita antes da escritura às chaves da sua casa de férias: uma construtora que conduz a obra enquanto vive fora e, no fim, um parceiro distinto para a gestão do arrendamento. Acompanhamos compradores e proprietários na zona de Cefalù, separando obras, verificações profissionais e gestão.',
      scope: 'A obra decorre sobretudo num raio de cerca de 60 km de Cefalù. Não somos imobiliária nem prometemos rendimentos: a gestão cabe ao parceiro Cefalù Apartments, com acordo separado.',
      offer: [
        ['Visita técnica antes da compra', 'Visitamos o imóvel consigo ou por si e indicamos o que os técnicos e o notário nomeados devem verificar.'],
        ['Obra à distância por fases (SAL)', 'Medições por fases; cada fase atingida é documentada com fotografias e relatório do diretor de obra. Entre fases, atualizações por WhatsApp; alterações acordadas consigo e com o diretor de obra.'],
        ['Gestão de casa de férias', 'Com Cefalù Apartments, parceiro distinto da construtora: CIN, plataformas, limpezas e check-in com acordo próprio.'],
        ['Empreiteiro geral chave na mão', 'Um único interlocutor que coordena empresas, artesãos e profissionais da rede.'],
      ],
      process: [
        ['Antes da compra', 'Visita e primeiras indicações sobre obras possíveis, sem substituir verificações profissionais.'],
        ['Obra por fases', 'Fases das medições, fotografias e relatório em cada fase, um único interlocutor.'],
        ['Após a entrega', 'Se desejar, apresentação ao parceiro Cefalù Apartments para a gestão.'],
      ],
      faq: [
        permits,
        ['Posso acompanhar a obra sem ir à Sicília?', 'Sim: cada fase é documentada com fotografias e relatório do diretor de obra, com atualizações por WhatsApp entre fases.'],
        ['Garantem rendimento do arrendamento?', 'Não. Cefalù Apartments gere o imóvel com acordo separado, sem rendimento garantido.'],
        ['Em que línguas posso comunicar?', 'A equipa e o parceiro falam italiano, inglês, francês, neerlandês e espanhol; nem todas as pessoas falam todas.'],
      ],
    },
  },
};
