export type Lang = "pt" | "en" | "es" | "ru"

export const LANGS: { code: Lang; flag: string; label: string }[] = [
  { code: "pt", flag: "🇧🇷", label: "Português (Brasil)" },
  { code: "en", flag: "🇺🇸", label: "English" },
  { code: "es", flag: "🇪🇸", label: "Español" },
  { code: "ru", flag: "🇷🇺", label: "Русский" },
]

type Dict = {
  choose: string
  subtitle: string
  adventure: string
  support: string
  supportDesc: string
  gameCondo: string
  gameCondoDesc: string
  privateServer: string
  privateServerDesc: string
  back: string
  inDevelopment: string
  gamesTitle: string
  noGames: string
  play: string
}

export const translations: Record<Lang, Dict> = {
  pt: {
    choose: "QUAL LÍNGUA VOCÊ FALA?",
    subtitle: "O seu portal de jogos definitivo",
    adventure: "CLIQUE EM GAME CONDO PARA AVENTURAR-SE",
    support: "Suporte",
    supportDesc: "Precisa de ajuda? Estamos aqui",
    gameCondo: "Games Condo",
    gameCondoDesc: "Explore nossa coleção de jogos",
    privateServer: "Servidor Privado",
    privateServerDesc: "Acesso exclusivo e personalizado",
    back: "Voltar",
    inDevelopment: "Página em desenvolvimento",
    gamesTitle: "Escolha um jogo",
    noGames: "Nenhum jogo disponível no momento.",
    play: "Jogar",
  },
  en: {
    choose: "CHOOSE YOUR LANGUAGE",
    subtitle: "Your ultimate gaming portal",
    adventure: "CLICK GAME CONDO TO START YOUR ADVENTURE",
    support: "Support",
    supportDesc: "Need help? We're here",
    gameCondo: "Games Condo",
    gameCondoDesc: "Explore our game collection",
    privateServer: "Private Server",
    privateServerDesc: "Exclusive and custom access",
    back: "Back",
    inDevelopment: "Page under development",
    gamesTitle: "Choose a game",
    noGames: "No games available right now.",
    play: "Play",
  },
  es: {
    choose: "¿QUÉ IDIOMA HABLAS?",
    subtitle: "Tu portal de juegos definitivo",
    adventure: "HAZ CLIC EN GAME CONDO PARA AVENTURARTE",
    support: "Soporte",
    supportDesc: "¿Necesitas ayuda? Estamos aquí",
    gameCondo: "Games Condo",
    gameCondoDesc: "Explora nuestra colección de juegos",
    privateServer: "Servidor Privado",
    privateServerDesc: "Acceso exclusivo y personalizado",
    back: "Volver",
    inDevelopment: "Página en desarrollo",
    gamesTitle: "Elige un juego",
    noGames: "No hay juegos disponibles por ahora.",
    play: "Jugar",
  },
  ru: {
    choose: "НА КАКОМ ЯЗЫКЕ ВЫ ГОВОРИТЕ?",
    subtitle: "Ваш главный игровой портал",
    adventure: "НАЖМИТЕ GAME CONDO, ЧТОБЫ ОТПРАВИТЬСЯ В ПРИКЛЮЧЕНИЕ",
    support: "Поддержка",
    supportDesc: "Нужна помощь? Мы здесь",
    gameCondo: "Games Condo",
    gameCondoDesc: "Откройте нашу коллекцию игр",
    privateServer: "Приватный сервер",
    privateServerDesc: "Эксклюзивный и личный доступ",
    back: "Назад",
    inDevelopment: "Страница в разработке",
    gamesTitle: "Выберите игру",
    noGames: "Сейчас нет доступных игр.",
    play: "Играть",
  },
}
