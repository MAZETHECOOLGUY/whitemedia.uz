type CompositionRow = { name: string; dose: string; note?: string }

export type ProductDetail = {
  id: number
  slug: string
  name: string
  tag: string | null
  tag_bg: string | null
  tag_color: string | null
  image: string | null
  description: string
  long_description: string | null
  composition: CompositionRow[] | null
  usage: string | null
  warnings: string | null
  link_color: string | null
  sort: number
}

export const PRODUCT_DETAILS: Record<string, ProductDetail> = {
  'fito-diabetic': {
    id: 1, slug: 'fito-diabetic', name: 'Fito Diabetic',
    tag: 'Diabet uchun', tag_bg: 'rgba(123,182,97,.18)', tag_color: 'var(--mint-dark)',
    image: 'img/fito-diabetic.png',
    description: "Qandli diabet bilan kurashishda yordam beruvchi tabiiy o'simlik asosidagi nastoyka. Klinik sinov o'tkazilgan.",
    long_description: "Fito Diabetic — qandli diabet bilan og'rigan kishilar uchun mo'ljallangan tabiiy o'simlik asosidagi spirtli nastoyka. Tarkibida 12 dan ortiq dorivor o'simlik ekstraktlari mavjud bo'lib, ular qon shakar darajasini me'yorlashtirishga, oshqozon osti bezi faoliyatini yaxshilashga va metabolizmni qo'llab-quvvatlashga yordam beradi. Klinik sinovlardan o'tgan, davlat ro'yxatidan o'tkazilgan.",
    composition: [
      { name: 'Galega ekstrakti', dose: '120 mg', note: 'qon shakar tartibi' },
      { name: 'Tut bargi', dose: '90 mg', note: "glukoza so'rilishi" },
      { name: "Qichitqi o't", dose: '70 mg', note: 'metabolizm' },
      { name: 'Sachratqi ildizi', dose: '60 mg', note: 'hazm' },
      { name: "Dukak qobig'i", dose: '50 mg', note: 'qondagi shakar' },
      { name: "Bo'rtinsim", dose: '40 mg', note: 'jigar himoyasi' },
    ],
    usage: "Kuniga 2 marta ovqatdan 20 daqiqa oldin 20–25 tomchi iliq suvga aralashtirib qabul qiling. Kurs davomiyligi: 30 kun. Kursni 2 hafta tanaffus bilan takrorlash mumkin.",
    warnings: "Homiladorlik va emizish davrida qabul qilinmaydi. 18 yoshgacha bo'lgan bolalarga tavsiya etilmaydi. Spirtli ichimliklar bilan qabul qilmang. Davolovchi shifokoringiz bilan maslahatlashing.",
    link_color: 'var(--mint-dark)', sort: 1,
  },
  'actimed-kids': {
    id: 2, slug: 'actimed-kids', name: 'Actimed Kids',
    tag: '3+ yoshli bolalar', tag_bg: 'rgba(123,182,97,.18)', tag_color: 'var(--mint-dark)',
    image: 'img/actimed-kids.png',
    description: "Bolalar sog'lig'i uchun maxsus ishlab chiqilgan vitamin va mineral majmuasi. Immunitet, o'sish va rivojlanish uchun.",
    long_description: "Actimed Kids — 3 dan 12 yoshgacha bo'lgan bolalar uchun maxsus ishlab chiqilgan kunlik vitamin va mineral majmuasi. Pediatr-nutritsiologlar tomonidan tasdiqlangan formulada bolaga eng zarur bo'lgan 13 ta vitamin va mineral klinik tasdiqlangan dozada beriladi. Tabiiy qulupnay ta'mi, qo'shimcha shakar, sun'iy bo'yoq va shirinlatuvchilarsiz. Yumshoq saqich shaklida — bolaga yoqadi va tishlashga oson.",
    composition: [
      { name: 'Vitamin A', dose: '400 mkg', note: "ko'rish va teri" },
      { name: 'Vitamin C', dose: '30 mg', note: 'immunitet' },
      { name: 'Vitamin D3', dose: '10 mkg', note: 'suyak va kayfiyat' },
      { name: 'Vitamin E', dose: '7 mg', note: 'hujayralar himoyasi' },
      { name: 'Vitamin B6', dose: '0.6 mg', note: 'miya va energiya' },
      { name: 'Vitamin B12', dose: '1.2 mkg', note: "diqqat va o'sish" },
      { name: 'Folat', dose: '200 mkg', note: 'hujayralar rivoji' },
      { name: 'Sink (Zn)', dose: '5 mg', note: 'immun va shifo' },
      { name: 'Yod', dose: '90 mkg', note: 'qalqonsimon bez' },
      { name: 'Xolin', dose: '55 mg', note: 'miya va xotira' },
      { name: 'Biotin', dose: '20 mkg', note: 'soch va tirnoq' },
      { name: 'Omega-3', dose: '50 mg', note: 'diqqat va kayfiyat' },
      { name: 'Lyutein', dose: '2 mg', note: "sog'lom ko'z" },
    ],
    usage: "3–4 yoshlilarga: nonushtadan keyin kuniga 1 ta saqich. 5+ yoshlilarga: kuniga 2 ta saqich. Eng yaxshi natija uchun 3–4 hafta muntazam qabul qiling.",
    warnings: "3 yoshdan kichik bolalarga berilmaydi. Tarkibidagi komponentlarga sezgirlik bo'lsa qabul qilmang. Tavsiya etilgan kunlik dozani oshirmang. Bolalarning qo'li yetmaydigan joyda saqlang.",
    link_color: 'var(--mint-dark)', sort: 2,
  },
  'collagen-neo': {
    id: 3, slug: 'collagen-neo', name: 'Collagen NEO+',
    tag: "Go'zallik & Sog'liq", tag_bg: 'rgba(244,160,122,.2)', tag_color: '#9B6040',
    image: 'img/collagen-neo.png',
    description: "Teri, soch va tirnoqlarni mustahkamlash uchun premium kollagen majmuasi. Bo'g'imlarga yengillik.",
    long_description: "Collagen NEO+ — gidrolizlangan dengiz kollageni asosidagi premium go'zallik va sog'liq majmuasi. Tarkibida vitamin C, gialuron kislotasi va biotin bilan boyitilgan bo'lib, ular birgalikda terining elastikligini tiklaydi, sochlar va tirnoqlarni mustahkamlaydi, bo'g'imlarga yengillik beradi. Yengiluvchan kukun shaklida — har qanday ichimlikka qo'shib qabul qilish mumkin.",
    composition: [
      { name: 'Dengiz kollageni (Type I)', dose: '5000 mg', note: 'teri elastikligi' },
      { name: 'Gialuron kislotasi', dose: '120 mg', note: 'namlik' },
      { name: 'Vitamin C', dose: '60 mg', note: 'kollagen sintezi' },
      { name: 'Biotin', dose: '50 mkg', note: 'soch va tirnoq' },
      { name: 'Sink', dose: '8 mg', note: 'teri yangilanishi' },
      { name: 'Vitamin E', dose: '12 mg', note: 'antioksidant' },
    ],
    usage: "Kuniga 1 marta 1 paketcha (10 g) 200 ml suvga yoki sharbatga aralashtirib iching. Eng yaxshi natija uchun 2–3 oy muntazam qabul qiling. Ovqatdan oldin yoki keyin qabul qilinishi mumkin.",
    warnings: "18 yoshdan kichiklarga tavsiya etilmaydi. Dengiz mahsulotlariga allergiyangiz bo'lsa qabul qilmang. Homiladorlik va emizish davrida shifokor bilan maslahatlashing.",
    link_color: '#9B6040', sort: 3,
  },
}
