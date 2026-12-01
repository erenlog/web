/* brain.js: erensoen.com sohbet beyni.
   Genişletmek için: FLOW (konu akışları) ve GP (genel cümle havuzları) bölümlerine satır ekle. */
(()=>{
const CR=/intihar|ölmek istiyorum|kendime zarar|yaşamak istemiyorum/;
const STOP=/\b(sussana|sus artık|sus be|kes şunu|rahat bırak|yeter artık|yeter be)\b|konuşmak istemiyorum|konuşma artık/;
const LATER=/başka zaman|sonra konuşuruz|şimdi değil|vazgeçtim|boşver|\bneyse\b/;
const OPIN=/\bsence\b|ne düşünüyorsun|fikrin ne|sen olsan|ne yapmalıyım|ne yapayım|ne dersin|tavsiyen/;
const DISAG=/yok öyle değil|hayır öyle|katılmıyorum|yanlış söylüyorsun|öyle değil|saçmalıyorsun|alakası yok/;
const AGREE=/haklısın|\baynen\b|doğru söylüyorsun|katılıyorum|evet doğru/;
const GEN=/\b(herkes|hiç kimse|kimse|asla|hiçbir zaman|her zaman|hep|kesinlikle|tamamen|hiçbir şey)\b/;
const NEG=/üzgün|mutsuz|kötü|ağla|moralim|içim|boğul|bunald|yıkıl|kırıl|acı|sinir|kızgın|öfke|nefret|bıktım|korku|endişe|kaygı|panik|stres|yalnız|yorgun|yoruldum|dayanamıyorum|tükend|berbat|çaresiz/;
const POS=/mutlu|sevindim|harika|süper|çok iyi|başardım|kazandım|geçtim|tebrik|güzel haber/;
const ctx={t:null,n:0};
const F=(re,ack,ask,opin,comf,adv,sub)=>({re,ack,ask,opin,comf,adv,sub});

const FLOW={
ayrılık:F(/sevgilimden|sevgilim|ayrıldık|ayrıldım|ayrılık|terk etti|beni bıraktı|aldattı|barışmak|eski sevgili|\bexim\b/,
["ay kanka, çok üzüldüm.","bu çok zor bir şey, anlıyorum.","sağ ol söylediğin için, kolay değil.","ah be, bu cümleyi yazmak bile zordur."],
["ne zaman oldu bu?","sen mi bıraktın, o mu?","nasıl oldu, kavga mı yoksa yavaş yavaş mı soğudunuz?","ne kadar süredir birlikteydiniz?","şu an en çok neyi özlüyorsun?","kafandaki en yüksek düşünce ne?","arkadaşlarına anlattın mı?","yemek, uyku, nasıl gidiyor?","en çok hangi anı aklına geliyor?"],
["bence şu an karar verme, önce nefes al. büyük kararları üzüntünün tepesinde vermemek lazım.","bence kendine zaman tanı. ona yazmadan önce bir gece bekle, sabah hâlâ yazmak istiyorsan o zaman bakarsın.","açık söyleyeyim: bence acıyı bastırmak yerine yaşamak daha çabuk geçirir. ama kendini yalnız bırakma."],
["buradayım. acele etmeden anlat.","bu acı gerçek ama geçici.","kendine sert davranma, şu an zaten yeterince zor.","iyi ki yazdın, içinde tutmak ağır gelir.","ağlamak istiyorsan ağla, bunda utanılacak bir şey yok."],
["küçük bir şey: bugün su iç, biraz yürü, telefonu bir saat uzak tut.","gece çok düşünüyorsan bir kâğıda yaz, kafandan çıkar.","bir arkadaşına “bugün biraz zor, konuşabilir miyiz” yazmak çok işe yarıyor.","bir süre onun hesaplarına bakma. her bakış yarayı yeniden açıyor."],
[[/aldat/,["ya bu çok kötü. güven kırılınca her şey bir anda anlam değiştiriyor.","öfkeni de kırgınlığını da hak ediyorsun. ikisi de normal.","sana yapılan şey senin değerini azaltmaz, onun seçimini gösterir."]],
[/ben bıraktım|ben ayrıldım|ben bitirdim/,["bırakan taraf olmak da kolay değil. suçluluk, rahatlama, özlem aynı anda gelebilir.","kararı veren sensen bir sebebi vardı. ama sebebi bilmek acıyı hemen dindirmiyor."]],
[/o bıraktı|beni bıraktı|terk etti|o ayrıldı/,["bırakılmak insanın değerini sorgulatıyor. ama bu senin eksikliğin değil, onun seçimi.","bunu hazmetmek zaman alır. şu an hissettiğin her şey normal."]],
[/özl|uzak dur|mesaj atmak|yazmak istiyorum/,["özlemek çoğu zaman o insanla değil, o zamanla ilgilidir. alışkanlık da çok güçlü.","özlediğinde yazmak istersen önce bana yaz, sonra karar ver."]],
[/barış|geri dön|tekrar/,["geri dönmek istemek çok insanca. ama kendine şunu sor: aynı şeyler yeniden olursa dayanabilir miyim?","acele etme. ilk haftalarda verdiğin karar çoğu zaman duygunun kararı oluyor."]],
[/yalnız|kimse yok|tek başıma/,["yalnız hissetmek ayrılığın en sinsi yanı. ama bu his kalıcı değil.","bugün bir arkadaşına yaz. uzun konuşmak zorunda değil, “neredesin” yeter."]],
[/unut|geçecek mi|ne zaman geçer/,["geçer. herkes için aynı sürede değil ama geçer. bugün en ağır gün gibi gelse bile bu doğru."]],
[/nefret|öfke|sinir/,["öfke de yasın bir parçası. onu bastırma ama bir kişiye zarar verecek bir şeye dönüşmesin."]]]),
iş:F(/işten (çıkar|çıkt|kov|ayrıl)|işimi kaybettim|işsiz|patron|iş görüşme|mülakat|işim|\bzam\b|mobbing/,
["işle ilgili şeyler insanı gerçekten yoruyor.","anlıyorum, iş hayatı insanın kendine bakışını da etkiliyor."],
["tam olarak ne oldu?","bu durum ne zamandır sürüyor?","en çok seni ne yoruyor?","başka bir seçeneğin var mı sence?"],
["bence önce kendini işinle özdeşleştirme. işte kötü gün geçirmek kötü bir insan olmak demek değil.","bence bir plan yap ama bugün değil, kafan sakinleşince."],
["işin değeri seni tanımlamaz.","bunu yaşayan çok insan var, tek değilsin."],
["yarın için sadece bir küçük adım yaz, hepsini değil.","bir iş arkadaşına durumu anlatmak bile rahatlatır."],
[[/kov|çıkar/,["bu bir yenilgi değil, beklenmedik bir kapı kapanması. çok sarsıcı ama devamı var."]]]),
sınav:F(/sınav|kaldım|geçemedim|\bnot\b|üniversite|puan|\bders\b|okul/,
["sınav stresi gerçekten ağır olabiliyor.","anlıyorum, bu tür şeyler insanı çok yıpratıyor."],
["hangi sınav, ne zaman?","en çok neyi sevmedin?","şu an ne durumdasın, hazır mısın?","sence kendine yeterince acımasız mısın?"],
["bence bir notun seni tanımlamasına izin verme. başka denemeler olur.","bence plan yap: küçük parçalara böl, her gün biraz."],
["tek bir sınav tüm hayatını belirlemiyor.","kendine biraz nefes ver, bu da zamanla geçer."],
["25 dakika çalış, 5 dakika mola ver. yeni bir ritim kurmak yardım eder.","uyku çok önemli, ders çalışmaktan bile."],
[[/kaldım|geçemedim/,["bu çok sinir bozucu, biliyorum. ama bu seni zayıf yapmaz. nerede hata olduğunu bulabiliriz."]]]),
aile:F(/annem|babam|ailem|kardeşim|ev(de)? kavga|ebeveyn/,
["aile meseleleri en yakın yerden vurur.","anlıyorum, aile söz konusu olunca her şey daha karışık."],
["tam olarak ne oldu?","bu ilk mi, yoksa sürekli mi oluyor?","seni en çok ne rahatsız etti?","onlar bunu biliyor mu?"],
["bence önce sakinleşmeden konuşma. öfkeyle söylenen cümleler geri alınamıyor.","bence ortak bir şey bulmaya çalış: ikiniz de aslında aynı şeyi istiyor olabilirsiniz."],
["aileyle yaşanan sorunlar insanı çok yoruyor, normal.","sevmek ve kızmak aynı anda mümkün."],
["bir gün ara ver, sonra sakin kafayla konuşmayı dene.","duygunu “sen şunu yaptın” yerine “ben şöyle hissettim” diye anlat."],
[[/kavga/,["kavgalar çoğu zaman asıl meseleyi saklıyor. altında ne var, biraz bakalım."]]]),
arkadaş:F(/arkadaşım|dostum|küstük|\bküs\b|arkadaşlık/,
["arkadaşlık sorunları insanı şaşırtıyor, çünkü güven üzerine kurulu.","anlıyorum, bu zor olabilir."],
["ne oldu aranızda?","bu sende ne hissettirdi?","onunla bir daha konuşmayı düşünüyor musun?","bu ilk kez mi oldu?"],
["bence bazen susmak da bir cevap, ama sonsuza kadar olmaz.","bence bir kere net şekilde konuşmak ikisine de iyi gelir."],
["iyi arkadaşlık bile bazen sarsılıyor.","bu seni kötü yapmaz, sadece insan yapar."],
["tek cümlelik bir mesaj at: “konuşmak ister misin?”","biraz zaman ver, sonra bir kez daha dene."],
[[/küs/,["küslükler uzadıkça kimin haklı olduğundan çok kimin ilk adımı atacağı önemli oluyor."]]]),
öfke:F(/sinirliyim|kızgınım|öfkeli|çıldır|deliriyorum|nefret ediyorum|çok sinir/,
["öfke gerçek bir duygu, bastırma.","tamam, anladım. kızgınsın ve bu normal."],
["kime ya da neye kızgınsın?","ne oldu da bu kadar sinirlendin?","bu öfke yeni mi, birikmiş mi?","şu an yanında biri var mı?"],
["bence önce bir dakika ara ver, sonra konuş. öfkeyle gönderilen mesaj pişmanlık getirir.","bence kızdığın şey aslında seni üzen bir şeyi saklıyor olabilir."],
["öfkelenmek kötü biri olmak değil.","buradayım, boşalt içini."],
["derin bir nefes al, dört say, tut, dört say, ver. üç kez yap.","yürüyüş öfkeyi en çabuk dağıtan şeylerden."],
[[/nefret/,["nefret güçlü bir kelime. çoğu zaman altında çok büyük bir kırgınlık oluyor."]]]),
kaygı:F(/endişe|kaygı|panik|gergin|stresli|korkuyorum|geleceğim|ya olursa/,
["kaygı çok yorucu, gelecek sürekli kafada dönüyor.","anlıyorum, kafanın içindeki ses durmak bilmiyor."],
["tam olarak ne korkutuyor seni?","bu düşünce ne zaman başladı?","bunun olma ihtimali sence ne kadar?","bedeninde bir yerde hissediyor musun?"],
["bence düşüncelerin hepsi gerçek değil. çoğu “ya olursa” ve çoğu olmuyor.","bence şu an yapabileceğin tek şeye odaklan, geri kalanı sonra."],
["kaygılanmak seni zayıf yapmaz.","bu hisler geçiyor, bir dalga gibi."],
["çevrende gördüğün beş şeyi say, sonra duyduğun dört şeyi. bu seni şimdiye çeker.","bir kâğıda endişelerini yaz, hangisi senin elinde ayır."],
[[/geleceğim/,["gelecek belirsiz, evet. ama bugün atabileceğin küçük adım hep var."]]]),
yalnızlık:F(/yalnızım|kimsem yok|yalnız hissediyorum|tek başımayım|sevilmiyorum/,
["yalnız hissetmek çok ağır olabilir.","bunu yazman cesaret ister."],
["bu his ne zamandır sürüyor?","yakınında konuşabileceğin biri var mı?","en son ne zaman biriyle uzun uzun konuştun?","seni kim anlar sence?"],
["bence yalnızlık sosyal olmamaktan çok anlaşılmamaktan gelir. bir kişi bile fark yaratır.","bence küçük adımlardan başla: bir mesaj, bir selam, bir kahve."],
["buradayım, yalnız değilsin şu an.","bu his gelip geçici, hayatın tamamı değil."],
["bugün birine sadece “nasılsın” yaz.","kalabalıkta olmak yerine bir kişiyle derin konuşmak bazen daha iyi."],
[[/sevilmiyorum/,["sevilmediğini hissetmek acıtır. ama his gerçek olmayabilir. sevilmeyi hak ettiğin kesin."]]])
};

const GP={
push:["“herkes” demek biraz fazla bence, istisnalar hep var.","hiç kimse mi? bence bu kadar kesin olmasa gerek.","her zaman? bir gün bile farklı olmamış mıydı?","kesinlik güzel ama hayat nadiren kesin.","bu biraz genelleme olmuş, katılmıyorum.","“asla” kelimesine hep şüpheyle bakarım, bir örnek var mı?"],
ask:["bir örnek verir misin?","sence ne zaman farklı olmuştu?","bunu neye dayandırıyorsun?","peki karşı bir örnek var mı?","bu inancı nereden aldın?"],
opin:["açıkçası bence bu işin iki tarafı var.","bence önce kendi içinden ne istediğini dinlemek lazım.","bana sorarsan acele etmemek en iyisi.","bence küçük bir deneme yapıp bakmak mantıklı.","kesin bilmiyorum ama içgüdüm şöyle diyor: yavaş git, ama dur."],
why:["sen neden öyle düşünüyorsun?","senin içinden ne geliyor?","bu seçeneklerden hangisi seni rahatlatıyor?","seni en çok ne durduruyor?"],
dis:["tamam, haklı olabilirsin. sen nasıl görüyorsun?","peki, yanlış anladıysam düzelt: sen ne demek istedin?","katılmıyorsan söyle, tartışırız. ama kavga etmeden.","olabilir, ben hata yapabilirim. senin gördüğün ne?"],
agr:["iyi, aynı yerdeyiz. bir adım daha ileri gidelim.","güzel, bunu seninle konuşmak keyifli.","o zaman bu konuda hemfikiriz. peki sonraki adım ne?"],
pos:["ay çok iyi, buna sevindim.","vay, güzel haber bu.","kutlarım kanka!","bu hoşuma gitti, kendini kutla biraz."],
askp:["ne oldu, anlat bakalım?","bunda sana en çok ne iyi geldi?","bunu paylaştığın biri var mı?"],
neg:["hmm, bu kolay değil.","anlıyorum, zor görünüyor.","bunu duyduğuma üzüldüm."],
comf:["buradayım.","bu his geçecek.","kendine nazik ol.","acele etmeden konuş."],
askn:["ne oldu, anlatır mısın?","en çok ne zorluyor seni?","bu ne zamandır böyle?"],
refl:["“§” dedin. bu sende nasıl bir his bırakıyor?","“§” üzerine düşünüyorum, daha çok anlat.","“§” kelimesi çok şey saklıyor gibi.","bir de şuna bakalım: “§” senin için ne demek?"],
close:["bunu konuştuğumuza sevindim. istediğin zaman dön, ben buradayım.","bence bugün yeterince açıldın. kendine iyi bak, ben burada beklerim."]
};

const kw=s=>s.split(/\s+/).filter(x=>x.length>4&&!/(yorum|yorsun|dım|dim|dum|düm|mak|mek|ıyor|iyor|uyor|üyor)$/.test(x)).sort((a,b)=>b.length-a.length)[0];
function flow(t,s){
const f=FLOW[t],L=[];ctx.n++;
const hit=f.sub.find(x=>x[0].test(s));
if(ctx.n===1){L.push(pu(f.ack));if(hit)L.push(...hit[1]);L.push(pu(f.ask))}
else if(ctx.n>=8){L.push(pu(GP.close));ctx.t=null;ctx.n=0}
else if(OPIN.test(s))L.push(pu(f.opin),pu(GP.why));
else if(GEN.test(s)&&Math.random()<.7)L.push(pu(GP.push),pu(GP.ask));
else if(hit)L.push(...hit[1],...(Math.random()<.5?[pu(f.ask)]:[]));
else if(DISAG.test(s))L.push(pu(GP.dis));
else if(NEG.test(s))L.push(pu(f.comf),pu(f.ask));
else if(ctx.n%3===0)L.push(pu(f.adv));
else{const k=kw(s);L.push(k?pu(GP.refl).split('§').join(k):pu(GP.comf),pu(f.ask))}
talk(L)}
function deep(s){
let t=null;for(const k in FLOW)if(FLOW[k].re.test(s)){t=k;break}
const other=POS.test(s)||kbMatch(s)||/oyun|bilmece|şaka|fıkra|bakışalım|sırrını/.test(s)||(SM.some(x=>x[0].test(s))&&!NEG.test(s));
if(!t&&ctx.t&&!other)t=ctx.t;
if(t){if(t!==ctx.t){ctx.t=t;ctx.n=0}flow(t,s);return true}
ctx.t=null;
if(GEN.test(s)&&Math.random()<.65){talk([pu(GP.push),pu(GP.ask)]);return true}
if(OPIN.test(s)){talk([pu(GP.opin),pu(GP.why)]);return true}
if(DISAG.test(s)){talk([pu(GP.dis)]);return true}
if(AGREE.test(s)){talk([pu(GP.agr)]);return true}
if(POS.test(s)){talk([pu(GP.pos),pu(GP.askp)]);return true}
if(NEG.test(s)){talk([pu(GP.neg),pu(GP.comf),pu(GP.askn)]);return true}
return false}

/* --- bağlam: son söylediğimi hatırla, kopuk cevap verme --- */
let lastBot=[];const botHist=[];
const _talk=talk;talk=function(L,m,n){lastBot=L.slice();botHist.push(...L);while(botHist.length>30)botHist.shift();return _talk.apply(this,arguments)};
OP.short=["anladım.","tamam, buradayım.","peki, devam et."];
OP.long=["hepsini okudum.","tamam, anlıyorum.","bunu yazman iyi oldu."];
OP.d=OP.d.filter(x=>!/^(hm|hmm|peki\.)/.test(x));
const SWEAR=/\bamk\b|\baq\b|siktir|\blan\b|\bmk\b/;
const META_WHAT=/ne dedin|tekrar söyle|ne yazdın|ne diyorsun|ne diyon|ne demek istedin|sonra ne diyon/;
const META_BAD=/ne alaka|alakasız|alakası yok|saçma|yanlış anladın|anlamadın|anlamıyorsun|dinlemiyorsun|bu mu akıllı|bu ne\b/;
const META_MEM=/hatırlamıyor|aklında mı|unuttun|hatırlıyor musun/;
const CANT=s=>/\b(?!tamam\b)\w{3,}(?:amam|emem)\b/.test(s)||/^(istemiyorum|bilmiyorum|bilmem|hatırlamıyorum|gerek yok|olmaz)\b/.test(s);
const cut=(x,n)=>x.length>n?x.slice(0,n):x;
function meta(s){
if(s.length>=10&&!/\?$/.test(s)&&botHist.some(l=>l.includes(s))){talk(["evet, bunu ben söylemiştim.",pu(["ama yerinde bir cümle değildi, kabul.","sen ne düşünüyorsun bu konuda?"])]);return true}
const prev=lastU.length>1?cut(lastU[lastU.length-2],60):'',b=([...lastBot].reverse().find(x=>x.length<=90)||cut(lastBot[lastBot.length-1]||'',90)).replace(/[“”]/g,'');
if(META_BAD.test(s)){talk([pu(["haklısın, ipi kaçırdım.","pardon, alakasız bir şey söyledim.","tamam, yanlış anladım galiba.","haklısın, cevabım yan yola sapmış."]),prev?"sen “"+prev+"” demiştin. bunu bir daha kendi cümlenle anlatır mısın? bu sefer sadece sana odaklanıyorum.":"bir daha anlatır mısın? bu sefer dikkatle dinleyeceğim."]);return true}
if(META_WHAT.test(s)){talk([b?"en son şunu demiştim: “"+b+"”":"henüz bir şey söylemedim ki.",pu(["senin aklına takılan neydi?","buna ne cevap verirdin?","bunu açık söyleyeyim: seni anlamak istiyorum."])]);return true}
if(META_MEM.test(s)){talk(["bu sohbette yazdıklarını hatırlıyorum."+(prev?" en son “"+prev+"” demiştin.":""),"sayfayı kapatınca hepsini unutuyorum, sadece adını ve ziyaret sayını tarayıcında tutarım."]);return true}
return false}

const old=brain;
brain=function(s,txt){
if(CR.test(s))return old(s,txt);
if(STOP.test(s)){pending=null;autoN=99;ctx.t=null;talk([pu(["tamam kanka, sustum.","tamam, sessizim.","peki, geri çekildim. istediğinde yaz.","anlaşıldı, ses yok."])]);return true}
if(LATER.test(s)&&s.split(/\s+/).length<8){pending=null;autoN=99;talk([pu(["tamam, acelesi yok. istediğin zaman dön.","olur, bırakalım. hazır olunca konuşuruz.","peki. konu kapanmıyor, sadece bekliyor."])]);return true}
if(meta(s))return true;
if(!pending&&lastBot.length&&CANT(s)){talk([pu(["tamam, zorlamam. buradayım, sorun değil.","olur, hiç boşaltma. konuşmak zorunda değiliz.","anlaşıldı, o kısmı bırakalım."]),pu(["istersen küçük başlayalım: şu an tek kelimeyle ne hissediyorsun?","ya da başka bir şeyden konuşalım, sen seç.","acele yok, hazır olunca devam ederiz."])]);return true}
if(SWEAR.test(s)&&!pending&&!ctx.t){ctx.t='öfke';ctx.n=1;talk(["sakin ol kanka, ben sadece bir dosyayım.","ama sinirli olduğun belli. ne oldu?"]);return true}
if(pending)return old(s,txt);
if(deep(s))return true;
return old(s,txt)};
window.FLOW=FLOW;window.GP=GP;
})();
