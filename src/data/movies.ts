import poster1 from "../image/photo_2026-03-24_15-18-52.jpg";
import poster2 from "../image/epshtein.jpg";
import poster3 from "../image/mexico.jpg";
import poster4 from "../image/18_ga_tolmagan.jpg";
import poster5 from "../image/adolf_hitler.jpg";
import poster6 from "../image/darknet.jpg";
import poster7 from "../image/darknet_qiroli.jpg";
import poster9 from "../image/india.jpg";
import poster10 from "../image/parnagrafiya.jpg";
import poster11 from "../image/lolilar.jpg";
import poster12 from "../image/ovqatsiz.jpg";
import poster13 from "../image/rokfeller.jpg";
import poster14 from "../image/shimoliy_koreya.jpg";
import poster15 from "../image/sssr.jpg";
import poster16 from "../image/thailand.jpg";
import poster17 from "../image/xitoy.jpg";
import poster18 from "../image/yaponiya_portlashi.jpg";
import poster19 from "../image/yaponiya_teleshou.jpg";
import poster20 from "../image/yoqolgan_samalyot.jpg";
import poster21 from "../image/21_asr_ogrligi.jpg"
import poster22 from "../image/alktrazz.jpg";


export interface Movie {
  id: string;
  title: string;
  titleUz: string;
  description: string;
  poster: string;
  releaseDate: string;
  year: number;
  genre: string[];
  rating: number;
  trailerUrl?: string;
  duration: string;
}

export const genres = [
  "Darknet", "Epstein", "Mexico", "Thailand"
] as const;

export const genreLabels: Record<string, string> = {
  "Xaqiqiy": "Epstein",
  "Samalyot": "Mexico",
  "370": "SSSR",
  "Darknet": "Hitler",
  "Animatsiya": "Xitoy",
  "Fantastika": "Fantastika",
  "Shov-shuvli": "Thailand",
  "Tarixiy": "Tarixiy",
};


export const movies: Movie[] = [
  {
    id: "1",
    title: "Omsklik manyak",
    titleUz: "OMSKLIK MANYAK",
    description: "OMSKLIK MANYAK - QANDAY QILIB 1 QIZ 2TA ODAMINING JONINI OLDI",
    poster: poster1,
    releaseDate: "2024-03-15",
    year: 2025,
    genre: ["Xaqiqiy", "Tarixiy"],
    rating: 4.5,
    trailerUrl: "https://www.youtube.com/watch?v=iBJouweXQGU",
    duration: "48s 16d",
  },
  {
    id: "2",
    title: "mexico",
    titleUz: "MEXICO",
    description: "MEXICO - QANDAY QILIB NARKO KARTEL DAVLATNI QOLGA OLDI!",
    poster: poster3,
    releaseDate: "2026-01",
    year: 2026,
    genre: ["Mexico", "Tarixiy"],
    rating: 4.2,
    duration: "28s 12d",
  },
  {
    id: "3",
    title: "yaponiyadagi atom",
    titleUz: "YAPONIYADAGI ATOM",
    description: "1999 yil Yaponiyada joylashgan Takayamura, Atomni elektr stansiyada hech kim kutmagan vaziyat bo‘lib otdi, xonada portlash bo‘lib otgandan so‘ng 3 kishi judayam qiyin vaziyatga tushib qolgandi, Xisashi Ouchi portlash tufayliki xromosomalarni yoqlatgandi, 83 kun uni hayoti xavflik  vaziyatda  edi, uni teridan qon va suvlar chiqardi, teri to‘kilib tushadi, nafas olish qiyinlashadi yuragi to‘xtaydi va yana urishni boshlaydi",
    poster: poster18,
    releaseDate: "2025-12-16",
    year: 2025,
    genre: ["Daxshatli", "Real"],
    rating: 3,
    trailerUrl: "https://www.youtube.com/watch?v=kMyEmAjjpbk&t=3s",
    duration: "10s 16d",
  },
  {
    id: "4",
    title: "Epstein",
    titleUz: "Jeffrey Epstein",
    description: "2026 Yilning eng katta siri- Jeffrey Epstein orolida qanaqa ishlar qilgan?",
    poster: poster2,
    releaseDate: "2026-03-07",
    year: 2026,
    genre: ["Real", "Epstein"],
    rating: 5,
    trailerUrl: "https://www.youtube.com/watch?v=nrFuS-ADpK4",
    duration: "44s 17d",
  },
  {
    id: "5",
    title: "Yaponiya teleshou",
    titleUz: "YAPONIYA TELESHOU",
    description: "17 MILLIONTA ODAMLAR AQLDAN OZAYOTGAN BOLANI TOMOSHA QILIB USTIDAN KULISHAYOTGANDI | NASUBI",
    poster: poster19,
    releaseDate: "2026-01",
    year: 2026,
    genre: ["Vaxshiy", "Yaponiya"],
    rating: 4.0,
    trailerUrl: "https://www.youtube.com/watch?v=fqmT4SEWntI",
    duration: "21s 23d",
  },
  {
    id: "6",
    title: "Yo'qolgan samolyot 370 reys",
    titleUz: "YOQOLGAN SAMALYOT",
    description: "8 mart 2014 yil boshqa kunlar bilan bir xil boshlanishi kerak edi, Malaysia Airlines kompaniyasiga tegishlik boeing 777 samolyoti Kuala Lumpur Pekinga yol olgandi, reys vaqt 5 yarim soat, lekin samolyot havoga ko‘tarilgandan so‘ng, 40 minutdan keyin mh370 reysi radarlardan ko‘rinishni to‘xtaydi, 5 yarim soatdan so‘ng u Pekinga uchib kelmaganda, butun aviatsiya samolyotni qidirishga tushishadi lekin 11 yildan beri samolyot topilmaydi, 227ta odam esa izsiz vafot etishadi",
    poster: poster20,
    releaseDate: "2025-11-23",
    year: 2025,
    genre: ["370", "Samalyot"],
    rating: 4.3,
    trailerUrl: "https://www.youtube.com/watch?v=CLk-YEz-WwA",
    duration: "02s 22d",
  },
  {
    id: "7",
    title: "darknet qiroli",
    titleUz: "DARKNET QIROLI. QANDAY QILIB UNI QO'LGA OLISHGAN?",
    description: "Darknet bu joy haqida nima bilasiz? qora bozorlar noqonuniy narsalar, ha bu narsalarni siz darknetda topishingiz mumkin, lekin u yerniham qiroli bolishi mumkin desam ishonasizmi? bugungi videoda man sizga darknet qirolini tarixi haqida aytib beraman, qanday qilib uni qo‘lga olishgan, va u nima ishlar qilgan, videoga like bosib obuna bo‘lib qo‘ying.",
    poster: poster7,
    releaseDate: "2025-11-04",
    year: 2025,
    genre: ["Darknet"],
    rating: 5,
    trailerUrl: "https://www.youtube.com/watch?v=1Epdf9kZFoU",
    duration: "09s 14d",
  },
  {
    id: "8",
    title: "Alktraz",
    titleUz: "ALKATRAZ - ENG DAHSHATLI QAMOQXONADAN QOCHISH TARIXI",
    description: "Alkatraz qamoq xonasi, dunyodagi eng harflik qamoq xona deb hisoblanardi, u yerdan 14 marta qo‘shib ketishga harakat qilishgan, lekin bir martayam, hech kim bu ishni udalol magan, faqat 1962 yil eng aqllik mahbuslardan tashqari, ular yomg‘ir paltosi bilan kema yasab, alkatraz qamoq xonasidan qochib ketishgan, lekin undan oldin nima bo‘lganini esa, videoni davomida bilib olasiz",
    poster: poster22,
    releaseDate: "2025-10-10",
    year: 2025,
    genre: ["Alktraz"],
    rating: 5,
    trailerUrl: "https://www.youtube.com/watch?v=L-AJ_ClNgFA",
    duration: "42s 20d",
  },
  {
    id: "9",
    title: "21 asr ogirligi",
    titleUz: "21 ASIRNING ENG SHOV-SHUVLIG O'G'IRLIGI",
    description: "21 asrda Belgiyada joylashgan bir kichkina shaharchada Antverganda dunyoning 80% Olmoslari otadigan joy va u yerda dunyoning eng xavfsiz seyfi joylashgan edi va hechkim u yerdagi olmoslarni o‘marolmaydi deyilardi lekin 2003 yil fevral oyida Italiyalik o‘g‘rilar Antvergen Omboriga kirib 100 million dollardan ortiq olmoslarni o‘maradi va iz qoldirmasdan uni tark etishadi. Ular kim edi, politsiya ularni qo‘lga oldimi, va og‘irlangan olmoslar bilan nima qilishdi, bugun shu haqida bilib olasiz",
    poster: poster21,
    releaseDate: "2025-10-24",
    year: 2025,
    genre: ["Shov-shuvli", "Real"],
    rating: 3.9,
    trailerUrl: "https://www.youtube.com/watch?v=Q_BDqO_lNdc&t=1s",
    duration: "59s 19d",
  },
  {
    id: "10",
    title: "SSSR",
    titleUz: "SSSR",
    description: "СССР - TARIXDAGI ENG BEMA’NO VA XAVFLI DAVLAT",
    poster: poster15,
    releaseDate: "2025-10-01",
    year: 2025,
    genre: ["SSSR", "Real"],
    rating: 3.9,
    trailerUrl: "https://www.youtube.com/watch?v=g1WTUEQBmTA",
    duration: "12s 13d",
  },
  {
    id: "11",
    title: "Adolf Hitler",
    titleUz: "ADOLF HITLER - YEVROPANI BOSIB OLGAN RASSOM",
    description: "ADOLF HITLER, 20 asrdagi eng muhim odamlardan beri, Adolf Germaniyaning 2 jahon urishida kansleri bo‘lgan va 2 jahon urishini asoschisi deb hisoblanadi, Adolf Hitler 4 yil ichida 8 milliontadan ortiq yahudiylarni oldirgan va 80 millionta odamlarni jonini olgan, 3 reyx kansleri, yoshligida rasom bo‘lmoqchi edi va atigi 1dona Ha sozi 2 jahon urishini to‘xtatishi mumkin edi.",
    poster: poster5,
    releaseDate: "2025-22-09",
    year: 2025,
    genre: ["Adolf", "Hitler"],
    rating: 3.9,
    trailerUrl: "https://www.youtube.com/watch?v=SGeiRIHQweA",
    duration: "17s 16d",
  },
  {
    id: "12",
    title: "Xitoy",
    titleUz: "XITOY - AXLAT YEYUVCHI MILLIONERLAR DAVLATI",
    description: "Xitoy, Xitoy davlati haqida eshitganingizda texnologiyalar miyangizga keladi, hozirgi payt Xitoy dunyodagi ko‘p elektr moshinalarini chiqarmoqda va 21 asrning eng kuchlik davlati deb hisoblanadi, lekin nimaga Xitoyliklar ozidan ozi yerga yotib olishadi, millionlab haydalmaydigan moshinalarni chiqarishadi, va axlatdagi ovqatlarni yeyishadi, va nimaga ular Uyg‘urlarni yomon ko‘rishadi, bu videoni siz buni bilib olasiz ",
    poster: poster17,
    releaseDate: "2025-09-14",
    year: 2025,
    genre: ["Xitoy", "Real"],
    rating: 5,
    trailerUrl: "https://www.youtube.com/watch?v=5oB1YZalCkQ",
    duration: "03s 16d",
  },
  {
    id: "13",
    title: "Shimoliy Koreya",
    titleUz: "SHIMOLIY KOREYANI - Tark etish 7ta usuli!",
    description: "Shimoliy Koreya, qanchalik yopiq va beshafqat davlat, bu yerda nima bo‘layotganini boshqa davlatdagi odamlar bilmaydi, va Shimoliy Koreyani aholisiyam, dunyoda nima bo‘layotganini umuman bilishmaydi, va man bugun sizga Shimoliy Koreyani tark etish 7ta usulini aytib beraman, eng oddiysidan boshlab, eng qiyinigacha, like bosib obuna bolishni unutmang",
    poster: poster14,
    releaseDate: "2025-09-06",
    year: 2025,
    genre: ["Shimoliy", "Real"],
    rating: 4.5,
    trailerUrl: "https://www.youtube.com/watch?v=7qQEjoOvc5U",
    duration: "13s 12d",
  },
  {
    id: "14",
    title: "Lo'lilar",
    titleUz: "LO‘LILAR - NIMAGA ULARNI YOMON KO‘RISHADI?",
    description: "Lo‘lilar  14 asr O‘zbekistonga Hindistondan kirib kelishgan, Lo‘lilar nafaqat O‘zbekistonda balkim Rossiya da , va Yevropada ham bor, Lo‘lilarni ko‘p odamlar yomon ko‘rishadi va mensishadi, lekin nimaga? nimaga lo‘lilarni odamlar yomon ko‘rishadi, va lolilar tilamchilikda topishgan pullarini kimga berishadi? Loli baronlar va lo‘lilarni oxirgi damlari qanaqa bo‘ladi? bu videoda siz bu narsani bilib olasiz, videoga like bosib obuna bolishni unutmang!",
    poster: poster11,
    releaseDate: "2025-08-28",
    year: 2025,
    genre: ["Lo'lilar", "Real"],
    rating: 3.5,
    trailerUrl: "https://www.youtube.com/watch?v=n3aTLelfT9Q",
    duration: "41s 11d",
  },
  {
    id: "15",
    title: "Hindiston",
    titleUz: "HINDISTON - AHLAT BOSIB OLGAN DAVLAT",
    description: "HINDISTON 1.5 milliard aholisi bor davlat, va ularda qanday muammolar bolishi mumkin? Qanday qilib ularni tarbiyasi va dini ularni qiyin vaziyatga qo‘yib qo‘ygan, nimaga Hindistonda axlatsiz ko‘chalarni topolmaysiz, qanday qilib dalalar yoqib tashlanishi ularni olimlik kasalliklarga va olgan odamlarni tanasini suvda ko‘rasiz, Hindiston haqida siz bilmagan narsalar, tomosha qiling ",
    poster: poster9,
    releaseDate: "2025-08-20",
    year: 2025,
    genre: ["Hindiston", "Real"],
    rating: 3,
    trailerUrl: "https://www.youtube.com/watch?v=scjPg19mMnk",
    duration: "51s 11d",
  },
  {
    id: "16",
    title: "Rokfeller oilasi",
    titleUz: "Rokfeller oilasi. DUNYODAGI ENG BOY ODAM, NIMANI YASHIRGAN?",
    description: "Rokffeler va uni oilasi. Agar bu odam haqida eshitgan bo‘lsangiz siz u nima qilganini, qanaqa ishlar bilan shuntlanganini bilasiz, lekin bu videoda aytilgan narsalar haqida siz aniq eshitmagansiz. Qanday qilib firibgarlarni oilasida tugilgan bola, dunyodagi eng boy odamga aylangan, va masonlarni asoschi deb hisoblanadi, hayotdagi eng muhim narsa bu orzu deb hisoblagan odam, bugun siz uni orzulari bilan tanishib chiqasiz, va qanday qilib quyondagi eng boy odam bolish mumkinligini bilib olasiz. Videoga like bosib manga obuna bolishni unutmang",
    poster: poster13,
    releaseDate: "2025-08-09",
    year: 2025,
    genre: ["Rokfeller", "Real"],
    rating: 4.5,
    trailerUrl: "https://www.youtube.com/watch?v=60hFpr7p0-0&t=59s",
    duration: "36s 14d",
  },
  {
    id: "17",
    title: "Thailand",
    titleUz: "THAILAND - ODAM SAVDOSI VA LGBT VATANI",
    description: "Thailand, chiroylik orollar, dengiz mahsulotlari, bular hamlasi thailanda judayam ko‘p bor, chiroylik orolar, shirin mevalar, trans qizlar, thailand haqida siz shu narsalarni bilishingiz mumkin, lekin bu videoda, man sizga thailandni boshqa tomonini ko‘rsataman, Videoga like bosib obuna bolishni unutmang, biz esa boshlaymiz ",
    poster: poster16,
    releaseDate: "2025-07-31",
    year: 2025,
    genre: ["Thailand", "Real"],
    rating: 4.5,
    trailerUrl: "hhttps://www.youtube.com/watch?v=8aM0QQbRyjw",
    duration: "24s 11d",
  },
  {
    id: "18",
    title: "Darknet",
    titleUz: "DARKNET INTERNETNI QORA TOMONI, DARKNETGA QANDAY KIRSA BO‘LADI? VA U YERDA NIMALAR BOR?",
    description: "Video etilgan va ko‘rsatilgan narsalarni faqat tanishish uchun qilgan, videoda ko‘rgan narsalaringizni qaytarishni tavsiya bermayman, darknet bu ochiq internet joyimas, bu yerda siz yaxshi narsa topolmaysiz, Darknetda noqonuniy narsalar judayam ko‘p, kirib tekshirib ko‘rishni tavsiya bermayman, tanishish uchun, bu videoda u yerda nimalar borligini ko‘rib chiqsangiz bo‘ladi, Videoga like bosib obuna bolishni unutmang.",
    poster: poster6,
    releaseDate: "2025-07-17",
    year: 2025,
    genre: ["Darknet", "Real"],
    rating: 5,
    trailerUrl: "https://www.youtube.com/watch?v=gU48ru_JMco",
    duration: "54s 13d",
  },
  {
    id: "19",
    title: "Pornografiya",
    titleUz: "Qanday qilib PORNOGRAFIYA sizni hayotingizni buzishi mumkin!",
    description: "Pornografiza, 21 asrni eng kota muamo desaham boladi, pornografiya xozirgi bolalar uchun eng yoqimlik va tez defomin, lekin qanday qilib u sizni miyanginzni boshqarishni va sizni kelajagingizni buzishi bilasizmi? bu videoda man sizga pornografiyani zararlik taraflari va qanday qilib masturbaciyadan va pornografiyadan qutilish haqida orgataman!",
    poster: poster10,
    releaseDate: "2025-07-02",
    year: 2025,
    genre: ["Pornografiya", "Real"],
    rating: 3.5,
    trailerUrl: "https://www.youtube.com/watch?v=AMpK_BFygM8",
    duration: "35s 8d",
  },
  {
    id: "20",
    title: "Chanlenge",
    titleUz: "100 soat ovqatsiz. Challenge",
    description: "Man 100 soat (4 kuni 4 soat) ovqatsiz yashadim va faqat suv iste’mol qildim, bu fikrim mani miyamda edi va qilish haqida ancha o‘ylagandim va bu narsa qiloldim, nimalar bo‘lganini esa videoni oxirida bilib olasiz.",
    poster: poster12,
    releaseDate: "2025-11-17",
    year: 2025,
    genre: ["Ovqatsiz", "Real"],
    rating: 2.8,
    trailerUrl: "https://www.youtube.com/watch?v=MDtTih8S-2k",
    duration: "21s 16d",
  },
  {
    id: "21",
    title: "Siz 18 ga hali to'lmadingizmi?",
    titleUz: "Agar siz hali 18 yosh bolmagan bolsangiz, bu vidyoni korishingiz shart",
    description: "Bu vidyoda siz 18 yoshga tolmagan bolsangiz nimalarni qilishingiz shartligini bilib olasiz.",
    poster: poster4,
    releaseDate: "2024-08-14",
    year: 2024,
    genre: ["18 yosh", "Real"],
    rating: 2.8,
    trailerUrl: "https://www.youtube.com/watch?v=nT1V8CwR6ZE&t=412s",
    duration: "47s 9d",
  },

];
