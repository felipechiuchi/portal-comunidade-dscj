import React, { useState, useEffect } from "react";
import {
  BookOpen,
  Lock,
  Unlock,
  ShoppingBag,
  User,
  CheckCircle,
  PlayCircle,
  Heart,
  Menu,
  X,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Flame,
  Bell,
  Clock,
  Compass,
  Users,
  Send,
  FileText,
  Star,
  Settings,
  PlusCircle,
  Trash2,
  Edit3,
  Eye,
  Copy,
  Image as ImageIcon,
  Video,
  HandHeart,
  Crown,
  Shield,
  Music,
  ExternalLink,
  Network,
  GraduationCap,
  Briefcase,
  Home,
  Smartphone,
  Download,
  Share,
} from "lucide-react";

// --- DADOS INSTITUCIONAIS OFICIAIS ---
const DADOS_OFICIAIS = {
  razaoSocial: "COMUNIDADE DISCIPULOS DO SAGRADO CORACAO DE JESUS",
  cnpj: "60.389.620/0001-96",
  pix: "60.389.620/0001-96",
  endereco:
    "Rodovia Macaubal à União Paulista KM 5, Sítio Coqueiro, Zona Rural, Macaubal/SP, CEP: 15.273-899",
  contato: "(17) 99777-4233 / (17) 99614-2540",
  email: "discipulosdosagrado@gmail.com",
};

// --- CARISMA, MISSÃO, FORMAS DE EVANGELIZAÇÃO E IDENTIDADE OFICIAL DSCJ ---
const IDENTIDADE_COMUNIDADE = {
  carismaTitulo:
    "Ser discípulo segundo ao Coração de Jesus, acolhendo a todos como Ele acolhe e conduzindo cada pessoa à experiência do Seu amor.",
  carismaParagrafos: [
    "Nosso carisma consiste em viver como verdadeiros discípulos de Jesus Cristo, deixando-nos formar e transformar pelo Seu Sagrado Coração, para pensar, amar e agir segundo os Seus sentimentos.",
    "À luz do Evangelho e em comunhão com a Igreja Católica, acolhemos todas as pessoas, sem distinção, seguindo o exemplo do Coração de Jesus, para que cada uma faça uma experiência pessoal do Seu amor por meio das formas de devoção aprovadas pela Igreja.",
    "A partir desse encontro, buscamos formar discípulos apaixonados por Cristo, comprometidos em segui-Lo com fidelidade, reparar as ofensas cometidas contra o Seu Sagrado Coração e colaborar para que o Seu Reino seja restaurado no coração de todos aqueles que se afastaram de Deus.",
    "Movidos pelo Espírito Santo, desejamos conduzir cada pessoa a reconhecer sua dignidade de filho ou filha de Deus, encontrando no Coração de Jesus um refúgio de misericórdia, cura, restauração, consolação e esperança.",
    "Assim, nosso carisma nos impulsiona a viver o discipulado como um caminho permanente de conversão, santidade e missão, para que, unidos ao Coração de Cristo, sejamos sinais vivos do Seu amor no mundo.",
  ],
  missaoTitulo:
    "Nossa missão é conduzir as pessoas ao encontro com o Sagrado Coração de Jesus.",
  missaoParagrafos: [
    "Antes de levar outros até Ele, somos chamados a permanecer junto à Fonte, alimentando diariamente nossa vida espiritual pela oração, pelos Sacramentos e pela Palavra de Deus. Somente quem permanece unido ao Coração de Jesus pode conduzir outras pessoas até Ele.",
    "Queremos levar cada pessoa para dentro do Coração de Cristo, onde encontrará amor, misericórdia, cura, restauração e a redescoberta de sua dignidade como filho ou filha de Deus.",
    "Vivemos o discipulado como um caminho que nunca termina. Nunca deixamos de aprender com Jesus. Todos os dias somos chamados a crescer na fé, na conversão e no amor.",
  ],
  missaoVirtudes: [
    "a coragem de testemunhar Cristo;",
    "a humildade no serviço;",
    "a alegria de servir gratuitamente;",
    "a disponibilidade para a missão;",
    "a perseverança diante das dificuldades.",
  ],
  missaoConclusao: [
    "Quanto mais o discípulo se aproxima de Jesus, mais cresce o desejo de anunciar o Evangelho. Sua vida torna-se um testemunho do amor de Deus através de suas palavras, atitudes e modo de viver.",
    "Seguindo o exemplo de Cristo, aprendemos que servir é um caminho de santidade. Jesus escolheu ser Servo, e nós desejamos seguir os Seus passos com simplicidade, humildade e amor.",
    "No caminho do discipulado surgirão tempestades, mas caminhamos confiantes, pois sabemos que Jesus nunca abandona aqueles que O seguem. Ele fortalece nossa fé, cura nossos medos e faz novas todas as coisas.",
  ],
  formasEvangelizacao: [
    "Retiros espirituais para crianças, adolescentes, jovens, adultos, casais e retiros de silêncio;",
    "Formação na Doutrina da Igreja Católica, presencial e on-line;",
    "Escola de Formação do Sagrado Coração de Jesus e do Imaculado Coração de Maria;",
    "Momentos de oração, adoração e louvor;",
    "Apostolados e ministérios voltados à evangelização;",
    "Escuta, acolhimento e aconselhamento espiritual;",
    "Obras de misericórdia, atendendo às necessidades humanas e promovendo a dignidade da pessoa;",
    "Ensino e prática da Lectio Divina, conduzindo as pessoas à intimidade com a Palavra de Deus.",
  ],
  vidaDoDiscipulo: [
    {
      titulo: "Vida Espiritual",
      descricao:
        "Cultivar uma amizade profunda com Jesus por meio dos Sacramentos, da oração diária, da leitura da Palavra de Deus e da vida de adoração.",
    },
    {
      titulo: "Vida Apostólica",
      descricao:
        "Colocar seus dons a serviço da evangelização, vivendo em comunhão e fidelidade à Igreja Católica Apostólica Romana.",
    },
    {
      titulo: "Vida Fraterna",
      descricao:
        "Amar e servir os irmãos como o próprio Cristo. Procurar sentir, pensar e agir segundo o Coração de Jesus, reconhecendo que todos formamos um só Corpo, no qual Cristo é a Cabeça e cada pessoa possui uma missão própria.",
    },
  ],
  nossaIdentidade: {
    jesus: "O Sagrado Coração de Jesus é o centro da nossa comunidade.",
    maria:
      "A Virgem Maria é a Mãe da Comunidade e o modelo perfeito de discípula, que nos ensina a acolher, seguir e amar Jesus com todo o coração.",
  },
};

// --- SANTOS BALUARTES DA COMUNIDADE DSCJ ---
const SANTOS_BALUARTES = [
  {
    id: 1,
    nome: "São José",
    titulo: "Patrono da Igreja Universal e Guardião da Sagrada Família",
    festa: "19 de Março",
    resumo:
      "Homem justo e silencioso a quem Deus confiou a guarda de Jesus e Maria. Na espiritualidade da Comunidade DSCJ, São José nos ensina o amor oblativo, a vida escondida em Deus, a providência e o zelo paterno pelo Coração de Jesus.",
  },
  {
    id: 2,
    nome: "Beata Madre Clélia Merloni",
    titulo: "Apóstola do Sagrado Coração de Jesus e Mestra do Perdão",
    festa: "21 de Novembro",
    resumo:
      "Fundadora das Apóstolas do Sagrado Coração de Jesus, viveu profundamente o carisma da reparação amorosa. Mesmo diante de grandes provações e calúnias, permaneceu fiel ao Coração de Cristo, ensinando-nos a perdoar heroicamente e a confiar na divina misericórdia.",
  },
  {
    id: 3,
    nome: "São Miguel Arcanjo",
    titulo: "Príncipe da Milícia Celeste e Defensor da Fé",
    festa: "29 de Setembro",
    resumo:
      "'Quem como Deus?' — São Miguel é o baluarte que protege nossa comunidade, nossas famílias e nossa obra de evangelização contra todas as ciladas do inimigo, sustentando-nos no combate espiritual pela salvação das almas.",
  },
  {
    id: 4,
    nome: "Santo Afonso Maria de Ligório",
    titulo: "Doutor da Igreja, Mestre da Oração e da Moral Católica",
    festa: "1º de Agosto",
    resumo:
      "Fundador da Congregação do Santíssimo Redentor, destacou-se pelo amor ardente a Jesus Sacramentado, à Virgem Maria e pela pregação missionária aos mais simples. Ensina-nos que 'quem reza se salva, quem não reza se condena'.",
  },
];

// --- GALERIA DE FOTOS E VÍDEOS ---
const GALERIA_MIDIA = [
  {
    id: 1,
    tipo: "foto",
    titulo: "Adoração ao Santíssimo Sacramento na Sede",
    data: "Novembro • Sítio Coqueiro, Macaubal/SP",
    descricao:
      "Momento de profunda intimidade e reparação ao Sagrado Coração de Jesus.",
    corFundo: "from-[#172852] to-[#2b4585]",
  },
  {
    id: 2,
    tipo: "video",
    titulo: "Pregação: Mansos e Humildes de Coração",
    data: "Vídeo Formativo • 28 min",
    descricao:
      "Reflexão sobre o chamado à mansidão cristã e a entrega total ao Coração de Cristo.",
    corFundo: "from-[#991b1b] to-[#5c1111]",
  },
  {
    id: 3,
    tipo: "foto",
    titulo: "Entronização do Sagrado Coração nas Famílias",
    data: "Missão Comunitária • Macaubal/SP",
    descricao:
      "Visita missionária levando a bênção e a imagem do Sagrado Coração aos lares.",
    corFundo: "from-amber-800 to-[#172852]",
  },
  {
    id: 4,
    tipo: "video",
    titulo: "Testemunhos do Encontro Vocacional DSCJ",
    data: "Vídeo Institucional • 12 min",
    descricao:
      "Jovens e famílias partilham suas experiências de encontro com Deus na comunidade.",
    corFundo: "from-[#0f172a] to-[#991b1b]",
  },
  {
    id: 5,
    tipo: "foto",
    titulo: "Retiro Espiritual no Sítio Coqueiro",
    data: "Casa de Missão • Zona Rural",
    descricao:
      "Dias de silêncio, deserto, fraternidade e renovação espiritual.",
    corFundo: "from-[#1e3a8a] to-[#0d1733]",
  },
  {
    id: 6,
    tipo: "foto",
    titulo: "Obra Social e Partilha Fraterna",
    data: "Ação Missionária",
    descricao:
      "O amor ao Coração de Jesus concretizado no serviço aos irmãos mais necessitados.",
    corFundo: "from-[#7f1d1d] to-amber-900",
  },
];

// --- EMBLEMA / LOGO VETORIAL INSPIRADO NO BRASÃO OFICIAL DSCJ ---
const BrasaoDSCJ = ({ className = "w-12 h-12" }) => (
  <div
    className={`relative rounded-full bg-gradient-to-b from-[#172852] to-[#0d1733] border-2 border-[#e5b887] shadow-md flex flex-col items-center justify-center overflow-hidden shrink-0 ${className}`}
  >
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,191,36,0.35)_0%,transparent_70%)]" />
    <div className="relative z-10 flex flex-col items-center">
      <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400 -mb-1 animate-pulse" />
      <Heart className="w-5 h-5 text-red-600 fill-red-600 drop-shadow" />
      <span className="text-[7px] font-extrabold tracking-widest text-white leading-none mt-0.5">
        DSCJ
      </span>
    </div>
  </div>
);

// --- LITURGIA E SANTO DO DIA ---
const LITURGIA_E_SANTO = {
  data: "Quinta-feira • Tempo Litúrgico",
  corLiturgica: "Branco",
  evangelho: {
    referencia: "Mateus 11, 28-30",
    titulo: "Aprendei de mim, que sou manso e humilde de coração",
    texto:
      "Naquele tempo, disse Jesus: 'Vinde a mim todos vós que estais cansados e fatigados sob o peso dos vossos fardos, e eu vos darei descanso. Tomai sobre vós o meu jugo e aprendei de mim, porque sou manso e humilde de coração, e vós encontrareis descanso. Pois o meu jugo é suave e o meu fardo é leve.'",
    meditacao:
      "O Coração de Jesus é a fornalha ardente de caridade onde toda alma ferida encontra refúgio, cura e sentido para a missão.",
  },
  santoDoDia: {
    nome: "Santa Margarida Maria Alacoque",
    titulo: "Apóstola do Sagrado Coração de Jesus",
    resumo:
      "Religiosa da Ordem da Visitação a quem Nosso Senhor revelou os tesouros do Seu Coração inflamado de amor pela humanidade, pedindo a comunhão reparadora das primeiras sextas-feiras.",
  },
};

// --- EVENTOS ABERTOS ---
const EVENTOS_ABERTOS = [
  {
    id: 1,
    dia: "06",
    mes: "DEZ",
    titulo: "Vigília da Primeira Sexta-Feira e Adoração Reparadora",
    horario: "19h30 às 22h00",
    local: "Capela Sagrado Coração • Sítio Coqueiro, Macaubal/SP",
    descricao:
      "Noite de louvor, confissões, Santa Missa e adoração ao Santíssimo Sacramento em reparação ao Coração de Jesus.",
  },
  {
    id: 2,
    dia: "14",
    mes: "DEZ",
    titulo: "Encontro Aberto de Evangelização: 'Não tenhais medo, sou eu'",
    horario: "08h30 às 17h00",
    local: "Casa de Missão DSCJ • Macaubal/SP",
    descricao:
      "Dia de pregações, oração por cura e libertação, partilha fraterna e encerramento com a Santa Missa.",
  },
  {
    id: 3,
    dia: "20",
    mes: "DEZ",
    titulo: "Encontro Vocacional Discípulos do Sagrado Coração",
    horario: "14h00 às 18h00",
    local: "Sítio Coqueiro • Macaubal/SP",
    descricao:
      "Tarde de espiritualidade, convivência e discernimento para jovens e adultos que desejam conhecer o carisma DSCJ.",
  },
];

// --- ARTIGOS ABERTOS ---
const ARTIGOS_ABERTOS = [
  {
    id: 1,
    categoria: "Espiritualidade",
    titulo: "O que significa consolar o Sagrado Coração de Jesus?",
    tempoLeitura: "5 min",
    autor: "Conselho de Formação DSCJ",
    resumo:
      "Compreenda a espiritualidade da reparação amorosa e como nossos pequenos sacrifícios diários alegram o Coração de Cristo.",
    conteudoCompleto:
      "Consolar o Coração de Jesus não significa alterar Sua glória eterna no Céu, mas responder hoje, com amor generoso, à sede que Ele manifestou na Cruz ('Tenho sede'). Quando nos aproximamos da Eucaristia, perdoamos quem nos feriu e servimos aos mais pobres com mansidão, oferecemos um bálsamo precioso ao Coração que tanto amou a humanidade.",
  },
  {
    id: 2,
    categoria: "Família Cristã",
    titulo: "A Entronização do Sagrado Coração nos Lares",
    tempoLeitura: "4 min",
    autor: "Missão Famílias DSCJ",
    resumo:
      "Mais do que colocar uma imagem na parede, entronizar é proclamar Jesus como Rei e Senhor absoluto da sua casa.",
    conteudoCompleto:
      "Quando uma família entroniza a imagem do Sagrado Coração de Jesus em lugar de destaque no lar, ela assume o compromisso de rezar unida, cultivar a paz no diálogo e buscar os sacramentos. O próprio Senhor prometeu abençoar abundantemente as casas onde a imagem de Seu Coração fosse exposta e honrada.",
  },
  {
    id: 3,
    categoria: "Vida de Oração",
    titulo: "As 12 Promessas do Sagrado Coração de Jesus",
    tempoLeitura: "6 min",
    autor: "Formação Doutrinária",
    resumo:
      "Conheça as promessas feitas por Nosso Senhor a Santa Margarida Maria Alacoque para os devotos de Seu Divino Coração.",
    conteudoCompleto:
      "Entre as doze promessas reveladas em Paray-le-Monial estão a paz nas famílias, o consolo nas aflições, a bênção sobre os empreendimentos e a graça da perseverança final aos que comungarem nas nove primeiras sextas-feiras do mês em estado de graça e espírito de reparação.",
  },
];

// --- DADOS EXCLUSIVOS PARA MEMBROS (PLANO DIÁRIO DE ORAÇÃO OFICIAL DSCJ) ---
const PLANO_DIARIO_ORACOES = {
  introducao:
    "O plano diário nos une em torno de um mesmo propósito e carisma, de viver conforme a espiritualidade da Comunidade Discípulos do Sagrado Coração de Jesus. Você é livre para, além das orações da comunidade, incluir em seu dia as suas orações de devoção pessoal.",
  amanhecer: [
    {
      id: 1,
      titulo: "Saudação Inicial ao Despertar",
      subtitulo: "Ao acordar",
      texto:
        "Jesus! Maria! — Pelo sinal da Santa Cruz... Em nome do Pai...\n\nTudo por Vós, Sacratíssimo Coração de Jesus! Meu Senhor Jesus Cristo crucificado, em vosso Nome me levanto; abençoai-me, defendei-me de todo o mal e conduzi-me à vida eterna.\n\n• Rezar 1 Pai-Nosso e 1 Ave-Maria.\n\nJesus, meu Deus, eu Vos amo sobre todas as coisas. Doce Coração de Jesus, sede meu amor. Doce Coração de Maria, sede minha salvação.",
    },
    {
      id: 2,
      titulo: "Oferecimento do Dia",
      subtitulo: "União ao Coração de Jesus e Maria",
      texto:
        "Ofereço-vos, ó meu Deus, em união com o Santíssimo Coração de Jesus, por meio do Coração Imaculado de Maria, as orações, obras, sofrimentos e alegrias deste dia, em reparação de nossas ofensas, e por todas as intenções pelas quais o mesmo Divino Coração está continuamente intercedendo e sacrificando-se por nós em nossos altares. Amém.",
    },
    {
      id: 3,
      titulo: "Orações à Nossa Senhora (Escolha ao menos uma)",
      subtitulo: "Devoção Mariana",
      texto:
        "Oração 1 (À Vossa Proteção):\nÀ vossa proteção recorremos, Santa Mãe de Deus. Não desprezeis as nossas súplicas em nossas necessidades, mas livrai-nos sempre de todos os perigos, ó virgem gloriosa e bendita. Amém.\n\nOração 2 (Súplica pela Pureza e Perseverança):\nOh Virgem Santíssima, vós não permitais, que eu viva e nem morra em pecado mortal. Em pecado mortal não hei de morrer, porque a Virgem Santíssima há de me valer. Valei-me Virgem Santíssima!",
    },
    {
      id: 4,
      titulo: "Consagração a Nossa Senhora (São Luís Gonzaga) & Anjo da Guarda",
      subtitulo: "Entrega Diária",
      texto:
        "Ó minha Senhora, Santa Maria, eu me encomendo à vossa bendita fidelidade e singular patrocínio, e no seio de vossa misericórdia entrego — hoje, cada dia e na hora de minha morte — minha alma e meu corpo, todas as minhas esperanças, consolações, todos os meus trabalhos e penalidades, toda a minha vida e o fim dela, para que, por meio de vossa santíssima intercessão e merecimentos, todas as minhas obras se dirijam e disponham conforme a vossa vontade e de vosso Filho Santíssimo! Assim seja.\n\n• Rezar a Oração ao Santo Anjo da Guarda.",
    },
  ],
  aoLongoDoDia: [
    {
      id: 5,
      titulo: "Oração da Comunidade ao Coração de Jesus",
      subtitulo: "Oração Oficial DSCJ",
      texto:
        "Coração de Jesus, iluminai os nossos pensamentos para que sejam os mesmos pensamentos Teus;\nCoração de Jesus, concedei-nos sabedoria, para conhecer a Tua vontade, e aplicá-la em nossa vida;\nCoração de Jesus, dai-nos amor e zelo pela obra por Vós começada;\nCoração de Jesus, guiai nossa comunidade nos desígnios que o Senhor sonhou, para que cumpramos fielmente a missão última para que fostes criada;\nCoração de Jesus, santificai nossas obras e ações, derramando sobre nós todos os dons;\nCoração de Jesus, ensinai-nos a Te amar e dai-nos o amor com que queres que Vos amemos;\nÓ Coração de Jesus, ensinai-nos a ser verdadeiros Discípulos.",
    },
    {
      id: 6,
      titulo: "Oração Espontânea & Meditação da Palavra",
      subtitulo: "Intimidade e Escuta",
      texto:
        "• Oração Espontânea: Fale com suas palavras, louvando, agradecendo, adorando, pedindo e apresentando seus sentimentos (tristeza, alegria, angústia, medo...), invocando o Espírito Santo conforme o que estiver em seu coração (4 fins da oração: 1º Adoração / 2º Agradecimento / 3º Reparação / 4º Petição).\n\n• Meditar o Evangelho do Dia: Fazer alguma das orações de meditação/contemplação (Lectio Divina, Oração Mental ou Contemplação).",
    },
    {
      id: 7,
      titulo: "Horários Tradicionais de Oração",
      subtitulo: "Ritmo Espiritual",
      texto:
        "• 12h00 — Oração do Ângelus (ao meio-dia)\n• 15h00 — Terço da Misericórdia (geralmente às 15h)\n• 18h00 — Santo Terço Mariano (geralmente às 18h, ou outro horário conforme disponibilidade)",
    },
  ],
  anoitecer: [
    {
      id: 8,
      titulo: "Recomendação ao Sagrado Coração de Jesus (Santa Matilde)",
      subtitulo: "Oração da Noite",
      texto:
        "Dulcíssimo Coração de Jesus, repouso suavíssimo das almas que Vos amam, a Vós recomendo nesta noite o meu coração, meu corpo e minha alma, para que os defendais de todos os perigos e impuras ilusões. Coração amorosíssimo do meu Jesus! Louvai esta noite em meu lugar a Santíssima Trindade tantas vezes quantas palpitar o meu coração; recebei em Vós todas as minhas respirações e oferecei-as ao Altíssimo como outras tantas chamas vivas de amor.\n\nNas vossas mãos, Senhor, encomendo a minha alma; descansarei em Vossa paz.",
    },
    {
      id: 9,
      titulo: "Exame de Consciência & Ato de Contrição",
      subtitulo: "Revisão do Dia",
      texto:
        "Fazer um breve exame de consciência revendo as graças recebidas e as faltas cometidas ao longo do dia, acompanhado do Ato de Contrição antes do repouso.",
    },
  ],
  compromissosSemanais: [
    {
      dia: "Quinta-feira (ao menos)",
      descricao:
        "Fazer Adoração ao Santíssimo Sacramento (se possível diante do Sacrário; caso não seja possível, escolher um local e por um momento pedir ao Senhor que o leve espiritualmente a um Sacrário, e ali adore Jesus no Santíssimo Sacramento) com orações espontâneas, bem como as orações recomendadas pela comunidade, seguida por um momento de silêncio e adoração.",
    },
    {
      dia: "Sexta-feira",
      descricao: "Oração de Reparação ao Sagrado Coração de Jesus.",
    },
    {
      dia: "Vida Comunitária",
      descricao:
        "Cumprir a Agenda e os compromissos da Comunidade Discípulos do Sagrado Coração de Jesus.",
    },
  ],
};

const FORMACOES_MEMBROS = [
  {
    id: 101,
    modulo: "Módulo I • Carisma",
    titulo: "Estatuto Espiritual e Identidade do Discípulo DSCJ",
    descricao:
      "Estudo profundo sobre a vocação específica da nossa comunidade, nossos votos/compromissos e vida fraterna.",
    formato: "Apostila PDF + Áudio (35 min)",
  },
  {
    id: 102,
    modulo: "Módulo II • Vida de Oração",
    titulo: "Direção Espiritual e Exame de Consciência Inaciano",
    descricao:
      "Formação prática para o discernimento dos espíritos e o crescimento nas virtudes da mansidão e humildade.",
    formato: "Vídeo Aula (42 min)",
  },
  {
    id: 103,
    modulo: "Módulo III • Missão",
    titulo: "Como conduzir Grupos de Oração e Entronização nos Lares",
    descricao:
      "Roteiro oficial da comunidade para missionários que visitam as famílias realizando a entronização do Sagrado Coração.",
    formato: "Guia Prático + Rito Oficial",
  },
];

const PASSOS_ORACAO_MENTAL_SANTO_AFONSO = {
  titulo: "Passos Para Oração Mental segundo Santo Afonso de Ligório",
  subtitulo: "Guia Prático de Meditação e Intimidade com Deus • Baluarte DSCJ",
  etapas: [
    {
      numero: "I",
      nome: "PREPARAÇÃO",
      observacao:
        "(Esses atos devem ser feitos com atenção, porém de forma breve)",
      itens: [
        {
          titulo: "1. Fazer o Ato de Fé, Humildade e Petição das luzes",
          detalhes: [
            "1º Ato de Fé na presença de Deus, dizendo: “Meu Deus, eu creio que estais aqui presente e Vos adoro com todo o meu afeto.”",
            "2º Ato de Humildade, por um breve ato de contrição: “Senhor, nesta hora deveria eu estar no inferno por causa dos meus pecados; de todo o coração arrependo-me de Vos ter ofendido, ó Bondade infinita.”",
            "3º Ato de Petição de luzes: “Meu Deus, pelo amor de Jesus e Maria, esclarecei-me nesta meditação, para que tire proveito dela.”",
          ],
        },
        {
          titulo: "2. Orações Iniciais",
          detalhes: [
            "Rezar uma Ave-Maria pedindo luz, um Glória ao Pai em honra a São José e a Oração ao Santo Anjo da Guarda.",
          ],
        },
      ],
    },
    {
      numero: "II",
      nome: "MEDITAÇÃO",
      observacao: "Escuta da Palavra, afetos do coração e propósitos concretos",
      itens: [
        {
          titulo: "1. Leitura e Contemplação",
          detalhes: [
            "Selecionar sempre um livro, ao menos no começo, parando nas passagens que mais impressão nos fazem (verdade eterna). Caso algo tocar profundamente no coração ou abrir a mente, parar, meditar e deixar fluir o que está acontecendo.",
          ],
        },
        {
          titulo: "2. Afetos de Amor, Louvor e Contrição",
          detalhes: [
            "Depois de haverdes meditado numa verdade eterna, e Deus ter falado ao vosso coração, devemos agradecer, adorar, louvar a Deus com amor e Contrição.",
            "Exemplos de atos de amor: “Meu Deus, eu Vos amo sobre todas as coisas.” • “Eu Vos amo de todo o meu coração.” • “Fazei-me saber o que é de vosso agrado; quero fazer em tudo a vossa vontade.” • “Regozijo-me por serdes infinitamente feliz.”",
            "Para o ato de contrição basta dizer: “Bondade infinita, pesa-me de Vos ter ofendido.”",
          ],
        },
        {
          titulo: "3. Súplica e Oração na Aridez",
          detalhes: [
            "3º Suplicar: Pedir ao Senhor a virtude que foi contemplada no texto (Humildade ou qualquer outra virtude, uma boa morte, a salvação eterna; mas principalmente o dom do seu santo amor e a santa perseverança).",
            "3.1º Em tempo de aridez: Se a nossa alma está em aridez e nada nos vem, basta dizermos: “Meu Deus, socorrei-me. Senhor, tende compaixão de mim. Meu Jesus, misericórdia!” Ainda que nada mais fizéssemos, a oração seria excelente.",
          ],
        },
        {
          titulo: "4. Resoluções Particulares e Jaculatória",
          detalhes: [
            "Terminar fazendo um propósito que o texto inspirou e tirar uma jaculatória (uma frase que sintetiza a mensagem da meditação) para rezar durante todo aquele dia nas diversas ocasiões: por exemplo, evitar com mais cuidado tal defeito em que se cai mais vezes, ou praticar melhor tal virtude (como aturar o gênio de tal pessoa, obedecer mais exatamente a tal Superior ou à Regra, mortificar-se mais frequentemente em tal ponto, etc.). Nunca terminemos a nossa oração sem havermos formado uma resolução particular.",
          ],
        },
      ],
    },
    {
      numero: "III",
      nome: "CONCLUSÃO",
      observacao: "Três atos finais e intercessão pela Igreja",
      itens: [
        {
          titulo: "1º Ato de Agradecimento pelas luzes recebidas",
          detalhes: [
            "“Senhor, eu Vos agradeço as luzes e os afetos que me destes nesta meditação e Vos peço perdão das faltas nela cometidas.”",
          ],
        },
        {
          titulo: "2º Ato de Oferecimento das resoluções tomadas",
          detalhes: [
            "“Meu Deus, eu Vos ofereço as resoluções que com a vossa graça acabo de tomar, e resolvido estou a executá-las, custe o que custar.”",
          ],
        },
        {
          titulo: "3º Ato de Súplica pela perseverança",
          detalhes: [
            "Pedindo ao Pai Eterno, pelo amor de Jesus e de Maria, a graça de executá-las fielmente: “Meu Deus, pelos merecimentos de Jesus Cristo e pela intercessão de Maria Santíssima, dai-me a força de pôr fielmente em prática as resoluções que tomei.”",
          ],
        },
        {
          titulo: "Intercessão Final",
          detalhes: [
            "Terminar orando pela Santa Igreja, seus prelados, as almas do purgatório, os pecadores, parentes, amigos e benfeitores, podendo dizer: “Senhor, eu Vos recomendo a Santa Igreja, com os seus Prelados, as Almas do Purgatório, a conversão dos pecadores, e todas as minhas necessidades espirituais e temporais bem como as dos meus parentes, amigos e benfeitores.”",
            "Rezar 1 Pai-Nosso e 1 Ave-Maria.",
          ],
        },
      ],
    },
  ],
};

const AVISOS_MEMBROS = [
  {
    id: 1,
    urgencia: "Importante",
    data: "Atualizado ontem",
    titulo: "Escala de Intercessão e Adoração Perpétua",
    mensagem:
      "Pedimos a todos os membros consagrados e vocacionados que confirmem seu horário de adoração semanal junto à coordenação de espiritualidade até sexta-feira.",
  },
  {
    id: 2,
    urgencia: "Comunidade",
    data: "Há 3 dias",
    titulo: "Arrecadação para a Obra Social Sagrado Coração",
    mensagem:
      "Neste mês estamos arrecadando cestas básicas e fraldas geriátricas para as famílias assistidas pela nossa pastoral social.",
  },
];

const AGENDA_MEMBROS = [
  {
    id: 1,
    data: "Toda Quinta-feira • 20h00",
    evento: "Reunião Geral de Oração e Formação dos Membros",
    local: "Capela da Sede",
  },
  {
    id: 2,
    data: "1ª Sexta-feira do Mês • 19h30",
    evento: "Santa Missa Votiva e Renovação dos Compromissos",
    local: "Santuário / Sede",
  },
  {
    id: 3,
    data: "22 de Dezembro • 09h00",
    evento: "Mutirão de Organização e Confraternização Comunitária",
    local: "Casa de Missão",
  },
];

// --- ORGANOGRAMA OFICIAL DA COMUNIDADE DSCJ (ÁREA DE MEMBROS) ---
const ORGANOGRAMA_DSCJ = {
  carisma: "Ser Discípulo Segundo o Coração de Jesus",
  fundadora: {
    cargo: "FUNDADORA",
    nome: "Thabata",
    descricao: "Guia o carisma e a missão",
  },
  cofundador: {
    cargo: "COFUNDADOR",
    nome: "Sílvio",
  },
  conselhoGeral: {
    cargo: "CONSELHO GERAL (DIRETORIA)",
    membros: [
      "Valdecir",
      "Josiani",
      "Felipe",
      "Anísio",
      "Margarete",
      "Laide",
      "Regina",
    ],
  },
  areaEspiritual: {
    titulo: "ÁREA ESPIRITUAL E FORMATIVA",
    formacaoGeral: {
      titulo: "FORMAÇÃO GERAL",
      responsavel: "Responsável: Felipe",
      equipeFormativa: [
        { etapa: "VOCACIONAL", duracao: "1 ano" },
        { etapa: "PRÉ-DISCIPULADO", duracao: "1 ano" },
        { etapa: "DISCIPULADO", duracao: "3 anos" },
      ],
    },
    ministerios: [
      {
        nome: "ACOMPANHAMENTO",
        membros: ["Margarete", "Mara", "Anísio", "Acácio"],
      },
      { nome: "LITURGIA", membros: ["Valdirene", "Mara"] },
      { nome: "INTERCESSÃO", membros: ["Regina", "Josiani"] },
      { nome: "PROJETO PARA FAMÍLIAS", membros: ["Rogério", "Adriana"] },
      {
        nome: "MINISTÉRIO DE MÚSICA",
        membros: ["Felipe", "Acácio", "Lais", "Daniele", "Rogério"],
      },
    ],
  },
  areaAdministrativa: {
    titulo: "ÁREA ADMINISTRATIVA E APOIO",
    secretaria: {
      titulo: "SECRETARIA GERAL",
      subtitulo: "Cadastro / Documentação",
      membros: ["Felipe"],
      auxiliar: {
        titulo: "AUXILIAR DE SECRETARIA",
        subtitulo: "Comunicação",
        membros: ["Kemyly"],
      },
    },
    setores: [
      { nome: "ECONOMATO / TESOUREIRO", membros: ["Valdecir"] },
      { nome: "INFRAESTRUTURA", membros: ["Sílvio"] },
    ],
  },
};

// --- DADOS DOS CURSOS E FORMAÇÕES (VENDIDOS PARA TODOS / CORTESIA MEMBROS) ---
const CURSOS_DISPONIVEIS = [
  {
    id: 201,
    categoria: "Espiritualidade",
    titulo:
      "Escola do Coração: Tratado da Verdadeira Devoção ao Sagrado Coração",
    instrutor: "Conselho de Formação DSCJ",
    aulas: 10,
    preco: "R$ 89,00",
    gratisParaMembros: true,
    descricao:
      "Um mergulho teológico e histórico nas revelações de Paray-le-Monial, na encíclica Haurietis Aquas e na espiritualidade reparadora.",
    corCapa: "from-[#172852] to-[#991b1b]",
  },
  {
    id: 202,
    categoria: "Família & Matrimônio",
    titulo: "O Lar Consagrado: Restaurando a Família à Luz do Evangelho",
    instrutor: "Casal Coordenador & Pe. Orientador",
    aulas: 8,
    preco: "R$ 79,90",
    gratisParaMembros: false,
    descricao:
      "Formação prática sobre diálogo conjugal, educação espiritual dos filhos e como transformar sua casa em uma Igreja Doméstica.",
    corCapa: "from-[#991b1b] to-[#450a0a]",
  },
  {
    id: 203,
    categoria: "Sagrada Escritura",
    titulo: "Leitura Orante (Lectio Divina) nos Evangelhos",
    instrutor: "Prof. Thiago Mendes",
    aulas: 12,
    preco: "R$ 97,00",
    gratisParaMembros: true,
    descricao:
      "Aprenda o método tradicional da Igreja para rezar com a Palavra de Deus e ouvir a voz de Cristo no silêncio do coração.",
    corCapa: "from-[#0f172a] to-[#1e3a8a]",
  },
  {
    id: 204,
    categoria: "Cura Interior",
    titulo: "Mansos e Humildes: Curando as Feridas Emocionais em Cristo",
    instrutor: "Dra. Beatriz Vasconcelos",
    aulas: 9,
    preco: "R$ 110,00",
    gratisParaMembros: false,
    descricao:
      "Como superar traumas, ansiedade e ressentimentos através da reconciliação e da entrega confiante ao amor misericordioso de Jesus.",
    corCapa: "from-amber-800 to-[#172852]",
  },
];

export default function App() {
  // Navegação Principal: 'aberta' | 'membros' | 'cursos' | 'meus-cursos' | 'admin'
  const [secaoPrincipal, setSecaoPrincipal] = useState("aberta");
  // Sub-abas da Área Aberta
  const [subAbaAberta, setSubAbaAberta] = useState("inicio");
  // Sub-abas da Área de Membros
  const [subAbaMembro, setSubAbaMembro] = useState("oracoes");
  // Sub-abas do Painel Administrativo
  const [subAbaAdmin, setSubAbaAdmin] = useState("liturgia");

  const [menuMobileAberto, setMenuMobileAberto] = useState(false);

  // Estados Dinâmicos Gerenciáveis pelo Painel Admin
  const [liturgiaState, setLiturgiaState] = useState(LITURGIA_E_SANTO);
  const [eventosState, setEventosState] = useState(EVENTOS_ABERTOS);
  const [artigosState, setArtigosState] = useState(ARTIGOS_ABERTOS);
  const [avisosState, setAvisosState] = useState(AVISOS_MEMBROS);
  const [cursosState, setCursosState] = useState(CURSOS_DISPONIVEIS);
  const [listaVocacionais, setListaVocacionais] = useState([
    {
      id: 1,
      nome: "Lucas Gabriel Ferreira",
      whatsapp: "(17) 99123-4567",
      idade: "23",
      cidade: "Macaubal / SP",
      mensagem: "Sinto um forte chamado à adoração e ao serviço na comunidade.",
    },
  ]);
  const [listaConvitesMissao, setListaConvitesMissao] = useState([
    {
      id: 1,
      solicitante: "Marcos Antônio Silva",
      whatsapp: "(17) 99811-2233",
      paroquia: "Paróquia São Sebastião",
      cidade: "Monte Aprazível / SP",
      tipoMissao: "Retiro Espiritual",
      nomeEvento: "Retiro Paroquial do Sagrado Coração",
      possiveisDatas: "14 e 15 de Março",
      membroSugerido: "Fundadora Thabata Takato",
      descricao:
        "Gostaríamos de conduzir um retiro de final de semana para cerca de 120 paroquianos com pregações e adoração.",
    },
  ]);

  // Estados dos Formulários do Painel Admin
  const [novoArtigo, setNovoArtigo] = useState({
    categoria: "Espiritualidade",
    titulo: "",
    resumo: "",
    conteudoCompleto: "",
    autor: "Formação DSCJ",
  });
  const [novoAviso, setNovoAviso] = useState({
    urgencia: "Importante",
    titulo: "",
    mensagem: "",
  });
  const [novoEvento, setNovoEvento] = useState({
    dia: "",
    mes: "JAN",
    titulo: "",
    horario: "",
    local: "",
    descricao: "",
  });
  const [novoCurso, setNovoCurso] = useState({
    categoria: "Espiritualidade",
    titulo: "",
    instrutor: "",
    aulas: 8,
    preco: "R$ 89,00",
    gratisParaMembros: true,
    descricao: "",
  });

  // Estados de Perfil / Acesso
  const [isMembroComunidade, setIsMembroComunidade] = useState(false);
  const [cursosAdquiridos, setCursosAdquiridos] = useState([]);

  // Modais e Formulários
  const [artigoSelecionado, setArtigoSelecionado] = useState(null);
  const [cursoParaComprar, setCursoParaComprar] = useState(null);
  const [cursoAssistindo, setCursoAssistindo] = useState(null);
  const [modalAcessoMembro, setModalAcessoMembro] = useState(false);
  const [codigoConvite, setCodigoConvite] = useState("");
  const [erroCodigo, setErroCodigo] = useState("");
  const [notificacao, setNotificacao] = useState(null);

  // Estado do Formulário Vocacional
  const [formVocacional, setFormVocacional] = useState({
    nome: "",
    whatsapp: "",
    idade: "",
    cidade: "",
    mensagem: "",
  });
  const [vocacionalEnviado, setVocacionalEnviado] = useState(false);

  // Estado do Formulário de Contato
  const [formContato, setFormContato] = useState({
    nome: "",
    email: "",
    assunto: "Pedido de Oração",
    mensagem: "",
  });
  const [contatoEnviado, setContatoEnviado] = useState(false);

  // Estado do Formulário de Convite para Missão
  const [formMissao, setFormMissao] = useState({
    solicitante: "",
    whatsapp: "",
    email: "",
    paroquia: "",
    cidade: "",
    paroco: "",
    nomeEvento: "",
    tipoMissao: "Pregação",
    possiveisDatas: "",
    membroSugerido: "",
    descricao: "",
  });
  const [missaoEnviada, setMissaoEnviada] = useState(false);

  // Filtro da Galeria e Modal de Mídia
  const [filtroGaleria, setFiltroGaleria] = useState("todos");
  const [midiaSelecionada, setMidiaSelecionada] = useState(null);

  // Estados para Instalação como Aplicativo (PWA) na Tela Inicial
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [mostrarBannerApp, setMostrarBannerApp] = useState(true);
  const [modalInstrucoesIOS, setModalInstrucoesIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    // Verifica se o usuário já está abrindo pelo ícone instalado na tela inicial
    const emModoApp =
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;
    setIsStandalone(emModoApp);

    // Captura o evento nativo de instalação (Android / Chrome / Edge)
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setMostrarBannerApp(true);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    return () =>
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
  }, []);

  const handleInstalarApp = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") {
        exibirNotificacao("Aplicativo DSCJ instalado na sua tela inicial!");
        setMostrarBannerApp(false);
      }
      setDeferredPrompt(null);
    } else {
      // Exibe o passo a passo visual para iPhone (Safari) ou navegadores manuais
      setModalInstrucoesIOS(true);
    }
  };

  const exibirNotificacao = (mensagem) => {
    setNotificacao(mensagem);
    setTimeout(() => setNotificacao(null), 4500);
  };

  const copiarChavePix = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(DADOS_OFICIAIS.pix);
    }
    exibirNotificacao(
      `Chave PIX (${DADOS_OFICIAIS.pix}) copiada! Deus lhe pague pela generosidade.`
    );
  };

  const temAcessoAoCurso = (curso) => {
    if (cursosAdquiridos.includes(curso.id)) return true;
    if (isMembroComunidade && curso.gratisParaMembros) return true;
    return false;
  };

  const handleValidarMembro = (e) => {
    e.preventDefault();
    if (codigoConvite.trim().length >= 3) {
      setIsMembroComunidade(true);
      setModalAcessoMembro(false);
      setCodigoConvite("");
      setErroCodigo("");
      exibirNotificacao(
        "Louvado seja Nosso Senhor Jesus Cristo! Acesso de Membro DSCJ liberado."
      );
    } else {
      setErroCodigo(
        "Insira um código válido (ex: DSCJ2026) ou use o botão de simulação no topo."
      );
    }
  };

  const confirmarCompraCurso = () => {
    if (!cursoParaComprar) return;
    setCursosAdquiridos([...cursosAdquiridos, cursoParaComprar.id]);
    exibirNotificacao(
      `Inscrição confirmada! O curso "${cursoParaComprar.titulo}" já está disponível.`
    );
    setCursoParaComprar(null);
  };

  const handleEnviarVocacional = (e) => {
    e.preventDefault();
    setListaVocacionais([
      { id: Date.now(), ...formVocacional },
      ...listaVocacionais,
    ]);
    setVocacionalEnviado(true);
    exibirNotificacao(
      "Sua ficha vocacional foi enviada para a equipe de discernimento!"
    );
  };

  const handleEnviarContato = (e) => {
    e.preventDefault();
    setContatoEnviado(true);
    exibirNotificacao(
      "Mensagem recebida! Estaremos rezando nas suas intenções."
    );
  };

  const handleEnviarConviteMissao = (e) => {
    e.preventDefault();
    setListaConvitesMissao([
      { id: Date.now(), ...formMissao },
      ...listaConvitesMissao,
    ]);
    setMissaoEnviada(true);
    exibirNotificacao(
      "Convite de missão enviado! Nossa coordenação analisará a agenda e retornará em breve."
    );
  };

  // --- FUNÇÕES DO PAINEL ADMINISTRATIVO ---
  const handlePublicarArtigo = (e) => {
    e.preventDefault();
    const criado = {
      id: Date.now(),
      tempoLeitura: "5 min",
      ...novoArtigo,
      conteudoCompleto: novoArtigo.conteudoCompleto || novoArtigo.resumo,
    };
    setArtigosState([criado, ...artigosState]);
    setNovoArtigo({
      categoria: "Espiritualidade",
      titulo: "",
      resumo: "",
      conteudoCompleto: "",
      autor: "Formação DSCJ",
    });
    exibirNotificacao("Artigo publicado na Área Aberta da Comunidade!");
  };

  const handlePublicarAviso = (e) => {
    e.preventDefault();
    const criado = {
      id: Date.now(),
      data: "Publicado agora",
      ...novoAviso,
    };
    setAvisosState([criado, ...avisosState]);
    setNovoAviso({ urgencia: "Importante", titulo: "", mensagem: "" });
    exibirNotificacao("Aviso publicado na Área Restrita de Membros!");
  };

  const handlePublicarEvento = (e) => {
    e.preventDefault();
    const criado = {
      id: Date.now(),
      ...novoEvento,
      mes: novoEvento.mes.toUpperCase(),
    };
    setEventosState([criado, ...eventosState]);
    setNovoEvento({
      dia: "",
      mes: "JAN",
      titulo: "",
      horario: "",
      local: "",
      descricao: "",
    });
    exibirNotificacao("Novo evento adicionado à agenda aberta!");
  };

  const handleCriarCurso = (e) => {
    e.preventDefault();
    const criado = {
      id: Date.now(),
      ...novoCurso,
      aulas: Number(novoCurso.aulas) || 8,
      corCapa: "from-[#172852] to-[#991b1b]",
    };
    setCursosState([criado, ...cursosState]);
    setNovoCurso({
      categoria: "Espiritualidade",
      titulo: "",
      instrutor: "",
      aulas: 8,
      preco: "R$ 89,00",
      gratisParaMembros: true,
      descricao: "",
    });
    exibirNotificacao("Novo curso publicado no catálogo!");
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-slate-800 font-sans flex flex-col">
      {/* NOTIFICAÇÃO FLUTUANTE */}
      {notificacao && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#172852] border border-amber-400/50 text-white px-5 py-3.5 rounded-xl shadow-2xl flex items-center gap-3">
          <Heart className="w-5 h-5 text-red-500 fill-red-500 shrink-0" />
          <span className="text-sm font-medium">{notificacao}</span>
        </div>
      )}

      {/* BARRA SUPERIOR DE SIMULAÇÃO (PARA TESTE DE PERFIS) */}
      <div className="bg-[#0d1733] text-amber-100 text-xs py-2 px-4 flex flex-wrap items-center justify-between gap-2 border-b border-amber-500/20">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            <strong>Visualização atual:</strong>{" "}
            <span className="underline font-semibold text-white">
              {secaoPrincipal === "admin"
                ? "Administrador / Coordenação DSCJ"
                : isMembroComunidade
                ? "Membro da Comunidade DSCJ"
                : "Visitante / Público Geral"}
            </span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() =>
              setSecaoPrincipal(secaoPrincipal === "admin" ? "aberta" : "admin")
            }
            className={`px-3 py-1 rounded-md font-semibold transition cursor-pointer flex items-center gap-1.5 ${
              secaoPrincipal === "admin"
                ? "bg-amber-500 text-[#0d1733]"
                : "bg-white/15 hover:bg-white/25 text-amber-200 border border-amber-400/30"
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            {secaoPrincipal === "admin"
              ? "Sair do Painel Admin"
              : "Abrir Painel Admin"}
          </button>

          <button
            onClick={() => {
              const novoEstado = !isMembroComunidade;
              setIsMembroComunidade(novoEstado);
              exibirNotificacao(
                novoEstado
                  ? "Modo Membro DSCJ ativado! Área restrita e cortesias liberadas."
                  : "Modo Visitante ativado."
              );
            }}
            className="bg-red-800 hover:bg-red-700 text-white px-3 py-1 rounded-md font-medium transition cursor-pointer shadow-xs"
          >
            {isMembroComunidade
              ? "Alternar para Visitante"
              : "Simular Acesso de Membro"}
          </button>
        </div>
      </div>

      {/* CABEÇALHO PRINCIPAL */}
      <header className="bg-[#172852] text-white sticky top-0 z-30 shadow-lg border-b-2 border-[#d4a373]">
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between gap-4">
          <div
            onClick={() => {
              setSecaoPrincipal("aberta");
              setSubAbaAberta("inicio");
            }}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <BrasaoDSCJ className="w-12 h-12 group-hover:scale-105 transition-transform" />
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-amber-300 font-semibold block">
                Comunidade Católica
              </span>
              <h1 className="font-bold text-base sm:text-lg leading-tight text-white">
                Discípulos do Sagrado Coração de Jesus
              </h1>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-1.5">
            <button
              onClick={() => setSecaoPrincipal("aberta")}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition flex items-center gap-2 cursor-pointer ${
                secaoPrincipal === "aberta"
                  ? "bg-red-800 text-white shadow-sm"
                  : "text-blue-100 hover:bg-white/10"
              }`}
            >
              <Heart className="w-4 h-4" />A Comunidade
            </button>

            <button
              onClick={() => setSecaoPrincipal("membros")}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition flex items-center gap-2 cursor-pointer ${
                secaoPrincipal === "membros"
                  ? "bg-red-800 text-white shadow-sm"
                  : "text-blue-100 hover:bg-white/10"
              }`}
            >
              {isMembroComunidade ? (
                <Unlock className="w-4 h-4 text-amber-300" />
              ) : (
                <Lock className="w-4 h-4 text-amber-300" />
              )}
              Área de Membros
            </button>

            <button
              onClick={() => setSecaoPrincipal("cursos")}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition flex items-center gap-2 cursor-pointer ${
                secaoPrincipal === "cursos"
                  ? "bg-red-800 text-white shadow-sm"
                  : "text-blue-100 hover:bg-white/10"
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              Cursos & Formações
            </button>

            <button
              onClick={() => setSecaoPrincipal("meus-cursos")}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition flex items-center gap-2 cursor-pointer ${
                secaoPrincipal === "meus-cursos"
                  ? "bg-red-800 text-white shadow-sm"
                  : "text-blue-100 hover:bg-white/10"
              }`}
            >
              <PlayCircle className="w-4 h-4" />
              Meus Estudos
              {(cursosAdquiridos.length > 0 || isMembroComunidade) && (
                <span className="bg-amber-500 text-[#172852] font-bold text-[10px] px-1.5 py-0.5 rounded-full">
                  {cursosState.filter((c) => temAcessoAoCurso(c)).length}
                </span>
              )}
            </button>

            <button
              onClick={() => setSecaoPrincipal("admin")}
              className={`px-3.5 py-2 rounded-xl text-sm font-medium transition flex items-center gap-1.5 cursor-pointer ${
                secaoPrincipal === "admin"
                  ? "bg-amber-500 text-[#172852] font-bold shadow-sm"
                  : "text-amber-300 hover:bg-white/10 border border-amber-400/30"
              }`}
            >
              <Settings className="w-4 h-4" />
              Admin
            </button>
          </nav>

          <div className="flex items-center gap-2">
            {isMembroComunidade ? (
              <span className="hidden sm:inline-flex items-center gap-1.5 bg-amber-500/20 text-amber-200 border border-amber-400/40 px-3 py-1.5 rounded-full text-xs font-semibold">
                <ShieldCheck className="w-4 h-4 text-amber-300" />
                Discípulo Ativo
              </span>
            ) : (
              <button
                onClick={() => setModalAcessoMembro(true)}
                className="inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-[#172852] px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer shadow-sm"
              >
                <User className="w-3.5 h-3.5" />
                Sou Membro
              </button>
            )}

            <button
              onClick={() => setMenuMobileAberto(!menuMobileAberto)}
              className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10"
              aria-label="Abrir Menu"
            >
              {menuMobileAberto ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        {menuMobileAberto && (
          <div className="lg:hidden bg-[#121f40] border-t border-white/10 px-4 py-4 space-y-2">
            <button
              onClick={() => {
                setSecaoPrincipal("aberta");
                setMenuMobileAberto(false);
              }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 ${
                secaoPrincipal === "aberta"
                  ? "bg-red-800 text-white"
                  : "text-blue-100"
              }`}
            >
              <Heart className="w-4 h-4" /> A Comunidade (Área Aberta)
            </button>
            <button
              onClick={() => {
                setSecaoPrincipal("membros");
                setMenuMobileAberto(false);
              }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 ${
                secaoPrincipal === "membros"
                  ? "bg-red-800 text-white"
                  : "text-blue-100"
              }`}
            >
              {isMembroComunidade ? (
                <Unlock className="w-4 h-4 text-amber-300" />
              ) : (
                <Lock className="w-4 h-4 text-amber-300" />
              )}
              Área de Membros DSCJ
            </button>
            <button
              onClick={() => {
                setSecaoPrincipal("cursos");
                setMenuMobileAberto(false);
              }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 ${
                secaoPrincipal === "cursos"
                  ? "bg-red-800 text-white"
                  : "text-blue-100"
              }`}
            >
              <ShoppingBag className="w-4 h-4" /> Cursos & Formações
            </button>
            <button
              onClick={() => {
                setSecaoPrincipal("meus-cursos");
                setMenuMobileAberto(false);
              }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 ${
                secaoPrincipal === "meus-cursos"
                  ? "bg-red-800 text-white"
                  : "text-blue-100"
              }`}
            >
              <PlayCircle className="w-4 h-4" /> Meus Estudos
            </button>
            <button
              onClick={() => {
                setSecaoPrincipal("admin");
                setMenuMobileAberto(false);
              }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 ${
                secaoPrincipal === "admin"
                  ? "bg-amber-500 text-[#172852] font-bold"
                  : "text-amber-300"
              }`}
            >
              <Settings className="w-4 h-4" /> Painel Administrativo
            </button>
          </div>
        )}
      </header>

      {/* ===================================================================== */}
      {/* SEÇÃO 1: ÁREA ABERTA DA COMUNIDADE                                    */}
      {/* ===================================================================== */}
      {secaoPrincipal === "aberta" && (
        <div className="flex-1">
          <div className="bg-white border-b border-stone-200 sticky top-20 z-20 shadow-2xs">
            <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
              {[
                { id: "inicio", label: "Visão Geral" },
                { id: "quem-somos", label: "Carisma & Quem Somos" },
                { id: "fundadora-baluartes", label: "Fundadora & Baluartes" },
                { id: "liturgia", label: "Liturgia & Santo do Dia" },
                { id: "eventos", label: "Eventos" },
                { id: "artigos", label: "Artigos" },
                { id: "galeria", label: "Galeria" },
                { id: "vocacional", label: "Vocacional DSCJ" },
                { id: "convite-missao", label: "Convite para Missão" },
                { id: "benfeitor", label: "Ajude esta Obra" },
                { id: "contato", label: "Contato" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSubAbaAberta(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition cursor-pointer ${
                    subAbaAberta === tab.id
                      ? tab.id === "benfeitor"
                        ? "bg-red-800 text-white shadow-xs"
                        : "bg-[#172852] text-white shadow-xs"
                      : tab.id === "benfeitor"
                      ? "bg-amber-50 text-red-900 border border-amber-300/70 hover:bg-amber-100"
                      : "text-slate-600 hover:bg-stone-100"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <main className="max-w-6xl mx-auto px-4 py-8 space-y-10">
            {/* SUB-ABA: VISÃO GERAL (INÍCIO) */}
            {subAbaAberta === "inicio" && (
              <>
                {/* BANNER PARA CRIAR ATALHO / INSTALAR COMO APLICATIVO NO PRIMEIRO ACESSO */}
                {mostrarBannerApp && !isStandalone && (
                  <section className="bg-white border-2 border-[#d4a373] rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-2xl bg-[#172852] text-amber-300 flex items-center justify-center shrink-0 shadow-xs">
                        <Smartphone className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-red-800 block">
                          Acesso Rápido no Celular
                        </span>
                        <h3 className="font-bold text-sm sm:text-base text-[#172852]">
                          Instale o Aplicativo da Comunidade DSCJ na sua Tela
                          Inicial
                        </h3>
                        <p className="text-xs text-slate-600 mt-0.5">
                          Crie um atalho direto no seu celular para rezar as
                          orações diárias, acompanhar a liturgia e acessar os
                          cursos com 1 toque.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                      <button
                        onClick={handleInstalarApp}
                        className="bg-red-800 hover:bg-red-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition flex items-center gap-1.5 cursor-pointer shadow-xs"
                      >
                        <Download className="w-4 h-4" /> Criar Atalho / Instalar
                        App
                      </button>
                      <button
                        onClick={() => setMostrarBannerApp(false)}
                        className="p-2 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
                        title="Fechar aviso"
                        aria-label="Fechar aviso de instalação"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </section>
                )}

                <section className="bg-gradient-to-br from-[#172852] via-[#1e3366] to-[#5c1111] rounded-3xl p-6 sm:p-10 md:p-12 text-white shadow-xl relative overflow-hidden border border-[#d4a373]/40">
                  <div className="relative z-10 max-w-3xl">
                    <div className="inline-flex items-center gap-2 bg-white/10 border border-amber-300/30 px-3.5 py-1 rounded-full text-xs font-semibold text-amber-200 mb-4">
                      <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      "Coragem! Sou eu. Não tenham medo!" (Mateus 14, 27)
                    </div>
                    <h2 className="text-2xl sm:text-4xl font-bold leading-tight mb-4">
                      Consolando o Coração de Jesus e levando Seu amor a todos
                      os povos
                    </h2>
                    <p className="text-blue-100 text-sm sm:text-base leading-relaxed mb-7 max-w-2xl">
                      Somos a Comunidade Católica Discípulos do Sagrado Coração
                      de Jesus, sediada em Macaubal/SP. Um espaço de
                      evangelização, oração, formação doutrinária e acolhimento
                      fraterno.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={() => setSubAbaAberta("vocacional")}
                        className="bg-red-800 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-xl text-sm transition shadow-md flex items-center gap-2 cursor-pointer"
                      >
                        <Flame className="w-4 h-4 text-amber-300" />
                        Venha ser Discípulo do Coração de Jesus
                      </button>
                      <button
                        onClick={() => setSubAbaAberta("benfeitor")}
                        className="bg-amber-500 hover:bg-amber-400 text-[#172852] font-bold px-5 py-3 rounded-xl text-sm transition flex items-center gap-2 cursor-pointer shadow-sm"
                      >
                        <HandHeart className="w-4 h-4" />
                        Ajude esta Obra
                      </button>
                      <button
                        onClick={() => setSubAbaAberta("liturgia")}
                        className="bg-white/15 hover:bg-white/25 text-white border border-white/20 font-semibold px-5 py-3 rounded-xl text-sm transition cursor-pointer"
                      >
                        Liturgia & Santo do Dia
                      </button>
                    </div>
                  </div>
                </section>

                {/* Destaque Canção Oficial */}
                <section className="bg-gradient-to-r from-[#172852] via-[#1f366e] to-[#7f1d1d] rounded-2xl p-6 sm:p-7 text-white shadow-md border border-amber-400/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-300/40 flex items-center justify-center shrink-0">
                      <Music className="w-7 h-7 text-amber-300" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-amber-300 block">
                        Música Oficial • Plataformas Digitais & Cifra Club
                      </span>
                      <h3 className="text-xl font-bold text-white mt-0.5">
                        Discípulo do Sagrado Coração
                      </h3>
                      <p className="text-xs sm:text-sm text-blue-100 mt-0.5">
                        Interpretação: <strong>Felipe Chiuchi</strong> • Ouça
                        nas plataformas digitais ou toque em sua paróquia e
                        grupo de oração.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <a
                      href="https://www.cifraclub.com.br/?q=Disc%C3%ADpulo+do+Sagrado+Cora%C3%A7%C3%A3o+Felipe+Chiuchi"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-amber-400 hover:bg-amber-300 text-[#172852] font-bold px-4 py-2.5 rounded-xl text-xs transition flex items-center gap-1.5 shadow-xs"
                    >
                      Ver Cifra no Cifra Club{" "}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="https://open.spotify.com/search/Disc%C3%ADpulo%20do%20Sagrado%20Cora%C3%A7%C3%A3o%20Felipe%20Chiuchi"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white/15 hover:bg-white/25 text-white border border-white/20 font-semibold px-4 py-2.5 rounded-xl text-xs transition flex items-center gap-1.5"
                    >
                      Ouvir nas Plataformas{" "}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </section>

                {/* Resumo Carisma / Quem Somos / O que Fazemos */}
                <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="w-11 h-11 bg-red-50 text-red-800 rounded-xl flex items-center justify-center mb-4">
                        <Flame className="w-6 h-6" />
                      </div>
                      <h3 className="font-bold text-lg text-[#172852] mb-2">
                        Nosso Carisma
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-4">
                        Ser discípulo segundo ao Coração de Jesus, acolhendo a
                        todos como Ele acolhe e conduzindo cada pessoa à
                        experiência do Seu amor, reparando as ofensas contra o
                        Seu Sagrado Coração.
                      </p>
                    </div>
                    <button
                      onClick={() => setSubAbaAberta("quem-somos")}
                      className="text-xs font-bold text-red-800 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      Ler Carisma completo{" "}
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="w-11 h-11 bg-blue-50 text-[#172852] rounded-xl flex items-center justify-center mb-4">
                        <Users className="w-6 h-6" />
                      </div>
                      <h3 className="font-bold text-lg text-[#172852] mb-2">
                        Nossa Missão & Identidade
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-4">
                        Conduzir as pessoas ao encontro com o Sagrado Coração de
                        Jesus, tendo Ele como centro e a Virgem Maria como Mãe e
                        modelo perfeito de discípula.
                      </p>
                    </div>
                    <button
                      onClick={() => setSubAbaAberta("quem-somos")}
                      className="text-xs font-bold text-[#172852] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      Conhecer Missão e Vida do Discípulo{" "}
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="w-11 h-11 bg-amber-50 text-amber-700 rounded-xl flex items-center justify-center mb-4">
                        <Compass className="w-6 h-6" />
                      </div>
                      <h3 className="font-bold text-lg text-[#172852] mb-2">
                        Formas de Evangelização
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-4">
                        Retiros espirituais, formação na Doutrina Católica,
                        Escola de Formação dos Sagrados Corações, adoração,
                        escuta espiritual, obras de misericórdia e{" "}
                        <em>Lectio Divina</em>.
                      </p>
                    </div>
                    <button
                      onClick={() => setSubAbaAberta("quem-somos")}
                      className="text-xs font-bold text-amber-700 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      Ver todas as formas de missão{" "}
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </section>

                {/* A Vida do Discípulo (3 Dimensões) & Nossa Identidade */}
                <section className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
                  <div className="text-center max-w-2xl mx-auto">
                    <span className="text-xs font-bold uppercase tracking-widest text-red-800">
                      Caminho de Santidade
                    </span>
                    <h3 className="text-2xl font-bold text-[#172852] mt-1">
                      A Vida do Discípulo
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      O discípulo do Sagrado Coração de Jesus procura crescer
                      continuamente em três dimensões:
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {IDENTIDADE_COMUNIDADE.vidaDoDiscipulo.map((dim, idx) => (
                      <div
                        key={idx}
                        className="bg-stone-50 border border-stone-200/80 rounded-2xl p-5"
                      >
                        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-red-800 bg-red-50 px-3 py-1 rounded-full mb-3">
                          {idx + 1}ª Dimensão
                        </span>
                        <h4 className="font-bold text-lg text-[#172852] mb-2">
                          {dim.titulo}
                        </h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {dim.descricao}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-stone-100">
                    <div className="bg-[#172852] text-white rounded-2xl p-5 flex items-center gap-4">
                      <div className="w-11 h-11 rounded-xl bg-red-800 flex items-center justify-center shrink-0">
                        <Heart className="w-6 h-6 text-amber-300 fill-amber-300" />
                      </div>
                      <p className="text-xs sm:text-sm font-bold uppercase tracking-wide text-amber-100">
                        {IDENTIDADE_COMUNIDADE.nossaIdentidade.jesus}
                      </p>
                    </div>
                    <div className="bg-red-900 text-white rounded-2xl p-5 flex items-center gap-4">
                      <div className="w-11 h-11 rounded-xl bg-[#172852] flex items-center justify-center shrink-0">
                        <Star className="w-6 h-6 text-amber-300 fill-amber-300" />
                      </div>
                      <p className="text-xs sm:text-sm font-bold uppercase tracking-wide text-amber-100">
                        {IDENTIDADE_COMUNIDADE.nossaIdentidade.maria}
                      </p>
                    </div>
                  </div>
                </section>

                {/* Atalhos para Fundadora/Baluartes e Seja um Benfeitor */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs flex flex-col justify-between">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-amber-700 flex items-center gap-1.5 mb-2">
                        <Crown className="w-4 h-4" /> Raízes Espirituais
                      </span>
                      <h3 className="font-bold text-xl text-[#172852] mb-2">
                        Fundadora & Santos Baluartes
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-4">
                        Conheça a história da nossa fundação e os intercessores
                        celestes que sustentam nossa missão:{" "}
                        <strong>
                          São José, Beata Madre Clélia Merloni, São Miguel
                          Arcanjo e Santo Afonso Maria de Ligório
                        </strong>
                        .
                      </p>
                    </div>
                    <button
                      onClick={() => setSubAbaAberta("fundadora-baluartes")}
                      className="self-start bg-[#172852] hover:bg-[#1e3366] text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition cursor-pointer"
                    >
                      Conhecer Fundadora e Baluartes
                    </button>
                  </div>

                  <div className="bg-gradient-to-br from-red-900 to-[#172852] text-white p-6 rounded-2xl shadow-xs flex flex-col justify-between border border-amber-400/30">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5 mb-2">
                        <HandHeart className="w-4 h-4" /> Providência Divina
                      </span>
                      <h3 className="font-bold text-xl mb-2">
                        Ajude esta Obra • Seja um Benfeitor
                      </h3>
                      <p className="text-sm text-blue-100 leading-relaxed mb-4">
                        Sua doação mantém nossas ações de evangelização, retiros
                        e obras sociais no Sítio Coqueiro em Macaubal/SP.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        onClick={copiarChavePix}
                        className="bg-amber-400 hover:bg-amber-300 text-[#172852] text-xs font-bold px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" /> Copiar PIX (CNPJ)
                      </button>
                      <button
                        onClick={() => setSubAbaAberta("benfeitor")}
                        className="text-xs font-semibold text-amber-200 underline hover:text-white cursor-pointer"
                      >
                        Ver dados completos
                      </button>
                    </div>
                  </div>
                </section>

                {/* Destaque Liturgia do Dia + Santo */}
                <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-xs">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-red-800 bg-red-50 px-3 py-1 rounded-full">
                        Liturgia do Dia • {liturgiaState.evangelho.referencia}
                      </span>
                      <span className="text-xs text-slate-500">
                        Cor: {liturgiaState.corLiturgica}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-[#172852] mb-3">
                      {liturgiaState.evangelho.titulo}
                    </h3>
                    <p className="text-slate-700 italic text-sm sm:text-base leading-relaxed border-l-4 border-red-800 pl-4 mb-4">
                      "{liturgiaState.evangelho.texto}"
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 bg-stone-50 p-4 rounded-xl">
                      <strong>Meditação:</strong>{" "}
                      {liturgiaState.evangelho.meditacao}
                    </p>
                  </div>

                  <div className="bg-[#172852] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-sm">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5 mb-2">
                        <Star className="w-4 h-4 fill-amber-300" /> Santo do Dia
                      </span>
                      <h3 className="text-xl font-bold mb-1">
                        {liturgiaState.santoDoDia.nome}
                      </h3>
                      <p className="text-xs text-amber-200/90 mb-4">
                        {liturgiaState.santoDoDia.titulo}
                      </p>
                      <p className="text-sm text-blue-100 leading-relaxed">
                        {liturgiaState.santoDoDia.resumo}
                      </p>
                    </div>
                    <button
                      onClick={() => setSubAbaAberta("liturgia")}
                      className="mt-6 w-full bg-white/15 hover:bg-white/25 text-white text-xs font-semibold py-2.5 rounded-xl transition cursor-pointer"
                    >
                      Ler Liturgia Completa
                    </button>
                  </div>
                </section>
              </>
            )}

            {/* SUB-ABA: CARISMA, QUEM SOMOS E O QUE FAZEMOS */}
            {subAbaAberta === "quem-somos" && (
              <div className="space-y-8">
                {/* Bloco 1: Carisma & Missão */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Coluna Carisma */}
                  <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
                    <div className="border-b border-stone-100 pb-4">
                      <span className="text-xs font-bold uppercase tracking-widest text-red-800 flex items-center gap-1.5">
                        <Flame className="w-4 h-4" /> Identidade Espiritual
                      </span>
                      <h2 className="text-2xl font-bold text-[#172852] mt-1">
                        Nosso Carisma
                      </h2>
                    </div>

                    <div className="bg-red-50/80 border-l-4 border-red-800 p-4 rounded-r-xl">
                      <p className="text-sm font-bold text-[#172852] leading-relaxed">
                        {IDENTIDADE_COMUNIDADE.carismaTitulo}
                      </p>
                    </div>

                    <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                      {IDENTIDADE_COMUNIDADE.carismaParagrafos.map(
                        (paragrafo, idx) => (
                          <p key={idx}>{paragrafo}</p>
                        )
                      )}
                    </div>
                  </div>

                  {/* Coluna Missão */}
                  <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4 flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="border-b border-stone-100 pb-4">
                        <span className="text-xs font-bold uppercase tracking-widest text-[#172852] flex items-center gap-1.5">
                          <Compass className="w-4 h-4 text-red-800" /> Chamado
                          Apostólico
                        </span>
                        <h2 className="text-2xl font-bold text-[#172852] mt-1">
                          Nossa Missão
                        </h2>
                      </div>

                      <div className="bg-blue-50/80 border-l-4 border-[#172852] p-4 rounded-r-xl">
                        <p className="text-sm font-bold text-[#172852] leading-relaxed">
                          {IDENTIDADE_COMUNIDADE.missaoTitulo}
                        </p>
                      </div>

                      <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                        {IDENTIDADE_COMUNIDADE.missaoParagrafos.map(
                          (p, idx) => (
                            <p key={idx}>{p}</p>
                          )
                        )}
                      </div>

                      <div className="bg-amber-50/60 border border-amber-200/80 rounded-2xl p-4 space-y-2">
                        <p className="text-xs font-extrabold uppercase tracking-wider text-red-800">
                          Por isso, buscamos viver:
                        </p>
                        <ul className="space-y-1.5">
                          {IDENTIDADE_COMUNIDADE.missaoVirtudes.map(
                            (virtude, vIdx) => (
                              <li
                                key={vIdx}
                                className="text-sm text-slate-700 flex items-center gap-2"
                              >
                                <Heart className="w-3.5 h-3.5 text-red-700 fill-red-700 shrink-0" />
                                <span>{virtude}</span>
                              </li>
                            )
                          )}
                        </ul>
                      </div>

                      <div className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
                        {IDENTIDADE_COMUNIDADE.missaoConclusao.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-[#172852] to-red-900 text-white p-4 rounded-2xl text-center">
                      <p className="text-sm font-bold italic">
                        “Coragem! Sou eu. Não tenham medo!”{" "}
                        <span className="text-xs font-normal text-amber-300">
                          (Mateus 14, 27)
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bloco 2: Formas de Evangelização (O que Fazemos) */}
                <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
                  <div className="border-b border-stone-100 pb-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
                      O que Fazemos
                    </span>
                    <h3 className="text-2xl font-bold text-[#172852] mt-1">
                      Formas de Evangelização
                    </h3>
                    <p className="text-sm text-slate-600">
                      Vivemos nossa missão por meio de:
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {IDENTIDADE_COMUNIDADE.formasEvangelizacao.map(
                      (forma, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 bg-stone-50 border border-stone-200/80 p-4 rounded-2xl"
                        >
                          <CheckCircle className="w-5 h-5 text-red-800 shrink-0 mt-0.5" />
                          <span className="text-sm text-slate-700 font-medium leading-relaxed">
                            {forma}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* Bloco 3: A Vida do Discípulo & Nossa Identidade */}
                <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-red-800">
                      Crescimento Contínuo
                    </span>
                    <h3 className="text-2xl font-bold text-[#172852] mt-1">
                      A Vida do Discípulo
                    </h3>
                    <p className="text-sm text-slate-600">
                      O discípulo do Sagrado Coração de Jesus procura crescer
                      continuamente em três dimensões:
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {IDENTIDADE_COMUNIDADE.vidaDoDiscipulo.map((dim, idx) => (
                      <div
                        key={idx}
                        className="bg-stone-50 border border-stone-200 rounded-2xl p-6 space-y-2"
                      >
                        <h4 className="font-bold text-lg text-[#172852] flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-red-800 text-white text-xs font-bold flex items-center justify-center">
                            {idx + 1}
                          </span>
                          {dim.titulo}
                        </h4>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {dim.descricao}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-gradient-to-r from-[#172852] via-[#1f366e] to-red-950 text-white rounded-2xl p-6 grid grid-cols-1 md:grid-cols-2 gap-6 border border-amber-400/30">
                    <div className="flex items-center gap-4">
                      <Heart className="w-9 h-9 text-red-500 fill-red-500 shrink-0" />
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-widest text-amber-300 block">
                          Nossa Identidade
                        </span>
                        <p className="text-sm font-bold uppercase mt-0.5">
                          {IDENTIDADE_COMUNIDADE.nossaIdentidade.jesus}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Star className="w-9 h-9 text-amber-300 fill-amber-300 shrink-0" />
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-widest text-amber-300 block">
                          Nossa Mãe e Modelo
                        </span>
                        <p className="text-sm font-bold uppercase mt-0.5">
                          {IDENTIDADE_COMUNIDADE.nossaIdentidade.maria}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SUB-ABA: FUNDADORA & SANTOS BALUARTES */}
            {subAbaAberta === "fundadora-baluartes" && (
              <div className="space-y-8">
                <div className="bg-gradient-to-r from-[#172852] to-[#233a75] text-white rounded-3xl p-6 sm:p-10 shadow-md border border-amber-400/30">
                  <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                    <div className="w-20 h-20 rounded-2xl bg-amber-500/20 border border-amber-300/40 flex items-center justify-center shrink-0">
                      <Heart className="w-10 h-10 text-amber-300 fill-amber-300/30" />
                    </div>
                    <div className="space-y-2">
                      <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
                        Origem do Carisma DSCJ
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-bold">
                        Fundadora: Thabata Takato do Nascimento
                      </h2>
                      <p className="text-sm sm:text-base text-blue-100 leading-relaxed max-w-3xl">
                        A{" "}
                        <strong>
                          Comunidade Discípulos do Sagrado Coração de Jesus
                        </strong>{" "}
                        nasceu de um profundo chamado de Deus suscitado no
                        coração de sua fundadora,{" "}
                        <strong>Thabata Takato do Nascimento</strong>,
                        impulsionada pelo desejo ardente de consolar o Coração
                        de Jesus, formar discípulos apaixonados pela Eucaristia
                        e levar o anúncio da misericórdia às famílias e aos mais
                        necessitados a partir de Macaubal/SP.
                      </p>
                      <p className="text-xs text-amber-200/90 italic pt-1">
                        "Coragem! Sou eu. Não tenham medo!" (Mateus 14, 27) —
                        Lema da Comunidade DSCJ
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-red-800">
                      Intercessores Celestes
                    </span>
                    <h3 className="text-2xl font-bold text-[#172852]">
                      Nossos Santos Baluartes
                    </h3>
                    <p className="text-sm text-slate-600">
                      Modelos de santidade e pilares espirituais que guiam a
                      caminhada e a missão da Comunidade DSCJ.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {SANTOS_BALUARTES.map((santo) => (
                      <div
                        key={santo.id}
                        className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-3 py-1 rounded-full">
                              <Shield className="w-3.5 h-3.5 text-red-800" />{" "}
                              Baluarte DSCJ
                            </span>
                            <span className="text-xs font-semibold text-slate-500">
                              Festa: {santo.festa}
                            </span>
                          </div>
                          <h4 className="text-xl font-bold text-[#172852] mb-1">
                            {santo.nome}
                          </h4>
                          <p className="text-xs font-semibold text-red-800 mb-3">
                            {santo.titulo}
                          </p>
                          <p className="text-sm text-slate-600 leading-relaxed">
                            {santo.resumo}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* SUB-ABA: GALERIA DE FOTOS E VÍDEOS */}
            {subAbaAberta === "galeria" && (
              <div className="space-y-6">
                <div className="bg-white border border-amber-300/70 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-red-50 text-red-800 flex items-center justify-center shrink-0">
                      <Music className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-red-800">
                        Canção Oficial da Comunidade
                      </span>
                      <h3 className="font-bold text-lg text-[#172852]">
                        Discípulo do Sagrado Coração — Felipe Chiuchi
                      </h3>
                      <p className="text-xs text-slate-600">
                        Disponível no Cifra Club, Spotify, YouTube Music, Deezer
                        e Apple Music.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href="https://www.cifraclub.com.br/?q=Disc%C3%ADpulo+do+Sagrado+Cora%C3%A7%C3%A3o+Felipe+Chiuchi"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#172852] hover:bg-[#1e3366] text-white text-xs font-semibold px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition"
                    >
                      Cifra Club <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="https://www.youtube.com/results?search_query=Disc%C3%ADpulo+do+Sagrado+Cora%C3%A7%C3%A3o+Felipe+Chiuchi"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-red-800 hover:bg-red-700 text-white text-xs font-semibold px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition"
                    >
                      Ouvir Agora <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-red-800">
                      Registros da Missão
                    </span>
                    <h2 className="text-2xl font-bold text-[#172852]">
                      Galeria de Fotos e Vídeos
                    </h2>
                    <p className="text-sm text-slate-600">
                      Acompanhe nossos momentos de oração, retiros, pregações e
                      obras sociais.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {[
                      { id: "todos", label: "Todos" },
                      { id: "foto", label: "Fotos" },
                      { id: "video", label: "Vídeos" },
                    ].map((f) => (
                      <button
                        key={f.id}
                        onClick={() => setFiltroGaleria(f.id)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                          filtroGaleria === f.id
                            ? "bg-[#172852] text-white"
                            : "bg-white border border-stone-200 text-slate-600 hover:bg-stone-100"
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {GALERIA_MIDIA.filter(
                    (m) => filtroGaleria === "todos" || m.tipo === filtroGaleria
                  ).map((item) => (
                    <div
                      key={item.id}
                      onClick={() => setMidiaSelecionada(item)}
                      className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition cursor-pointer group flex flex-col justify-between"
                    >
                      <div>
                        <div
                          className={`h-44 bg-gradient-to-br ${item.corFundo} p-5 text-white flex flex-col justify-between relative`}
                        >
                          <span className="self-start inline-flex items-center gap-1.5 text-[11px] font-bold uppercase bg-black/30 px-2.5 py-1 rounded-full">
                            {item.tipo === "video" ? (
                              <Video className="w-3.5 h-3.5 text-amber-300" />
                            ) : (
                              <ImageIcon className="w-3.5 h-3.5 text-amber-300" />
                            )}
                            {item.tipo === "video" ? "Vídeo" : "Álbum de Fotos"}
                          </span>
                          <div className="flex items-center justify-center my-auto">
                            {item.tipo === "video" ? (
                              <div className="w-12 h-12 rounded-full bg-red-800/90 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                                <PlayCircle className="w-7 h-7 text-white" />
                              </div>
                            ) : (
                              <ImageIcon className="w-10 h-10 text-white/40 group-hover:scale-110 transition-transform" />
                            )}
                          </div>
                          <span className="text-[11px] text-amber-200/90">
                            {item.data}
                          </span>
                        </div>
                        <div className="p-5">
                          <h3 className="font-bold text-base text-[#172852] mb-1.5 group-hover:text-red-800 transition-colors">
                            {item.titulo}
                          </h3>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {item.descricao}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SUB-ABA: AJUDE ESTA OBRA / SEJA UM BENFEITOR */}
            {subAbaAberta === "benfeitor" && (
              <div className="max-w-4xl mx-auto space-y-6">
                <div className="bg-gradient-to-br from-[#172852] via-[#1c3266] to-red-950 text-white rounded-3xl p-6 sm:p-10 shadow-lg border border-amber-400/30">
                  <span className="inline-flex items-center gap-1.5 bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                    <HandHeart className="w-4 h-4" /> Ajude esta Obra
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold mb-3">
                    Seja um Benfeitor da Comunidade DSCJ
                  </h2>
                  <p className="text-sm sm:text-base text-blue-100 leading-relaxed max-w-2xl">
                    "Cada um dê conforme determinou em seu coração, não com
                    pesar ou por obrigação, pois Deus ama quem dá com alegria."
                    (2Cor 9, 7). Sua contribuição sustenta nossa casa de missão,
                    os retiros de evangelização e o atendimento às famílias.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white border-2 border-amber-400/60 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-red-800 bg-red-50 px-3 py-1 rounded-full">
                        Doação Rápida via PIX
                      </span>
                      <h3 className="text-xl font-bold text-[#172852] mt-3 mb-1">
                        Chave PIX (CNPJ)
                      </h3>
                      <p className="text-xs text-slate-500 mb-5">
                        Transfira qualquer valor diretamente para a conta
                        oficial da comunidade:
                      </p>

                      <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 mb-4">
                        <span className="text-[11px] font-bold uppercase text-slate-400 block mb-1">
                          Chave PIX / CNPJ
                        </span>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono font-extrabold text-lg text-[#172852] select-all">
                            {DADOS_OFICIAIS.pix}
                          </span>
                          <button
                            onClick={copiarChavePix}
                            className="bg-red-800 hover:bg-red-700 text-white text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition cursor-pointer shrink-0"
                          >
                            <Copy className="w-3.5 h-3.5" /> Copiar
                          </button>
                        </div>
                      </div>

                      <div className="text-xs text-slate-600 space-y-1 bg-amber-50/60 p-3.5 rounded-xl border border-amber-200/60">
                        <p>
                          <strong>Favorecido:</strong>{" "}
                          {DADOS_OFICIAIS.razaoSocial}
                        </p>
                        <p>
                          <strong>CNPJ:</strong> {DADOS_OFICIAIS.cnpj}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="text-lg font-bold text-[#172852] mb-2">
                        Transparência & Cadastro de Benfeitor
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-4">
                        Todos os benfeitores são colocados diariamente nas
                        intenções das nossas adorações ao Santíssimo Sacramento
                        e nas Santas Missas celebradas pela comunidade.
                      </p>
                      <div className="text-xs text-slate-600 space-y-2 border-t border-stone-100 pt-4">
                        <p>
                          <strong>Razão Social:</strong>{" "}
                          {DADOS_OFICIAIS.razaoSocial}
                        </p>
                        <p>
                          <strong>CNPJ:</strong> {DADOS_OFICIAIS.cnpj}
                        </p>
                        <p>
                          <strong>Endereço:</strong> {DADOS_OFICIAIS.endereco}
                        </p>
                        <p>
                          <strong>WhatsApp / Secretaria:</strong>{" "}
                          {DADOS_OFICIAIS.contato}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() =>
                        exibirNotificacao(
                          `Abrindo WhatsApp da Secretaria DSCJ: ${DADOS_OFICIAIS.contato}`
                        )
                      }
                      className="w-full bg-[#172852] hover:bg-[#1e3366] text-white font-semibold py-3 rounded-xl text-xs transition cursor-pointer"
                    >
                      Enviar Comprovante / Intenção de Oração
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* SUB-ABA: LITURGIA DO DIA / SANTO DO DIA */}
            {subAbaAberta === "liturgia" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 shadow-xs space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-4">
                    <div>
                      <span className="text-xs font-bold uppercase text-red-800">
                        Palavra de Deus
                      </span>
                      <h2 className="text-2xl font-bold text-[#172852]">
                        Liturgia Diária
                      </h2>
                    </div>
                    <span className="text-xs font-semibold bg-stone-100 text-slate-700 px-3 py-1.5 rounded-full">
                      {liturgiaState.data}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">
                      Evangelho ({liturgiaState.evangelho.referencia})
                    </h3>
                    <p className="text-sm font-medium text-red-800 mb-4">
                      {liturgiaState.evangelho.titulo}
                    </p>
                    <p className="text-slate-700 leading-relaxed text-base bg-amber-50/40 p-5 rounded-xl border border-amber-200/60">
                      "{liturgiaState.evangelho.texto}"
                    </p>
                  </div>

                  <div className="bg-[#172852] text-white p-5 rounded-xl">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300 mb-1.5">
                      Reflexão da Comunidade
                    </h4>
                    <p className="text-sm text-blue-100 leading-relaxed">
                      {liturgiaState.evangelho.meditacao}
                    </p>
                  </div>
                </div>

                <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 bg-amber-50 text-amber-700 rounded-2xl flex items-center justify-center mb-4">
                      <Star className="w-6 h-6 fill-amber-500 text-amber-600" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                      Testemunho de Fé
                    </span>
                    <h3 className="text-xl font-bold text-[#172852] mt-1 mb-1">
                      {liturgiaState.santoDoDia.nome}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium mb-4">
                      {liturgiaState.santoDoDia.titulo}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {liturgiaState.santoDoDia.resumo}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-stone-100">
                    <p className="text-xs italic text-slate-500">
                      "Eis o Coração que tanto amou os homens que nada poupou
                      até se esgotar e consumir para lhes testemunhar o Seu
                      amor."
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* SUB-ABA: EVENTOS */}
            {subAbaAberta === "eventos" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-[#172852]">
                    Agenda de Eventos Abertos
                  </h2>
                  <p className="text-sm text-slate-600">
                    Participe dos nossos encontros de oração, retiros e
                    celebrações.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {eventosState.map((ev) => (
                    <div
                      key={ev.id}
                      className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-3 mb-4">
                          <div className="bg-red-800 text-white rounded-xl px-3.5 py-2 text-center">
                            <span className="text-lg font-extrabold block leading-none">
                              {ev.dia}
                            </span>
                            <span className="text-[10px] font-bold uppercase tracking-wider">
                              {ev.mes}
                            </span>
                          </div>
                          <div className="text-xs text-slate-500 space-y-0.5">
                            <p className="flex items-center gap-1 font-medium text-slate-700">
                              <Clock className="w-3.5 h-3.5 text-red-800" />{" "}
                              {ev.horario}
                            </p>
                            <p className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-[#172852]" />{" "}
                              {ev.local}
                            </p>
                          </div>
                        </div>
                        <h3 className="font-bold text-lg text-[#172852] mb-2">
                          {ev.titulo}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed mb-4">
                          {ev.descricao}
                        </p>
                      </div>
                      <button
                        onClick={() =>
                          exibirNotificacao(
                            `Presença sinalizada para: ${ev.titulo}`
                          )
                        }
                        className="w-full bg-stone-100 hover:bg-[#172852] hover:text-white text-[#172852] font-semibold py-2.5 rounded-xl text-xs transition cursor-pointer"
                      >
                        Quero Participar
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SUB-ABA: ARTIGOS ABERTOS */}
            {subAbaAberta === "artigos" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-[#172852]">
                    Artigos & Espiritualidade
                  </h2>
                  <p className="text-sm text-slate-600">
                    Leituras formativas abertas a todos os fiéis.
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {artigosState.map((artigo) => (
                    <article
                      key={artigo.id}
                      className="bg-white rounded-2xl border border-stone-200 p-6 shadow-xs flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs mb-3">
                          <span className="font-bold text-red-800 bg-red-50 px-2.5 py-1 rounded-md">
                            {artigo.categoria}
                          </span>
                          <span className="text-slate-400">
                            {artigo.tempoLeitura}
                          </span>
                        </div>
                        <h3 className="font-bold text-lg text-[#172852] mb-2">
                          {artigo.titulo}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed mb-4">
                          {artigo.resumo}
                        </p>
                      </div>
                      <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                        <span className="text-xs text-slate-500">
                          {artigo.autor}
                        </span>
                        <button
                          onClick={() => setArtigoSelecionado(artigo)}
                          className="text-sm font-bold text-red-800 hover:text-red-700 flex items-center gap-1 cursor-pointer"
                        >
                          Ler artigo <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* SUB-ABA: VOCACIONAL */}
            {subAbaAberta === "vocacional" && (
              <div className="max-w-3xl mx-auto bg-white border border-stone-200 rounded-3xl overflow-hidden shadow-sm">
                <div className="bg-gradient-to-r from-[#172852] to-red-900 p-6 sm:p-8 text-white">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
                    Caminho Vocacional
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold mt-1">
                    Venha ser Discípulo do Coração de Jesus
                  </h2>
                  <p className="text-sm text-blue-100 mt-2">
                    Você sente no coração o desejo de servir a Deus mais de
                    perto, viver em comunidade e amar o Sagrado Coração de
                    Jesus? Preencha a ficha abaixo para iniciar seu
                    discernimento conosco.
                  </p>
                </div>

                <div className="p-6 sm:p-8">
                  {vocacionalEnviado ? (
                    <div className="text-center py-8 space-y-3">
                      <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                        <CheckCircle className="w-8 h-8" />
                      </div>
                      <h3 className="text-xl font-bold text-[#172852]">
                        Inscrição Vocacional Recebida!
                      </h3>
                      <p className="text-sm text-slate-600 max-w-md mx-auto">
                        Nossa equipe vocacional entrará em contato pelo WhatsApp
                        informado para conversar com você e convidá-lo para o
                        próximo encontro.
                      </p>
                      <button
                        onClick={() => setVocacionalEnviado(false)}
                        className="mt-4 text-xs font-bold text-red-800 underline cursor-pointer"
                      >
                        Enviar outra ficha
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleEnviarVocacional}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                            Nome Completo *
                          </label>
                          <input
                            required
                            type="text"
                            value={formVocacional.nome}
                            onChange={(e) =>
                              setFormVocacional({
                                ...formVocacional,
                                nome: e.target.value,
                              })
                            }
                            placeholder="Seu nome"
                            className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#172852]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                            WhatsApp *
                          </label>
                          <input
                            required
                            type="tel"
                            value={formVocacional.whatsapp}
                            onChange={(e) =>
                              setFormVocacional({
                                ...formVocacional,
                                whatsapp: e.target.value,
                              })
                            }
                            placeholder="(00) 90000-0000"
                            className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#172852]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                            Idade
                          </label>
                          <input
                            type="number"
                            value={formVocacional.idade}
                            onChange={(e) =>
                              setFormVocacional({
                                ...formVocacional,
                                idade: e.target.value,
                              })
                            }
                            placeholder="Ex: 24"
                            className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#172852]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                            Cidade / Paróquia
                          </label>
                          <input
                            type="text"
                            value={formVocacional.cidade}
                            onChange={(e) =>
                              setFormVocacional({
                                ...formVocacional,
                                cidade: e.target.value,
                              })
                            }
                            placeholder="Onde você mora?"
                            className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#172852]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                          Conte um pouco do seu chamado
                        </label>
                        <textarea
                          rows={3}
                          value={formVocacional.mensagem}
                          onChange={(e) =>
                            setFormVocacional({
                              ...formVocacional,
                              mensagem: e.target.value,
                            })
                          }
                          placeholder="Como conheceu a Comunidade DSCJ e o que busca neste tempo?"
                          className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#172852]"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-red-800 hover:bg-red-700 text-white font-bold py-3 rounded-xl text-sm transition flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                      >
                        <Send className="w-4 h-4" /> Enviar Ficha Vocacional
                      </button>
                    </form>
                  )}
                </div>
              </div>
            )}

            {/* SUB-ABA: CONVITE PARA MISSÃO */}
            {subAbaAberta === "convite-missao" && (
              <div className="max-w-4xl mx-auto bg-white border border-stone-200 rounded-3xl overflow-hidden shadow-sm">
                <div className="bg-gradient-to-r from-[#172852] via-[#1d346b] to-red-900 p-6 sm:p-8 text-white">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-300 flex items-center gap-1.5">
                    <Compass className="w-4 h-4" /> Evangelização & Missão
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold mt-1">
                    Convide a Comunidade DSCJ para uma Missão
                  </h2>
                  <p className="text-sm text-blue-100 mt-2 max-w-2xl">
                    Deseja levar o carisma dos Discípulos do Sagrado Coração de
                    Jesus para a sua paróquia, diocese ou grupo de oração?
                    Preencha os dados abaixo para avaliarmos nossa agenda
                    missionária.
                  </p>
                </div>

                <div className="p-6 sm:p-8">
                  {missaoEnviada ? (
                    <div className="text-center py-8 space-y-3">
                      <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                        <CheckCircle className="w-8 h-8" />
                      </div>
                      <h3 className="text-xl font-bold text-[#172852]">
                        Convite de Missão Registrado!
                      </h3>
                      <p className="text-sm text-slate-600 max-w-lg mx-auto">
                        Recebemos os dados do seu evento. O Conselho Missionário
                        da Comunidade DSCJ verificará a disponibilidade de
                        agenda e entrará em contato pelo WhatsApp informado.
                      </p>
                      <button
                        onClick={() => {
                          setMissaoEnviada(false);
                          setFormMissao({
                            solicitante: "",
                            whatsapp: "",
                            email: "",
                            paroquia: "",
                            cidade: "",
                            paroco: "",
                            nomeEvento: "",
                            tipoMissao: "Pregação",
                            possiveisDatas: "",
                            membroSugerido: "",
                            descricao: "",
                          });
                        }}
                        className="mt-4 text-xs font-bold text-red-800 underline cursor-pointer"
                      >
                        Enviar outro convite de missão
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleEnviarConviteMissao}
                      className="space-y-6"
                    >
                      <div className="space-y-3">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-[#172852] border-b border-stone-100 pb-2">
                          1. Dados de quem está contatando
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                              Nome Completo *
                            </label>
                            <input
                              required
                              type="text"
                              value={formMissao.solicitante}
                              onChange={(e) =>
                                setFormMissao({
                                  ...formMissao,
                                  solicitante: e.target.value,
                                })
                              }
                              placeholder="Seu nome e função/pastoral"
                              className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#172852]"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                              WhatsApp / Telefone *
                            </label>
                            <input
                              required
                              type="tel"
                              value={formMissao.whatsapp}
                              onChange={(e) =>
                                setFormMissao({
                                  ...formMissao,
                                  whatsapp: e.target.value,
                                })
                              }
                              placeholder="(00) 90000-0000"
                              className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#172852]"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                              E-mail
                            </label>
                            <input
                              type="email"
                              value={formMissao.email}
                              onChange={(e) =>
                                setFormMissao({
                                  ...formMissao,
                                  email: e.target.value,
                                })
                              }
                              placeholder="seuemail@exemplo.com"
                              className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#172852]"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-[#172852] border-b border-stone-100 pb-2">
                          2. Dados da Paróquia / Instituição
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                              Paróquia / Comunidade *
                            </label>
                            <input
                              required
                              type="text"
                              value={formMissao.paroquia}
                              onChange={(e) =>
                                setFormMissao({
                                  ...formMissao,
                                  paroquia: e.target.value,
                                })
                              }
                              placeholder="Ex: Paróquia Sagrado Coração"
                              className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#172852]"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                              Cidade / Estado *
                            </label>
                            <input
                              required
                              type="text"
                              value={formMissao.cidade}
                              onChange={(e) =>
                                setFormMissao({
                                  ...formMissao,
                                  cidade: e.target.value,
                                })
                              }
                              placeholder="Ex: Macaubal / SP"
                              className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#172852]"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                              Nome do Pároco / Responsável
                            </label>
                            <input
                              type="text"
                              value={formMissao.paroco}
                              onChange={(e) =>
                                setFormMissao({
                                  ...formMissao,
                                  paroco: e.target.value,
                                })
                              }
                              placeholder="Pe. ou Coordenador"
                              className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#172852]"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-[#172852] border-b border-stone-100 pb-2">
                          3. Dados do Evento & Tipo de Missão
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                              Nome do Evento *
                            </label>
                            <input
                              required
                              type="text"
                              value={formMissao.nomeEvento}
                              onChange={(e) =>
                                setFormMissao({
                                  ...formMissao,
                                  nomeEvento: e.target.value,
                                })
                              }
                              placeholder="Ex: Cerco de Jericó / Retiro"
                              className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#172852]"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                              Tipo de Missão *
                            </label>
                            <select
                              value={formMissao.tipoMissao}
                              onChange={(e) =>
                                setFormMissao({
                                  ...formMissao,
                                  tipoMissao: e.target.value,
                                })
                              }
                              className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:border-[#172852]"
                            >
                              <option value="Pregação">Pregação</option>
                              <option value="Show / Música Católica">
                                Show / Música Católica
                              </option>
                              <option value="Retiro Espiritual">
                                Retiro Espiritual
                              </option>
                              <option value="Noite de Adoração / Cerco de Jericó">
                                Noite de Adoração / Cerco de Jericó
                              </option>
                              <option value="Entronização do Sagrado Coração">
                                Entronização do Sagrado Coração
                              </option>
                              <option value="Formação / Palestra">
                                Formação / Palestra
                              </option>
                              <option value="Outro Formato">
                                Outro Formato
                              </option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                              Possíveis Datas *
                            </label>
                            <input
                              required
                              type="text"
                              value={formMissao.possiveisDatas}
                              onChange={(e) =>
                                setFormMissao({
                                  ...formMissao,
                                  possiveisDatas: e.target.value,
                                })
                              }
                              placeholder="Ex: 15/05 ou 22/05/2027"
                              className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#172852]"
                            />
                          </div>
                        </div>

                        <div className="pt-2">
                          <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                            Sugestão de Membro / Pregador Específico (Opcional)
                          </label>
                          <input
                            type="text"
                            value={formMissao.membroSugerido}
                            onChange={(e) =>
                              setFormMissao({
                                ...formMissao,
                                membroSugerido: e.target.value,
                              })
                            }
                            placeholder="Caso deseje indicar algum membro específico da comunidade..."
                            className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#172852]"
                          />
                          <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200/80 rounded-xl p-3 mt-2 leading-relaxed">
                            <strong>Nota importante:</strong> Você pode sugerir
                            um membro específico para o evento, contudo a{" "}
                            <strong>
                              Comunidade Discípulos do Sagrado Coração de Jesus
                            </strong>{" "}
                            reserva-se o direito de verificar sua agenda interna
                            e confirmar ou alterar o membro enviado de acordo
                            com a disponibilidade e a necessidade pastoral da
                            missão.
                          </p>
                        </div>

                        <div className="pt-2">
                          <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                            Descrição sobre o evento e o que se espera da
                            comunidade *
                          </label>
                          <textarea
                            required
                            rows={4}
                            value={formMissao.descricao}
                            onChange={(e) =>
                              setFormMissao({
                                ...formMissao,
                                descricao: e.target.value,
                              })
                            }
                            placeholder="Descreva o tema do encontro, público estimado, horários previstos e qual papel/atuação vocês esperam da Comunidade DSCJ..."
                            className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#172852]"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-red-800 hover:bg-red-700 text-white font-bold py-3.5 rounded-xl text-sm transition flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                      >
                        <Send className="w-4 h-4" /> Enviar Convite de Missão
                      </button>
                    </form>
                  )}
                </div>
              </div>
            )}

            {/* SUB-ABA: CONTATO */}
            {subAbaAberta === "contato" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-[#172852] text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
                      Fale Conosco
                    </span>
                    <h2 className="text-2xl font-bold mt-1 mb-3">
                      Entre em Contato com a Comunidade
                    </h2>
                    <p className="text-sm text-blue-100 leading-relaxed mb-6">
                      Envie seu pedido de oração, solicite a entronização do
                      Sagrado Coração de Jesus em sua casa ou tire suas dúvidas
                      sobre nossos eventos e cursos.
                    </p>

                    <div className="space-y-4 text-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-amber-300 shrink-0">
                          <Phone className="w-4 h-4" />
                        </div>
                        <span>
                          {DADOS_OFICIAIS.contato} • Secretaria & Missão
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-amber-300 shrink-0">
                          <Mail className="w-4 h-4" />
                        </div>
                        <span>{DADOS_OFICIAIS.email}</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-amber-300 shrink-0 mt-0.5">
                          <MapPin className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="block font-semibold text-white">
                            {DADOS_OFICIAIS.razaoSocial}
                          </span>
                          <span className="text-xs text-blue-200 block">
                            {DADOS_OFICIAIS.endereco}
                          </span>
                          <span className="text-xs text-amber-300/90 block mt-0.5">
                            CNPJ: {DADOS_OFICIAIS.cnpj}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-xs">
                  {contatoEnviado ? (
                    <div className="text-center py-10 space-y-3">
                      <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                      <h3 className="text-lg font-bold text-[#172852]">
                        Mensagem Enviada!
                      </h3>
                      <p className="text-sm text-slate-600">
                        Deus abençoe! Responderemos o mais breve possível.
                      </p>
                      <button
                        onClick={() => setContatoEnviado(false)}
                        className="text-xs font-bold text-red-800 underline cursor-pointer"
                      >
                        Enviar nova mensagem
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleEnviarContato} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                          Seu Nome *
                        </label>
                        <input
                          required
                          type="text"
                          value={formContato.nome}
                          onChange={(e) =>
                            setFormContato({
                              ...formContato,
                              nome: e.target.value,
                            })
                          }
                          className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                          Assunto
                        </label>
                        <select
                          value={formContato.assunto}
                          onChange={(e) =>
                            setFormContato({
                              ...formContato,
                              assunto: e.target.value,
                            })
                          }
                          className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm bg-white"
                        >
                          <option>Pedido de Oração</option>
                          <option>
                            Entronização do Sagrado Coração no Lar
                          </option>
                          <option>Dúvidas sobre Cursos e Eventos</option>
                          <option>Outros Assuntos</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                          Mensagem *
                        </label>
                        <textarea
                          required
                          rows={4}
                          value={formContato.mensagem}
                          onChange={(e) =>
                            setFormContato({
                              ...formContato,
                              mensagem: e.target.value,
                            })
                          }
                          placeholder="Escreva sua mensagem ou intenção de oração..."
                          className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-[#172852] hover:bg-[#1e3366] text-white font-bold py-3 rounded-xl text-sm transition cursor-pointer"
                      >
                        Enviar Mensagem
                      </button>
                    </form>
                  )}
                </div>
              </div>
            )}
          </main>
        </div>
      )}

      {/* ===================================================================== */}
      {/* SEÇÃO 2: ÁREA RESTRITA PARA MEMBROS DA COMUNIDADE                     */}
      {/* ===================================================================== */}
      {secaoPrincipal === "membros" && (
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
          {!isMembroComunidade ? (
            <div className="max-w-xl mx-auto bg-white border border-stone-200 rounded-3xl p-8 sm:p-10 text-center shadow-sm mt-6">
              <div className="w-16 h-16 bg-red-50 text-red-800 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <Lock className="w-8 h-8" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-red-800">
                Acesso Exclusivo
              </span>
              <h2 className="text-2xl font-bold text-[#172852] mt-1 mb-3">
                Área dos Membros DSCJ
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                Este espaço reúne o Plano Diário de Oração da Comunidade,
                formações internas, avisos e a agenda comunitária dos Discípulos
                do Sagrado Coração de Jesus.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={() => setModalAcessoMembro(true)}
                  className="bg-red-800 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-xl text-sm transition cursor-pointer"
                >
                  Inserir Código de Membro
                </button>
                <button
                  onClick={() => {
                    setIsMembroComunidade(true);
                    exibirNotificacao("Modo Membro DSCJ ativado!");
                  }}
                  className="bg-stone-100 hover:bg-stone-200 text-slate-700 font-semibold px-6 py-3 rounded-xl text-sm transition cursor-pointer"
                >
                  Simular Acesso Gratuito
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-[#172852] to-[#233a75] text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-md">
                <div>
                  <span className="inline-flex items-center gap-1.5 bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full text-xs font-semibold mb-2">
                    <ShieldCheck className="w-3.5 h-3.5" /> Membro da Comunidade
                    DSCJ
                  </span>
                  <h2 className="text-2xl font-bold">
                    Paz e Bem, Discípulo do Coração de Jesus!
                  </h2>
                  <p className="text-blue-100 text-sm mt-1">
                    Seu acesso comunitário está ativo. Aqui estão nossas orações
                    diárias, formações internas e compromissos.
                  </p>
                </div>
                <button
                  onClick={() => setSecaoPrincipal("cursos")}
                  className="bg-amber-500 hover:bg-amber-400 text-[#172852] font-bold px-4 py-2.5 rounded-xl text-xs transition shrink-0 cursor-pointer"
                >
                  Ver Cursos Gratuitos p/ Membros →
                </button>
              </div>

              {/* Sub-navegação da Área de Membros */}
              <div className="flex flex-wrap gap-2 border-b border-stone-200 pb-4">
                {[
                  { id: "oracoes", label: "Orações do Discípulo", icon: Flame },
                  { id: "formacao", label: "Formação Interna", icon: BookOpen },
                  {
                    id: "organograma",
                    label: "Organograma DSCJ",
                    icon: Network,
                  },
                  { id: "avisos", label: "Avisos", icon: Bell },
                  { id: "artigos-internos", label: "Artigos", icon: FileText },
                  {
                    id: "agenda",
                    label: "Agenda / Compromissos",
                    icon: Calendar,
                  },
                ].map((tab) => {
                  const Icone = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setSubAbaMembro(tab.id)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition cursor-pointer ${
                        subAbaMembro === tab.id
                          ? "bg-red-800 text-white shadow-xs"
                          : "bg-white border border-stone-200 text-slate-700 hover:bg-stone-100"
                      }`}
                    >
                      <Icone className="w-4 h-4" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Conteúdo: Orações do Discípulo (Plano Diário Oficial DSCJ) */}
              {subAbaMembro === "oracoes" && (
                <div className="space-y-8">
                  <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-5 flex items-start gap-3.5">
                    <Flame className="w-6 h-6 text-red-800 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-bold text-base text-[#172852]">
                        Plano Diário de Oração • Comunidade DSCJ
                      </h3>
                      <p className="text-sm text-slate-700 leading-relaxed mt-1">
                        {PLANO_DIARIO_ORACOES.introducao}
                      </p>
                    </div>
                  </div>

                  {/* 1. Orações ao Amanhecer */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 border-b border-stone-200 pb-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                      <h3 className="text-lg font-bold text-[#172852]">
                        1. Orações ao Amanhecer
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {PLANO_DIARIO_ORACOES.amanhecer.map((oracao) => (
                        <div
                          key={oracao.id}
                          className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between"
                        >
                          <div>
                            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-2.5 py-1 rounded-md">
                              {oracao.subtitulo}
                            </span>
                            <h4 className="font-bold text-base text-[#172852] mt-2.5 mb-3">
                              {oracao.titulo}
                            </h4>
                            <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed bg-stone-50 p-4 rounded-xl border border-stone-100">
                              {oracao.texto}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 2. Ao Longo do Dia & Oração da Comunidade */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 border-b border-stone-200 pb-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-800"></span>
                      <h3 className="text-lg font-bold text-[#172852]">
                        2. Ao Longo do Dia & Oração Oficial da Comunidade
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                      {PLANO_DIARIO_ORACOES.aoLongoDoDia.map((oracao) => (
                        <div
                          key={oracao.id}
                          className={`rounded-2xl p-6 shadow-xs flex flex-col justify-between border ${
                            oracao.id === 5
                              ? "bg-gradient-to-b from-[#172852] to-[#1e3366] text-white border-amber-400/50"
                              : "bg-white border-stone-200 text-slate-800"
                          }`}
                        >
                          <div>
                            <span
                              className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${
                                oracao.id === 5
                                  ? "bg-amber-400 text-[#172852]"
                                  : "text-red-800 bg-red-50"
                              }`}
                            >
                              {oracao.subtitulo}
                            </span>
                            <h4
                              className={`font-bold text-base mt-2.5 mb-3 ${
                                oracao.id === 5
                                  ? "text-white"
                                  : "text-[#172852]"
                              }`}
                            >
                              {oracao.titulo}
                            </h4>
                            <p
                              className={`text-sm whitespace-pre-line leading-relaxed p-4 rounded-xl ${
                                oracao.id === 5
                                  ? "bg-white/10 text-blue-50 border border-white/10 italic"
                                  : "bg-stone-50 text-slate-700 border border-stone-100"
                              }`}
                            >
                              {oracao.texto}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 3. Orações ao Anoitecer */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 border-b border-stone-200 pb-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#172852]"></span>
                      <h3 className="text-lg font-bold text-[#172852]">
                        3. Orações ao Anoitecer
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {PLANO_DIARIO_ORACOES.anoitecer.map((oracao) => (
                        <div
                          key={oracao.id}
                          className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between"
                        >
                          <div>
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#172852] bg-blue-50 px-2.5 py-1 rounded-md">
                              {oracao.subtitulo}
                            </span>
                            <h4 className="font-bold text-base text-[#172852] mt-2.5 mb-3">
                              {oracao.titulo}
                            </h4>
                            <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed bg-stone-50 p-4 rounded-xl border border-stone-100">
                              {oracao.texto}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 4. Nossos Compromissos Semanais */}
                  <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs space-y-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-red-800" />
                      <h3 className="text-lg font-bold text-[#172852]">
                        Nossos Compromissos Semanais
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {PLANO_DIARIO_ORACOES.compromissosSemanais.map(
                        (comp, idx) => (
                          <div
                            key={idx}
                            className="bg-stone-50 border border-stone-200/80 rounded-xl p-4"
                          >
                            <span className="text-xs font-extrabold uppercase tracking-wider text-red-800 block mb-1.5">
                              {comp.dia}
                            </span>
                            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                              {comp.descricao}
                            </p>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Conteúdo: Formação Interna */}
              {subAbaMembro === "formacao" && (
                <div className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {FORMACOES_MEMBROS.map((form) => (
                      <div
                        key={form.id}
                        className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between"
                      >
                        <div>
                          <span className="text-xs font-bold uppercase text-[#172852] bg-blue-50 px-2.5 py-1 rounded-md">
                            {form.modulo}
                          </span>
                          <h3 className="font-bold text-lg text-slate-900 mt-3 mb-2">
                            {form.titulo}
                          </h3>
                          <p className="text-sm text-slate-600 mb-4">
                            {form.descricao}
                          </p>
                        </div>
                        <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                          <span className="text-xs text-slate-500">
                            {form.formato}
                          </span>
                          <button
                            onClick={() =>
                              exibirNotificacao(
                                `Abrindo formação: ${form.titulo}`
                              )
                            }
                            className="text-sm font-bold text-red-800 hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            Estudar <PlayCircle className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Guia Formativo: Passos Para Oração Mental segundo Santo Afonso de Ligório */}
                  <div className="bg-white border border-stone-200 rounded-3xl overflow-hidden shadow-sm">
                    <div className="bg-gradient-to-r from-[#172852] to-red-900 p-6 sm:p-8 text-white">
                      <span className="inline-flex items-center gap-1.5 bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
                        <BookOpen className="w-3.5 h-3.5" /> Formação Espiritual
                        • Baluarte DSCJ
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold">
                        {PASSOS_ORACAO_MENTAL_SANTO_AFONSO.titulo}
                      </h3>
                      <p className="text-xs sm:text-sm text-blue-100 mt-1">
                        {PASSOS_ORACAO_MENTAL_SANTO_AFONSO.subtitulo}
                      </p>
                    </div>

                    <div className="p-6 sm:p-8 space-y-8">
                      {PASSOS_ORACAO_MENTAL_SANTO_AFONSO.etapas.map((etapa) => (
                        <div key={etapa.numero} className="space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-2.5">
                            <div className="flex items-center gap-3">
                              <span className="w-8 h-8 rounded-xl bg-red-800 text-white font-extrabold text-sm flex items-center justify-center shadow-2xs">
                                {etapa.numero}
                              </span>
                              <h4 className="font-extrabold text-lg text-[#172852] tracking-wide">
                                {etapa.nome}
                              </h4>
                            </div>
                            <span className="text-xs italic text-slate-500">
                              {etapa.observacao}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {etapa.itens.map((item, idx) => (
                              <div
                                key={idx}
                                className="bg-stone-50/90 border border-stone-200/80 rounded-2xl p-5 space-y-2.5"
                              >
                                <h5 className="font-bold text-sm text-[#172852]">
                                  {item.titulo}
                                </h5>
                                <div className="space-y-2">
                                  {item.detalhes.map((paragrafo, pIdx) => (
                                    <p
                                      key={pIdx}
                                      className="text-xs sm:text-sm text-slate-700 leading-relaxed"
                                    >
                                      {paragrafo}
                                    </p>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Conteúdo: Avisos */}
              {subAbaMembro === "avisos" && (
                <div className="space-y-4 max-w-3xl">
                  {avisosState.map((aviso) => (
                    <div
                      key={aviso.id}
                      className="bg-white border-l-4 border-red-800 rounded-2xl p-6 shadow-xs border border-stone-200"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold uppercase text-red-800 bg-red-50 px-2.5 py-0.5 rounded-full">
                          {aviso.urgencia}
                        </span>
                        <span className="text-xs text-slate-400">
                          {aviso.data}
                        </span>
                      </div>
                      <h3 className="font-bold text-lg text-[#172852] mb-1">
                        {aviso.titulo}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {aviso.mensagem}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Conteúdo: Artigos Internos */}
              {subAbaMembro === "artigos-internos" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {artigosState.map((art) => (
                    <div
                      key={art.id}
                      className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs"
                    >
                      <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md">
                        Leitura Comunitária • {art.categoria}
                      </span>
                      <h3 className="font-bold text-lg text-[#172852] mt-3 mb-2">
                        {art.titulo}
                      </h3>
                      <p className="text-sm text-slate-600 mb-4">
                        {art.resumo}
                      </p>
                      <button
                        onClick={() => setArtigoSelecionado(art)}
                        className="text-sm font-bold text-red-800 hover:underline cursor-pointer"
                      >
                        Ler texto completo →
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Conteúdo: Agenda / Compromissos */}
              {subAbaMembro === "agenda" && (
                <div className="bg-white border border-stone-200 rounded-2xl divide-y divide-stone-100 shadow-xs max-w-3xl">
                  {AGENDA_MEMBROS.map((ag) => (
                    <div
                      key={ag.id}
                      className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <span className="text-xs font-bold text-red-800 block">
                          {ag.data}
                        </span>
                        <h4 className="font-bold text-[#172852] text-base">
                          {ag.evento}
                        </h4>
                        <span className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3.5 h-3.5" /> {ag.local}
                        </span>
                      </div>
                      <span className="text-xs font-semibold bg-blue-50 text-[#172852] px-3 py-1.5 rounded-lg self-start sm:self-center">
                        Presença Comunitária
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Conteúdo: Organograma Oficial DSCJ */}
              {subAbaMembro === "organograma" && (
                <div className="bg-[#fdfbf7] border-2 border-[#d4a373] rounded-3xl p-5 sm:p-8 shadow-sm space-y-6">
                  {/* Cabeçalho do Organograma */}
                  <div className="text-center border-b border-[#d4a373]/40 pb-6 space-y-2">
                    <div className="flex items-center justify-center gap-3 mb-2">
                      <BrasaoDSCJ className="w-12 h-12" />
                      <div className="text-left">
                        <span className="text-[11px] font-bold uppercase tracking-widest text-red-800 block">
                          Estrutura de Governo e Serviço
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#2b1810] tracking-tight">
                          ORGANOGRAMA DSCJ
                        </h3>
                      </div>
                    </div>
                    <div className="inline-block bg-[#2b1810] text-amber-200 text-xs font-bold uppercase tracking-widest px-4 py-1 rounded-full">
                      Carisma
                    </div>
                    <p className="text-base sm:text-lg font-serif italic font-semibold text-[#172852]">
                      “{ORGANOGRAMA_DSCJ.carisma}”
                    </p>
                  </div>

                  {/* Hierarquia Central (Fundadora -> Cofundador -> Conselho Geral) */}
                  <div className="flex flex-col items-center space-y-0">
                    {/* Fundadora */}
                    <div className="w-full max-w-md bg-white border-2 border-[#c89d66] rounded-2xl p-4 shadow-xs flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-[#2b1810] text-amber-200 flex items-center justify-center shrink-0">
                        <User className="w-6 h-6" />
                      </div>
                      <div className="text-center flex-1 pr-4">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#2b1810] block">
                          {ORGANOGRAMA_DSCJ.fundadora.cargo}
                        </span>
                        <strong className="text-lg text-[#172852] block">
                          {ORGANOGRAMA_DSCJ.fundadora.nome}
                        </strong>
                        <span className="text-xs italic text-slate-600">
                          {ORGANOGRAMA_DSCJ.fundadora.descricao}
                        </span>
                      </div>
                    </div>

                    <div className="w-0.5 h-5 bg-[#2b1810]"></div>

                    {/* Cofundador */}
                    <div className="w-full max-w-md bg-white border-2 border-[#c89d66] rounded-2xl p-4 shadow-xs flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-[#2b1810] text-amber-200 flex items-center justify-center shrink-0">
                        <User className="w-6 h-6" />
                      </div>
                      <div className="text-center flex-1 pr-4">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#2b1810] block">
                          {ORGANOGRAMA_DSCJ.cofundador.cargo}
                        </span>
                        <strong className="text-lg text-[#172852] block">
                          {ORGANOGRAMA_DSCJ.cofundador.nome}
                        </strong>
                      </div>
                    </div>

                    <div className="w-0.5 h-5 bg-[#2b1810]"></div>

                    {/* Conselho Geral (Diretoria) */}
                    <div className="w-full max-w-2xl bg-white border-2 border-[#c89d66] rounded-2xl p-5 shadow-xs flex flex-col sm:flex-row items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-[#2b1810] text-amber-200 flex items-center justify-center shrink-0">
                        <Users className="w-6 h-6" />
                      </div>
                      <div className="text-center flex-1">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#2b1810] block mb-1.5">
                          {ORGANOGRAMA_DSCJ.conselhoGeral.cargo}
                        </span>
                        <div className="flex flex-wrap items-center justify-center gap-2">
                          {ORGANOGRAMA_DSCJ.conselhoGeral.membros.map(
                            (membro, idx) => (
                              <span
                                key={idx}
                                className="bg-amber-50 border border-[#d4a373]/60 text-[#172852] font-bold text-xs sm:text-sm px-3 py-1 rounded-full"
                              >
                                {membro}
                              </span>
                            )
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Linha conectora para as duas grandes áreas */}
                    <div className="w-0.5 h-5 bg-[#2b1810]"></div>
                    <div className="hidden lg:block w-1/2 h-0.5 bg-[#2b1810]"></div>
                  </div>

                  {/* Duas Grandes Colunas: Área Espiritual e Formativa | Área Administrativa e Apoio */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-1">
                    {/* COLUNA 1: ÁREA ESPIRITUAL E FORMATIVA */}
                    <div className="bg-white/80 border-2 border-[#c89d66] rounded-3xl p-5 space-y-5">
                      <div className="bg-[#2b1810] text-white rounded-2xl px-4 py-3 flex items-center gap-3 shadow-2xs">
                        <div className="w-9 h-9 rounded-full bg-amber-500/20 border border-amber-300/40 flex items-center justify-center shrink-0">
                          <BookOpen className="w-5 h-5 text-amber-300" />
                        </div>
                        <h4 className="font-extrabold text-xs sm:text-sm tracking-wider uppercase">
                          {ORGANOGRAMA_DSCJ.areaEspiritual.titulo}
                        </h4>
                      </div>

                      {/* Bloco Formação Geral -> Equipe Formativa (Etapas) */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                        <div className="space-y-4">
                          {/* Formação Geral */}
                          <div className="bg-white border border-[#c89d66] rounded-2xl p-4 shadow-2xs">
                            <div className="flex items-center gap-2.5 mb-1">
                              <div className="w-8 h-8 rounded-full bg-[#2b1810] text-amber-200 flex items-center justify-center shrink-0">
                                <Users className="w-4 h-4" />
                              </div>
                              <div>
                                <span className="text-xs font-extrabold text-[#2b1810] block">
                                  {
                                    ORGANOGRAMA_DSCJ.areaEspiritual
                                      .formacaoGeral.titulo
                                  }
                                </span>
                                <span className="text-xs font-semibold text-red-800">
                                  {
                                    ORGANOGRAMA_DSCJ.areaEspiritual
                                      .formacaoGeral.responsavel
                                  }
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Demais Ministérios Espirituais */}
                          {ORGANOGRAMA_DSCJ.areaEspiritual.ministerios.map(
                            (min, mIdx) => (
                              <div
                                key={mIdx}
                                className="bg-white border border-[#c89d66] rounded-2xl p-4 shadow-2xs"
                              >
                                <span className="text-xs font-extrabold text-[#2b1810] uppercase block mb-1.5 border-b border-stone-100 pb-1">
                                  {min.nome}
                                </span>
                                <ul className="space-y-0.5 text-xs sm:text-sm text-slate-700 font-medium">
                                  {min.membros.map((pessoa, pIdx) => (
                                    <li
                                      key={pIdx}
                                      className="flex items-center gap-1.5"
                                    >
                                      <span className="w-1.5 h-1.5 rounded-full bg-red-800"></span>
                                      {pessoa}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )
                          )}
                        </div>

                        {/* Coluna Equipe Formativa (Vocacional, Pré-Discipulado, Discipulado) */}
                        <div className="bg-[#fdf8f0] border border-[#c89d66] rounded-2xl p-4 space-y-3">
                          <div className="flex items-center gap-2 border-b border-[#d4a373]/40 pb-2.5">
                            <div className="w-8 h-8 rounded-full bg-[#2b1810] text-amber-200 flex items-center justify-center shrink-0">
                              <GraduationCap className="w-4 h-4" />
                            </div>
                            <span className="text-xs font-extrabold text-[#2b1810] uppercase leading-tight">
                              EQUIPE FORMATIVA
                            </span>
                          </div>

                          <div className="space-y-3 relative pl-4 border-l-2 border-[#c89d66] ml-2">
                            {ORGANOGRAMA_DSCJ.areaEspiritual.formacaoGeral.equipeFormativa.map(
                              (et, eIdx) => (
                                <div
                                  key={eIdx}
                                  className="relative bg-white border border-[#c89d66] rounded-xl p-3 text-center shadow-2xs"
                                >
                                  <span className="w-3 h-3 rounded-full bg-[#fdf8f0] border-2 border-[#c89d66] absolute -left-[23px] top-1/2 -translate-y-1/2"></span>
                                  <span className="text-xs font-extrabold text-[#172852] block">
                                    {et.etapa}
                                  </span>
                                  <span className="text-xs italic text-red-800 font-semibold">
                                    {et.duracao}
                                  </span>
                                </div>
                              )
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* COLUNA 2: ÁREA ADMINISTRATIVA E APOIO */}
                    <div className="bg-white/80 border-2 border-[#c89d66] rounded-3xl p-5 space-y-5">
                      <div className="bg-[#2b1810] text-white rounded-2xl px-4 py-3 flex items-center gap-3 shadow-2xs">
                        <div className="w-9 h-9 rounded-full bg-amber-500/20 border border-amber-300/40 flex items-center justify-center shrink-0">
                          <HandHeart className="w-5 h-5 text-amber-300" />
                        </div>
                        <h4 className="font-extrabold text-xs sm:text-sm tracking-wider uppercase">
                          {ORGANOGRAMA_DSCJ.areaAdministrativa.titulo}
                        </h4>
                      </div>

                      <div className="space-y-4">
                        {/* Secretaria Geral -> Auxiliar de Secretaria */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                          <div className="bg-white border border-[#c89d66] rounded-2xl p-4 shadow-2xs">
                            <div className="flex items-center gap-2.5 mb-2">
                              <div className="w-8 h-8 rounded-full bg-[#2b1810] text-amber-200 flex items-center justify-center shrink-0">
                                <FileText className="w-4 h-4" />
                              </div>
                              <div>
                                <span className="text-xs font-extrabold text-[#2b1810] block">
                                  {
                                    ORGANOGRAMA_DSCJ.areaAdministrativa
                                      .secretaria.titulo
                                  }
                                </span>
                                <span className="text-[11px] text-slate-500">
                                  {
                                    ORGANOGRAMA_DSCJ.areaAdministrativa
                                      .secretaria.subtitulo
                                  }
                                </span>
                              </div>
                            </div>
                            <ul className="text-xs sm:text-sm text-slate-700 font-medium pl-1">
                              {ORGANOGRAMA_DSCJ.areaAdministrativa.secretaria.membros.map(
                                (m, i) => (
                                  <li
                                    key={i}
                                    className="flex items-center gap-1.5"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-red-800"></span>{" "}
                                    {m}
                                  </li>
                                )
                              )}
                            </ul>
                          </div>

                          <div className="bg-[#fdf8f0] border border-[#c89d66] rounded-2xl p-4 shadow-2xs text-center">
                            <span className="text-xs font-extrabold text-[#2b1810] uppercase block">
                              {
                                ORGANOGRAMA_DSCJ.areaAdministrativa.secretaria
                                  .auxiliar.titulo
                              }
                            </span>
                            <span className="text-[11px] text-slate-500 block mb-1.5">
                              {
                                ORGANOGRAMA_DSCJ.areaAdministrativa.secretaria
                                  .auxiliar.subtitulo
                              }
                            </span>
                            {ORGANOGRAMA_DSCJ.areaAdministrativa.secretaria.auxiliar.membros.map(
                              (m, i) => (
                                <span
                                  key={i}
                                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#172852]"
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-red-800"></span>{" "}
                                  {m}
                                </span>
                              )
                            )}
                          </div>
                        </div>

                        {/* Economato / Tesoureiro e Infraestrutura */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {ORGANOGRAMA_DSCJ.areaAdministrativa.setores.map(
                            (setor, sIdx) => (
                              <div
                                key={sIdx}
                                className="bg-white border border-[#c89d66] rounded-2xl p-4 shadow-2xs"
                              >
                                <div className="flex items-center gap-2.5 mb-2">
                                  <div className="w-8 h-8 rounded-full bg-[#2b1810] text-amber-200 flex items-center justify-center shrink-0">
                                    {sIdx === 0 ? (
                                      <Briefcase className="w-4 h-4" />
                                    ) : (
                                      <Home className="w-4 h-4" />
                                    )}
                                  </div>
                                  <span className="text-xs font-extrabold text-[#2b1810] uppercase">
                                    {setor.nome}
                                  </span>
                                </div>
                                <ul className="text-xs sm:text-sm text-slate-700 font-medium pl-1">
                                  {setor.membros.map((m, mIdx) => (
                                    <li
                                      key={mIdx}
                                      className="flex items-center gap-1.5"
                                    >
                                      <span className="w-1.5 h-1.5 rounded-full bg-red-800"></span>{" "}
                                      {m}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      )}

      {/* ===================================================================== */}
      {/* SEÇÃO 3: CURSOS & FORMAÇÕES (VENDIDOS PARA TODOS / CORTESIA MEMBROS)  */}
      {/* ===================================================================== */}
      {secaoPrincipal === "cursos" && (
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8 space-y-6">
          <div className="border-b border-stone-200 pb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-red-800">
              Escola de Evangelização
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#172852] mt-1">
              Cursos & Formações Católicas
            </h2>
            <p className="text-slate-600 text-sm mt-1 max-w-2xl">
              Conteúdos aprofundados abertos a qualquer pessoa interessada em
              crescer na fé. Membros ativos da Comunidade DSCJ possuem
              gratuidade em cursos selecionados.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cursosState.map((curso) => {
              const jaPossui = temAcessoAoCurso(curso);
              const gratisPorSerMembro =
                isMembroComunidade && curso.gratisParaMembros;

              return (
                <div
                  key={curso.id}
                  className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div
                      className={`bg-gradient-to-r ${curso.corCapa} p-6 text-white`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-semibold uppercase tracking-wider bg-white/20 px-2.5 py-1 rounded-md">
                          {curso.categoria}
                        </span>
                        {curso.gratisParaMembros && (
                          <span className="text-xs font-semibold bg-amber-400 text-[#172852] px-2.5 py-1 rounded-full flex items-center gap-1">
                            <Sparkles className="w-3 h-3" /> Gratuito p/ Membros
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-bold leading-snug">
                        {curso.titulo}
                      </h3>
                      <p className="text-xs text-white/80 mt-2">
                        {curso.instrutor} • {curso.aulas} aulas em vídeo +
                        material de apoio
                      </p>
                    </div>

                    <div className="p-6">
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {curso.descricao}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 flex items-center justify-between border-t border-stone-100">
                    <div>
                      {jaPossui ? (
                        <span className="text-sm font-bold text-emerald-700 flex items-center gap-1">
                          <CheckCircle className="w-4 h-4" />
                          {gratisPorSerMembro &&
                          !cursosAdquiridos.includes(curso.id)
                            ? "Liberado (Membro DSCJ)"
                            : "Adquirido"}
                        </span>
                      ) : (
                        <div>
                          <span className="text-xs text-slate-400 block">
                            Investimento
                          </span>
                          <span className="text-xl font-bold text-[#172852]">
                            {curso.preco}
                          </span>
                        </div>
                      )}
                    </div>

                    {jaPossui ? (
                      <button
                        onClick={() => setCursoAssistindo(curso)}
                        className="bg-[#172852] hover:bg-[#1e3366] text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition flex items-center gap-2 cursor-pointer"
                      >
                        <PlayCircle className="w-4 h-4" /> Acessar Aulas
                      </button>
                    ) : (
                      <button
                        onClick={() => setCursoParaComprar(curso)}
                        className="bg-red-800 hover:bg-red-700 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition flex items-center gap-2 cursor-pointer"
                      >
                        <ShoppingBag className="w-4 h-4" /> Adquirir Curso
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      )}

      {/* ===================================================================== */}
      {/* SEÇÃO 4: MEUS ESTUDOS (CURSOS LIBERADOS)                              */}
      {/* ===================================================================== */}
      {secaoPrincipal === "meus-cursos" && (
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-[#172852]">Meus Estudos</h2>
            <p className="text-sm text-slate-600 mt-1">
              Cursos adquiridos ou concedidos gratuitamente pelo seu vínculo com
              a Comunidade DSCJ.
            </p>
          </div>

          {cursosState.filter((c) => temAcessoAoCurso(c)).length === 0 ? (
            <div className="bg-white border border-stone-200 rounded-2xl p-10 text-center">
              <BookOpen className="w-12 h-12 text-stone-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-[#172852] mb-1">
                Nenhum curso liberado ainda
              </h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto mb-6">
                Adquira formações no nosso catálogo aberto ou acesse com seu
                código de membro da comunidade.
              </p>
              <button
                onClick={() => setSecaoPrincipal("cursos")}
                className="bg-red-800 hover:bg-red-700 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition cursor-pointer"
              >
                Explorar Cursos & Formações
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cursosState
                .filter((c) => temAcessoAoCurso(c))
                .map((curso) => (
                  <div
                    key={curso.id}
                    className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-red-800 bg-red-50 px-2.5 py-1 rounded-md">
                          {curso.categoria}
                        </span>
                        <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                          Acesso Ativo
                        </span>
                      </div>
                      <h3 className="font-bold text-lg text-[#172852] mb-1">
                        {curso.titulo}
                      </h3>
                      <p className="text-xs text-slate-500 mb-4">
                        {curso.instrutor} • {curso.aulas} aulas
                      </p>
                    </div>
                    <button
                      onClick={() => setCursoAssistindo(curso)}
                      className="w-full bg-[#172852] hover:bg-[#1e3366] text-white font-semibold py-2.5 rounded-xl text-sm transition flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <PlayCircle className="w-4 h-4" /> Continuar Assistindo
                    </button>
                  </div>
                ))}
            </div>
          )}
        </main>
      )}

      {/* ===================================================================== */}
      {/* SEÇÃO 5: PAINEL ADMINISTRATIVO (GESTÃO DA COMUNIDADE DSCJ)            */}
      {/* ===================================================================== */}
      {secaoPrincipal === "admin" && (
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8 space-y-6">
          <div className="bg-gradient-to-r from-[#0d1733] to-[#172852] text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-amber-400/40 shadow-md">
            <div>
              <span className="inline-flex items-center gap-1.5 bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full text-xs font-semibold mb-2">
                <Settings className="w-3.5 h-3.5" /> Secretaria & Coordenação
                DSCJ
              </span>
              <h2 className="text-2xl font-bold">
                Painel Administrativo do Portal
              </h2>
              <p className="text-blue-100 text-sm mt-1">
                Publique a Liturgia Diária, escreva artigos, envie avisos aos
                membros, cadastre cursos e acompanhe os vocacionados. Tudo que
                você salvar aqui atualiza o aplicativo na hora!
              </p>
            </div>
            <button
              onClick={() => setSecaoPrincipal("aberta")}
              className="bg-white/15 hover:bg-white/25 text-white px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer shrink-0"
            >
              <Eye className="w-4 h-4" /> Ver Portal Público
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white border border-stone-200 rounded-2xl p-4 shadow-2xs">
              <span className="text-xs text-slate-500 block">
                Artigos Publicados
              </span>
              <span className="text-2xl font-extrabold text-[#172852]">
                {artigosState.length}
              </span>
            </div>
            <div className="bg-white border border-stone-200 rounded-2xl p-4 shadow-2xs">
              <span className="text-xs text-slate-500 block">
                Avisos aos Membros
              </span>
              <span className="text-2xl font-extrabold text-red-800">
                {avisosState.length}
              </span>
            </div>
            <div className="bg-white border border-stone-200 rounded-2xl p-4 shadow-2xs">
              <span className="text-xs text-slate-500 block">
                Cursos & Formações
              </span>
              <span className="text-2xl font-extrabold text-amber-700">
                {cursosState.length}
              </span>
            </div>
            <div className="bg-white border border-stone-200 rounded-2xl p-4 shadow-2xs">
              <span className="text-xs text-slate-500 block">
                Fichas Vocacionais
              </span>
              <span className="text-2xl font-extrabold text-emerald-700">
                {listaVocacionais.length}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 border-b border-stone-200 pb-4">
            {[
              {
                id: "liturgia",
                label: "1. Liturgia & Santo do Dia",
                icon: Edit3,
              },
              {
                id: "conteudo",
                label: "2. Artigos, Avisos & Eventos",
                icon: FileText,
              },
              {
                id: "cursos",
                label: "3. Cursos & Formações",
                icon: ShoppingBag,
              },
              {
                id: "vocacional",
                label: `4. Vocacionados (${listaVocacionais.length})`,
                icon: Users,
              },
              {
                id: "missoes",
                label: `5. Convites Missão (${listaConvitesMissao.length})`,
                icon: Compass,
              },
            ].map((tab) => {
              const Icone = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSubAbaAdmin(tab.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition cursor-pointer ${
                    subAbaAdmin === tab.id
                      ? "bg-[#172852] text-white shadow-xs"
                      : "bg-white border border-stone-200 text-slate-700 hover:bg-stone-100"
                  }`}
                >
                  <Icone className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {subAbaAdmin === "liturgia" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-stone-200 rounded-2xl p-6 space-y-4 shadow-xs">
                <h3 className="font-bold text-lg text-[#172852] border-b border-stone-100 pb-3">
                  Editar Evangelho & Meditação do Dia
                </h3>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Referência Bíblica
                  </label>
                  <input
                    type="text"
                    value={liturgiaState.evangelho.referencia}
                    onChange={(e) =>
                      setLiturgiaState({
                        ...liturgiaState,
                        evangelho: {
                          ...liturgiaState.evangelho,
                          referencia: e.target.value,
                        },
                      })
                    }
                    className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Título / Frase Destaque
                  </label>
                  <input
                    type="text"
                    value={liturgiaState.evangelho.titulo}
                    onChange={(e) =>
                      setLiturgiaState({
                        ...liturgiaState,
                        evangelho: {
                          ...liturgiaState.evangelho,
                          titulo: e.target.value,
                        },
                      })
                    }
                    className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Texto do Evangelho
                  </label>
                  <textarea
                    rows={4}
                    value={liturgiaState.evangelho.texto}
                    onChange={(e) =>
                      setLiturgiaState({
                        ...liturgiaState,
                        evangelho: {
                          ...liturgiaState.evangelho,
                          texto: e.target.value,
                        },
                      })
                    }
                    className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Meditação da Comunidade
                  </label>
                  <textarea
                    rows={2}
                    value={liturgiaState.evangelho.meditacao}
                    onChange={(e) =>
                      setLiturgiaState({
                        ...liturgiaState,
                        evangelho: {
                          ...liturgiaState.evangelho,
                          meditacao: e.target.value,
                        },
                      })
                    }
                    className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="bg-white border border-stone-200 rounded-2xl p-6 space-y-4 shadow-xs flex flex-col justify-between">
                <div className="space-y-4">
                  <h3 className="font-bold text-lg text-[#172852] border-b border-stone-100 pb-3">
                    Editar Santo do Dia
                  </h3>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Nome do Santo(a)
                    </label>
                    <input
                      type="text"
                      value={liturgiaState.santoDoDia.nome}
                      onChange={(e) =>
                        setLiturgiaState({
                          ...liturgiaState,
                          santoDoDia: {
                            ...liturgiaState.santoDoDia,
                            nome: e.target.value,
                          },
                        })
                      }
                      className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Título
                    </label>
                    <input
                      type="text"
                      value={liturgiaState.santoDoDia.titulo}
                      onChange={(e) =>
                        setLiturgiaState({
                          ...liturgiaState,
                          santoDoDia: {
                            ...liturgiaState.santoDoDia,
                            titulo: e.target.value,
                          },
                        })
                      }
                      className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Biografia Resumida
                    </label>
                    <textarea
                      rows={4}
                      value={liturgiaState.santoDoDia.resumo}
                      onChange={(e) =>
                        setLiturgiaState({
                          ...liturgiaState,
                          santoDoDia: {
                            ...liturgiaState.santoDoDia,
                            resumo: e.target.value,
                          },
                        })
                      }
                      className="w-full border border-stone-300 rounded-xl px-3.5 py-2 text-sm"
                    />
                  </div>
                </div>

                <button
                  onClick={() =>
                    exibirNotificacao(
                      "Liturgia e Santo do Dia salvos e publicados no portal!"
                    )
                  }
                  className="w-full bg-red-800 hover:bg-red-700 text-white font-bold py-3 rounded-xl text-sm transition cursor-pointer mt-4"
                >
                  Salvar Alterações da Liturgia
                </button>
              </div>
            </div>
          )}

          {subAbaAdmin === "conteudo" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <form
                onSubmit={handlePublicarArtigo}
                className="bg-white border border-stone-200 rounded-2xl p-6 space-y-3 shadow-xs"
              >
                <h3 className="font-bold text-base text-[#172852] flex items-center gap-2">
                  <PlusCircle className="w-4 h-4 text-red-800" /> Novo Artigo
                  (Área Aberta)
                </h3>
                <input
                  required
                  type="text"
                  placeholder="Título do Artigo"
                  value={novoArtigo.titulo}
                  onChange={(e) =>
                    setNovoArtigo({ ...novoArtigo, titulo: e.target.value })
                  }
                  className="w-full border border-stone-300 rounded-xl px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Categoria (ex: Espiritualidade)"
                  value={novoArtigo.categoria}
                  onChange={(e) =>
                    setNovoArtigo({ ...novoArtigo, categoria: e.target.value })
                  }
                  className="w-full border border-stone-300 rounded-xl px-3 py-2 text-sm"
                />
                <textarea
                  required
                  rows={2}
                  placeholder="Resumo curto para o card..."
                  value={novoArtigo.resumo}
                  onChange={(e) =>
                    setNovoArtigo({ ...novoArtigo, resumo: e.target.value })
                  }
                  className="w-full border border-stone-300 rounded-xl px-3 py-2 text-sm"
                />
                <textarea
                  rows={3}
                  placeholder="Texto completo do artigo..."
                  value={novoArtigo.conteudoCompleto}
                  onChange={(e) =>
                    setNovoArtigo({
                      ...novoArtigo,
                      conteudoCompleto: e.target.value,
                    })
                  }
                  className="w-full border border-stone-300 rounded-xl px-3 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="w-full bg-[#172852] hover:bg-[#1e3366] text-white font-semibold py-2.5 rounded-xl text-xs cursor-pointer"
                >
                  Publicar Artigo
                </button>
              </form>

              <form
                onSubmit={handlePublicarAviso}
                className="bg-white border border-stone-200 rounded-2xl p-6 space-y-3 shadow-xs"
              >
                <h3 className="font-bold text-base text-red-800 flex items-center gap-2">
                  <Bell className="w-4 h-4" /> Novo Aviso (Só Membros)
                </h3>
                <select
                  value={novoAviso.urgencia}
                  onChange={(e) =>
                    setNovoAviso({ ...novoAviso, urgencia: e.target.value })
                  }
                  className="w-full border border-stone-300 rounded-xl px-3 py-2 text-sm bg-white"
                >
                  <option>Importante</option>
                  <option>Comunidade</option>
                  <option>Escala de Oração</option>
                </select>
                <input
                  required
                  type="text"
                  placeholder="Título do Aviso"
                  value={novoAviso.titulo}
                  onChange={(e) =>
                    setNovoAviso({ ...novoAviso, titulo: e.target.value })
                  }
                  className="w-full border border-stone-300 rounded-xl px-3 py-2 text-sm"
                />
                <textarea
                  required
                  rows={4}
                  placeholder="Mensagem para os membros da DSCJ..."
                  value={novoAviso.mensagem}
                  onChange={(e) =>
                    setNovoAviso({ ...novoAviso, mensagem: e.target.value })
                  }
                  className="w-full border border-stone-300 rounded-xl px-3 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="w-full bg-red-800 hover:bg-red-700 text-white font-semibold py-2.5 rounded-xl text-xs cursor-pointer"
                >
                  Enviar Aviso aos Membros
                </button>
              </form>

              <form
                onSubmit={handlePublicarEvento}
                className="bg-white border border-stone-200 rounded-2xl p-6 space-y-3 shadow-xs"
              >
                <h3 className="font-bold text-base text-amber-800 flex items-center gap-2">
                  <Calendar className="w-4 h-4" /> Novo Evento Aberto
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    required
                    type="text"
                    placeholder="Dia (ex: 25)"
                    value={novoEvento.dia}
                    onChange={(e) =>
                      setNovoEvento({ ...novoEvento, dia: e.target.value })
                    }
                    className="w-full border border-stone-300 rounded-xl px-3 py-2 text-sm"
                  />
                  <input
                    required
                    type="text"
                    placeholder="Mês (ex: MAR)"
                    value={novoEvento.mes}
                    onChange={(e) =>
                      setNovoEvento({ ...novoEvento, mes: e.target.value })
                    }
                    className="w-full border border-stone-300 rounded-xl px-3 py-2 text-sm"
                  />
                </div>
                <input
                  required
                  type="text"
                  placeholder="Nome do Evento"
                  value={novoEvento.titulo}
                  onChange={(e) =>
                    setNovoEvento({ ...novoEvento, titulo: e.target.value })
                  }
                  className="w-full border border-stone-300 rounded-xl px-3 py-2 text-sm"
                />
                <input
                  required
                  type="text"
                  placeholder="Horário e Local"
                  value={novoEvento.horario}
                  onChange={(e) =>
                    setNovoEvento({
                      ...novoEvento,
                      horario: e.target.value,
                      local: "Sede DSCJ",
                    })
                  }
                  className="w-full border border-stone-300 rounded-xl px-3 py-2 text-sm"
                />
                <textarea
                  required
                  rows={2}
                  placeholder="Breve descrição..."
                  value={novoEvento.descricao}
                  onChange={(e) =>
                    setNovoEvento({ ...novoEvento, descricao: e.target.value })
                  }
                  className="w-full border border-stone-300 rounded-xl px-3 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="w-full bg-amber-600 hover:bg-amber-500 text-white font-semibold py-2.5 rounded-xl text-xs cursor-pointer"
                >
                  Adicionar Evento
                </button>
              </form>
            </div>
          )}

          {subAbaAdmin === "cursos" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <form
                onSubmit={handleCriarCurso}
                className="bg-white border border-stone-200 rounded-2xl p-6 space-y-3 shadow-xs"
              >
                <h3 className="font-bold text-base text-[#172852] flex items-center gap-2">
                  <PlusCircle className="w-4 h-4 text-red-800" /> Criar Novo
                  Curso / Formação
                </h3>
                <input
                  required
                  type="text"
                  placeholder="Título do Curso"
                  value={novoCurso.titulo}
                  onChange={(e) =>
                    setNovoCurso({ ...novoCurso, titulo: e.target.value })
                  }
                  className="w-full border border-stone-300 rounded-xl px-3 py-2 text-sm"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    required
                    type="text"
                    placeholder="Preço (ex: R$ 97,00)"
                    value={novoCurso.preco}
                    onChange={(e) =>
                      setNovoCurso({ ...novoCurso, preco: e.target.value })
                    }
                    className="w-full border border-stone-300 rounded-xl px-3 py-2 text-sm"
                  />
                  <input
                    required
                    type="number"
                    placeholder="Qtd Aulas"
                    value={novoCurso.aulas}
                    onChange={(e) =>
                      setNovoCurso({ ...novoCurso, aulas: e.target.value })
                    }
                    className="w-full border border-stone-300 rounded-xl px-3 py-2 text-sm"
                  />
                </div>
                <input
                  required
                  type="text"
                  placeholder="Pregador / Professor"
                  value={novoCurso.instrutor}
                  onChange={(e) =>
                    setNovoCurso({ ...novoCurso, instrutor: e.target.value })
                  }
                  className="w-full border border-stone-300 rounded-xl px-3 py-2 text-sm"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="Descrição do curso..."
                  value={novoCurso.descricao}
                  onChange={(e) =>
                    setNovoCurso({ ...novoCurso, descricao: e.target.value })
                  }
                  className="w-full border border-stone-300 rounded-xl px-3 py-2 text-sm"
                />
                <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={novoCurso.gratisParaMembros}
                    onChange={(e) =>
                      setNovoCurso({
                        ...novoCurso,
                        gratisParaMembros: e.target.checked,
                      })
                    }
                    className="rounded text-red-800"
                  />
                  Liberar gratuitamente para Membros da Comunidade
                </label>
                <button
                  type="submit"
                  className="w-full bg-red-800 hover:bg-red-700 text-white font-semibold py-2.5 rounded-xl text-xs cursor-pointer"
                >
                  Publicar Curso no Catálogo
                </button>
              </form>

              <div className="lg:col-span-2 bg-white border border-stone-200 rounded-2xl p-6 shadow-xs space-y-3">
                <h3 className="font-bold text-base text-[#172852]">
                  Cursos Ativos no Catálogo ({cursosState.length})
                </h3>
                <div className="divide-y divide-stone-100">
                  {cursosState.map((c) => (
                    <div
                      key={c.id}
                      className="py-3 flex items-center justify-between gap-4"
                    >
                      <div>
                        <h4 className="font-bold text-sm text-slate-900">
                          {c.titulo}
                        </h4>
                        <p className="text-xs text-slate-500">
                          {c.preco} •{" "}
                          {c.gratisParaMembros
                            ? "Gratuito p/ Membros"
                            : "Pago para todos"}
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setCursosState(
                            cursosState.filter((item) => item.id !== c.id)
                          );
                          exibirNotificacao("Curso removido do catálogo.");
                        }}
                        className="p-2 text-slate-400 hover:text-red-700 rounded-lg cursor-pointer"
                        title="Remover curso"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {subAbaAdmin === "vocacional" && (
            <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs space-y-4">
              <h3 className="font-bold text-lg text-[#172852]">
                Interessados no Caminho Vocacional DSCJ
              </h3>
              <div className="divide-y divide-stone-100">
                {listaVocacionais.map((v) => (
                  <div
                    key={v.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <h4 className="font-bold text-base text-[#172852]">
                        {v.nome} ({v.idade} anos)
                      </h4>
                      <p className="text-xs text-slate-500">
                        {v.cidade} • WhatsApp: <strong>{v.whatsapp}</strong>
                      </p>
                      {v.mensagem && (
                        <p className="text-sm text-slate-600 mt-1 italic">
                          "{v.mensagem}"
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() =>
                        exibirNotificacao(
                          `Abrindo contato de WhatsApp com ${v.nome}...`
                        )
                      }
                      className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-4 py-2 rounded-xl cursor-pointer self-start sm:self-center"
                    >
                      Chamar no WhatsApp
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {subAbaAdmin === "missoes" && (
            <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs space-y-4">
              <h3 className="font-bold text-lg text-[#172852]">
                Solicitações e Convites para Missão
              </h3>
              <div className="divide-y divide-stone-100">
                {listaConvitesMissao.map((m) => (
                  <div
                    key={m.id}
                    className="py-4 flex flex-col md:flex-row md:items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold uppercase bg-red-50 text-red-800 px-2.5 py-0.5 rounded-full">
                          {m.tipoMissao}
                        </span>
                        <span className="text-xs font-semibold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full">
                          Datas: {m.possiveisDatas}
                        </span>
                      </div>
                      <h4 className="font-bold text-base text-[#172852]">
                        {m.nomeEvento} — {m.paroquia} ({m.cidade})
                      </h4>
                      <p className="text-xs text-slate-500">
                        Solicitante: <strong>{m.solicitante}</strong> •
                        WhatsApp: <strong>{m.whatsapp}</strong>
                      </p>
                      {m.membroSugerido && (
                        <p className="text-xs text-amber-900 bg-amber-50/70 inline-block px-2.5 py-1 rounded-md border border-amber-200/60">
                          Membro sugerido: <strong>{m.membroSugerido}</strong>{" "}
                          (sujeito à agenda DSCJ)
                        </p>
                      )}
                      <p className="text-sm text-slate-600 pt-1">
                        {m.descricao}
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        exibirNotificacao(
                          `Iniciando conversa no WhatsApp com ${m.solicitante}...`
                        )
                      }
                      className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl cursor-pointer shrink-0 self-start"
                    >
                      Responder Convite
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      )}

      {/* ===================================================================== */}
      {/* MODAIS                                                                */}
      {/* ===================================================================== */}

      {artigoSelecionado && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-red-800 bg-red-50 px-3 py-1 rounded-full">
                {artigoSelecionado.categoria}
              </span>
              <button
                onClick={() => setArtigoSelecionado(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-stone-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <h2 className="text-2xl font-bold text-[#172852] mb-2">
              {artigoSelecionado.titulo}
            </h2>
            <p className="text-xs text-slate-500 mb-6">
              Por {artigoSelecionado.autor} • {artigoSelecionado.tempoLeitura}
            </p>
            <div className="text-slate-700 leading-relaxed space-y-4 text-base">
              <p>{artigoSelecionado.conteudoCompleto}</p>
              <p>Sagrado Coração de Jesus, nós confiamos e esperamos em Vós!</p>
            </div>
            <div className="mt-8 pt-4 border-t border-stone-200 flex justify-end">
              <button
                onClick={() => setArtigoSelecionado(null)}
                className="bg-[#172852] text-white px-5 py-2 rounded-xl text-sm font-semibold cursor-pointer"
              >
                Concluir Leitura
              </button>
            </div>
          </div>
        </div>
      )}

      {modalAcessoMembro && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#172852]">
                Acesso de Membro DSCJ
              </h3>
              <button
                onClick={() => setModalAcessoMembro(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-slate-600 mb-4">
              Digite o código de identificação fornecido pela coordenação da
              Comunidade Discípulos do Sagrado Coração de Jesus.
            </p>
            <form onSubmit={handleValidarMembro} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Código Comunitário
                </label>
                <input
                  type="text"
                  placeholder="Ex: DSCJ2026"
                  value={codigoConvite}
                  onChange={(e) => setCodigoConvite(e.target.value)}
                  className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#172852]"
                />
                {erroCodigo && (
                  <p className="text-xs text-red-700 mt-1">{erroCodigo}</p>
                )}
              </div>
              <button
                type="submit"
                className="w-full bg-red-800 hover:bg-red-700 text-white font-bold py-2.5 rounded-xl text-sm transition cursor-pointer"
              >
                Liberar Acesso
              </button>
            </form>
          </div>
        </div>
      )}

      {cursoParaComprar && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-red-800">
                Aquisição de Curso
              </span>
              <button
                onClick={() => setCursoParaComprar(null)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <h3 className="text-xl font-bold text-[#172852] mb-1">
              {cursoParaComprar.titulo}
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              {cursoParaComprar.instrutor}
            </p>

            <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 mb-5 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">
                  Curso completo ({cursoParaComprar.aulas} aulas)
                </span>
                <span className="font-bold text-[#172852]">
                  {cursoParaComprar.preco}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Acesso imediato e vitalício às vídeo-aulas e apostilas digitais.
              </p>
            </div>

            <div className="space-y-2.5">
              <button
                onClick={confirmarCompraCurso}
                className="w-full bg-red-800 hover:bg-red-700 text-white font-bold py-3 rounded-xl text-sm transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <CheckCircle className="w-4 h-4" /> Confirmar Inscrição
                (Simulação)
              </button>
              <button
                onClick={() => setCursoParaComprar(null)}
                className="w-full bg-stone-100 hover:bg-stone-200 text-slate-700 font-medium py-2.5 rounded-xl text-sm transition cursor-pointer"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {cursoAssistindo && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl">
            <div className="bg-[#172852] text-white px-6 py-4 flex items-center justify-between">
              <div>
                <span className="text-xs text-amber-300 font-semibold uppercase">
                  {cursoAssistindo.categoria}
                </span>
                <h3 className="font-bold text-base sm:text-lg">
                  {cursoAssistindo.titulo}
                </h3>
              </div>
              <button
                onClick={() => setCursoAssistindo(null)}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-video bg-[#0d1733] flex flex-col items-center justify-center text-white p-6 text-center">
              <div className="w-16 h-16 rounded-full bg-red-800 flex items-center justify-center mb-3 shadow-lg">
                <PlayCircle className="w-8 h-8 text-white" />
              </div>
              <p className="font-semibold text-lg">
                Aula 01: Introdução ao Curso
              </p>
              <p className="text-xs text-blue-200 mt-1 max-w-md">
                Área de reprodução das aulas gravadas da Comunidade Discípulos
                do Sagrado Coração de Jesus.
              </p>
            </div>

            <div className="p-6 bg-stone-50 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-slate-600">
                <strong>Material de Apoio:</strong> Apostila_DSCJ_Modulo01.pdf
              </div>
              <button
                onClick={() => setCursoAssistindo(null)}
                className="bg-[#172852] text-white px-5 py-2 rounded-xl text-sm font-semibold cursor-pointer"
              >
                Fechar Aula
              </button>
            </div>
          </div>
        </div>
      )}

      {midiaSelecionada && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl">
            <div
              className={`bg-gradient-to-br ${midiaSelecionada.corFundo} p-8 text-white relative`}
            >
              <button
                onClick={() => setMidiaSelecionada(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/30 hover:bg-black/50 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                {midiaSelecionada.data}
              </span>
              <h3 className="text-2xl font-bold mt-1">
                {midiaSelecionada.titulo}
              </h3>
              <div className="mt-6 h-48 rounded-2xl bg-black/25 border border-white/15 flex flex-col items-center justify-center">
                {midiaSelecionada.tipo === "video" ? (
                  <>
                    <PlayCircle className="w-14 h-14 text-amber-300 mb-2" />
                    <span className="text-xs text-blue-100">
                      Reprodutor de Vídeo Institucional DSCJ
                    </span>
                  </>
                ) : (
                  <>
                    <ImageIcon className="w-14 h-14 text-amber-300 mb-2" />
                    <span className="text-xs text-blue-100">
                      Visualização do Álbum Fotográfico
                    </span>
                  </>
                )}
              </div>
            </div>
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-slate-600">
                {midiaSelecionada.descricao}
              </p>
              <button
                onClick={() => setMidiaSelecionada(null)}
                className="bg-[#172852] text-white px-5 py-2 rounded-xl text-xs font-semibold shrink-0 cursor-pointer"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE INSTRUÇÕES PARA INSTALAR ATALHO NO CELULAR (iPHONE / ANDROID) */}
      {modalInstrucoesIOS && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <div className="flex items-center gap-2.5">
                <BrasaoDSCJ className="w-9 h-9" />
                <div>
                  <h3 className="font-bold text-base text-[#172852]">
                    Instalar Aplicativo DSCJ
                  </h3>
                  <span className="text-xs text-slate-500">
                    Adicionar atalho à tela inicial
                  </span>
                </div>
              </div>
              <button
                onClick={() => setModalInstrucoesIOS(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-sm text-slate-700">
              <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 space-y-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#172852] block">
                  No iPhone (Safari):
                </span>
                <p className="text-xs leading-relaxed flex items-center gap-2">
                  <span>
                    1. Toque no ícone de <strong>Compartilhar</strong>
                  </span>
                  <span className="inline-flex items-center justify-center w-6 h-6 bg-blue-100 text-blue-700 rounded-md shrink-0">
                    <Share className="w-3.5 h-3.5" />
                  </span>
                  <span>na barra inferior do navegador.</span>
                </p>
                <p className="text-xs leading-relaxed">
                  2. Role as opções para baixo e toque em{" "}
                  <strong>“Adicionar à Tela de Início”</strong>.
                </p>
                <p className="text-xs leading-relaxed">
                  3. Confirme tocando em <strong>“Adicionar”</strong> no canto
                  superior direito.
                </p>
              </div>

              <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4 space-y-1.5">
                <span className="text-xs font-extrabold uppercase tracking-wider text-red-800 block">
                  No Android (Chrome):
                </span>
                <p className="text-xs leading-relaxed">
                  Toque nos <strong>3 pontinhos (⋮)</strong> no canto superior
                  direito do navegador e selecione{" "}
                  <strong>“Adicionar à tela inicial”</strong> ou{" "}
                  <strong>“Instalar aplicativo”</strong>.
                </p>
              </div>
            </div>

            <button
              onClick={() => setModalInstrucoesIOS(false)}
              className="w-full bg-[#172852] hover:bg-[#1e3366] text-white font-bold py-3 rounded-xl text-xs transition cursor-pointer"
            >
              Entendi, obrigado!
            </button>
          </div>
        </div>
      )}

      {/* RODAPÉ */}
      <footer className="bg-[#172852] text-blue-100 border-t-2 border-[#d4a373] py-8 px-4 mt-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs">
          <div className="flex items-start sm:items-center gap-3">
            <BrasaoDSCJ className="w-11 h-11" />
            <div className="space-y-0.5">
              <strong className="text-white block text-sm">
                {DADOS_OFICIAIS.razaoSocial}
              </strong>
              <span className="text-amber-300/90 block">
                CNPJ: {DADOS_OFICIAIS.cnpj} • PIX: {DADOS_OFICIAIS.pix}
              </span>
              <span className="text-blue-200/80 block">
                {DADOS_OFICIAIS.endereco} • Tel/WhatsApp:{" "}
                {DADOS_OFICIAIS.contato}
              </span>
            </div>
          </div>
          <div className="flex flex-col sm:items-end gap-2">
            <button
              onClick={copiarChavePix}
              className="bg-amber-500 hover:bg-amber-400 text-[#172852] font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition cursor-pointer"
            >
              <HandHeart className="w-4 h-4" /> Seja um Benfeitor (Copiar PIX)
            </button>
            <p className="text-blue-200/70">
              "Coragem! Sou eu. Não tenham medo!" (Mateus 14, 27)
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
