// Dados dos pontos turísticos de Guarulhos
// As imagens devem ser colocadas em: assets/images/tourist_points/

const touristPoints = [
  {
    id: '1',
    name: 'Bosque Maia',
    shortDescription:
      'Um refúgio verde no coração da cidade, com lagos, trilhas e muita natureza.',
    fullDescription:
      'O Bosque Maia é um dos maiores parques urbanos de Guarulhos, com uma área de aproximadamente 100 mil m². Inaugurado em 1986, o parque oferece trilhas ecológicas, lagos artificiais, pista de caminhada, quadras esportivas e um mini zoológico. É o pulmão verde da cidade e um destino perfeito para famílias que buscam contato com a natureza sem sair do ambiente urbano.',
    image: require('../../assets/images/tourist_points/bosque_maia.png'),
    tags: ['Natureza', 'Família', 'Gratuito'],
    openingHours: 'Seg a Dom: 6h às 18h',
    address: 'R. Dr. Júlio Cardoso, Centro – Guarulhos',
    peakHours: [
      { label: '6h-9h', value: 40, level: 'low' },
      { label: '9h-12h', value: 75, level: 'high' },
      { label: '12h-15h', value: 60, level: 'medium' },
      { label: '15h-18h', value: 85, level: 'high' },
    ],
  },
  {
    id: '2',
    name: 'Lago dos Patos',
    shortDescription:
      'Ponto de lazer com lago, pedalinhos e área de convivência para toda a família.',
    fullDescription:
      "O Lago dos Patos é uma área de lazer bastante querida pelos moradores de Guarulhos. Com seu lago tranquilo, a praça oferece pedalinhos, bancos à beira d'água e um ambiente ideal para relaxar nos fins de semana. O local é frequentado por famílias, casais e praticantes de caminhada, sendo especialmente movimentado nas tardes de domingo.",
    image: require('../../assets/images/tourist_points/lago_dos_patos_1.png'),
    tags: ['Lazer', 'Família', 'Gratuito'],
    openingHours: 'Seg a Dom: 8h às 18h',
    address: 'Jardim São João – Guarulhos',
    peakHours: [
      { label: '8h-10h', value: 30, level: 'low' },
      { label: '10h-13h', value: 55, level: 'medium' },
      { label: '13h-16h', value: 70, level: 'high' },
      { label: '16h-18h', value: 90, level: 'high' },
    ],
  },
  {
    id: '3',
    name: 'Zoológico Municipal',
    shortDescription:
      'Lar de dezenas de espécies animais, a atração favorita das crianças de Guarulhos.',
    fullDescription:
      'O Zoológico Municipal de Guarulhos abriga dezenas de espécies de animais, entre mamíferos, aves e répteis. Além da visitação aos recintos, o local conta com área de piquenique, lanchonetes e programas educativos para escolas. O zoológico é um espaço dedicado à conservação da fauna e à conscientização ambiental, sendo uma das atrações mais visitadas da cidade.',
    image: require('../../assets/images/tourist_points/zoologico_1.png'),
    tags: ['Animais', 'Educação', 'Crianças'],
    openingHours: 'Ter a Dom: 9h às 17h',
    address: 'Av. Salgado Filho, Gopoúva – Guarulhos',
    peakHours: [
      { label: 'Manhã', value: 80, level: 'high' },
      { label: 'Meio-dia', value: 50, level: 'medium' },
      { label: 'Tarde', value: 90, level: 'high' },
      { label: 'Final', value: 35, level: 'low' },
    ],
  },
  {
    id: '4',
    name: 'Parque Estadual da Cantareira – Núcleo Cabuçu',
    shortDescription:
      'Trilhas de Mata Atlântica preservada com cachoeiras e muito verde para explorar.',
    fullDescription:
      'O Núcleo Cabuçu do Parque Estadual da Cantareira é o trecho localizado em Guarulhos e oferece algumas das mais belas trilhas de Mata Atlântica da região metropolitana de São Paulo. Com cachoeiras, riachos e fauna nativa, o parque é destino obrigatório para amantes da natureza e do ecoturismo. O acesso é pela zona norte de Guarulhos e as trilhas têm diferentes níveis de dificuldade.',
    image: require('../../assets/images/tourist_points/cantareira_cabocu_1.png'),
    tags: ['Trilha', 'Ecoturismo', 'Natureza'],
    openingHours: 'Ter a Dom: 8h às 17h',
    address: 'Estrada do Capivari, Bonsucesso – Guarulhos',
    peakHours: [
      { label: '8h-10h', value: 65, level: 'medium' },
      { label: '10h-12h', value: 85, level: 'high' },
      { label: '12h-14h', value: 40, level: 'low' },
      { label: '14h-17h', value: 70, level: 'medium' },
    ],
  },
  {
    id: '5',
    name: 'Igreja N. Sra. do Bonsucesso',
    shortDescription:
      'A Igreja Matriz mais antiga de Guarulhos, símbolo histórico e cultural da cidade.',
    fullDescription:
      'A Igreja Nossa Senhora do Bonsucesso é a matriz mais antiga de Guarulhos, fundada no século XVII. Tombada como patrimônio histórico, a igreja é um símbolo da identidade cultural e religiosa da cidade. Com arquitetura colonial bem preservada, ela fica no bairro que dá nome à padroeira da cidade e atrai tanto fiéis quanto turistas interessados na história local.',
    image: require('../../assets/images/tourist_points/igreja_bonsucesso_1.png'),
    tags: ['Histórico', 'Cultura', 'Religião'],
    openingHours: 'Seg a Dom: 7h às 19h',
    address: 'Largo do Bonsucesso – Guarulhos',
    peakHours: [
      { label: 'Manhã', value: 70, level: 'high' },
      { label: 'Meio-dia', value: 45, level: 'low' },
      { label: 'Tarde', value: 55, level: 'medium' },
      { label: 'Noite', value: 80, level: 'high' },
    ],
  },
];

export default touristPoints;
