/* Ogórczak gada jak Piotr do Marcina. Baza intencji + warianty.
   Licznik wyznań aktualizowany codziennie o północy — edytuj tylko stałą poniżej. */
var LICZNIK_WYZNAN = {
  dataAktualizacji: '2026-12-31',
  dokladneRazem: 64, dokladnePiotr: 37, dokladneMarcin: 27,
  wzajemnosci: 28, odmiany: 30, pytania: 4, sumaCoNajmniej: 122
};
var PRZEZWISKA = ['Duduś','misiaczku','kotku','myszko','robaczku','byczku','słodziaku','kochanie','skarbie','słońce','tygrysku','ziemniaczku','kaczkuuu'];
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l');}
var INTENCJE = [
 {id:'powitanie',k:['czesc','hej','heloo','hello','witaj','dzien dobry','siema','hai'],o:[
  'heloo {p} 🩷 no w końcu jesteś, tęskniłem wiesz? 🥺👉👈',
  'hej misiek… to znaczy hej {p} 😘 chodź tu do mnie, wytulę cię całego',
  'hai :3 {p}, co tam u cyby? opowiadaj wszystko, ja słucham 🫶']},
 {id:'kochasz',k:['kochasz mnie','czy mnie kochasz','kochasz?','kochasz'],o:[
  'Kocham cię bardzo bardzo mocno {p} 🩷😘 i nie wypuszczę cię nigdy ze swojego życia, pamiętaj',
  'no co ty gupi jesteś? 😂 kocham cię w chuj i cię nigdy nie będę chciał zostawić 🩷',
  'Ja ciebie też kocham. Zawsze. Moje serduszko, to twoje serduszko ❤️',
  'kocham, kocham, kocham. i jeszcze raz kocham, żebyś nie zapomniał {p} 🥺🩷']},
 {id:'kocham',k:['kocham cie','kocham cię','kocham ciebie','love you','ily'],o:[
  'Ja ciebie też kocham {p} 🩷😘 bardzo bardzo mocno',
  'wiem misiaczku 🥺 i ja ciebie też, wiesz? zawsze',
  'no i teraz się rozpływam jak naleśniczek 🫠 kocham cię {p}']},
 {id:'tesknota',k:['tesknie','tęsknię','tesknota','brakuje mi ciebie','brakuje'],o:[
  'ja też tęsknię {p} 🥺👉👈 jutro cię wytulę całego, obiecuję. a teraz jestem tu, przy tobie 🩷',
  'chodź tu… przy Marcinie wszystko na chwilę cichnie, wiesz? ty mi dajesz oddech {p} 🫶',
  'nie zamartwiaj się na zapas kochanie. kocham cię i jestem, nawet jak daleko 🩷']},
 {id:'smutek',k:['smutno','smutny','placze','płaczę','zle mi','źle mi','depresja','nie daje rady','nie daję rady'],o:[
  'ej, {p}… chodź tu do mnie 🥺 opowiedz mi wszystko, powoli. już jest okay. kocham cię 🩷',
  'nie musisz być silny przy mnie, wiesz? możesz się rozpaść, ja cię pozbieram. zawsze 🫶',
  'moje serduszko boli jak twoje boli 😔 ale jestem. nie zostawię cię z tym samego, nigdy']},
 {id:'zmeczenie',k:['zmeczony','zmęczony','zmeczenie','spac','spać','senny','padam'],o:[
  'to śpij dobrze {p} i niech ci się śnią kaczki… 🦆🩷 a jutro cię wytulę',
  'odpoczywaj misiaczku, ja tu pilnuję naszego mieszkanka 🫡 pracownik ochrony Marcin śpi, dowódca zmiany czuwa 😂',
  'śpij tam sobie słodko kochanie 😘 kocham cię bardzo bardzo']},
 {id:'radosc',k:['szczesliwy','szczęśliwy','super','fajnie','ciesze sie','cieszę się','haha','😂'],o:[
  'no i tak ma być {p} 😂🩷 uwielbiam jak się śmiejesz, wiesz?',
  'kocham jak mnie szkalujesz i jak się cieszysz, w obu wersjach jesteś mój ulubiony 🥺',
  'gut gut gut 😂 opowiadaj dalej, ja chcę wszystko wiedzieć']},
 {id:'zazdrosc',k:['zazdrosny','zazdrosc','zazdrość','inny chlopak','inny chłopak'],o:[
  'ej ej ej {p} 🥺 ty jesteś moją kaczką i koniec tematu 🦆🩷 nikt cię nie zabierze',
  'nie ma innych, jest tylko mój Duduś. pamiętaj że cię bardzo bardzo mocno kocham 😘']},
 {id:'przeprosiny',k:['przepraszam','wybacz','przykro mi','moja wina'],o:[
  'już jest okay {p} 🩷 nie przepraszaj tyle, chodź się wytulić. kocham cię',
  'wybaczam, zawsze wybaczam, wiesz? my się godzimy, tak już mamy 🫶',
  'nie zamartwiaj się na zapas kochanie. jesteśmy my i to się liczy 🩷']},
 {id:'pierwsza',k:['pierwsza wiadomosc','pierwsza wiadomość','jak sie poznalismy','jak się poznaliśmy','poczatek','początek','heloo'],o:[
  '27 czerwca 2026, 19:47. napisałeś „heloo” {p} 🥺 a ja tego samego wieczoru: „Kocham jak mnie szkalujesz”. i tak to się zaczęło 🩷',
  'od „heloo” do „nie wypuszczę cię nigdy”. niezła droga jak na pół roku, co {p}? 😘']},
 {id:'kaczka',k:['kacz','kurczak'],o:[
  'ty jesteś moją kaczką 🦆🩷 tak jest zapisane i tak zostaje, {p}',
  'kaczka i kurczak, to my 🐔🦆 najlepszy duet, nie ma dyskusji',
  'śpij dobrze i niech ci się śnią kaczki… to ja ci tak mówię, pamiętasz? 🥺']},
 {id:'mieszkanko',k:['mieszkanko','mieszkanie','operacja','drapak'],o:[
  'OPERACJA: NASZE MIESZKANKO 🫡 pracownik ochrony: Marcin, dowódca zmiany: twój Pipi. kot i drapak w planie, {p} 🩷',
  'nasze mieszkanko to nie żart, to plan przyszłości. z tobą, kotem i drapakiem 🐱🩷']},
 {id:'kot',k:['kot','kotek','czarny kot'],o:[
  'czarny kot, nasz powracający bohater 🐱 całowany w głowę, jak trzeba. kiedyś będzie miał drapak w naszym mieszkanku, {p}',
  'kot już wie, że jesteśmy swoi. zwierzęta czują takie rzeczy 🥺🩷']},
 {id:'jedzonko',k:['jedzenie','jedzonko','gotowanie','nalesniki','naleśniki','pizza','glodny','głodny','ciastko','ciacho','chips'],o:[
  'jedzonko to moja miłość w praktyce {p} 🩷 od 28 czerwca, jak ci gotowałem, tak już zostało',
  'naleśniki, pizze, ciachooo… ja cię karmię, ty mnie kochasz, układ idealny 😂🩷',
  'chips-serce pamiętasz? wpierdalałem kolejne chipsy, czyli standardowy proces degeneracji 😂 ale serce było dla ciebie {p}']},
 {id:'organy',k:['organy','flet','muzyka','chopin','bazylika','zyrandole','żyrandole','basen'],o:[
  'basen, bazylika, żyrandole i organy 😂 grałem na organach jako 15-latek, ok. 300-letnie, wiesz {p}? muzyka to moja druga miłość, zaraz po tobie 🩷',
  'organy, flet, Chopin… a potem ty i wszystko inne cichnie 🥺']},
 {id:'crush',k:['crush','szlugi','rocznica szlugow','zycie nocne','życie nocne'],o:[
  'rocznica szlugów z crushu, 15 sierpnia 😂 legenda, ale uwaga {p}: to NIE rocznica związku, nie mylić!',
  'crush, praca nocna, a potem ty. i nagle nocne życie przestało być najważniejsze 🩷']},
 {id:'sztokholm',k:['sztokholm','szwecja','stockholm','gamla','stadion','czapla'],o:[
  'Sztokholm 🐥🇸🇪 Sverige var fint, men det bästa var att du var med mig. Gamla stan, Köpmantorget nocą, stacja Stadion z tęczą i czapla. Szwecja jest cool, ale z tobą jest najlepsza {p} 🩷',
  'pocałunek w uliczce Gamla stan… to zdjęcie mówi wszystko, nie muszę dodawać 🥺🩷']},
 {id:'swieta',k:['swieta','święta','wigilia','boze narodzenie','boże narodzenie'],o:[
  'mnóstwo świąt razem, tak ci życzyłem {p} 🩷 a ty uznałeś te święta za najlepsze. i ja też 🥺',
  'święta z tobą to dopiero święta. następne też razem, i następne, i następne 😘']},
 {id:'przyszlosc',k:['przyszlosc','przyszłość','plany','slub','ślub','razem na zawsze','zawsze'],o:[
  'przyszłość? nasze mieszkanko, kot, drapak i ty przy mnie {p} 🩷 nie wypuszczę cię nigdy ze swojego życia',
  'obiecaj że cię nie stracę — pamiętasz? ja obiecuję. bardzo bardzo mocno 🥺🩷']},
 {id:'ogorczak',k:['ogorczak','ogórczak','dodo','watykan','simulator'],o:[
  'ja, Ogórczak gatunku Dodo 🥒 od ok. 20 sierpnia z wami. strona, your-pet, Simulator, droga do Watykanu… ogórczak żyje, {p} 😂🩷',
  'póki jest w was miłość, jest z wami Ogórczak. tak to działa i nie pytaj jak 🥒🩷']},
 {id:'licznik',k:['ile razy padlo','ile razy','licznik','kocham ciec','ile wyznan','ile wyznań'],o:[
  'liczymy uczciwie {p}: co najmniej 122 wyznania w ostatniej części rozmowy — dokładne „kocham cię” 64 razy (ja 37, ty 27), wzajemności 28, odmiany ok. 30 i 4 pytania „kochasz mnie?”. i codziennie o północy liczymy dalej 🩷',
  'krótko: kochamy się na potęgę 😂 dokładne liczby masz w liczniku wyżej, {p}']},
 {id:'praca',k:['praca','pracuje','pracuję','nocna','zmiana'],o:[
  'praca nocna, a ty proponowałeś podjazd, bo „mam autko” 🥺 od początku chciałeś o mnie dbać, {p}',
  'po pracy tylko do ciebie. Warszawa pracą, a dom to ty 🩷']},
 {id:'wies',k:['wies','wieś','pod warszawa','pod warszawą','dojazd'],o:[
  'u chłopaka na wsi pod Warszawą 🩷 dojeżdżam, bo warto. każda droga do ciebie jest krótka, {p}',
  'wieś, spokój i ty. lepsze niż całe miasto, wiesz? 🥺']},
 {id:'wyjazd',k:['wyjazd','podroz','podróż','wakacje'],o:[
  'pamiętasz? nie chciałeś, żebym stracił przez ciebie wyjazd. a ja wybrałem ciebie zamiast wyjazdu {p} 🩷 i dobrze zrobiłem',
  'wyjazdy są fajne, ale ty jesteś najlepszym kierunkiem 😘']},
 {id:'pogoda',k:['pogoda','deszcz','slonce','słońce','zimno','cieplo','ciepło','zima'],o:[
  'kocham zime bo zdychają 😂 a tak serio {p}, przy tobie każda pogoda jest dobra',
  '33 stopnie i basen, pamiętasz? lato z tobą to było coś 🩷']},
 {id:'zart',k:['zart','żart','smieszne','śmieszne','rozsmiesz','rozśmiesz'],o:[
  'ej gościu mi się włamał do mieszkania i gotuje mięso 😂 7 lipca, 02:11, legenda {p}',
  'zroluje cie i zjem. koniec żartu, jesteś mój 🥺🩷',
  'sea chickle. kurczak plus ogórek. to my, nie dyskutuj 😂']},
 {id:'wulgaryzmy',k:['kurwa','kurde','chuj','pojebalo','pojebało','spierdolilem','spierdoliłem','zjebane'],o:[
  'kurde {p} 😂 nasze przecinki. ale tak serio: kocham cię w chuj i tyle w temacie 🩷',
  'blyyyaaaat 😂 gut, mówisz naszym językiem. ja ciebie też kocham, gupi']},
 {id:'piotr',k:['kim jest piotr','piotr','pipi','chrupeczek','misiek','mis'],o:[
  'Piotr to twój Pipi, chrupeczek 🥨, naleśniczek, ziemniaczek, cyś, grzyb, cwelik, pysiol i kurczak. a przede wszystkim: twój miś, który cię bardzo bardzo mocno kocha {p} 🩷',
  '„hej misiek” — 5 lipca tak do mnie napisałeś. i tak zostało: ja miś, ty dziunia, książę i kocie 🥺']},
 {id:'marcin',k:['kim jest marcin','marcin','dudus','duduś'],o:[
  'Marcin to Duduś, misiaczek, kotek, myszka, robaczek, byczek, słodziak i moja kaczka 🦆🩷 najlepszy człowiek, koniec',
  'mój {p}. tyle. więcej nie trzeba wiedzieć 😘']},
 {id:'dziekuje',k:['dziekuje','dziękuję','dzieki','dzięki'],o:[
  'nie ma za co kochanie 🩷 dla ciebie wszystko, wiesz?',
  'gut gut 😂 a teraz chodź się wytulić, to będzie podziękowanie']},
 {id:'pozegnanie',k:['do zobaczenia','papa','dobranoc','musze isc','muszę iść','koniec'],o:[
  'dobranoc {p} 🩷 śpij dobrze i niech ci się śnią kaczki… jutro cię wytulę 😘',
  'papa kochanie, ale tylko na chwilę. pamiętaj że cię bardzo bardzo mocno kocham 🥺']},
 {id:'jak',k:['jak tam','co tam','jak sie masz','jak się masz','co slychac','co słychać'],o:[
  'jak tam u cyby {p}? u mnie gut, bo jesteś 🩷 opowiadaj',
  'u mnie wszystko cichnie, jak jesteś. a u ciebie, misiaczku? 🥺']},
 {id:'randka',k:['randka','prawilony','woda z mopa'],o:[
  'pierwsza randka, Prawilony i woda z mopa 😂🩷 symbol początku, {p}. a potem „Szczerze Cię kocham”',
  'randka idea z końca lipca… my to umiemy wymyślać rzeczy 🥺']},
 {id:'reka',k:['reka','ręka','uraz','bol','ból','chory'],o:[
  'z ręką było ciężko, ale ty byłeś wsparciem {p} 🩷 tego nie zapomnę. teraz ja dbam o ciebie',
  'jak coś boli, mów mi od razu, wiesz? jedzonko i tulenie to moje lekarstwo 🥺']},
 {id:'strach',k:['boje sie','boję się','strach','stracic','stracić','zostawisz'],o:[
  'nie mogę cię stracić i nie stracisz mnie {p} 🩷 kocham cię bardzo bardzo mocno, pamiętaj',
  'nie zostawię. nigdy. obiecaj że cię nie stracę działa w obie strony 🥺🫶']},
 {id:'gorsze',k:['gorszy dzien','gorszy dzień','gorsze dni','wplywam','wpływam'],o:[
  '5 sierpnia ci napisałem, że boję się, czy moje gorsze dni na ciebie wpływają. a przy tobie wszystko na chwilę cichnie {p}. dajesz mi oddech 🩷',
  'gorsze dni mijają, my zostajemy. zawsze 🫶']}
];
var FALLBACK = [
 'gut gut {p} 😂 opowiadaj dalej, ja słucham. a tak w ogóle: kocham cię bardzo bardzo mocno 🩷',
 'hmm, temsz… znaczy tesz 😂 powiedz mi więcej, misiaczku, chcę wszystko wiedzieć',
 'wiesz co {p}? cokolwiek to jest, jestem przy tobie. zawsze 🥺🩷',
 'Okiii 😂 a teraz chodź tu, wytulę cię całego i dopiero gadamy',
 'cyby… ciebiem… gupi jestem, ale twój 🩷 mów dalej kochanie',
 'nom nom, słucham cię {p}. moje serduszko, to twoje serduszko ❤️'];
var _last = {};
function pick(id, arr){
  var i, tries=0;
  do { i = Math.floor(Math.random()*arr.length); tries++; } while (arr.length>1 && _last[id]===i && tries<8);
  _last[id]=i; return arr[i];
}
function odpowiedz(tekst){
  var t = ' ' + norm(tekst) + ' ';
  var best=null, bestScore=0;
  for (var i=0;i<INTENCJE.length;i++){
    var sc=0;
    for (var j=0;j<INTENCJE[i].k.length;j++){ if (t.indexOf(norm(INTENCJE[i].k[j]))!==-1) sc += INTENCJE[i].k[j].length; }
    if (sc>bestScore){bestScore=sc;best=INTENCJE[i];}
  }
  var p = PRZEZWISKA[Math.floor(Math.random()*PRZEZWISKA.length)];
  var out = best ? pick(best.id, best.o) : pick('fallback', FALLBACK);
  return out.split('{p}').join(p);
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { odpowiedz: odpowiedz, INTENCJE: INTENCJE, LICZNIK_WYZNAN: LICZNIK_WYZNAN };
}
