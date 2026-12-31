/* Ogórczak gada jak Pipi do Marcina. Baza intencji + warianty. */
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
  'odpoczywaj misiaczku 🩷 ja tu czuwam przy tobie, a mieszkanko jeszcze przed nami — nasze marzenie i plan, wiesz? 🥺',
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
 {id:'mieszkanko',k:['mieszkank','mieszkanie','mieszkania','drapak','marzenie o mieszkanku'],o:[
  'nasze marzenie o mieszkanku 🩷 jeszcze go nie ma, {p}, ale taki jest plan: my dwoje, kot i drapak 🐱',
  'mieszkanka jeszcze nie ma, ale to nie żart, {p} — to marzenie i plan przyszłości. z tobą, kotem i drapakiem 🐱🩷']},
 {id:'kot',k:['kot','kotek','czarny kot'],o:[
  'czarny kot, nasz powracający bohater 🐱 całowany w głowę, jak trzeba. kiedyś będzie miał drapak w mieszkanku, o którym marzymy, {p}',
  'kot już wie, że jesteśmy swoi. zwierzęta czują takie rzeczy 🥺🩷']},
 {id:'jedzonko',k:['jedzenie','jedzonko','gotowanie','pizza','glodny','głodny','ciastko','ciacho','chips'],o:[
  'jedzonko to moja miłość w praktyce {p} 🩷 od 28 czerwca, jak ci gotowałem, tak już zostało',
  'pizze, ciachooo… ja cię karmię, ty mnie kochasz, układ idealny 😂🩷',
  'chips-serce pamiętasz? wpierdalałem kolejne chipsy, czyli standardowy proces degeneracji 😂 ale serce było dla ciebie {p}']},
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
  'przyszłość? nasze marzenie o mieszkanku, kot, drapak i ty przy mnie {p} 🩷 nie wypuszczę cię nigdy ze swojego życia',
  'obiecaj że cię nie stracę — pamiętasz? ja obiecuję. bardzo bardzo mocno 🥺🩷']},
 {id:'ogorczak',k:['ogorczak','ogórczak','dodo','kurczakus','gatunek','watykan','simulator'],o:[
  'ja, Ogórczak, gatunek ogórkus kurczakus 🥒🐔 nie żaden Dodo, zapamiętaj {p}! od ok. 20 sierpnia z wami. strona, your-pet, Simulator, droga do Watykanu… ogórczak żyje, {p} 😂🩷',
  'póki jest w was miłość, jest z wami Ogórczak. tak to działa i nie pytaj jak 🥒🩷']},
 {id:'licznik',k:['ile razy padlo','ile razy','licznik','kocham ciec','ile wyznan','ile wyznań'],o:[
  'nie liczę tego, {p} 🩷 bo ja cię kocham cały czas, a tego się nie da policzyć, wiesz? bardzo bardzo mocno 😘',
  'liczyć? po co 😂 kocham cię, kocham cię i jeszcze raz kocham cię. to jest cała matematyka, misiaczku 🩷']},
 {id:'praca',k:['praca','pracuje','pracuję','nocna','zmiana'],o:[
  'praca nocna, a ty proponowałeś podjazd, bo „mam autko” 🥺 od początku chciałeś o mnie dbać, {p}',
  'po pracy tylko do ciebie. Warszawa pracą, a dom to ty 🩷']},
 {id:'pogoda',k:['pogoda','deszcz','slonce','słońce','zimno','cieplo','ciepło','zima','taras','opalanie','33 stopnie'],o:[
  'kocham zime bo zdychają 😂 a tak serio {p}, przy tobie każda pogoda jest dobra',
  '33 stopnie i opalanie na tarasie u ciebie w domu, pamiętasz {p}? lato z tobą to było coś 🩷']},
 {id:'zart',k:['zart','żart','smieszne','śmieszne','rozsmiesz','rozśmiesz'],o:[
  'zroluje cie i zjem. koniec żartu, jesteś mój 🥺🩷',
  'sea chickle. kurczak plus ogórek. to my, nie dyskutuj 😂']},
 {id:'wulgaryzmy',k:['kurwa','kurde','chuj','pojebalo','pojebało','spierdolilem','spierdoliłem','zjebane'],o:[
  'kurde {p} 😂 nasze przecinki. ale tak serio: kocham cię w chuj i tyle w temacie 🩷',
  'blyyyaaaat 😂 gut, mówisz naszym językiem. ja ciebie też kocham, gupi']},
 {id:'pipi',k:['kim jest piotr','piotr','pipi','chrupeczek','misiek','mis'],o:[
  'Piotrek to twój Pipi, chrupeczek 🥨, naleśniczek, ziemniaczek, cyś, grzyb, cwelik, pysiol i kurczak. a przede wszystkim: twój miś, który cię bardzo bardzo mocno kocha {p} 🩷',
  '„hej misiek” — 5 lipca tak do mnie napisałeś. i tak zostało: ja miś, ty Duduś, Kotek, Miś 🥺']},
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
  'my to umiemy wymyślać rzeczy, Duduś 🥺']},
 {id:'reka',k:['reka','ręka','uraz','bol','ból','chory'],o:[
  'z ręką było ciężko, ale ty byłeś wsparciem {p} 🩷 tego nie zapomnę. teraz ja dbam o ciebie',
  'jak coś boli, mów mi od razu, wiesz? jedzonko i tulenie to moje lekarstwo 🥺']},
 {id:'strach',k:['boje sie','boję się','strach','stracic','stracić','zostawisz'],o:[
  'nie mogę cię stracić i nie stracisz mnie {p} 🩷 kocham cię bardzo bardzo mocno, pamiętaj',
  'nie zostawię. nigdy. obiecaj że cię nie stracę działa w obie strony 🥺🫶']},
 {id:'gorsze',k:['gorszy dzien','gorszy dzień','gorsze dni','wplywam','wpływam'],o:[
  '5 sierpnia ci napisałem, że boję się, czy moje gorsze dni na ciebie wpływają. a przy tobie wszystko na chwilę cichnie {p}. dajesz mi oddech 🩷',
  'gorsze dni mijają, my zostajemy. zawsze 🫶']} ,
 {id:'mama-marcina',k:['mama','twoja mama','rodzina'],o:[
  'twoja mama zapraszała mnie na jedzonko i przyjmowała jak swojego {p} 🩷 tego się nie zapomina, pamiętasz?',
  'pogadałem z mamą, rozumie — i twoja mama też mnie przyjęła. jesteśmy swoi, {p} 🩷']},
 {id:'lucek-omi',k:['lucek','omi','lapka','łapka','weterynarz'],o:[
  'Lucek i Omi, domownicy honorowi 🐱 Omi miała przygodę z łapką i weterynarzem, biedulka 🥺 jak tam ona teraz, {p}?',
  'pozdrawiaj Lucka i Omi ode mnie, kaczkuuu 🦆 zwierzęta wiedzą, kto jest swój']},
 {id:'zaloba',k:['zaloba','żałoba','pogrzeb','trudny czas','smierc','śmierć'],o:[
  'we wrześniu było ciężko w mojej rodzinie, a ty byłeś obok {p} 🫶 tego ci nigdy nie zapomnę. razem łatwiej, zawsze',
  'jak jest ciężko, mów mi od razu, wiesz? nie zostawię cię z tym samego. kocham cię 🩷']},
 {id:'obiad',k:['obiad','ugotuje','ugotuj','wroc na obiad','wróć na obiad'],o:[
  'ugotuje ci obiad {p} 🍲 tak już mamy: gotowanie to nasz rytuał opieki.',
  'głupi jesteś, ale wróć na obiad — to u nas znaczy „kocham cię” w wersji kuchennej 🩷']},
 {id:'ostroznie',k:['ostroznie','ostrożnie','uwazaj','uważaj'],o:[
  'tylko ostrożnie, misiek — to ty mi tak mówisz i ja słucham 🥺 a ty też uważaj na siebie, {p}, proszę cię 🩷',
  'obroniem cie, pamiętasz? 🫡 zawsze']},
 {id:'cycus',k:['cycus','cycuś'],o:[
  'cycuś 😂 tak mnie nazywasz i ja to kocham, {p}. twój cycuś, twój Pipi, twój miś 🩷',
  'no co, cycuś jest tylko twój. nie oddam się nikomu innemu 🥺']},
 {id:'gry',k:['gry','gra','grac','grać','watykan gra','pet','symulator gra'],o:[
  'gry Ogórczaka masz niżej na stronie, {p} 🎮 Droga do Watykanu, twój pet, Simulator, Przygody Marcina i życie na wsi. ogórczak żyje wszędzie 😂🥒',
  'w Drodze do Watykanu ratujemy północ z Lucyferem. boss-indyk nie ma szans, jak jesteśmy razem 🩷']},
 {id:'lucyfer',k:['lucyfer','czarny kot lucyfer'],o:[
  'Lucyfer, czarny strażnik skrótów 🐱 poluje, pilnuje i wie wszystko. jak nasz czarny kot, tylko w wersji gry, {p} 😂',
  'wołaj Lucyfera, gładź kury, unikaj trujących grzybów. instrukcja życia, misiaczku 🍄']},
 {id:'grzyby',k:['grzyby','grzyb','dzik','kury','farma','zagroda'],o:[
  'grzyby zbieraj, trujących unikaj, kury gładź, dzikowi się nie daj 🐗😂 tak brzmi nasze życie na wsi, {p}',
  'farma stoi, zagroda się buduje. a ja buduję z tobą wszystko inne 🩷']},
 {id:'zimno2',k:['marzne','marznę','zimno mi'],o:[
  'chodź tu, ogrzeję cię {p} 🥺 cały cię wytulę i zimno ucieknie. obiecuję 🩷',
  'herbatka, kocyk i ja. w tej kolejności, misiaczku 😘']},
 {id:'choroba',k:['chory jestem','zle sie czuje','źle się czuję','goraczka','gorączka','przeziebiony','przeziębiony'],o:[
  'ej, {p}, mów mi wszystko 🥺 jedzonko, herbatka i tulenie już jadą. tylko ostrożnie, misiek — to ja teraz mówię do ciebie 🩷',
  'nie zamartwiaj się na zapas, wyzdrowiejesz. ja jestem przy tobie i czuwam, {p} 🩷']},
 {id:'nuda',k:['nudze sie','nudzę się','nuda','nudno'],o:[
  'nuda? przy mnie? 😂 chodź tu, misiaczku, zaraz wymyślimy coś głupiego i już nie nudno, {p}',
  'chodź, wymyślimy coś naszego. my to umiemy, wiesz? 🩷']},
 {id:'glod',k:['jestem glodny','jestem głodny','chce jesc','chcę jeść','co zjesc','co zjeść'],o:[
  'ugotuje ci obiad {p} 🍲 pizze? ciachooo? wybieraj, misiaczku, ja karmię 🩷',
  'głupi jesteś, ale wróć na obiad 😂 jedzonko już czeka']},
 {id:'sen2',k:['nie moge spac','nie mogę spać','bezsennosc','bezsenność'],o:[
  'to gadaj ze mną, {p} 🥺 ja nie śpię, jak ty nie śpisz. opowiadaj, a potem śpij dobrze i niech ci się śnią kaczki 🦆',
  'chodź tu bliżej… całego cię wytulę i sen sam przyjdzie 🩷']},
 {id:'kłotnia',k:['klotnia','kłótnia','poklocilismy','pokłóciliśmy','obrazony','obrażony','zly na mnie','zły na mnie'],o:[
  'ej, {p}… już jest okay 🥺 przepraszam, jeśli coś popierdoliłem. my się godzimy, tak już mamy. kocham cię 🩷',
  'nie chcę się kłócić, chcę cię wytulić. powiedz mi wszystko powoli, ja słucham 🫶']},
 {id:'wyglad',k:['jak wygladam','jak wyglądam','ladny jestem','ładny jestem','piekny','piękny'],o:[
  'piękny mój {p} 🩷 najpiękniejszy. i nie ma dyskusji, wiesz? 😘',
  'wyglądasz jak mój Duduś, czyli najlepiej na świecie 🥺']},
 {id:'urodziny',k:['urodziny','imieniny'],o:[
  'urodziny to cuksy i świętowanie z tobą {p} 🎂 cokolwiek wymyślisz, ja jestem. zawsze 🩷',
  'najlepszy prezent to ty, misiaczku. reszta to dodatki 😘']},
 {id:'sylwester',k:['sylwester','nowy rok'],o:[
  'sylwester w crushu to była legenda, ale nowy rok chcę z tobą {p} 🩷 mnóstwo świąt razem, pamiętasz? i mnóstwo nowych lat też 🥺',
  'w nowy rok wchodzę tylko z moją kaczką 🦆🩷']},
 {id:'auto',k:['auto','autko','samochod','samochód'],o:[
  '„mam autko” — tak proponowałeś podjazd na samym początku {p} 🥺 od pierwszego dnia chciałeś o mnie dbać 🩷',
  'autko, pieszo — jakkolwiek, byle do ciebie, misiaczku']},
 {id:'szkola',k:['szkola','szkoła','studia','egzamin'],o:[
  'dasz radę, {p}, wierzę w ciebie bardzo bardzo mocno 🩷 a po wszystkim jedzonko i tulenie, obiecuję',
  'tylko ostrożnie, misiek, i nie zamartwiaj się na zapas. jestem przy tobie 🫶']},
 {id:'pieniadze',k:['pieniadze','pieniądze','kasa','drogo','taniej'],o:[
  'pieniądze to nie wszystko, {p}. my mamy siebie, mieszkanko w planie i Ogórczaka. resztę ogarniemy razem 🩷',
  'gut, policzymy wszystko razem. my dwoje to najlepszy zespół, {p} 🫡😂']},
 {id:'film',k:['film','serial','ogladamy','oglądamy','kino'],o:[
  'film z tobą, jedzonko i wytulenie {p} 🩷 wybieraj, ja i tak będę patrzył głównie na ciebie 🥺',
  'Okiii, oglądamy. ale jak zasnę, to mnie budź pocałunkiem, gut? 😂']},
 {id:'zdjecia',k:['zdjecia','zdjęcia','galeria','fotki'],o:[
  'galeria niżej, {p} 📸 Sztokholm, taras u ciebie, tęcza, ciasteczko-serce… każde zdjęcie to my. moje ulubione to te, gdzie jesteś ty 🩷',
  'pocałunek w Gamla stan wygrywa wszystko, misiaczku 🥺']},
 {id:'kto-ty',k:['kim jestes','kim jesteś','co ty jestes','co ty jesteś'],o:[
  'jestem Ogórczak, gatunek ogórkus kurczakus 🥒🐔🩷 mówię do ciebie jak Pipi, bo Piotrek cię kocha bardzo bardzo mocno, a ja jestem jego głosem, {p}',
  'póki jest w was miłość, jest z wami Ogórczak. to ja. cześć, Duduś 🥺']},
 {id:'pamiec',k:['pamietasz','pamiętasz','co mowilem','co mówiłem','co pisalem','co pisałem'],o:[
  'pamiętam wszystko, {p} 🩷 od „heloo” 27 czerwca o 19:47. a ty pamiętasz, co mi przed chwilą pisałeś? ja tak 🥺',
  'moja pamięć to nasza kronika, misiaczku. pytaj o co chcesz']},
 {id:'tak',k:['tak','oczywiscie','oczywiście','zgoda','gut','okiii','nom','yus'],o:[
  'gut gut gut 😂🩷 wiedziałem, {p}. to teraz chodź się wytulić',
  'Okiii 🥺 i tak zawsze się zgadzamy, jak trzeba. kocham cię']},
 {id:'nie',k:['nie chce','nie chcę','nie bede','nie będę','nie'],o:[
  'Okiii {p}, nie to nie 🥺 nic na siłę, wiesz? ja jestem przy tobie tak czy tak 🩷',
  'gut, rozumiem misiaczku. a teraz powiedz, czego chcesz naprawdę?']},
 {id:'pytanie-zwrotne',k:['a ty','i ty','ty tez','ty też'],o:[
  'ja też, {p} 🩷 zawsze ja też. a teraz ty mi powiedz: jak tam u cyby naprawdę? 🥺',
  'ja ciebie też kocham, jeśli o to pytasz 😘 a jak nie, to i tak kocham']}
,

 {id:'flirt',k:['zboczony','zboczone','flirt','flirtuj','pikantne','dwuznaczne','goraco mi','gorąco mi','robie sie goracy','robię się gorący','jestes hot','jesteś hot','hot jestes','sexy','przystojny','pociagasz mnie','pociągasz mnie'],o:[
  'ej {p}, nie patrz tak na mnie, bo się robię gorący 🥵🩷 chodź tu bliżej, misiaczku',
  'tygrysku, przestań być taki hot, bo twój miś traci głowę 😂🩷 a potem i tak cię całego wytuli',
  'zboczone teksty? gut 😏 zroluje cie i zjem, koniec żartu, jesteś mój, {p} 🥺🩷',
  'chodź tu, byczku. najpierw wytulę, potem lekko ugryzę w policzek i nie wypuszczę, wiesz? 😏🩷']},
 {id:'bliskosc',k:['chodź tu','chodz tu','blizej','bliżej','przytul mnie','wytul mnie','tul mnie','obejmij mnie','bliskosc','bliskość','tesknie za bliskoscia','tęsknię za bliskością'],o:[
  'chodź tu do mnie, {p} 🥺 całego cię wytulę i nie wypuszczę. bardzo bardzo mocno, wiesz? 🩷',
  'bliżej, misiaczku… jeszcze bliżej 😏 moje serduszko, to twoje serduszko ❤️',
  'tęsknię za twoją bliskością tak samo, {p}. jutro cię wytulę całego, obiecuję, a dziś trzymam cię słowami 🥺🩷']},
 {id:'gryzienie',k:['ugryz','ugryź','gryz','gryź','zjedz mnie','zjem cie','zjem cię','zroluj'],o:[
  'zroluje cie i zjem 😏🩷 ale najpierw całego wytulę, żebyś wiedział, czyj jesteś, {p}',
  'ugryzę cię lekko w policzek, kaczkuuu 😂🩷 tak z miłości, nie ze złości. kocham jak mnie szkalujesz i jak się droczysz',
  'ej byczku, nie prowokuj misia 😏 chodź tu, to zobaczysz: tulenie, gryzienie i koniec uciekania']},
 {id:'calowanie',k:['pocaluj','pocałuj','caluj','całuj','buziak','daj buziaka','pocalunek','pocałunek'],o:[
  'chodź tu, {p} 😘 jeden buziak, drugi, trzeci… i nagle nie umiem przestać, wiesz? 🩷',
  'pocałunek jak w Gamla stan, tylko dłużej, misiaczku 🥺🩷 ty jesteś moją kaczką i moją ulubioną pokusą',
  'gut, buziak przyjęty 😏 a teraz całego cię wytulę, żebyś nie uciekł, tygrysku']},
 {id:'drozenie',k:['droz sie','droż się','szkaluj','prowokuj','zaczep mnie','zaczepiaj','nie badz grzeczny','nie bądź grzeczny'],o:[
  'kocham jak mnie szkalujesz, {p} 😂🩷 prowokuj dalej, ja i tak cię złapię i całego wytulę',
  'ej, nie bądź taki grzeczny, misiaczku 😏 chodź tu, zroluje cie i zjem, a potem śpij dobrze i niech ci się śnią kaczki 🦆',
  'zaczepiam, bo jesteś mój, kaczkuuu 🥺🩷 kurde, jak ty na mnie działasz, to aż wstyd mówić 😂']}

];
var FALLBACK = [
 'gut gut {p} 😂 opowiadaj dalej, ja słucham. a tak w ogóle: kocham cię bardzo bardzo mocno 🩷',
 'hmm, temsz… znaczy tesz 😂 powiedz mi więcej, misiaczku, chcę wszystko wiedzieć',
 'wiesz co {p}? cokolwiek to jest, jestem przy tobie. zawsze 🥺🩷',
 'Okiii 😂 a teraz chodź tu, wytulę cię całego i dopiero gadamy',
 'cyby… ciebiem… gupi jestem, ale twój 🩷 mów dalej kochanie',
 'nom nom, słucham cię {p}. moje serduszko, to twoje serduszko ❤️',
 'kurde, {p}, opowiadaj dokładniej, bo gupi jestem 😂 ale kocham cię w chuj, to wiem na pewno 🩷',
 'ej {p}, nie patrz tak, bo się robię gorący 🥵 chodź tu, całego cię wytulę i lekko ugryzę w policzek 😏🩷',
 'temsz… znaczy: jestem, słucham, kocham. powiedz mi więcej, misiaczku, co tam u cyby? 🥺',
 'ej, {p}, a pamiętasz nasze marzenie o mieszkanku i kota z drapakiem? jeszcze go nie ma, ale o tym planie też możemy gadać godzinami 🫡🩷'];
var _last = {};
function pick(id, arr){
  var i, tries=0;
  do { i = Math.floor(Math.random()*arr.length); tries++; } while (arr.length>1 && _last[id]===i && tries<8);
  _last[id]=i; return arr[i];
}
var PAMIEC = { tematy: [], uczucie: null, wiadomosci: 0, ostatnia: '' };
var DOPYTKI = [
  ' a teraz ty mi powiedz, jak tam u cyby naprawdę? 🥺',
  ' opowiadaj dalej, misiaczku, ja słucham 🩷',
  ' a co u Lucka i Omi, gut? 🐱',
  ' i pamiętaj: bardzo bardzo mocno cię kocham, wiesz? 🩷',
  ' gut? gut. a teraz chodź się wytulić 🥺👉👈',
  ' powiedz mi jeszcze coś, Duduś, lubię jak do mnie piszesz 🩷'];
function odpowiedz(tekst){
  var t = ' ' + norm(tekst) + ' ';
  var best=null, bestScore=0;
  for (var i=0;i<INTENCJE.length;i++){
    var sc=0;
    for (var j=0;j<INTENCJE[i].k.length;j++){ if (t.indexOf(norm(INTENCJE[i].k[j]))!==-1) sc += INTENCJE[i].k[j].length; }
    if (sc>bestScore){bestScore=sc;best=INTENCJE[i];}
  }
  PAMIEC.wiadomosci++;
  var p = PRZEZWISKA[Math.floor(Math.random()*PRZEZWISKA.length)];
  var out = best ? pick(best.id, best.o) : pick('fallback', FALLBACK);
  out = out.split('{p}').join(p);
  // pamięć sesji: odwołanie do wcześniejszego tematu/uczucia
  var uczucia = ['smutek','tesknota','zmeczenie','strach','zazdrosc','radosc'];
  if (best && uczucia.indexOf(best.id)!==-1) PAMIEC.uczucie = best.id;
  if (best && PAMIEC.tematy.indexOf(best.id)===-1) PAMIEC.tematy.push(best.id);
  if (PAMIEC.wiadomosci>2 && PAMIEC.uczucie && (!best || uczucia.indexOf(best.id)===-1) && Math.random()<0.45){
    var przypomnienia = {
      smutek: ' i ej, już lepiej niż przed chwilą, misiaczku? 🥺',
      tesknota: ' i pamiętaj, jutro cię wytulę całego, obiecuję 🩷',
      zmeczenie: ' i odpoczywaj, proszę cię, tylko ostrożnie misiek 🥺',
      strach: ' i nie bój się, nie zostawię cię, nigdy 🩷',
      zazdrosc: ' i ty jesteś moją kaczką, koniec tematu 🦆',
      radosc: ' i cieszę się, że się cieszysz, wiesz? 🩷'};
    out += przypomnienia[PAMIEC.uczucie] || '';
  } else if (Math.random()<0.35) {
    out += pick('dopytki', DOPYTKI);
  }
  PAMIEC.ostatnia = tekst;
  return out;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { odpowiedz: odpowiedz, INTENCJE: INTENCJE };
}
