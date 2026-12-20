/* Hazır desteler. Satır biçimi: ön | arka | örnek cümle (isteğe bağlı) */
(function(){
const parse = s => s.trim().split("\n").map(l => l.split("|").map(x => x.trim())).filter(r => r[0] && r[1]);

const EN = `
be|olmak|I want to be a doctor.
have|sahip olmak|I have two brothers.
do|yapmak|What do you do on Sundays?
say|söylemek|She said nothing.
go|gitmek|We go to school by bus.
get|almak, elde etmek|Did you get my message?
make|yapmak, üretmek|My mother makes great bread.
know|bilmek|I don't know his name.
think|düşünmek|I think you are right.
take|almak, götürmek|Take an umbrella with you.
see|görmek|I can see the sea from here.
come|gelmek|Come here, please.
want|istemek|I want a cup of tea.
look|bakmak|Look at that bird!
use|kullanmak|Can I use your phone?
find|bulmak|I can't find my keys.
give|vermek|Give me the book, please.
tell|anlatmak, söylemek|Tell me a story.
work|çalışmak|He works in a bank.
call|aramak, çağırmak|I will call you tonight.
try|denemek|Try this cake.
ask|sormak|Can I ask a question?
need|ihtiyaç duymak|I need some help.
feel|hissetmek|I feel tired today.
become|olmak, haline gelmek|She became a teacher.
leave|ayrılmak, bırakmak|The train leaves at six.
put|koymak|Put the milk in the fridge.
mean|anlamına gelmek|What does this word mean?
keep|tutmak, saklamak|Keep the change.
let|izin vermek|Let me help you.
begin|başlamak|The film begins at eight.
seem|görünmek, gibi gelmek|You seem happy.
help|yardım etmek|Can you help me?
talk|konuşmak|We talked for hours.
turn|dönmek, çevirmek|Turn left at the corner.
start|başlamak|Let's start the lesson.
show|göstermek|Show me your photos.
hear|duymak|I can't hear you.
play|oynamak, çalmak|The children play in the park.
run|koşmak|I run every morning.
move|taşınmak, hareket etmek|We moved to a new house.
like|sevmek, hoşlanmak|I like chocolate.
live|yaşamak|They live in Izmir.
believe|inanmak|I believe you.
hold|tutmak|Hold my hand.
bring|getirmek|Bring your friends to the party.
happen|olmak, meydana gelmek|What happened yesterday?
write|yazmak|Write your name here.
sit|oturmak|Please sit down.
stand|ayakta durmak|Stand in the line.
lose|kaybetmek|I lost my wallet.
pay|ödemek|Can I pay by card?
meet|tanışmak, buluşmak|Nice to meet you.
include|içermek|The price includes breakfast.
continue|devam etmek|Please continue reading.
learn|öğrenmek|I am learning English.
change|değiştirmek|I want to change my room.
lead|liderlik etmek, yol açmak|This road leads to the beach.
understand|anlamak|I don't understand the question.
watch|izlemek|We watched a movie last night.
follow|takip etmek|Follow me, please.
stop|durmak, durdurmak|Stop the car!
create|yaratmak, oluşturmak|She created a new website.
speak|konuşmak (bir dili)|Do you speak Turkish?
read|okumak|I read a book every week.
spend|harcamak, geçirmek|We spent a week in Antalya.
grow|büyümek, yetiştirmek|My grandfather grows tomatoes.
open|açmak|Open the window, please.
walk|yürümek|I walk to work.
win|kazanmak|Our team won the match.
offer|teklif etmek|He offered me a job.
remember|hatırlamak|I remember your face.
love|sevmek|I love my family.
consider|düşünmek, göz önünde bulundurmak|Consider all the options.
appear|ortaya çıkmak, görünmek|A man appeared at the door.
buy|satın almak|I bought a new jacket.
wait|beklemek|Wait for me!
serve|hizmet etmek, servis yapmak|They serve dinner at seven.
die|ölmek|The plant died in winter.
send|göndermek|Send me an email.
expect|beklemek, ummak|I expect good news.
build|inşa etmek|They are building a bridge.
stay|kalmak|We stayed at a small hotel.
fall|düşmek|Be careful, don't fall.
cut|kesmek|Cut the bread, please.
reach|ulaşmak|We reached the top of the hill.
kill|öldürmek|Smoking can kill you.
remain|kalmak, geriye kalmak|Two problems remain.
suggest|önermek|I suggest a short break.
raise|kaldırmak, yükseltmek|Raise your hand.
pass|geçmek|Pass me the salt, please.
sell|satmak|They sell fresh fish.
require|gerektirmek|This job requires patience.
report|bildirmek, rapor etmek|Report the problem to your manager.
decide|karar vermek|I decided to stay.
pull|çekmek|Pull the door to open it.
break|kırmak|Don't break the glass.
explain|açıklamak|Can you explain this rule?
hope|ummak|I hope you feel better.
develop|geliştirmek|We need to develop new skills.
carry|taşımak|Can you carry this bag?
drive|araba sürmek|I drive to work.
return|geri dönmek|She returned home late.
eat|yemek|We eat dinner at seven.
drink|içmek|Drink more water.
sleep|uyumak|I sleep eight hours a night.
cook|yemek pişirmek|My father cooks on Sundays.
clean|temizlemek|Clean your room.
wash|yıkamak|Wash your hands.
forget|unutmak|Don't forget your passport.
choose|seçmek|Choose a color.
teach|öğretmek|She teaches math.
travel|seyahat etmek|I love to travel.
agree|aynı fikirde olmak|I agree with you.
answer|cevaplamak|Answer the phone, please.
close|kapatmak|Close the door.
miss|özlemek, kaçırmak|I missed the bus.
worry|endişelenmek|Don't worry about it.
time|zaman|I don't have time.
year|yıl|I was born in that year.
people|insanlar|Many people live here.
way|yol, yöntem|This is the best way.
day|gün|Have a nice day!
man|adam|The man is reading a newspaper.
woman|kadın|The woman is a pilot.
child|çocuk|The child is sleeping.
world|dünya|She wants to see the world.
life|hayat|Life is beautiful.
hand|el|Raise your hand.
part|parça, bölüm|This is the best part of the film.
place|yer|This is a nice place.
case|durum, vaka|In that case, I will stay.
week|hafta|See you next week.
company|şirket|He works for a big company.
system|sistem|The system is down.
question|soru|I have a question.
government|hükümet|The government made a new law.
number|sayı, numara|What is your phone number?
night|gece|Good night!
point|nokta, mesele|That is a good point.
home|ev|Let's go home.
water|su|Can I have some water?
room|oda|My room is small.
mother|anne|My mother is a nurse.
area|alan, bölge|This area is quiet.
money|para|I don't have enough money.
story|hikâye|Tell me a story.
fact|gerçek|That is a fact.
month|ay (takvim)|I will see you next month.
lot|çok, bir sürü|Thanks a lot!
study|çalışma, araştırma|This study is very important.
book|kitap|I'm reading a good book.
eye|göz|She has blue eyes.
job|iş|I love my job.
word|kelime|I don't know this word.
business|iş, ticaret|He runs a small business.
issue|sorun, konu|This is a serious issue.
side|taraf, yan|Walk on the left side.
kind|tür, çeşit; nazik|What kind of music do you like?
head|baş, kafa|My head hurts.
house|ev|They bought a big house.
service|hizmet|The service was excellent.
friend|arkadaş|She is my best friend.
father|baba|My father is a driver.
power|güç|Knowledge is power.
hour|saat (süre)|The lesson takes one hour.
game|oyun|Let's play a game.
line|çizgi, sıra|Wait in line.
end|son|I didn't like the end of the film.
member|üye|He is a member of the club.
law|kanun, hukuk|Everyone must obey the law.
car|araba|My car is red.
city|şehir|Istanbul is a big city.
name|isim|What is your name?
team|takım|Our team is strong.
minute|dakika|Wait a minute.
idea|fikir|That's a great idea!
body|vücut|Exercise is good for your body.
information|bilgi|I need more information.
school|okul|The school is near my house.
face|yüz|Wash your face.
door|kapı|Close the door, please.
health|sağlık|Health is more important than money.
war|savaş|The war ended in 1945.
history|tarih|I love history.
party|parti, eğlence|We are having a party.
result|sonuç|The result was good.
morning|sabah|Good morning!
reason|sebep|What is the reason?
research|araştırma|She does research on memory.
girl|kız|The girl is singing.
boy|erkek çocuk|The boy is playing football.
food|yiyecek|The food was delicious.
teacher|öğretmen|My teacher is very kind.
level|seviye|What is your English level?
office|ofis|I work in an office.
door|kapı|Knock on the door.
road|yol|The road is closed.
street|sokak|I live on this street.
air|hava|I need some fresh air.
price|fiyat|What is the price?
weather|hava durumu|The weather is cold today.
country|ülke|Turkey is a beautiful country.
language|dil|English is an international language.
problem|sorun|No problem!
answer|cevap|I know the answer.
music|müzik|I listen to music every day.
picture|resim, fotoğraf|Look at this picture.
phone|telefon|My phone is dead.
computer|bilgisayar|I use a computer at work.
bread|ekmek|I buy bread every morning.
tree|ağaç|There is a big tree in the garden.
sun|güneş|The sun is shining.
moon|ay (gökteki)|The moon is full tonight.
sky|gökyüzü|The sky is blue.
sea|deniz|We swam in the sea.
river|nehir|The river is very long.
mountain|dağ|We climbed a mountain.
animal|hayvan|The cat is my favorite animal.
dog|köpek|My dog loves to run.
bird|kuş|A bird is singing.
horse|at|He rides a horse.
fish|balık|We had fish for dinner.
good|iyi|This is a good idea.
new|yeni|I have a new phone.
first|ilk, birinci|This is my first time here.
last|son, geçen|I saw him last week.
long|uzun|It's a long story.
great|harika, büyük|We had a great time.
little|küçük, az|I have a little money.
old|eski, yaşlı|This house is very old.
big|büyük|They have a big garden.
high|yüksek|The mountain is very high.
different|farklı|We are very different.
small|küçük|I live in a small town.
large|geniş, büyük|We need a large table.
young|genç|She is very young.
important|önemli|This is very important.
bad|kötü|The weather is bad today.
same|aynı|We have the same phone.
able|yapabilen, muktedir|Will you be able to come?
easy|kolay|The test was easy.
hard|zor; sert|This question is hard.
early|erken|I get up early.
late|geç|Sorry, I'm late.
full|dolu, tok|The bus is full.
empty|boş|The bottle is empty.
cheap|ucuz|This shirt is cheap.
expensive|pahalı|The hotel is expensive.
hot|sıcak|The tea is hot.
cold|soğuk|It's cold outside.
happy|mutlu|I am happy today.
sad|üzgün|Why are you sad?
tired|yorgun|I am very tired.
hungry|aç|I'm hungry. Let's eat.
beautiful|güzel|What a beautiful day!
ready|hazır|Are you ready?
sure|emin|Are you sure?
free|serbest, ücretsiz|The museum is free on Sundays.
true|doğru, gerçek|Is it true?
wrong|yanlış|You are wrong.
right|doğru; sağ|Turn right.
strong|güçlü|He is very strong.
safe|güvenli|This place is safe.
dangerous|tehlikeli|Swimming here is dangerous.
quiet|sessiz|The library is quiet.
busy|meşgul|I'm busy right now.
always|her zaman|I always drink coffee in the morning.
never|asla, hiç|I never eat meat.
often|sık sık|We often go to the cinema.
sometimes|bazen|Sometimes I walk to work.
usually|genellikle|I usually get up at seven.
already|zaten, çoktan|I have already eaten.
still|hâlâ|Are you still here?
again|tekrar|Say it again, please.
soon|yakında|See you soon.
now|şimdi|I'm busy now.
today|bugün|Today is Monday.
tomorrow|yarın|See you tomorrow.
yesterday|dün|I called you yesterday.
here|burada|Come here.
there|orada|Put it there.
very|çok|It's very cold.
really|gerçekten|I really like it.
together|birlikte|Let's work together.
maybe|belki|Maybe tomorrow.
because|çünkü|I stayed home because I was sick.
but|ama|I'm tired but happy.
although|-e rağmen|Although it was raining, we went out.
however|ancak, bununla birlikte|It's cheap. However, it is not good.
enough|yeterli|Do we have enough time?
almost|neredeyse|I'm almost ready.
`;

const IRR = `
be|was/were · been|olmak
begin|began · begun|başlamak
break|broke · broken|kırmak
bring|brought · brought|getirmek
build|built · built|inşa etmek
buy|bought · bought|satın almak
catch|caught · caught|yakalamak
choose|chose · chosen|seçmek
come|came · come|gelmek
cost|cost · cost|mal olmak
cut|cut · cut|kesmek
do|did · done|yapmak
draw|drew · drawn|çizmek
drink|drank · drunk|içmek
drive|drove · driven|sürmek
eat|ate · eaten|yemek
fall|fell · fallen|düşmek
feel|felt · felt|hissetmek
fight|fought · fought|dövüşmek
find|found · found|bulmak
fly|flew · flown|uçmak
forget|forgot · forgotten|unutmak
get|got · got/gotten|almak
give|gave · given|vermek
go|went · gone|gitmek
grow|grew · grown|büyümek
have|had · had|sahip olmak
hear|heard · heard|duymak
hold|held · held|tutmak
keep|kept · kept|tutmak, saklamak
know|knew · known|bilmek
leave|left · left|ayrılmak
lend|lent · lent|ödünç vermek
lose|lost · lost|kaybetmek
make|made · made|yapmak
meet|met · met|tanışmak
pay|paid · paid|ödemek
put|put · put|koymak
read|read · read|okumak
ride|rode · ridden|binmek
ring|rang · rung|çalmak (zil)
run|ran · run|koşmak
say|said · said|söylemek
see|saw · seen|görmek
sell|sold · sold|satmak
send|sent · sent|göndermek
sing|sang · sung|şarkı söylemek
sit|sat · sat|oturmak
sleep|slept · slept|uyumak
speak|spoke · spoken|konuşmak
spend|spent · spent|harcamak
stand|stood · stood|ayakta durmak
swim|swam · swum|yüzmek
take|took · taken|almak
teach|taught · taught|öğretmek
tell|told · told|anlatmak
think|thought · thought|düşünmek
understand|understood · understood|anlamak
wear|wore · worn|giymek
win|won · won|kazanmak
write|wrote · written|yazmak
`;

const CAP = `
Türkiye|Ankara
Almanya|Berlin
Fransa|Paris
İngiltere (Birleşik Krallık)|Londra
İtalya|Roma
İspanya|Madrid
Portekiz|Lizbon
Hollanda|Amsterdam
Belçika|Brüksel
İsviçre|Bern
Avusturya|Viyana
Yunanistan|Atina
Bulgaristan|Sofya
Romanya|Bükreş
Macaristan|Budapeşte
Polonya|Varşova
Çekya|Prag
İsveç|Stockholm
Norveç|Oslo
Danimarka|Kopenhag
Finlandiya|Helsinki
İrlanda|Dublin
Rusya|Moskova
Ukrayna|Kiev
Gürcistan|Tiflis
Azerbaycan|Bakü
Ermenistan|Erivan
İran|Tahran
Irak|Bağdat
Suriye|Şam
Suudi Arabistan|Riyad
Mısır|Kahire
İsrail|Kudüs (tartışmalı; çoğu büyükelçilik Tel Aviv'de)
Ürdün|Amman
Lübnan|Beyrut
Kazakistan|Astana
Özbekistan|Taşkent
Türkmenistan|Aşkabat
Kırgızistan|Bişkek
Afganistan|Kabil
Pakistan|İslamabad
Hindistan|Yeni Delhi
Çin|Pekin
Japonya|Tokyo
Güney Kore|Seul
Endonezya|Cakarta
Avustralya|Kanberra
Kanada|Ottava
ABD|Washington, D.C.
Meksika|Meksiko
Brezilya|Brasilia
Arjantin|Buenos Aires
Fas|Rabat
Cezayir|Cezayir
Tunus|Tunus
Nijerya|Abuja
Güney Afrika|Pretorya (yürütme)
Kenya|Nairobi
Etiyopya|Addis Ababa
`;

const EL = `
H|Hidrojen (1)
He|Helyum (2)
Li|Lityum (3)
Be|Berilyum (4)
B|Bor (5)
C|Karbon (6)
N|Azot (7)
O|Oksijen (8)
F|Flor (9)
Ne|Neon (10)
Na|Sodyum (11)
Mg|Magnezyum (12)
Al|Alüminyum (13)
Si|Silisyum (14)
P|Fosfor (15)
S|Kükürt (16)
Cl|Klor (17)
Ar|Argon (18)
K|Potasyum (19)
Ca|Kalsiyum (20)
Sc|Skandiyum (21)
Ti|Titanyum (22)
V|Vanadyum (23)
Cr|Krom (24)
Mn|Mangan (25)
Fe|Demir (26)
Co|Kobalt (27)
Ni|Nikel (28)
Cu|Bakır (29)
Zn|Çinko (30)
`;

const SHAPES = `
0|yumurta 🥚 (oval)
1|mum 🕯️ (dik ve ince)
2|kuğu 🦢 (kıvrık boyun)
3|dudak 👄 (yan yatmış 3)
4|yelkenli ⛵ (üçgen yelken)
5|kanca 🪝 (alttaki kıvrım)
6|fil 🐘 (kıvrık hortum)
7|balta 🪓 (keskin köşe)
8|kardan adam ⛄ (iki daire)
9|balon 🎈 (ipli yuvarlak)
`;

// tekrar eden satırları ayıkla
const uniq = rows => { const seen = new Set(); return rows.filter(r => { const k = r[0].toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; }); };

DATA.presets = [
  { id:"en-core", name:"İngilizce: en sık kelimeler", icon:"🇬🇧", fl:"en", bl:"tr", reverse:true,
    desc:"Günlük İngilizcenin büyük kısmını oluşturan temel fiiller, isimler, sıfatlar ve zarflar. Örnek cümleli, sesli.",
    cards: uniq(parse(EN)).map(([f,b,x]) => ({f, b, x: x||""})) },
  { id:"en-irregular", name:"İngilizce: düzensiz fiiller", icon:"🔁", fl:"en", bl:"en", reverse:false,
    desc:"En sık 60 düzensiz fiil: yalın hâl → geçmiş · üçüncü hâl. Anlamı ipucunda.",
    cards: parse(IRR).map(([f,b,h]) => ({f, b, h: h||""})) },
  { id:"capitals", name:"Ülkeler ve başkentleri", icon:"🌍", fl:"tr", bl:"tr", reverse:false,
    desc:"60 ülkenin başkenti. Hafıza sarayı + kart birlikte kullanmak için iyi bir başlangıç.",
    cards: parse(CAP).map(([f,b]) => ({f, b})) },
  { id:"elements", name:"Periyodik tablo: ilk 30 element", icon:"⚗️", fl:"", bl:"tr", reverse:true,
    desc:"Sembol → element adı (atom numarası). İki yönlü.",
    cards: parse(EL).map(([f,b]) => ({f, b})) },
  { id:"shapes", name:"Şekil sistemi (0–9)", icon:"🔢", fl:"", bl:"tr", reverse:true,
    desc:"Sayı ezberlemek için rakam → şekil tablosu. Önce bunu otomatikleştir.",
    cards: parse(SHAPES).map(([f,b]) => ({f, b})) }
];
})();
