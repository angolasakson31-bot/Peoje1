/* İngilizce seviye desteleri (CEFR'e yaklaşık göre) ve kalıp cümleler.
   Satır: kelime | Türkçe | örnek cümle. Alt seviyelerde olan kelimeler otomatik ayıklanır. */
(function(){
const parse = s => s.trim().split("\n").map(l => l.split("|").map(x => x.trim())).filter(r => r[0] && r[1]);

const A2 = `
arrive|varmak, ulaşmak|We arrived at the hotel at midnight.
borrow|ödünç almak|Can I borrow your pen?
lend|ödünç vermek|She lent me her car.
invite|davet etmek|They invited us to their wedding.
visit|ziyaret etmek|We visit my grandmother every Sunday.
enjoy|keyif almak|I enjoyed the concert.
prefer|tercih etmek|I prefer tea to coffee.
hate|nefret etmek|I hate waiting.
dream|hayal etmek, rüya görmek|I dreamed about the sea.
plan|planlamak|We are planning a trip to Rome.
prepare|hazırlamak|She is preparing dinner.
practice|pratik yapmak|You need to practice every day.
improve|geliştirmek|I want to improve my English.
check|kontrol etmek|Please check your answers.
repeat|tekrar etmek|Can you repeat that, please?
describe|tarif etmek, betimlemek|Describe your best friend.
compare|karşılaştırmak|Compare the two prices.
discuss|tartışmak, görüşmek|We discussed the plan.
fix|tamir etmek|He fixed my bike.
fill|doldurmak|Fill the glass with water.
hurry|acele etmek|Hurry up! We are late.
join|katılmak|Would you like to join us?
laugh|gülmek|The joke made everyone laugh.
cry|ağlamak|The baby is crying.
smile|gülümsemek|She smiled at me.
shout|bağırmak|Don't shout, I can hear you.
throw|atmak, fırlatmak|Throw me the ball.
catch|yakalamak|I caught the last train.
climb|tırmanmak|We climbed the stairs.
jump|zıplamak|The cat jumped onto the table.
swim|yüzmek|Can you swim?
dance|dans etmek|They danced all night.
sing|şarkı söylemek|She sings beautifully.
draw|çizmek|The child drew a house.
paint|boyamak|We painted the kitchen white.
rent|kiralamak|We rented a small flat.
order|sipariş etmek|I ordered a pizza.
share|paylaşmak|Let's share the cake.
count|saymak|Count from one to ten.
guess|tahmin etmek|Guess my age!
hide|saklamak, saklanmak|The children hid behind the tree.
fight|kavga etmek|The two dogs are fighting.
protect|korumak|Sunglasses protect your eyes.
save|kurtarmak, biriktirmek|I save money every month.
waste|boşa harcamak|Don't waste water.
fail|başaramamak, kalmak|He failed the exam.
pass|geçmek (sınav)|She passed her driving test.
mark|işaretlemek|Mark the correct answer.
notice|fark etmek|I noticed a mistake.
receive|almak (teslim)|Did you receive my letter?
deliver|teslim etmek|They deliver pizza until midnight.
accept|kabul etmek|Please accept my apology.
refuse|reddetmek|He refused to answer.
allow|izin vermek|Phones are not allowed here.
apologize|özür dilemek|I apologize for the delay.
complain|şikâyet etmek|She complained about the noise.
afraid|korkmuş|I'm afraid of dogs.
angry|kızgın|Why are you angry with me?
bored|sıkılmış|I'm bored. Let's go out.
boring|sıkıcı|The film was boring.
interesting|ilginç|That's an interesting idea.
excited|heyecanlı|The kids are excited about the trip.
worried|endişeli|I'm worried about my exam.
nervous|gergin|I always feel nervous before a speech.
proud|gururlu|I'm proud of you.
lonely|yalnız (hissetmek)|He felt lonely in the big city.
lucky|şanslı|You are lucky to have such friends.
careful|dikkatli|Be careful on the stairs.
polite|kibar|Please be polite to the guests.
rude|kaba|It's rude to interrupt.
friendly|arkadaş canlısı|Our neighbors are very friendly.
lazy|tembel|Don't be lazy, help me.
honest|dürüst|Tell me the honest truth.
clever|zeki|She is a clever student.
funny|komik|He told a funny story.
famous|ünlü|She is a famous singer.
popular|popüler|This café is very popular.
modern|modern|They live in a modern apartment.
fresh|taze|I bought fresh fish.
dirty|kirli|Your shoes are dirty.
heavy|ağır|This box is heavy.
light|hafif; ışık|The bag is very light.
dark|karanlık|It gets dark early in winter.
bright|parlak|The room is bright and sunny.
loud|yüksek sesli|The music is too loud.
soft|yumuşak|This pillow is very soft.
wet|ıslak|My hair is wet.
dry|kuru|The towel is dry now.
sick|hasta|I feel sick today.
healthy|sağlıklı|Eat healthy food.
delicious|lezzetli|The soup is delicious.
comfortable|rahat|This chair is comfortable.
crowded|kalabalık|The bus was very crowded.
convenient|uygun, elverişli|Is Monday convenient for you?
possible|mümkün|Is it possible to change the date?
impossible|imkânsız|Nothing is impossible.
necessary|gerekli|Is it necessary to book?
correct|doğru|Your answer is correct.
simple|basit|The rules are simple.
quick|hızlı|Can I ask a quick question?
slowly|yavaşça|Please speak slowly.
suddenly|aniden|Suddenly, the lights went out.
finally|sonunda|Finally, the bus arrived.
probably|muhtemelen|It will probably rain tomorrow.
especially|özellikle|I love fruit, especially apples.
nearly|neredeyse|I nearly missed the train.
abroad|yurt dışında|She lives abroad.
ago|önce (zaman)|I met him two years ago.
during|sırasında|Don't talk during the film.
until|-e kadar|Wait until I come back.
instead|onun yerine|Let's walk instead of taking the bus.
airport|havalimanı|We arrived at the airport early.
ticket|bilet|I bought two tickets.
luggage|bagaj|Don't forget your luggage.
journey|yolculuk|The journey took six hours.
trip|gezi|We had a great trip.
holiday|tatil|Where are you going on holiday?
passport|pasaport|Show me your passport, please.
map|harita|Let's look at the map.
station|istasyon|The station is near here.
bridge|köprü|We walked across the bridge.
corner|köşe|The bank is on the corner.
hospital|hastane|She works at a hospital.
pharmacy|eczane|Is there a pharmacy nearby?
library|kütüphane|I study at the library.
museum|müze|The museum opens at nine.
market|pazar, market|I buy vegetables at the market.
restaurant|restoran|Let's eat at that restaurant.
kitchen|mutfak|Mom is in the kitchen.
bedroom|yatak odası|My bedroom is upstairs.
bathroom|banyo|The bathroom is on the left.
garden|bahçe|We have a small garden.
floor|zemin, kat|I live on the third floor.
wall|duvar|There is a clock on the wall.
window|pencere|Open the window, please.
furniture|mobilya|We bought new furniture.
neighbor|komşu|Our neighbor has a big dog.
guest|misafir|We have guests tonight.
husband|koca, eş|Her husband is a doctor.
wife|karı, eş|His wife is a teacher.
son|oğul|Their son is ten years old.
daughter|kız evlat|My daughter loves music.
uncle|amca, dayı|My uncle lives in Bursa.
aunt|teyze, hala|My aunt makes great cakes.
cousin|kuzen|My cousin is my best friend.
baby|bebek|The baby is sleeping.
birthday|doğum günü|Happy birthday!
wedding|düğün|The wedding was beautiful.
gift|hediye|Thank you for the gift.
meal|öğün, yemek|Breakfast is my favorite meal.
breakfast|kahvaltı|We had breakfast at eight.
lunch|öğle yemeği|Let's have lunch together.
dinner|akşam yemeği|Dinner is ready!
vegetable|sebze|Eat more vegetables.
fruit|meyve|I eat fruit every day.
meat|et|I don't eat meat.
chicken|tavuk|We had chicken for lunch.
rice|pirinç, pilav|Do you want rice or pasta?
sugar|şeker|No sugar in my coffee, please.
salt|tuz|Pass me the salt.
bottle|şişe|A bottle of water, please.
glass|bardak; cam|Can I have a glass of milk?
plate|tabak|Put the plates on the table.
clothes|giysiler|I need new clothes.
shirt|gömlek|He's wearing a white shirt.
dress|elbise|What a beautiful dress!
shoes|ayakkabı|These shoes are too small.
coat|palto, mont|Take your coat; it's cold.
pocket|cep|My phone is in my pocket.
size|beden, boyut|What size are you?
color|renk|What's your favorite color?
weekend|hafta sonu|What did you do at the weekend?
season|mevsim|Spring is my favorite season.
spring|ilkbahar|Flowers open in spring.
summer|yaz|We go to the sea in summer.
autumn|sonbahar|Leaves fall in autumn.
winter|kış|It snows in winter.
rain|yağmur|I love the sound of rain.
snow|kar|The children are playing in the snow.
wind|rüzgâr|The wind is very strong today.
cloud|bulut|There isn't a cloud in the sky.
island|ada|They live on a small island.
forest|orman|We walked in the forest.
village|köy|My grandparents live in a village.
hobby|hobi|My hobby is photography.
sport|spor|Football is a popular sport.
match|maç|Did you watch the match?
player|oyuncu|He is a great player.
competition|yarışma|She won the competition.
prize|ödül|The prize is a new car.
exam|sınav|I have an exam tomorrow.
lesson|ders|The lesson starts at nine.
homework|ödev|Did you do your homework?
mistake|hata|Everyone makes mistakes.
dictionary|sözlük|Look it up in the dictionary.
sentence|cümle|Write a sentence with this word.
meaning|anlam|What's the meaning of this word?
example|örnek|Can you give me an example?
advice|tavsiye|Can you give me some advice?
opinion|fikir, görüş|In my opinion, it's a good plan.
choice|seçim|You made the right choice.
chance|şans, fırsat|Give me one more chance.
plan|plan|What's the plan for today?
future|gelecek|What are your plans for the future?
past|geçmiş|Forget the past.
present|şimdiki zaman; hediye|Live in the present.
accident|kaza|There was an accident on the highway.
danger|tehlike|Danger! Keep out.
fire|ateş, yangın|There was a fire in the building.
pain|ağrı|I have a pain in my back.
medicine|ilaç|Take this medicine twice a day.
salary|maaş|He earns a good salary.
boss|patron|My boss is very kind.
customer|müşteri|The customer is always right.
meeting|toplantı|The meeting starts at ten.
interview|mülakat, röportaj|I have a job interview tomorrow.
email|e-posta|I'll send you an email.
address|adres|What's your address?
message|mesaj|Leave a message after the beep.
`;

const B1 = `
achieve|başarmak|She achieved her goals.
admit|kabul etmek, itiraf etmek|He admitted his mistake.
afford|(parası) yetmek|I can't afford a new car.
argue|tartışmak|They argue about money.
attend|katılmak (toplantı vb.)|Did you attend the meeting?
avoid|kaçınmak|Avoid eating too much sugar.
behave|davranmak|The children behaved well.
belong|ait olmak|This bag belongs to me.
blame|suçlamak|Don't blame me!
cause|neden olmak|Smoking causes many diseases.
celebrate|kutlamak|We celebrated her birthday.
communicate|iletişim kurmak|We communicate by email.
concentrate|konsantre olmak|I can't concentrate with this noise.
confirm|onaylamak|Please confirm your booking.
contain|içermek|This drink contains sugar.
convince|ikna etmek|She convinced me to stay.
deal with|ilgilenmek, başa çıkmak|I'll deal with the problem.
deny|inkâr etmek|He denied stealing the money.
depend|bağlı olmak|It depends on the weather.
deserve|hak etmek|You deserve a holiday.
destroy|yok etmek|The storm destroyed many houses.
disappear|kaybolmak|The cat disappeared.
discover|keşfetmek|They discovered a new planet.
earn|kazanmak (para)|She earns a lot of money.
encourage|cesaretlendirmek|My parents encouraged me to study.
establish|kurmak|The company was established in 1990.
estimate|tahmin etmek|We estimate the cost at 500 euros.
exist|var olmak|Do ghosts exist?
experience|deneyimlemek; deneyim|She has a lot of experience.
explore|keşfetmek|Let's explore the old town.
express|ifade etmek|It's hard to express my feelings.
fit|uymak (boyut)|These jeans don't fit me.
gain|kazanmak, edinmek|I gained a lot of experience.
handle|başa çıkmak|Can you handle the pressure?
hire|işe almak, kiralamak|They hired a new manager.
ignore|görmezden gelmek|Don't ignore the warning.
imagine|hayal etmek|Imagine a world without war.
increase|artmak, artırmak|Prices increased last year.
decrease|azalmak|The number of visitors decreased.
influence|etkilemek; etki|Music influences our mood.
inform|bilgilendirmek|Please inform us of any changes.
intend|niyet etmek|I intend to finish it today.
introduce|tanıştırmak, tanıtmak|Let me introduce my wife.
involve|içermek, dahil etmek|The job involves a lot of travel.
manage|yönetmek; başarmak|She managed to finish on time.
mention|bahsetmek|He didn't mention the price.
obtain|elde etmek|You need to obtain a visa.
occur|meydana gelmek|The accident occurred at night.
own|sahip olmak|They own two houses.
persuade|ikna etmek|He persuaded me to buy it.
predict|tahmin etmek, öngörmek|Nobody can predict the future.
prevent|önlemek|Wash your hands to prevent illness.
produce|üretmek|The factory produces cars.
promise|söz vermek|I promise I'll call you.
provide|sağlamak|The hotel provides free Wi-Fi.
publish|yayımlamak|Her book was published last year.
realize|farkına varmak|I didn't realize it was so late.
recognize|tanımak|I didn't recognize you!
recommend|tavsiye etmek|Can you recommend a good restaurant?
reduce|azaltmak|We need to reduce costs.
reject|reddetmek|They rejected my offer.
relax|rahatlamak|Sit down and relax.
rely on|güvenmek, dayanmak|You can rely on me.
replace|yerine koymak|We need to replace the old window.
respond|cevap vermek|She didn't respond to my message.
review|gözden geçirmek|Review your notes before the exam.
solve|çözmek|We solved the problem together.
succeed|başarılı olmak|If you work hard, you'll succeed.
suffer|acı çekmek|He suffers from headaches.
support|desteklemek|My family always supports me.
suppose|varsaymak|I suppose you're right.
survive|hayatta kalmak|Only one person survived the crash.
trust|güvenmek|I trust you completely.
warn|uyarmak|I warned you about the dog.
wonder|merak etmek|I wonder where she is.
ability|yetenek|She has the ability to learn fast.
advantage|avantaj|Living here has many advantages.
disadvantage|dezavantaj|The main disadvantage is the price.
amount|miktar|A large amount of money was stolen.
attitude|tutum|He has a positive attitude.
behavior|davranış|His behavior was strange.
belief|inanç|Respect other people's beliefs.
benefit|fayda|Exercise has many benefits.
career|kariyer|She started her career as a nurse.
challenge|meydan okuma, zorluk|Learning a language is a challenge.
community|topluluk|He helps the local community.
condition|durum, koşul|The car is in good condition.
confidence|özgüven|She speaks with confidence.
connection|bağlantı|The internet connection is slow.
culture|kültür|I love learning about other cultures.
decision|karar|It was a difficult decision.
degree|derece; diploma|She has a degree in law.
detail|ayrıntı|Tell me every detail.
difference|fark|What's the difference?
effect|etki|The medicine had a good effect.
effort|çaba|Thanks for your effort.
environment|çevre|We must protect the environment.
event|olay, etkinlik|The event starts at seven.
evidence|kanıt|There is no evidence.
experiment|deney|They did an experiment in class.
expert|uzman|She's an expert in history.
feature|özellik|This phone has many features.
goal|hedef; gol|My goal is to run a marathon.
habit|alışkanlık|Reading is a good habit.
income|gelir|They have a low income.
knowledge|bilgi|Knowledge is power.
memory|hafıza, anı|I have a good memory for faces.
method|yöntem|This is a new teaching method.
opportunity|fırsat|This is a great opportunity.
patient|hasta; sabırlı|The patient is feeling better.
permission|izin|You need permission to enter.
population|nüfus|The population of the city is growing.
pressure|baskı, basınç|I work well under pressure.
process|süreç|Learning is a long process.
purpose|amaç|What's the purpose of your visit?
quality|kalite|The quality is excellent.
quantity|miktar|Quality is more important than quantity.
relationship|ilişki|They have a good relationship.
responsibility|sorumluluk|It's your responsibility.
risk|risk|Don't take unnecessary risks.
schedule|program, çizelge|What's your schedule for today?
skill|beceri|Communication is an important skill.
solution|çözüm|We need a solution fast.
source|kaynak|The sun is a source of energy.
success|başarı|The party was a great success.
technology|teknoloji|Technology changes our lives.
traffic|trafik|The traffic was terrible.
truth|gerçek, doğruluk|Tell me the truth.
value|değer|The value of the house went up.
average|ortalama|The average age is 30.
basic|temel|You need basic computer skills.
certain|kesin, belirli|I'm certain he'll come.
common|yaygın, ortak|It's a common mistake.
complex|karmaşık|The problem is very complex.
confused|kafası karışmış|I'm confused. Can you explain again?
curious|meraklı|Children are naturally curious.
direct|doğrudan|Is there a direct flight?
efficient|verimli|This is an efficient method.
equal|eşit|All people are equal.
essential|gerekli, temel|Water is essential for life.
exact|tam, kesin|What's the exact time?
familiar|tanıdık|Your face looks familiar.
fair|adil|That's not fair!
financial|mali|They have financial problems.
flexible|esnek|I have flexible working hours.
generous|cömert|She is very generous.
huge|devasa|They live in a huge house.
independent|bağımsız|She is very independent.
likely|muhtemel|It's likely to rain.
main|ana, temel|What's the main idea?
negative|olumsuz|Don't be so negative.
positive|olumlu|Stay positive!
obvious|açık, belli|The answer is obvious.
physical|fiziksel|Physical exercise is good for you.
previous|önceki|I met him on a previous visit.
private|özel|This is a private beach.
public|kamu, halka açık|Public transport is cheap here.
recent|son, yakın zamanlı|In recent years, prices went up.
reliable|güvenilir|This car is very reliable.
serious|ciddi|Is it serious, doctor?
similar|benzer|Our ideas are similar.
specific|belirli, özel|Can you be more specific?
suitable|uygun|This film isn't suitable for children.
typical|tipik|It's a typical Turkish breakfast.
unusual|alışılmadık|That's an unusual name.
various|çeşitli|We discussed various topics.
actually|aslında|Actually, I don't like coffee.
anyway|her neyse|Anyway, let's go.
apparently|görünüşe göre|Apparently, he left the company.
certainly|kesinlikle|I'll certainly help you.
completely|tamamen|I completely forgot!
directly|doğrudan|Go directly to the station.
eventually|sonunda|Eventually, he found a job.
exactly|tam olarak|That's exactly what I mean.
fortunately|neyse ki|Fortunately, no one was hurt.
gradually|yavaş yavaş|The weather gradually improved.
immediately|hemen|Call me immediately.
mostly|çoğunlukla|The audience was mostly young.
otherwise|aksi takdirde|Hurry, otherwise we'll be late.
recently|son zamanlarda|I haven't seen him recently.
therefore|bu nedenle|It was late; therefore, we stayed.
unless|-medikçe|I won't go unless you come.
whether|-ip -mediği|I don't know whether he's home.
`;

const B2 = `
abandon|terk etmek|They abandoned the old car.
acknowledge|kabul etmek|He acknowledged his mistake.
acquire|edinmek|She acquired good French skills.
adapt|uyum sağlamak|Animals adapt to their environment.
address|ele almak (sorun)|We must address this problem.
analyse|analiz etmek|We analysed the data.
anticipate|öngörmek|We anticipate some delays.
assess|değerlendirmek|Teachers assess students' progress.
assume|varsaymak|I assume you've heard the news.
attempt|girişmek; girişim|He attempted to climb the mountain.
attract|çekmek, cezbetmek|The city attracts many tourists.
claim|iddia etmek|He claims he saw a UFO.
collapse|çökmek|The bridge collapsed.
commit|işlemek (suç); bağlanmak|He committed a crime.
compensate|telafi etmek|Nothing can compensate for the loss.
conclude|sonuca varmak|We concluded that the plan failed.
consist of|-den oluşmak|The team consists of five people.
contribute|katkıda bulunmak|Everyone contributed to the project.
cope with|başa çıkmak|How do you cope with stress?
demonstrate|göstermek, kanıtlamak|The study demonstrates the effect.
determine|belirlemek|Genes determine eye color.
distinguish|ayırt etmek|Can you distinguish the twins?
emerge|ortaya çıkmak|New problems emerged.
emphasize|vurgulamak|She emphasized the importance of sleep.
enable|mümkün kılmak|The app enables you to learn faster.
ensure|sağlamak, garanti etmek|Please ensure the door is locked.
evaluate|değerlendirmek|We need to evaluate the results.
exaggerate|abartmak|Don't exaggerate!
expand|genişlemek|The company expanded abroad.
exploit|sömürmek, yararlanmak|They exploit cheap labor.
highlight|vurgulamak|The report highlights the risks.
identify|tanımlamak, belirlemek|Can you identify the problem?
implement|uygulamak|They implemented the new system.
imply|ima etmek|What are you implying?
interpret|yorumlamak|How do you interpret this result?
justify|haklı çıkarmak|Can you justify the cost?
maintain|sürdürmek|Maintain a healthy weight.
monitor|izlemek|Doctors monitor the patient.
neglect|ihmal etmek|Don't neglect your health.
obtain|elde etmek|We obtained permission.
overcome|üstesinden gelmek|She overcame her fear.
overlook|gözden kaçırmak|I overlooked an important detail.
pursue|peşinden koşmak|Pursue your dreams.
reinforce|pekiştirmek|Testing reinforces memory.
reveal|ortaya çıkarmak|The study revealed new facts.
seek|aramak|They are seeking a solution.
sustain|sürdürmek|We can't sustain this growth.
tackle|ele almak, uğraşmak|We need to tackle climate change.
undergo|geçirmek (süreç)|He underwent surgery.
undermine|baltalamak|Stress undermines your health.
withdraw|geri çekmek, çekilmek|He withdrew money from the bank.
accuracy|doğruluk, kesinlik|Accuracy is more important than speed.
approach|yaklaşım|We need a new approach.
aspect|yön, boyut|Consider every aspect of the problem.
assumption|varsayım|That's a wrong assumption.
awareness|farkındalık|We need more public awareness.
bias|önyargı|The study shows a clear bias.
burden|yük|Debt is a heavy burden.
circumstance|koşul|Under no circumstances open this door.
commitment|bağlılık, taahhüt|Learning needs commitment.
concept|kavram|It's a difficult concept.
consequence|sonuç|Every action has consequences.
controversy|tartışma (kamuoyu)|The decision caused controversy.
criterion|ölçüt|What are the criteria for success?
debate|münazara, tartışma|There is a debate about the new law.
demand|talep|There is a high demand for nurses.
dilemma|ikilem|I'm in a dilemma.
emphasis|vurgu|The emphasis is on practice.
enthusiasm|şevk, heves|She works with great enthusiasm.
factor|etken|Sleep is an important factor.
framework|çerçeve|We need a clear framework.
generation|nesil|The younger generation uses phones more.
hypothesis|hipotez|The data supports the hypothesis.
impact|etki|Social media has a huge impact.
insight|içgörü|The book gives great insight.
issue|mesele|This is a complex issue.
motivation|motivasyon|What's your motivation?
outcome|sonuç|The outcome was positive.
perspective|bakış açısı|Try to see it from my perspective.
phenomenon|olgu, fenomen|It's a natural phenomenon.
priority|öncelik|Safety is our first priority.
proportion|oran|A large proportion of students passed.
range|aralık, yelpaze|We offer a wide range of products.
requirement|gereklilik|What are the entry requirements?
resource|kaynak|We have limited resources.
shortage|kıtlık, eksiklik|There is a shortage of water.
strategy|strateji|We need a better strategy.
tendency|eğilim|He has a tendency to be late.
threat|tehdit|Pollution is a threat to health.
trend|eğilim, trend|It's the latest trend.
willingness|isteklilik|She showed a willingness to learn.
accurate|doğru, kesin|The information is accurate.
adequate|yeterli|The salary is adequate.
ambitious|hırslı|She is very ambitious.
apparent|açık, görünür|For no apparent reason, he left.
appropriate|uygun|Wear appropriate clothes.
aware|farkında|Are you aware of the risks?
beneficial|faydalı|Exercise is beneficial for memory.
capable|yetenekli, muktedir|She is capable of doing it.
competitive|rekabetçi|It's a competitive market.
considerable|hatırı sayılır|It costs a considerable amount.
consistent|tutarlı|Be consistent in your practice.
crucial|çok önemli|Sleep is crucial for learning.
deliberate|kasıtlı|It was a deliberate choice.
diverse|çeşitli|We live in a diverse society.
evident|açık, belli|It was evident that he was tired.
genuine|gerçek, samimi|It's a genuine leather bag.
inevitable|kaçınılmaz|Change is inevitable.
initial|ilk, başlangıç|My initial reaction was surprise.
moderate|ılımlı, orta|Do moderate exercise every day.
precise|kesin, tam|Give me precise instructions.
relevant|ilgili|That's not relevant to the topic.
reluctant|isteksiz|He was reluctant to leave.
significant|önemli, anlamlı|There is a significant difference.
sufficient|yeterli|We have sufficient time.
temporary|geçici|It's only a temporary job.
vague|belirsiz|His answer was vague.
vital|hayati|Water is vital for survival.
widespread|yaygın|The belief is widespread.
accordingly|buna göre|Read the rules and act accordingly.
consequently|sonuç olarak|He missed the bus; consequently, he was late.
furthermore|ayrıca|Furthermore, it's cheaper.
hence|bu yüzden|It's small, hence easy to carry.
moreover|üstelik|Moreover, the hotel was clean.
nevertheless|yine de|It was hard; nevertheless, we finished.
nonetheless|yine de|It's risky; nonetheless, I'll try.
thereby|böylece|He saved money, thereby avoiding debt.
whereas|oysa|I like tea, whereas she likes coffee.
despite|-e rağmen|Despite the rain, we went out.
regardless|ne olursa olsun|We'll go regardless of the weather.
`;

const PHR = `
How are you doing?|Nasılsın?|Hi Tom, how are you doing?
Nice to meet you.|Tanıştığıma memnun oldum.|Hi, I'm Ali. Nice to meet you.
What do you do?|Ne iş yapıyorsun?|What do you do? — I'm an engineer.
Where are you from?|Nerelisin?|Where are you from? — I'm from Turkey.
Could you say that again?|Tekrar söyler misin?|Sorry, could you say that again?
What does … mean?|… ne demek?|What does "awkward" mean?
How do you say … in English?|… İngilizcede nasıl denir?|How do you say "masa" in English?
I'm not sure.|Emin değilim.|I'm not sure. Let me check.
It doesn't matter.|Önemli değil.|It doesn't matter, we can go tomorrow.
Never mind.|Boş ver.|Never mind, I'll do it myself.
I'd like …|… istiyorum (kibar)|I'd like a cup of tea, please.
Can I have the bill, please?|Hesabı alabilir miyim?|Excuse me, can I have the bill, please?
How much is it?|Ne kadar?|How much is this jacket?
Is there a … near here?|Buralarda … var mı?|Is there a bank near here?
How long does it take?|Ne kadar sürer?|How long does it take to get there?
I'm looking for …|… arıyorum|I'm looking for the train station.
Could you help me?|Bana yardım eder misiniz?|Excuse me, could you help me?
Take care!|Kendine iyi bak!|See you next week. Take care!
Have a good one!|İyi günler!|Thanks! Have a good one!
See you later.|Sonra görüşürüz.|I have to go. See you later.
I'm on my way.|Yoldayım.|Don't worry, I'm on my way.
I'm running late.|Geç kalıyorum.|Sorry, I'm running late.
What's going on?|Neler oluyor?|Why is everyone shouting? What's going on?
It's up to you.|Sana kalmış.|Pizza or pasta? It's up to you.
I don't mind.|Fark etmez.|I don't mind where we eat.
Sounds good!|Kulağa iyi geliyor!|Let's meet at six. — Sounds good!
Good luck!|Bol şans!|Good luck with your exam!
Congratulations!|Tebrikler!|Congratulations on your new job!
I'm sorry to hear that.|Bunu duyduğuma üzüldüm.|I'm sorry to hear that you're ill.
No worries.|Dert etme.|Sorry I'm late. — No worries.
That makes sense.|Mantıklı.|Ah, that makes sense now.
I see what you mean.|Ne demek istediğini anlıyorum.|I see what you mean, but I disagree.
In my opinion …|Bence …|In my opinion, it's too expensive.
As far as I know …|Bildiğim kadarıyla …|As far as I know, the shop is closed today.
To be honest …|Dürüst olmak gerekirse …|To be honest, I didn't like the film.
By the way …|Bu arada …|By the way, did you call your mother?
On the other hand …|Öte yandan …|It's cheap. On the other hand, it's far.
What about you?|Ya sen?|I'm fine, thanks. What about you?
Let me think.|Bir düşüneyim.|Hmm, let me think.
Hang on a second.|Bir saniye bekle.|Hang on a second, I'll get my keys.
It's not a big deal.|Büyük bir sorun değil.|Don't worry, it's not a big deal.
I'm looking forward to it.|Dört gözle bekliyorum.|The trip is next week. I'm looking forward to it.
I'm used to it.|Alışkınım.|The noise? I'm used to it.
I can't stand it.|Dayanamıyorum.|This heat! I can't stand it.
I have no idea.|Hiçbir fikrim yok.|Where's Tom? — I have no idea.
Make yourself at home.|Kendi evin gibi rahat ol.|Come in, make yourself at home.
Help yourself.|Buyur, kendin al.|There's cake on the table. Help yourself.
Keep in touch.|Haberleşelim.|It was great to see you. Keep in touch!
It's on me.|Benden.|Put your wallet away. It's on me.
Fair enough.|Haklısın, kabul.|You're tired? Fair enough, let's go home.
I'll let you know.|Sana haber veririm.|I'm not sure yet. I'll let you know.
Give me a hand.|Bana yardım et.|Can you give me a hand with this box?
I changed my mind.|Fikrimi değiştirdim.|I changed my mind; I'll stay home.
What's the matter?|Sorun ne?|You look sad. What's the matter?
It's worth it.|Buna değer.|It's expensive, but it's worth it.
Better late than never.|Geç olsun güç olmasın.|You finally came! Better late than never.
Practice makes perfect.|Pratik mükemmelleştirir.|Keep going; practice makes perfect.
Break a leg!|Başarılar! (sahneye çıkmadan önce)|Your concert is tonight? Break a leg!
It's a piece of cake.|Çocuk oyuncağı.|The test? It's a piece of cake.
Once in a blue moon|Kırk yılda bir|I eat fast food once in a blue moon.
`;

const L = s => s.toLowerCase();
const coreSet = new Set((DATA.presets.find(p=>p.id==="en-core")||{cards:[]}).cards.map(c=>L(c.f)));
function build(text, exclude){ const out=[]; for(const [f,b,x] of parse(text)){ const k=L(f); if(exclude.has(k)) continue; exclude.add(k); out.push({f,b,x:x||""}); } return out; }
const seen = new Set(coreSet);
const a2 = build(A2, seen), b1 = build(B1, seen), b2 = build(B2, seen);
const phr = parse(PHR).map(([f,b,x])=>({f,b,x:x||""}));

const core = DATA.presets.find(p=>p.id==="en-core");
if(core){ core.name="İngilizce A1: en sık kelimeler"; core.level="A1"; }
const at = DATA.presets.indexOf(core)+1;
DATA.presets.splice(at, 0,
  { id:"en-a2", level:"A2", name:"İngilizce A2: günlük hayat", icon:"🟢", fl:"en", bl:"tr", reverse:true,
    desc:"Seyahat, ev, aile, duygular, alışveriş: günlük konuşmanın ikinci katmanı. Örnek cümleli, sesli.", cards:a2 },
  { id:"en-b1", level:"B1", name:"İngilizce B1: orta seviye", icon:"🟡", fl:"en", bl:"tr", reverse:true,
    desc:"İş, eğitim, fikir bildirme ve soyut kavramlar için temel kelimeler.", cards:b1 },
  { id:"en-b2", level:"B2", name:"İngilizce B2: akademik ve iş", icon:"🟠", fl:"en", bl:"tr", reverse:true,
    desc:"Okuma, yazma ve tartışmada sık geçen akademik kelimeler ve bağlaçlar.", cards:b2 },
  { id:"en-phrases", name:"İngilizce: kalıp cümleler", icon:"💬", fl:"en", bl:"tr", reverse:true,
    desc:"Konuşmada hazır kullanılan 60 kalıp: tanışma, rica, fikir bildirme, deyimler.", cards:phr }
);
})();
