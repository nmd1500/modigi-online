export default {
  name: 'MODIGI',
  url: 'https://modigi.online',
  lang: 'ja',
  tagline: 'あなたのApple Watchに、上質な一本を。',
  description:
    'MODIGI（モディジ）は2015年創業、ベトナムの職人が一本ずつ手縫いで仕立てるApple Watch用本革バンドのブランドです。フランス産カーフレザーやクロコダイルを用い、38〜49mmの全サイズに対応。',
  founded: 2015,
  email: 'modigijp@gmail.com',
  amazon: 'https://www.amazon.co.jp/stores/page/1828EBFA-E8CB-4AB3-B907-C6625C57D7A2',
  // Stripe Payment Links theo dòng sản phẩm (để trống = chưa bán trực tiếp, nút sẽ ẩn)
  checkout: {
    crocodile: '',
    swift: '',
    epsom: '',
    essential: '',
  },
  policy: { shipping: '送料無料', returns: '商品到着後7日以内', warranty: '12ヶ月保証' },
  line: { url: 'https://lin.ee/QE6QIEr', id: '@910jlbup' },
  sns: [
    { id: 'line', name: 'LINE', handle: '公式アカウント', url: 'https://lin.ee/QE6QIEr', ja: 'サイズ選びやカラーのご相談、新作・限定クーポンのお知らせはLINEで。' },
    { id: 'instagram', name: 'Instagram', handle: '@modigi_jp', url: 'https://www.instagram.com/modigi_jp/', ja: '新作カラーや着用イメージを毎日お届け。' },
    { id: 'tiktok', name: 'TikTok', handle: '@modigi_jp', url: 'https://www.tiktok.com/@modigi_jp', ja: '職人の手仕事や付け替えの様子をショート動画で。' },
    { id: 'youtube', name: 'YouTube', handle: '@Modigi_jp', url: 'https://www.youtube.com/@Modigi_jp', ja: '素材の解説や製作工程をじっくりご紹介。' },
  ],
  nav: [
    { href: '/collection/', ja: 'コレクション', en: 'Collection' },
    { href: '/materials/', ja: '素材', en: 'Materials' },
    { href: '/story/', ja: 'ブランドストーリー', en: 'Story' },
    { href: '/journal/', ja: 'ジャーナル', en: 'Journal' },
    { href: '/guide/', ja: 'サイズガイド', en: 'Size Guide' },
  ],
};
