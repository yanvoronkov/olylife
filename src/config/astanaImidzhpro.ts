/**
 * Единый конфигурационный файл клуба красоты «Имидж Pro» в Астане
 * (yarkozhivi.space/astana-imidzhpro/).
 */
export const IMIDZHPRO_CONFIG = {
  brandName: 'Имидж Pro',
  clinicFullName: 'Клуб красоты «Имидж Pro»',
  city: 'Астана',
  siteKey: 'astana-imidzhpro',
  address: 'ул. Туркестан, 34б',
  fullAddress: 'г. Астана, ул. Туркестан, 34б',
  coordinates: {
    lat: 51.094137,
    lng: 71.420395,
  },
  yandexMapEmbedUrl:
    'https://yandex.ru/map-widget/v1/?ll=71.420395%2C51.094137&z=16&pt=71.420395,51.094137,pm2rdm',
  twoGisMapUrl:
    'https://2gis.kz/astana/search/%D0%A2%D1%83%D1%80%D0%BA%D0%B5%D1%81%D1%82%D0%B0%D0%BD%2034%D0%B1%20%D0%98%D0%BC%D0%B8%D0%B4%D0%B6',
  founderName: 'Роза Жалмаганбетова',
  founderTitle: 'Основатель клуба красоты «Имидж Pro»',
  instagramHandle: '@Roza.sultann',
  instagramUrl: 'https://www.instagram.com/roza.sultann/',
  logoSrc: '/images/imidzhpro-logo-dark.png',
  logoDarkSrc: '/images/imidzhpro-logo-dark.png',
  logoGoldSrc: '/images/imidzhpro-logo-gold.png',
  founderPhotoSrc: '/images/imidzhpro-founder.jpg',
  webhookUrl:
    import.meta.env.VITE_LEAD_WEBHOOK_URL ||
    'https://automations.inetskills.ru/webhook/olylife-lead',
  metaPixelId:
    import.meta.env.VITE_META_PIXEL_ID || '1420624392253746',
  yandexMetrikaId: Number(import.meta.env.VITE_YANDEX_METRIKA_ID) || 103911648,
} as const;
