/* words.js: kelime üreteci.
   Her alan için küçük kelime/ifade bankalarından binlerce farklı cümle üretir.
   Bir bankaya tek satır eklediğinde, o alandaki cümle sayısı çarpımla büyür. */
(()=>{
const P=a=>a[Math.random()*a.length|0];
const mk=(parts,n,fmt)=>{const S=new Set(),tot=parts.reduce((x,a)=>x*a.length,1);let g=0;
while(S.size<Math.min(n,tot)&&g++<n*10)S.add((fmt||(p=>p.join(' ')))(parts.map(P)));return[...S]};
const cnt=parts=>parts.reduce((x,a)=>x*a.length,1);

const B={
comf:[["kanka,","bak,","dinle,","bir şey söyleyeyim,","açık söyleyeyim,","şunu bil ki,","sakin ol,","nefes al,","tamam,","bence,"],
["bu his sonsuza kadar sürmeyecek","şu an yaşadığın şey seni tanımlamıyor","her gün aynı ağırlıkta gelmeyecek","bunu tek başına taşımak zorunda değilsin","zor bir dönemden geçiyorsun ama bitecek","hislerin geçerli ve yerinde","bu kadar üzülmen insan olduğunu gösteriyor","bir gün buna bakıp “geçti” diyeceksin","kendine yüklenmen durumu daha da zorlaştırır","bugün sadece ayakta kalman bile yeter","bu duygu dalga gibi gelip geçiyor","yorgun olman çok doğal","kimse her gün güçlü olmak zorunda değil","bunu yaşayan tek kişi sen değilsin","bir adım atmak yeter, hepsini yapmak zorunda değilsin","acını küçümsemiyorum"],
[", buradayım.",", acele yok.",", ben yanındayım.",", devam et, konuş.",", ağır ağır gidelim.",", kendine nazik ol.",", şu an yalnız değilsin.",", içinde tutma.","; ben buradayım.",". hepsi geçecek."]],
adv:[["bence","küçük bir öneri:","istersen şunu dene:","bir şey öneririm:","şunu yapabilirsin:","bugün için:","kendin için:","deneyebileceğin bir şey:","acele etmeden:","mesela"],
["bir bardak su iç","on dakika yürüyüşe çık","telefonu bir saat uzağa koy","birine “neredesin” diye yaz","hislerini bir kâğıda dök","duş al, kafan açılsın","pencereyi aç, hava al","yatmadan önce ekrana bakma","sevdiğin bir şarkıyı aç","bir şeyler ye, boş mideyle düşünme","erkenden uyumayı dene","dışarıda kısa bir tur at","bugün yapacak tek bir iş seç","dört say, dört tut, dört ver diye nefes al","yüzüne su çarp","küçük bir şeyi tamamla, mesela odanı topla"],
[", bedenin sakinleşince kafan da sakinleşir.",", küçük şeyler büyük yük kaldırır.",", denemekten zarar gelmez.",", sonra nasıl hissettiğini söyle.",", mükemmel olması gerekmiyor.",", ilk adım hep en zoru.",", yarın aynı şeyi tekrar edersin.","; bunu bir hafta dene."]],
ask:[["merak ettim:","bir şey sorayım:","peki,","şunu söyle:","bir de şu var:","bunu düşünüyorum:","bana anlat,","kafama takıldı:"],
["bu ne zamandır böyle?","en çok hangi an seni zorladı?","bunu kimseyle konuştun mu?","şu an en çok neye ihtiyacın var?","en kötü ihtimal sence ne?","en iyi ihtimal sence ne?","bu sende ilk ne zaman başladı?","bu durumda kendine ne söylüyorsun?","en çok kimin yanında rahatsın?","bugün seni bir an bile güldüren bir şey oldu mu?","bedenin neresi yoruldu?","uyku ve yemek nasıl gidiyor?","bunu değiştirebilecek bir şey var mı?","biri sana yardım etse ne yapmasını isterdin?","bu hayatının başka yerlerini de etkiliyor mu?","en son kendini ne zaman iyi hissettin?","şu an aklındaki ilk cümle ne?","hangi kısmına hâlâ anlam veremiyorsun?","bunun sana öğrettiği bir şey var mı?","bir yıl sonra buna nasıl bakarsın sence?","bu süreçte kendine nasıl davranıyorsun?","en çok neyden korkuyorsun?","seni en iyi kim anlar?","en son gerçekten ne zaman rahatladın?","bu kararı sen mi verdin, durum mu verdirdi?","şu an hangi duygu en baskın?","bunu daha önce de yaşadın mı?","asıl kaybettiğini düşündüğün şey ne?"],
["",""," yavaş yavaş anlat."," acele yok."," istediğin kadar yaz."]],
pos:[["vay be!","çok iyi!","helal olsun!","buna çok sevindim!","kanka süpersin!","harika haber bu!","gözlerim parladı!","yaşasın!","bunu duymak iyi geldi!","alkışlıyorum!","kutlarım!","ay ne güzel!"],
["bunu hak ettin.","emek verdin, karşılığı geldi.","bugün kendini kutla biraz.","bu enerjiyi koru.","bunun tadını çıkar.","detayları anlat bakalım.","bunu paylaştığın için sağ ol.","nasıl oldu, baştan anlat.","şimdi bir çay hak ettin.","kimlere söyledin?","bu bir dönüm noktası olabilir.","kendinle gurur duy.","ben de bir parça sevindim.","hislerin nasıl, uçuyor musun?"]],
push:[["bence burada biraz abartıyorsun,","katılmıyorum,","bu kadar net olduğunu sanmıyorum,","bir saniye dur,","şuna itiraz etmem lazım,","bu bakış açısı eksik bence,","tam öyle olduğunu sanmıyorum,","ben farklı görüyorum,","dürüst olayım, ikna olmadım,","bence tek taraflı bakıyorsun,"],
["çünkü istisnalar hep var","çünkü insanlar günden güne değişiyor","çünkü bunun bir de diğer tarafı var","çünkü bu genelleme tuzağı","çünkü bu kadar kesin konuşmak riskli","çünkü hayat siyah beyaz değil","çünkü bir örnek bulmak hep mümkün","çünkü bazen tam tersi oluyor","çünkü bir şeyi bir kere yaşamak her zaman olması demek değil","çünkü o an öyle hissetmek öyle olduğu anlamına gelmez","çünkü kimse her şeyi bilemez","çünkü başkasının aklından geçeni bilemeyiz","çünkü zaman her şeyi değiştirir","çünkü olaylar çoğu zaman karmaşıktır"],
[", sen ne dersin?",", bir örnek verir misin?",", karşı çıkabilirsin ama.",", beni ikna etmeye çalış.",", neye dayanıyorsun?",", ben de yanılıyor olabilirim.",", bunu birlikte düşünelim.",", sence?"]],
opin:[["bence","açıkçası","bana sorarsan","içimden gelen şu:","dürüst fikrim:","kısaca düşüncem:","benim aklım şöyle çalışıyor:","şöyle bakıyorum:","bir fikir söyleyeyim:","ben olsam"],
["acele etme, bir gece bekle","küçük bir deneme yap, bak ne oluyor","önce neyi istediğini netleştir","kalbinle aklını birlikte dinle","riskleri yaz, sonra karar ver","bugün karar verme, yarın tekrar bak","en çok korktuğun şeyi küçültüp dene","bu konuyu güvendiğin biriyle konuş","en kötü ihtimali düşün, katlanabilir mi diye bak","kendi değerlerine uygun olanı seç","uzun vadede seni neyin rahat ettireceğine bak","bunu bir deneyim olarak gör, her şey değil","küçük adımlarla ilerle"],
[". ama karar senin.",". yanılıyor olabilirim.",". sen nasıl görüyorsun?",". tabii senin hayatın bu.",". bu sadece bir görüş.",". ben bir dosyayım ama sezgim var.",". bir de sen söyle."]],
ack:[["anlıyorum","tamam, duydum","bu çok zor","kolay değil","ah be","olamaz","gerçekten mi","off","bunu duymak istemezdim","ağır bir durum bu","bu çok yıpratıcı olmalı"],
[", buradayım.",", bunu anlatman iyi.",", devam et.",", dinliyorum.",", söylediğin için sağ ol.",", acele yok.",", yanındayım.",", hepsini oku."].map(x=>x)],
refl:[["bir de şuna bakalım:","dikkatimi çekti:","şunu fark ettim:","kafama takıldı:","az önce dediğin","senin cümleden aklımda kalan:","bu cümlede asıl olan sanki","burada duran kelime:","şu kelime önemli:"],
["“§”"],
[" bu senin için ne demek?"," bunu biraz açar mısın?"," bu kelime sende ne uyandırıyor?"," bunun ağırlığı ne kadar?"," bunu daha önce de hissettin mi?"," bu konuda en zor kısım ne?"," senin için büyük bir şey galiba."," orada bir şey saklıyor gibi."," bunun üstünde duralım."," sana ne anlatıyor?"]],
close:[["bence bugün yeterince açıldın","bunu konuştuğumuza sevindim","bu sohbet bana iyi geldi","güzel bir konuşmaydı","kafanı biraz boşalttın sanırım","bence ilk adımı attın","bunu yazmak cesaret ister","bugün için yeterli"],
[". istediğin zaman dön, buradayım.",". kendine iyi bak.",". bir yudum su iç, iyi gelir.",". yarın yine konuşuruz.",". ben burada beklerim.",". bir şey olursa yaz.",". iyi dinlen."]],
qq:[["peki,","bir şey sorayım:","aklıma geldi:","merak ettim:","şunu düşünüyorum:","rastgele bir soru:"],
["çocukluğunun en net anısı ne?","bugün seni en çok ne güldürdü?","hayatında en çok neye emek verdin?","sınırsız zamanın olsa ne yapardın?","en iyi arkadaşın seni üç kelimeyle nasıl anlatır?","sevdiğin bir koku seni nereye götürür?","en çok neyi erteliyorsun?","kendini en rahat nerede hissediyorsun?","bir şeyi geri alabilsen ne alırdın?","hangi şarkı seni bir anda başka yere götürür?","bugün küçük de olsa gurur duyduğun şey ne?","yeni bir şey öğrenmek istesen ne olurdu?","hayatından çıkarmak istediğin bir alışkanlık var mı?","en son ne zaman gerçekten şaşırdın?","ideal bir sabahın nasıl olurdu?","en çok güvendiğin kişi kim?","bir sabah her şey değişmiş olsa ilk ne olurdu?","hiç yapmadığın ama yapmak istediğin bir şey var mı?","dünyada bir yeri görebilsen neresi olurdu?","hayatta en çok neye minnettarsın?","yalnız kalmayı sever misin, yoksa yorar mı?","bugünün en güzel anı neydi?","kendine en son ne zaman iyilik yaptın?"]]
};

const G={};
for(const k in B){const f=['comf','adv','push','opin','refl'].includes(k)?(p=>p[0]+' '+p[1]+p[2]):k==='ask'?(p=>(p[0]+' '+p[1]+p[2]).replace(/\s+/g,' ').trim()):(k==='ack'||k==='close')?(p=>p[0]+p[1]):null;
G[k]=mk(B[k],k==='qq'?200:400,f)}

const add=(a,x)=>{if(a)a.push(...x)};
const GPo=window.GP,FL=window.FLOW;
if(GPo){add(GPo.comf,G.comf);add(GPo.askn,G.ask);add(GPo.why,G.ask.slice(0,200));
add(GPo.push,G.push);add(GPo.opin,G.opin);add(GPo.pos,G.pos);add(GPo.neg,G.ack);add(GPo.refl,G.refl);add(GPo.close,G.close)}
if(FL)for(const k in FL){add(FL[k].comf,G.comf.slice(0,200));add(FL[k].adv,G.adv.slice(0,200));add(FL[k].opin,G.opin.slice(0,200));add(FL[k].ack,G.ack.slice(0,60))}
if(typeof CL!=='undefined')add(CL,G.ask.slice(0,250));
if(typeof CM!=='undefined')add(CM,G.comf.slice(0,100).concat(G.opin.slice(0,100)));
if(typeof QQ!=='undefined')add(QQ,G.qq);
window.WORDS={sentences:G,possible:Object.fromEntries(Object.keys(B).map(k=>[k,cnt(B[k])]))};
})();

/* ---- bilgi katmanı: spesifik sorulara spesifik cevap ----
   Her satır: ["anahtar kelimeler", "cevap 1", "cevap 2"...]
   "+" ile başlayan kelime tek başına yeter, diğerlerinden en az ikisi eşleşmeli.
   "$" ile biten kelime tam eşleşir. Satır ekledikçe bilgi büyür. */
(()=>{
const QA=[
["+domain alan adı","alan adı (domain), sitenin internetteki adresi: erensoen.com gibi. Bir kayıt şirketinden yıllık kiralanır, sonra DNS ile bir sunucuya bağlanır."],
["+github +pages hosting","GitHub Pages, repondaki HTML dosyalarını ücretsiz yayınlar. Repo ayarlarında Settings → Pages bölümünden dalı seçersin, adres github.io ile biter."],
["+python +javascript","hangisini öğreneceğin hedefine bağlı: tarayıcıda çalışan siteler için JavaScript, veri ve otomasyon için Python. İkisi de öğrenilebilir, birini seç ve bir projeyi bitir."],
["+html","HTML bir sayfanın iskeleti: başlık, paragraf, düğme gibi parçaları tarif eder. Görünümü CSS, davranışı JavaScript verir."],
["+css","CSS sayfanın giysisi: renk, boyut, yerleşim ve animasyon onunla yapılır. HTML ne olduğunu, CSS nasıl göründüğünü söyler."],
["+javascript","JavaScript sayfayı canlandıran dil: tıklamalara ve yazdıklarına tepki verir. Bu sitedeki gözler ve sohbet de ondan."],
["+python","Python okunması kolay bir dil. Veri, otomasyon ve yapay zekâda çok kullanılır, web sayfasında ise genelde sunucu tarafında çalışır."],
["+react","React, arayüzleri küçük parçalara bölerek yazmaya yarayan bir JavaScript kütüphanesi. Tek sayfalık küçük bir site için şart değil."],
["+https +ssl sertifika","HTTPS, tarayıcı ile site arasındaki bağlantıyı şifreler. GitHub Pages bunu ücretsiz sağlıyor; Settings → Pages'te “Enforce HTTPS” açık olsun."],
["+dns","DNS internetin telefon rehberi: alan adını sunucu adresine çevirir. Alan adını GitHub'a bağlarken DNS kayıtlarını düzenlersin."],
["+önbellek +cache","önbellek, tarayıcının sayfayı hızlı açmak için sakladığı kopya. Güncelleme görünmüyorsa Ctrl+F5 ile yeniden yükle."],
["+api$","API, iki yazılımın birbirine istek gönderip cevap almasının kuralı. Sitenin gerçek bir yapay zekâya bağlanması da bir API üzerinden olur."],
["+vpn","VPN, trafiğini başka bir sunucu üzerinden geçirip konumunu gizler. Güvenilir bir sağlayıcı seç, çünkü trafik ona görünür."],
["yapay zeka nedir","yapay zekâ, örneklerden öğrenerek tahmin eden ya da metin üreten yazılımlar için genel ad. Bu sayfadaki beyin onlardan değil, elle yazılmış kurallarla çalışıyor."],
["yapay zekâ nedir","yapay zekâ, örneklerden öğrenerek tahmin eden ya da metin üreten yazılımlar için genel ad. Bu sayfadaki beyin onlardan değil, elle yazılmış kurallarla çalışıyor."],
["dünya yaş","Dünya yaklaşık 4,5 milyar yaşında."],
["ışık hız","ışık boşlukta saniyede yaklaşık 300 bin kilometre gider."],
["güneş uzak mesafe","Güneş Dünya'dan yaklaşık 150 milyon kilometre uzakta; ışığı bize yaklaşık 8 dakikada ulaşır."],
["+gezegen kaç","Güneş Sistemi'nde 8 gezegen var: Merkür, Venüs, Dünya, Mars, Jüpiter, Satürn, Uranüs, Neptün."],
["en büyük gezegen","en büyük gezegen Jüpiter: içine yaklaşık 1.300 Dünya sığar."],
["su kayn derece","su deniz seviyesinde 100 derecede kaynar; yükseğe çıktıkça daha düşük derecede kaynar."],
["ay$ uzak","Ay Dünya'dan ortalama yaklaşık 384 bin kilometre uzakta."],
["+everest yüksek dağ","Everest, deniz seviyesinden yaklaşık 8.849 metreyle dünyanın en yüksek dağı."],
["türkiye başkent","Türkiye'nin başkenti Ankara."],
["kıta kaç","genelde 7 kıta sayılır: Asya, Afrika, Kuzey Amerika, Güney Amerika, Antarktika, Avrupa, Okyanusya."],
["+dna$","DNA, canlıların kalıtım bilgisini taşıyan çift sarmal bir molekül."],
["kara delik","kara delik, çekimi o kadar güçlü bir bölge ki ışık bile kaçamaz. Çok büyük yıldızlar çöktüğünde oluşabilir."],
["ses hız","ses havada yaklaşık saniyede 343 metre ilerler."],
["+vitamin","vitaminler vücudun az miktarda ihtiyaç duyduğu besin öğeleri. Dengeli beslenen biri çoğunu yemeklerden alır; takviye için doktora danışmak iyi."],
["çay demle dakika","çay genelde 10-15 dakika demlenir; daha uzunu acılaştırır."],
["yumurta dakika haşla","yumurtayı kaynar suda rafadan için 3-4, katı için 8-10 dakika haşla."],
["makarna dakika","makarnayı pakette yazan süre kadar kaynat, genelde 8-11 dakika. Bir dakika önce tadına bak."],
["ders çalış verim odak","pomodoro dene: 25 dakika çalış, 5 dakika mola ver. Telefonu başka odaya koy, en zor konuya sabah başla."],
["uyku düzen uyuyamıyorum uykusuz","uyku için: sabit saatte yat ve kalk, yatmadan bir saat önce ekranı bırak, odayı serin ve karanlık tut, öğleden sonra kafeini azalt. Aylardır sürüyorsa doktora söyle."],
["motivasyon isteksiz","motivasyonu beklemek yerine 2 dakikalık bir başlangıç yap. Çoğu zaman başlamak isteği getirir, tersi değil."],
["+erteli","ertelemenin ilacı işi küçültmek: ilk parçayı 5 dakikaya sığdır ve sadece onu yap."],
["stres başa çık","stres için en hızlı üçü: yavaş nefes (4 say, 4 tut, 4 ver), kısa yürüyüş ve yapılacakları kâğıda dökmek. Uyku da bunun temeli."],
["sınav kaygı","sınav kaygısında kolay sorularla başla, nefesini yavaşlat, “ya olursa” yerine “şu an ne yapabilirim” diye sor. Önceki gün erken uyumak çok işe yarar."],
["arkadaş edin","yeni arkadaş için ortak bir aktivite bul: kurs, spor, gönüllülük. Aynı yerde düzenli bulunmak en işe yarayan yol."],
["ilk buluşma","ilk buluşmada sade ve kısa bir yer seç, çok soru sor, kendin ol. Amaç etkilemek değil, rahat edip etmediğini görmek."],
["özür dile","iyi bir özür kısa, net ve bahanesiz olur: ne olduğunu söyle, sorumluluğu al, nasıl düzelteceğini belirt."],
["kıskanç","kıskançlık çoğu zaman güvensizlikten gelir. Karşındakini suçlamadan “şöyle hissettim” demek, kontrol etmekten çok daha işe yarar."],
["para biriktir","gelir gelir gelmez %10-20'sini ayır, kalanıyla harca. Küçük ama sabit miktar, büyük ama kararsız miktardan iyidir."],
["borç kapat","borçları listele, faizi en yüksek olanı önce kapat, yeni borç almadan ilerle. Ödeme zorlaşırsa bankayla yapılandırmayı konuş."],
["cv özgeçmiş","CV'ni bir sayfa tut, görev listesi yerine sonuçları yaz (“satışı %20 artırdım” gibi) ve ilana göre anahtar kelimeleri ayarla."],
["mülakat","mülakata gitmeden şirketi araştır, 3 hikâye hazırla (başarı, hata, takım çalışması) ve sonunda sen de soru sor."],
["sağlıklı beslen","mümkün olduğunca işlenmemiş yemek, bol sebze ve su. Mükemmel olmak yerine öğünlerin çoğunda iyi seçim yap."],
["spor başla","haftada 3 gün 20-30 dakikalık yürüyüşle başla, alışınca süreyi ya da hızı artır. Düzenli olmak şiddetli olmaktan önemli."],
["kahve zarar","ılımlı miktarda kahve çoğu yetişkin için sorun olmaz; uykunu bozuyor ya da çarpıntı yapıyorsa azalt. Sağlık sorunun varsa doktora sor."],
["su litre içmeli","ihtiyaç kişiye ve havaya göre değişir; idrar rengin açık sarıysa genelde yeterlidir."],
["+meditasyon","günde 5 dakika, sadece nefesine odaklanarak başla. Dağılınca fark edip dönmek zaten antrenman."],
["dil öğren yabancı ingilizce","dil için her gün 15-20 dakika dinle, konuş ve kendi cümlelerini kur. Büyük hamleden çok süreklilik kazandırır."],
["kitap öner","kısa ve akıcı bir romanla başla. İlgi alanını (macera, bilim, aşk, korku) söylersen daha net önerebilirim."],
["kilo ver","ani diyetler uzun sürmez; uyku, yürüyüş ve porsiyon kontrolüyle yavaş git. Ciddi bir hedefin varsa diyetisyene danış."],
["yazılım kod öğren","bir dil seç (JavaScript ya da Python) ve her gün küçük bir şey yaz. Video izlemek değil, kendi küçük projeni yapmak öğretir."],
["kendi site yap","tek bir HTML dosyası yaz, GitHub'a yükle ve Pages'i aç. Bu sayfa da tam olarak böyle yapıldı."],
["telefon bağımlı","bildirimleri kapat, telefonu yatak odasından çıkar ve uygulamalara süre sınırı koy. İlk hafta zor, sonra rahatlıyor."],
["eski sevgili engel","eskiyi sessize almak ya da engellemek yaranın kapanması için iyi bir mola olabilir. Sonra istersen geri açarsın."],
["site nasıl yapıl","bu site bir HTML dosyası ve iki JavaScript dosyasından oluşuyor. Sunucu yok, hepsi senin tarayıcında çalışıyor."],
["veri saklıyor kaydediyor","yazdıkların sadece senin tarayıcında kalıyor, ben bir yere göndermiyorum. Adın ve ziyaret sayın tarayıcında saklanan tek şey."],
["uyku saat kaç","yetişkinler için genelde 7-9 saat uyku öneriliyor. İhtiyaç kişiden kişiye değişir."]
];
const PR=([k,...a])=>({k:k.split(' ').map(x=>({w:x.replace(/^\+|\$$/g,''),s:x[0]==='+'?2:1,e:x.endsWith('$')})),a});
QA.forEach((r,i)=>QA[i]=PR(r));
window.QA_ADD=rows=>rows.forEach(r=>QA.push(PR(r)));
const tok=s=>s.toLocaleLowerCase('tr').replace(/[^a-zçğıöşü0-9\s]/g,' ').split(/\s+/).filter(Boolean);
function best(s){const T=tok(s);let b=null,bs=0;
for(const e of QA){let sc=0;for(const k of e.k)if(T.some(t=>k.e?t===k.w:t.startsWith(k.w)))sc+=k.s;if(sc>bs){bs=sc;b=e}}
return bs>=2?b:null}
const QL=/\?|\b(nedir|nasıl|neden|niye|kaç|kimdir|hangi|ne kadar|ne zaman|nerede|ne demek|anlat|öner|söyler misin)\b|\bm[ıiuü]\b/;
const FACT=/\b(nedir|kaç|kimdir|kim|hangi|nerede|ne zaman|ne demek|ne kadar)\b/;
const FACT2=/\b(nedir|kaçtır|kimdir|hangisi|ne demek|formülü|başkenti)\b|kaç (km|kilometre|metre|derece|yıl|gün|saat|kişi|tane|litre|dakika)/;
const honest=()=>{const names=[...new Set(QA.map(e=>e.k.map(x=>x.w).sort((p,q)=>q.length-p.length)[0]))].sort(()=>Math.random()-.5).slice(0,5).join(', ');talk(['bu konuda kesin bir şey bilmiyorum, uydurmak istemem.','şu konularda daha iyiyim: '+names+'.','aynı soruyu başka kelimelerle sorarsan belki yakalarım.'])};
const prev=brain;
brain=function(s,txt){
if(!/intihar|ölmek istiyorum|kendime zarar|yaşamak istemiyorum/.test(s)&&(QL.test(s)||s.split(/\s+/).length<=4)){
const e=best(s);
if(e&&!(pending&&!/\?|nedir|nasıl/.test(s))){
talk([...e.a,...(Math.random()<.5?[pu(["devamını sorarsan detaylandırırım.","bu kısa hâli, derine inebiliriz.","bunu senin durumuna uyarlamamı istersen anlat."])]:[])]);return true}
if(!e&&!pending&&FACT2.test(s)){honest();return true}}
return prev(s,txt)};
const fb=fallback;
fallback=function(s,txt){
if(FACT.test(s)){
const names=[...new Set(QA.map(e=>e.k.map(x=>x.w).sort((p,q)=>q.length-p.length)[0]))].sort(()=>Math.random()-.5).slice(0,5).join(', ');
talk(["bu konuda kesin bir şey bilmiyorum, uydurmak istemem.","şu konularda daha iyiyim: "+names+".","aynı soruyu başka kelimelerle sorarsan belki yakalarım."]);return}
fb(s,txt)};
window.QA_COUNT=QA.length;
})();
['bilgi2.js','bilgi3.js','bilgi4.js','bilgi5.js'].forEach(f=>{const e=document.createElement('script');e.src=f;e.async=false;e.onerror=()=>e.remove();document.body.appendChild(e)});
