/* Kitapla birlikte çalışma: her konu için kitaptaki etkinliklerin kısa, kendi sözlerimizle rehberi ve kitabın soru türlerinde özgün sorular.
   Kitap metni veya görseli içermez. Sorular konunun sonuna eklenir; eski soru numaraları değişmez. */
function kitapla(id, sayfalar, sorular) {
  var k = ICERIK.filter(function (x) { return x.id === id; })[0];
  k.kitapta = sayfalar;
  sorular.forEach(function (q) { var s = S(q[1], q[2], q[3], q[4], q[5], q[6], q[7]); s.sayfa = q[0]; k.sorular.push(s); });
}

/* ---- Matematik, 1. kitap */
kitapla("m1", [
  ["17-18", "Kalemle nokta koy, iki noktanın arasını noktalarla doldur. Sonra aynı işi çizgeçle yap: doğru parçası böyle doğar."],
  ["20", "Tabloda çizim, gösterim ve okunuş yan yana. Örnek 1'de bu üçünü eşleştir."],
  ["22-23", "Doğru parçalarını cetvelle ölç. Örnek 5'te uzunlukları milimetreyle yazman istenir."],
  ["25", "Geombala bir kart oyunudur. Bir arkadaşınla oyna, gösterimleri hızlı tanırsın."]
], [
  [20, 2, "“AB ışını” sembolle nasıl gösterilir?", "[AB", [["[AB]", "İki tarafı da kapalı gösterim doğru parçasıdır."], ["|AB|", "Dik çizgiler AB'nin uzunluğunu anlatır."], ["AB", "Tek başına yazılan bu gösterim AB doğrusu için kullanılır."]], ["Işının kaç tarafı kapalıdır?", "Köşeli ayraç yalnızca başlangıç noktasının yanına konur."], "Işın A noktasından başlar ve B yönünde sonsuza gider. Yalnız A tarafı kapalı yazılır: [AB."],
  [22, 2, "|CD| = 4 cm ise [CD] kaç milimetredir?", "40 mm", [["4 mm", "Santimetreyle milimetre aynı büyüklükte değildir."], ["400 mm", "1 cm 100 mm değil, 10 mm'dir."], ["14 mm", "10 eklenmez, 10 ile çarpılır."]], ["1 cm kaç mm'dir?", "4 tane 10 mm'yi topla."], "1 cm = 10 mm olduğundan 4 × 10 = 40 mm."]
]);
kitapla("m2", [
  ["26", "Piknikteki öğrenciler öğretmenlerine eşit uzaklıkta durunca hangi şekil oluşuyor? Önce tahmin et."],
  ["27", "Cetvelle bir noktaya eşit uzaklıkta bir sürü nokta koy. Noktalar çoğaldıkça çember belirir."],
  ["28", "Pergelle çizim ve çemberin elemanları burada. Merkezi, yarıçapı ve çapı göster."]
], [
  [26, 1, "Öğrenciler, ortadaki öğretmene eşit uzaklıkta duruyor. Öğretmenin yeri çemberin hangi elemanıdır?", "Merkezi", [["Çapı", "Çap, merkezden geçen bir doğru parçasıdır, tek nokta değildir."], ["Yarıçapı", "Yarıçap öğretmen ile bir öğrenci arasındaki uzaklıktır."], ["Kenarı", "Çemberin kenarı yoktur, eğri bir çizgidir."]], ["Bütün öğrencilere eşit uzaklıktaki nokta hangisi?", "Pergelin sivri ucunun durduğu yeri düşün."], "Çemberin bütün noktalarına eşit uzaklıktaki nokta merkezdir."],
  [28, 2, "Yarıçapı 6 cm olan çember çizeceksin. Pergeli kaç cm açarsın?", "6 cm", [["12 cm", "12 cm çaptır. Pergel yarıçap kadar açılır."], ["3 cm", "Yarıçapı yeniden ikiye bölmene gerek yok."], ["18 cm", "Pergel açıklığı üç katı değil, yarıçapın kendisidir."]], ["Pergelin bir ucu merkezde, öteki ucu çemberdedir.", "Merkez ile çember arasındaki uzaklığın adı yarıçaptır."], "Pergelin açıklığı yarıçapa eşittir: 6 cm."]
]);
kitapla("m3", [
  ["29-31", "Bir noktadan doğruya birçok doğru parçası çiz ve ölç. En kısası dik olandır."],
  ["45-46", "İki şeffaf kâğıda birer doğru çiz, üst üste koyup çevir. Oluşan açıları tabloya yaz."],
  ["47", "A4 kâğıdını ikiye katlayarak dik kesişen iki doğru modeli yap."],
  ["56", "İki paralel doğruyu üçüncü bir doğruyla kes. Eşit açıları aynı renge boya."]
], [
  [47, 2, "A4 kâğıdı önce kısa kenarlar, sonra uzun kenarlar çakışacak şekilde katlanıyor. İki kat izi nasıl kesişir?", "Dik kesişir", [["Kesişmez, paraleldir", "İzlerden biri enine, öteki boyuna gider; ortada buluşurlar."], ["Dar açıyla kesişir", "Katlarken kenarlar tam üst üste geldiği için açılar eşit olur."], ["Üst üste gelir", "Aynı yönde katlasaydık üst üste gelirdi."]], ["Kâğıdı gerçekten katla ve aç.", "Ortadaki dört açı birbirine eşittir."], "Dört eş açı oluşur. 360 ÷ 4 = 90 olduğundan izler dik kesişir."],
  [56, 3, "İki paralel doğruyu bir doğru kesiyor. Üstteki kesişimde bir açı 70° ise alttaki kesişimde hangi ölçüler görülür?", "70° ve 110°", [["Yalnız 70°", "Her kesişimde 70°'nin bütünleri olan açı da vardır."], ["70° ve 90°", "90° olması için kesenin dik gelmesi gerekirdi."], ["35° ve 145°", "Paralel doğrularda açılar yarıya inmez, aynı ölçüler tekrarlanır."]], ["Paralel doğrularda iki kesişim birbirinin kopyası gibidir.", "70°'nin yanındaki açı 180 − 70 derecedir."], "Kesen, paralel doğrularla aynı açıları yapar: 70° ve bütünleri 110°."]
]);
kitapla("m4", [
  ["40-41", "Tam açının 360 eş dilimi fikri ve açıölçerin kullanılışı burada anlatılır."],
  ["42-44", "Verilen ölçüye göre açı çiz, sonra bir açıyı ölçüp aynısını kopyala."],
  ["49-50", "Makas örneğinde ters ve komşu açıları bul."],
  ["53", "Komşu tümler ve komşu bütünler açılarda bilinmeyen ölçüyü hesapla."]
], [
  [53, 2, "Komşu bütünler iki açıdan biri 128° ise diğeri kaç derecedir?", "52°", [["62°", "Çıkarmayı kontrol et: 180 − 128."], ["232°", "Bütünler açıların toplamı 360° değil, 180°'dir."], ["128°", "Eşit olması için ikisinin de 90° olması gerekir."]], ["Bütünler açıların toplamı kaçtır?", "180'den 128'i çıkar."], "180 − 128 = 52. Diğer açı 52°'dir."],
  [40, 2, "Doğru mu, yanlış mı? “Açı ölçme birimi olan 1 derece, tam açının 360 eş diliminden biridir.”", "Doğru", [["Yanlış, 100 eş dilimden biridir", "Tam açı 100 değil, 360 eş dilime ayrılır."], ["Yanlış, 180 eş dilimden biridir", "180° doğru açıdır, yani tam açının yarısıdır."], ["Yanlış, 90 eş dilimden biridir", "90° dik açıdır, tam açının dörtte biridir."]], ["Bir tam dönüş kaç derecedir?", "Dört dik açıyı topla: 4 × 90."], "Bir tam dönüş 360°'dir; bunun 360 eş diliminden biri 1°'dir."]
]);
kitapla("m5", [
  ["57-59", "Kesişen doğrularla kapalı şekil oluştur. Kaç doğru kullandıysan çokgenin o kadar kenarı olur."],
  ["62-64", "Kenar, köşe, iç açı ve dış açıyı göster; çokgeni köşe harflerini sırayla okuyarak adlandır."],
  ["65-66", "Kenarları cetvelle, açıları açıölçerle ölç ve düzgün çokgenleri bul. Sonra bir süsleme çiz."],
  ["68-70", "Dörtgeni karşılıklı köşelerinden katla: kat izi köşegendir."]
], [
  [70, 3, "Doğru mu, yanlış mı? “Yedigenin 7 kenarı ve 7 köşesi vardır, bir köşesinden 4 köşegen çizilir.”", "Doğru", [["Yanlış, köşe sayısı 14'tür", "Çokgenlerde köşe sayısı kenar sayısına eşittir."], ["Yanlış, 7 köşegen çizilir", "Köşenin kendisine ve iki komşusuna köşegen çizilemez."], ["Yanlış, 5 köşegen çizilir", "7'den 3 çıkarılır: kendisi ve iki komşusu."]], ["Bir köşeden hangi köşelere köşegen çizilemez?", "7 − 3 işlemini yap."], "Köşenin kendisi ve iki komşusu dışında 7 − 3 = 4 köşe kalır."],
  [65, 2, "Bir dörtgenin bütün kenarları eşit ama açıları 60° ve 120°. Bu düzgün çokgen midir?", "Hayır, açıları eşit değil", [["Evet, kenarları eşit", "Düzgün çokgende açılar da eşit olmalıdır."], ["Evet, dört kenarı var", "Dört kenarlı olmak düzgün olmaya yetmez."], ["Hayır, kenarları eşit değil", "Soruda bütün kenarların eşit olduğu söyleniyor."]], ["Düzgün çokgenin iki koşulu vardır.", "Kenarlar eşit. Peki açılar?"], "Düzgün çokgende hem kenarlar hem açılar eşittir. Burada açılar farklıdır."]
]);
kitapla("m6", [
  ["70-71", "Üçgenleri açılarına göre ayır ve “İki dik açısı olan üçgen olur mu?” sorusunu tartış."],
  ["72-73", "Üçgenin köşelerini koparıp yan yana koy: 180° oluşur. Örnek 2'de üçüncü açıyı bul."],
  ["78-81", "Kesişen iki çemberin merkezlerini bir kesişim noktasıyla birleştir. Kenarlar yarıçaplardır."],
  ["85", "Çemberlerle kendi logonu tasarla."]
], [
  [79, 3, "Merkezleri arası 5 cm olan iki çemberin yarıçapları 3 cm ve 4 cm. Merkezler ile kesişim noktası birleşince nasıl bir üçgen oluşur?", "Çeşitkenar", [["Eşkenar", "Üç kenarın da eşit olması gerekirdi."], ["İkizkenar", "3, 4 ve 5 içinde birbirine eşit iki uzunluk yok."], ["Üçgen oluşmaz", "Çemberler kesişiyor, bu yüzden üçgen oluşur."]], ["Üçgenin iki kenarı yarıçaplardır.", "Kenarlar 3 cm, 4 cm ve 5 cm."], "Kenarların üçü de farklı olduğundan üçgen çeşitkenardır."],
  [73, 2, "Bir üçgenin iki iç açısı 90° ve 35°. Üçüncü açı kaç derecedir?", "55°", [["125°", "125° ilk iki açının toplamıdır. Bunu 180'den çıkar."], ["35°", "Toplam 160° olurdu. İç açılar toplamı 180°'dir."], ["65°", "Toplam 190° olurdu. İç açılar toplamı 180°'dir."]], ["Üç açının toplamı kaçtır?", "180 − 90 − 35 işlemini yap."], "90 + 35 = 125 ve 180 − 125 = 55."]
]);
kitapla("m7", [
  ["98-99", "Gezegenlerin Güneş'e uzaklığını basamak tablosuna yerleştir ve bölük bölük oku."],
  ["100-101", "Abaküsteki sayıyı yaz, sayıyı bölüklerine ayır."],
  ["102-104", "Basamak değerlerini topla. Sonunda hangi sayıya ulaştığına dikkat et."],
  ["106-107", "Karşılaştırmaya en büyük basamaktan başla."]
], [
  [101, 2, "56 204 718 sayısının binler bölüğünde hangi sayı vardır?", "204", [["718", "718 birler bölüğündedir."], ["56", "56 milyonlar bölüğündedir."], ["4", "4 yalnızca binler basamağındaki rakamdır; bölükte üç basamak vardır."]], ["Sayıyı sağdan üçerli gruplara ayır.", "Bölükler sağdan sola: birler, binler, milyonlar."], "56 | 204 | 718. Ortadaki grup binler bölüğüdür: 204."],
  [108, 3, "Abaküste 318 406 572 sayısı var. 318 406 872 olması için hangi çubuğa kaç boncuk eklenir?", "Yüzler çubuğuna 3 boncuk", [["Yüzler çubuğuna 300 boncuk", "Yüzler çubuğundaki her boncuk zaten 100 değerindedir."], ["Onlar çubuğuna 3 boncuk", "Onlara eklenen 3 boncuk sayıyı yalnızca 30 artırır."], ["Binler çubuğuna 3 boncuk", "Bu, sayıyı 3000 artırırdı."]], ["İki sayının hangi basamağı farklı?", "572 ile 872'yi karşılaştır."], "Fark 300'dür. Yüzler çubuğuna 3 boncuk eklenir."]
]);
kitapla("m8", [
  ["113-122", "Problemleri adım adım çöz: anla, plan yap, uygula, kontrol et."],
  ["118-119", "Verilmeyen sayıyı ters işlemle bul."],
  ["123-129", "Sıfırları kullanarak kısa yoldan çarp ve böl."],
  ["131-132", "Taksit ve teleferik problemlerinde kalanın ne anlama geldiğini düşün."]
], [
  [118, 2, "▢ + 3450 = 9000 ise ▢ kaçtır?", "5550", [["12 450", "Toplama yerine ters işlem olan çıkarmayı yapmalısın."], ["6550", "Çıkarırken onluk bozmayı kontrol et."], ["5450", "3450 + 5450 = 8900 eder, 100 eksik kalır."]], ["Toplamanın ters işlemi nedir?", "9000 − 3450 işlemini yap."], "9000 − 3450 = 5550. Sağlama: 5550 + 3450 = 9000."],
  [131, 3, "8750 TL'lik ürün, en fazla 800 TL'lik aylık taksitlerle ödenecek. En az kaç taksit gerekir?", "11", [["10", "10 taksitle en çok 8000 TL ödenir, 750 TL kalır."], ["9", "9 taksitle en çok 7200 TL ödenir."], ["12", "11 taksit yeterli; 12 en az sayı değildir."]], ["8750'yi 800'e böl ve kalana bak.", "Kalan para için bir taksit daha gerekir."], "8750 ÷ 800 = 10, kalan 750. Kalan için bir taksit daha: 11."]
]);
kitapla("m9", [
  ["142", "Çevresi aynı olan farklı dikdörtgenleri kareli kâğıda çiz."],
  ["143", "Çevresi 16 cm olan bütün dikdörtgenleri bul. Kenar toplamının 8 olduğunu fark et."],
  ["144", "Gözü kapalı bir sayı seç ve o çevrede dikdörtgen çiz. Tek sayılarda neden çizemediğini açıkla."]
], [
  [143, 3, "Kenarları doğal sayı, çevresi 20 cm olan kaç farklı dikdörtgen çizilir? (Kareler de sayılır.)", "5", [["10", "1 ile 9 ve 9 ile 1 aynı dikdörtgendir, iki kez sayılmaz."], ["4", "5 ile 5, yani kare de sayılır."], ["9", "Bir kenar 1'den 9'a kadar olabilir ama tekrarları çıkarmalısın."]], ["Bir uzun ve bir kısa kenarın toplamı 10'dur.", "Toplamı 10 olan sayı çiftlerini yaz."], "1-9, 2-8, 3-7, 4-6 ve 5-5: toplam 5 dikdörtgen."],
  [144, 2, "Kenarları doğal sayı olan dikdörtgenin çevresi neden 17 olamaz?", "Çevre hep çift sayı olur", [["17 çok küçük", "Çevresi 4 olan dikdörtgen bile vardır; sorun küçüklük değil."], ["17 asal sayı", "Asıl neden 17'nin tek olmasıdır; 15 de olmaz."], ["Çevre 4'ün katı olmalıdır", "Bu yalnızca karede böyledir; 3 ve 2 kenarlı dikdörtgende çevre 10'dur."]], ["Çevre = 2 × (iki kenarın toplamı).", "2 ile çarpılan bir doğal sayı nasıl olur?"], "İki kenarın toplamı 2 ile çarpıldığı için çevre daima çifttir."]
]);
kitapla("m10", [
  ["145", "Defter sayfasını kare, daire ve beşgen not kâğıtlarıyla kaplamayı düşün. Hangisi boşluk bırakmaz?"],
  ["146", "Alanı önce kareleri sayarak, sonra çarparak bul ve iki yolu karşılaştır."],
  ["147", "Alanı ve bir kenarı bilinen dikdörtgenin öteki kenarını bul."],
  ["149", "Birim karelerden yapılmış parçalarla dikdörtgenleri doldurma oyununu oyna."]
], [
  [145, 1, "Bir yüzeyi boşluk kalmadan ve üst üste gelmeden kaplamak için hangisi uygundur?", "Eş kareler", [["Eş daireler", "Dairelerin arasında boşluk kalır."], ["Eş düzgün beşgenler", "Düzgün beşgenler köşelerde tam oturmaz, boşluk kalır."], ["Farklı boyda daireler", "Boyları değişse de yuvarlak kenarlar arasında boşluk kalır."]], ["Banyodaki fayansları düşün.", "Kenarları tam yan yana gelen şekli seç."], "Kareler yan yana gelince arada boşluk kalmaz. Bu yüzden alanı birim karelerle ölçeriz."],
  [147, 2, "Alanı 45 cm² olan dikdörtgenin bir kenarı 9 cm. Öteki kenarı kaç cm'dir?", "5 cm", [["36 cm", "Çıkarma değil, bölme yapmalısın."], ["54 cm", "Toplama değil, bölme yapmalısın."], ["6 cm", "9 × 6 = 54 eder, 45 etmez."]], ["Alan = kısa kenar × uzun kenar.", "9 ile hangi sayının çarpımı 45'tir?"], "45 ÷ 9 = 5."]
]);
kitapla("m11", [
  ["150-151", "Alanı 24 m² olan farklı halılar çiz. Çevreyi de bilince tek bir halı kalır."],
  ["152-153", "İki tabloyu karşılaştır: alan aynıyken çevre, çevre aynıyken alan değişir."],
  ["154", "18 eş kare kes, farklı dikdörtgenler yap ve çevrelerini yaz."],
  ["163", "Çit maliyeti probleminde en ucuz pisti bul."]
], [
  [151, 3, "Alanı 40 m² ve çevresi 26 m olan halının kenarları hangisidir?", "5 m ve 8 m", [["4 m ve 10 m", "Alanı 40 m² ama çevresi 28 m olur."], ["2 m ve 20 m", "Alanı 40 m² ama çevresi 44 m olur."], ["6 m ve 7 m", "Çevresi 26 m ama alanı 42 m² olur."]], ["Çarpımı 40 olan çiftleri yaz.", "Bunlardan toplamı 13 olanı seç."], "5 × 8 = 40 ve 2 × (5 + 8) = 26."],
  [154, 2, "12 eş kareyle kaç farklı dikdörtgen yapılır? (Hepsi kullanılacak.)", "3", [["6", "1 ile 12 ve 12 ile 1 aynı dikdörtgendir."], ["2", "Bir çifti unuttun: 1-12, 2-6 ve 3-4."], ["12", "Karelerin sayısı değil, çarpımı 12 olan çiftlerin sayısı soruluyor."]], ["Çarpımı 12 olan sayı çiftlerini yaz.", "1, 2 ve 3 ile başla."], "1 × 12, 2 × 6 ve 3 × 4: üç dikdörtgen."]
]);

/* ---- Matematik, 2. kitap */
kitapla("m12", [
  ["17", "İndirim ve fiyat etiketlerindeki virgülü ve % sembolünü ara."],
  ["20-21", "Madenî paralarla çalış: 1 TL bütündür, 25 kuruş 0,25 TL'dir."],
  ["22-25", "Aynı modeli kesir ve ondalık gösterimle yaz, sonra oku."],
  ["28-29", "Kesir, ondalık ve yüzde gösterimlerinden denk olanları eşleştir."]
], [
  [20, 2, "5 kuruş, 1 TL'nin ondalık gösterimiyle nasıl yazılır?", "0,05 TL", [["0,5 TL", "0,5 TL 50 kuruştur."], ["0,005 TL", "Kuruş için virgülden sonra iki basamak yeter: yüzde 5."], ["5,00 TL", "5,00 TL beş tam liradır."]], ["1 TL kaç kuruştur?", "5 kuruş, 100 kuruşun 5'idir: 5/100."], "5 kuruş = 5/100 TL = 0,05 TL."],
  [28, 2, "%75 hangisine denktir?", "3/4", [["7/5", "7/5 bir bütünden büyüktür; %75 bütünden küçüktür."], ["1/75", "%75, 75'te bir değil, 100'de 75'tir."], ["7,5", "7,5 bütünden büyüktür. %75 = 0,75."]], ["%75'i paydası 100 olan kesirle yaz.", "75/100'ü 25 ile sadeleştir."], "75/100 = 3/4 = 0,75."]
]);
kitapla("m13", [
  ["34-35", "Kesirleri modelle ve sayı doğrusunda göster, tahminini kontrol et."],
  ["38", "“Adil mi?” etkinliğinde aynı sayıda dilim neden eşit pay olmayabilir, açıkla."],
  ["41-43", "Ondalık gösterimleri sayı doğrusunda karşılaştır. Market fiyatlarında ucuz olanı bul."],
  ["46", "Dallanmış ağaçta her cümleye doğru ya da yanlış de ve çıkışı bul."]
], [
  [38, 2, "Aynı boy iki pastadan biri 6, diğeri 12 eş dilime kesildi. Ayşe ilkinden 3, Can ikincisinden 3 dilim aldı. Paylar adil mi?", "Hayır, Ayşe daha çok aldı", [["Evet, ikisi de 3 dilim aldı", "Dilimlerin büyüklüğü farklı: 3/6 ve 3/12."], ["Hayır, Can daha çok aldı", "12 dilimli pastanın dilimleri daha küçüktür."], ["Bilinemez", "Pastalar aynı boyda olduğu için karşılaştırabiliriz."]], ["Payları kesirle yaz.", "3/6 yarım, 3/12 çeyrek demektir."], "3/6 = 1/2 ve 3/12 = 1/4. Ayşe'nin payı iki kat büyüktür."],
  [42, 2, "Aynı bal A markette 64,75 TL, B markette 64,8 TL. Hangisi ucuz?", "A market", [["B market", "64,8 = 64,80'dir ve 64,75'ten büyüktür."], ["İkisi eşit", "Onda birler basamağı farklı: 7 ve 8."], ["Karşılaştırılamaz", "Sonuna sıfır yazınca basamak sayıları eşitlenir ve karşılaştırılır."]], ["64,8'in sonuna bir sıfır yaz.", "64,75 ile 64,80'i karşılaştır."], "64,75 < 64,80 olduğundan A market daha ucuzdur."]
]);
kitapla("m14", [
  ["61", "Hazır veri kaynaklarının neler olabileceğini oku: kurum yayınları, haritalar, rekor kitapları."],
  ["62-63", "İpek'in araştırma sorusunu ölçütlere göre değerlendir."],
  ["66", "Kişisel bilgilerini korumak için uyarıları oku."],
  ["67-68", "Anket sorularını incele, sonra sen de küçük bir form hazırla."]
], [
  [66, 1, "Tanımadığın biri anket için adresini ve telefonunu istiyor. Ne yapmalısın?", "Paylaşmam, bir büyüğüme söylerim", [["Araştırma olduğu için yazarım", "Araştırmalar da kişisel bilgilerini gizli tutmak zorundadır."], ["Yalnız telefonumu veririm", "Telefon numarası da kişisel bilgidir."], ["Arkadaşımın bilgilerini veririm", "Başkasının bilgilerini paylaşmak da doğru değildir."]], ["Adres ve telefon nasıl bir bilgidir?", "Kişisel bilgiler tanımadıklarımızla paylaşılmaz."], "Kişisel bilgilerini paylaşma. Böyle bir istek gelirse güvendiğin bir büyüğe anlat."],
  [61, 2, "Ülkemizin nüfusunu öğrenmek için en uygun yol hangisidir?", "Resmî kurumun yayımladığı veriye bakmak", [["Sınıfta anket yapmak", "Sınıf, bütün ülkenin nüfusunu göstermez."], ["Tahmin etmek", "Tahmin bir veri kaynağı değildir."], ["Bir arkadaşa sormak", "Arkadaşının bilgisi güncel ve doğru olmayabilir."]], ["Bu veriyi tek başına toplayabilir misin?", "Hazır veri kaynaklarını düşün."], "Nüfus gibi büyük verilerde resmî kurumların hazır verilerini kullanırız."]
]);
kitapla("m15", [
  ["70-71", "Veri çoksa nokta grafiği yerine sütun grafiği daha kullanışlıdır."],
  ["72", "Çemberleri boya, her rengin kaçta kaç olduğunu yaz ve daire grafiği yap."],
  ["98", "Aynı veriyi gösteren grafikleri karşılaştır, en uygununu seç."],
  ["106-107", "Hatalı yorumları ve toplamı 100 olmayan daire grafiğini bul."]
], [
  [107, 3, "Bir daire grafiğinde dilimler %35, %30, %20, %15 ve %10 yazıyor. Bu grafik için ne söylenir?", "Hatalı, toplam %110", [["Doğru, beş dilim var", "Dilim sayısı değil, yüzdelerin toplamı önemlidir."], ["Hatalı, toplam %90", "Yeniden topla: 35 + 30 + 20 + 15 + 10."], ["Doğru, en büyüğü %35", "En büyük dilimin %35 olması grafiğin doğru olduğunu göstermez."]], ["Bütün dilimler birlikte yüzde kaç etmelidir?", "Yüzdeleri topla ve 100 ile karşılaştır."], "35 + 30 + 20 + 15 + 10 = 110. Bütün %100 olmalıdır, grafik hatalıdır."],
  [71, 2, "Grafiğe göre roman sayısı şiir sayısından kaç fazladır?", "25", [["45", "45 ikisinin toplamıdır. Burada fark soruluyor."], ["15", "Romandan masalı çıkardın: 35 − 20. Şiir sütununa bak."], ["10", "10 şiir sayısının kendisidir."]], ["Roman ve şiir sütunlarının değerlerini oku.", "Büyükten küçüğü çıkar."], "Roman 35, şiir 10: 35 − 10 = 25.", ["sutun", [["Masal", 20], ["Roman", 35], ["Şiir", 10]]]]
]);
kitapla("m16", [
  ["119-120", "Terazinin iki kefesine kütleleri dengeyi bozmadan yerleştir."],
  ["122", "İşlem yapmadan eşitlikleri incele: sayıların yeri değişince ne oluyor?"],
  ["126", "49 × 12 için üç çözüm yolunu karşılaştır, sana kolay geleni seç."],
  ["129-130", "Dikdörtgenin alanını parçalara ayırarak dağılma özelliğini gör."]
], [
  [126, 2, "39 × 15 işlemini zihinden yapmak için hangisi doğrudur?", "40 × 15 − 1 × 15", [["40 × 15 − 1", "Bir tane fazla 15 aldın; 1 değil 15 çıkarmalısın."], ["40 × 15 + 15", "39, 40'tan küçük; eklemek değil çıkarmak gerekir."], ["30 × 15 + 9", "9 da 15 ile çarpılmalıdır."]], ["39 = 40 − 1 diye düşün.", "Hem 40 hem 1, 15 ile çarpılır."], "(40 − 1) × 15 = 600 − 15 = 585."],
  [122, 2, "17 + 6 = 6 + 17 eşitliği hangi özelliği gösterir?", "Toplamada değişme", [["Toplamada birleşme", "Birleşmede üç sayı ve parantez vardır."], ["Dağılma", "Dağılmada hem çarpma hem toplama bulunur."], ["Çarpmada değişme", "Eşitlikte çarpma işlemi yok."]], ["Eşitliğin iki yanında ne farklı?", "Yalnızca sayıların yeri değişmiş."], "Toplanan sayıların yeri değişince sonuç değişmez. Buna değişme özelliği denir."]
]);
kitapla("m17", [
  ["131-132", "Panodaki not kâğıtlarıyla kareyi, toplardan yapılmış küple küpü gör."],
  ["134", "Problemi tek satırlık bir sayı cümlesiyle yazmayı dene."],
  ["135", "Üslü, parantezli işlemleri sıraya dikkat ederek çöz."],
  ["136-137", "İşlem karesi bulmacasını tamamla."]
], [
  [134, 3, "60 bardağın 15'i kırıldı. Kalanlar 5'erli paketlendi. Paket sayısını hangi sayı cümlesi verir?", "(60 − 15) ÷ 5", [["60 − 15 ÷ 5", "Parantez olmazsa önce 15 ÷ 5 yapılır; bu durum problemi anlatmaz."], ["60 ÷ 5 − 15", "Kırılanlar bardak sayısıdır; paket sayısından çıkarılmaz."], ["(60 + 15) ÷ 5", "Kırılanlar eklenmez, çıkarılır."]], ["Önce hangi işlem yapılmalı?", "Önce yapılacak işlemi paranteze al."], "Önce kalan bardaklar: 60 − 15 = 45. Sonra 45 ÷ 5 = 9 paket."],
  [135, 3, "6² − 24 ÷ 4 işleminin sonucu kaçtır?", "30", [["3", "Bölme bitmeden çıkarma yapılmış olabilir. Önce 6², sonra 24 ÷ 4."], ["42", "Bölümü ekledin; işlem çıkarma."], ["6", "6² = 12 değil, 6 × 6 = 36'dır."]], ["Önce üslü ifadeyi hesapla.", "Sonra bölme, en son çıkarma."], "6² = 36, 24 ÷ 4 = 6 ve 36 − 6 = 30."]
]);
kitapla("m18", [
  ["139-141", "Kumbara tablosunu doldur, gün sayısı ile para arasındaki ilişkiyi bul."],
  ["143", "Dört öğrencinin örüntüsünü incele. Hangilerinde fark sabit, hangilerinde değil?"],
  ["144-145", "Çubuk ve üçgenlerle şekil örüntüsü kur."],
  ["149-157", "Algoritma ve akış şeması: ayran yapımından bölme işlemine adımları sırala."]
], [
  [139, 2, "Kumbaraya her gün 20 TL atılıyor. 40 gün sonunda kaç TL olur?", "800 TL", [["60 TL", "40 ile 20 toplanmaz, çarpılır."], ["80 TL", "Bir sıfır eksik: 40 × 20."], ["820 TL", "41 günün parasını buldun."]], ["1. gün 20, 2. gün 40, 3. gün 60.", "Gün sayısını 20 ile çarp."], "40 × 20 = 800 TL."],
  [150, 2, "Ayran yaparken adımların sırası neden önemlidir?", "Bazı adımlar öncekinin sonucunu kullanır", [["Sıra hiç önemli değildir", "Bardağa koymadan karıştıramazsın; bazı adımların yeri değişmez."], ["Her algoritma 5 adımdır", "Algoritmaların adım sayısı değişebilir."], ["Yalnızca bilgisayar sırayla çalışır", "Yemek tarifi gibi günlük işler de adım adım yapılır."]], ["Yoğurt konmadan karıştırma adımı yapılabilir mi?", "Bir adım bitmeden diğerine geçilemeyen yerleri düşün."], "Algoritmada adımlar belli bir sıradadır. Bir adım çoğu zaman öncekinin sonucuna dayanır."]
]);
kitapla("m19", [
  ["167", "“Mümkün mü?” sorusunu olaylara sor, nedenini söyle."],
  ["168-169", "Çarkların ve günlük olayların olasılığını kesir ya da yüzdeyle tahmin et."],
  ["170-171", "Olayları olasılık spektrumunda işaretle: 0 imkânsız, 1 kesin."],
  ["172-174", "Renkli toplar ve misketlerle olasılığa uygun boyama yap."]
], [
  [170, 2, "Olasılık spektrumunda 1/2 noktası hangi olaya uyar?", "Madenî paranın tura gelmesi", [["Doğum gününün 30 Şubat olması", "30 Şubat yoktur; olasılığı 0'dır."], ["Salıdan sonra çarşamba gelmesi", "Bu kesin olaydır; olasılığı 1'dir."], ["6 yüzlü zarın 7 gelmesi", "Zarda 7 yoktur; bu olay imkânsızdır."]], ["Olma ve olmama ihtimali eşit olan olayı ara.", "İki sonucu olan bir şey düşün."], "Yazı ve turanın olasılığı eşittir: 1/2, yani %50."],
  [174, 2, "10 özdeş misketten mavi çekme olasılığı %30 olsun isteniyor. Kaç misket maviye boyanmalı?", "3", [["30", "Kavanozda yalnızca 10 misket var."], ["7", "7 misket öteki renklerin sayısıdır."], ["10", "Hepsi mavi olursa olasılık %100 olur."]], ["%30'u kesirle yaz.", "30/100 = 3/10."], "%30 = 3/10. 10 misketin 3'ü mavi olmalıdır."]
]);

/* ---- Fen Bilimleri, 1. kitap */
kitapla("f1", [
  ["21", "Kâğıtları katlayıp Güneş Günlüğü hazırla, öğrendiklerini günlüğe yaz."],
  ["22", "Güneş yüzeyindeki koyu bölgelerin ne olabileceğini tahmin et."],
  ["23", "Biri yakında, biri uzakta iki topla görünen boyut deneyini yap."],
  ["25", "Doğru ve yanlış oklarını izleyip çıkışı bul."]
], [
  [23, 2, "Büyük topu uzağa, küçük topu yakına koyunca büyük top küçük görünüyor. Bu deney neyi açıklar?", "Güneş'in uzak olduğu için küçük göründüğünü", [["Güneş'in Ay'dan küçük olduğunu", "Güneş çok daha büyüktür; yalnızca çok uzaktır."], ["Güneş'in döndüğünü", "Dönmeyi güneş lekelerinin yer değiştirmesinden anlarız."], ["Güneş'in sıcak olduğunu", "Deney uzaklık ve boyutla ilgilidir, sıcaklıkla değil."]], ["Büyük top gerçekte küçüldü mü?", "Uzaklık arttıkça görünen boyut nasıl değişir?"], "Uzaktaki cisimler olduklarından küçük görünür. Güneş çok büyük ama çok uzaktadır."],
  [25, 2, "Yanlış olan ifade hangisidir?", "Güneş'in çekirdeği yüzeyinden soğuktur", [["Güneş küreye benzer", "Bu ifade doğru, yanlış olanı arıyoruz."], ["Güneş gazlardan oluşur", "Bu ifade doğru, yanlış olanı arıyoruz."], ["Güneş kendi ekseni etrafında döner", "Bu ifade doğru, yanlış olanı arıyoruz."]], ["Enerji Güneş'in hangi bölümünde üretilir?", "En sıcak bölümün neresi olduğunu düşün."], "Güneş'in en sıcak yeri çekirdeğidir. Bu yüzden ifade yanlıştır."]
]);
kitapla("f2", [
  ["28", "Güvenli bir yerden Ay'ı gözlemle ve çiz."],
  ["30", "Üç arkadaşla Dünya, Ay ve gözlemci ol; Ay'ın hep aynı yüzünü nasıl gösterdiğini canlandır."],
  ["33", "Kaya, toz ve kraterlerin nasıl oluştuğunu oku."],
  ["34", "Bulmacada tanımlardan kavramları bul."]
], [
  [34, 1, "Bulmaca: “Gök taşlarının Ay yüzeyinde açtığı çukur.”", "Krater", [["Vadi", "Vadi iki yükselti arasındaki uzun çukurluktur."], ["Evre", "Evre, Ay'ın aydınlık görünen bölümünün değişmesidir."], ["Leke", "Leke Güneş yüzeyindeki koyu bölgeler için kullanılır."]], ["6 harfli bir sözcük.", "K ile başlar, R ile biter."], "Gök taşlarının çarpmasıyla oluşan çukurlara krater denir."],
  [33, 2, "Ay yüzeyindeki kayaların zamanla parçalanıp toz olmasını hangisi hızlandırır?", "Gündüz çok ısınıp gece çok soğuma", [["Yağmur ve rüzgâr", "Ay'da hava olayları görülmez."], ["Bitki kökleri", "Ay'da bitki yoktur."], ["Deniz dalgaları", "Ay yüzeyinde deniz suyu yoktur."]], ["Ay'da sıcaklık gece ve gündüz nasıl değişir?", "Isınıp soğuyan kayalar çatlar."], "Gece gündüz arasındaki büyük sıcaklık farkı kayaları çatlatır ve parçalar."]
]);
kitapla("f3", [
  ["35", "Bayrağımızdaki Ay'ın şekli hangi evreye benziyor, düşün."],
  ["36", "Ay'ı düzenli gözle ve aydınlık bölümünü çiz."],
  ["40", "Bir tarihteki görünüme bakarak sonraki haftaları tahmin et."],
  ["41", "Topla ve fenerle evre modeli tasarla."]
], [
  [40, 3, "5 Mart'ta ilk dördün görüldü. 19 Mart dolaylarında hangi evre beklenir?", "Son dördün", [["Yeni ay", "Yeni ay için bir hafta daha geçmelidir."], ["Dolunay", "Dolunay yaklaşık bir hafta sonra, 12 Mart dolayındadır."], ["İlk dördün", "Aynı evre yaklaşık 29 gün sonra tekrarlanır."]], ["Ana evreler arası yaklaşık bir haftadır.", "5'ten 19'a iki hafta geçer."], "İlk dördün, bir hafta sonra dolunay, bir hafta daha sonra son dördün."],
  [43, 2, "Ay'ın evreleri Ay'ın hangi hareketiyle ilgilidir?", "Dünya çevresinde dolanması", [["Yalnız kendi ekseninde dönmesi", "Bu hareket evreleri değil, aynı yüzü görmemizi açıklamaya yardım eder."], ["Dünya'dan uzaklaşması", "Evreler uzaklık değişiminden oluşmaz."], ["Dünya'nın gölgesine girmesi", "Bu, Ay tutulmasıdır. Evreler her ay görülür."]], ["Evreler yaklaşık bir ayda tamamlanır.", "Ay bir ayda hangi hareketi tamamlar?"], "Ay Dünya'nın çevresinde dolanırken aydınlık yüzünü farklı açılardan görürüz."]
]);
kitapla("f4", [
  ["45", "Farklı boyda toplarla Güneş, Dünya ve Ay modeli tasarla; hareketleri oklarla göster."],
  ["46", "Kendini değerlendirme formunu doldur."],
  ["48", "Cümleleri doğru ya da yanlış diye işaretle."],
  ["49", "Kavramları ilgili cümlelerle eşleştir. Bir cümle birden çok kavrama uyabilir."]
], [
  [49, 3, "“Kendi ekseni etrafında döner.” ifadesi hangileri için geçerlidir?", "Güneş, Dünya ve Ay", [["Yalnız Dünya", "Güneş ve Ay da kendi ekseni etrafında döner."], ["Dünya ve Ay", "Güneş de döner; lekelerin yer değiştirmesi bunu gösterir."], ["Güneş ve Dünya", "Ay da kendi ekseni etrafında döner."]], ["Güneş lekeleri neden yer değiştiriyordu?", "Üçünü de tek tek düşün."], "Güneş, Dünya ve Ay'ın üçü de kendi ekseni etrafında döner."],
  [45, 2, "Modelde Güneş, Dünya ve Ay için hangi toplar sırayla uygundur?", "Büyük, küçük, daha küçük", [["Küçük, büyük, daha büyük", "Güneş üçünün en büyüğüdür."], ["Üçü eşit", "Üçünün büyüklükleri çok farklıdır."], ["Büyük, daha küçük, küçük", "Ay, Dünya'dan küçüktür."]], ["Hangisi en büyük?", "Dünya mı büyük, Ay mı?"], "Büyükten küçüğe sıralama Güneş, Dünya, Ay'dır."]
]);
kitapla("f5", [
  ["61", "Su dolu bir ve iki şişeyi dinamometreyle ölç, sonuçları karşılaştır."],
  ["62", "İki farklı dinamometreyle aynı cismi ölç."],
  ["64-65", "Dört dinamometreden uygununu seç; 10 bölmeli dinamometreleri oku."],
  ["66-67", "Kendi dinamometreni tasarla, dene ve geliştir."]
], [
  [64, 3, "K 200 N, L 80 N, M 10 N, N 30 N ölçebiliyor. 6 N'luk kuvveti en hassas hangisi ölçer?", "M", [["K", "200 N'luk dinamometrede 6 N çok az görünür."], ["L", "80 N'luk dinamometrenin bölmeleri 6 N için kabadır."], ["N", "30 N ölçer ama daha hassas bir seçenek var."]], ["Ölçüm sınırı 6 N'dan büyük olmalı.", "Bunların içinde sınırı en küçük olanı seç."], "M, 6 N'u ölçebilen dinamometrelerin en hassasıdır."],
  [64, 3, "Yay cinsleri aynı olan 120 N, 60 N, 20 N ve 8 N'luk dinamometrelerin hangisinde yay en kalındır?", "120 N", [["8 N", "İnce yay küçük kuvvetleri ölçer."], ["20 N", "Daha büyük kuvvet ölçenlerin yayı daha kalındır."], ["60 N", "120 N ölçen dinamometrenin yayı daha da kalındır."]], ["Kalın yay kolay mı uzar, zor mu?", "Büyük kuvvete dayanan yayı düşün."], "Yay kalınlaştıkça ölçebildiği en büyük kuvvet artar. En kalın yay 120 N'luktadır."]
]);
kitapla("f6", [
  ["71", "Kitabı poşete koy; terazi ile kütlesini, dinamometre ile ağırlığını ölç."],
  ["72", "Dünya'nın şekli ile yer çekimi arasındaki ilişkiyi oku."],
  ["73-74", "Farklı yerlerde kütlenin ve ağırlığın nasıl değiştiğini tabloya yaz."],
  ["76", "Panodaki cümleleri kütle ve ağırlık diye iki gruba ayır."]
], [
  [73, 2, "Bir cisim Ekvator'dan kutba götürülüyor. Ne değişir?", "Ağırlığı artar, kütlesi değişmez", [["Kütlesi artar, ağırlığı değişmez", "Kütle madde miktarıdır, yerle değişmez."], ["İkisi de artar", "Kütle değişmez; yalnız ağırlık değişir."], ["İkisi de değişmez", "Kutuplar Dünya'nın merkezine daha yakındır, yer çekimi biraz daha fazladır."]], ["Dünya'nın merkezine hangisi daha yakın?", "Yer çekimi değişince hangi büyüklük etkilenir?"], "Kutuplarda yer çekimi biraz daha fazladır. Ağırlık artar, kütle aynı kalır."],
  [76, 2, "Hangi ifade kütle ile ilgilidir?", "Eşit kollu terazi ile ölçülür", [["Birimi newtondur", "Newton kuvvet, yani ağırlık birimidir."], ["Dinamometre ile ölçülür", "Dinamometre ağırlığı ölçer."], ["Ay'da Dünya'dakinden azdır", "Ay'da azalan ağırlıktır, kütle değişmez."]], ["Pazarda kilogramı ne ile ölçeriz?", "Yerine göre değişmeyen büyüklüğü düşün."], "Kütle eşit kollu terazi ile ölçülür ve her yerde aynıdır."]
]);
kitapla("f7", [
  ["80", "Oyuncak arabayı kum, pamuk gibi yüzeylerde bırak ve aldığı yolu ölç."],
  ["81", "Düz ve buruşturulmuş kartonu bırak, havanın etkisini gör."],
  ["83", "Kitabı önce sırada, sonra kalemlerin üstünde çek."],
  ["84", "Balık kılçığında olumlu ve olumsuz, artırma ve azaltma örneklerini yerleştir."]
], [
  [84, 2, "Sürtünmenin olumsuz etkisi hangisidir?", "Ayakkabı tabanının eskimesi", [["Kalemin kâğıda yazması", "Yazabilmemiz sürtünmenin olumlu etkisidir."], ["Arabanın durabilmesi", "Fren yapabilmek sürtünmenin olumlu etkisidir."], ["Yolda kaymadan yürümek", "Kaymamak sürtünmenin olumlu etkisidir."]], ["Hangisi bize zarar veya masraf çıkarır?", "Sürtünen yüzeyler zamanla ne olur?"], "Sürtünme yüzeyleri aşındırır. Ayakkabının eskimesi olumsuz bir etkidir."],
  [83, 2, "Kitabın altına yuvarlak kalemler konunca kitap daha kolay çekiliyor. Neden?", "Sürtünme kuvveti azalır", [["Kitabın kütlesi azalır", "Kitap aynı kitaptır, kütlesi değişmez."], ["Yer çekimi yok olur", "Yer çekimi yine vardır."], ["Sürtünme kuvveti artar", "Artsaydı kitabı çekmek zorlaşırdı."]], ["Kitap artık kayıyor mu, yuvarlanıyor mu?", "Valiz tekerleklerini düşün."], "Yuvarlanan kalemler sürtünmeyi azaltır. Tekerlek de böyle işe yarar."]
]);
kitapla("f8", [
  ["101", "Öğretmeninle mikroskopta soğan zarını incele ve gördüğünü çiz."],
  ["102", "Ağız içi epitel hücresi hayvan hücresi örneğidir. Soğan zarıyla karşılaştır."],
  ["106-107", "Bitki ve hayvan hücresini karşılaştır; hücreyi günlük hayattan bir yere benzet."],
  ["108-110", "Üç boyutlu model yap, organellerin görevlerini tabloya yaz."]
], [
  [107, 2, "Hücreyi bir okula benzetirsek müdür odası hangi yapıya karşılık gelir?", "Çekirdek", [["Hücre zarı", "Zar, giriş çıkışı denetleyen okul kapısına benzer."], ["Mitokondri", "Mitokondri enerji sağlayan kazan dairesine benzer."], ["Koful", "Koful eşyaların saklandığı depoya benzer."]], ["Müdür okulda ne yapar?", "Hücreyi yöneten yapıyı hatırla."], "Çekirdek hücrenin yönetim merkezidir."],
  [102, 2, "Mikroskopta görülen hücrede hücre duvarı yok. Bu örnek hangisi olabilir?", "Ağız içi epitel hücresi", [["Soğan zarı hücresi", "Soğan bir bitkidir, hücre duvarı görülür."], ["Yaprak hücresi", "Yaprak bitki organıdır, hücre duvarı vardır."], ["Domates hücresi", "Domates bitkidir, hücre duvarı bulunur."]], ["Hücre duvarı hangi canlılarda vardır?", "Bitki olmayan örneği seç."], "Hücre duvarı bitki hücresinde bulunur. Ağız içi hücresinde bulunmaz."]
]);
kitapla("f9", [
  ["111", "Organizmaya yolculuğu anlatan kısa bir gösteri hazırla."],
  ["112", "Ev, mahalle, ilçe, il sıralamasıyla hücreden organizmaya sıralamayı eşleştir."],
  ["114", "Kavramları basitten karmaşığa diz ve bir hikâye yaz."],
  ["115", "Labirentteki robotu bitişe götür, geçtiği yapıların görevlerini yaz."]
], [
  [112, 2, "Hücreyi eve, dokuyu mahalleye, organı ilçeye benzetirsek il neye karşılık gelir?", "Sisteme", [["Organizmaya", "Organizma en üst basamaktır, ülkeye karşılık gelir."], ["Çekirdeğe", "Çekirdek hücrenin içindedir, evden küçüktür."], ["Dokuya", "Doku zaten mahalleye karşılık geldi."]], ["Hücre, doku, organ; sırada ne var?", "Benzer görevli organlar birleşince ne oluşur?"], "Organlar birleşerek sistemi oluşturur. Ülke de organizmaya benzer."],
  [114, 1, "Basitten karmaşığa dizerken ikinci sıraya hangisi yazılır?", "Doku", [["Organ", "Organ üçüncü sıradadır."], ["Hücre", "Hücre en basit birimdir, ilk sıradadır."], ["Sistem", "Sistem dördüncü sıradadır."]], ["İlk sırada hücre var.", "Benzer hücreler birleşince ne olur?"], "Hücre, doku, organ, sistem, organizma."]
]);
kitapla("f10", [
  ["117", "Kaptanın komutlarını yap, hangi hareketi hangi yapının sağladığını düşün."],
  ["124", "Kapı menteşesi ile eklemi karşılaştır."],
  ["126", "Kartondan iskelet kukla yap, oynar yerleri belirle."],
  ["129-130", "Merih'in hikâyesini oku ve sağlıklı alışkanlıkları listele."]
], [
  [124, 2, "Kapı menteşesi destek ve hareket sistemindeki hangi yapıya benzer?", "Eklem", [["Kas", "Kas kasılıp gevşeyerek hareketi sağlar; bağlantı yeri değildir."], ["Kemik", "Kemik kapının kendisi gibi serttir."], ["Kıkırdak", "Kıkırdak kemik uçlarını korur; bağlantı yeri değildir."]], ["Menteşe iki parçayı birbirine bağlar ve döndürür.", "Kemikleri birbirine bağlayan yeri düşün."], "Eklem, menteşe gibi iki parçayı bağlar ve hareket etmesini sağlar."],
  [134, 1, "Hangisi destek ve hareket sistemine zarar verir?", "Saatlerce kambur oturmak", [["Düzenli yürüyüş", "Yürüyüş kasları ve kemikleri güçlendirir."], ["Süt ve yoğurt tüketmek", "Bunlardaki kalsiyum kemiklere iyi gelir."], ["Çantayı iki omza takmak", "Yük eşit dağılır, omurga korunur."]], ["Omurganın duruşunu düşün.", "Hangisi uzun süre hareketsizlik demek?"], "Kötü duruş ve hareketsizlik omurgaya ve kaslara zarar verir."]
]);

/* ---- Fen Bilimleri, 2. kitap */
kitapla("f11", [
  ["17", "Düz ve bükülmüş boruyla ışık kaynağına bak. Hangisinde görüyorsun?"],
  ["18", "Karanlık kutunun fotoğraf makinesinin atası olduğunu oku."],
  ["19-20", "Karanlıkta ışığın yolunu izle; delikli kutudan her yöne yayıldığını gör."],
  ["22-23", "Işınları cetvelle çiz. Hangi düzenekte mum alevi görünür, bul."]
], [
  [17, 1, "Bükülmüş borudan bakınca lamba neden görünmez?", "Işık doğrusal yayılır", [["Boru ışığı söndürür", "Lamba yanmaya devam eder."], ["Işık çok yavaştır", "Sorun hız değil, izlediği yoldur."], ["Lamba uzaktadır", "Aynı uzaklıkta düz borudan görünür."]], ["Işık köşeyi dönebilir mi?", "Düz boruda neden görebildiğini düşün."], "Işık düz bir yol izler, borunun kıvrımını dönemez."],
  [18, 2, "Karanlık kutuda cismin görüntüsü nasıl oluşur?", "Baş aşağı", [["Düz", "Yukarıdan gelen ışık delikten geçip aşağıya düşer."], ["Hiç oluşmaz", "Delikten geçen ışık karşı yüzeyde görüntü oluşturur."], ["Yalnız gölge olarak", "Oluşan şey gölge değil, cismin ters görüntüsüdür."]], ["Cismin tepesinden çıkan ışını delikten geçir.", "Işın düz gidince karşıda aşağıya mı, yukarıya mı düşer?"], "Işık doğrusal gittiği için üstten gelen alta, alttan gelen üste düşer. Görüntü terstir."]
]);
kitapla("f12", [
  ["26", "Cam, yağlı kâğıt, folyo gibi maddelere fener tut ve sonucu yaz."],
  ["27-28", "Maddeleri saydam, yarı saydam ve opak diye grupla ve etiketle."],
  ["32", "K, L, M kutularının içinde hangi madde olabilir, ışığa bakarak karar ver."],
  ["33", "Boş kavram haritasını tamamla."]
], [
  [32, 2, "İki yanında delik olan kutudan ışığın yalnız bir kısmı geçiyor. Kutunun içinde hangisi olabilir?", "Yağlı kâğıt", [["Pencere camı", "Saydam cam ışığın çoğunu geçirir."], ["Alüminyum folyo", "Folyo ışığı geçirmez."], ["Tahta parçası", "Tahta opaktır, ışık geçmez."]], ["Işığın bir kısmını geçiren maddeye ne denir?", "Yarı saydam olanı seç."], "Yağlı kâğıt yarı saydamdır, ışığın bir kısmını geçirir."],
  [28, 1, "Hangi grubun tamamı saydamdır?", "Gözlük camı, temiz su, hava", [["Kitap, tahta, duvar", "Bunların hepsi opaktır."], ["Buzlu cam, yağlı kâğıt, tül", "Bunlar ışığın bir kısmını geçirir."], ["Hava, taş, su", "Taş opaktır."]], ["Arkasını net gösterenleri ara.", "Gruptaki her maddeyi tek tek kontrol et."], "Gözlük camı, temiz su ve hava ışığın çoğunu geçirir."]
]);
kitapla("f13", [
  ["35", "Tangram parçalarıyla figür yap ve gölgesini oluştur."],
  ["36", "Işınları cetvelle çizip gölgenin sınırlarını bul."],
  ["37", "Figürü fenere yaklaştırıp uzaklaştır, gölge boyunu ölç."],
  ["43", "K ve L cisimlerinin ekrandaki gölgelerini çiz."]
], [
  [43, 3, "Aynı boy K ve L cisimlerinden K ışık kaynağına daha yakın. Ekrandaki gölgeler için ne söylenir?", "K'nin gölgesi daha büyüktür", [["L'nin gölgesi daha büyüktür", "Kaynağa yakın cismin gölgesi büyük olur."], ["Gölgeler eşittir", "Eşit olması için kaynağa uzaklıkları da aynı olmalı."], ["K'nin gölgesi oluşmaz", "K opaksa gölgesi oluşur."]], ["Elini fenere yaklaştırınca duvarda ne olur?", "Yakın cisim ışığın daha çoğunu keser."], "Işık kaynağına yakın cismin gölgesi daha büyük olur."],
  [36, 2, "Gölge çizerken neden cetvel kullanırız?", "Işık doğrusal yayıldığı için", [["Gölge hep kare olduğu için", "Gölgenin şekli cisme benzer, hep kare değildir."], ["Işık eğri gittiği için", "Işık eğri değil, doğrusal gider."], ["Cisim saydam olduğu için", "Tam gölge opak cisimlerde oluşur."]], ["Işınlar nasıl çizgilerle gösterilir?", "Cetvelle ne tür çizgi çizilir?"], "Işınlar düz çizgidir. Kaynaktan cismin kenarlarına cetvelle çizip ekrana uzatırız."]
]);
kitapla("f14", [
  ["55", "Pinpon toplarıyla katı, sıvı ve gaz taneciklerini modelle."],
  ["56", "Taş, su ve hava dolu üç şırıngayı sıkıştırmayı dene."],
  ["60-61", "Taneciklerin hareketini tartış, çevrendeki maddeleri etiketle."],
  ["63", "Görsellerdeki maddeleri tanecik özelliklerine göre grupla."]
], [
  [56, 2, "A şırıngasında taş, B'de su, C'de hava var. Ucu kapalıyken hangisinin pistonu belirgin biçimde ilerler?", "Yalnız C", [["Yalnız A", "Taşın tanecikleri çok yakındır, sıkışmaz."], ["B ve C", "Su neredeyse sıkışmaz."], ["Hepsi", "Katı ve sıvı belirgin biçimde sıkışmaz."]], ["Hangi hâlde tanecikler arası boşluk çoktur?", "Gazı ara."], "Gaz tanecikleri arasında büyük boşluk olduğu için hava sıkışır."],
  [63, 3, "Hangi grubun tanecikleri titreşimle birlikte öteleme hareketi de yapar?", "Süt ve su buharı", [["Taş ve odun", "Katı tanecikleri yalnız titreşir."], ["Süt ve taş", "Taş katıdır; tanecikleri öteleme yapmaz."], ["Odun ve helyum", "Odun katıdır; tanecikleri öteleme yapmaz."]], ["Katılar dışındakileri bul.", "Sıvı ve gaz tanecikleri yer değiştirir."], "Sıvı ve gaz tanecikleri yer değiştirir. Süt sıvı, su buharı gazdır."]
]);
kitapla("f15", [
  ["65", "Karikatürde kim doğru söylüyor? Isı ve sıcaklık sözcüklerine dikkat et."],
  ["66", "Sınıfın ve bahçenin sıcaklığını ölçüp tabloya yaz."],
  ["70", "Ilık ve soğuk suyu karıştırmadan önce tahmin et, sonra ölç ve açıkla."],
  ["72", "K, L ve M kapları için dallanmış ağacı izle."]
], [
  [72, 3, "20 °C ve 70 °C'deki su karıştırılıyor. Son sıcaklık için hangisi doğrudur?", "20 °C ile 70 °C arasındadır", [["90 °C'dir", "Sıcaklıklar toplanmaz."], ["70 °C'den fazladır", "Karışım en sıcak sudan daha sıcak olamaz."], ["20 °C'den azdır", "Soğuk su ısı alır, ısınır."]], ["Sıcak su ısı verir, soğuk su ısı alır.", "Biri soğur, biri ısınır; nerede buluşurlar?"], "Isı alışverişi sıcaklıklar eşitlenene kadar sürer. Son sıcaklık ikisinin arasındadır."],
  [69, 2, "Hangi cümlede sözcük doğru kullanılmıştır?", "Bugün havanın sıcaklığı 30 °C", [["Bugün havanın ısısı 30 °C", "°C ile sıcaklık belirtilir, ısı değil."], ["Termometre ısıyı ölçer", "Termometre sıcaklığı ölçer."], ["Hastanın ısısı 38 °C", "Doğrusu: vücut sıcaklığı 38 °C."]], ["°C hangi kavramın birimidir?", "Termometre neyi ölçer?"], "°C sıcaklık birimidir. Isının birimi joule ya da kaloridir."]
]);
kitapla("f16", [
  ["76-77", "Öğretmenin mum ve su deneyini yaparken önce tahmin et, sonra gözle ve açıkla."],
  ["78", "Buzun erimesi ve suyun donması deneyinde hangi dakikada ne olduğunu bul."],
  ["80", "Hâl değişimleri için oklu bir akış şeması çiz."],
  ["84", "Günlük olayları hâl değişimleriyle eşleştir, ısı alanları ve verenleri ayır."]
], [
  [84, 2, "Kolonya sürünce elin serinler. Neden?", "Kolonya buharlaşırken elinden ısı alır", [["Kolonya eline ısı verir", "Isı verseydi elin ısınırdı."], ["Kolonya donar", "Kolonya donmuyor, uçup gidiyor."], ["Kolonya yoğuşur", "Yoğuşma gazın sıvı olmasıdır; burada tersi olur."]], ["Kolonya bir süre sonra nereye gider?", "Buharlaşma ısı alarak mı olur, vererek mi?"], "Buharlaşan kolonya ısıyı elinden alır, bu yüzden serinlersin."],
  [79, 2, "Hangi hâl değişimi ısı verilerek gerçekleşir?", "Donma", [["Erime", "Erirken madde ısı alır."], ["Buharlaşma", "Buharlaşırken madde ısı alır."], ["Süblimleşme", "Katıdan gaza geçerken madde ısı alır."]], ["Madde soğuyunca ne olur?", "Su buzlukta hangi hâle geçer?"], "Donarken madde çevreye ısı verir."]
]);
kitapla("f17", [
  ["87", "Ütü, bakır kap, saklama kabı gibi ürünleri iletken ve yalıtkan diye ayır."],
  ["88", "Donan su borularının hikâyesinde borunun cinsini düşün."],
  ["91", "Dondurmanın erimeden nasıl taşınacağını tartış."],
  ["93-94", "İklime uygun, enerji dostu bir ev tasarla ve geliştir."]
], [
  [91, 2, "Dondurmayı eve erimeden götürmek için hangisi en uygundur?", "Köpük kutu", [["Metal kutu", "Metal ısıyı hızla iletir, dondurma çabuk erir."], ["Alüminyum tepsi", "Alüminyum iyi bir ısı iletkenidir."], ["Bakır tencere", "Bakır ısıyı çok iyi iletir."]], ["Isının içeri girmesini yavaşlatan maddeyi ara.", "Yalıtkan olanı seç."], "Köpük ısı yalıtkanıdır, dışarıdan ısı girişini yavaşlatır."],
  [92, 3, "Kalın taş duvarlı tarihî evler yazın neden serin kalır?", "Kalın duvar ısı geçişini yavaşlatır", [["Taş soğuk üretir", "Taş soğuk üretmez; ısının geçişini yavaşlatır."], ["Duvar ısıyı hızla içeri alır", "Öyle olsaydı içerisi çabuk ısınırdı."], ["Güneş taşa vurmaz", "Güneş vurur; ısı içeri geç ulaşır."]], ["Dışarıdaki ısının içeri girmesi gerekir.", "Duvar kalınsa bu hızlanır mı, yavaşlar mı?"], "Kalın duvar ısı alışverişini yavaşlatır. Yazın serin, kışın sıcak kalır."]
]);
kitapla("f18", [
  ["108-109", "Devre elemanlarını ve sembollerini incele. Her elemanın sembolü var mı?"],
  ["110", "Eleman ve sembol kartlarını eşleştir."],
  ["113", "Doğru ve yanlış cümlelerle çıkışı bul."],
  ["114-117", "Devreyi kur, şemasını çiz. El fenerinin şemasını dene."]
], [
  [117, 2, "El fenerinin düğmesi devredeki hangi elemandır?", "Anahtar", [["Pil", "Pil enerji sağlar, fenerin içindedir."], ["Ampul", "Ampul ışık verir."], ["Duy", "Duy, ampulün takıldığı yerdir."]], ["Düğme ne işe yarıyor?", "Devreyi açıp kapatan elemanı düşün."], "Düğme devreyi açıp kapatır; bu görevi anahtar yapar."],
  [115, 2, "Devrede 2 pil, 1 ampul, 1 anahtar var. Şemada kaç pil sembolü çizilir?", "2", [["1", "Her pil için ayrı sembol çizilir."], ["4", "4 bütün elemanların sayısıdır."], ["3", "Şemadaki sembol sayısı gerçek pil sayısına eşit olmalıdır."]], ["Şema devrenin aynısını sembollerle anlatır.", "Gerçekte kaç pil var?"], "Şemadaki sembol sayısı devredeki eleman sayısına eşittir: 2 pil."]
]);
kitapla("f19", [
  ["121", "Bağımlı, bağımsız ve kontrol edilen değişkenin tanımlarını oku."],
  ["122", "Önce pil, sonra ampul sayısını değiştir; her seferinde tahmin et, gözle ve açıkla."],
  ["125-126", "K ve L devrelerini karşılaştır, parlaklığı artırıp azaltmanın yollarını çiz."],
  ["127", "Dört devreyi parlaklığa göre sırala."]
], [
  [127, 3, "Uç uca bağlı özdeş elemanlar: K 1 pil 1 ampul, L 2 pil 1 ampul, M 1 pil 2 ampul. Parlaklık sırası nasıldır?", "L, K, M", [["M, K, L", "Bu, en sönükten en parlağa sıralamadır."], ["K, L, M", "2 pilli L, 1 pilli K'dan parlaktır."], ["L, M, K", "Aynı pille ampul artınca parlaklık azalır; M, K'dan sönüktür."]], ["Pil artınca parlaklık artar.", "Ampul artınca parlaklık azalır."], "En parlak L, sonra K, en sönük M'dir."],
  [121, 2, "Pil sayısının ampul parlaklığına etkisi araştırılıyor. Bağımsız değişken hangisidir?", "Pil sayısı", [["Ampul parlaklığı", "Parlaklık ölçülen sonuçtur, bağımlı değişkendir."], ["Ampul sayısı", "Ampul sayısı aynı tutulur, kontrol edilen değişkendir."], ["Kablo rengi", "Kablo rengi araştırmayla ilgili değildir."]], ["Araştırmacı neyi bilerek değiştiriyor?", "Bağımsız değişken değiştirdiğimizdir."], "Bilerek değiştirilen pil sayısı bağımsız değişkendir."]
]);
kitapla("f20", [
  ["139-140", "Evdeki atıkları gruplara ayır; geri dönüşebilenleri bul."],
  ["144-145", "Geri dönüşümün ülke kaynaklarına katkısını tartış."],
  ["146", "Pet şişe tablosuyla küçük bir atığın nasıl büyüdüğünü hesapla."],
  ["151", "Atık maddelerden bir sanat eseri yap."]
], [
  [146, 2, "Bir okulda 400 öğrenci günde birer pet şişe atıyor. 30 günde kaç şişe birikir?", "12 000", [["1200", "Bir sıfır eksik: 400 × 30."], ["430", "Toplama değil, çarpma yapmalısın."], ["120 000", "Bir sıfır fazla yazdın."]], ["Bir günde 400 şişe birikir.", "400 × 30 işlemini yap."], "400 × 30 = 12 000 şişe. Mataraya geçmek bu atığı önler."],
  [148, 2, "Sıfır atık sürecinde ilk adım hangisidir?", "Atık oluşmasını önlemek", [["Atığı yakmak", "Yakmak ilk adım değildir; önce atığı azaltırız."], ["Atığı depolamak", "Depolama en son çaredir."], ["Atığı geri dönüştürmek", "Geri dönüşüm, atık oluştuktan sonra yapılır."]], ["En iyi atık hangisidir?", "Hiç oluşmayan atığı düşün."], "Önce atık oluşumu önlenir. Sonra yeniden kullanma ve geri dönüşüm gelir."]
]);

/* ---- Sosyal Bilgiler, 1. kitap */
kitapla("s1", [
  ["12-13", "Taylan'ın gününe bak: hangi gruplarda, hangi rollerde? Sonra kendi gruplarını yaz."],
  ["17", "Rol kartlarındaki durumları arkadaşlarınla canlandır."],
  ["18-19", "Rolleri, hakları ve sorumlulukları uygun gruplarla eşleştir."]
], [
  [19, 2, "“Okul kütüphanesinden yararlanabilmek” öğrenci rolünde nedir?", "Hak", [["Sorumluluk", "Kitabı zamanında geri vermek sorumluluktur; yararlanmak haktır."], ["Rol", "Rol öğrenci olmaktır."], ["Grup", "Grup sınıf ya da okuldur."]], ["Bu sana tanınan bir şey mi, senden beklenen bir şey mi?", "Yararlanmak sana tanınmıştır."], "Okulun olanaklarından yararlanmak öğrencinin hakkıdır."],
  [18, 1, "“Kaleci” rolü hangi gruba aittir?", "Spor takımı", [["Aile", "Ailede anne, baba, kardeş gibi roller bulunur."], ["Okul korosu", "Koroda şarkı söyleyen ve şef olur."], ["Apartman yönetimi", "Orada yönetici ve sakinler bulunur."]], ["Kaleci ne yapar?", "Futbol maçını düşün."], "Kaleci, spor takımındaki rollerden biridir."]
]);
kitapla("s2", [
  ["20", "Resimli bulmacalardan kültür ögelerini çöz."],
  ["22-25", "Farklı ülkelerden çocukların anlattığı oyun, giysi ve gelenekleri oku."],
  ["26", "Örnekleri sanat, yemek, giyim, müzik ve kutlama diye tabloya yaz."],
  ["33", "Birlikte yaşamanın neden aşureye benzetildiğini açıkla."]
], [
  [33, 2, "Farklı kültürlerin bir arada yaşaması neden aşureye benzetilir?", "Her biri özelliğini koruyup bütüne tat kattığı için", [["Hepsi aynı olduğu için", "Aşuredeki malzemeler birbirinden farklıdır."], ["Yalnız tatlı sevenler anladığı için", "Benzetme tatla değil, birlikte olmayla ilgilidir."], ["Biri diğerlerini yok ettiği için", "Aşurede malzemeler yok olmaz, hepsi görünür."]], ["Aşurede nohut, buğday ve kayısı kaybolur mu?", "Ayrı ayrı durup birlikte ne oluştururlar?"], "Malzemeler kendi tadını korur ve birlikte zengin bir lezzet oluşturur."],
  [32, 1, "Bulmaca: “Ege illerimize özgü bir halk oyunu.”", "Zeybek", [["Horon", "Horon Karadeniz'de kemençe ile oynanır."], ["Mangala", "Mangala taşlarla oynanan zekâ oyunudur."], ["Cirit", "Cirit at üstünde oynanan geleneksel bir spordur."]], ["Aydın ve Muğla'da yaygındır.", "Z harfiyle başlar."], "Zeybek, Ege'de yaygın bir halk oyunudur. Kuzey Kıbrıs'ta da oynanır."]
]);
kitapla("s3", [
  ["34", "Sadaka taşının nasıl çalıştığını oku, bugünkü benzerlerini düşün."],
  ["36-37", "Örnek projeyi incele; kendi fikrinin güçlü ve zayıf yönlerini yaz."],
  ["41", "Yönetici, kaynak belirleyici gibi görevleri paylaşıp proje hazırla."],
  ["42", "Kim, kime, ne zaman, neden yardım eder şemasını doldur."]
], [
  [34, 2, "Sadaka taşında veren de alan da birbirini görmezdi. Bu neyi sağlar?", "İhtiyacı olan kişi utandırılmaz", [["Para kaybolur", "Amaç parayı kaybetmek değil, saygılı yardım etmektir."], ["Yardım eden övülür", "Yardım eden bilinmediği için övülmez."], ["Herkes parayı alır", "Yalnız ihtiyacı olan, ihtiyacı kadar alırdı."]], ["Yardım alan kişi ne hissedebilir?", "Gizlilik kimi korur?"], "Yardım gizli olduğu için ihtiyacı olan kişinin onuru korunur."],
  [41, 2, "Proje grubunda okulun kitap ihtiyacı olduğunu araştırıp bulan öğrencinin görevi nedir?", "İhtiyaç saptama", [["Kampanya sorumlusu", "O, duyuruları ve kampanyayı yürütür."], ["Yönetici", "Yönetici grubun çalışmasını düzenler."], ["Kaynak belirleyici", "O, kitapların nereden sağlanacağını bulur."]], ["Öğrenci neyi belirledi?", "Neye ihtiyaç olduğunu bulmuş."], "Neyin eksik olduğunu bulmak ihtiyaç saptamadır."]
]);
kitapla("s4", [
  ["50-51", "İpuçlarını okuyup illeri bul. Tam dedektiflik!"],
  ["52", "Bina çevrelerindeki yerlerle konum tarif et."],
  ["53", "Boş haritada ilini ve komşularını boya."],
  ["56", "İlin için dört konum bilgi kartı hazırla."]
], [
  [52, 2, "Kütüphane parkın doğusundadır. Park kütüphanenin hangi yönündedir?", "Batısında", [["Doğusunda", "Bakılan yer değişince yön tersine döner."], ["Kuzeyinde", "İkisi doğu batı doğrultusundadır."], ["Güneyinde", "İkisi doğu batı doğrultusundadır."]], ["Kâğıda parkı çiz, sağına kütüphaneyi koy.", "Kütüphaneden parka bakınca hangi yöne bakarsın?"], "Doğunun karşıtı batıdır. Park, kütüphanenin batısındadır."],
  [51, 2, "“Ben hangi ilim? Hem Asya'da hem Avrupa'dayım, içimden bir boğaz geçer.”", "İstanbul", [["Edirne", "Edirne'nin içinden bir boğaz geçmez."], ["Ankara", "Ankara'nın denize kıyısı yoktur."], ["İzmir", "İzmir'in tamamı Asya kıtasındadır."]], ["Boğaz iki denizi birleştirir.", "Ülkemizin en kalabalık ili."], "İstanbul Boğazı iki kıtayı ayırır; il iki kıtada da toprağa sahiptir."]
]);
kitapla("s5", [
  ["59", "Baba ve çocuğun sohbetinde doğal ve beşerî unsurları bul."],
  ["60", "Aile büyüklerine çevrenin eski hâlini sor, bugünle karşılaştır."],
  ["63-64", "Eski ve yeni fotoğraflarda değişen ve değişmeyenleri ara."],
  ["67", "Altı renkli şapkayla aynı konuya farklı açılardan bak."]
], [
  [59, 2, "“Dağdan inen çay, köprünün altından geçip göle karışıyor.” Cümledeki beşerî unsur hangisidir?", "Köprü", [["Dağ", "Dağ doğal unsurdur."], ["Çay", "Çay akarsudur, doğal unsurdur."], ["Göl", "Göl doğal unsurdur."]], ["Hangisini insanlar yaptı?", "Doğada kendiliğinden bulunmayanı seç."], "Köprüyü insanlar yapar, bu yüzden beşerî unsurdur."],
  [68, 3, "Bir baraj yapıldı. Hangisi bu değişimin olumsuz bir sonucudur?", "Eski yerleşimin su altında kalması", [["Elektrik üretilmesi", "Bu, barajın olumlu bir sonucudur."], ["Tarlaların sulanması", "Bu, barajın olumlu bir sonucudur."], ["Sel riskinin azalması", "Bu, barajın olumlu bir sonucudur."]], ["Hangisi insanları yerinden eder?", "Yarar sağlayanları ele."], "Baraj yarar sağlar ama bazı yerler su altında kalabilir. Kararlar iki yönüyle düşünülür."]
]);
kitapla("s6", [
  ["70-71", "AFAD uyarı mesajında ne yazabileceğini düşün; bireysel ve toplumsal önlemleri ayır."],
  ["73", "Haritalardan ilindeki afet risklerini bul."],
  ["78-79", "Pet şişelerle toprağı tutan bitki örtüsü deneyini yap."],
  ["80-81", "İlin için bir afete hazırlık planı oluştur."]
], [
  [79, 2, "Çıplak topraklı şişeden akan su bulanık, yapraklı topraktan akan su daha açık. Bu deney neyi gösterir?", "Bitki örtüsü erozyonu azaltır", [["Yaprak suyu boyar", "Renk farkı boyadan değil, taşınan topraktan gelir."], ["Çıplak toprak suyu temizler", "Tam tersi, bu su daha çok toprak taşıyor."], ["Su toprağa hiç girmez", "Suyun bir kısmı toprağa girer."]], ["Bulanık suyun içinde ne var?", "Yapraklar toprağın taşınmasını nasıl etkiledi?"], "Bitki örtüsü toprağı tutar, suyla taşınmasını azaltır."],
  [71, 2, "Hangisi depreme karşı toplumsal bir önlemdir?", "Dayanıklı bina yapılmasını sağlamak", [["Odandaki dolabı sabitlemek", "Bu bireysel bir önlemdir."], ["Kendi deprem çantanı hazırlamak", "Bu bireysel bir önlemdir."], ["Yatağını pencereden uzağa almak", "Bu bireysel bir önlemdir."]], ["Bir kişinin değil, toplumun işi olanı ara.", "Kurumların denetlediği işi düşün."], "Binaların dayanıklı yapılması ve denetlenmesi toplumun ortak işidir."]
]);
kitapla("s7", [
  ["82-83", "İstiklâl Marşı ve bayrağın bağımsızlıkla ilişkisini oku."],
  ["85-87", "Komşu ülkelerin başkent, bayrak ve para birimi kartlarını doldur."],
  ["89", "Bir komşu ülke için tanıtım afişi yap."],
  ["90", "Dilsiz haritada komşuları yerlerine yaz."]
], [
  [90, 2, "Dilsiz haritada Türkiye'nin kuzeybatısında iki komşu var. Bunlar hangileridir?", "Yunanistan ve Bulgaristan", [["Gürcistan ve Ermenistan", "Bunlar kuzeydoğudadır."], ["Suriye ve Irak", "Bunlar güneydedir."], ["İran ve Azerbaycan", "Bunlar doğudadır."]], ["Trakya tarafını düşün.", "Edirne'nin komşuları kimler?"], "Trakya'da Yunanistan ve Bulgaristan ile komşuyuz."],
  [83, 1, "Hangi üçü bir devletin bağımsızlık sembolleri arasındadır?", "Bayrak, millî marş, para", [["Dağ, nehir, göl", "Bunlar doğal unsurlardır."], ["Yemek, oyun, giysi", "Bunlar kültürel ögelerdir."], ["Futbol, basketbol, güreş", "Bunlar spor dallarıdır."]], ["Törenlerde ne okunur, ne göndere çekilir?", "Devleti temsil edenleri seç."], "Bayrak, millî marş ve para bağımsız bir devleti temsil eder."]
]);
kitapla("s8", [
  ["101", "Tarihî mekân ve tarihî eser tanımlarını karşılaştır."],
  ["103-105", "Somut ve somut olmayan miras örneklerini incele."],
  ["108", "Listeye girmesini istediğin bir öge seç, nedenini yaz ve afiş yap."],
  ["109", "Örnekleri somut ya da somut olmayan diye işaretle."]
], [
  [109, 2, "Hangisi doğru eşleştirilmiştir?", "Türk kahvesi kültürü: somut olmayan miras", [["Ayasofya: somut olmayan miras", "Ayasofya bir yapıdır, somut mirastır."], ["Efes Antik Kenti: somut olmayan miras", "Efes gezilebilen bir kenttir, somut mirastır."], ["Âşıklık geleneği: somut miras", "Gelenek elle tutulmaz, somut olmayan mirastır."]], ["Yapılar elle tutulur, gelenekler yaşatılır.", "Her eşleştirmeye “dokunabilir miyim?” diye sor."], "Kahve kültürü nesilden nesile yaşatılan bir gelenektir."],
  [101, 1, "Eski bir testi müzede sergileniyor. Testi nedir?", "Tarihî eser", [["Tarihî mekân", "Mekân, kalıntıların bulunduğu alandır."], ["Doğal varlık", "Testiyi insanlar yapmıştır."], ["Somut olmayan miras", "Testiye dokunulabilir, somuttur."]], ["Testi bir yer mi, bir eşya mı?", "İnsan yapımı ve geçmişe ışık tutuyor."], "Geçmişten kalan, dönemi hakkında bilgi veren eşya ve yapılar tarihî eserdir."]
]);
kitapla("s9", [
  ["112", "Haberleşme araçlarını eskiden yeniye sırala; metindeki yerleşimleri tarih şeridine koy."],
  ["114-115", "Göbeklitepe'deki T biçimli taşları ve ne anlattıklarını oku."],
  ["122-125", "Çayönü, Çatalhöyük ve Hacılar'ı barınma, beslenme ve geçim yönünden karşılaştır."],
  ["126", "O dönemde yaşayan biri ol ve gününü anlat."]
], [
  [112, 1, "Eskiden yeniye doğru sıralama hangisidir?", "Çivi yazılı tablet, mektup, telgraf, cep telefonu", [["Telgraf, mektup, tablet, cep telefonu", "Kil tablet hepsinden eskidir."], ["Cep telefonu, telgraf, mektup, tablet", "Bu, yeniden eskiye sıralamadır."], ["Mektup, tablet, cep telefonu, telgraf", "Telgraf cep telefonundan eskidir."]], ["En eskisi kile yazılırdı.", "Telgraf mı önce, cep telefonu mu?"], "Önce kil tabletler, sonra mektup, telgraf ve cep telefonu."],
  [127, 2, "Yıkılan yerleşmelerin üst üste birikmesiyle oluşan yapay tepeye ne denir?", "Höyük", [["Volkan", "Volkan yer altındaki magmayla oluşur, doğaldır."], ["Vadi", "Vadi çukurluktur, tepe değildir."], ["Ziggurat", "Ziggurat Sümerlerin yaptığı basamaklı yapıdır."]], ["Çatal… adının sonundaki sözcük.", "H ile başlar."], "Üst üste biriken yıkıntılar höyüğü oluşturur. Çatalhöyük buna örnektir."]
]);
kitapla("s10", [
  ["130-134", "Sümer, Babil ve Asur kaynaklarını oku; her birinin katkısını yaz."],
  ["135-137", "Hitit, Lidya ve İyon medeniyetlerinin katkılarını bul."],
  ["138-139", "“Nesi var?” oyununda ipuçlarıyla gizli kavramı bul."],
  ["143", "Tarih şeridine bakarak hangi devletin önce kurulduğunu söyle."]
], [
  [139, 2, "“Nesi var?” — “Kral Yolu var, parayı ilk o kullandı.” Bu medeniyet hangisidir?", "Lidyalılar", [["Hititler", "Hititler kral yıllıkları ve Kadeş Antlaşması ile bilinir."], ["Sümerler", "Sümerler yazıyı bulmuştur."], ["İyonyalılar", "İyonyalılar bilim ve felsefeyle öne çıkmıştır."]], ["Başkentleri Sardes'tir.", "Batı Anadolu'da yaşadılar, adları L ile başlar."], "Para ve Kral Yolu Lidyalıların ticarete katkısıdır."],
  [143, 2, "Yazının icadı yaklaşık MÖ 3200. MÖ 600 dolayında ilk para kullanıldı. Aradan kaç yıl geçti?", "2600", [["3800", "İkisi de MÖ olduğu için toplanmaz, çıkarılır."], ["2400", "3200 − 600 işlemini yeniden yap."], ["600", "600, paranın tarihidir; aradaki süre değil."]], ["İki tarih de milattan önce.", "Büyük sayıdan küçüğü çıkar."], "3200 − 600 = 2600 yıl."]
]);

/* ---- Sosyal Bilgiler, 2. kitap */
kitapla("s11", [
  ["12-13", "Bildiğin sözcüklerle kelime bulutu yap; sınıf kurallarını oylayarak belirleyin."],
  ["16-17", "Haberleri demokrasinin nitelikleriyle eşleştir, çevrenden örnek ver."],
  ["18-20", "Atatürk'ün sözlerinden Cumhuriyet'in özelliklerini çıkar."],
  ["21-23", "Demokrasi ve Cumhuriyet sözcüklerini kartlara ayır, bulmacayı çöz."]
], [
  [15, 2, "Mahalledeki çocuklar oyun parkı için belediyeye dilekçe verdi. Bu, demokrasinin hangi yönüdür?", "Yönetime katılma", [["Seçme yaşı", "Çocuklar burada oy kullanmıyor, isteklerini bildiriyor."], ["Çoğunluğun baskısı", "Kimseye baskı yapılmıyor; istek iletiliyor."], ["Yalnız yöneticilerin karar vermesi", "Tam tersi, halk da isteğini söylüyor."]], ["Çocuklar isteklerini kime iletti?", "Karara etki etmeye ne denir?"], "Dilekçeyle istek bildirmek yönetime katılmanın bir yoludur."],
  [13, 1, "Sınıf kuralları belirlenirken en demokratik yol hangisidir?", "Öneri alıp oylamak", [["Başkanın tek başına yazması", "Diğerlerinin görüşü alınmamış olur."], ["Kura çekmek", "Kurada düşünceler değil şans karar verir."], ["En uzun öğrencinin seçmesi", "Boy, karar vermek için bir ölçüt değildir."]], ["Herkesin görüşü alınmalı.", "Önce öneriler, sonra ne yapılır?"], "Herkes öneri sunar, sonra oylama yapılır."]
]);
kitapla("s12", [
  ["24-25", "Örnek olaylarda etkin vatandaşın nasıl davranacağını tartış."],
  ["35", "Sessiz sinemayla temel hakları anlat ve tahmin et."],
  ["41-42", "Bir hak seç; ne, nerede, ne zaman, neden, nasıl, kim sorularını yaz."],
  ["48-49", "Hakların sorumluluklarını tamamla, Anayasa maddelerini haklarla eşleştir."]
], [
  [41, 2, "Eğitim hakkına karşılık gelen sorumluluk hangisidir?", "Derslere düzenli katılmak", [["Okula gidebilmek", "Bu hakkın kendisidir."], ["Ücretsiz ders kitabı almak", "Bu da sana tanınan bir haktır."], ["Tatil yapmak", "Tatil, eğitim hakkının sorumluluğu değildir."]], ["Hak sana tanınır, sorumluluk senden beklenir.", "Okulda senden ne beklenir?"], "Eğitim hakkını kullanırken derslere katılmak ve çalışmak sorumluluğumuzdur."],
  [48, 2, "Birinin evine izinsiz girilememesi hangi hakla ilgilidir?", "Konut dokunulmazlığı", [["Haberleşme hürriyeti", "Bu hak mektup, telefon gibi iletişimle ilgilidir."], ["Eğitim hakkı", "Eğitim hakkı okulla ilgilidir."], ["Seyahat hürriyeti", "Bu hak istediğin yere gidebilmekle ilgilidir."]], ["Konut ne demek?", "Ev ile ilgili hakkı ara."], "Konut, ev demektir. Kimsenin evine izinsiz girilemez."]
]);
kitapla("s13", [
  ["50-52", "Örnek sorunları oku, çevrende gördüğün bir sorunu seç."],
  ["55-57", "Dilekçe örneğini incele ve kendi dilekçeni yaz."],
  ["56", "KDK Çocuk sayfasının ne işe yaradığını oku."],
  ["58-59", "Sorun ve kurum tablosunu doldur, bilgi kartı hazırla."]
], [
  [55, 2, "Dilekçede hangisi bulunmaz?", "Arkadaşa anlatılan şakalar", [["Tarih ve imza", "Dilekçede tarih ve imza mutlaka olur."], ["Başvurulan kurumun adı", "Dilekçe kurumun adıyla başlar."], ["İstek ya da şikâyet", "Dilekçenin yazılma nedeni budur."]], ["Dilekçe resmî bir yazıdır.", "Resmî yazıya uymayanı seç."], "Dilekçe kısa ve resmîdir: kurum adı, istek, tarih, ad soyad, imza."],
  [58, 2, "Köyde sorunu olan biri önce kime başvurabilir?", "Muhtara", [["Okul müdürüne", "Müdür okulla ilgili işlerden sorumludur."], ["Spor kulübüne", "Kulüp köyün sorunlarını çözmekle görevli değildir."], ["Başka köyün muhtarına", "Her muhtar kendi köyünden sorumludur."]], ["Köyü kim yönetir?", "Köylünün oylarıyla seçilir."], "Köyün yöneticisi muhtardır; sorunları ilgili kurumlara iletir."]
]);
kitapla("s14", [
  ["70-71", "Atığı “kılık değiştirmiş kaynak” sayan görüşü tartış; toprağı, suyu, ormanı nasıl kullandığımızı yaz."],
  ["73", "Kaynakların verimli ve verimsiz kullanımı üzerine münazara yap."],
  ["74-75", "Su tasarrufu önerilerinden evde uyguladıklarını işaretle."],
  ["81", "5D modelini evinde uygula: düşün, daha az tüket, değerlendir, değiştir, dönüştür."]
], [
  [81, 2, "Eski kavanozu kalemlik yapmak 5D modelinin hangi ilkesine uyar?", "Değiştir, farklı amaçla kullan", [["Düşün, gerekli değilse tüketme", "Bu ilke satın almadan önce uygulanır."], ["Daha az tüket", "Burada tüketim azaltılmıyor, eşya başka işe yarıyor."], ["Dönüştür, doğa kazansın", "Dönüştürmede cam eritilip yeni ürün yapılır."]], ["Kavanozun amacı ne oldu?", "Kavanozken kalemlik oldu."], "Eşyanın kullanım amacı değişti. Buna farklı amaçla kullanma denir."],
  [74, 1, "Sebze yıkadığın suyla çiçek sulamak hangi davranıştır?", "Suyu yeniden kullanmak", [["Suyu israf etmek", "Su boşa gitmedi, ikinci kez işe yaradı."], ["Suyu kirletmek", "Çiçek için bu su uygundur."], ["Suyu geri dönüştürme tesisine göndermek", "Tesise gitmeden evde kullandın."]], ["Su kaç işe yaradı?", "Aynı su ikinci kez kullanıldı."], "Aynı suyu ikinci bir iş için kullanmak yeniden kullanmadır."]
]);
kitapla("s15", [
  ["85", "İhtiyaç ve isteklerini iki buluta ayır, önem sırasına koy."],
  ["90", "“10 Saniye” kuralını oku. Kasada kendine dört soru sor."],
  ["91", "Bir harcama planındaki kalemleri istek ya da ihtiyaç diye işaretle."],
  ["95-97", "Erva ve Elif'in hikâyelerini karşılaştır; bir haftalık bütçeni yap."]
], [
  [90, 2, "“10 Saniye” kuralında sorulan sorulardan biri hangisidir?", "Bütçemde yeri var mı?", [["Rengi moda mı?", "Moda olması satın almak için yeterli değildir."], ["Arkadaşım da aldı mı?", "Başkasının alması senin ihtiyacın olduğunu göstermez."], ["Reklamı güzel mi?", "Reklam almaya özendirir, ihtiyacı göstermez."]], ["Bu kural israfı önlemek içindir.", "Paranla ilgili soruyu ara."], "Sorular şunlardır: İstek mi ihtiyaç mı? Bütçemde yeri var mı? Daha ucuzu var mı? Benzeri elimde var mı?"],
  [96, 3, "Bütçe yaparken bayram harçlığı neden düzenli gelir gibi yazılmamalıdır?", "Her ay gelmediği için", [["Çok az olduğu için", "Miktarı değil, düzensiz olması önemlidir."], ["Gelir sayılmadığı için", "Bu da gelirdir ama geçicidir."], ["Harcanması yasak olduğu için", "Harcayabilirsin; ama her ay geleceğini varsayamazsın."]], ["Sabit gelir ile geçici gelir farkını düşün.", "Gelecek ay da gelir mi?"], "Geçici gelire güvenerek düzenli harcama planlanırsa bütçe açık verir."]
]);
kitapla("s16", [
  ["101-102", "Çevrendeki meslekleri ekonomik faaliyetlere bağla; Beren'in gününü incele."],
  ["103-105", "Tarımdan yazılıma kadar ekonomik faaliyetleri oku."],
  ["106", "Haritada hangi faaliyetin nerede öne çıktığını bul."],
  ["108-110", "İlindeki faaliyetleri araştır ve sınıflandır."]
], [
  [110, 2, "Otelde çalışan resepsiyon görevlisi hangi alandadır?", "Turizm, hizmet", [["Tarım", "Tarımda toprakla ve ürünle çalışılır."], ["Sanayi", "Sanayide ham madde ürüne dönüştürülür."], ["Madencilik", "Madencilikte yer altı kaynakları çıkarılır."]], ["Bu kişi bir ürün mü üretiyor, hizmet mi veriyor?", "Oteller hangi alanla ilgilidir?"], "Resepsiyon görevlisi konuklara hizmet verir; turizm alanındadır."],
  [103, 2, "Peynir fabrikası ham maddesini hangi faaliyetten sağlar?", "Hayvancılıktan", [["Madencilikten", "Madenlerden süt elde edilmez."], ["Ormancılıktan", "Ormandan odun ve kereste sağlanır."], ["Ulaşımdan", "Ulaşım sütü taşır ama üretmez."]], ["Peynir neyden yapılır?", "Süt nereden gelir?"], "Peynirin ham maddesi süttür; süt hayvancılıktan sağlanır."]
]);
kitapla("s17", [
  ["120", "Sabandan bugünkü tarım makinelerine değişimi düşün."],
  ["121", "Teknolojik araçlarını ne sıklıkla ve ne için kullandığını tabloya yaz."],
  ["123-124", "Teknolojinin ekonomi ve eğitime etkilerini incele, bir araç tasarla."],
  ["128-129", "Cümleleri sağlık, eğitim, ulaşım gibi alanlarla ve olumlu, olumsuz etkiyle eşleştir."]
], [
  [128, 2, "“Saatlerce bilgisayar başında kalan İlkay'ın boynu ağrıyor.” Bu cümle hangi alanla ilgilidir?", "Sağlık, olumsuz etki", [["Ulaşım, olumlu etki", "Cümlede yolculuktan söz edilmiyor."], ["Sağlık, olumlu etki", "Ağrı olumlu bir etki değildir."], ["Ekonomi, olumsuz etki", "Cümlede para ya da ticaret yok."]], ["Boyun ağrısı hangi alana girer?", "Bu durum iyi mi, kötü mü?"], "Boyun ağrısı sağlıkla ilgilidir ve olumsuzdur. Ara vermek gerekir."],
  [122, 1, "Uzaktaki bir müzeyi sanal olarak gezmek teknolojinin hangi etkisidir?", "Kültüre ulaşmayı kolaylaştırması", [["Müzeleri kapatması", "Sanal gezi müzeyi kapatmaz, tanıtır."], ["Haberleşmeyi engellemesi", "Sanal gezi haberleşmeyi engellemez."], ["Tarihî eserlere zarar vermesi", "Ekrandan gezmek esere zarar vermez."]], ["Müze hangi alanla ilgilidir?", "Gitmeden görebilmek iyi mi, kötü mü?"], "Sanal müzelerle uzaktaki kültürel varlıkları görebiliriz."]
]);
kitapla("s18", [
  ["130", "Örnek olaylardaki hataları bul, doğrusunu söyle."],
  ["133", "Bilgisayar başında doğru duruşu seç."],
  ["135", "Bulaşık makinesi gibi aletlerin doğru ve yanlış kullanımını karşılaştır."],
  ["137", "Dijital okuryazarlık listesinde kendini değerlendir."],
  ["141", "Davranışları bilinçli ve bilinçsiz diye işaretle."]
], [
  [133, 2, "Bilgisayar kullanırken doğru duruş hangisidir?", "Sırt dik, ekran göz hizasında", [["Yatakta yüzüstü", "Boyun ve bel zorlanır."], ["Başı öne eğip kambur", "Boyun ve omurga zarar görür."], ["Ekrana burnu değecek kadar yakın", "Gözler yorulur."]], ["Omurganı ve gözlerini koruyan duruşu seç.", "Ekranın yüksekliği nerede olmalı?"], "Sırt dik, ayaklar yerde, ekran göz hizasında olmalı ve sık sık ara verilmelidir."],
  [135, 1, "Hangisi bulaşık makinesinin bilinçli kullanımıdır?", "Tam dolunca çalıştırmak", [["Tek bardak için çalıştırmak", "Su ve elektrik boşa gider."], ["Boşken çalıştırmak", "Hiçbir şey yıkanmadan su ve elektrik harcanır."], ["Her yemekten sonra yarı boş çalıştırmak", "Dolmadan çalıştırmak israftır."]], ["Suyu ve elektriği en az harcayan hangisi?", "Bir çalıştırmada çok bulaşık yıkansın."], "Makine tam dolunca çalıştırılırsa su ve elektrikten tasarruf edilir."]
]);

/* ---- İngilizce */
kitapla("i1", [
  ["32", "Okul kulüplerini resimlerle eşleştir. Birinin eşi yok, dikkat!"],
  ["33", "Zar atarak “What is your favourite school club?” sorusunu sor ve cevapla."],
  ["36-37", "Blog yazılarını oku, cümleleri T (true) ya da F (false) diye işaretle."],
  ["38-39", "İşaretlerin ülkelere göre anlamını ve kulübü arayan Sara'nın hikâyesini oku."]
], [
  [33, 1, "“What is your favourite school club?” sorusuna uygun cevap hangisidir?", "My favourite school club is music club.", [["I am from Scotland.", "Bu, nereli olduğunu söyler."], ["It is downstairs.", "Bu, bir yerin alt katta olduğunu söyler."], ["No, I don't.", "Soru “hangi” diye soruyor, evet hayır sorusu değil."]], ["“Favourite” en sevdiğin demektir.", "Cevapta bir kulüp adı olmalı."], "Soru en sevdiğin kulübü soruyor: My favourite school club is …"],
  [37, 2, "“Alex is from the USA. He is in the music club.” Which sentence is false?", "Alex is in the maths club.", [["Alex is from the USA.", "Metinde aynen yazıyor, bu doğru (true)."], ["Alex is in a club.", "Müzik kulübünde, yani bu doğru (true)."], ["He is in the music club.", "Metinde aynen yazıyor, bu doğru (true)."]], ["False = yanlış.", "Alex hangi kulüpteydi?"], "Alex müzik kulübünde (music club), matematik kulübünde değil."]
]);
kitapla("i2", [
  ["45", "Ders programındaki boşlukları izleyerek tamamla."],
  ["47", "Sınıf eşyalarıyla hafıza oyunu oyna."],
  ["50-51", "Dergiyi oku, “When is the Science lesson?” diye sorup cevapla."],
  ["53-54", "Sara neden iyi hissetmiyor? Hikâyeyi oku, soruları yanıtla."]
], [
  [51, 2, "Timetable: Monday Maths, Tuesday Science, Friday P.E. “When is the Science lesson?”", "It is on Tuesday.", [["It is on Monday.", "Pazartesi Maths dersi var."], ["It is on Friday.", "Cuma P.E. (beden eğitimi) dersi var."], ["It is at school.", "“When” ne zaman diye sorar, nerede değil."]], ["“When” ne zaman demektir.", "Programda Science'ın yanındaki güne bak."], "Science dersi salı günü: on Tuesday."],
  [48, 2, "___ there a P.E. lesson on Wednesday?", "Is", [["Are", "“A lesson” tekildir; are çoğullarla kullanılır."], ["Do", "“There” ile soru sorarken do kullanılmaz."], ["Has", "Var mı diye sorarken “Is there” kullanılır."]], ["“A P.E. lesson” tekil mi, çoğul mu?", "There is … cümlesini soruya çevir."], "Tekil bir şeyin olup olmadığını “Is there a …?” ile sorarız."]
]);
kitapla("i3", [
  ["60", "Giysileri resimlerle eşleştir. Birinin eşi yok."],
  ["62", "Jim'in her mevsim ne yaptığını ve giydiğini anlat."],
  ["63", "Yapboz parçalarından cümle kur, puan topla."],
  ["66-68", "Ülkelerin geleneksel giysilerini ve yeni elbise hikâyesini oku."]
], [
  [62, 2, "Jim ___ hiking in autumn.", "goes", [["go", "Jim tek kişidir; fiil -es alır."], ["going", "Yanında “is” olmadan -ing kullanılmaz."], ["gos", "“Go” fiiline -es eklenir: goes."]], ["Jim yerine “he” koy.", "He/she/it ile fiile ek gelir."], "He/she/it ile geniş zamanda fiil ek alır: goes."],
  [61, 1, "Which one do people wear on their heads?", "A hat", [["A skirt", "Skirt etek demektir."], ["Gloves", "Gloves eldivendir, ellere takılır."], ["Shorts", "Shorts şorttur."]], ["Head baş demektir.", "Başa takılanı seç."], "Hat şapka demektir, başa takılır."]
]);
kitapla("i4", [
  ["73", "“Who is having a barbecue?” gibi sorularla aileyi konuş."],
  ["75", "İki resim arasındaki yedi farklı etkinliği bul."],
  ["77", "Yazı tura at: biri her zaman yapılanı, öteki şu an yapılanı söylet."],
  ["78-79", "Millie'nin günlüğünü oku, alışkanlık ile şu anı karşılaştır."]
], [
  [77, 3, "He usually ___ his teeth at 8. Now he ___ a book.", "brushes / is reading", [["is brushing / reads", "Usually alışkanlık, now şu an bildirir; yerleri ters olmuş."], ["brush / is reading", "He ile fiil ek alır: brushes."], ["brushes / reading", "Şu an için is de gerekir: is reading."]], ["“Usually” hangi zamanın işaretidir?", "“Now” varsa am/is/are + -ing kullan."], "Usually ile geniş zaman, now ile şimdiki zaman kullanılır."],
  [73, 2, "“Who is washing the car?” sorusuna hangisi uygundur?", "Jack is.", [["At home.", "Bu nerede sorusunun cevabıdır."], ["Yes, he is.", "Who ile sorulan soru evet diye cevaplanmaz."], ["On Sunday.", "Bu ne zaman sorusunun cevabıdır."]], ["Who kim demektir.", "Cevapta bir kişi olmalı."], "Who kişiyi sorar: Jack is (washing the car)."]
]);
kitapla("i5", [
  ["88", "Evin bölümlerini resimlerle eşleştir. Birinin eşi yok."],
  ["89", "Evde saklı eşyaları bul: There is a … in the …"],
  ["91", "İpuçlarını okuyup kim nerede oturuyor, bul. Tam sana göre bir vaka!"],
  ["92-95", "Küçük ev, otobüs ev ve gökdeleni karşılaştır; Safranbolu evlerini oku."]
], [
  [91, 3, "Ali's house is bigger than Ece's. Can's house is bigger than Ali's. Whose house is the smallest?", "Ece's", [["Can's", "Can'ın evi en büyük olanıdır."], ["Ali's", "Ali'nin evi ortadadır, Ece'ninkinden büyüktür."], ["They are equal.", "Bigger than eşit olmadıklarını söyler."]], ["Üç evi küçükten büyüğe çiz.", "Smallest en küçük demektir."], "Ece < Ali < Can. En küçük ev Ece'nin."],
  [89, 1, "Where do people cook?", "In the kitchen", [["In the bathroom", "Bathroom banyodur."], ["In the garden shed", "Shed bahçe kulübesidir."], ["In the corridor", "Corridor koridordur."]], ["Cook yemek pişirmek demektir.", "Evin hangi bölümünde ocak bulunur?"], "Yemek mutfakta pişer: in the kitchen."]
]);
kitapla("i6", [
  ["100", "Hikâyeyi izle, doğru menüyü işaretle."],
  ["104", "“Can I …?” ile izin iste ve cevap ver."],
  ["105", "“How many, how much” ile malzemeleri sor."],
  ["106-107", "Churros tarifini oku; First, then, finally ile kendi tarifini yaz."]
], [
  [105, 2, "Which question is correct?", "How many nuts do you need?", [["How much nuts do you need?", "Nuts sayılabilir; how many kullanılır."], ["How many sugar do you need?", "Sugar sayılmaz; how much kullanılır."], ["How many nut do you need?", "How many'den sonra çoğul gelir: nuts."]], ["Sayılabilenlerle how many kullanılır.", "How many'den sonra çoğul isim gelir."], "Nuts sayılabilir ve çoğuldur: How many nuts …?"],
  [107, 2, "Tarifte ilk adımı anlatırken hangi sözcükle başlarsın?", "First", [["Finally", "Finally en sonunda demektir."], ["Then", "Then sonra demektir; ikinci adımlarda kullanılır."], ["But", "But ama demektir, sıra bildirmez."]], ["İlk önce ne demek?", "F ile başlar, T ile biter."], "First ilk önce, then sonra, finally en sonunda demektir."]
]);
kitapla("i7", [
  ["116-117", "Hayvanları eşleştir; adını, türünü ve yaşam alanını şemaya yaz."],
  ["118", "“Where does a zebra live? What does it eat?” diye sor ve cevapla."],
  ["119", "Oyunda hayvanları karşılaştır: smaller than, the biggest."],
  ["121-122", "Metinden doğru hayvanı seç; penguen bulmacasını çöz."]
], [
  [118, 2, "“Where ___ a zebra live?” — “In the savanna.”", "does", [["do", "A zebra tekildir; does kullanılır."], ["is", "Live fiili olduğu için is kullanılmaz."], ["can", "Cevap yaşadığı yeri söylüyor; soru does ile kurulur."]], ["Zebra yerine “it” koy.", "He/she/it sorularında hangi yardımcı gelir?"], "Tekil özneyle geniş zaman sorusu does ile kurulur."],
  [121, 2, "Which one is the largest animal on Earth?", "The blue whale", [["The elephant", "Fil karadaki en büyük hayvandır."], ["The shark", "Köpek balığı balinadan küçüktür."], ["The giraffe", "Zürafa en uzun boylu hayvandır, en büyüğü değil."]], ["Denizde yaşar.", "Largest en büyük demektir."], "Dünyadaki en büyük hayvan mavi balinadır."]
]);
kitapla("i8", [
  ["128", "Stark ailesinin gideceği yerleri ve yapacaklarını işaretle."],
  ["131", "Çizgileri izle: Selin is going to build a sandcastle."],
  ["133", "Zar atıp who, what, where, when tablosunu doldur."],
  ["134-138", "Kartpostalları oku; Sara'nın yaz planını bul."]
], [
  [133, 3, "Aylin / ride a bike / park / Sunday. Doğru cümle hangisidir?", "Aylin is going to ride a bike in the park on Sunday.", [["Aylin going to ride a bike in the park on Sunday.", "Is eksik: Aylin is going to …"], ["Aylin is going to rides a bike in the park on Sunday.", "Going to'dan sonra fiil yalın kalır: ride."], ["Aylin is going ride a bike in the park on Sunday.", "To eksik: going to ride."]], ["Kalıp: am/is/are + going to + yalın fiil.", "Üç parçanın da olduğu cümleyi bul."], "is + going to + ride: plan böyle anlatılır."],
  [131, 1, "Which activity is for the beach?", "Build a sandcastle", [["Ride a camel in the desert", "Desert çöl demektir."], ["Visit a museum", "Museum müzedir."], ["Ride a rollercoaster", "Bu lunaparkta yapılır."]], ["Beach kumsal demektir.", "Sand kum demektir."], "Sandcastle kumdan kale demektir, kumsalda yapılır."]
]);
