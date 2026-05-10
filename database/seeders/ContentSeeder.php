<?php

namespace Database\Seeders;

use App\Models\Certificate;
use App\Models\FaqItem;
use App\Models\HeroSlide;
use App\Models\Product;
use App\Models\Review;
use App\Models\VideoItem;
use Illuminate\Database\Seeder;

class ContentSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            [
                'slug' => 'fito-diabetic',
                'name' => 'Fito Diabetic',
                'tag' => 'Diabet uchun',
                'tag_bg' => 'rgba(123,182,97,.18)',
                'tag_color' => 'var(--mint-dark)',
                'image' => 'img/fito-diabetic.png',
                'description' => "Qandli diabet bilan kurashishda yordam beruvchi tabiiy o'simlik asosidagi nastoyka. Klinik sinov o'tkazilgan.",
                'long_description' => "Fito Diabetic — qandli diabet bilan og'rigan kishilar uchun mo'ljallangan tabiiy o'simlik asosidagi spirtli nastoyka. Tarkibida 12 dan ortiq dorivor o'simlik ekstraktlari mavjud bo'lib, ular qon shakar darajasini me'yorlashtirishga, oshqozon osti bezi faoliyatini yaxshilashga va metabolizmni qo'llab-quvvatlashga yordam beradi. Klinik sinovlardan o'tgan, davlat ro'yxatidan o'tkazilgan.",
                'composition' => [
                    ['name' => 'Galega ekstrakti', 'dose' => '120 mg', 'note' => 'qon shakar tartibi'],
                    ['name' => "Tut bargi", 'dose' => '90 mg', 'note' => 'glukoza so\'rilishi'],
                    ['name' => 'Qichitqi o\'t', 'dose' => '70 mg', 'note' => 'metabolizm'],
                    ['name' => 'Sachratqi ildizi', 'dose' => '60 mg', 'note' => 'hazm'],
                    ['name' => 'Dukak qobig\'i', 'dose' => '50 mg', 'note' => 'qondagi shakar'],
                    ['name' => 'Bo\'rtinsim', 'dose' => '40 mg', 'note' => 'jigar himoyasi'],
                ],
                'usage' => "Kuniga 2 marta ovqatdan 20 daqiqa oldin 20–25 tomchi iliq suvga aralashtirib qabul qiling. Kurs davomiyligi: 30 kun. Kursni 2 hafta tanaffus bilan takrorlash mumkin.",
                'warnings' => "Homiladorlik va emizish davrida qabul qilinmaydi. 18 yoshgacha bo'lgan bolalarga tavsiya etilmaydi. Spirtli ichimliklar bilan qabul qilmang. Davolovchi shifokoringiz bilan maslahatlashing.",
                'link_color' => 'var(--mint-dark)',
                'sort' => 1,
            ],
            [
                'slug' => 'actimed-kids',
                'name' => 'Actimed Kids',
                'tag' => '3+ yoshli bolalar',
                'tag_bg' => 'rgba(123,182,97,.18)',
                'tag_color' => 'var(--mint-dark)',
                'image' => 'img/actimed-kids.png',
                'description' => "Bolalar sog'lig'i uchun maxsus ishlab chiqilgan vitamin va mineral majmuasi. Immunitet, o'sish va rivojlanish uchun.",
                'long_description' => "Actimed Kids — 3 dan 12 yoshgacha bo'lgan bolalar uchun maxsus ishlab chiqilgan kunlik vitamin va mineral majmuasi. Pediatr-nutritsiologlar tomonidan tasdiqlangan formulada bolaga eng zarur bo'lgan 13 ta vitamin va mineral klinik tasdiqlangan dozada beriladi. Tabiiy qulupnay ta'mi, qo'shimcha shakar, sun'iy bo'yoq va shirinlatuvchilarsiz. Yumshoq saqich shaklida — bolaga yoqadi va tishlashga oson.",
                'composition' => [
                    ['name' => 'Vitamin A', 'dose' => '400 mkg', 'note' => "ko'rish va teri"],
                    ['name' => 'Vitamin C', 'dose' => '30 mg', 'note' => 'immunitet'],
                    ['name' => 'Vitamin D3', 'dose' => '10 mkg', 'note' => 'suyak va kayfiyat'],
                    ['name' => 'Vitamin E', 'dose' => '7 mg', 'note' => 'hujayralar himoyasi'],
                    ['name' => 'Vitamin B6', 'dose' => '0.6 mg', 'note' => 'miya va energiya'],
                    ['name' => 'Vitamin B12', 'dose' => '1.2 mkg', 'note' => "diqqat va o'sish"],
                    ['name' => 'Folat', 'dose' => '200 mkg', 'note' => 'hujayralar rivoji'],
                    ['name' => 'Sink (Zn)', 'dose' => '5 mg', 'note' => 'immun va shifo'],
                    ['name' => 'Yod', 'dose' => '90 mkg', 'note' => 'qalqonsimon bez'],
                    ['name' => 'Xolin', 'dose' => '55 mg', 'note' => 'miya va xotira'],
                    ['name' => 'Biotin', 'dose' => '20 mkg', 'note' => 'soch va tirnoq'],
                    ['name' => 'Omega-3', 'dose' => '50 mg', 'note' => 'diqqat va kayfiyat'],
                    ['name' => 'Lyutein', 'dose' => '2 mg', 'note' => "sog'lom ko'z"],
                ],
                'usage' => "3–4 yoshlilarga: nonushtadan keyin kuniga 1 ta saqich. 5+ yoshlilarga: kuniga 2 ta saqich. Eng yaxshi natija uchun 3–4 hafta muntazam qabul qiling.",
                'warnings' => "3 yoshdan kichik bolalarga berilmaydi. Tarkibidagi komponentlarga sezgirlik bo'lsa qabul qilmang. Tavsiya etilgan kunlik dozani oshirmang. Bolalarning qo'li yetmaydigan joyda saqlang.",
                'link_color' => 'var(--mint-dark)',
                'sort' => 2,
            ],
            [
                'slug' => 'collagen-neo',
                'name' => 'Collagen NEO+',
                'tag' => 'Go\'zallik & Sog\'liq',
                'tag_bg' => 'rgba(244,160,122,.2)',
                'tag_color' => '#9B6040',
                'image' => 'img/collagen-neo.png',
                'description' => "Teri, soch va tirnoqlarni mustahkamlash uchun premium kollagen majmuasi. Bo'g'imlarga yengillik.",
                'long_description' => "Collagen NEO+ — gidrolizlangan dengiz kollageni asosidagi premium go'zallik va sog'liq majmuasi. Tarkibida vitamin C, gialuron kislotasi va biotin bilan boyitilgan bo'lib, ular birgalikda terining elastikligini tiklaydi, sochlar va tirnoqlarni mustahkamlaydi, bo'g'imlarga yengillik beradi. Yengiluvchan kukun shaklida — har qanday ichimlikka qo'shib qabul qilish mumkin.",
                'composition' => [
                    ['name' => 'Dengiz kollageni (Type I)', 'dose' => '5000 mg', 'note' => 'teri elastikligi'],
                    ['name' => 'Gialuron kislotasi', 'dose' => '120 mg', 'note' => 'namlik'],
                    ['name' => 'Vitamin C', 'dose' => '60 mg', 'note' => 'kollagen sintezi'],
                    ['name' => 'Biotin', 'dose' => '50 mkg', 'note' => 'soch va tirnoq'],
                    ['name' => 'Sink', 'dose' => '8 mg', 'note' => 'teri yangilanishi'],
                    ['name' => 'Vitamin E', 'dose' => '12 mg', 'note' => 'antioksidant'],
                ],
                'usage' => "Kuniga 1 marta 1 paketcha (10 g) 200 ml suvga yoki sharbatga aralashtirib iching. Eng yaxshi natija uchun 2–3 oy muntazam qabul qiling. Ovqatdan oldin yoki keyin qabul qilinishi mumkin.",
                'warnings' => "18 yoshdan kichiklarga tavsiya etilmaydi. Dengiz mahsulotlariga allergiyangiz bo'lsa qabul qilmang. Homiladorlik va emizish davrida shifokor bilan maslahatlashing.",
                'link_color' => '#9B6040',
                'sort' => 3,
            ],
        ];
        foreach ($products as $p) {
            Product::updateOrCreate(['slug' => $p['slug']], $p);
        }

        $faqs = [
            ["Mahsulotlar qancha vaqtda natija beradi?", "Ko'pchilik mijozlarimiz 2–4 hafta ichida ijobiy natijalarni sezishadi. Suyak va o'sish bo'yicha foydalar oylar davomida to'planadi."],
            ["Mahsulotlar kimlar uchun mos?", "Mahsulotlarimiz kattalar va bolalar uchun mo'ljallangan. Actimed Kids — 3 yoshdan boshlab. Boshqa mahsulotlar bo'yicha mutaxassisimiz bilan maslahatlashing."],
            ["Yetkazib berish xizmati bormi?", "Ha! Toshkent bo'ylab 1–2 kun, viloyatlarga 3–5 kun ichida yetkazib beramiz."],
            ["To'lov qanday amalga oshiriladi?", "Naqd pul, Click, Payme va bank o'tkazmasi orqali to'lashingiz mumkin."],
            ["Qaytarish imkoniyati bormi?", "Ha, mahsulotni 14 kun ichida hech qanday savolsiz qaytarishingiz mumkin."],
            ["Mahsulotda shakar bormi?", "Qo'shimcha shakar yo'q. Tabiiy meva pektini va monk-fruit bilan yengil shirin qilingan — tishlarga zarar yetkazmaydi."],
        ];
        foreach ($faqs as $i => [$q, $a]) {
            FaqItem::updateOrCreate(
                ['question' => $q],
                ['answer' => $a, 'sort' => $i + 1, 'active' => true]
            );
        }

        $reviews = [
            ['NX', 'Nodira X.', 'Mijoz', 'Toshkent', '#FFD2B8', "Fito Diabetic mahsulotini ishlatganimdan so'ng qon shakarim ancha me'yoriga keldi. Juda mamnunman."],
            ['JM', 'Jasur M.', 'Ota', 'Samarqand', '#C8E6B2', "Actimed Kids bolam uchun ajoyib mahsulot bo'ldi. Immunitetini kuchaytirib, kasallanishlar kamaydi."],
            ['MA', 'Malika A.', 'Mijoz', 'Namangan', '#F8D7DD', "Collagen NEO+ ni ishlatgandan keyin terim holati yaxshilanganini sezdim. Tavsiya qilaman."],
            ['DT', 'Dilshod T.', 'Mijoz', "Farg'ona", '#FFE5A8', "Fito Diabetic tavsiya qilinishi bilan sinab ko'rdim. Natija juda tez ko'rindi — oilaga ham yordam berdi!"],
            ['FR', 'Fotima R.', 'Ona', 'Buxoro', '#CFE9E5', "Actimed Kids dan keyin bolam faolroq bo'ldi. Maktabda ham natijalari yaxshilandi."],
            ['SO', 'Sevara O.', 'Ona', 'Andijon', '#E5D4F1', "Yetkazib berish tezkor, qadoq mustahkam, vitaminlarning ta'mi bolaga yoqdi. Obunaga o'tdik."],
        ];
        foreach ($reviews as $i => [$initials, $name, $role, $city, $color, $content]) {
            Review::updateOrCreate(
                ['name' => $name],
                [
                    'initials' => $initials, 'role' => $role, 'city' => $city,
                    'avatar_color' => $color, 'stars' => 5, 'content' => $content,
                    'sort' => $i + 1, 'active' => true,
                ]
            );
        }

        $heroSlides = [
            [
                'product_slug' => 'actimed-kids',
                'pill' => "Tabiiy sog'liq mahsulotlari · 3+ yosh",
                'title_before' => 'Bolangiz uchun ',
                'highlight1' => 'eng yaxshi',
                'middle' => ' kunlik ',
                'highlight2' => 'vitaminlar',
                'title_after' => '.',
                'description' => "Actimed Kids — bolalar sog'lig'i uchun maxsus ishlab chiqilgan vitamin va mineral majmuasi. Immunitet, o'sish va rivojlanish uchun.",
                'image' => 'img/actimed-kids.png',
                'badges' => [
                    ['icon' => '🍓', 'strong' => "Tabiiy ta'm", 'small' => 'qulupnay'],
                    ['icon' => '🦴', 'strong' => 'D + Kalsiy', 'small' => 'kuchli suyak'],
                    ['icon' => '🛡️', 'strong' => 'C + Sink', 'small' => 'kunlik himoya'],
                ],
                'cta_label' => 'Buyurtma berish',
                'sort' => 1,
            ],
            [
                'product_slug' => 'fito-diabetic',
                'pill' => 'Tabiiy davo · klinik sinov',
                'title_before' => 'Diabet bilan ',
                'highlight1' => '',
                'middle' => '',
                'highlight2' => 'tabiiy',
                'title_after' => ' kurashing.',
                'description' => "Fito Diabetic — qon shakar darajasini me'yorlashga yordam beruvchi giyoh ekstraktlari kompleksi. Klinik sinovdan o'tgan.",
                'image' => 'img/fito-diabetic.png',
                'badges' => [
                    ['icon' => '🌿', 'strong' => '12+ giyoh', 'small' => 'tabiiy tarkib'],
                    ['icon' => '🩸', 'strong' => 'Qon shakar', 'small' => "me'yor tartibi"],
                    ['icon' => '✓', 'strong' => 'Klinik', 'small' => 'sinov tasdiqi'],
                ],
                'cta_label' => 'Buyurtma berish',
                'sort' => 2,
            ],
            [
                'product_slug' => 'collagen-neo',
                'pill' => "Go'zallik & sog'liq · premium",
                'title_before' => 'Teri, soch, ',
                'highlight1' => 'tirnoqlar',
                'middle' => ' uchun ',
                'highlight2' => 'kollagen',
                'title_after' => '.',
                'description' => "Collagen NEO+ — gidrolizlangan dengiz kollageni gialuron kislotasi va vitaminlar bilan boyitilgan. Yengil so'riluvchi kukun.",
                'image' => 'img/collagen-neo.png',
                'badges' => [
                    ['icon' => '✨', 'strong' => '5000 mg', 'small' => 'kollagen Type I'],
                    ['icon' => '💧', 'strong' => 'Gialuron', 'small' => 'teri namligi'],
                    ['icon' => '💅', 'strong' => 'Biotin', 'small' => 'soch va tirnoq'],
                ],
                'cta_label' => 'Buyurtma berish',
                'sort' => 3,
            ],
        ];
        foreach ($heroSlides as $s) {
            HeroSlide::updateOrCreate(['product_slug' => $s['product_slug']], $s + ['active' => true]);
        }

        $certs = [
            ['✓', 'GMP', 'ishlab chiqarish'],
            ['★', 'ISO 9001:2015', 'sifat'],
            ['⚛︎', "Davlat Ro'yxati", "O'zR"],
            ['🌱', 'SES', 'sanitariya'],
            ['♥', 'Halol', 'diniy tasdiq'],
            ['⚐', 'WHO', 'jahon standart'],
        ];
        foreach ($certs as $i => [$mark, $title, $sub]) {
            Certificate::updateOrCreate(
                ['title' => $title],
                ['mark' => $mark, 'subtitle' => $sub, 'sort' => $i + 1, 'active' => true]
            );
        }

        $videos = [
            ['Ertalabki tartib', "\"Bolam har kuni o'zi so'raydi\"", '0:42', '#FFD2B8', '#F4A07A'],
            ['Pediatr', 'Doktor tavsiyasi: kunlik vitamin', '1:08', '#C8E6B2', '#7BB661'],
            ['Laboratoriya', 'Har bir partiya qanday tekshiriladi', '0:55', '#FFE5A8', '#F4C95D'],
            ['Oilaviy sharh', '"30 kunlik natija: Karimovlar"', '1:24', '#F8D7DD', '#E07689'],
            ['Savol-javob', 'Tanlab ovqatlanadigan bolalar uchun', '0:38', '#CFE9E5', '#7FB8B0'],
            ['Ortida', 'Pediatrlar jamoasi bilan tanishing', '1:12', '#E5D4F1', '#B8A0D8'],
        ];
        foreach ($videos as $i => [$tag, $title, $duration, $from, $to]) {
            VideoItem::updateOrCreate(
                ['title' => $title],
                [
                    'tag' => $tag, 'duration' => $duration,
                    'gradient_from' => $from, 'gradient_to' => $to,
                    'sort' => $i + 1, 'active' => true,
                ]
            );
        }
    }
}
