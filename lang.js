// Columns: en|ur|pa|hi|ar|bn|fa|tr|es|fr|de|ru|zh|ja
const LANGS = ['en','ur','pa','hi','ar','bn','fa','tr','es','fr','de','ru','zh','ja'];
const UI_TEXT = `
title|Grocery List|سودا سلف کی فہرست|ਕਰਿਆਨੇ ਦੀ ਸੂਚੀ|किराने की सूची|قائمة البقالة|মুদির তালিকা|فهرست خرید|Alışveriş Listesi|Lista de compras|Liste de courses|Einkaufsliste|Список покупок|购物清单|買い物リスト
all|All items|تمام اشیا|ਸਾਰੀਆਂ ਚੀਜ਼ਾਂ|सभी सामान|كل الأصناف|সব জিনিস|همه اقلام|Tüm ürünler|Todos los productos|Tous les articles|Alle Artikel|Все товары|全部商品|すべての商品
add|Add|شامل کریں|ਜੋੜੋ|जोड़ें|إضافة|যোগ করুন|افزودن|Ekle|Añadir|Ajouter|Hinzufügen|Добавить|添加|追加
speak|Speak|بولیں|ਬੋਲੋ|बोलें|تحدث|বলুন|صحبت کنید|Konuş|Hablar|Parler|Sprechen|Говорить|说话|話す
type|Type items|اشیا لکھیں|ਚੀਜ਼ਾਂ ਲਿਖੋ|सामान लिखें|اكتب الأصناف|জিনিস লিখুন|اقلام را بنویسید|Ürün yazın|Escribe productos|Saisissez des articles|Artikel eingeben|Введите товары|输入商品|商品を入力
download|Download|ڈاؤن لوڈ|ਡਾਊਨਲੋਡ|डाउनलोड|تنزيل|ডাউনলোড|دانلود|İndir|Descargar|Télécharger|Herunterladen|Скачать|下载|ダウンロード
share|Share|شیئر کریں|ਸਾਂਝਾ ਕਰੋ|साझा करें|مشاركة|শেয়ার করুন|اشتراک‌گذاری|Paylaş|Compartir|Partager|Teilen|Поделиться|分享|共有
clear|Clear all|سب صاف کریں|ਸਭ ਮਿਟਾਓ|सब हटाएँ|مسح الكل|সব মুছুন|پاک کردن همه|Tümünü sil|Borrar todo|Tout effacer|Alles löschen|Очистить всё|全部清除|すべて消去`;
const CATEGORY_TEXT = `
grain|Flour, rice and grains|آٹا، چاول اور اناج|ਆਟਾ, ਚੌਲ ਅਤੇ ਅਨਾਜ|आटा, चावल और अनाज|الدقيق والأرز والحبوب|আটা, চাল ও শস্য|آرد، برنج و غلات|Un, pirinç ve tahıllar|Harina, arroz y cereales|Farine, riz et céréales|Mehl, Reis und Getreide|Мука, рис и крупы|面粉、大米和谷物|小麦粉・米・穀物
pulse|Pulses|دالیں|ਦਾਲਾਂ|दालें|البقوليات|ডাল|حبوبات|Bakliyat|Legumbres|Légumineuses|Hülsenfrüchte|Бобовые|豆类|豆類
veg|Vegetables|سبزیاں|ਸਬਜ਼ੀਆਂ|सब्ज़ियाँ|الخضروات|সবজি|سبزیجات|Sebzeler|Verduras|Légumes|Gemüse|Овощи|蔬菜|野菜
fruit|Fruit|پھل|ਫਲ|फल|الفواكه|ফল|میوه‌ها|Meyveler|Frutas|Fruits|Obst|Фрукты|水果|果物
dairy|Dairy and eggs|دودھ اور انڈے|ਦੁੱਧ ਅਤੇ ਆਂਡੇ|डेयरी और अंडे|الألبان والبيض|দুগ্ধ ও ডিম|لبنیات و تخم‌مرغ|Süt ürünleri ve yumurta|Lácteos y huevos|Produits laitiers et œufs|Milchprodukte und Eier|Молочное и яйца|乳品和蛋|乳製品・卵
meat|Meat and fish|گوشت اور مچھلی|ਮੀਟ ਅਤੇ ਮੱਛੀ|मांस और मछली|اللحوم والسمك|মাংস ও মাছ|گوشت و ماهی|Et ve balık|Carne y pescado|Viande et poisson|Fleisch und Fisch|Мясо и рыба|肉和鱼|肉・魚
spice|Oil, spices and basics|تیل، مصالحے اور بنیادی اشیا|ਤੇਲ, ਮਸਾਲੇ ਅਤੇ ਜ਼ਰੂਰੀ ਸਮਾਨ|तेल, मसाले और ज़रूरी सामान|الزيت والتوابل والأساسيات|তেল, মশলা ও নিত্যপণ্য|روغن، ادویه و اقلام پایه|Yağ, baharat ve temel gıda|Aceite, especias y básicos|Huile, épices et essentiels|Öl, Gewürze und Grundzutaten|Масло, специи и основное|油、调料和基本食材|油・香辛料・基本食材
bakery|Bakery and drinks|بیکری اور مشروبات|ਬੇਕਰੀ ਅਤੇ ਪੀਣ ਵਾਲੇ ਪਦਾਰਥ|बेकरी और पेय|المخبوزات والمشروبات|বেকারি ও পানীয়|نانوایی و نوشیدنی|Fırın ve içecekler|Panadería y bebidas|Boulangerie et boissons|Backwaren und Getränke|Выпечка и напитки|烘焙和饮料|パン・飲み物
home|Household and care|گھریلو اور صفائی کا سامان|ਘਰੇਲੂ ਅਤੇ ਸਫ਼ਾਈ ਦਾ ਸਮਾਨ|घरेलू और देखभाल|المنزل والعناية|গৃহস্থালি ও পরিচর্যা|لوازم خانه و بهداشتی|Ev ve bakım|Hogar y cuidado|Maison et hygiène|Haushalt und Pflege|Дом и уход|日用品和护理|日用品・ケア`;
const UNIT_TEXT = `
kg|kg|کلو|ਕਿਲੋ|किलो|كغ|কেজি|کیلو|kg|kg|kg|kg|кг|公斤|kg
g|g|گرام|ਗ੍ਰਾਮ|ग्राम|غ|গ্রাম|گرم|g|g|g|g|г|克|g
L|L|لیٹر|ਲੀਟਰ|लीटर|لتر|লিটার|لیتر|L|L|L|L|л|升|L
ml|ml|ملی لیٹر|ਮਿਲੀਲੀਟਰ|मिली|مل|মিলি|میلی‌لیتر|ml|ml|ml|ml|мл|毫升|ml
pcs|pcs|عدد|ਨਗ|नग|حبة|টি|عدد|adet|uds.|pièces|Stück|шт.|个|個
dozen|dozen|درجن|ਦਰਜਨ|दर्जन|دزينة|ডজন|دوجین|düzine|docena|douzaine|Dutzend|дюжина|打|ダース
pack|pack|پیکٹ|ਪੈਕਟ|पैकेट|عبوة|প্যাকেট|بسته|paket|paquete|paquet|Packung|уп.|包|パック
bunch|bunch|گٹھی|ਗੁੱਛੀ|गुच्छा|ربطة|আঁটি|دسته|demet|manojo|botte|Bund|пучок|把|束
bottle|bottle|بوتل|ਬੋਤਲ|बोतल|زجاجة|বোতল|بطری|şişe|botella|bouteille|Flasche|бутылка|瓶|本`;
// category,unit|names
const ITEM_TEXT = `
grain,kg|Wheat flour|آٹا|ਆਟਾ|आटा|دقيق القمح|আটা|آرد گندم|Buğday unu|Harina de trigo|Farine de blé|Weizenmehl|Пшеничная мука|小麦粉|全粒小麦粉
grain,kg|Fine flour|میدہ|ਮੈਦਾ|मैदा|دقيق أبيض|ময়দা|آرد سفید|Beyaz un|Harina refinada|Farine blanche|Auszugsmehl|Мука высшего сорта|精面粉|薄力粉
grain,kg|Gram flour|بیسن|ਵੇਸਣ|बेसन|دقيق الحمص|বেসন|آرد نخودچی|Nohut unu|Harina de garbanzo|Farine de pois chiche|Kichererbsenmehl|Нутовая мука|鹰嘴豆粉|ひよこ豆粉
grain,g|Semolina|سوجی|ਸੂਜੀ|सूजी|سميد|সুজি|سمولینا|İrmik|Sémola|Semoule|Grieß|Манка|粗面粉|セモリナ粉
grain,kg|Rice|چاول|ਚੌਲ|चावल|أرز|চাল|برنج|Pirinç|Arroz|Riz|Reis|Рис|大米|米
grain,g|Oats|جئی|ਜਵੀ|ओट्स|شوفان|ওটস|جو دوسر|Yulaf|Avena|Flocons d'avoine|Haferflocken|Овсянка|燕麦|オートミール
grain,pack|Vermicelli|سویاں|ਸੇਵੀਆਂ|सेवई|شعيرية|সেমাই|رشته فرنگی|Tel şehriye|Fideos finos|Vermicelles|Fadennudeln|Вермишель|细面|春雨・極細麺
grain,pack|Pasta|پاستا|ਪਾਸਤਾ|पास्ता|معكرونة|পাস্তা|پاستا|Makarna|Pasta|Pâtes|Pasta|Макароны|意大利面|パスタ
grain,pack|Noodles|نوڈلز|ਨੂਡਲਜ਼|नूडल्स|نودلز|নুডলস|نودل|Noodle|Tallarines|Nouilles|Nudeln|Лапша|面条|麺
grain,pack|Cornflakes|کارن فلیکس|ਕੌਰਨਫਲੇਕਸ|कॉर्नफ्लेक्स|رقائق الذرة|কর্নফ্লেক্স|کورن فلکس|Mısır gevreği|Copos de maíz|Corn flakes|Cornflakes|Кукурузные хлопья|玉米片|コーンフレーク
pulse,kg|Chickpeas|کابلی چنے|ਛੋਲੇ|काबुली चना|حمص|কাবুলি ছোলা|نخود|Nohut|Garbanzos|Pois chiches|Kichererbsen|Нут|鹰嘴豆|ひよこ豆
pulse,kg|Split chickpeas|چنے کی دال|ਛੋਲਿਆਂ ਦੀ ਦਾਲ|चना दाल|حمص مجروش|ছোলার ডাল|لپه|Kırık nohut|Garbanzos partidos|Pois chiches cassés|Halbe Kichererbsen|Колотый нут|鹰嘴豆瓣|ひき割りひよこ豆
pulse,kg|Red lentils|مسور کی دال|ਮਸਰ ਦੀ ਦਾਲ|मसूर दाल|عدس أحمر|মসুর ডাল|عدس قرمز|Kırmızı mercimek|Lentejas rojas|Lentilles corail|Rote Linsen|Красная чечевица|红扁豆|レンズ豆
pulse,kg|Yellow lentils|مونگ کی دال|ਮੂੰਗ ਦੀ ਦਾਲ|मूंग दाल|ماش مقشور|মুগ ডাল|دال ماش زرد|Sarı maş fasulyesi|Lentejas amarillas|Haricots mungo jaunes|Gelbe Mungbohnen|Жёлтый маш|去皮绿豆|ムング豆
pulse,kg|White lentils|ماش کی دال|ਮਾਂਹ ਦੀ ਦਾਲ|उड़द दाल|عدس أسود مقشور|মাষকলাই ডাল|ماش سیاه پوست‌کنده|Urad fasulyesi|Lentejas blancas urad|Haricots urad décortiqués|Urdbohnen|Урад дал|去皮黑豆|ウラド豆
pulse,kg|Kidney beans|لوبیا|ਰਾਜਮਾਂ|राजमा|فاصوليا حمراء|রাজমা|لوبیا قرمز|Barbunya|Alubias rojas|Haricots rouges|Kidneybohnen|Фасоль|红腰豆|金時豆
veg,kg|Potatoes|آلو|ਆਲੂ|आलू|بطاطس|আলু|سیب‌زمینی|Patates|Patatas|Pommes de terre|Kartoffeln|Картофель|土豆|じゃがいも
veg,kg|Onions|پیاز|ਪਿਆਜ਼|प्याज़|بصل|পেঁয়াজ|پیاز|Soğan|Cebollas|Oignons|Zwiebeln|Лук|洋葱|玉ねぎ
veg,kg|Tomatoes|ٹماٹر|ਟਮਾਟਰ|टमाटर|طماطم|টমেটো|گوجه‌فرنگی|Domates|Tomates|Tomates|Tomaten|Помидоры|西红柿|トマト
veg,g|Garlic|لہسن|ਲਸਣ|लहसुन|ثوم|রসুন|سیر|Sarımsak|Ajo|Ail|Knoblauch|Чеснок|大蒜|にんにく
veg,g|Ginger|ادرک|ਅਦਰਕ|अदरक|زنجبيل|আদা|زنجبیل|Zencefil|Jengibre|Gingembre|Ingwer|Имбирь|生姜|しょうが
veg,g|Green chillies|ہری مرچ|ਹਰੀ ਮਿਰਚ|हरी मिर्च|فلفل أخضر حار|কাঁচা মরিচ|فلفل سبز تند|Yeşil acı biber|Chiles verdes|Piments verts|Grüne Chilis|Зелёный чили|青辣椒|青唐辛子
veg,kg|Carrots|گاجر|ਗਾਜਰ|गाजर|جزر|গাজর|هویج|Havuç|Zanahorias|Carottes|Karotten|Морковь|胡萝卜|にんじん
veg,kg|Cucumber|کھیرا|ਖੀਰਾ|खीरा|خيار|শসা|خیار|Salatalık|Pepino|Concombre|Gurke|Огурцы|黄瓜|きゅうり
veg,pcs|Cauliflower|پھول گوبھی|ਫੁੱਲ ਗੋਭੀ|फूलगोभी|قرنبيط|ফুলকপি|گل‌کلم|Karnabahar|Coliflor|Chou-fleur|Blumenkohl|Цветная капуста|花椰菜|カリフラワー
veg,pcs|Cabbage|بند گوبھی|ਬੰਦ ਗੋਭੀ|पत्तागोभी|ملفوف|বাঁধাকপি|کلم|Lahana|Repollo|Chou|Kohl|Капуста|卷心菜|キャベツ
veg,bunch|Spinach|پالک|ਪਾਲਕ|पालक|سبانخ|পালং শাক|اسفناج|Ispanak|Espinacas|Épinards|Spinat|Шпинат|菠菜|ほうれん草
veg,bunch|Coriander|ہرا دھنیا|ਹਰਾ ਧਨੀਆ|हरा धनिया|كزبرة|ধনে পাতা|گشنیز|Taze kişniş|Cilantro|Coriandre fraîche|Koriandergrün|Кинза|香菜|パクチー
veg,bunch|Mint|پودینہ|ਪੁਦੀਨਾ|पुदीना|نعناع|পুদিনা|نعناع|Nane|Menta|Menthe|Minze|Мята|薄荷|ミント
veg,kg|Peas|مٹر|ਮਟਰ|मटर|بازلاء|মটরশুঁটি|نخودفرنگی|Bezelye|Guisantes|Petits pois|Erbsen|Горошек|豌豆|グリーンピース
veg,kg|Okra|بھنڈی|ਭਿੰਡੀ|भिंडी|بامية|ঢেঁড়স|بامیه|Bamya|Okra|Gombo|Okra|Бамия|秋葵|オクラ
veg,kg|Eggplant|بینگن|ਬੈਂਗਣ|बैंगन|باذنجان|বেগুন|بادمجان|Patlıcan|Berenjena|Aubergine|Aubergine|Баклажаны|茄子|なす
veg,g|Capsicum|شملہ مرچ|ਸ਼ਿਮਲਾ ਮਿਰਚ|शिमला मिर्च|فلفل رومي|ক্যাপসিকাম|فلفل دلمه‌ای|Dolmalık biber|Pimiento|Poivron|Paprika|Болгарский перец|甜椒|ピーマン
veg,pcs|Lemons|لیموں|ਨਿੰਬੂ|नींबू|ليمون|লেবু|لیمو|Limon|Limones|Citrons|Zitronen|Лимоны|柠檬|レモン
fruit,kg|Apples|سیب|ਸੇਬ|सेब|تفاح|আপেল|سیب|Elma|Manzanas|Pommes|Äpfel|Яблоки|苹果|りんご
fruit,dozen|Bananas|کیلے|ਕੇਲੇ|केले|موز|কলা|موز|Muz|Plátanos|Bananes|Bananen|Бананы|香蕉|バナナ
fruit,dozen|Oranges|مالٹے|ਸੰਤਰੇ|संतरे|برتقال|কমলা|پرتقال|Portakal|Naranjas|Oranges|Orangen|Апельсины|橙子|オレンジ
fruit,kg|Mangoes|آم|ਅੰਬ|आम|مانجو|আম|انبه|Mango|Mangos|Mangues|Mangos|Манго|芒果|マンゴー
fruit,kg|Grapes|انگور|ਅੰਗੂਰ|अंगूर|عنب|আঙুর|انگور|Üzüm|Uvas|Raisins|Trauben|Виноград|葡萄|ぶどう
fruit,kg|Guavas|امرود|ਅਮਰੂਦ|अमरूद|جوافة|পেয়ারা|گواوا|Guava|Guayabas|Goyaves|Guaven|Гуава|番石榴|グアバ
fruit,kg|Pomegranates|انار|ਅਨਾਰ|अनार|رمان|ডালিম|انار|Nar|Granadas|Grenades|Granatäpfel|Гранаты|石榴|ざくろ
fruit,pcs|Watermelon|تربوز|ਤਰਬੂਜ਼|तरबूज़|بطيخ|তরমুজ|هندوانه|Karpuz|Sandía|Pastèque|Wassermelone|Арбуз|西瓜|すいか
fruit,g|Dates|کھجور|ਖਜੂਰ|खजूर|تمر|খেজুর|خرما|Hurma|Dátiles|Dattes|Datteln|Финики|椰枣|デーツ
dairy,L|Milk|دودھ|ਦੁੱਧ|दूध|حليب|দুধ|شیر|Süt|Leche|Lait|Milch|Молоко|牛奶|牛乳
dairy,kg|Yogurt|دہی|ਦਹੀਂ|दही|زبادي|দই|ماست|Yoğurt|Yogur|Yaourt|Joghurt|Йогурт|酸奶|ヨーグルト
dairy,g|Butter|مکھن|ਮੱਖਣ|मक्खन|زبدة|মাখন|کره|Tereyağı|Mantequilla|Beurre|Butter|Сливочное масло|黄油|バター
dairy,g|Cheese|پنیر|ਪਨੀਰ|चीज़|جبن|পনির|پنیر|Peynir|Queso|Fromage|Käse|Сыр|奶酪|チーズ
dairy,pack|Cream|کریم|ਕਰੀਮ|क्रीम|قشطة|ক্রিম|خامه|Krema|Nata|Crème|Sahne|Сливки|奶油|生クリーム
dairy,dozen|Eggs|انڈے|ਆਂਡੇ|अंडे|بيض|ডিম|تخم‌مرغ|Yumurta|Huevos|Œufs|Eier|Яйца|鸡蛋|卵
dairy,kg|Desi ghee|دیسی گھی|ਦੇਸੀ ਘਿਓ|देसी घी|سمن بلدي|দেশি ঘি|روغن حیوانی|Sade yağ|Ghee casero|Ghee fermier|Butterschmalz|Топлёное масло|纯酥油|純正ギー
meat,kg|Chicken|مرغی|ਚਿਕਨ|चिकन|دجاج|মুরগি|مرغ|Tavuk|Pollo|Poulet|Hähnchen|Курица|鸡肉|鶏肉
meat,kg|Beef|گائے کا گوشت|ਗਾਂ ਦਾ ਮੀਟ|गोमांस|لحم بقري|গরুর মাংস|گوشت گاو|Dana eti|Carne de res|Bœuf|Rindfleisch|Говядина|牛肉|牛肉
meat,kg|Mutton|بکرے کا گوشت|ਬੱਕਰੇ ਦਾ ਮੀਟ|बकरे का मांस|لحم ضأن|খাসির মাংস|گوشت گوسفند|Koyun eti|Cordero|Mouton|Hammelfleisch|Баранина|羊肉|羊肉
meat,kg|Fish|مچھلی|ਮੱਛੀ|मछली|سمك|মাছ|ماهی|Balık|Pescado|Poisson|Fisch|Рыба|鱼|魚
meat,kg|Minced meat|قیمہ|ਕੀਮਾ|कीमा|لحم مفروم|কিমা|گوشت چرخ‌کرده|Kıyma|Carne picada|Viande hachée|Hackfleisch|Фарш|肉末|ひき肉
spice,L|Cooking oil|کھانے کا تیل|ਖਾਣਾ ਪਕਾਉਣ ਵਾਲਾ ਤੇਲ|खाना पकाने का तेल|زيت الطهي|রান্নার তেল|روغن مایع|Sıvı yağ|Aceite de cocina|Huile de cuisson|Speiseöl|Растительное масло|食用油|食用油
spice,kg|Ghee|گھی|ਘਿਓ|घी|سمن|ঘি|روغن جامد|Margarin yağı|Ghee|Ghee|Ghee|Гхи|酥油|ギー
spice,g|Salt|نمک|ਲੂਣ|नमक|ملح|লবণ|نمک|Tuz|Sal|Sel|Salz|Соль|盐|塩
spice,kg|Sugar|چینی|ਖੰਡ|चीनी|سكر|চিনি|شکر|Şeker|Azúcar|Sucre|Zucker|Сахар|糖|砂糖
spice,kg|Jaggery|گڑ|ਗੁੜ|गुड़|سكر الجاغري|গুড়|شکر سرخ|Ham şeker|Panela|Sucre jaggery|Jaggery|Пальмовый сахар|红糖块|黒糖
spice,g|Red chilli powder|لال مرچ پاؤڈر|ਲਾਲ ਮਿਰਚ ਪਾਊਡਰ|लाल मिर्च पाउडर|مسحوق الفلفل الأحمر|মরিচ গুঁড়া|پودر فلفل قرمز|Toz kırmızı biber|Chile en polvo|Piment en poudre|Chilipulver|Красный перец молотый|辣椒粉|一味唐辛子
spice,g|Turmeric|ہلدی|ਹਲਦੀ|हल्दी|كركم|হলুদ|زردچوبه|Zerdeçal|Cúrcuma|Curcuma|Kurkuma|Куркума|姜黄粉|ターメリック
spice,g|Coriander powder|دھنیا پاؤڈر|ਧਨੀਆ ਪਾਊਡਰ|धनिया पाउडर|كزبرة مطحونة|ধনে গুঁড়া|پودر گشنیز|Toz kişniş|Cilantro molido|Coriandre moulue|Korianderpulver|Молотый кориандр|香菜籽粉|コリアンダー粉
spice,g|Cumin|زیرہ|ਜੀਰਾ|जीरा|كمون|জিরা|زیره|Kimyon|Comino|Cumin|Kreuzkümmel|Зира|孜然|クミン
spice,g|Black pepper|کالی مرچ|ਕਾਲੀ ਮਿਰਚ|काली मिर्च|فلفل أسود|গোল মরিচ|فلفل سیاه|Karabiber|Pimienta negra|Poivre noir|Schwarzer Pfeffer|Чёрный перец|黑胡椒|黒こしょう
spice,pack|Garam masala|گرم مصالحہ|ਗਰਮ ਮਸਾਲਾ|गरम मसाला|بهارات مشكلة|গরম মসলা|ادویه گرم ماسالا|Garam masala|Garam masala|Garam masala|Garam Masala|Гарам масала|印度综合香料|ガラムマサラ
spice,bottle|Vinegar|سرکہ|ਸਿਰਕਾ|सिरका|خل|ভিনেগার|سرکه|Sirke|Vinagre|Vinaigre|Essig|Уксус|醋|酢
spice,bottle|Ketchup|کیچپ|ਕੈਚੱਪ|केचप|كاتشب|কেচাপ|سس کچاپ|Ketçap|Kétchup|Ketchup|Ketchup|Кетчуп|番茄酱|ケチャップ
spice,bottle|Honey|شہد|ਸ਼ਹਿਦ|शहद|عسل|মধু|عسل|Bal|Miel|Miel|Honig|Мёд|蜂蜜|はちみつ
spice,bottle|Jam|جیم|ਜੈਮ|जैम|مربى|জ্যাম|مربا|Reçel|Mermelada|Confiture|Marmelade|Джем|果酱|ジャム
bakery,pack|Bread|ڈبل روٹی|ਡਬਲ ਰੋਟੀ|ब्रेड|خبز|পাউরুটি|نان|Ekmek|Pan|Pain|Brot|Хлеб|面包|パン
bakery,pcs|Buns|بن|ਬੰਨ|बन|كعك|বান|نان همبرگر|Çörek|Bollos|Petits pains|Brötchen|Булочки|小面包|ロールパン
bakery,pack|Rusks|رس|ਰਸ|रस्क|بقسماط|টোস্ট বিস্কুট|نان سوخاری|Peksimet|Biscotes|Biscottes|Zwieback|Сухари|面包干|ラスク
bakery,pack|Biscuits|بسکٹ|ਬਿਸਕੁਟ|बिस्कुट|بسكويت|বিস্কুট|بیسکویت|Bisküvi|Galletas|Biscuits|Kekse|Печенье|饼干|ビスケット
bakery,g|Tea|چائے کی پتی|ਚਾਹ ਪੱਤੀ|चाय पत्ती|شاي|চা পাতা|چای|Çay|Té|Thé|Tee|Чай|茶叶|茶葉
bakery,g|Coffee|کافی|ਕੌਫ਼ੀ|कॉफ़ी|قهوة|কফি|قهوه|Kahve|Café|Café|Kaffee|Кофе|咖啡|コーヒー
bakery,L|Juice|جوس|ਜੂਸ|जूस|عصير|জুস|آبمیوه|Meyve suyu|Zumo|Jus|Saft|Сок|果汁|ジュース
bakery,L|Soft drinks|کولڈ ڈرنک|ਕੋਲਡ ਡਰਿੰਕ|कोल्ड ड्रिंक|مشروبات غازية|কোমল পানীয়|نوشابه|Meşrubat|Refrescos|Sodas|Softdrinks|Газировка|软饮料|清涼飲料
bakery,L|Water|پانی|ਪਾਣੀ|पानी|ماء|পানি|آب|Su|Agua|Eau|Wasser|Вода|水|水
home,pcs|Soap|صابن|ਸਾਬਣ|साबुन|صابون|সাবান|صابون|Sabun|Jabón|Savon|Seife|Мыло|肥皂|石けん
home,bottle|Shampoo|شیمپو|ਸ਼ੈਂਪੂ|शैम्पू|شامبو|শ্যাম্পু|شامپو|Şampuan|Champú|Shampooing|Shampoo|Шампунь|洗发水|シャンプー
home,pcs|Toothpaste|ٹوتھ پیسٹ|ਟੁੱਥਪੇਸਟ|टूथपेस्ट|معجون أسنان|টুথপেস্ট|خمیردندان|Diş macunu|Pasta de dientes|Dentifrice|Zahnpasta|Зубная паста|牙膏|歯磨き粉
home,kg|Washing powder|کپڑے دھونے کا پاؤڈر|ਕੱਪੜੇ ਧੋਣ ਵਾਲਾ ਪਾਊਡਰ|कपड़े धोने का पाउडर|مسحوق الغسيل|কাপড় ধোয়ার পাউডার|پودر لباسشویی|Çamaşır deterjanı|Detergente en polvo|Lessive en poudre|Waschpulver|Стиральный порошок|洗衣粉|洗濯洗剤
home,bottle|Dish soap|برتن دھونے کا صابن|ਭਾਂਡੇ ਧੋਣ ਵਾਲਾ ਸਾਬਣ|बर्तन धोने का साबुन|سائل غسل الصحون|বাসন ধোয়ার সাবান|مایع ظرفشویی|Bulaşık deterjanı|Lavavajillas|Liquide vaisselle|Spülmittel|Средство для посуды|洗洁精|食器用洗剤
home,pack|Tissue paper|ٹشو پیپر|ਟਿਸ਼ੂ ਪੇਪਰ|टिशू पेपर|مناديل ورقية|টিস্যু পেপার|دستمال کاغذی|Kâğıt mendil|Pañuelos de papel|Mouchoirs en papier|Taschentücher|Салфетки|纸巾|ティッシュ
home,pack|Garbage bags|کچرے کے تھیلے|ਕੂੜੇ ਵਾਲੇ ਲਿਫ਼ਾਫ਼ੇ|कचरे की थैलियाँ|أكياس القمامة|ময়লার ব্যাগ|کیسه زباله|Çöp poşeti|Bolsas de basura|Sacs poubelle|Müllbeutel|Мусорные пакеты|垃圾袋|ゴミ袋
home,pack|Matches|ماچس|ਮਾਚਿਸ|माचिस|أعواد ثقاب|দিয়াশলাই|کبریت|Kibrit|Cerillas|Allumettes|Streichhölzer|Спички|火柴|マッチ`;
