const questions = [
  {
    question: "Quyuya/Təzahürlərə nəzarətin əsas/ birinci vasitəsi hansıdır?",
    options: [
      "Preventorlar",
      "Sərt bağlama",
      "Məhlulun hidrostatik təzyiqi",
      "Yumşaq bağlama",
    ],
    category: "Yerüstü quyular. Təriflər və əsas anlayışlar",
    correctIndex: 2,
    optionExplanations: [
      "Əgər hər hansı səbəbdənsə məhlulun hidrostatikası/quyudibi təzyiq lay təzyiqindən aşağı düşürsə, onda quyu işləyir və onu preventorla bağlayırlar. Ona görə də preventorlar quyuya nəzarətin ikinci vasitəsi adlanır.",
      "Bu quyuya nəzarət vasitəsi deyil, onun bağlama metodudur",
      "Normal qazma əməliyyatları zamanı lay təzyqinin qarşısını almaq üçün biz ilk növbədə quyudakı məhlulun hidrostatik təzyiqindən istifadə edirik. Ona görə də məhlulun hidrostatikası quyuya nəzarətin birinci vasitəsi adlanır.",
      "Bu quyuya nəzarət vasitəsi deyil, onun bağlama metodudur",
    ],
  },

  {
    question: "Quyuya/Təzahürlərə nəzarətin ikinci vasitəsi hansıdır?",
    options: [
      "Preventorlar",
      "Məhlulun özlülüyü",
      "Məhlulun hidrostatik təzyiqi",
      "Sementləmə",
    ],
    category: "Yerüstü quyular. Təriflər və əsas anlayışlar",
    correctIndex: 0,
    optionExplanations: [
      "Əgər hər hansı səbəbdənsə məhlulun hidrostatikası/quyudibi təzyiq lay təzyiqindən aşağı düşürsə, onda quyu işləyir və onu preventorla bağlayırlar. Ona görə də preventorlar quyuya nəzarətin ikinci vasitəsi adlanır.",
      "Məhlulun özlülüyü quyunun yuyulmasında mühüm rol oynayır, amma təzahürlərə nəzarət vasitəsi deyil.",
      "Məhlulun hidrostatik təzyiqi təzahürlərə nəzarətin birinci vasitəsidir",
      "Sementləmədən quyuya nəzarət vasitəsi kimi ancaq bəzi qəza hallarında (üçüncü nəzarət vasitəsi kimi) istifadə oluna bilər.",
    ],
    extraNote:
      "Bəzi hallarda nə birinci, nə də ikinci vasitə ilə quyuya nəzarəti bərpa etmək olmur. Məsələn, yeraltı atqı baş verərsə, bir laydan quyuya düşən lay fluidi başqa bir laya gedir. Və ya quyunun preventorsuz qazılan hissəsində o işləyərsə, onda quyunu bağlamaq mümkün olmur. Bu zaman ancaq divertordan istifadə etməklə gələn fluidi kənarlaşdirmaq mümkün olur. Bu cür metorlar birlikdə üçüncü nəzarət vasitələri adlanır. Belə halların bəzilərində sementləmədən nəzarət vasitəsi kimi istifadə olunur.",
  },

  {
    question:
      "Aşağıdakı qradiyentlərdən hansı normal lay təzyiqinə uyğundur (kurs daxilində)?",
    options: ["0,1 psi/ft", "0,46 psi/ft", "0,465 psi/ft", "0,456 psi/ft"],
    category: "Yerüstü quyular. Təriflər və əsas anlayışlar",
    correctIndex: 2,
    optionExplanations: [
      "Təsadüfi seçilmiş ədəd",
      "Təsadüfi seçilmiş ədəd",
      "Bu ədəd faktiki olaraq Meksika körfəzi ərazisi üçün doğru olmasına baxmayaraq, quyuya nəzarət kursları çərçivəsində normal lay təzyiqinə uyğun qradiyent kimi qəbul olunmuşdur. Xüsusi çəkiyə çevirdikdə bu 8,94 ppg (funt/qalon)-yə uyğun olur.",
      "Təsadüfi seçilmiş ədəd",
    ],
  },

  {
    question:
      "Aşağıdakılardan hansı təzahürlərə nəzarətin əsas prinsiplərindən biridir?",
    options: [
      "Bütün boğma prosesi ərzində drossel/quyuağzı təzyiqin sabit saxlanmasına çalışmaq",
      "Bütün boğma prosesi ərzində qazma borusunun (dikborunun) təzyiqinin sabit saxlanmasına çalışmaq",
      "Bütün boğma prosesi ərzində quyudibi təzyiqin sabit saxlanmasına çalışmaq",
    ],
    category: "Yerüstü quyular. Təriflər və əsas anlayışlar",
    correctIndex: 2,
    optionExplanations: [
      "Boğma zamanı qazma alətinin və ya həlqəvi fəzanın təzyiqinin sabit saxlanılması ancaq müəyyən mərhələlərdə quyudibi təzyiqin sabit qalmasını təmin edə bilər. Digər mərhələlərdə onun dəyişməsinə səbəb olacaqdır ki, bu da ya layın yarılmasına, ya da quyuya əlavə lay fluidinin gəlməsinə səbəb ola bilər.",
      "Boğma zamanı qazma alətinin və ya həlqəvi fəzanın təzyiqinin sabit saxlanılması ancaq müəyyən mərhələlərdə quyudibi təzyiqin sabit qalmasını təmin edə bilər. Digər mərhələlərdə onun dəyişməsinə səbəb olacaqdır ki, bu da ya layın yarılmasına, ya da quyuya əlavə lay fluidinin gəlməsinə səbəb ola bilər.",
      "Bugünkü qazma sənayesində qəbul olunmuşdur ki, quyunu boğan zaman bütün proses boyu quyudibi təzyiq sabit və lay təzyiqinə bərabər, və ya əlavə fluidin quyuya düşməsinə yol verməmək məqsədilə ondan bir qədər artıq saxlanılmalıdır.",
    ],
  },

  {
    question: "Anomal lay təzyiqi bunlardan hansıdır?",
    options: [
      "Ağır məhlulun köməyilə yaradılan böyük müsbət təzyiqlər balansı.",
      "Lay fluidinin normal hidrostatik təzyiqini (0,465 psi/ft qradienti) aşan lay təzyiqi.",
      "Maksimal quyuağzı izafi təzyiqi (MQİT-ni) aşan quyuağzı təzyiqi.",
      "Həlqəvi fəzada hidrodinamik müqavimət nəticəsində yaranan təzyiq.",
    ],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 1,
    optionExplanations: [
      "Təzyiq balansı (müsbət və ya mənfi) lay təzyiqinin özü deyil, quyudibi təzyiqlə onun arasındakı fərqdir.",
      "Əvvəlki bölmədə normal lay təzyiqinin qradiyentinin 0,465 psi/fut olduğu deyilmişdi. Bu qradiyent duzlu suyun qradiyentidir. Anomal lay təzyiqi bu təzyiqdən yuxarı olan təzyiqə deyilir.",
      "Quyuağzı təzyiq, onun qiymətindən asılı olmayaraq, lay təzyiqi yox, quyuağzı təzyiqdir.",
      "Həlqəvi fəzada hidrodinamik müqavimət nəticəsində yaranan təzyiq lay təzyiqi deyil. O, ancaq orada fluidin hərəkəti zamanı əmələ gəlir və laya əlavə təzyiq verir.",
    ],
  },

  {
    question:
      "Quyunun preventorsuz qazılan hissəsində (yuxarı hissə) aşağıdakılardan hansı tətbiq olunmalıdır? (İki cavab)",
    options: [
      "Böyük müsbət balans saxlamaq.",
      "Qaldırma zamanı nasosları işlətmək.",
      "Pilot (Yoxlama) quyusu qazmaq.",
      "Bu hissəni böyük sürətlə qazmaq.",
      "Məhlulun özlülüyünü yüksək səviyyədə saxlamaq və sonra şirin su paçası vurmaq.",
    ],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: [1, 2],
    optionExplanations: [
      "Quyunun yuxarı hissəsinin (preventorsuz) qazılması zamanı yüksək balans saxlamaq qəbul olunmuş praktika deyil. Bu, yuxarı laylar adətən zəif olduğu üçün onların yarılmasına gətirib çıxara bilər.",
      "Qaldırma zamanı nasoslar işlədilərsə, bu həm qalxmaqda olan baltanın altını məhlulla doldurmaqla svabın qarşısını alar, həm də həlqəvi fəzada məhlulun hərəkəti nəticəsində sürtünmə yaratmaqla müəyyən qədər quyudibi təzyiqi artırar.",
      "Pilot (yoxlama) quyusu kiçik diametrli quyudur. Onun qazılmasının əsas məqsədi yuxarı laylar haqqında dəqiq məlumat almaqdır. Pilot quyusunun qazılmasının bir üstünlüyü onun diametrinin kiçik olmasıdır. Belə quyunun qazılması zamanı HF-da sürtünmə böyük diametrli quyulara nisbətən daha çox olduğundan müsbət balansın saxlanmasına kömək edir. Daha bir üstünlük ondadır ki, əsas quyunun yerində qazıldığı zaman o, həm şlamın, həm də lay fluidinin bir hissəsini əvvəlcədən quyudan çıxarır.",
      "Qazmanın mexaniki sürətinin artırılması, zaman vahidi ərzində həlqəvi fəzaya düşən şlamın miqdarının artmasına, bu da öz növbəsində orada hidrostatikanın/quyudibi təzyiqin artmasına gətirib çıxaracaqdır. Bu isə layın yarılması ilə nəticələnə bilər.",
      "Məhlulun özlülüyünün yüksək olması həlqəvi fəzada yüksək təzyiq itkisinə, və nəticədə quyudibi təzyiqin artmasına səbəb olacaqdır. Bununla layın yarılma ehtimalı artacaqdır. Bundan sonra suyun vurulması isə quyudibi təzyiqin kəskin şəkildə azalması deməkdir. Bununla isə biz quyunun işləmə ehtimalını artırırıq.",
    ],
  },

  {
    question:
      "Aşağıdakılardan hansı svab (sorma) ehtimalını artırır? (Üç cavab)",
    options: [
      "Quyunun dar yerlərindən aləti nasosları işlətmədən qaldırmaq.",
      "Quyunun dar yerlərindən aləti nasosları işlədə-işlədə qaldırmaq.",
      "Qaldırmanı nasosu işlədə-işlədə yerinə yetirmək.",
      "Qazma alətini böyük sürətlə qaldırmaq.",
      "Məhlulun özlülüyünü yüksək səviyyədə saxlamaq.",
      "Qazma alətini aşağı sürətlə qaldırmaq.",
    ],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: [0, 3, 4],
    optionExplanations: [
      "Baltanın altında daha yüksək vakuum yaranır və ona görə də svab ehtimalı artır.",
      "Baltanın altında daha az vakuum yaranır və svab ehtimalı azalır.",
      "Baltanın altında daha az vakuum yaranır və svab ehtimalı azalır.",
      "Baltanın altında daha yüksək vakuum yaranır və ona görə də svab ehtimalı artır.",
      "Məhlulun özlülüyü yüksək olduqda, baltanın altında daha yüksək vakuum yaranır və svab ehtimalı artır.",
      "Baltanın altında daha az vakuum yaranır və svab ehtimalı azalır.",
    ],
  },
  {
    question:
      "Boruların qazma alətinə bağlanması zamanı quyuya qaz gəlməsi müşahidə edildikdə aşağıdakılardan hansı yerinə yetirilməlidir? (İki cavab)",
    options: [
      "Məhlulun özlülüyünün artırılması.",
      "Boruların bağlanmasına sərf olunan vaxtın minimuma endirilməsi.",
      "Məhlulun sıxlığının bir qədər endirilməsi.",
      "Qazmanın mexaniki sürətinə nəzarət etməklə quyuda həmişə ancaq bir qaz paçkasının olmasının təmin edilməsi.",
      "Baltanın dəyişdirilməsi.",
    ],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: [1, 3],
    optionExplanations: [
      "Məhlulun özlülüyünün artırılması ancaq dinamik vəziyyətdə (yəni nasoslar işləyən zaman) quyudibi təzyiqi artırır. Statik vəziyyətdə isə (boruların birləşdirilməsi zamanı) onun heç bir rolu olmur (qəbul edirik ki, məhlulun sıxlığı dəyişməmişdir).",
      "Aşkardır: əgər boruların birləşdirilməsinə sərf edilən vaxt azalarsa, bu zaman quyuya düşən qazın da miqdarı azalar, çünki qaz quyuya nasosların dayandığı zaman düşür.",
      "Məhlulun sıxlığının endirilməsi hidrostatikanın və quyudibi təzyiqin düşməsinə, və beləliklə quyunun dərhal işləməsinə səbəb ola bilər.",
      "Məlumdur ki, quyuya düşmüş hər bir qaz paçkası quyudibi təzyiqi müəyyən miqdarda azaldır. Belə olduğu halda, əgər orada bir neçə paçka olarsa, hidrostatika o qədər azala bilər ki, quyu işləyər.",
      "Baltanın dəyişdirilməsi nasosların daha uzun müddətə dayandırılması və ya daha çox qazın quyuya düşməsi deməkdir.",
    ],
  },
  {
    question:
      "Qazmanın sürəti sabitdir. Vibroələklərdə şlamın miqdarı artır və ələkləri artıq yükləyir. Bu halda aşağıdakılardan hansı ən təhlükəsiz hərəkət olardı?",
    options: [
      "Xəttləri vibroələkləri yan keçməklə nizamlamaq.",
      "Quyunun axmasını yoxlamaq və əgər axmırsa, onu vibroələklərin gücünün çatdığı sürətlə yuyaraq quyudibi paçkanı çıxarmaq; eyni zamanda aktiv çənin səviyyəsinə yaxından nəzarət etmək.",
      "Quyunun yaxşı yuyulması üçün nasosların sürətini artırmaq.",
      "Nasosların sürətini vibroələklərin gücü çatacağı səviyyəyə qədər azaltmaq.",
    ],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 1,
    optionExplanations: [
      "Qayıdan məhlul axınının vibroələkləri yan keçməklə nizamlanması ancaq onları yükdən azad edəcəkdir. Amma şlamın bu artımı yüksək lay təzyiqi ilə əlaqədardırsa, müsbət təzyiqlər balansının azalması davam edəcək və problemi daha da kəskinləşdirəcəkdir. Bundan əlavə, hər şeydən əvvəl şlam məhluldan ayrılmalıdır.",
      "Quyudan gələn məhlulda şlamın artması onun işləməsinin əlamətidir. Ona görə də quyunun axmasını yoxlamaq zəruridir. Əgər yoxlama zamanı quyu axarsa, onda onu preventorlar vasitəsilə bağlamaq lazımdır. Əgər axmazsa onu bağlamağa ehtiyac yoxdur, amma yenə də problemi aradan qaldırmaq lazımdır. Ona görə də nasosların sürətini vibroələklərin gücü çatacaq səviyyəyə qədər azaldaraq quyudibi paçka çıxana qədər onu yumaq lazımdır (qazmanı dayandıraraq!). Təbiidir ki, bu zaman məhlul çəninin səviyyəsinə daim nəzarət etmək lazımdır. Əgər yuma zamanı çəndə məhlulun səviyyəsi qalxarsa, bu təzahürün göstəricisidir və quyunu bağlamaq lazımdır.",
      "Qazmanın mexaniki sürətini dəyişmədən nasosların sürətinin artırılması vahid zaman ərzində vibroələklərə gələn şlamın miqdarını dəyişmədiyindən problemin həlli deyildir.",
      "Qazmanın mexaniki sürətini dəyişmədən nasosların sürətinin azaldılması da vahid zaman ərzində vibroələklərə gələn şlamın miqdarını dəyişmədiyindən problemin həlli deyildir. Digər tərəfdən, əgər həmin vəziyyətdə quyuya lay fluidi həqiqətən gəlməkdədirsə, onun məhluldakı faizi artacaqdır ki, bu da faktiki olaraq problemin böyüməsi deməkdir.",
    ],
  },
  {
    question:
      "Əgər məhlulun tam itkisi gedirsə və həlqəvi fəzada məhlul görünmürsə, aşağıdakılardan hansı yerinə yetirilməlidir?",
    options: [
      "Nasosun sürətini 30% artıraraq qazmanı davam etdirmək.",
      "Nasosun sürətini azaldaraq itkiyə qarşı material (LCM) qarışdırmağa başlamaq.",
      "Həlqəvi fəzanı su və ya başqa yüngül maye ilə doldurmaq və vurulan həcmin hesabını aparmaq.",
      "Quyunu bağlamaq.",
    ],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 2,
    optionExplanations: [
      "Nasosların sürətinin 30% artırılması əsas problemi, yəni itkilərin səbəbini aradan qaldırmayacaqdır. Bundan başqa, həlqəvi fəzada sürtünmə böyüdüyündən, laya təzyiq daha da çoxalacaqdır.",
      "Burada nasosların sürətinin azaldılması qəti şəkildə yolverilməzdir, çünki bu zaman vahid zaman ərzində quyuya vurulan məhlulun miqdarı daha da azaldığından, problem daha da kəskinləşəcəkdir. Digər tərəfdən, qarışdırılan LCM-in məhlulun getdiyi laya çatması xeyli vaxt götürəcəkdir.",
      "Tam itkilər zamanı həlqəvi fəzanın yüngül maye ilə doldurulması və vurulan həcmin hesabının aparılması quyuya nəzarətə aid bütün standart kursların tələbidir. İtki nəticəsində həlqəvi fəzada məhlulun səviyyəsi düşdüyündən, müəyyən vaxtdan sonra artıq oradakı məhlulun hidrostatikası lay təzyiqindən aşağı düşə, və quyu işləyə bilər. Adətən müəyyən qədər maye vurulduqdan sonra və vaxt keçdikdən sonra itkilər dayanır. Bu hallarda vurulan mayenin həcmi məlum olduqda zəif layın yarılma təzyiqini dəqiq hesablamaq olur.",
      "Quyunun preventorla bağlanması təzahürə qarşı bir addımdır, itkiyə qarşı yox.",
    ],
  },
  {
    question: "Həmişəmi tam itkidən sonra quyu işləyir?",
    options: [
      "Bəli.",
      "Xeyr, bu məhlulun özlülüyündən (qatılığından) asılıdır.",
      "Xeyr, bu məhlulun səviyyəsinin nə qədər düşməsindən asılıdır.",
    ],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 2,
    optionExplanations: [
      "Düz cavaba bax.",
      "Məhlulun özlülüyü böyük olduqda həlqəvi fəzada hidrodinamik itkilər yüksək olduğundan itkilərin ehtimalı daha böyükdür. Amma məhlulun laya getməsi başlayandan sonra onun təzahürün baş verib-verməməsinə əhəmiyyətli təsiri olmur.",
      "Müəyyən hallarda quyunu yüngül maye ilə doldurmaqla itkiləri dayandırmaq olur. Amma bu zaman quyunun işləyib-işləməyəcəyi məhlulun səviyyəsinin nə qədər düşməsindən asılıdır. Əgər səviyyə nisbətən az düşmüşsə və quyudibi təzyiqlə lay təzyiqi arasındakı müsbət balans qalırsa, onda təzahür olmayacaqdır. Əgər səviyyə nisbətən çox düşmüşsə və müsbət balans itirilmişsə, onda quyu işləyəcəkdir.",
    ],
  },

  {
    question:
      "Verilir: QB-nun daxili tutumu 0,0178 bbls/fut, QB-nun metalı 0,008 bbls/fut, Şamın uzunluğu 92 fut. Hansı cavablar düzgündür?(iki cavab)",
    options: [
      "Sifonsuz qaldırma: 0,736 bbls",
      "Sifonsuz qaldırma: 0,536 bbls",
      "Sifonla qaldırma: 2,374 bbls",
      "Sifonla qaldırma: 1,638 bbls",
    ],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: [0, 2],
    optionExplanations: [
      "Düzgün: Sifonsuz qaldırma = 0,008 × 92 = 0,736 bbls",
      "Səhv: Bu rəqəm səhv hesablanıb",
      "Düzgün: Sifonla qaldırma = (0,008 + 0,0178) × 92 = 2,374 bbls",
      "Səhv: Bu rəqəm səhv hesablanıb",
    ],
    questionType: "multi",
  },
  {
    question: "Məhlula düşən qaz quyudibi təzyiqi ən çox nə vaxt azaldır?",
    options: [
      "Qaz quyunun dibində olanda.",
      "Qaz səthə çatanda.",
      "Qaz başmağa çatanda.",
    ],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 1,
    optionExplanations: [
      "Quyunun dibində qaz ən kiçik həcmə malik olur və hidrostatikaya təsiri ən az olur.",
      "Qaz həlqəvi fəza ilə yuxarı qalxdıqca genişlənərək daha çox hündürlük götürür. Qazın tutduğu hündürlük böyüdükcə o, hidrostatikanı daha çox azaldır. Quyunun ağzına çatarkən onun hündürlüyü ən böyük olduğundan, hidrostatikanı da ən çox bu zaman azaldar.",
      "Doğrudur ki, qaz başmağa çatanda dibdəkinə nisbətən daha çox həcm tutacaq. Lakin quyunun ağzındakına nisbətən daha az həcm tutduğundan hidrostatikanı da bir o qədər azaltmayacaq.",
    ],
  },
  {
    question:
      "Aşağıdakılardan hansı svabla (sorma ilə) nəticələnə bilər? (Üç cavab)",
    options: [
      "Məhlulun özlülüyünün yüksək olması.",
      "Quyunun dolu saxlanılması.",
      "Qaldırma zamanı nasosların işlədilməsi.",
      "Balta və ya stabilizatorların üzərində palçıq kütləsinin yığılması (salnik).",
      "Alətin yüksək sürətlə qaldırılması.",
    ],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: [0, 3, 4],
    optionExplanations: [
      "✅ Qaldırma zamanı baltanın altında daha yüksək vakuum yaranır ki, bu da svabla nəticələnə bilər.",
      "❌ Quyunun dolu saxlanılması hidrostatik təzyiqin, və ona görə də quyudibi təzyiqin maksimum həddə saxlanması deməkdir ki, bu da tam dolu olmayan quyuya nisbətən svabın qarşısının alınmasına daha çox kömək edər.",
      "❌ Qaldırma zamanı nasoslar işlədilirsə, bu zaman baltanın altında yaranan boşluq doldurulur və svabın qarşısı alınır.",
      "✅ Balta və ya stabilizatorların üzərində palçıq kütləsi (salnik) qaldırma zamanı baltanın altında daha yüksək vakuum yaradır ki, bu da svabla nəticələnə bilər.",
      "✅ Alətin yüksək sürətlə qaldırılması baltanın altında daha yüksək vakuum yaradır ki, bu da svabla nəticələnə bilər.",
    ],
  },
  {
    question: "Svab nəyin nəticəsində baş verir?",
    options: [
      "Qaldırma/endirmə zamanı quyudibi təzyiqin artması.",
      "Qaldırma/endirmə zamanı quyudibi təzyiqin azalması.",
      "Quyunun işləməsi.",
      "Məhlul itkisi.",
    ],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 1,
    optionExplanations: [
      "Qaldırma-endirmə zamanı quyudibi təzyiqin artması laya düşən təzyiqin artmasına (porşenləməyə) və beləliklə svaba yox, məhlul itkilərinə gətirib çıxara bilər.",
      "Svab qaldırma zamanı baltanın altında vakuum yaranması nəticəsində quyudibi təzyiqin azalmasıdır.",
      "Quyunun işləməsi, svabın səbəbi yox, nəticəsidir.",
      "Doğrudur, məhlul itkisi baş verərsə və onun səviyyəsi quyuda müəyyən həddə qədər düşərsə, quyu işləyə bilər. Amma bu svab nəticəsində yox, sadəcə olaraq alətin statik vəziyyətində hidrostatikanın azalması nəticəsində baş verər.",
    ],
  },
  {
    question:
      "Qaldırma zamanı: \nAğır paçkanın həcmi = 20 bbls, \nAğır paçkanın sıxlığı = 12 ppg, \nMəhlulun sıxlığı = 10 ppg. \nƏgər ağır paçka vurularkən alətin içində məhlulun səviyyəsi 200 fut düşürsə, onda bu quyudibi təzyiqə necə təsir edər?",
    options: [
      "Quyudibi təzyiq 21 psi azalar.",
      "Quyudibi təzyiq 1000 psi artar.",
      "Quyudibi təzyiq dəyişməz.",
      "Quyudibi təzyiq 125 psi artar.",
    ],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 2,
    optionExplanations: [
      "Müxtəlif hesablamalardan alınmış və ya təsadüfi götürülmüş ədəddir.",
      "Müxtəlif hesablamalardan alınmış və ya təsadüfi götürülmüş ədəddir.",
      "Bu sualı diqqətlə oxumaq və situasiyanı başa düşmək lazımdır. Ən birinci fikir vermək lazımdır ki, söhbət qaldırmadan gedir. Deməli ağır paçkanın vurulmasının məqsədi qaldırmanın sifonsuz yerinə yetirilməsidir. Aydındır ki, bu zaman ağır paçka səbəbilə məhlulun qazma alətinin içərisindəki səviyyəsi onun çölündəki (həlqəvi fəzadakı) səviyyədən aşağı olacaqdır. Buna baxmayaraq, onlar birləşmiş qablar təşkil edir və buna görə də hər iki hissənin dibindəki hidrostatik təzyiq eynidir. Daha sonra nəzərə alsaq ki, ağır paçkanın vurulması həlqəvi fəzada heş nəyi dəyişməmişdir, deyə bilərik ki, quyudibi təzyiq də dəyişməmişdir.",
      "Müxtəlif hesablamalardan alınmış və ya təsadüfi götürülmüş ədəddir.",
    ],
  },
  {
    question:
      "Alət 18563 fut dərinlikdən qaldırılarkən quyuya ağır paçka vurulmalıdır. İşçi məhlulun sıxlığı 15,8 ppg-dir. 30 bbls 18 ppg sıxlıqlı paçka və ardınca 12 bbls işçi məhlul vurulur. Top-drayv açılır. Aktiv çəndə ümumi artımın həcmini (ağır paçkanın həcmi də daxil olmaqla) hesablayın:",
    options: ["30,00 bbls", "34,17 bbls", "42,00 bbls", "46,17 bbls"],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 1,
    optionExplanations: [
      "Bu, yalnız ağır paçkanın həcmidir, ümumi artım deyil.",
      "✅ Ağır paçka vurularkən çəndəki artım (bbls) = Ağır paçkanın həcmi (bbls) × (Ağır paçkanın sıxlığı (ppg) / İşçi məhlulun sıxlığı (ppg)) = 30 × (18/15,8) = 34,17 bbls olar.",
      "Bu, 30 + 12 = 42 bbls-dir, lakin burada sıxlıq fərqi nəzərə alınmayıb.",
      "Bu, səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Alət 18563 fut dərinlikdən qaldırılarkən quyuya ağır paçka vurulmalıdır. İşçi məhlulun sıxlığı 15,8 ppg-dir. 30 bbls 18 ppg sıxlıqlı paçka və ardınca 12 bbls işçi məhlul vurulur. Top-drayv açılır. Alətin boş hissəsinin həcmini hesablayın: (Çəndəki ümumi artım 34,17 bbls-dir)",
    options: ["4,17 bbls", "12,00 bbls", "30,00 bbls", "34,17 bbls"],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 0,
    optionExplanations: [
      "✅ Borunun içərisindəki boş hissə ağır paçkanın həcmi ilə çənə qayıdan həcm arasındakı fərqə bərabərdir. 34,17 – 30 = 4,17 bbls.",
      "Bu, ardınca vurulan işçi məhlulun həcmidir, boş hissə deyil.",
      "Bu, ağır paçkanın həcmidir, boş hissə deyil.",
      "Bu, çəndəki ümumi artımdır, boş hissə deyil.",
    ],
  },
  {
    question:
      "Alət 18563 fut dərinlikdən qaldırılarkən quyuya ağır paçka vurulmalıdır. İşçi məhlulun sıxlığı 15,8 ppg-dir. 30 bbls 18 ppg sıxlıqlı paçka və ardınca 12 bbls işçi məhlul vurulur. Top-drayv açılır. Əgər alətin yuxarısı 5″ QB-dursa (daxili tutumu 0,01776 bbl/fut), onun boş hissəsinin uzunluğunu hesablayın: (Boş hissənin həcmi 4,17 bbls-dir)",
    options: ["187 ft", "235 ft", "272 ft", "345 ft"],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 1,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "✅ Axtarılan hündürlüyü tapmaq üçün boş hissənin həcmini QB-nun bir futunun daxili həcminə bölmək lazımdır: 4,17 / 0,01776 = 235 fut.",
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Qaldırma zamanı qazmaçı hesab edir ki, quyuda svab baş vermişdir. O, quyunun axmasını yoxlayır. Nəticə mənfidir (Quyu axmır). Aşağıdakılardan hansı onun növbəti addımı olmalıdır?",
    options: [
      "Quyu axmadığına görə qaldırmanı davam etdirmək.",
      "Quyunu bağlamaq və təzyiqləri yoxlamaq.",
      "Aləti quyunun dibinə endirmək və quyudibi paçkanı yuyub çıxarmaq.",
      "Daha 5 şam qaldırmaq və quyunun axmasını yenidən yoxlamaq.",
    ],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 2,
    optionExplanations: [
      "Yuxarıdakı abzasa bax",
      "Quyunu bağlayaraq təzyiqləri yoxlasaq, həm alətin içində, həm də çölündə sıfır oxuyacağıq. Bunun da bizim üçün heç bir əhəmiyyəti olmayacaqdır (quyu onsuz da axmır).",
      "Bu sualda əsas məsələ qazmaçının niyə görə svab baş verdiyini hesab etməsidir. Əgər təzahürün əlamət və göstəricilərinin siyahısına nəzər salsaq görərik ki, qaldırma zamanı qazmaçı onlardan yalnız trip – tankın səviyyəsindəki uyğunsuzluğu görə bilər. Deməli o görmüşdür ki, trip tankdan quyuya, oradan qaldırılan boruların həcmindən daha az məhlul getmişdir. Yəni müəyyən qədər lay fluidi artıq quyuya daxil olmuşdur. Belə olan halda da həmin fluid paçkasını yuyub çıxarmaq lazımdır. İkinci məsələ onunla bağlıdır ki, prinsip etibarilə, əgər quyuya qazma məhlulundan hər hansı fluid yüngül düşmüşsə, o, işləməlidir. Burada isə yoxlama zamanı quyunun axması müşahidə olunmur. Niyə? Məsələ burasındadır ki, qaldırıb-endirmə zamanı hökmən müəyyən qədər müsbət balans saxlanılır. Bu quyu da ona görə axmır ki, hələ quyuya düşmüş fluidin həcmi azdır. Əgər biz qaldırmanı onu yumadan davam etdirsək, hər şamın qaldırılması zamanı oraya daha bir paçka düşəcək. Onların miqdarı artdıqca hidrostatika daha çox azalacaq və bunun ardınca quyuda təzahür baş verəcəkdir.",
      "Düzgün cavabın sonuncu abzasına bax.",
    ],
  },
  {
    question:
      "Tərkibində qaz olan suxurların qazılması quyudibi təzyiqə necə təsir edəcəkdir?",
    options: [
      "Böyük miqdarda düşəcəkdir.",
      "Qazılmış suxurla məhlula düşən qaz onu kiçik miqdarda azaldacaqdır.",
      "Dəyişməyəcəkdir.",
    ],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 1,
    optionExplanations: [
      "Düzgün cavaba bax.",
      "Başa düşülməlidir ki, söhbət qaz rezervuarından yox, qazılan suxurların tərkibində olan (və məhlula şlamla birgə düşən) az miqdarda qazdan gedir. Təbiidir ki, onun həcmi quyuda olan qazma məhlulunun həcminə nisbətən çox kiçik olduğuna görə böyük təzyiq dəyişikliyinə səbəb ola bilməz, amma hidrostatikanı bir qədər azaldar.",
      "Düzgün cavaba bax.",
    ],
  },
  {
    question:
      "Açıq quyuya yüngül paçka vurulan zaman quyudibi təzyiq nə zaman azalmağa başlayacaqdır?",
    options: [
      "Paçka həlqəvi fəzaya tam keçəndən sonra.",
      "Paçka alətin içərisinə vurulduqdan sonra.",
      "Paçka alətin içərisinə getməyə başlayanda.",
      "Paçka həlqəvi fəzaya keçməyə başlayanda.",
    ],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 3,
    optionExplanations: [
      "Paçka tam həlqəvi fəzaya keçəndən sonra bu təsir, və deməli quyudibi təzyiq sabit qalır.",
      "Paçka tam alətin içərisinə keçəndən sonra nasosun təzyiqi sabitləşir, amma əgər fluid həlqəvi fəzaya keçməyə başlamayıbsa, yenə də quyudibi təzyiqə təsir göstərmir.",
      "Paçka alətin içərisinə keçməyə başlayanda nasosun təzyiqinin qalxması başlayır.",
      "Quyuya xüsusi çəkisi artıq orada olan qazma məhlulunun xüsusi çəkisindən kiçik olan başqa bir fluid vurulduqda, nə qədər ki, həmin fluid paçkası qazma alətinin içərisindədir, o, quyudibi təzyiqə təsir etməyəcəkdir. Çünki, hidrostatikanın azalması avtomatik olaraq nasosun təzyiqinin artması ilə tənzimlənəcəkdir. Quyudibi təzyiqə təsir ancaq həmin paçka həlqəvi fəzaya keçməyə başlayanda başlayacaqdır, çünki, həlqəvi fəzanın ağzı açıqdır və oradakı təzyiqə heç bir nəzarət vasitəsi yoxdur.",
    ],
  },
  {
    question:
      "Endirmə zamanı trip-tanka qayıdan məhlulun həcmi hesablandığından azdır. Qazmaya başlayandan sonra quyudan gələn axın gözlənildiyindən azdır. Bunun ən ehtimallı səbəbi nədir?",
    options: ["Svab.", "Təzahür.", "Tam itkilər.", "Nisbi itkilər."],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 3,
    optionExplanations: [
      "Svab zamanı (qaldırma gedir!!) quyudan trip-tanka gedən məhlulun yox, oradan quyuya düşən məhlulun həcmi gözləniləndən əksik olmalıdır.",
      "Təzahür zamanı quyudan qayıdan məhlulun həcmi gözləniləndən artıq olmalıdır.",
      "Düzgün cavaba bax.",
      "Məsələnin qoyuluşundan görünür ki, həm endirmə, həm də qazma zamanı quyuda məhlul itirilir. Amma bu itki tam itki kateqoriyasına düşmür, çünki quyuda məhlulun səviyyəsinin düşməsi müşahidə olunmur.",
    ],
  },
  {
    question:
      "Məhlul itkisi (nasoslar işləmir) 20 bbls/saat, Həlqəvi fəzanın tutumu 0,1252 bbls/fut, Məhlulun sıxlığı 12 ppg. Əgər quyu 2 saat ərzində doldurulmazsa, bunun quyudibi təzyiqə təsiri necə olar?",
    options: [
      "320 psi azalar",
      "200 psi azalar",
      "150 psi azalar",
      "470 psi azalar",
    ],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 1,
    optionExplanations: [
      "Aldadıcı ədəddir",
      "1) 2 x 20 bbls = 40 bbls – iki saat ərzində itirilən məhlulun həcmi\n2) 40 / 0,1252 = 319 ft – məhlulun səviyyəsinin düşməsi\n3) 319 x 12 x 0,052 = 199 psi ~ 200 psi – quyudibi təzyiqin azalması",
      "Aldadıcı ədəddir",
      "Aldadıcı ədəddir",
    ],
  },
  {
    question:
      "Qaz papağında rezervuarın ən yuxarı nöqtəsində təzyiq normaldan yuxarı olur (anomal təzyiq). Niyə?",
    options: [
      "Qazın sıxlığı lay suyunun sıxlığından azdır.",
      "Artezian effektinə görə.",
      "Yuxarı nöqtədəki qazın sıxlığı daha çoxdur.",
    ],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 0,
    optionExplanations: [
      "Aşağıdakı şəklə baxaq.\n[image1.png]\n\nŞəkildə a xətti yer səthini, c xətti isə su ilə qazın sərhəddini göstərir. b xətti qaz papağının ən yuxarı nöqtəsindən keçir.\nMəsələnin şərti təsdiqləyir ki, X nöqtəsindəki təzyiq Y və Z nöqtələrindəki təzyiqdən yuxarı olur və soruşur ki, bu niyə belədir.\n\nb xəttinin keçdiyi dərinlikdə hər hansı bir nöqtədə lay təzyiqini iki yolla hesablamaq olar:\n1) sadəcə olaraq a ilə b arasındakı hidrostatik təzyiqi hesablamaq, və ya\n2) c dərinlikdəki hidrostatik təzyiqdən b ilə c arasındakı hidrostatik təzyiqi çıxmaq kifayətdir.\nBizim məsələdə qaz papağı yuxarıdan keçirməyən layla bağlandığından birinci üsul yaramır. Ona görə də ikinci üsuldan istifadə etmək məcburiyyətində qalırıq.\n\nBelə olduqda da aşkardır ki, X nöqtəsində təzyiq Y nöqtəsindəki təzyiqdən ona görə çox olur ki, X-in altındakı qazın sıxlığı (və ya hidrostatikası) Y nöqtəsinin altındakı lay suyunun sıxlığından kiçikdir.",
      "Artezian effektinin qaz papağı ilə birbaşa əlaqəsi yoxdur. O, ancaq lay suyu sütununun hündürlüyü ilə əlaqədardır.",
      "Qaz (söhbət real qazdan gedir!!) papağının yuxarı hissəsində əslində onun sıxlığı daha böyük yox, daha kiçik olan fazası yerləşir (məsələn, atmosferdə olduğu kimi).",
    ],
  },
  {
    question:
      "Rezervuarda qaz/su kontaktının dərinliyi 5400 fut, Rezervuarın yuxarı nöqtəsinin dərinliyi 4000 fut. Qazın qradiyenti 0,1 psi/fut, Lay suyunun qradiyenti 0,465 psi/fut. Rezervuarın ən yuxarı nöqtəsində təzyiqi hesablayın.",
    options: ["2511 psi.", "140 psi.", "2371 psi.", "2231 psi."],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 2,
    optionExplanations: [
      "Təsadüfi və ya çaşdırıcı ədəddir",
      "Təsadüfi və ya çaşdırıcı ədəddir",
      "Aşağıdakı şəklə bax:\n[image1.png]\nb xəttinin dərinliyi = 4000 ft\nc xəttinin dərinliyi = 5400 ft\n\nOna görə də X nöqtəsindəki lay təzyiqi:\n5400 x 0,465 - 1400 x 0,1 = 2511 - 140 = 2371 psi",
      "Təsadüfi və ya çaşdırıcı ədəddir",
    ],
  },
  {
    question:
      "Verilir: Şaquli dərinlik 8000 fut, Məhlulun sıxlığı 11,50 ppg. Məhlula qarışmış qaz onun sıxlığını aşağıdakı kimi dəyişmişdir: Səthdən 800 dərinliyə qədər 10,20 ppg; 800-2000 ft 11,00 ppg; 2000 futdan dibə qədər 11,50 ppg. Bunun nəticəsində quyudibi təzyiqin nə qədər düşdüyünü hesablayın.",
    options: ["20 psi", "70 psi", "85 psi", "108 psi"],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 2,
    optionExplanations: [
      "Müxtəlif təsadüfi və ya çaşdırıcı ədəddir",
      "Müxtəlif təsadüfi və ya çaşdırıcı ədəddir",
      "Təmiz məhlulla quyudibi təzyiq:\n8000 x 11,5 x 0,052 = 4784 psi\n\nQazlı məhlulla quyudibi təzyiqi tapmaq üçün nəzərə almaq lazımdır ki, quyunun 800 futunda məhlulun sıxlığı 10,2 ppg, 2000 - 800 = 1200 futunda onun sıxlığı 11 ppg, qalan 8000 - 2000 = 6000 futunda isə 11,5 ppg-dir.\n\nBuradan alırıq ki, dəyişiklikdən sonrakı quyudibi təzyiq:\n800 x 10,2 x 0,052 + (2000 - 800) x 11 x 0,052 + (8000 - 2000) x 11,5 x 0,052 =\n= 424 + 686 + 3588 = 4698 psi olar.\n\nOna görə də quyudibi təzyiqin düşməsi:\n4784 - 4698 = 86 psi ~ 85 psi",
      "Müxtəlif təsadüfi və ya çaşdırıcı ədəddir",
    ],
  },
  {
    question:
      "Alət üzrə/şaquli dərinlik 9800 fut, Məhlulun xüsusi çəkisi 9,4 ppg. Səthdən 3800 fut dərinliyə qədər məhlul 8,5 ppg su ilə əvəz olunmalıdır. Bu əvəzetmədən sonra quyudibi təzyiq nə qədər olacaqdır?",
    options: ["1680 psi", "2933 psi", "4612 psi", "4815 psi"],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 2,
    optionExplanations: [
      "Çaşdırıcı ədəddir",
      "Çaşdırıcı ədəddir",
      "Dəyişiklikdən sonra quyunun 3800 futunu su (8,5 ppg), qalan 6000 futunu isə məhlul (9,4 ppg) tutur. Buradan yeni hidrostatikanı asanca hesablamaq olar:\n\n3800 x 8,5 x 0,052 + (9800 - 3800) x 9,4 x 0,052 = 1680 + 2933 = 4612 psi",
      "Çaşdırıcı ədəddir",
    ],
  },
  {
    question:
      "AşQB-nun 5 şamı quyudan sifonsuz qaldırılır. AşQB-nun daxili tutumu 0,0073 bbls/fut, AşQB-nun metalının həcmi 0,0370 bbls/fut, Bir şam = 90 fut. Quyunu doldurmaq üçün nə qədər məhlul lazımdır?",
    options: ["2 bbls", "8,20 bbls", "16,65 bbls", "12,23 bbls"],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 2,
    optionExplanations: [
      "Təsadüfi cavabdır",
      "Təsadüfi cavabdır",
      "AşQB sifonsuz qaldırıldıqda onun quyudan ancaq metalı çıxarılır. Ona görə də axtarılan həcm:\n0,0370 x 90 x 5 = 16,65 bbls olar",
      "Təsadüfi cavabdır",
    ],
  },
  {
    question:
      "Bütün AşQB quyudan sifonsuz qaldırılarsa və oraya məhlul vurulmazsa, quyudibi təzyiqin nə qədər düşəcəyini hesablayın. AşQB-nun uzunluğu 580 fut, AşQB-nun daxili tutumu 0,0061 bbls/fut, AşQB-nun metalı 0,032 bbls/fut, Mühafizə kəmərinin daxili tutumu 0,0719 bbls/fut, Məhlulun sıxlığı 11 ppg.",
    options: ["148 psi", "188 psi", "266 psi", "100 psi"],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 0,
    optionExplanations: [
      "IWCF:\nQuyudan çıxarılan həcm: 580 x 0,032 = 18,56 bbls\nSəviyyənin düşməsi: 18,56 / 0,0719 = 258 fut\nTəzyiqin düşməsi: 258 x 11 x 0,052 = 148 psi",
      "Təsadüfi ədəddir",
      "WellCAP:\nQuyudan çıxarılan həcm: 580 x 0,032 = 18,56 bbls\nSəviyyənin düşməsi: 18,56 / (0,0719 - 0,032) = 465,2 ft\nTəzyiqin düşməsi: 465,2 x 11 x 0,052 = 266 psi\n\nBunun üçün düsturlar vərəqindəki 21-ci düsturdan da istifadə etmək olar.",
      "Təsadüfi ədəddir",
    ],
    extraNote:
      "Bu sualın cavabı istifadə olunan kursdan asılıdır. IWCF üzrə düzgün cavab 'a' (148 psi), WellCAP üzrə isə 'c' (266 psi) variantıdır.",
  },
  {
    question:
      "QB-nun ilk 600 futu 13000 fut dərinlikdən sifonla qaldırılır. Əgər bu zaman quyu doldurulmazsa quyudibi təzyiq nə qədər düşər? Verilənlər: MB-nun daxili tutumu 0,1522 bbls/fut, QB-nun daxili tutumu 0,0178 bbls/fut, QB-nun metalı 0,0076 bbls/fut, Məhlulun sıxlığı 9,8 ppg.",
    options: ["51 psi", "61 psi", "81 psi", "101 psi"],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 1,
    optionExplanations: [
      "Təsadüfi ədəddir",
      "Qaldırılan həcm: 600 x (0,0178 + 0,0076) = 600 x 0,0254 = 15,24 bbls\nSəviyyənin düşməsi: 15,24 / (0,1522 - (0,0178 + 0,0076)) = 120,1 fut\nTəzyiqin düşməsi: 120,1 x 9,8 x 0,052 = 61 psi\n\nBunun üçün Düstur 20-dən də istifadə etmək olar.",
      "Təsadüfi ədəddir",
      "Təsadüfi ədəddir",
    ],
  },
  {
    question:
      "Quyu 10100 fut dərinliyə qədər qazılmışdır. Başmaq 7120 fut, Məhlulun sıxlığı 12,0 ppg, Lay təzyiqinin qradiyenti 0,61 psi/fut, MB-nun tutumu 0,156 bbls/fut, Açıq lülənin tutumu 0,146 bbls/fut, QB-nun metalının həcmi 0,008 bbls/fut, Şamın orta uzunluğu 93 ft. Müsbət balans itirilincəyə qədər sifonsuz neçə (bütöv) şam qaldırmaq olar?",
    options: ["18 şam", "20 şam", "23 şam", "25 şam"],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 2,
    optionExplanations: [
      "Təsadüfi ədəddir",
      "Təsadüfi ədəddir",
      "Müsbət balans: 10100 x 11,5 x 0,052 - 10100 x 0,59 = 70,8 psi\n\nBir şam qaldırılarkən səviyyənin düşməsi: (0,008 x 93) / (0,156 - 0,008) = 5 fut\nBir şam qaldırılarkən təzyiq düşməsi: 5 x 0,052 x 11,5 = 3 psi\n\nQaldırıla bilən şamların sayı: 70,8 / 3 = 23 şam\n\nBunun üçün \nSİFONSUZ QALDIRILAN QB – NUN HƏR FUTUNA TƏZYİQİN AZALMASI (psi/ft)\nİşçi məhlulun sıxlığı (ppg) x 0.052 x Metalın xüsusi həcmi (bbl/ft) / Rayzer və ya MBnun xüsusü tutumu (bbl/ft) - Metalın xüsusi həcmi (bbl/ft) düsturdan da istifadə etmək olar.",
      "Təsadüfi ədəddir",
    ],
  },
  {
    question:
      "Cihazlar göstərir ki, qaldırma zamanı svab təzyiqi 250 psi olmuşdur. Quyudakı məhlulun sıxlığı 10 ppg. Rezervuarın yuxarı nöqtəsi 9500 fut dərinlikdə yerləşir. Əgər alətin statik vəziyyətində quyu axmırsa, onun qaldırma zamanı axması üçün rezervuarın minimal təzyiqi nə qədər olmalıdır?",
    options: ["3800 psi.", "5800 psi.", "4700 psi.", "4940 psi."],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 2,
    optionExplanations: [
      "Çaşdırıcı ədəddir",
      "Çaşdırıcı ədəddir",
      "Statik halda quyudibi təzyiq: 9500 x 10 x 0,052 = 4940 psi\nSvab zamanı quyudibi təzyiq: 4940 - 250 = 4690 psi ~ 4700 psi.\nOna görə də verilmiş cavablardan c düzgündür.",
      "Bu, statik halda quyudibi təzyiqdir, lakin svab təzyiqi çıxılmayıb.",
    ],
  },
  {
    question:
      "Anomal lay təzyiqinin ən çox yayılmış səbəbi aşağıdakılardan hansıdır?",
    options: [
      "Keçirməyən gil/şist layları arasında qalaraq sıxılmış su",
      "Qalın əhəng qatları",
      "Qum laylarında yerləşən və karbohidrogenləri artıq çıxarılmış (təzyiqi düşmüş) rezervuarlar",
      "Məhlul itkilərinə səbəb olan zəif laylar",
    ],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 0,
    optionExplanations: [
      "Düzgün cavabı başa düşmək üçün aşağıdakıları nəzərə almaq lazımdır:\n\nÇökmə (sedimentar) suxurlar yer qabığı materialının aşınaraq xırdalanması və həmin hissəciklərin su və ya hava kütlələrinin hərəkəti vasitəsilə, eləcə də öz ağırlığının təsirilə daha çökək yerlərdə toplanması nəticəsində yaranmışdır. Yer səthinin təxminən dörddən üçünün su ilə örtüldüyünü nəzərə alsaq, qəbul etməliyik ki, bu laylar əsasən su altında, yəni dəniz dibində formalaşmışdır.\n\nŞəkil A-da şərti olaraq artıq formalaşmış birinci lay (Lay A) göstərilir.\n[image2a.png]\nTutaq ki, birinci layın üzərində növbəti lay (Lay B) əmələ gəlməyə başlamışdır.\n[image2b.png]\nBu zaman A layı B layının ağırlığı nəticəsində sıxılaraq kipləşir və onun tərkibindəki su B layına, oradan isə daha yuxarı keçərək dəniz suyuna qarışır.\n\nNövbəti laylar əmələ gəldikcə bu proses təkrar olunur (Şəkil C) \n[image2c.png]\n və hər bir lay özündən yuxarıda yerləşən laylara nisbətən daha sıx olur. Bu zaman lay suyunun yuxarıya qalxmasına maneə yaranmadıqda onun təzyiqi dərinliyi üçün normal olaraq qalır.\n\nAmma bu proses heç də həmişə yuxarıda təsvir olunduğu kimi getmir. Bu cür layların müəyyən yerlərində tez-tez keçirməyən zonalar yaranır. Şəkil D-də \n[image2d.png]\nbelə bir zonanın konturu göstərilmişdir. Həmin keçirməyən zonaların daxilində qalmış hissələrdən artıq suyun çıxması mümkün olmur və növbəti laylar yarandıqca və ağırlıq artdıqca, su təzyiqi tamamilə öz üzərinə götürür (qaz kimi sıxıla bilmədiyindən). Beləliklə, orada həm anomal yüksək lay təzyiqi yaranır (Şəkil E və F), \n[image2e.png]\n \n[image2f.png]\nhəm də suxurlar sıxılmaya/kipləşməyə məruz qalmadığı üçün daha az sıxlığa malik olurlar.\n\nTəcrübə göstərir ki, bu fenomen qazma zamanı rast gəlinən anomal yüksək lay təzyiqinin ən çox yayılmış səbəbidir.",
      "Təsadüfi seçilmiş cavabdır",
      "Təsadüfi seçilmiş cavabdır",
      "Təsadüfi seçilmiş cavabdır",
    ],
  },
  {
    question:
      "Ayağında birtərəfli klapan olan 13 3/8'' düyməlik mühafizə kəməri quyuya buraxılmaqdadır. Qazmaçı axırıncı 14 borunu məhlulla doldurmamışdır (bir borunun uzunluğu 40 futdur). Əgər bu zaman birtərəfli klapan buraxarsa və məhlul mühafizə borusunu doldurarsa, quyudibi təzyiq necə dəyişər? Mühafizə borusunun daxili tutumu 0,152 bbls/ft, Həlqəvi fəzanın xüsusi tutumu 0,1238 bbls/ft, Məhlulun xüsusi çəkisi 12,6 ppg.",
    options: [
      "298 psi azalar",
      "102 psi azalar",
      "202 psi azalar",
      "83 psi azalar",
    ],
    category: "Yerüstü quyular. Təzahürlərin səbəbləri",
    correctIndex: 2,
    optionExplanations: [
      "Təsadüfi ədəddir",
      "Təsadüfi ədəddir",
      "Düsturlar vərəqindəki 29-cu düstura əsasən:\n(12,6 x 0,052 x 0,152 x 14 x 40) / (0,152 + 0,1238) = 202 psi azalar",
      "Təsadüfi ədəddir",
    ],
  },

  {
    question:
      "Aşağıdakı səbəblərdən hansı ancaq qazmaçının səhvi üzündən baş verir və qarşısı tamamilə alına bilər?",
    options: [
      "Məhlula düşmüş qaz.",
      "Qaldırma/Endirmə zamanı quyunun doldurulmaması.",
      "Anomal lay təzyiqi.",
      "İtki nəticəsində hidrostatik təzyiqin azalması.",
    ],
    category: "Yerüstü quyular. Təzahürün əlamətləri",
    correctIndex: 1,
    optionExplanations: [
      "Qazma məhluluna qaz, qazmaçının nəzarət edə bilməyəcəyi başqa səbəblərdən də, məsələn, qazılan suxurun tərkibində müəyyən miqdarda olduqda, düşə bilər. Bunu da qazmaçının səhvi kimi qiymətləndirmək olmaz.",
      "Quyuya daimi, o cümlədən, qaldırma - endirmə zamanı, nəzarət qazmaçının ən vacib vəzifələrindən biridir. Ona görə də, bu vəziyyətdə quyunun dolu saxlanması birbaşa qazmaçının məsuliyyətidir.",
      "Aydındır ki, yüksək lay təzyiqi təbii hadisədir və onu nəinki qazmaçı, ümumiyyətlə heç kim dəyişmək iqtidarında deyil. Digər tərəfdən əgər qazılan layda yüksək təzyiqin mövcudluğu aşkar olunsaydı, uyğun olaraq məhlulun sıxlığı dəyişdirilə və qazın məhlula düşməsinin qarşısı alına bilərdi. Amma bu da olunmayıbsa, yenə də qazmaçının yox, başqa şəxslərin səhvidir.",
      "Layın möhkəmliyi (yarılmaya qarşı müqaviməti) də lay təzyiqi kimi (cavab c) təbii faktorlardan asılıdır. Digər tərəfdən, əgər quyuda məhlul itkisi gedirsə, deməli onun xüsusi çəkisi həmin interval üçün həddindən artıq çoxdur. Düzdür, bu, qazmaçının günahı üzündən baş verə bilər. Məsələn, nəzarətsizlik nəticəsində vurulan məhlul lazımi çəndən yox, ağır məhlul çənindən gələ bilər. Eyni zamanda bu, başqa səbəblərdən də ola bilər. Məsələn, quyunun planında (məhlul proqramında) onun xüsusi çəkisi düzgün hesablanmazsa. Ona görə də bu itkilər təkcə qazmaçının səhvinin nəticəsi olmaya bilər. Və nəhayət, ola bilər ki, möhkəmliyi düzgün qiymətləndirilmiş laylar arasında aşkar oluna bilməyən daha zəif suxur və ya çat vardır. Bu halda itkidə təkcə qazmaçını yox, ümumiyyətlə kimisə günahlandırmaq düzgün deyil.",
    ],
  },
  {
    question:
      "Aşağıdakılardan hansı mənfi təzyiqlər balansının mövcudluğuna dəlalət edə bilər? (İki cavab)",
    options: [
      "Şlamın/qazılmış suxur hissəciklərinin ölçüsünün böyüməsi və miqdarının artması.",
      "Vibroələklərə gələn məhlulun təmizinin sıxlığının artması.",
      "Məhlulda qazın ümumi səviyyəsinin artması.",
      "Qazmanın sürətinin tədricən azalması.",
      "Nasosun təzyiqinin artması.",
    ],
    category: "Yerüstü quyular. Təzahürün əlamətləri",
    correctIndex: [0, 2],
    optionExplanations: [
      "Qazma zamanı müsbət balans azaldıqca balta üçün qazma daha da asanlaşır. Bundan başqa, mənfi təzyiqlər balansı artıq mövcud olduqda, suxur hissələri balta dəymədən də divarlardan qoparaq quyuya düşə bilir. Bunun nəticəsində məhlula düşən şlamın ümumi miqdarı artır. Eyni zamanda özü qopub düşmüş suxur hissələrinin forması da qazılmış suxurların formasından fərqlənir.",
      "Vibroələklərə gələn məhlulun sıxlığının artması həlqəvi fəzanın hidrostatik və hidrodinamik təzyiqinin və nəticə olaraq quyudibi təzyiqin artması deməkdir. Bu da müsbət təzyiqlər balansının azalması yox, artmasıdır.",
      "Məhlulda qazın miqdarının artması ümumiyyətlə mənfi təzyiqlər balansına gətirib çıxara bilər. Bəzi hallarda, məsələn, quyuya şamların alətə birləşdirilməsi zamanı düşən qaz artıq müəyyən mərhələlərdə quyuda mənfi balansın mövcudluğundan xəbər verir. Düzdür, şamı alətə bağladıqdan və nasosları işə salaraq qazmanı başladıqdan sonra həlqəvi fəzada hidrodinamik təzyiq itkiləri hesabına müsbət balans bərpa olunur və qazın quyuya düşməsi dayanır. Amma hər birləşmə zamanı nasoslar dayanarkən yeni bir qaz paçkası oraya düşür. Nəticədə bir neçə birləşmədən sonra artıq quyu işləyə bilər.",
      "Quyuya nəzarət kursları daxilində qazmanın mexaniki sürətinin azalması yox, artması quyunun işləməsinin əlaməti olaraq qəbul edilmişdir. Burada iki aspekti nəzərə almaq lazımdır: Bunlardan birincisi yuxarıda düzgün cavablar izah olunarkən aydınlaşdırıldı: müsbət balans azaldıqca, və ya mənfi balans böyüdükcə qazmanın mexaniki sürəti ümumiyyətlə artır. Başqa sözlə desək qazmanın sürətinin azalması müsbət balansın azalmasına və ya mənfi balansın artmasına dəlalət etmir. İkinci aspekt isə lay suxurlarının özünün möhkəmliyi və sıxlığı ilə əlaqədardır. Belə ki, ümumən anomal lay təzyiqi mexaniki xassələrinə görə daha zəif və sıxlığı daha az olan suxurlarla əlaqələndirilir. Bunlar isə daha asan qazılır və ona görə də qazmanın mexaniki sürətinin artmasına səbəb olur.",
      "Mənfi təzyiqlər balansının yaranması mütləq şəkildə qazma məhluluna lay fluidinin düşməsi ilə nəticələnir (az miqdarda da olsa). Lay fluidi isə nadir hallar istisna olmaqla qazma məhlulundan yüngüldür. Normal qazma əməliyyatları zamanı lay fluidi bu qazma alətinin içərisinə yox, həlqəvi fəzaya düşür və oradakı hidrostatikanı azaldır. Alətin içərisi ilə həlqəvi fəzanın əmələ gətirdiyi birləşmiş qablarda disbalans yaranır: alətdəki hidrostatika onun çölündən çox olur. Onların bərabərləşməsi üçün birləşmiş qablar qanununa görə borudaxili təzyiq də həlqəvi fəzada itirilmiş təzyiq qədər avtomatik olaraq düşür. Beləliklə nasosun təzyiqinin artması yox, azalması mənfi balansa dəlalət edə bilər.",
    ],
  },
  {
    question: "Aşağıdakılardan hansı lay təzyiqinin artmasının əlaməti deyil?",
    options: [
      "Nasosun təzyiqinin artması.",
      "Məhlula düşmüş qaz.",
      "Qazılmış suxurun sıxlığının aşağı düşməsi.",
      "Qazma borularının alətə bağlanması zamanı quyuya düşən qaz.",
      "Məhlulun temperaturunun artması.",
    ],
    category: "Yerüstü quyular. Təzahürün əlamətləri",
    correctIndex: 0,
    optionExplanations: [
      "Mənfi təzyiqlər balansının yaranması mütləq şəkildə qazma məhluluna lay fluidinin düşməsi ilə nəticələnir (az miqdarda da olsa). Lay fluidi isə nadir hallar istisna olmaqla qazma məhlulundan yüngüldür. Normal qazma əməliyyatları zamanı lay fluidi bu qazma alətinin içərisinə yox, həlqəvi fəzaya düşür və oradakı hidrostatikanı azaldır. Alətin içərisi ilə həlqəvi fəzanın əmələ gətirdiyi birləşmiş qablarda disbalans yaranır: alətdəki hidrostatika onun çölündən çox olur. Onların bərabərləşməsi üçün birləşmiş qablar qanununa görə borudaxili təzyiq də həlqəvi fəzada itirilmiş təzyiq qədər avtomatik olaraq düşür. Beləliklə nasosun təzyiqinin artması yox, azalması mənfi balansa dəlalət edə bilər.",
      "Məhlulda qazın miqdarının artması ümumiyyətlə mənfi təzyiqlər balansına gətirib çıxara bilər. Bəzi hallarda, məsələn, quyuya şamların alətə birləşdirilməsi zamanı düşən qaz artıq müəyyən mərhələlərdə quyuda mənfi balansın mövcudluğundan xəbər verir. Düzdür, şamı alətə bağladıqdan və nasosları işə salaraq qazmanı başladıqdan sonra həlqəvi fəzada hidrodinamik təzyiq itkiləri hesabına müsbət balans bərpa olunur və qazın quyuya düşməsi dayanır. Amma hər birləşmə zamanı nasoslar dayanarkən yeni bir qaz paçkası oraya düşür. Nəticədə bir neçə birləşmədən sonra artıq quyu işləyə bilər.",
      "Anomal lay təzyiqi daha zəif və daha yüngül suxurlarla əlaqələndirilir. Buraya əlavə etmək olar ki, həmin suxurların məsaməliliyi də böyük olur, çünki burada qalmış lay suları sıxıla bilmədiyindən təzyiqi öz üzərinə götürərək onların güclü sıxılmasına imkan vermir. Bu səbəbdən belə zonalarda qazma zamanı suxurun bir həcm vahidinin qazılması zamanı (məsələn, 1 kub metr və ya 1 kub fut) məhlula düşən lay suyunun miqdarı normal təzyiq zonalarına nisbətən daha çox olur. Lay suyunun istilik tutumu suxura nisbətən çox olduğuna görə bununla oraya düşən istiliyin də miqdarı artır ki, bu da öz növbəsində quyudan qayıdan məhlulun temperaturunun artmasına səbəb olur. Həmin səbəbdən qayıdan məhlulun temperaturunun artması quyunun işləməsinin əlaməti hesab olunur.",
      "Məhlulda qazın miqdarının artması ümumiyyətlə mənfi təzyiqlər balansına gətirib çıxara bilər. Bəzi hallarda, məsələn, quyuya şamların alətə birləşdirilməsi zamanı düşən qaz artıq müəyyən mərhələlərdə quyuda mənfi balansın mövcudluğundan xəbər verir. Düzdür, şamı alətə bağladıqdan və nasosları işə salaraq qazmanı başladıqdan sonra həlqəvi fəzada hidrodinamik təzyiq itkiləri hesabına müsbət balans bərpa olunur və qazın quyuya düşməsi dayanır. Amma hər birləşmə zamanı nasoslar dayanarkən yeni bir qaz paçkası oraya düşür. Nəticədə bir neçə birləşmədən sonra artıq quyu işləyə bilər.",
      "Anomal lay təzyiqi daha zəif və daha yüngül suxurlarla əlaqələndirilir. Buraya əlavə etmək olar ki, həmin suxurların məsaməliliyi də böyük olur, çünki burada qalmış lay suları sıxıla bilmədiyindən təzyiqi öz üzərinə götürərək onların güclü sıxılmasına imkan vermir. Bu səbəbdən belə zonalarda qazma zamanı suxurun bir həcm vahidinin qazılması zamanı (məsələn, 1 kub metr və ya 1 kub fut) məhlula düşən lay suyunun miqdarı normal təzyiq zonalarına nisbətən daha çox olur. Lay suyunun istilik tutumu suxura nisbətən çox olduğuna görə bununla oraya düşən istiliyin də miqdarı artır ki, bu da öz növbəsində quyudan qayıdan məhlulun temperaturunun artmasına səbəb olur. Həmin səbəbdən qayıdan məhlulun temperaturunun artması quyunun işləməsinin əlaməti hesab olunur.",
    ],
  },
  {
    question:
      "Qaldırma zamanı alətin hərəkətinə müqavimətin artması alətin quyuda tutulmasının əlamətidir. Bu hadisə aşağıdakılardan hansına səbəb ola bilər?",
    options: [
      "Laya əlavə təzyiqin yaranması.",
      "Svab.",
      "Alətin dib vəziyyətində quyunun işləməsi.",
      "Quyudibi təzyiqin artması.",
    ],
    category: "Yerüstü quyular. Təzahürün əlamətləri",
    correctIndex: 1,
    optionExplanations: [
      "Laya əlavə təzyiq analoji halda alətin yuxarı istiqamətdə (qaldırma) yox, aşağı istiqamətdə hərəkəti (endirmə) zamanı baş verə bilər. Bu nəticəyə düzgün cavabdakı mülahizələri alətin aşağı istiqamətdə hərəkətinə tətbiq etməklə gəlmək olar.",
      "Məlumdur ki, quyudakı qazma alətinin hər hansı hərəkətinin məhdudlaşması və ya onun əməliyyatlarla nəzərdə tutulmuş hərəkətinin mümkün olmaması alətin tutulması adlanır. Bu cür tutulmaların qarşısının alınması və artıq baş verdiyi hallarda alətin azad edilməsi metodları ayrıca mövzu olmaqla vəsaitin çərçivəsindən kənara çıxır. Amma bu məsələnin bir aspekti bizim üçün əhəmiyyət kəsb edir. Bu da ondan ibarətdir ki, müəyyən hallarda o, quyunun təzahürünə səbəb ola bilər. Bəzən tutulma suxurların həlqəvi fəzanı tam/qismən doldurması və ya divarların içəriyə şişməsi nəticəsində baş verir. Belə hallarda həlqəvi fəzanın en kəsiyi kiçildiyindən alətin yuxarı istiqamətdə hərəkəti zamanı baltanın altında daha güclü vakuum yaranır və svab ehtimalı artır.",
      "Quyunun profilindəki dəyişikliklərin alətin və məhlulun statik halında quyudibi təzyiqə əhəmiyyətli təsiri olmur.",
      "Cavab c-yə bax.",
    ],
  },
  {
    question:
      "Qaldırma zamanı quyunu doldurmaq üçün tələb olunan məhlulun həcmi hesablanmışdan azdır. Nə etmək lazımdır?",
    options: [
      "Quyunun axmasını yoxlayın: əgər axmırsa, qaldırmanı davam etdirin.",
      "Quyunun axmasını yoxlayın: əgər axmırsa, AşQB-nun ətrafına ağır paçka vurun və sonra qaldırmanı davam etdirin.",
      "Quyunu bağlayın və qayıdan axını drosseldən buraxmaqla onu yuyun.",
      "Quyunun axmasını yoxlayın: əgər axmırsa, aləti quyunun dibinə endirin, onu yumağa başlayın və qayıdan axına nəzarət edin.",
      "Alətin qalan hissəsini nasosları işlətməklə qaldırın.",
    ],
    category: "Yerüstü quyular. Təzahürün əlamətləri",
    correctIndex: 3,
    optionExplanations: [
      "Düzgün cavaba baxın.",
      "AşQB-nun ətrafına ağır paçkanın vurulması müxtəlif səbəblərdən lazımsız hərəkətdir. Məsələn, ən azı ona görə ki, svab zamanı məhlulu ağırlaşdırmağa ehtiyac yoxdur - işçi məhlulun hidrostatikası lay təzyiqini dəf etməyə kifayət edir.",
      "Qaldırma zamanı lay fluidi quyuya yekun hesabda svab nəticəsində düşür. Belə olan halda fluid paçkası baltadan aşağıda olur. Əgər bu fluid mayedirsə nasoslardan istifadə etdikdə məhlul dövranı həmin paçkaya heç toxuna bilməyəcək. Onun qaz fraksiyası olduqda isə prinsipcə ancaq qaz fraksiyasını çıxarmaq mümkün olar, o da həmin qazın miqrasiya edərək baltadan yuxarı keçməsindən sonra. Bu da qəbul oluna bilməyəcək qədər çox vaxt apara bilər və yenə də maye fraksiya quyuda qalacaqdır. Bütün yuxarıda deyilənlərə preventor, drossel (ştuser), ştuser manifoldu və başqa bu kimi avadanlığın lazımsız istifadəsini əlavə etmək olar.",
      "Əgər qaldırma zamanı quyunu doldurmaq üçün tələb olunan məhlulun həcmi hesablanmışdan azdırsa, deməli oraya lay fluidi düşmüşdür. Belə halda ən təhlükəsiz hərəkət aləti quyunun dibinə endirərək dib paçkanı yumaq və ona nəzarət etməkdir. Yoxlama zamanı quyunun axmaması, qazmanı davam etdirmək üçün əsas olmamalıdır. Çünki, qaldırmanı davam etdirsək, lay fluidinin quyuya düşməsi davam edəcək və gec-tez onun təzahürünə gətirib çıxaracaqdır.",
      "Alətin qalan hissəsini nasosları işlətməklə qaldırmaq növbəti svabın qarşısını almaqda kömək edə bilər. Amma artıq quyuda olan paçkanı oradan çıxarmamaq yolverilməzdir.",
    ],
  },
  {
    question: "Aşağıdakılardan hansı təzahürün əlamətləridir? (Üç cavab)",
    options: [
      "Qazmanın mexaniki sürətinin aşağı düşməsi.",
      "Məhlulda qazın ümumi səviyyəsinin artması.",
      "Qazılmış suxurların formasının, ölçüsünün və miqdarının dəyişməsi.",
      "Quyudan qayıdan məhlulun təmizinin sıxlığının artması.",
      "Qazma alətinin hərəkətinə (fırlanma və ya qaldırma/endirmə zamanı) müqavimətin artması.",
    ],
    category: "Yerüstü quyular. Təzahürün əlamətləri",
    correctIndex: [1, 2, 4],
    optionExplanations: [
      "Quyuya nəzarət kursları daxilində qazmanın mexaniki sürətinin azalması yox, artması quyunun işləməsinin əlaməti olaraq qəbul edilmişdir. Burada iki aspekti nəzərə almaq lazımdır: Bunlardan birincisi yuxarıda düzgün cavablar izah olunarkən aydınlaşdırıldı: müsbət balans azaldıqca, və ya mənfi balans böyüdükcə qazmanın mexaniki sürəti ümumiyyətlə artır. Başqa sözlə desək qazmanın sürətinin azalması müsbət balansın azalmasına və ya mənfi balansın artmasına dəlalət etmir. İkinci aspekt isə lay suxurlarının özünün möhkəmliyi və sıxlığı ilə əlaqədardır. Belə ki, ümumən anomal lay təzyiqi mexaniki xassələrinə görə daha zəif və sıxlığı daha az olan suxurlarla əlaqələndirilir. Bunlar isə daha asan qazılır və ona görə də qazmanın mexaniki sürətinin artmasına səbəb olur.",
      "Məhlulda qazın miqdarının artması ümumiyyətlə mənfi təzyiqlər balansına gətirib çıxara bilər. Bəzi hallarda, məsələn, quyuya şamların alətə birləşdirilməsi zamanı düşən qaz artıq müəyyən mərhələlərdə quyuda mənfi balansın mövcudluğundan xəbər verir. Düzdür, şamı alətə bağladıqdan və nasosları işə salaraq qazmanı başladıqdan sonra həlqəvi fəzada hidrodinamik təzyiq itkiləri hesabına müsbət balans bərpa olunur və qazın quyuya düşməsi dayanır. Amma hər birləşmə zamanı nasoslar dayanarkən yeni bir qaz paçkası oraya düşür. Nəticədə bir neçə birləşmədən sonra artıq quyu işləyə bilər.",
      "Şlamın formasının və miqdarının dəyişməsi yuxarıdakı suallarda əhatə olunmuşdur. Onun ölçüsünün dəyişməsi isə onunla izah olunur ki, baltanın kəsdiyi şlam normal halda ölçülərinə görə az-çox eyni olur. Mənfi balans nəticəsində özü qopub düşmüş suxur parçaları isə ölçülərinə görə müxtəlif olmaqla, qazılmış şlamdan böyük və ya kiçik ola bilir.",
      "Vibroələklərə gələn məhlulun sıxlığının artması həlqəvi fəzanın hidrostatik və hidrodinamik təzyiqinin və nəticə olaraq quyudibi təzyiqin artması deməkdir. Bu da müsbət təzyiqlər balansının azalması yox, artmasıdır.",
      "Qazılan suxurlar elastikliyə malik olduqda mənfi balans yarandığı hallarda quyunun divarları içəriyə doğru şişərək AşQB və ya QB-nu qismən sıxa və bununla da alətin hər hansı hərəkətinə müqavimət yarada bilər: məsələn, fırladıcı momentin artmasına səbəb ola bilər.",
    ],
  },

  {
    question:
      "Aşağıdakılardan hansı təzahürün (quyunun axmasının) zaman etibarilə ilk göstəricisidir?",
    options: [
      "Nasosun təzyiqinin düşməsi.",
      "Fırladıcı momentin artması.",
      "Vibroələklərdə məhlulda qazın görünməsi.",
      "Quyudan gələn axının artması.",
    ],
    category: "Yerüstü quyular. Təzahürün göstəriciləri",
    correctIndex: 3,
    optionExplanations: [
      "Birincisi, təkcə nasosun təzyiqinin düşməsi təzahürün göstəricisi deyildir. İkincisi, nasosun təzyiqinin düşməsi ancaq onda özünü göstərəcək ki, quyuda lay fluidinin miqdarı çoxalaraq həlqəvi fəzanın hidrostatikasını hiss olunacaq dərəcədə azaldsın və bu azalma məhlul vasitəsilə impuls şəklində dikboruya çatsın (hər 1000 futa 1 saniyə!). Aydındır ki, bu zaman etibarilə bir qədər sonra baş verəcək.",
      "Fırladıcı momentin artması, ümumiyyətlə, təzahürün göstəricisi yox, onun əlamətidir. Belə ki, ümumiyyətlə, bu parametrin artması təzahürlə əlaqədar olmaya da bilər.",
      "Məhlulda qazın görünməsi ümumiyyətlə təzahürün göstəricisi yox, əlamətidir.",
      "Təbiidir ki, quyuya lay fluidi düşməyə başlayan kimi o, özünü zaman etibarilə ilk olaraq quyudan qayıdan axının artmasında büruzə verəcəkdir. Başqa göstəricilər, məsələn, aktiv çəndəki məhlulun səviyyəsinin artması zaman kəsiyində bundan sonra gəlir.",
    ],
  },
  {
    question:
      "Qazmanın sürətinin qəflətən əhəmiyyətli dərəcədə artması ('alətin uçması') zamanı qazmaçı nə etməlidir?",
    options: [
      "Qazmanı dayandırmaq və quyunun axmasını yoxlamaq.",
      "Qazmanı dayandırmaq və quyudibi paçkanı yuyub çıxarmaq.",
      "Quyunu təmizləmək məqsədilə nasosun sürətini artırmaq.",
      "Baltaya düşən yükü azaldaraq qazmanı davam etdirmək.",
    ],
    category: "Yerüstü quyular. Təzahürün göstəriciləri",
    correctIndex: 0,
    optionExplanations: [
      "Alətin 'uçması' qazmanın mexaniki sürətinin qəflətən əhəmiyyətli dərəcədə (30% - 50%) artmasıdır. Alətin 'uçması' təzahürün əlaməti hesab olunur və ona görə də bu halda qazmanı saxlayaraq quyunun axmasını yoxlamaq (flo çek) məsləhət görülür. Əgər bunu dərhal etmək lazımsız hesab olunarsa, quyunu yoxlamadan ən çoxu 5-10 fut qazmaq məsləhət görülür. Bundan sonra hökmən yoxlamanı yerinə yetirmək lazımdır.",
      "Sürətin dəyişməsi təkcə təzahürlə yox, başqa amillərlə də əlaqədar olduğundan deyilənə ehtiyac yoxdur. Qazma başlayarkən quyudibi paçka onsuz da kənarlaşdırılacaqdır.",
      "Nasosun sürətinin artırılması axının sürətini artırsa da, quyuya fluid axınını dayandırmayacaqdır.",
      "Baltaya düşən yükün azaldılması ancaq qazmanın mexaniki sürətini azalda bilər, amma əgər quyuya fluid axını vardırsa, o, dayanmayacaqdır.",
    ],
  },
  {
    question: "Aşağıdakılardan hansı təzahürün göstəriciləridir? (İki cavab)",
    options: [
      "Quyudan gələn axının artması.",
      "Aktiv çəndə səviyyənin düşməsi.",
      "Quyudan gələn axının azalması.",
      "Aktiv çəndə səviyyənin qalxması.",
    ],
    category: "Yerüstü quyular. Təzahürün göstəriciləri",
    correctIndex: [0, 3],
    optionExplanations: [
      "Təzahür zamanı quyuya əlavə fluid daxil olduğundan quyudan gələn axın artır.",
      "Aktiv çəndə səviyyənin düşməsi məhlul itkisinin göstəricisidir.",
      "Quyudan gələn axının azalması məhlul itkisinin göstəricisidir.",
      "Təzahür zamanı quyuya əlavə fluid daxil olduğundan aktiv çəndə səviyyə qalxır.",
    ],
  },
  {
    question:
      "Aşağıdakılardan hansı çəndə artımı müəyyənləşdirməyə çətinlik törədə bilər?",
    options: [
      "Çənin səviyyəsinin həyəcan siqnallarının limitinin +/- 5 barelə qurulması",
      "Vibroələklərin dövrandan çıxarılması.",
      "Məhlulun vibroələklərdən daşaraq tökülməsi.",
      "Qazma zamanı çənlərarası məhlul vurmalarının minimuma endirilməsi.",
    ],
    category: "Yerüstü quyular. Təzahürün göstəriciləri",
    correctIndex: 2,
    optionExplanations: [
      "Aktiv çənin səviyyəsinin həyəcan siqnallarının limitləri üçün +-5 barel standart qiymət hesab olunur. Buna görə də limitlərin bu cür qurulması səviyyənin müəyyən edilməsini asanlaşdırır.",
      "Vibroələklərin dövrandan çıxarılması zamanı yenə də məhlul aktiv çənə qayıtdığından səviyyəni müəyyənləşdirməyə mane olmayacaqdır. Əksinə, şlam məhlulun tərkibində qaldığı üçün az da olsa, səviyyənin qalxmasına kömək edəcəkdir.",
      "Daşaraq vibroələklərdən tökülən məhlul drenaj sisteminə gedərək dövrandan çıxdığına görə quyudan axının artması zamanı çənin səviyyəsi az-çox sabit qala bilər və buna görə də həmin artımın görünməsi çətinləşə bilər.",
      "Çənlərarası məhlul vurmalarının azaldılması da səviyyə dəyişmələrini görməyə kömək edər.",
    ],
  },
  {
    question: "Aşağıdakılardan hansı sərt bağlama metodunu təsvir edir?",
    options: [
      "Drossel/ştuser açıq olmaqla baltanı quyunun dibindən qaldırın, nasosları saxlayın, preventorun yan çıxış siyirtmələrini açın (əsas siyirtmələr), preventoru bağlayın, drosseli bağlayın, təzyiqləri qeydə alın.",
      "Drossel bağlı olmaqla baltanı quyunun dibindən qaldırın, nasosları saxlayın, preventoru bağlayın, preventorun yan çıxış siyirtmələrini açın (əsas siyirtmələr), təzyiqləri qeydə alın.",
    ],
    category: "Yerüstü quyular. Quyunun bağlama metodları",
    correctIndex: 1,
    optionExplanations: [
      "Bu, yumşaq bağlama metodunu təsvir edir.",
      "Sərt bağlama zamanı drossel bağlı olmaqla baltanı quyunun dibindən qaldırın, nasosları saxlayın, preventoru bağlayın, preventorun yan çıxış siyirtmələrini açın (əsas siyirtmələr), təzyiqləri qeydə alın.",
    ],
  },
  {
    question: "Aşağıdakılardan hansı yumşaq bağlama metodunu təsvir edir?",
    options: [
      "Drossel/ştuser açıq olmaqla baltanı quyunun dibindən qaldırın, nasosları saxlayın, preventorun yan çıxış siyirtmələrini açın (əsas siyirtmələr), preventoru bağlayın, drosseli bağlayın, təzyiqləri qeydə alın.",
      "Drossel bağlı olmaqla baltanı quyunun dibindən qaldırın, nasosları saxlayın, preventoru bağlayın, preventorun yan çıxış siyirtmələrini açın (əsas siyirtmələr), təzyiqləri qeydə alın.",
    ],
    category: "Yerüstü quyular. Quyunun bağlama metodları",
    correctIndex: 0,
    optionExplanations: [
      "Yumşaq bağlama zamanı drossel/ştuser açıq olmaqla baltanı quyunun dibindən qaldırın, nasosları saxlayın, preventorun yan çıxış siyirtmələrini açın (əsas siyirtmələr), preventoru bağlayın, drosseli bağlayın, təzyiqləri qeydə alın.",
      "Bu, sərt bağlama metodunu təsvir edir.",
    ],
  },

  {
    question:
      "Qazma zamanı yumşaq bağlama üçün ştuser manifoldu necə nizamlanmalıdır?",
    options: [
      "Preventorun hidravlik yan çıxış siyirtmələri (HCR) bağlıdır. Ştuser xətti hidravlik ştuserə qədər açıqdır. Hidravlik drossel bağlıdır.",
      "Preventorun hidravlik yan çıxış siyirtmələri (HCR) bağlıdır. Ştuser xətti manual (əllə açılıb-bağlanan) ştuserə qədər açıqdır. Hidravlik ştuser açıqdır.",
      "Preventorun hidravlik yan çıxış siyirtmələri (HCR) açıqdır. Ştuser xətti hidravlik ştuserə qədər açıqdır. Manual drossel bağlıdır.",
      "Preventorun hidravlik yan çıxış siyirtmələri (HCR) bağlıdır. Ştuser xətti hidravlik ştuserə qədər açıqdır. Hidravlik ştuser açıqdır.",
    ],
    category: "Yerüstü quyular. Quyunun bağlama metodları",
    correctIndex: 3,
    optionExplanations: [
      "Təsvirə görə drossel (ştuser) bağlıdır. Yumşaq bağlama üçün xəttlər nizamalanarkən drossel açıq olmalıdır.",
      "Təsvirə görə xəttlər manual ştuserə qədər açıqdır, amma bu ştuserin açıq və ya bağlı olması məlum deyil. Digər tərəfdən hidravlik drossel açıqdır, amma ona aparan ştuser xəttinin açıq və ya bağlı olması yenə də məlum deyil. Beləliklə bu variant dəqiq desək heç bir metodu təsvir etmir.",
      "Təsvirə görə preventorun yan çıxış siyirtmələri açıqdır, amma onlar heç bir bağlama metodunda açıq olmamalıdır. Bundan başqa ştuser xətti hidravlik ştuserə qədər açıqdır, amma ştuserin özünün açıq və ya bağlı olduğu məlum deyil.",
      "Yumşaq bağlama üçün nizamlama düzgün təsvir edilmişdir.",
    ],
  },
  {
    question:
      "Preventorsuz qazılan laylardan gələn qaz, dərin laylardan gələn qazdan daha təhlükəsizdir, çünki onun əlamətlərinə reaksiya vermək üçün daha çox vaxt vardır. Düzdür/Səhvdir",
    options: ["Düzdür", "Səhvdir"],
    category: "Yerüstü quyular. Quyunun bağlama metodları",
    correctIndex: 1,
    optionExplanations: [
      "Bu ifadə səhvdir.",
      "Məsələ burasındadır ki, quyunun yuxarı hissəsini preventorsuz qazarkən lay təzyiqinin qarşısını almaq üçün ancaq bir vasitə vardır ki, bu da qazma məhlulunun hidrostatikasıdır. Əgər mənfi balans yaranarsa və quyu işləyərsə, onu ancaq divertor vasitəsilə buruqdan kənarlaşdırmaq mümkün ola bilər. Qazın divertor vasitəsilə kənarlaşdırılması isə ümumiyyətlə təhlükəli və çətin bir işdir, xüsusən sualtı quyularda. Statistik məlumatlara görə sualtı quyularda qazın divertorla kənarlaşdırılması nadir hallarda müvəffəqiyyətlə başa çatır. Dərin laylar qazılan zaman isə preventor yerində olur və quyunu hər zaman bağlamaq, və beləliklə təzyiqlərə nəzarət etmək imkanı olur.",
    ],
  },
  {
    question:
      "Qazma zamanı sərt bağlama üçün drossel manifoldu necə nizamlanmalıdır?",
    options: [
      "Preventorun hidravlik yan çıxış siyirtmələri (HCR) bağlıdır. Ştuser xətti hidravlik ştuserə qədər açıqdır. Hidravlik drossel bağlıdır.",
      "Preventorun hidravlik yan çıxış siyirtmələri (HCR) bağlıdır. Ştuser xətti manual (əllə açılıb-bağlanan) ştuserə qədər açıqdır. Hidravlik ştuser açıqdır.",
      "Preventorun hidravlik yan çıxış siyirtmələri (HCR) açıqdır. Ştuser xətti hidravlik ştuserə qədər açıqdır. Manual ştuser bağlıdır.",
      "Preventorun hidravlik yan çıxış siyirtmələri (HCR) bağlıdır. Ştuser xətti hidravlik ştuserə qədər açıqdır. Hidravlik ştuser açıqdır.",
    ],
    category: "Yerüstü quyular. Quyunun bağlama metodları",
    correctIndex: 0,
    optionExplanations: [
      "Metod düzgün təsvir edilmişdir.",
      "Sərt bağlama üçün bu nizamlama düzgün deyil.",
      "Sərt bağlama üçün bu nizamlama düzgün deyil.",
      "Sərt bağlama üçün bu nizamlama düzgün deyil.",
    ],
  },
  {
    question:
      "Aşağıdakılardan hansı təzahür zamanı quyuya düşən lay fluidinin həcminin daha böyük olmasına səbəb ola bilər? (Üç cavab)",
    options: [
      "Qazma komandası ilə mütəmadi olaraq aid məşqlərin keçirilməsi.",
      "Qayıdan axının həyəcan siqnallarının söndürülməsi.",
      "Yuxarı işçisinin çənin səviyyəsinə nəzarət etməyin vacibliyi barədə müntəzəm olaraq məlumatlandırılması.",
      "'Alətin uçması' qeydə alınandan sonra 15 futdan artıq qazma aparılması.",
      "Quyunu bağlamazdan əvvəl baş ustanın çağrılması.",
      "Preventorların təzyiq sınaqları ilə eyni zamanda qazma alətinə bağlanılan birtərəfli və kürəli klapanların və daxili preventorların da təzyiqlə yoxlanması.",
    ],
    category: "Yerüstü quyular. Quyunun bağlama metodları",
    correctIndex: [1, 3, 4],
    optionExplanations: [
      "Bunlar personalın təlimi ilə əlaqədardır və onların yerinə yetirildiyi hallarda personal daha bacarıqlı və daha cəld hərəkət edərək quyunun tez bağlanmasına kömək edər.",
      "Qayıdan axının həyəcan siqnalları elə qurulur ki, onun qiyməti normaldan müəyyən qədər fərqlənən kimi onlar həm işıq, həm də səs siqnalları verərək qazmaçını xəbərdar edir. Təbii ki, bu siqnallar işləmədikdə qazmaçının diqqəti başqa işlərə yayına bilər və o, bu artımı vaxtında görməyə bilər.",
      "Bunlar personalın təlimi ilə əlaqədardır və onların yerinə yetirildiyi hallarda personal daha bacarıqlı və daha cəld hərəkət edərək quyunun tez bağlanmasına kömək edər.",
      "Yuxarıda qeyd olunmuşdu ki, alətin 'uçması' təzahürün əlaməti hesab olunur və bu vəziyyət müşahidə olunduqdan sonra quyunun axmasını yoxlamadan ən çoxu 5-10 fut qazmaq olar. Bundan artıq qazmaq risklidir: əgər quyuda artıq mənfi təzyiqlər balansı yaranmışsa, qazma getdikcə lay fluidinin oraya axını davam edəcək, və bağlanıncaya qədər onun içərisindəki fluidin həcmi daha böyük olacaqdır.",
      "Təzahür baş vermiş quyunun bağlanması qazmaçının vəzifəsidir. Bu, onun yerinə yetirəcəyi ən birinci iş olmalıdır. Quyunu bağladıqdan sonra o, müəyyən olunmuş parametrlərin qeydiyyatını aparmağa başlamalı və supervayzeri çağıraraq ona vəziyyət barədə məlumat verməlidir. Quyunun bağlanması nə qədər mümkündür tez yerinə yetirilməlidir. Quyunun tez bağlanması oraya düşən lay fluidinin həcmini minimuma endirir. Bu isə, quyudakı cari statik təzyiqləri, və həmçinin onun boğulması zamanı alınacaq dinamik təzyiqləri minimuma endirir. Əgər qazmaçı əvvəlcə supervayzerlə əlaqə yaratmağa çalışaraq quyunun bağlanmasını gecikdirərsə bu, daha yüksək təzyiqlərə gətirib çıxaracaqdır.",
      "Təzyiq sınağından keçirilmiş avadanlıq istifadə zamanı normal işləyəcək və bağlamanı müvəffəqiyyətlə yerinə yetirməyə kömək edəcəkdir.",
    ],
  },
  {
    question:
      "Qaldırma zamanı quyu işləməyə başlayır. Onu yumşaq metodla bağlamaq üçün aşağıdakılardan hansını etmək lazımdır?",
    options: [
      "Preventoru bağlamaq, Kürəli klapanı alətə birləşdirmək, Ştuseri açmaq, Kürəli klapanı bağlamaq.",
      "Kürəli klapanı alətə birləşdirmək, Əsas hidravlik siyirtməni (HCR) açmaq, Preventoru bağlamaq, Ştuseri bağlamaq.",
      "Əsas hidravlik siyirtməni (HCR) açmaq, Preventoru bağlamaq, Kürəli klapanı alətə birləşdirmək, Ştuseri bağlamaq, Kürəli klapanı bağlamaq.",
      "Kürəli klapanı alətə birləşdirmək, Kürəli klapanı bağlamaq, Əsas hidravlik siyirtməni (HCR) açmaq, Preventoru bağlamaq, Ştuseri bağlamaq.",
    ],
    category: "Yerüstü quyular. Quyunun bağlama metodları",
    correctIndex: 3,
    optionExplanations: [
      "Təsvir preventoru bağlamaqla başlayır. Bu, sərt metodla, həm də qazma zamanı (qaldırma/endirmə zamanı yox!) lazımi cavab ola bilər.",
      "Qaldırma zamanı quyunu bağlayarkən qaydalar tələb edir ki, kürəli klapan alətə birləşdirildikdən sonra onun özü də bağlansın. Təsvirdə isə bu edilmir, əvəzində yan siyirtmələr açılır.",
      "Təsvir əsas siyirtmələrin açılması ilə başlayır. Düzgün təsvir kürəli klapanın alətə bağlanması ilə başlamalıdır.",
      "Metod düzgün təsvir edilmişdir.",
    ],
  },
  {
    question:
      "Quyunun bağlanması zamanı aşağıdakılardan hansına layın keçiriciliyinin təsiri vardır? (Üç cavab)",
    options: [
      "Təzyiqlərin stabilləşməsinə qədər keçən vaxt.",
      "Quyudibi təzyiq.",
      "HFİT",
      "QBİT.",
      "Quyuya düşən fluidin həcmi.",
    ],
    category: "Yerüstü quyular. Quyunun bağlama metodları",
    correctIndex: [0, 3, 4],
    optionExplanations: [
      "Quyu bağlandıqdan sonra lay fluidinin axını quyudibi təzyiqlə lay təzyiqi bərabərləşənə qədər davam edir. Bu axının sürəti də layın keçiriciliyindən asılıdır: keçiricilik yüksəkdirsə axın daha tez, aşağıdırsa daha gec dayanacaqdır.",
      "Təzyiqlərin stabilləşməsi başa çatdıqda quyudibi təzyiq lay təzyiqinə bərabər olur. Buna keçiriciliyin təsiri yoxdur.",
      "Qazma borusundakı izafi təzyiq ancaq lay təzyiqi ilə onun içərisindəki məhlulun hidrostatikasından asılıdır. Keçiriciliyin ona təsiri yoxdur.",
      "Həlqəvi fəzada izafi təzyiq quyudakı lay fluidinin həcmindən asılıdır: həcm böyük olduqca təzyiq yüksək, kiçik olduqca isə aşağı olur. Keçiricilik yüksək olduqda quyunun faktiki bağlanmasına qədər keçən vaxt ərzində oraya düşən fluidin həcmi daha çox olacaqdır.",
      "Layın keçiriciliyi yüksək olduqda quyunun faktiki bağlanmasına qədər keçən vaxt ərzində oraya düşən fluidin həcmi daha çox, aşağı olduqda isə daha az olacaqdır.",
    ],
  },
  {
    question:
      "Yuxarı laylardan gələn qazı kənarlaşdırmağın (divertorun istifadəsinin) düzgün qaydası aşağıdakılardan hansıdır?",
    options: [
      "Nasosların sürətini azaldın, aləti preventorların bağlanmasına uyğun vəziyyətə qaldırın və sonra drosseldən istifadə edərək izafi təzyiq saxlamaqla quyu boğulana qədər quyudibi təzyiqi sabit saxlayın.",
      "Qazmanı saxlayın, nasosların sürətini aşağı salmadan divertoru işə salın.",
      "Aləti preventorların bağlanmasına uyğun vəziyyətə qaldırın. Nasosları saxlayın. Külək aşağı atqı xəttini açın, vibroələklərə gedən siyirtməni bağlayın, divertoru bağlayın.",
    ],
    category: "Yerüstü quyular. Quyunun bağlama metodları",
    correctIndex: 1,
    optionExplanations: [
      "Nasosların sürətinin aşağı salınması yolverilməzdir. Üstəlik aləti preventorlara uyğun vəziyyətə gətirməyə heç bir lüzum yoxdur (quyu ağzında preventor yoxdur!).",
      "Sənayedə qəbul edilmiş praktika tələb edir ki, nasosların sürətini aşağı salmadan və hətta onun sürətini icazə verilən ən yüksək həddə qədər qaldıraraq, divertor sistemi işə salınsın. Bu hərəkətdə məqsəd həlqəvi fəzada qazın miqdarının, məhlulun/suyun miqdarına nisbətən mümkün qədər az olmasını təmin etməkdir.",
      "Burada yenə də alətin preventorlara uyğun vəziyyətə gətirilməsinə lüzum yoxdur, çünki preventor yoxdur. Nasosların dayandırılması isə müəyyən vaxtdan sonra həlqəvi fəzanın tamamilə qazla dolmasına gətirib çıxara bilər.",
    ],
  },
  {
    question:
      "Niyə görə təzahür baş verdikdə quyunu mümkün qədər tez bağlamaq lazımdır?",
    options: [
      "Quyuya düşən fluidin həcmini mümkün qədər kiçik olmasını təmin etmək üçün.",
      "Qazın miqrasiyasının qarşısını almaq üçün.",
      "QBİT-in mümkün qədər az olması üçün.",
    ],
    category: "Yerüstü quyular. Quyunun bağlama metodları",
    correctIndex: 0,
    optionExplanations: [
      "Bu, ilk növbədə yuxarıda müzakirə edildiyi kimi, quyudakı təzyiqləri minimum həddə saxlamaq üçün lazımdır. Bundan başqa ümumiyyətlə, fluidin həcminin kiçikliyi hər halda onun böyüklüyündən daha yaxşıdır.",
      "Qazın miqrasiyası quyunun bağlanmasından və təzyiqlərin ilkin stabilləşməsindən sonra baş verir.",
      "Qazma borusundakı izafi təzyiq, yuxarıda izah olunduğu kimi, ancaq lay təzyiqindən və onun içərisindəki məhlulun hidrostatikasından asılıdır.",
    ],
  },
  {
    question: "Qaldırma zamanı quyu işləyərsə nə etmək lazımdır?",
    options: [
      "Alətə təhlükəsizlik klapanını birləşdirmək, onu bağlamaq və sonra quyunu bağlamaq.",
      "Aləti dərhal quyunun dibinə endirmək.",
      "Qaldırmanı davam etdirmək.",
      "Preventoru bağlamaq və sonra kvadratı və ya top drayvı alətə bağlamaq.",
    ],
    category: "Yerüstü quyular. Quyunun bağlama metodları",
    correctIndex: 0,
    optionExplanations: [
      "Metod düzgün təsvir edilmişdir.",
      "Hər iki halda quyu açıq qalır. Amma onu müəyyən qaydada (cavab a) bağlamaq lazımdır.",
      "Hər iki halda quyu açıq qalır. Amma onu müəyyən qaydada (cavab a) bağlamaq lazımdır.",
      "Preventorlar alətə təhlükəsizlik klapanı bağlanandan sonra bağlanmalıdır, əvvəl yox.",
    ],
  },

  {
    question:
      "Yarılma testini keçirməzdən əvvəl aşağıdakılardan hansını yerinə yetirmək lazımdır? (Üç cavab)",
    options: [
      "Quyunu yuyaraq onun hər yerində eyni sıxlıqlı məhlul almaq",
      "Nasosla boğma xətti ilə boğma sürətində yumaya başlamaq",
      "Layı zədələməmək məqsədilə baltanı başmağın içərisinə qaldırmaq",
      "Başmağı və sementi qazmaq",
      "Başmaqdan və sementdən aşağı yeni layın 10-15 futunu qazmaq",
    ],
    category: "Yerüstü quyular. Layın yarılması və MQİT",
    correctIndex: [0, 3, 4],
    optionExplanations: [
      "Düzgün qayda belədir ki, mühafizə kəməri buraxılmalı, sementlənməli və sement bərkiməlidir. Bundan sonra başmaq, sement və sementdən aşağı yeni lay 10-15 fut qazılmalı, quyudakı məhlul təmizlənməlidir. Daha sonra tutulmaması üçün alət başmağın içərisinə qaldırılmalıdır. Bundan sonra yarılma testi həyata keçirilməlidir.",
      "Boğma xəttindən yarılma testi zamanı quyuya məhlul vurmaq üçün istifadə oluna bilər. Amma bu zaman istifadə olunan nasosun məhsuldarlığı (vermə qabiliyyəti) kifayət qədər az olmalıdır. Bu səbəbdən hal-hazırda bu məqsədlə adətən qazma nasoslarından yox, sement nasoslarından istifadə olunur. Əgər qazma nasosları boğma sürətilə (20 - 50 gediş/dəq) işləsələr, vahid zaman ərzində quyuya gedən məhlulun miqdarı çox olduğundan təzyiqlərə, və ümumiyyətlə prosesə nəzarət etmək çətin olar.",
      "Prosedura başlamazdan əvvəl alət başmağa qaldırılmalıdır. Bu, düzdür. Amma səhv odur ki, bu, layı zədələməmək məqsədilə yox, alətin tutulmaması üçün edilir.",
      "Düzgün qayda belədir ki, mühafizə kəməri buraxılmalı, sementlənməli və sement bərkiməlidir. Bundan sonra başmaq, sement və sementdən aşağı yeni lay 10-15 fut qazılmalıdır.",
      "Düzgün qayda belədir ki, mühafizə kəməri buraxılmalı, sementlənməli və sement bərkiməlidir. Bundan sonra başmaq, sement və sementdən aşağı yeni lay 10-15 fut qazılmalıdır.",
    ],
  },
  {
    question:
      "Aşağıdakılardan hansı yarılma testinin nəticələrinə təsir edə bilər? (İki cavab)",
    options: [
      "Quyudakı məhlulun həcmi.",
      "Seçilmiş boğma sürəti (Yavaş Yuma Sürəti/YYS - SCR).",
      "Quyunun müxtəlif yerlərində məhlulun sıxlığının müxtəlifliyi.",
      "Nasosun dözə biləcəyi maksimal təzyiq.",
      "Həlqəvi fəzada məhlulun hidrostatikası.",
    ],
    category: "Yerüstü quyular. Layın yarılması və MQİT",
    correctIndex: [2, 4],
    optionExplanations: [
      "Quyudakı məhlulun həcmi başmağın eyni şaquli dərinliyi üçün onun en kəsiyinin sahəsindən asılıdır və yarılma təzyiqi üçün heç bir əhəmiyyət kəsb etmir. Bizə lazım olan şaquli dərinlikdir.",
      "Bu cavabın tərsi doğru ola bilər: yarılma/sızma testinin nəticəsi boğma sürətinin seçiminə təsir edə bilər.",
      "Yarılma/udma testi vasitəsilə layın möhkəmliyinin təyini zamanı minimum üç parametr dəqiq məlum olmalıdır: başmağın şaquli dərinliyi, həlqəvi fəzada məhlulun hidrostatikası və sızma (yarılma) momentində quyuağzı təzyiq. Həlqəvi fəzanın hidrostatikasını biz məhlulun xüsusi çəkisi əsasında hesablayırıq. Əgər test zamanı oradakı məhlul sıxlığı onun hər yerində eyni deyilsə, onda hesablanmış təzyiq əslində faktiki təzyiqdən fərqli olacaqdır.",
      "Qazma qurğularında istifadə olunan nasoslar yüksək təzyiqli nasoslardır və adətən onlar üçün yarılma testi zamanı yaranan təzyiqlər problem deyil.",
      "Yarılma/udma testi vasitəsilə layın möhkəmliyinin təyini zamanı minimum üç parametr dəqiq məlum olmalıdır: başmağın şaquli dərinliyi, həlqəvi fəzada məhlulun hidrostatikası və sızma (yarılma) momentində quyuağzı təzyiq. Həlqəvi fəzanın hidrostatikası ona görə bilinməlidir ki, başmağı yaran təzyiq dəqiq məlum olsun. Çünki: Başmağı yaran faktiki təzyiq = Sızma momentində quyuağzı təzyiq + Həlqəvi fəzanın hidrostatikası.",
    ],
  },
  {
    question: "Yarılma testi nə zaman keçirilməlidir?",
    options: [
      "Sementin bərkiməsini gözləyərkən.",
      "Başmağı, sementi və ondan aşağıdakı layın 10-15 futunu qazdıqdan sonra.",
      "Mühafizə kəmərini endirməzdən əvvəl.",
      "Başmağı qazmazdan əvvəl.",
    ],
    category: "Yerüstü quyular. Layın yarılması və MQİT",
    correctIndex: 1,
    optionExplanations: [
      "Sementin bərkiməsini gözləyərkən test keçirilmir.",
      "Düzgün qayda belədir ki, mühafizə kəməri buraxılmalı, sementlənməli və sement bərkiməlidir. Bundan sonra başmaq, sement və sementdən aşağı yeni lay 10-15 fut qazılmalıdır. Daha sonra yarılma testi həyata keçirilməlidir.",
      "Mühafizə kəmərini endirməzdən əvvəl test keçirilmir.",
      "Başmağı qazmazdan əvvəl test keçirilmir.",
    ],
  },
  {
    question:
      "Aşağıdakılardan hansı başmağın altındakı layın möhkəmliyi barədə dəqiq məlumat almağa imkan verir? (Üç cavab)",
    options: [
      "Avadanlığın təzyiqlə sınağı.",
      "Nasosun sürətini (SPM) göstərən cihazın saz olması.",
      "Düzgün kalibrlənmiş manometrlər.",
      "Quyudakı məhlulun təmiz olması.",
      "Başmağın alət üzrə dərinliyinin dəqiq məlum olması.",
      "Həlqəvi fəzanın həcminin dəqiq məlum olması.",
    ],
    category: "Yerüstü quyular. Layın yarılması və MQİT",
    correctIndex: [0, 2, 3],
    optionExplanations: [
      "Layın möhkəmliyi haqqında məlumat yarılma/sızma testi zamanı əldə edilir. Bu testin mahiyyəti ondan ibarətdir ki, bağlı quyuya müəyyən sıxlıqlı məhlul vurulur və quyuağzı təzyiq müşahidə edilir. Təzyiqin dəyişmə qrafikindən layın məhlul götürməyə başladığı moment və həmin moment quyuağzı təzyiq (maksimum yol verilə bilən təzyiq) müəyyən edilir. Layın dözə biləcəyi maksimal təzyiq həmin quyuağzı təzyiqlə məhlulun hidrostatikasının cəmi kimi müəyyən edilir. Əgər avadanlıq təzyiq sınağından keçməmişsə, orada sızmalar ola bilər və cihazların göstərdiyi ədədlər həqiqi qiymətlərdən fərqlənə bilər.",
      "Bu cür test zamanı nasosların sürəti yox, quyuya vurulan məhlulun həcmi əhəmiyyət kəsb edir: məhlul quyuya həcmi hər dəfə eyni olmaqla, mərhələlərlə vurulmalıdır.",
      "Layın möhkəmliyi haqqında məlumat yarılma/sızma testi zamanı əldə edilir. Əgər təzyiqlərin götürüldüyü manometrlər düzgün kalibrlənməmişdirsə, götürülən nəticələr səhv ola bilər.",
      "Layın möhkəmliyi haqqında məlumat yarılma/sızma testi zamanı əldə edilir. Məhlulun təmiz olmaması hidrostatikanın və başmağı yaran təzyiqin düzgün tapılmamasına gətirib çıxara bilər.",
      "Lazımi təzyiqi hesablamaq üçün başmağın alət üzrə yox, şaquli dərinliyini bilmək lazımdır.",
      "Layın möhkəmliyi haqqında məlumat yarılma/sızma testi zamanı əldə edilir. Həlqəvi fəzanın həcmi deyil, başmağın şaquli dərinliyi və həlqəvi fəzada məhlulun hidrostatikası əhəmiyyətlidir.",
    ],
  },
  {
    question:
      "Verilir: Quyunun dərinliyi 9020 ft TVD, 9 5/8 Başmaq 9000 ft TVD, İşçi məhlulun sıxlığı 10,3 ppg. Yarılma testi aparılmış və qrafik alınmışdır. Qrafikdən istifadə edərək yarılma təzyiqini tapın.\n[image3.png]",
    options: ["1200 psi", "1400 psi", "1600 psi", "1800 psi"],
    category: "Yerüstü quyular. Layın yarılması və MQİT",
    correctIndex: 1,
    optionExplanations: [
      "Qrafikdən səhv oxunmuş ədəddir.",
      "Qrafikdən yarılma təzyiqi 1400 psi olaraq oxunur.",
      "Qrafikdən səhv oxunmuş ədəddir.",
      "Qrafikdən səhv oxunmuş ədəddir.",
    ],
  },
  {
    question:
      "Verilir: Quyunun dərinliyi 9020 ft TVD, 9 5/8 Başmaq 9000 ft TVD, İşçi məhlulun sıxlığı 10,3 ppg. Yarılma testi aparılmış və qrafik alınmışdır. Qrafikdən istifadə edərək quyunun növbəti hissəsini qazarkən istifadə oluna bilən məhlulun maksimal sıxlığını tapın.\n[image3.png]",
    options: ["12,0 ppg", "12,6 ppg", "13,2 ppg", "13,8 ppg"],
    category: "Yerüstü quyular. Layın yarılması və MQİT",
    correctIndex: 2,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
      "Maksimal məhlul sıxlığı = 1400 / 9000 / 0.052 + 10.3 = 13.2 ppg.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Verilir: Quyunun dərinliyi 9020 ft TVD, 9 5/8 Başmaq 9000 ft TVD, İşçi məhlulun sıxlığı 10,3 ppg. Yarılma testi aparılmış və qrafik alınmışdır. Qrafikdən istifadə edərək başmağı yaran həqiqi təzyiqi tapın.\n[image3.png]",
    options: ["4820 psi", "5620 psi", "6220 psi", "6820 psi"],
    category: "Yerüstü quyular. Layın yarılması və MQİT",
    correctIndex: 2,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
      "Başmağı yaran həqiqi təzyiq = 1400 + 9000 x 10.3 x 0.052 = 6220 psi.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Başmaq və yeni layın 15 futu qazılmışdır. Yarılma testi aparılmalıdır, lakin məhlulun sıxlığı quyunun hər yerində eyni deyildir. Aşağıdakılardan hansı yerinə yetirilməlidir?",
    options: [
      "10 barel vurduqdan sonra nasosu saxlayın və QB-nun təzyiqini qeydə alın.",
      "Məhlulun sıxlığı bərabərləşənə kimi yuma aparın, sonra yarılma testini yerinə yetirin.",
      "Boğma sürətilə yarılma təzyiqi alınana kimi quyuya məhlul vurun.",
      "Boğma sürətilə QB-na məhlul vurmağa başlayın və nasosun təzyiqini qeydə alın.",
    ],
    category: "Yerüstü quyular. Layın yarılması və MQİT",
    correctIndex: 1,
    optionExplanations: [
      "Təsadüfi seçilmiş müddəadır.",
      "Yuxarıda yarılma testinin aparılma qaydalarından danışarkən quyunun hər yerində məhlulun sıxlığının eyni olması zəruri bir şərt kimi verilmiş və əsaslandırılmışdı.",
      "Təsadüfi seçilmiş müddəadır.",
      "Təsadüfi seçilmiş müddəadır.",
    ],
  },
  {
    question: "Aşağıdakılardan hansı MQİT-in düzgün təsviridir?",
    options: [
      "Drosselin konstruksiyasına görə saxlaya biləcəyi maksimal təzyiq.",
      "Məhlulun hidrostatikasından əlavə olaraq laya verilərsə, başmağın yarılmasına səbəb ola biləcək təzyiq.",
      "Başmağı yaran faktiki təzyiq.",
      "Quyunun boğulması zamanı yol verilə bilən maksimal quyudibi təzyiq.",
    ],
    category: "Yerüstü quyular. Layın yarılması və MQİT",
    correctIndex: 1,
    optionExplanations: [
      "Drossel/ştuser faktiki olaraq quyunun ağzındakı preventorun nominal (5000 psi, 10000 psi, və s) təzyiqinə dözməlidir. Bu isə qazılan laylara və istifadə edilən məhlullara uyğun MQİT-dən çox olmalıdır.",
      "Bu MQİT-in tərifidir. Yarılma testinə fikir versək bu bir daha aydın olar.",
      "Başmağı yaran faktiki təzyiq MQİT ilə quyudakı məhlulun hidrostatikasının cəmidir, təkcə MQİT yox.",
      "MQİT quyudibi təzyiqlə yox, ancaq başmaqdakı təzyiqlə əlaqədar hesablanır.",
    ],
  },
  {
    question: "Məhlulun sıxlığı artırılanda MQİT necə dəyişir?",
    options: ["Artır.", "Azalır.", "Dəyişmir."],
    category: "Yerüstü quyular. Layın yarılması və MQİT",
    correctIndex: 1,
    optionExplanations: [
      "Yuxarıdakı bərabərliyə görə məhlulun hidrostatikası artırsa, cəmin sabit qalması üçün MQİT azalmalıdır.",
      "Başmağı yaran faktiki təzyiq = MQİT + Başmağa qədər olan məhlulun hidrostatikası. Başmağın yeri dəyişmədiyindən, onu yaran təzyiq də dəyişmir. Buradan da yuxarıdakı bərabərliyə görə belə çıxır ki, məhlulun hidrostatikası artırsa, cəmin sabit qalması üçün MQİT azalmalıdır.",
      "Yuxarıdakı bərabərliyə görə məhlulun hidrostatikası artırsa, cəmin sabit qalması üçün MQİT azalmalıdır.",
    ],
  },
  {
    question:
      "Quyunun boğulması zamanı aşağıdakılardan hansı quyuağzı təzyiqin MQİT-i aşması ehtimalını çoxaldır? (Üç cavab)",
    options: [
      "Açıq lülənin qısa olması.",
      "Quyuya düşmüş lay fluidinin həcminin böyüklüyü.",
      "Quyuya düşmüş lay fluidinin həcminin kiçikliyi.",
      "Böyük müsbət təzyiqlər balansı.",
      "Kiçik müsbət təzyiqlər balansı.",
      "Açıq lülənin uzun olması.",
    ],
    category: "Yerüstü quyular. Layın yarılması və MQİT",
    correctIndex: [1, 3, 5],
    optionExplanations: [
      "Açıq lülənin qısa olması başmağa düşən təzyiqi azaldır, çünki qaz daha az genişlənir.",
      "Quyuda lay fluidinin həcmi çox olduqca, onun hər yerində, o cümlədən quyu ağzında da təzyiqlər daha yüksək olur ki, bu da MQİT-in aşma ehtimalını artırır. (Şəkil \n[image4a.png]\n və \n[image4b.png]\n-ə baxın)",
      "Quyuda lay fluidinin həcmi az olduqca təzyiqlər daha aşağı olur.",
      "Aşkardır: əgər bilərəkdən (məsələn, ehtiyat kimi) və ya bilməyərəkdən quyuda böyük müsbət balans saxlanılırsa, bu yol verilə bilən təzyiqin aşma ehtimalını artırır.",
      "Kiçik müsbət balans təzyiqləri aşağı saxlayır.",
      "Fluidin qaz olduğu hallarda, açıq lülənin daha uzun olması ümumiyyətlə başmağa düşən təzyiqin daha yüksək olmasına səbəb ola bilər. Quyunun boğulması zamanı qaz həlqəvi fəza ilə yuxarı hərəkət etdikcə genişlənir və genişləndikcə daha çox məhlulun yerini tutaraq hidrostatikanı azaldır. Bu səbəbdən də quyudakı təzyiqləri artırır. Şəkil A-da açıq lülə B-yə nisbətən qısa olduğundan başmağa çatınca o, daha az genişlənmişdir və buna görə də oraya daha az təzyiq verir.",
    ],
  },
  {
    question:
      "9 5/8 başmağın şaquli dərinliyi 8900 futdur. Başmaqda layın yarılma təzyiqi 6,350 psi, məhlulun sıxlığı isə 11 ppg - dir. MQİT -i hesablayın.",
    options: ["5091 psi.", "1259 psi.", "3832 psi.", "685 psi."],
    category: "Yerüstü quyular. Layın yarılması və MQİT",
    correctIndex: 1,
    optionExplanations: [
      "Bu, başmağa qədər olan məhlulun hidrostatikasıdır (8900 x 11 x 0.052 = 5091 psi).",
      "MQİT = 6350 - 8900 x 11 x 0.052 = 6350 - 5091 = 1259 psi.",
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question: "Nə zaman MQİT -i yenidən hesablamaq lazımdır?",
    options: [
      "Rezervuarın yuxarı hissəsində.",
      "Məhlulun sıxlığı dəyişəndə.",
      "Hər 12 saatdan bir.",
      "Hər başmağın altında.",
    ],
    category: "Yerüstü quyular. Layın yarılması və MQİT",
    correctIndex: 1,
    optionExplanations: [
      "Səhv cavabdır.",
      "Yuxarıda deyilənlərdən məlumdur ki, MQİT başmağın faktiki yarılma təzyiqi ilə quyu ağzından ona qədər olan məhlulun hidrostatikasının fərqidir. Əgər məhlul yarılma testi zamanı istifadə olunmuş məhluldursa, onda test zamanı əldə edilmiş yarılma təzyiqi həmin məhlul üçün MQİT-dir. Amma bir qədər qazma aparıldıqdan sonra məhlulun sıxlığı dəyişə bilər. Onda yenidən yarılma/sızma testi keçirmirlər, amma MQİT-i yeni məhlul üçün hesablayırlar.",
      "Səhv cavabdır.",
      "Səhv cavabdır.",
    ],
  },
  {
    question:
      "Aşağıdakılardan hansı boğma sürətinin (yavaş yuma sürətinin - YYS) seçilməsinə təsir edə bilər? (Üç cavab)",
    options: [
      "MB-nun partlama təzyiqi.",
      "Həlqəvi fəzada hidravlik müqavimət (təzyiq itkisi).",
      "Ağır məhlulun hazırlanmasının mümkünlüyü və bunun üçün tələb olunan vaxt.",
      "Trip tankın həcmi.",
      "Məhlul/qaz separatorunun buraxma qabiliyyəti.",
    ],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: [1, 2, 4],
    optionExplanations: [
      "Müasir qazma sənayesində qəbul olunmuş boğma sürətini nasosun məhsuldarlığına çevirdikdə 20-50 bbls/dəq olur. Bir nasosun bu sürətində isə həlqəvi fəzada yaranan təzyiq MB-nun partlama təzyiqi ilə müqayisə oluna bilən təzyiq yarada bilməz. Ona görə də bunun mühafizə borusunun partlaması ilə bu mənada əlaqəsi yoxdur.",
      "Həlqəvi fəzada hidrodinamik müqavimət quyudibi təzyiqi artırır. Həmin müqavimət nasosun sürətinin kvadratı ilə mütənasib olduğundan, sürət, məsələn 2 dəfə artanda, o, 4 dəfə artır. Bu isə layın cırılmasına səbəb ola bilər. Buna görə, lay zəif olduğu hallarda quyunun aşağı sürətlə boğulması zəruri ola bilər.",
      "Bəzi hallarda ağır məhlulun hazırlanması üçün tələb olunan vaxt boğma (yavaş yuma) sürətinə təsir edə bilər. Məsələn, tutaq ki, boğma üçün qazmaçı metodundan istifadə olunduğu halda ağır məhlulun hazırlanması üçün 2 saat vaxt, quyunu 20 gediş/dəq sürətilə boğmaq üçün 1,5 saat, 30 gediş/dəq üçün 2,5 saat vaxt sərf olunmalıdır. Bu halda, əgər lay zəifdirsə onda ona artıq təzyiq verməmək üçün boğmanı 20 gediş/dəq aparmaq sərfəli olar (Onsuz da 30 gediş/dəq sürətləysək də, hələ yarım saat ağır məhlulu gözləmək lazım gələcək!). Əgər layın yarılma təhlükəsi yoxdursa, onda onu 30 gediş/dəq sürətilə aparmaq olar.",
      "Trip tank normal boğma əməliyyatları zamanı ümumiyyətlə aktiv sistemə daxil olmur. Ondan ancaq bağlı preventorun buraxmamasını təyin etmək üçün istifadə oluna bilər.",
      "Aşkardır: boğma zamanı quyudan qayıdan məhlul-qaz qarışığı məhlul/qaz separatorundan keçməlidir. Əgər nasosun məhsuldarlığı (dəqiqədə vura biləcəyi məhlulun həcmi) separatorun buraxma qabiliyyətini aşarsa, onda qazın vibroələklərə və insanların ola biləcəyi başqa zonalara düşə bilər. Bu isə təhlükəlidir.",
    ],
  },
  {
    question:
      "Boğma sürətində nasosun təzyiqi (Yavaş Yuma Təzyiqi - YYT) haqqında aşağıdakı müddəalardan hansı doğrudur (Yerüstü quyu!)? (Üç cavab)",
    options: [
      "YYT götürülərkən xəttlər drossel (ştuser) manifolduna nizamlanmalıdır.",
      "YYT lay təzyiqini hesablamaq üçün lazımdır.",
      "YYT məhlulun xassələri dəyişildikdə yenidən götürülməlidir.",
      "YYT qazma alətinin distant drossel panelindəki manometrindən götürülməlidir.",
      "YYT baltanın quyunun dibinə yaxın vəziyyətində götürülməlidir.",
    ],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: [2, 3, 4],
    optionExplanations: [
      "Quru quyularında yavaş yuma təzyiqi ancaq məhlulun normal dövran yolu ilə götürülür: nasos - dikboru (alətin içərisi) - həlqəvi fəza - jolob (əks axın xətti).",
      "Lay təzyiqini hesablamaq üçün yavaş yuma təzyiqindən yox, bağlı quyuda qazma borusunun izafi təzyiqindən istifadə edilir (QBİT).",
      "Məlumdur ki, hər hansı mayenin axını zamanı əmələ gələn hidrodinamik təzyiq itkiləri həmin mayenin xassələrindən (sıxlığından, özlülüyündən, və s) asılıdır. Məsələn, dinamik təzyiq itkisi mayenin sıxlığı ilə düz mütənasibdir. Ona görə də, qazma məhlulunun xassələri dəyişən zaman yavaş yuma təzyiqlərini yenidən götürmək lazımdır.",
      "Nasosların yavaş yuma təzyiqlərini prinsipcə dikboru manifoldunun (qazma alətinin) təzyiqini göstərən hər hansı manometrdən götürmək olar. Bunu ən azı iki paneldən: qazmaçının panelindən və ştuser panelindən götürmək olar. Lakin boğma zamanı ştuser panelinin manometrindən istifadə olunduğu üçün bu təzyiqi də həmin paneldən götürmək məsləhətdir.",
      "Məlumdur ki, normal boğma əməliyyatları zamanı balta quyunun dibində olmalıdır. Buna görə də nasosların yavaş yuma sürətini götürərkən balta quyunun dibində olmalıdır. Əks halda alınmış təzyiqlər fərqli olacaq və bu da hesablamalara təsir edəcəkdir.",
    ],
  },
  {
    question:
      "Qazmaçı nə zaman boğma sürətində nasosun təzyiqini (YYT) götürməlidir? (İki cavab)",
    options: [
      "Hər növbənin əvvəlində.",
      "Quyu işləyərək bağlandıqdan sonra.",
      "Mühafizə kəmərini buraxmazdan əvvəl.",
      "Məhlulun xassələri dəyişdikdə.",
    ],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: [0, 3],
    optionExplanations: [
      "Qəbul olunmuş qaydadır ki, qazmaçı hər 12 saatdan bir bu təzyiqləri götürsün. Bu adətən növbə başlayan kimi edilir.",
      "Quyu işləyərək bağlandıqdan sonra bu əməliyyatı yerinə yetirmək mümkün deyil - preventor bağlıdır. Buna görə də YYT götürmək mümkün olmur.",
      "Kəmərin buraxılması zamanı qazma aparılmır. Ona görə də ondan əvvəl götürülmüş təzyiq bu əməliyyat üçün yararlıdır. Yenidən proseduru təkrarlamağa ehtiyac yoxdur.",
      "Məlumdur ki, hər hansı mayenin axını zamanı əmələ gələn hidrodinamik təzyiq itkiləri həmin mayenin xassələrindən (sıxlığından, özlülüyündən, və s) asılıdır. Məsələn, dinamik təzyiq itkisi mayenin sıxlığı ilə düz mütənasibdir. Ona görə də, qazma məhlulunun xassələri dəyişən zaman yavaş yuma təzyiqlərini yenidən götürmək lazımdır.",
    ],
  },
  {
    question: "Quyunun boğulması nəyə görə aşağı sürətlə aparılır?",
    options: [
      "Qaz paçkası həlqəvi fəza ilə yuxarı qaldırılarkən onun miqrasiyasının qarşısının alınması məqsədilə.",
      "Həlqəvi fəzada hidrodinamik müqavimətin köməyilə böyük müsbət balansın yaradılması məqsədilə.",
      "Boğma prosesində laya düşən təzyiqin minimuma endirilməsi məqsədilə.",
    ],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: 2,
    optionExplanations: [
      "Qazın məxsusi miqrasiya sürəti verilmiş məhlul üçün dəyişmir. Bu mənada nasosun sürətinin dəyişməsi miqrasiyanın qarşısını ala bilməz. Amma: qazın quyudan yuyularaq çıxarılması zamanı paçkanın hərəkət sürəti iki komponentin cəmindən ibarətdir: 1) məhlulun həlqəvi fəzada hərəkətinin sürəti - bu komponent nasosun sürətindən asılıdır və 2) qazın özünün məxsusi miqrasiya sürəti. Bu zaman nasosun sürəti azaldıqca, məxsusi miqrasiya sürətinin payı hərəkətdə daha çox olur. Beləliklə nasosun aşağı sürətində miqrasiyanın təsiri çox olur, nəinki onun yuxarı sürətində.",
      "Boğmanın aşağı sürətlə aparılması quyudakı təzyiqləri artırmır, əksinə azaldır. Həlqəvi fəzada hidrodinamik müqavimət nasosun sürətinin kvadratı ilə mütənasib olduğundan, sürət aşağı olduqda müqavimət də aşağı olur.",
      "Boğma prosesində əsas məqsəd quyudibi təzyiqi sabit saxlamaq və laya əlavə təzyiq verməməkdir. Aşağı sürətlə boğma zamanı həlqəvi fəzada hidrodinamik təzyiq itkiləri minimal olur və bu da layın yarılma ehtimalını azaldır.",
    ],
  },
  {
    question: "Hansı 5 şəraitdə YYT götürülməlidir?",
    options: [
      "Hər növbə.",
      "Yarılma testindən əvvəl və sonra.",
      "Məhlulun xassələri dəyişdikdə.",
      "Məhlulun sıxlığı dəyişdikdə.",
      "Top drayvla qazarkən hər birləşmədən sonra.",
      "Nasosun təzyiqinin kompensatorunu yenidən doldurduqdan sonra.",
      "Qısa bir zamanda uzun məsafə qazıldıqda.",
      "Təzahürdən sonra qazmaya qayıtdıqda.",
    ],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: [0, 2, 3, 6, 7],
    optionExplanations: [
      "Qəbul olunmuş qaydadır ki, qazmaçı hər 12 saatdan bir, yəni hər növbənin əvvəlində YYT götürməlidir. Bu, quyunun cari vəziyyətini bilmək üçün vacibdir.",
      "Yarılma testindən əvvəl və sonra YYT götürmək bir tələb deyildir. Yarılma testi ayrıca bir prosedurdur və onun YYT ilə birbaşa əlaqəsi yoxdur.",
      "Məlumdur ki, hər hansı mayenin axını zamanı əmələ gələn hidrodinamik təzyiq itkiləri həmin mayenin xassələrindən (sıxlığından, özlülüyündən, və s) asılıdır. Ona görə də, qazma məhlulunun xassələri dəyişən zaman yavaş yuma təzyiqlərini yenidən götürmək lazımdır.",
      "Məhlulun sıxlığı dəyişdikdə hidrodinamik təzyiq itkiləri də dəyişir. Çünki dinamik təzyiq itkisi mayenin sıxlığı ilə düz mütənasibdir. Ona görə də YYT yenidən götürülməlidir.",
      "Bu o deməkdir ki, hər 90 futdan bir (hər birləşmədən sonra) YYT-ni götürmək lazımdır. Bu, praktiki baxımdan mümkün deyil və mənasızdır. Çünki bu qədər qısa fasilələrlə YYT dəyişməyəcək.",
      "Qazma nasosları porşenli nasoslardır və ona görə də onların atqı xətlərində təzyiq tamamilə sabit yox, dalğavari (ziqzaqvari) olur. Kompensatorun vəzifəsi bu təzyiq dəyişmələrini mümkün qədər düzləndirməkdir. Onun YYT-nə faktiki olaraq təsiri yoxdur. Buna görə də kompensatoru yenidən doldurduqdan sonra YYT götürməyə ehtiyac yoxdur.",
      "Yuxarıda deyilmişdi ki, hər növbənin əvvəlində YYT götürülməlidir. Qısa bir zaman ərzində (bir növbə daxilində) uzun məsafə qazıldıqda (adətən 500-1000 fut götürülür) məhlulun keçdiyi yol çox artır (1000-2000 futa qədər). Hidravlik təzyiq itkiləri məsafə ilə mütənasib olduğuna görə, cari YYT növbənin əvvəlində götürüləndən əhəmiyyətli dərəcədə fərqlənəcək və buna görə də hesablanmış təzyiqlər həqiqi təzyiqlərdən fərqlənəcəkdir. Ona görə də bu halda YYT yenidən götürülməlidir.",
      "Aydındır. Təzahürdən sonra qazmaya qayıdarkən quyu şərtləri dəyişmiş ola bilər. Ona görə də yenidən qazmaya başlayarkən quyunun təzahürünə hazır olmaq üçün YYT-ni götürmək zəruridir.",
    ],
  },
  {
    question:
      "Quyuya düşmüş lay fluidi oradan aşağı sürətlə yuyulub çıxarılmalıdır. Buna səbəb nədir? (Dörd cavab)",
    options: [
      "Drosselin operatoruna onu açıb-bağlamağa kifayət qədər vaxt vermək üçün.",
      "Nasosun zədələnməsinin qarşısını almaq üçün.",
      "Quyudakı təzyiqləri azaltmaq üçün.",
      "Fluid drosseldən çıxdıqdan sonra onun lazımi avadanlığa yönəldilməsinə kifayət qədər vaxt verilməsi üçün.",
      "Qazın miqrasiyasını azaltmaq üçün.",
      "Məhlul/Qaz separatorunun artıq yüklənməsinin qarşısını almaq üçün.",
    ],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: [0, 2, 3, 5],
    optionExplanations: [
      "Boğma zamanı quyudakı təzyiqləri artırmaq və ya azaltmaq üçün ştuserdən/drosseldən istifadə olunur: təzyiqlər yüksək olduqda ştuser bir qədər açılır, aşağı olduqda isə o, bağlanır. Ştuserin açılıb-bağlanmasına bütün manometrlərin reaksiyası dərhal olmur: həlqəvi fəzanın manometri buna dərhal reaksiya verə bilir, çünki, o ştuserin yaxınlığındadır. Qazma borusunun manometrinin reaksiya verməsi üçün bir qədər (məhlulun keçdiyi hər 100 futa 1 saniyə) vaxt tələb oluna bilər. Nasosun sürəti yüksək olduqda təzyiqlər də sürətlə dəyişdiyindən onlara nəzarət çətinləşir. Nasosların sürəti nisbətən aşağı olduqda bu prosesə daha asan nəzarət olunur.",
      "Nasoslar qat-qat böyük sürətlə və təzyiqlə işləyə bilir. Onların konstruksiyası yüksək təzyiqlərə davamlıdır. Buna görə də nasosun zədələnməsi narahatlığı əsas səbəb deyil.",
      "Nasosların sürəti yüksək olduqda həm qazma borusunun təzyiqi, həm də həlqəvi fəzada hidrodinamik itkilər hesabına quyudibi təzyiq qalxır. Aşağı sürətlə boğma zamanı bu təzyiqlər minimal olur və layın yarılma ehtimalı azalır.",
      "Məhlul/fluid qarışığı ştuserdən keçdikdən sonra situasiyadan asılı olaraq müəyyən yerə istiqamətləndirilməlidir. Məsələn, qaz təzahürləri zamanı ştuserdən keçən kütlə məhlul/qaz separatoruna, maye təzahürləri zamanı isə başqa istiqamətlərdə göndərilməlidir. Hər bir halda bu kütlənin həcmi az olduqda onların öhdəsindən gəlmək daha asan olur və operatora lazımi avadanlığı hazırlamaq üçün vaxt qalır.",
      "Qazın miqrasiyası məhlulun dövranı zamanı təzyiqlərə elə bir təsir göstərə bilmir. Qazın məxsusi miqrasiya sürəti verilmiş məhlul üçün sabitdir və nasosun sürətindən asılı deyil. Buna görə də qazın miqrasiyasını azaltmaq üçün aşağı sürət seçilmir.",
      "Aydındır: əgər nasosun sürəti yüksək olarsa, quyudan qayıdan məhlul/qaz qarışığının miqdarı da çox olar. Bu, məhlul/qaz separatorunun buraxma qabiliyyətini aşa bilər və qazın vibroələklərə və ya digər zonalara düşməsinə səbəb ola bilər. Aşağı sürət bu riski minimuma endirir.",
    ],
  },
  {
    question:
      "Nasosun eyni sürətində onun təzyiqi aşağıdakı vəziyyətlərin hansında daha yüksək olar? (İki cavab)",
    options: [
      "Daha böyük balta gözlərindən istifadə edilməsi zamanı.",
      "Daha dərin quyunun qazılması zamanı.",
      "Məhlulun sıxlığının azaldılması zamanı.",
      "Alətdə AşQB-nun uzunluğunun artırılması zamanı.",
    ],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: [1, 3],
    optionExplanations: [
      "Baltanın gözünün iri olması əksinə, müqaviməti azaldacaqdır. Çünki böyük göz mayenin keçdiyi sahəni artırır və bu da hidrodinamik müqaviməti azaldır. Buna görə də nasosun təzyiqi aşağı olar.",
      "Yuxarıda izah olunduğu kimi nasosların təzyiqinin bir komponenti olan hidrodinamik itkilər/müqavimət məhlulun keçdiyi yolun uzunluğu artdıqca, çoxalır. Quyunun dərinliyi artdıqca bu yol çoxaldığından, maye daha uzun məsafə qət edir və daha çox müqavimətlə qarşılaşır. Nəticədə nasosun təzyiqi də yuxarı olar.",
      "Məhlulun sıxlığı azaldıqca, hidrodinamik müqavimət də azalır. Çünki dinamik təzyiq itkisi mayenin sıxlığı ilə düz mütənasibdir. Sıxlıq azaldıqca təzyiq itkiləri də azalır və nasosun təzyiqi aşağı düşər.",
      "Maye boru və ya həlqəvi fəzada hərəkət edərkən hidrodinamik təzyiq itkiləri onların en kəsiyinin sahəsindən də asılıdır: en kəsiyin sahəsi azaldıqca, hidrodinamik müqavimət artır. AşQB-nun daxilinin və onun ətrafında həlqəvi fəzanın en kəsiyinin sahəsi QB-na nisbətən daha kiçikdir. Ona görə də AşQB-nun uzunluğu artdıqca maye daha çox bu dar hissələrdən keçməli olur və müqavimət də əhəmiyyətli dərəcədə çoxalır. Bu da nasosun təzyiqinin artmasına səbəb olur.",
    ],
  },
  {
    question:
      "Məhlulun sıxlığı 12 ppg, Nasosun təzyiqi 750 psi, Nasosun sürəti 60 gediş/dəqiqə. Məhlulun sıxlığı 13 ppg - ə qaldırılarsa nasosun təzyiqi nə qədər olar?",
    options: ["650 psi", "692 psi", "750 psi", "812 psi"],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: 3,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir. Bu, 750 × 12/13 = 692 psi olardı, amma sıxlıq artdığı üçün təzyiq də artmalıdır.",
      "Bu, əvvəlki təzyiqdir, dəyişməyib.",
      "Yeni məhlulla nasosun təzyiqi = Əvvəlki təzyiq × (Məhlulun yeni sıxlığı / Məhlulun əvvəlki sıxlığı) = 750 × (13/12) = 750 × 1,083 = 812 psi.",
    ],
  },
  {
    question:
      "Məhlulun sıxlığı 12 ppg, Nasosun təzyiqi 750 psi, Nasosun sürəti 60 gediş/dəqiqə. Məhlulun sıxlığı 11 ppg-ə qədər azaldılarsa nasosun təzyiqi nə qədər olar?",
    options: ["682 psi", "750 psi", "818 psi", "825 psi"],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: 2,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "Bu, əvvəlki təzyiqdir, dəyişməyib.",
      "Yeni məhlulla nasosun təzyiqi = Əvvəlki təzyiq × (Məhlulun yeni sıxlığı / Məhlulun əvvəlki sıxlığı) = 750 × (12/11) = 750 × 1,091 = 818 psi.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },

  {
    question: "Aşağıdakılardan hansı ikisi QBİT-i təyin edir (SIDPP)?",
    options: [
      "Lay fluidinin sıxlığı.",
      "Quyuya düşmüş lay fluidinin həcmi.",
      "QB-dakı məhlulun sıxlığı.",
      "Lay təzyiqi.",
      "Həlqəvi fəzada şlamın miqdarı.",
    ],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: [2, 3],
    optionExplanations: [
      "Lay fluidinin sıxlığı QBİT-ə yox, HFİT-ə təsir edir.",
      "Quyuya düşmüş lay fluidinin həcmi də QBİT-ə yox, HFİT-ə təsir edir.",
      "QBİT lay təzyiqi ilə qazma borusundakı məhlulun hidrostatikasının fərqidir. Bununla hər şey izah olunur.",
      "QBİT lay təzyiqi ilə qazma borusundakı məhlulun hidrostatikasının fərqidir. Bununla hər şey izah olunur.",
      "Bu da HFİT-ə təsir edir.",
    ],
  },
  {
    question:
      "Lay təzyiqini hesablamaq üçün hansı manometrin göstəricisindən istifadə etmək olar? (İki cavab)",
    options: [
      "Akkumulyatorun manometrindən.",
      "Həlqəvi fəzanın drossel/ştuser panelindəki manometrindən.",
      "QB-nun qazmaçının panelindəki manometrindən.",
      "QB-nun ştuser panelindəki manometrindən.",
    ],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: [2, 3],
    optionExplanations: [
      "Akkumulyatorun manometri balonlardakı təzyiqi göstərir və lay təzyiqi ilə heç bir əlaqəsi yoxdur.",
      "Bizə həlqəvi fəzanın yox, qazma borusunun təzyiqi lazımdır.",
      "Alətin içərisindəki hidrostatikanı bildiyimizə görə, lay təzyiqini hesablamaq üçün bizə QBİT-i götürmək lazımdır. Bunu faktiki olaraq iki yerdən: ya qazmaçının panelindən, ya da ştuser panelindən götürmək olar.",
      "Alətin içərisindəki hidrostatikanı bildiyimizə görə, lay təzyiqini hesablamaq üçün bizə QBİT-i götürmək lazımdır. Bunu faktiki olaraq iki yerdən: ya qazmaçının panelindən, ya da ştuser panelindən götürmək olar.",
    ],
  },
  {
    question:
      "Əgər quyu bağlanan zaman alətdə birtərəfli klapan varsa, onda aşağıdakılardan hansı yerinə yetirilməlidir?",
    options: [
      "Ağır məhlulun sıxlığını həlqəvi fəzanın təzyiqindən istifadə etməklə hesablamaq.",
      "Quyu boğulana qədər məhlulun sıxlığını hər dəfə 0,5 ppg olmaqla qaldırmaq.",
      "Bağlı quyunun içərisinə mümkün qədər aşağı sürətlə məhlul vurmağa başlamaq. Həlqəvi fəzanın təzyiqinin artmağa başladığı anda QB-nun təzyiqi QBİT-dir.",
      "Top drayvı və ya kvadratı açaraq birtərəfli klapanı açmaq üçün olan aləti qazma borusuna birləşdirmək.",
    ],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: 2,
    optionExplanations: [
      "Məsələ burasındadır ki, əgər quyu işləyərək bağlanmışsa, onda QBİT və HFİT ümumiyyətlə desək, müxtəlifdir. Buna görə də, QBİT əvəzinə HFİT-ni götürmək olmaz.",
      "Məhlulun sıxlığını kor-koranə artırmaq yolverilməzdir.",
      "Sənayedə qəbul olunmuş qaydadır.",
      "Mənasız variantdır.",
    ],
  },
  {
    question: "Nəyə görə HFİT adətən QBİT-dən yuxarı olur?",
    options: [
      "Ştuser xəttinin diametri boğma xəttinin diametrindən böyükdür.",
      "Adətən lay fluidi quyudakı məhluldan yüngüldür və o, HF-ya düşür.",
      "Ştuser xətti boğma xəttindən uzundur.",
      "Həlqəvi fəzadakı şlam hidrostatik təzyiqi azaldır.",
    ],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: 1,
    optionExplanations: [
      "Boğma və ya ştuser xəttlərinin diametrlərinin statik vəziyyətdə hidrostatik təzyiqə heç bir təsiri yoxdur.",
      "Quyu normal qazma əməliyyatları zamanı işləyərsə, lay fluidi alətin içərisinə düşə bilmir. O, ancaq həlqəvi fəzaya düşərək orada məhlulu sıxışdırıb çıxardığına görə hidrostatikanı azaldır. Bu da öz növbəsində HFİT-nin QBİT-yə nisbətən böyük olmasına səbəb olur. Bu zaman qəbul edirik ki, həmişə lay fluidinin sıxlığı məhlulun sıxlığından kiçikdir.",
      "Uzunluqlarından asılı olmayaraq hər iki xətt həlqəvi fəzanın preventor səviyyəsindəki hissəsindən başlayır və təxminən qazma meydançası səviyyəsində qurtarır. Yəni onların faktiki uzunluqları fərqli olsa da, şaquli hündürlükləri eynidir. Ona görə də, hər hansı konfiqurasiyada, boğma və ştuser xəttləri üzərindəki manometrlərə baxılarsa (hər iki xəttin əsas siyirtmələr açılmış olduğu halda) onların hər ikisi eyni təzyiqi göstərməlidir. Bu təzyiq isə HFİT olacaqdır. Mülahizədən aydındır ki, bu xəttlərin uzunluqlarının QBİT-yə heç bir təsiri olmamalıdır.",
      "Şlam həlqəvi fəzada hidrostatikanı artırır, azaltmır.",
    ],
  },
  {
    question:
      "Quyu bağlanan zaman həlqəvi fəzadakı şlam HFİT-nə necə təsir edir?",
    options: [
      "Bu, HFİT-ni təmiz quyuya nisbətən artırır.",
      "Bu, HFİT-ni təmiz quyuya nisbətən aşağı salır.",
      "Bunun HFİT-nə heç bir təsiri olmur.",
    ],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: 1,
    optionExplanations: [
      "Yuxarıda deyilmişdi ki, həlqəvi fəzadakı şlam oradakı hidrostatikanı artırır. Bu səbəbdən də, HFİT-ni təmiz quyuya nisbətən aşağı salır.",
      "Yuxarıda deyilmişdi ki, həlqəvi fəzadakı şlam oradakı hidrostatikanı artırır. Bu səbəbdən də, HFİT-ni təmiz quyuya nisbətən aşağı salır.",
      "B-dən aydındır.",
    ],
  },
  {
    question:
      "Quyu bağlanan zaman təzyiqlərin stabilləşməsi müəyyən qədər vaxt götürür. Aşağıdakılardan hansının bu vaxta təsiri vardır?",
    options: [
      "Dövran sistemindəki hidrodinamik müqavimətin",
      "Qazın miqrasiyasının",
      "Layın məsaməliliyinin",
      "Layın keçiriciliyinin",
    ],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: 3,
    optionExplanations: [
      "Lay fluidinin quyuya axınının məhlulun dövran sisteminə aidiyyəti yoxdur.",
      "Miqrasiyanın bu situasiyaya aidiyyatı yoxdur. Miqrasiyanın təsiri təzyiqlərin ilkin stabilləşməsindən sonra özünü büruzə verir.",
      "Layın məsaməliliyi fluid axınında həlledici rol oynamır. Əsas rol keçiriciliyə məxsusdur. Aydındır ki, əgər suxur keçiriciliyə malikdirsə, onda o, həm də məsaməlidir. Amma, heç də məsaməli suxurlardan ibarət olan hər bir lay keçiriciliyə malik olmur. Ən yaxşı nümunə olaraq köpük materialını göstərmək olar. Köpük materialının böyük bir hissəsinin məsamələrdən ibarət olmasına baxmayaraq ondan, məişətdə və ya yanğınsöndürmədə məhz izolyasiya materialı kimi istifadə edilir.",
      "Layın keçiriciliyi yüksək olduqca, lay fluidi quyuya daha tez keçə bilir. Quyuya fluid axını dayanan kimi ilkin stabilləşmə baş verir. Ona görə də təzyiqlər tez stabilləşir.",
    ],
  },
  {
    question:
      "Nəyə görə nasosun təzyiqinin qazma meydançasındakı manometri (dikboru manometri) onun öz üstündəki manometrdən az təzyiq göstərir?",
    options: [
      "Nasosdan qazma meydançasına qədər olan itkilərə görə.",
      "Qazma meydançasındakı manometr nasosun üstündəkindən aşağıda yerləşir.",
      "Nasosun yanında məhlul daha yüngüldür.",
    ],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: 0,
    optionExplanations: [
      "Verilmiş sistemdə nasosun təzyiqi, əgər ona birləşmiş qablaq effekti kimi təsir yoxdursa, xəttlər boyu əmələ gələn hidrodinamik müqavimətlərin cəmindən ibarətdir. Bu müqavimət bir neçə parametrdən, o cümlədən məsafədən asılıdır. Nasosdan quyunun ağzına (joloba) kimi olan məsafə rotordan oraya qədər olan məsafədən çox olduğundan, həmin manometrin göstəricisi də qazma meydançasındakı manometrin göstəricisindən böyükdür.",
      "Bunun heç bir əhəmiyyəti yoxdur, olsa da qazma meydançasındakı manometr nasosun yanındakından hündürdə yerləşər, aşağıda yox.",
      "Təsadüfi götürülmüş ifadədir.",
    ],
  },
  {
    question:
      "Həm QBİT, həm də HFİT ilkin stabilləşmədən sonra hər ikisi eyni miqdarda artmağa başlayır. Bunun ən ehtimallı səbəbi nədir?",
    options: [
      "Distansion/hidravlik drossel buraxır.",
      "Quyuya düşmüş fluid qazdır və o, miqrasiya edir.",
      "Nasoslar boğma sürətində işləyir.",
      "Quyuya ikinci dəfə lay fluidi düşmüşdür.",
    ],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: 1,
    optionExplanations: [
      "Distansion ştuser buraxsaydı, təzyiqlər başqa cür dəyişərdi.",
      "Bu quyuda qaz miqrasiyasının əlamətidir. Amma HƏR İKİ TƏZYİQ EYNİ ZAMAN ƏRZİNDƏ EYNİ MİQDARDA ARTMALIDIR!",
      "Bağlı quyuda nasoslar işləsəydi, təzyiqlər qalxardı. Amma qısa müddətdən sonra lay yarılardı və təzyiqlərin artması dayanardı.",
      "Əgər quyu işləyərək bağlanmış və bir daha açılmamışsa, ikinci fluid paçkası düşə bilməz.",
    ],
  },
  {
    question: "HFİT-dən hansı məqsədlə istifadə olunur?",
    options: [
      "Nasosun işə salınması zamanı Yumanın İlkin Təzyiqinin (YİT) həqiqi qiymətini müəyyən etmək üçün.",
      "Ağır məhlulun sıxlığının hesablanmasında.",
      "Yumanın İlkin Təzyiqinin (YİT) hesablanmasında.",
    ],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: 0,
    optionExplanations: [
      "Boğma vərəqi üçün lazım olan bütün məlumatlar məlum olduqda YİT aşağıdakı kimi hesablanır: YİT = QBİT + YYT. Lakin bir çox hallarda təzahürlər zamanı YİT-in həqiqi faktiki qiyməti bu hesablanmış qiymətdən əhəmiyyətli dərəcədə fərqlənə bilər. Məsələn, əgər YİT növbənin əvvəlində götürülmüş, amma təzahür 10 saat qazma aparıldıqdan sonra baş vermişsə. Bu cür hallarda boğma zamanı boğmanın ilkin mərhələsində (nasosların işə salınması zamanı) faktiki təzyiqi müəyyən etmək lazım olur. Qayda belədir ki, nasoslar boğma sürətini alıncaya qədər HFİT, ştuser vasitəsilə onun ilkin qiymətinə bərabər olmaqla sabit saxlanılır. Bu zaman alətin təzyiqi artaraq müəyyən qiymətdə stabilləşir. Alətin (QB-nun) həmin bu stabilləşmiş qiyməti faktiki YİT – dir.",
      "Ağır məhlulun sıxlığının hesablanmasında QBİT-dən istifadə olunur.",
      "YİT hesablanmasında HFİT-dən istifadə olunmur (bax cavab a).",
    ],
  },
  {
    question:
      "Bağlı quyuda: QBİT = 400 psi, HFİT = 600 psi. Hər iki təzyiq miqrasiya nəticəsində qalxmağa başlayır. Aşağıdakılardan hansının yerinə yetirilməsi daha yaxşıdır?",
    options: [
      "QBİT-nin 200 psi qədər qalxmasını gözləmək. Sonra drossel vasitəsilə HFİT-dən 200 psi buraxmaq. Prosesi təkrar etmək.",
      "QBİT-nin 200 psi qədər qalxmasını gözləmək. Sonra drossel vasitəsilə QBİT-dən 100 psi buraxmaq. QBİT-nin 100 psi qalxmasını gözləmək və sonra drosseldən 100 psi buraxmaq. Qaz preventora çatana qədər son cümlədəki proseduru təkrar etmək.",
      "QBİT-ni stoyakdan hər dəfə 100 psi olmaqla azaltmaq.",
      "Quyuda təzyiqlər balansı yaranana kimi, drosseldən hər dəfə 1 bbl olmaqla məhlul buraxmaq.",
    ],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: 1,
    optionExplanations: [
      "Burada QB-nun təzyiqinə 200 psi qalxmasına imkan verilmiş, lakin sonra bunun hamısını ştuserdən buraxmaqla bütün müsbət balansı yox etmişlər.",
      "Nəzəri cəhətdən qaz miqrasiyası zamanı QBİT sabit saxlanılarsa, quyudibi təzyiq sabit qalaraq lay təzyiqinə bərabər olacaqdır. Lakin quyudibi təzyiqi lay təzyiqinə dəqiq bərabər saxlamaq çox çətindir, çünki prosesin gedişində ştuseri açıb - bağladıqda, quyuda mənfi təzyiqlər balansı yaranır və oraya laydan əlavə fluid daxil olur. Ona görə də qəbul olunmuş praktika belədir ki, bu proses zamanı quyuda müəyyən qədər müsbət balans saxlanılır. Bu cavabda, mahiyyət etibarilə QB-nun təzyiqini QBİT-dən 100 psi artıq saxlamaqla orada müsbət balans yaradılır. Və sonra həmin müsbət balans, qaz quyunun ağzına çatana qədər saxlanılır.",
      "QB-nun təzyiqinin bu şəkildə buraxılması quyudibi təzyiqin getdikcə azalmasına və quyuya getdikcə daha çox fluid daxil olmasına səbəb olardı ki, bu da katastrofik nəticələrə gətirib çıxara bilər. Hər belə buraxmadan sonra QB-nun təzyiqi onsuz da əvvəlki qiymətinə qədər qalxaraq stabilləşəcəkdir.",
      "Bax cavab b. Periodik olaraq müəyyən həcmin buraxılması b-dəki kimi vəziyyət yaradacaqdır.",
    ],
  },
  {
    question:
      "QBİT 700 psi, HFİT 900 psi, Məhlulun sıxlığı 13,5 ppg, Lay fluidinin qradienti 0,15 psi/ft. Təzyiqlərin ilkin stabilləşməsindən sonra, 30 dəq ərzində hər iki təzyiq (QBİT və HFİT) 150 psi qalxmışdır. Miqrasiyanın sürətini fut/saat – la tapın.",
    options: ["214 ft/saat", "427 ft/saat", "14 ft/saat", "28 ft/saat"],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: 1,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "Miqrasiya sürəti = (Təzyiq artımı × 2) / (Məhlulun sıxlığı × 0,052) = (150 × 2) / (13,5 × 0,052) = 300 / 0,702 = 427 fut/saat.",
      "Səhv hesablamanın nəticəsidir. Bu, 150 / (13,5 × 0,052) = 214 fut/saat olardı, amma 30 dəqiqə ərzində artım 150 psi olduğu üçün saatlıq sürət üçün 2-yə vurmaq lazımdır.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Bağlı quyuda: QBİT 400 psi, HFİT 600 psi. Miqrasiya nəticəsində hər iki təzyiq qalxmağa başlayır. Əgər HFİT 600 psi –da sabit saxlanılarsa, quyudibi təzyiq necə dəyişər?",
    options: ["Artar.", "Azalar.", "Sabit qalar."],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: 1,
    optionExplanations: [
      "Səhvdir. Aşağıdakı şəklə baxaq. Şəkildə qazın həlqəvi fəzada miqrasiya etməsi zamanı quyudibi təzyiq sabit saxlanıldığı halda QB-nun və HF-nın dəyişmə qrafiki göstərilmişdir. Bu şəkil əyani şəkildə göstərir ki, quyudibi təzyiqi sabit saxlamaq üçün QB-nun təzyiqi sabit saxlanmalıdır. HF-nın təzyiqi bu zaman müəyyən əyri üzrə artır.",
      "Düzgün cavab b. Aşağıdakı şəklə baxaq \n[image5.png]\n. Şəkil əyani şəkildə göstərir ki, quyudibi təzyiqi sabit saxlamaq üçün QB-nun təzyiqi sabit saxlanmalıdır. HF-nın təzyiqi bu zaman müəyyən əyri üzrə artır. Bu şəraitdə əgər biz HF –nın təzyiqini sabit saxlamaq istəsək, onda QB-nun təzyiqi, və deməli quyudibi təzyiq aşağı düşəcəkdir.",
      "Səhvdir.",
    ],
  },

  {
    question:
      "Quyunun şaquli dərinliyi 8000 ft, Məhlulun sıxlığı 10 ppg, QBİT 600 psi, Fluidin hündürlüyü 700 ft, Fluidin qradiyenti 0,1 psi/ft. HFİT – ni hesablayın.",
    options: ["700 psi", "600 psi", "294 psi", "894 psi"],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: 3,
    optionExplanations: [
      "Bu, sadəcə fluidin hidrostatik təzyiqidir (700 x 0,1 = 70 psi deyil, 700 psi səhvdir).",
      "Bu, QBİT-dir, HFİT deyil.",
      "Səhv hesablamanın nəticəsidir.",
      "HFİT = QBİT + Fluidin hündürlüyü × (Məhlulun sıxlığı × 0,052 - Fluidin qradiyenti) = 600 + 700 × (10 × 0,052 - 0,1) = 600 + 700 × (0,52 - 0,1) = 600 + 700 × 0,42 = 600 + 294 = 894 psi. (Düstur 30-dan istifadə edin\nLAY FLUİDİNİN QRADİENTİ (PSİ/FUT)\nİşçi məhlulun qradiyenti (psi/ft) – (HFİT (psi) – QBİT (psi))/Fluidin hündürlüyü (ft))",
    ],
  },
  {
    question:
      "Fluidin hündürlüyü 320 ft, Fluidin qradiyenti 0,45 psi/ft, Məhlulun sıxlığı 11,2 ppg, QBİT 350 psi. HFİT-ni hesablayın.",
    options: ["42 psi", "128 psi", "392 psi", "418 psi"],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: 2,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
      "HFİT = QBİT + Fluidin hündürlüyü × (Məhlulun sıxlığı × 0,052 - Fluidin qradiyenti) = 350 + 320 × (11,2 × 0,052 - 0,45) = 350 + 320 × (0,5824 - 0,45) = 350 + 320 × 0,1324 = 350 + 42,37 = 392,37 ≈ 392 psi. (Düstur 30-dan istifadə edin)",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "80 spm - lə nasosun təzyiqi 4000 psi – dır. Onun təzyiqi 40 spm-lə nə qədər olar? Məhlulun sıxlığı dəyişməmişdir.",
    options: ["500 psi.", "800 psi.", "1000 psi", "2000 psi."],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: 2,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
      "Yeni təzyiq = (Yeni sürət / Köhnə sürət)² × Köhnə təzyiq = (40/80)² × 4000 = (0,5)² × 4000 = 0,25 × 4000 = 1000 psi. (Düstur 9 \nYENİ SÜRƏTLƏ NASOSUN TƏZYİQİ (PSİ)\nƏvvəlki təzyiq (psi) x (Nasosun yeni sürəti (ged/dəq) /Nasosun əvvəlki sürəti(ged/dəq))2.)",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Quyunun boğulması zamanı nasosun sürəti 40 spm, təzyiqi isə 750 psi –dır. Əgər onun sürəti 50 spm-ə qədər qaldırılarsa, amma təzyiqi 750 psi-da sabit saxlanılarsa, onda quyudibi təzyiq necə dəyişər?",
    options: ["Artar.", "Dəyişməz.", "Azalar."],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: 2,
    optionExplanations: [
      "Düzgün cavabdan aydındır.",
      "Nasosun sürəti dəyişəndə yeni təzyiq onun sonrakı və əvvəlki sürətləri nisbətinin kvadratı ilə köhnə təzyiqin hasilinə bərabər olur. Bizim sualda nasosun sürəti artdığına görə, onun təzyiqi artmalı idi. Amma buna imkan verilməyib. Deməli, ştuseri lazım olandan artıq açmaqla, quyudibi təzyiq azaldılıb.",
      "Düzgün cavabdan aydındır.",
    ],
  },

  {
    question:
      "Verilir: Quyunun dərinliyi (Alət/Şaquli) 16435 ft, Məhlulun sıxlığı 15,9 ppg, AşQB-nun uzunluğu 1000 ft, Açıq lülə/AşQB 0,0292 bbl/ft, QBİT 800 psi, HFİT 1050 psi, Fluidin həcmi 12 bbls. Fluidin hündürlüyünü hesablayın.",
    options: ["350 ft", "411 ft", "450 ft", "500 ft"],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: 1,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "Fluidin hündürlüyü = Fluidin həcmi / Açıq lülə/AşQB tutumu = 12 / 0,0292 = 411 ft.",
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Verilir: Quyunun dərinliyi (Alət/Şaquli) 16435 ft, Məhlulun sıxlığı 15,9 ppg, AşQB-nun uzunluğu 1000 ft, Açıq lülə/AşQB 0,0292 bbl/ft, QBİT 800 psi, HFİT 1050 psi, Fluidin həcmi 12 bbls. Fluidin qradiyentini hesablayın.",
    options: [
      "0,1205 psi/ft",
      "0,1865 psi/ft",
      "0,2185 psi/ft",
      "0,3250 psi/ft",
    ],
    category: "Yerüstü quyular. Boğma üçün lazımi məlumatlar",
    correctIndex: 2,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
      "Fluidin qradiyenti = İşçi məhlulun qradiyenti - (HFİT - QBİT) / Fluidin hündürlüyü = (15,9 × 0,052) - (1050 - 800) / 411 = 0,8268 - 250/411 = 0,8268 - 0,6083 = 0,2185 psi/ft. (Düstur 30 - LAY FLUIDİNİN QRADİYENTİ (PSİ/FT): İşçi məhlulun qradiyenti (psi/ft) - (HFİT (psi) - QBİT (psi)) / Fluidin hündürlüyü (ft))",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },

  {
    question: "Aşağıdakılardan hansı Qazmaçı metoduna aiddir? (İki cavab)",
    options: [
      "Bütün birinci dövr ərzində YİT sabit saxlanılır.",
      "Adətən həlqəvi fəzada daha az təzyiq yaradır.",
      "Ağır məhlulun vurulması fluidin çıxarılması ilə eyni zamanda aparılır.",
      "Fluid ağır məhlul vurulmazdan əvvəl çıxarılır.",
    ],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: [0, 3],
    optionExplanations: [
      "Qazmaçı metodunda bütün birinci dövr ərzində YİT sabit saxlanılır.",
      "Bu, Gözləmə və ağırlaşdırma (G/A) metoduna aiddir.",
      "Bu, Gözləmə və ağırlaşdırma (G/A) metoduna aiddir.",
      "Qazmaçı metodunda fluid ağır məhlul vurulmazdan əvvəl çıxarılır.",
    ],
  },
  {
    question:
      "Aşağıdakılardan hansı Gözləmə və Ağırlaşdırma (G/A) metoduna aiddir? (İki cavab)",
    options: [
      "Bütün birinci dövr ərzində YİT sabit saxlanılır.",
      "Adətən həlqəvi fəzada daha az təzyiq yaradır.",
      "Ağır məhlulun vurulması fluidin çıxarılması ilə eyni zamanda aparılır.",
      "Fluid ağır məhlul vurulmazdan əvvəl çıxarılır.",
    ],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: [1, 2],
    optionExplanations: [
      "Bu, Qazmaçı metoduna aiddir.",
      "Gözləmə və ağırlaşdırma (G/A) metodunda adətən həlqəvi fəzada daha az təzyiq yaradır.",
      "Gözləmə və ağırlaşdırma (G/A) metodunda ağır məhlulun vurulması fluidin çıxarılması ilə eyni zamanda aparılır.",
      "Bu, Qazmaçı metoduna aiddir.",
    ],
  },
  {
    question:
      "Quyunu boğmağa başlayarkən nasosun işə salınması mərhələsi üçün aşağıdakılardan hansı doğrudur? (İki cavab)",
    options: [
      "Nasos işə salınarkən QB-nun təzyiqi sabit saxlanılmalıdır.",
      "Nasosdan qazma meydançasına qədər olan məsafə/həcm ağır məhlulun alətin içərisindəki hidrostatik təzyiqi nə vaxt artırmağa başlayacağına təsir edəcəkdir.",
      "Nasos işə salınarkən HF-nın təzyiqi sabit saxlanılmalıdır (yerüstü quyu!).",
      "Nasosdan qazma meydançasına qədər olan həcmi nəzərə almağa ehtiyac yoxdur.",
    ],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: [1, 2],
    optionExplanations: [
      "HF-nın təzyiqinin (və deməli QT-in) sabit saxlanması şərtilə nasosun sürəti artdıqca onun təzyiqi də artmalıdır, çünki, bu proses zamanı xəttlərdə əmələ gələn sürtünmə onun statik təzyiqinə əlavə olunur. Əgər bu zaman QB-nun təzyiqini saxlayıblarsa, deməli ştuseri lazım olandan çox açıblar, yəni QT-i azaldıblar. Buna görə də bu ifadə səhvdir.",
      "Aşkardır: nasosdan qazma meydançasına qədər olan məsafə/həcm ağır məhlulun alətin içərisindəki hidrostatik təzyiqi nə vaxt artırmağa başlayacağına təsir edəcəkdir. Bu həcm nə qədər böyük olarsa, ağır məhlulun təsiri bir o qədər gec baş verəcəkdir.",
      "Nasosların işə salınması mərhələsində HF-nın təzyiqinin sabit saxlanması hər bir metodun tələbidir. Nasosun boğma sürətini almasına qədər keçən qısa vaxt ərzində həlqəvi fəzada hidrostatika praktiki olaraq dəyişmir. Ona görə də, əgər bu zaman ərzində ştuserin təzyiqi HFİT səviyyəsində sabit saxlanılarsa, quyudibi təzyiq sabit qalar.",
      "Bu cavab aşkar səhvdir. Nasosdan qazma meydançasına qədər olan həcmi nəzərə almaq lazımdır, çünki bu, ağır məhlulun alətə çatma vaxtına təsir edir.",
    ],
  },
  {
    question:
      "Quyudan qaz yuyularkən qaz paçkasının həlqəvi fəza ilə yuxarı, ştuserə doğru hərəkət etdiyi zaman məhlul çənində səviyyə necə dəyişər?",
    options: ["Sabit qalar.", "Azalar.", "Artar."],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: 2,
    optionExplanations: [
      "Düzgün cavabdan aydındır. Qaz paçkası quyudan yuyulan zaman ona genişlənməyə imkan vermək lazımdır, əks halda quyudibi təzyiq artacaqdır. Bu da o deməkdir ki, vahid zaman ərzində aktiv çənə nasosun götürüb quyuya vurduğundan daha çox məhlul qayıdacaqdır. Yəni oradakı məhlulun səviyyəsi bu mərhələdə qalxacaqdır.",
      "Düzgün cavabdan aydındır. Qaz paçkası quyudan yuyulan zaman ona genişlənməyə imkan vermək lazımdır, əks halda quyudibi təzyiq artacaqdır. Bu da o deməkdir ki, vahid zaman ərzində aktiv çənə nasosun götürüb quyuya vurduğundan daha çox məhlul qayıdacaqdır. Yəni oradakı məhlulun səviyyəsi bu mərhələdə qalxacaqdır.",
      "Qaz paçkası quyudan yuyulan zaman ona genişlənməyə imkan vermək lazımdır, əks halda quyudibi təzyiq artacaqdır. Bu da o deməkdir ki, vahid zaman ərzində aktiv çənə nasosun götürüb quyuya vurduğundan daha çox məhlul qayıdacaqdır. Yəni oradakı məhlulun səviyyəsi bu mərhələdə qalxacaqdır.",
    ],
  },
  {
    question:
      "Quyunun G/A metodu ilə boğulmasına hər şey hazırdır. Nasosdan qazma meydançasına qədər 100 gediş tələb olunur. Aşağıdakılardan hansı düzgün olardı?",
    options: [
      "Nasos 100 gediş etdikdən sonra onun gedişlərinin sayını sıfra qoymaq.",
      "Səthdən baltaya qədər hesablanmış gedişlərin sayına 100 gediş əlavə etmək.",
      "Həmin 100 gedişi nəzərə almamaq. Onsuz da onun heç nəyə təsiri yoxdur.",
    ],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: 0,
    optionExplanations: [
      "Boğma vərəqində bütün hesabatlar quyunun ağzından hesablanır. Nasos 100 gediş etdikdən sonra onun gedişlərinin sayını sıfra qoymaq düzgündür. Çünki ağır məhlulun vurulması zamanı bütün hesablamalar quyunun ağzından (səthdən) aparılır və 100 gedişlik həcm artıq sistemdə mövcuddur.",
      "Qəbul olunmuş praktika deyil. Səthdən baltaya qədər hesablanmış gedişlərin sayına 100 gediş əlavə etmək düzgün deyil, çünki bu zaman hesablamalar səhv olacaqdır.",
      "A-dan görünür ki, bu səhvdir. Həmin 100 gedişi nəzərə almamaq olmaz, çünki bu, ağır məhlulun vurulma vaxtına və hesablamalara təsir edir.",
    ],
  },
  {
    question:
      "Aşağıdakı metodların hansı ümumiyyətlə məhlul itkilərinin ehtimalını azaldır?",
    options: [
      "Fluidin laya basılması.",
      "Qazmaçı metodu.",
      "G/A metodu.",
      "Volumetrik metod.",
    ],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: 2,
    optionExplanations: [
      "Fluidin laya basılması həmin layı bilərəkdən zədələmək deməkdir. Adi situasiyada bunu etmək yolverilməzdir. Bu zaman laya süni şəkildə fluid vurulur ki, bu da layın zədələnməsinə və itkilərin artmasına səbəb ola bilər.",
      "Qazmaçı metodunda həlqəvi fəzadakı məhlul işçi məhluldur. Bu metod zamanı həlqəvi fəzada əlavə təzyiq yaranmır və itki ehtimalı G/A metoduna nisbətən daha yüksəkdir.",
      "Yuxarıda bir neçə sualda belə bir müddəa təkrarlanmışdı ki, həlqəvi fəzanın hidrostatikası çox olduqca, quyu bağlanarkən və sonrakı boğma əməliyyatları zamanı quyudakı təzyiqlər daha az olar. Sualı bu baxımdan analiz etdikdə aydın olur ki, verilmiş dörd cavabdan üçündə həlqəvi fəzadakı məhlul işçi məhluldur. Yalnız G/A metodundan istifadə etdikdə bəzi hallarda lay fluidi başmağa girənə kimi ağır məhlul alətin içərisindən çıxaraq həlqəvi fəzaya düşə bilir. Bu vəziyyətdə HF-nın hidrostatikası başqa hallara nisbətən çoxaldığından laya/başmağa olan təzyiqi və deməli itki ehtimalını azaldır.",
      "Volumetrik metod xüsusi hallarda, əsasən qazın miqrasiyası zamanı istifadə olunur və məhlul itkilərinin azaldılması üçün nəzərdə tutulmayıb.",
    ],
  },
  {
    question:
      "Qazmaçı metodu ilə boğma gedir. İlkin QBİT 750 psi, İlkin HFİT 1000 psi. Birinci dövrdən sonra quyu aşağıdakı stabilləşmiş təzyiqlərlə bağlanmışdır: QBİT 750 psi, HFİT 850 psi. Qərara alınır ki, daha yumanı davam etdirməyə vaxt sərf olunmasın. Belə olan halda aşağıdakılardan hansı yerinə yetirilməlidir?",
    options: [
      "Növbəti dövrü G/A metodu ilə təzyiqin düşmə qrafikinə uyğun olaraq keçirmək.",
      "Fluidi HFİT-i sıfra enənə kimi geriyə laya basmaq.",
      "Qazmaçı metodunun ikinci dövrünü ağır məhlul alətin içərisi ilə vurulduqca həlqəvi fəzanın təzyiqini sabit saxlamaqla aparmaq.",
      "Tərs dövran aparmaqla təzyiqləri sıfra endirmək.",
    ],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: 0,
    optionExplanations: [
      "QBİT və HFİT bir-birinə bərabər olmadığına görə həlqəvi fəzada lay fluidi hələ də vardır: ya əvvəlki paçka tamam yuyulmamış, ya da boğmanın gedişində mənfi təzyiqlər balansı yaranmış və quyuya daha bir fluid paçkası düşmüşdür. Bu situasiyada iki düzgün yol vardır: 1) qazmaçı metodunun birinci dövrünü bir daha təkrar etmək və ya 2) boğmanı G/A metodu ilə davam etdirmək. Cavablar arasında qazmaçı metodunun birinci dövrü haqqında danışılmır. Ona görə də verilənlər içərisində yeganə düzgün cavab a – dır. Növbəti dövrü G/A metodu ilə təzyiqin düşmə qrafikinə uyğun olaraq keçirmək düzgündür.",
      "Fluidin laya basılması həmin layı bilərəkdən zədələmək deməkdir. Adi situasiyada bunu etmək yolverilməzdir. Bundan başqa, quyudakı məhlul işçi məhlul olduğundan hətta bütün fluid laya qaytarıldıqdan sonra belə nə QBİT, nə də HFİT sıfra enməyəcəkdir. Çünki işçi məhlulun hidrostatikası lay təzyiqindən aşağıdır.",
      "Qazmaçı metodunun ikinci dövrünü o vaxt tətbiq etmək olar ki, quyu təmiz olsun (HF-da lay fluidi qalmasın). Bizim halda isə həlqəvi fəza təmiz deyildir. Bunu QBİT və HFİT-nin bərabər olmaması göstərir. QBİT 750 psi, HFİT isə 850 psi-dir. Bu fərq həlqəvi fəzada hələ də lay fluidinin olduğunu göstərir.",
      "Tərs dövranın aparılması normal qazma əməliyyatları zamanı baş vermiş təzahürlər üçün tipik deyildir. Digər tərəfdən, hətta tərs dövran aparılsa belə, quyudakı məhlul işçi məhlul olduğundan təzyiqlər sıfra enməyəcəkdir. Tərs dövran xüsusi hallarda, məsələn, boruda tıxac olduqda istifadə olunur.",
    ],
  },
  {
    question:
      "Qazmaçı metodunda ağır məhlul səthdən baltaya vurularkən həlqəvi fəzanın təzyiqi necə dəyişməlidir?",
    options: ["Dəyişməməlidir.", "Azalmalıdır.", "Artmalıdır."],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: 0,
    optionExplanations: [
      "Bu, metodun tələbidir. Ancaq bu halda quyudibi təzyiq sabit qalır. Qazmaçı metodunda ağır məhlul səthdən baltaya vurularkən həlqəvi fəzada heç bir dəyişiklik olmur, çünki ağır məhlul hələ həlqəvi fəzaya çatmayıb. Ona görə də həlqəvi fəzanın təzyiqi sabit saxlanılmalıdır.",
      "Bu mərhələdə həlqəvi fəzanın təzyiqi azalacaq. Bu isə boğma zamanı quyudibi təzyiqin sabit saxlanması prinsipinin pozulmasıdır. Əgər həlqəvi fəzanın təzyiqi azaldılarsa, quyudibi təzyiq də azalacaq və bu, lay fluidinin quyuya daha çox daxil olmasına səbəb ola bilər.",
      "Bu mərhələdə həlqəvi fəzanın təzyiqi artacaq. Bu isə boğma zamanı quyudibi təzyiqin sabit saxlanması prinsipinin pozulmasıdır. Əgər həlqəvi fəzanın təzyiqi artırılarsa, quyudibi təzyiq də artacaq və bu, layın yarılmasına səbəb ola bilər.",
    ],
  },
  {
    question:
      "Boğma zamanı drosselin əlcəyinin tərpədilməsi ilə QB-nun təzyiqinin dəyişməsi arasında müəyyən vaxt keçir. Bu gecikmə təxminən nə qədərdir?",
    options: [
      "Məhlulun keçdiyi hər 1000 fut məsafəyə 1 saniyə.",
      "5 - 10 saniyə.",
      "5 - 10 dəq.",
      "750 futa bir dəq.",
    ],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: 0,
    optionExplanations: [
      "Bu qəbul edilmiş normadır. Məhlulun keçdiyi hər 1000 fut məsafəyə 1 saniyə gecikmə olur. Bu, məhlulun sıxılma qabiliyyəti və borudakı sürtünmə ilə əlaqədardır. Məsələn, əgər quyu 10000 fut dərinlikdədirsə, gecikmə təxminən 10 saniyə olacaqdır.",
      "Səhv verilmiş ədəddir. 5-10 saniyə yalnız qısa quyular üçün doğru ola bilər, amma ümumi qayda deyil.",
      "Səhv verilmiş ədəddir. 5-10 dəqiqə çox böyük gecikmədir və bu müddət ərzində təzyiqlər əhəmiyyətli dərəcədə dəyişə bilər.",
      "Səhv verilmiş ədəddir. 750 futa bir dəqiqə heç bir əsaslandırmaya malik deyil.",
    ],
  },
  {
    question: "YST hansı momentdən etibarən sabit saxlanılır?",
    options: [
      "Fluidin quyunu tərk etdiyi momentdən.",
      "Ağır məhlulun baltadan çıxdığı momentdən.",
      "Ağır məhlulun başmağa çatdığı momentdən.",
      "Ağır məhlul səthdən baltaya getdiyi zaman ərzində.",
    ],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: 1,
    optionExplanations: [
      "Fluidin quyudan çıxdığı momentlə ağır məhlulun baltadan çıxdığı moment çətin ki, üst-üstə düşsün. HF-nın tutumu qazma alətinin tutumundan çox olduğundan birinci daha tez baş verəcəkdir. Fluid əvvəlcə quyudan çıxır, sonra isə ağır məhlul baltadan çıxır.",
      "Ağır məhlulun baltadan çıxdığı momentdən etibarən QB-nun içərisində hidrostatika dəyişmir. Çünki baltadan sonra alətin içərisi tamamilə ağır məhlulla dolur və bundan sonra baltadan çıxan məhlul artıq həlqəvi fəzaya keçir. Ona görə də quyudibi təzyiqin dəyişməməsi üçün onun təzyiqinin sabit qalması lazımdır (hansı metodu olursa-olsun). Bu, YST-nin (Yuma Sınaq Təzyiqi) sabit saxlanmağa başladığı andır.",
      "Ağır məhlulun başmağa çatması QB-nun içərisindəki hidrostatikaya heç bir təsir göstərə bilməz. Başmaq açıq lülənin başlanğıcıdır və ağır məhlulun başmağa çatması o deməkdir ki, ağır məhlul artıq həlqəvi fəzaya daxil olmağa başlayır. Bu, həlqəvi fəzadakı təzyiqə təsir edir, amma QB-nun içərisindəki hidrostatikaya yox. Ona görə də aidiyyatı yoxdur.",
      "Ağır məhlul alətin içərisi ilə aşağı getdiyi zaman orada hidrostatika artır və buna görə də əgər QB-nun təzyiqi sabit saxlanılarsa, quyudibi təzyiq artar. Bu mərhələdə YST sabit saxlanılmır, çünki ağır məhlul hələ baltaya çatmayıb və alətin içərisindəki hidrostatika dəyişir.",
    ],
  },
  {
    question:
      "30 şam qaldırıldıqdan sonra quyu işləyir və bağlanır. QBİT və HFİT hər ikisi 150 psi – a bərabərdir. İlkin nəzarəti bərpa etmək üçün ən yaxşı yol hansıdır?",
    options: [
      "Aləti bağlı preventorun içərisi ilə quyunun dibinə endirmək (stripinq) və qazmaçı metodundan istifadə etməklə yumaya başlamaq.",
      "Baltanın dibdən 30 şam yuxarı vəziyyətində qazmaçı metodundan istifadə etməklə quyunu yumaq.",
      "Məhlulun sıxlığını 150 psi artıq hidrostatik təzyiq verincəyə qədər qaldırmaq və G/A metodundan istifadə etmək.",
    ],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: 0,
    optionExplanations: [
      "Lay fluidinin quyuya hansı dərinlikdə düşdüyü bilinmədiyindən qəbul olunmalıdır ki, o, quyunun dibindədir. Belə olan halda da balta quyunun dibinə endirilməzsə fluidin yuyulacağını demək olmaz. Ona görə də aləti bağlı preventorun içərisi ilə quyunun dibinə endirmək (stripinq) və qazmaçı metodundan istifadə etməklə yumaya başlamaq ən düzgün yoldur. Digər tərəfdən verilən əməliyyat zamanı yeni lay açılmadığından fluidin quyuya düşməsi svabın nəticəsidir və onu boğmaq üçün ağır məhlul lazım deyildir. Buna görə qazmaçı metodunun birinci dövrü ilə fluid çıxarılarsa, müsbət təzyiqlər balansı bərpa olunar.",
      "Cavab a-dan aydındır. Baltanın dibdən 30 şam yuxarı vəziyyətində qazmaçı metodundan istifadə etməklə quyunu yumaq düzgün deyil, çünki balta fluidin olduğu yerdən yuxarıdadır. Bu zaman fluid balta altında qalacaq və yuyulmayacaqdır.",
      "Lüzumsuz hərəkətdir. Məhlulun sıxlığını 150 psi artıq hidrostatik təzyiq verincəyə qədər qaldırmaq və G/A metodundan istifadə etmək düzgün deyil, çünki bu zaman işçi məhlulun sıxlığı dəyişdirilir və bu, əlavə vaxt və resurs tələb edir. Svab nəticəsində yaranan təzahür üçün ağır məhlula ehtiyac yoxdur.",
    ],
  },
  {
    question:
      "Bağlı preventorla endirmə (stripinq) zamanı aşağıdakılardan hansı yerinə yetirilməlidir? Fluid miqrasiya etmir.",
    options: [
      "HF-nın təzyiqi HFMİT - ə çatana kimi aləti endirmək, bundan sonra isə həmin təzyiqi sabit saxlamaq.",
      "Endirilən hər bir şamın daxili həcmi qədər məhlulu drosseldən buraxmaq.",
      "Endirilən hər bir şamın tam həcmi qədər məhlulu drosseldən buraxmaq.",
      "Endirilən hər bir şamın metalının həcmi qədər məhlulu drosseldən buraxmaq.",
    ],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: 2,
    optionExplanations: [
      "HFİT-ni HFMİT-ə çatdırmaq yolverilməzdir, çünki, bu zaman lay yarılacaqdır. HFMİT (Həlqəvi Fəzada Maksimal İcazə Verilən Təzyiq) layın yarılma təzyiqidir və onu aşmaq olmaz.",
      "QB-nun daxilini doldurmaq üçün tələb olunan həcm quyuya daxil edilən boruların tam həcmindən az olduğu üçün bu zaman quyudibi təzyiq azalacaqdır. Çünki daxili həcm yalnız borunun daxilini əhatə edir, metalın həcmi isə quyudan çıxarılan ümumi həcmin bir hissəsidir.",
      "Quyudibi təzyiqin dəyişməməsi üçün quyuya endirilən QB-nun tam həcmi qədər məhlulu oradan buraxmaq lazımdır. Bu, həm daxili həcmi, həm də metalın həcmini əhatə edir. Çünki quyuya endirilən hər bir şam həm daxili həcmi, həm də metalı ilə quyudakı məhlulu sıxışdırır.",
      "Bu da b-yə oxşar situasiya yaradacaqdır. Yalnız metalın həcmi qədər məhlul buraxılarsa, quyudibi təzyiq azalacaq, çünki daxili həcm də nəzərə alınmalıdır.",
    ],
  },
  {
    question:
      "Qaldırma zamanı svab baş verir və alət quyunun dibinə endirilir. İşçi məhlulun hidrostatikası lay təzyiqini boğmaq üçün kifayətdir. Düzdür / Səhvdir",
    options: ["Düzdür", "Səhvdir"],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: 0,
    optionExplanations: [
      "Lay fluidinin quyuya hansı dərinlikdə düşdüyü bilinmədiyindən qəbul olunmalıdır ki, o, quyunun dibindədir. Belə olan halda da balta quyunun dibinə endirilməzsə fluidin yuyulacağını demək olmaz. Digər tərəfdən verilən əməliyyat zamanı yeni lay açılmadığından fluidin quyuya düşməsi svabın nəticəsidir və onu boğmaq üçün ağır məhlul lazım deyildir. Buna görə qazmaçı metodunun birinci dövrü ilə fluid çıxarılarsa, müsbət təzyiqlər balansı bərpa olunar. İşçi məhlulun hidrostatikası lay təzyiqini boğmaq üçün kifayət edirsə, onda əlavə ağır məhlula ehtiyac yoxdur.",
      "Cavab a-dan aydındır. Bu ifadə doğrudur, çünki svab nəticəsində yaranan təzahür zamanı işçi məhlulun hidrostatikası lay təzyiqini boğmaq üçün kifayət edirsə, ağır məhlul tələb olunmur.",
    ],
  },
  {
    question:
      "Aşağıdakı situasiyaların hansında G/A metodu qazmaçı metoduna nisbətən başmağa daha az təzyiq verir?",
    options: [
      "Alətin daxili həcmi açıq lülə (minus fluidin başmaq altındakı həcmindən) az olduqda.",
      "Alətin daxili həcmi açıq lülə (minus fluidin başmaq altındakı həcmindən) çox olduqda.",
      "G/A metodu həmişə başmağa qazmaçı metodundan az təzyiq verir.",
    ],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: 0,
    optionExplanations: [
      "Aşağıdakı şəkillərə baxaq.\n\n[image6.png]\n\nŞəkil A-da QB-nun daxili həcmi açıq lülə minus fluidin başmaq altındakı həcmindən kiçik, Şəkil B-də isə QB-nun daxili həcmi açıq lülə minus fluidin başmaq altındakı həcmindən böyükdür.\n\nYuxarıda bir neçə dəfə istinad edilmiş iki müddəanı bir daha təkrar edək:\n1) quyunun hər hansı bir nöqtəsində təzyiqi hesablamaq üçün lay təzyiqindən quyunun dibindən həmin nöqtəyə qədər olan hidrostatikanı çıxmaq olar.\n2) belə hallarda biz quyunun ən zəif nöqtəsi başmağı hesab edirik.\n\nTutaq ki, biz G/A metodundan istifadə edirik.\nYuxarıdakı şəkillərə bu baxımdan yanaşsaq görərik ki, QB-nun daxili həcmi kiçik olanda (Şəkil A) fluid paçkası başmağa çatana qədər ağır məhlul baltadan çıxaraq həlqəvi fəzaya daxil olur və orada hidrostatikanı artırır. Bu səbəbdən başmağa düşən təzyiq qazmaçı metoduna nisbətən az olur.\nBöyük olduqda isə (Şəkil B) onun açıq lülədə olduğu zaman başmaqdan aşağıdakı hidrostatika artmır, çünki ağır məhlul baltadan çıxana qədər paçka başmağı keçir. Bu halda qazmaçı metodu ilə G/A metodu arasında bu mənada fərq olmur.",
      "Cavab a-dan aydındır.",
      "Cavab a-dan aydındır.",
    ],
  },
  {
    question:
      "Qaz fluidi quyudan çıxarılır. Ağır məhlul səthdən baltaya vurularkən QB-nun təzyiqi sabit saxlanılır. Hesab edin ki, həlqəvi fəzada hidravlik müqavimət sıfırdır. Quyudibi təzyiq necə dəyişəcək?",
    options: ["Dəyişməz.", "Artar.", "Azalar."],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: 1,
    optionExplanations: [
      "Ağır məhlul QB-nun içərisi ilə aşağı gələrkən orada hidrostatika artır. Quyudibi təzyiqin sabit qalması üçün bu artım nasosun/QB-nun təzyiqinin azaldılması yolu ilə kompensə edilməlidir. Əgər o, sabit saxlanılırsa quyudibi təzyiq artar. Buna görə də 'Dəyişməz' düzgün deyil.",
      "Ağır məhlul QB-nun içərisi ilə aşağı gələrkən orada hidrostatika artır. Quyudibi təzyiqin sabit qalması üçün bu artım nasosun/QB-nun təzyiqinin azaldılması yolu ilə kompensə edilməlidir. Əgər o, sabit saxlanılırsa quyudibi təzyiq artar.",
      "Ağır məhlul QB-nun içərisi ilə aşağı gələrkən orada hidrostatika artır, azalmır. Ona görə də 'Azalar' düzgün deyil.",
    ],
  },
  {
    question:
      "Qaz fluidi quyudan çıxarılır. Qazın yuxarıya doğru hərəkəti zamanı ona genişlənməyə imkan verilmir. Hesab edin ki, həlqəvi fəzada hidravlik müqavimət sıfırdır. Quyudibi təzyiq necə dəyişəcək?",
    options: ["Dəyişməz.", "Artar.", "Azalar."],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: 1,
    optionExplanations: [
      "Qaz paçkasının quyudan çıxarılması zamanı ona genişlənməyə imkan verilməzsə, bu, miqrasiya effekti verəcək və bütün lülədə, o cümlədən quyunun dibində təzyiq artacaqdır. Buna görə də 'Dəyişməz' düzgün deyil.",
      "Qaz paçkasının quyudan çıxarılması zamanı ona genişlənməyə imkan verilməzsə, bu, miqrasiya effekti verəcək və bütün lülədə, o cümlədən quyunun dibində təzyiq artacaqdır.",
      "Qaz paçkasının quyudan çıxarılması zamanı ona genişlənməyə imkan verilməzsə, bu, miqrasiya effekti verəcək və bütün lülədə, o cümlədən quyunun dibində təzyiq artacaqdır. Buna görə də 'Azalar' düzgün deyil.",
    ],
  },
  {
    question:
      "Qaz fluidi quyudan çıxarılır. Həlqəvi fəzada təzyiqi sabit saxlamaqla nasosun sürəti artırılır. Hesab edin ki, həlqəvi fəzada hidravlik müqavimət sıfırdır. Quyudibi təzyiq necə dəyişəcək?",
    options: ["Dəyişməz.", "Artar.", "Azalar."],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: 0,
    optionExplanations: [
      "Nasosun sürətinin dəyişməsi zamanı quyudibi təzyiqin sabit saxlanmasının ən yaxşı yolu HF-nın təzyiqinin sabit saxlanmasıdır.",
      "Həlqəvi fəzada təzyiqi sabit saxlamaqla nasosun sürəti artırılarsa, quyudibi təzyiq dəyişməz. Çünki həlqəvi fəzadakı təzyiq sabit saxlanılır və bu, quyudibi təzyiqin dəyişməməsini təmin edir.",
      "Həlqəvi fəzada təzyiqi sabit saxlamaqla nasosun sürəti artırılarsa, quyudibi təzyiq dəyişməz, azalmaz. Çünki həlqəvi fəzadakı təzyiq sabit saxlanılır.",
    ],
  },
  {
    question:
      "Üfüqi quyu işləmiş və bağlanmışdır. Aşağıdakı məlumatlardan istifadə edərək ağır məhlulun sıxlığını hesablayın. Quyu: Üfüqi hissənin başlanıcında alət üzrə dərinlik 6500 ft, Quyu işləyən zaman onun alət üzrə dərinliyi 10500 ft, Üfüqi hissənin başlanıcında şaquli dərinlik 4050 ft, Quyu işləyən zaman onun şaquli dərinliyi 3970 ft, Üfüqi hissənin uzunluğu 4000 ft, Qazma məhlulunun sıxlığı 11,2 ppg, QBİT 150 psi, HFİT 150 psi.",
    options: ["11,2 ppg", "11,9 ppg", "12,0 ppg", "12,5 ppg"],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: 2,
    optionExplanations: [
      "Bu, ilkin məhlulun sıxlığıdır, ağır məhlulun sıxlığı deyil.",
      "Səhv hesablamanın nəticəsidir.",
      "Ağır məhlulun sıxlığı = QBİT / (Üfüqi hissənin başlanıcında şaquli dərinlik × 0,052) + Məhlulun sıxlığı = 150 / (4050 × 0,052) + 11,2 = 150 / 210,6 + 11,2 = 0,71 + 11,2 = 11,91 ≈ 12,0 ppg.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Üfüqi hissənin qazılması zamanı baş verən təzahürlər zamanı QBİT ilə HFİT arasında ya heç fərq olmur, ya da çox az fərq olur. Niyə?",
    options: [
      "Üfüqi quyularda fluid miqrasiya edə bilmir.",
      "Üfüqi quyularda məhlulun və lay fluidinin sıxlıqları eyni olur.",
      "Alətin daxili həcmi ilə həlqəvi fəzanın həcmi eynidir.",
      "Quyuya düşmüş lay fluidinin şaquli hündürlüyünün hidrostatikaya təsiri azdır.",
    ],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: 3,
    optionExplanations: [
      "Əgər lay fluidi mayedirsə o, ümumiyyətlə miqrasiya etmir (Əslində miqrasiya baş verir, amma onun sürəti olduqca az olduğundan hiss edilmir). Miqrasiyanın təzyiqlərə təsiri fluid qaz olduqda və o da, ancaq onların ilkin stabilləşməsindən (QBİT və HFİT-in müəyyən olunmasından) sonra özünü büruzə verir. Ona görə də bu cavab düzgün deyil.",
      "Bu cavab şaquli quyular üçün doğru olardı. Üfüqi quyularda məhlulun və lay fluidinin sıxlıqları eyni olmur, bu, ümumi bir qayda deyil.",
      "Tamamilə əlaqəsiz bir müddəadır. Alətin daxili həcmi ilə həlqəvi fəzanın həcmi arasında heç bir əlaqə yoxdur və bu, QBİT ilə HFİT arasındakı fərqə təsir etmir.",
      "Məlumdur ki, laydan fluid paçkası quyuya düşərkən QBİT və HFİT arasındakı fərq birbaşa olaraq paçkanın həcmindən yox, onun HF-da tutduğu şaquli hündürlükdən asılıdır. Üfüqi quyularda paçkanın maili və ya şaquli hissəyə çıxmayaraq ancaq üfüqi hissəsində yerləşdiyi zaman isə onun tutduğu maksimum hündürlük quyunun həmin hissədəki diametrindən çox ola bilməz. Bu isə çox kiçik bir hündürlük olduğundan HF-nın hidrostatikasına nəzərə çarpacaq dərəcədə təsir etmir. Buna görə də QBİT ilə HFİT arasında ya heç fərq olmur, ya da çox az fərq olur.",
    ],
  },
  {
    question:
      "Biri şaquli, digəri isə maili olan iki quyunun alət üzrə dərinliyi, həmçinin yumanın ilkin və son təzyiqləri eynidir. Ağır məhlulun səthdən baltaya qədər vurulması zamanı QB-nun təzyiqi bunların hansında həmişə digərinə nisbətən aşağı olur?",
    options: [
      "Maili quyuda.",
      "Şaquli quyuda.",
      "Təzyiqlər hər iki quyuda bərabər olur.",
    ],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: 0,
    optionExplanations: [
      "Cavab aşağıdakı şəkildən aydındır. Burada tünd rənglə şaquli quyuda QB-nun təzyiqinin düşmə qrafiki göstərilmişdir. Açıq rənglə həmin təzyiqin maili hissəsi olan quyuda düşmə qrafiki göstərilmişdir. Burada maili quyu üçün qrafikin sınma nöqtəsi quyunun profilinin əyilmə nöqtəsinə uyğundur.\n\n[image7.png]\n\nMaili quyuda ağır məhlulun səthdən baltaya qədər vurulması zamanı QB-nun təzyiqi şaquli quyuya nisbətən daha aşağı olur. Bunun səbəbi ondadır ki, maili quyuda ağır məhlulun yaratdığı hidrostatik təzyiq daha azdır, çünki eyni alət üzrə dərinlikdə şaquli hündürlük fərqi daha azdır.",
      "Düzgün cavabdan aydındır.",
      "Düzgün cavabdan aydındır.",
    ],
  },
  {
    question:
      "Birtərəfli klapanı olan qazma aləti bağlı preventorun içərisilə quyuya buraxılmalıdır. Şamın orta uzunluğu 93 ft, QB-nun daxili tutumu 0,0346 bbls/ft, QB-nun tam tutumu 0,0438 bbls/ft, Metal 0,0092 bbls/ft. Buraxılan hər bir şam üçün həlqəvi fəzadan buraxılacaq məhlulun həcmini hesablayın.",
    options: ["3,22 bbls", "4,07 bbls", "0,86 bbls", "8,15 bbls"],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: 1,
    optionExplanations: [
      "Bu, QB-nun daxili tutumunun həcmidir: 0,0346 x 93 = 3,22 bbls. Lakin sual həlqəvi fəzadan buraxılacaq məhlulun həcmini soruşur.",
      "Həlqəvi fəzadan buraxılacaq məhlulun həcmi = QB-nun tam tutumu × Şamın uzunluğu = 0,0438 × 93 = 4,07 bbls. Çünki quyuya buraxılan borunun tam həcmi qədər məhlul həlqəvi fəzadan buraxılmalıdır.",
      "Bu, metalın həcmidir: 0,0092 x 93 = 0,86 bbls.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Birtərəfli klapanı olan qazma aləti bağlı preventorun içərisilə quyuya buraxılmalıdır. Şamın orta uzunluğu 93 ft, QB-nun daxili tutumu 0,0346 bbls/ft, QB-nun tam tutumu 0,0438 bbls/ft, Metal 0,0092 bbls/ft. Buraxılan hər bir şam üçün QB-nun içərisini doldurmaq üçün lazım olan məhlulun həcmini hesablayın.",
    options: ["3,22 bbls", "4,07 bbls", "0,86 bbls", "8,15 bbls"],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: 0,
    optionExplanations: [
      "QB-nun içərisini doldurmaq üçün lazım olan məhlulun həcmi = QB-nun daxili tutumu × Şamın uzunluğu = 0,0346 × 93 = 3,22 bbls.",
      "Bu, həlqəvi fəzadan buraxılacaq məhlulun həcmidir: 0,0438 x 93 = 4,07 bbls.",
      "Bu, metalın həcmidir: 0,0092 x 93 = 0,86 bbls.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Volumetrik metoddan istifadə olunarkən başmaqda təzyiq nə zaman (maksimal) ən böyük qiymət ala bilər? (İki cavab)",
    options: [
      "Fluid preventora çatanda.",
      "Fluid başmağa çatanda.",
      "Quyu bağlanan zaman.",
    ],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: [1, 2],
    optionExplanations: [
      "Qaz paçkası preventora çatan zaman quyuağzı təzyiq özünün maksimal qiymətini alır. Başmağın təzyiqinə gəldikdə isə, fluid paçkası içəri keçib qurtaran andan onun təzyiqi sabit qalır. Buna görə də bu cavab düzgün deyil.",
      "Aşağıdakı şəkillərə baxaq.\n\n[image8.png]\n\nAçıq lülənin uzunluğundan asılı olaraq iki hal baş verə bilər:\n1) Açıq lülənin uzunluğu nisbətən qısadır və qazın yuxarısı başmağa çatan an onun hündürlüyü (H2) ilkin hündürlükdən (H1) azdır. Bu halda başmağa düşən təzyiqin maksimum qiyməti qazın quyunun dibində olduğu momentə təsadüf edəcəkdir.\n2) Açıq lülənin uzunluğu nisbətən uzundur və qazın yuxarısı başmağa çatan an onun hündürlüyü (H3) ilkin hündürlükdən (H1-dən) çoxdur. Bu halda başmağa düşən təzyiqin maksimum qiyməti paçkanın başmağın altında olduğu momentə təsadüf edəcəkdir.\n\nBeləliklə, fluid başmağa çatanda başmaqda təzyiq maksimal qiymət ala bilər.",
      "Şəkil A-da fluid quyuya düşmüş, quyu bağlanmış və təzyiqlər stabilləşmişdir. Bu zaman onun tutduğu hündürlük H1-dir. Miqrasiya etdikcə, fluid paçkası AşQB-nun ətrafından qalxaraq QB-nun ətrafına keçir (Şəkil B). Bu mərhələdə genişlənmə yavaş getdiyindən və QB-nun ətrafında HF-nın en kəsiyinin sahəsi daha böyük olduğundan o, daha az hündürlük tutur. Bu da başmaqdan aşağı hidrostatikanın artmasına və başmağın təzyiqinin düşməsinə səbəb olur.\n\nAçıq lülənin uzunluğundan asılı olaraq bundan sonra iki hal baş verə bilər:\n1) Açıq lülənin uzunluğu nisbətən qısadır və qazın yuxarısı başmağa çatan an onun hündürlüyü (H2) ilkin hündürlükdən (H1) azdır. Bu halda başmağa düşən təzyiqin maksimum qiyməti qazın quyunun dibində olduğu momentə təsadüf edəcəkdir.\n2) Açıq lülənin uzunluğu nisbətən uzundur və qazın yuxarısı başmağa çatan an onun hündürlüyü (H3) ilkin hündürlükdən (H1-dən) çoxdur. Bu halda başmağa düşən təzyiqin maksimum qiyməti paçkanın başmağın altında olduğu momentə təsadüf edəcəkdir.\n\nBeləliklə, quyu bağlanan zaman da başmaqda təzyiq maksimal qiymət ala bilər.",
    ],
  },
  {
    question:
      "Əgər qaz miqrasiya etməyə başlamışsa və sirkulyasiya/dövran mümkün deyilsə, quyudibi təzyiqi sabit saxlamaq üçün hansı təzyiqi sabit saxlamaq lazımdır?",
    options: ["HFİT.", "Başmağın təzyiqini.", "Fluidin təzyiqini.", "QBİT."],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: 3,
    optionExplanations: [
      "Quyudibi təzyiqin sabitliyini təmin etmək məqsədilə QB-nun təzyiqini sabit saxlayarkən həlqəvi fəzadan periodik olaraq müəyyən miqdarda qazma məhlulunu ştuser vasitəsilə buraxmaq lazım gələcəkdir. Nəticədə qaz genişlənərək quyuda daha çox hündürlük tutacaq və orada hidrostatik təzyiqi azaldacaqdır. Bu səbəbdən HF-nın təzyiqi getdikcə artacaqdır. Əgər bu halda onu sabit saxlamağa çalışsaq, onda avtomatik olaraq QB-nun təzyiqi və onunla bərabər quyudibi təzyiq düşəcəkdir. Buna görə də HFİT-i sabit saxlamaq düzgün deyil.",
      "Qazın başmaqdan hələ aşağıda olduğu halda onun (başmağın) təzyiqini sabit saxlamaq üçün ştuser təzyiqini sabit saxlamaq lazım gələcəkdir. Bu isə quyudibi təzyiqin düşməsi deməkdir. (Bax: Cavab a). Buna görə də başmağın təzyiqini sabit saxlamaq düzgün deyil.",
      "Əgər qazın genişlənməsinə imkan verilməzsə, təmiz miqrasiya olacaqdır və nəticədə başqa təzyiqlərlə birgə quyudibi təzyiq də artacaqdır. Buna görə də fluidin təzyiqini sabit saxlamaq düzgün deyil.",
      "Məlumdur ki, quyudibi təzyiq QBİT ilə QB-nun içərisindəki hidrostatikanın cəminə bərabərdir. Verilmiş situasiyada QB-nun hidrostatikası dəyişmir. Ona görə də, quyudibi təzyiqin sabit qalması üçün QB-təzyiqini sabit və QBİT-nə bərabər saxlamaq lazımdır.",
    ],
  },
  {
    question:
      "Alət bağlı preventorun içərisilə dibə endirilərkən aşağıdakılardan hansı yerinə yetirilməlidir?",
    options: [
      "Quyudan 100 psi təzyiqə uyğun həcmi buraxmaq.",
      "Quyudan, endirilmiş borunun tam həcmi (daxili+metal) qədər məhlul buraxmaq.",
      "Quyudan, endirilmiş borunun metalının həcmi qədər məhlul buraxmaq.",
    ],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: 1,
    optionExplanations: [
      "Təsadüfi mülahizədir. 100 psi təzyiqə uyğun həcmi buraxmaq heç bir əsaslandırmaya malik deyil və quyudibi təzyiqin sabit saxlanmasını təmin etmir.",
      "Aşkardır. Quyudan, endirilmiş borunun tam həcmi (daxili+metal) qədər məhlul buraxmaq lazımdır. Çünki quyuya endirilən hər bir boru öz həcmi qədər məhlulu sıxışdırır. Quyudibi təzyiqin dəyişməməsi üçün bu həcm qədər məhlul buraxılmalıdır.",
      "Ancaq metalın həcminə bərabər məhlulun buraxılması quyudibi təzyiqin azalmasına səbəb olacaqdır. Çünki borunun daxili həcmi də nəzərə alınmalıdır.",
    ],
  },
  {
    question:
      "Başmaq 6000 ft, Quyunun dərinliyi 9000 ft, Məhlulun sıxlığı 11,4 ppg, AşQB-nun daxili həcmi 0,0077 bbls/ft, AşQB-nun metalı 0,033 bbls/ft, AşQB-nun uzunluğu 1000 ft, QB-nun daxili 0,0178 bbls/ft, QB-nun metalı 0,0082 bbls/ft, MB/QB həlqəvi 0,052 bbls/ft, Açıq lülə/QB həlqəvi 0,046 bbls/ft, Açıq lülə/AşQB həlqəvi 0,029 bbls/ft. 50 şam qaldırıldıqdan sonra quyu işləyir: Baltanın dərinliyi 4350 ft, Fluidin həcmi 38 bbls, QBİT 400 psi, Fluidin qradienti 0,12 psi/ft (quyuda miqrasiya yoxdur). Bağlı preventorla aləti quyunun dibinə endirincə buraxılacaq məhlulun həcmini hesablayın.",
    options: ["60,5 bbls", "120,9 bbls", "180,5 bbls", "240,8 bbls"],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: 1,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "Bağlı preventorla aləti quyunun dibinə endirincə buraxılacaq məhlulun həcmi = (Quyunun dərinliyi - Baltanın dərinliyi) × (QB-nun metalı + QB-nun daxili tutumu) = (9000 - 4350) × (0,0082 + 0,0178) = 4650 × 0,026 = 120,9 bbls.",
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Başmaq 6000 ft, Quyunun dərinliyi 9000 ft, Məhlulun sıxlığı 11,4 ppg, AşQB-nun daxili həcmi 0,0077 bbls/ft, AşQB-nun metalı 0,033 bbls/ft, AşQB-nun uzunluğu 1000 ft, QB-nun daxili 0,0178 bbls/ft, QB-nun metalı 0,0082 bbls/ft, MB/QB həlqəvi 0,052 bbls/ft, Açıq lülə/QB həlqəvi 0,046 bbls/ft, Açıq lülə/AşQB həlqəvi 0,029 bbls/ft. 50 şam qaldırıldıqdan sonra quyu işləyir: Baltanın dərinliyi 4350 ft, Fluidin həcmi 38 bbls, QBİT 400 psi, Fluidin qradienti 0,12 psi/ft (quyuda miqrasiya yoxdur). Əgər tələb olunandan çox məhlul buraxılarsa quyudibi təzyiq necə dəyişər?",
    options: ["Artar", "Azalar", "Dəyişməz"],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: 1,
    optionExplanations: [
      "Səhvdir. Əgər tələb olunandan çox məhlul buraxılarsa, quyudibi təzyiq azalar. Çünki həlqəvi fəzadan çox məhlul buraxıldıqda hidrostatik təzyiq azalır və bu da quyudibi təzyiqin azalmasına səbəb olur.",
      "Əgər bundan çox məhlul buraxılarsa quyudibi təzyiq azalar. Çünki həlqəvi fəzadan çox məhlul buraxıldıqda hidrostatik təzyiq azalır.",
      "Səhvdir. Çox məhlul buraxıldıqda quyudibi təzyiq dəyişməz qala bilməz.",
    ],
  },
  {
    question:
      "Başmaq 6000 ft, Quyunun dərinliyi 9000 ft, Məhlulun sıxlığı 11,4 ppg, AşQB-nun daxili həcmi 0,0077 bbls/ft, AşQB-nun metalı 0,033 bbls/ft, AşQB-nun uzunluğu 1000 ft, QB-nun daxili 0,0178 bbls/ft, QB-nun metalı 0,0082 bbls/ft, MB/QB həlqəvi 0,052 bbls/ft, Açıq lülə/QB həlqəvi 0,046 bbls/ft, Açıq lülə/AşQB həlqəvi 0,029 bbls/ft. 50 şam qaldırıldıqdan sonra quyu işləyir: Baltanın dərinliyi 4350 ft, Fluidin həcmi 38 bbls, QBİT 400 psi, Fluidin qradienti 0,12 psi/ft (quyuda miqrasiya yoxdur). Əgər tələb olunandan az məhlul buraxılarsa quyudibi təzyiq necə dəyişər?",
    options: ["Artar", "Azalar", "Dəyişməz"],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: 0,
    optionExplanations: [
      "Əgər bundan az məhlul buraxılarsa quyudibi təzyiq artar. Çünki həlqəvi fəzadan az məhlul buraxıldıqda hidrostatik təzyiq artır və bu da quyudibi təzyiqin artmasına səbəb olur.",
      "Səhvdir. Az məhlul buraxıldıqda quyudibi təzyiq azalmaz.",
      "Səhvdir. Az məhlul buraxıldıqda quyudibi təzyiq dəyişməz qala bilməz.",
    ],
  },
  {
    question:
      "Başmaq 6000 ft, Quyunun dərinliyi 9000 ft, Məhlulun sıxlığı 11,4 ppg, AşQB-nun daxili həcmi 0,0077 bbls/ft, AşQB-nun metalı 0,033 bbls/ft, AşQB-nun uzunluğu 1000 ft, QB-nun daxili 0,0178 bbls/ft, QB-nun metalı 0,0082 bbls/ft, MB/QB həlqəvi 0,052 bbls/ft, Açıq lülə/QB həlqəvi 0,046 bbls/ft, Açıq lülə/AşQB həlqəvi 0,029 bbls/ft. 50 şam qaldırıldıqdan sonra quyu işləyir: Baltanın dərinliyi 4350 ft, Fluidin həcmi 38 bbls, QBİT 400 psi, Fluidin qradienti 0,12 psi/ft (quyuda miqrasiya yoxdur). Alət quyudakı fluidə daxil olarkən həlqəvi fəzanın təzyiqi necə dəyişər?",
    options: ["Artar", "Azalar", "Dəyişməz"],
    category: "Yerüstü quyular. Boğma metodları",
    correctIndex: 0,
    optionExplanations: [
      "Alət quyudakı fluidə daxil olarkən həlqəvi fəzanın təzyiqi artar. Məsələ burasındadır ki, qazma aləti fluid paçkasına daxil olduqda onun hündürlüyü artır. Bu isə hidrostatikanın azalmasına və nəticədə HF-nın təzyiqinin artmasına səbəb olur.",
      "Səhvdir. Alət fluidə daxil olduqda HF-nın təzyiqi azalmaz.",
      "Səhvdir. Alət fluidə daxil olduqda HF-nın təzyiqi dəyişməz qala bilməz.",
    ],
  },
  {
    question:
      "Boğma zamanı məhlul nasosu sıradan çıxır. Ən birinci nə etmək lazımdır?",
    options: [
      "Quyunu bağlamaq.",
      "Nasosu mümkün qədər tez təmir etmək.",
      "İkinci nasosa keçmək.",
      "Divertoru işə salmaq.",
    ],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 0,
    optionExplanations: [
      "Bu cavabın düzgünlüyü ondadır ki, quyu dərhal bağlanır və lay təzyiqinə nəzarət tez bir zamanda bərpa olunur. Bundan başqa, ikinci nasosun sistemə daxil edilməsini yenə də qaydalara uyğun olaraq HF-nın təzyiqini sabit saxlamaqla yerinə yetirmək mümkün olur.",
      "Olduqca uyğun gəlməyən bir hərəkətdir. Nasosun təmirinin nə qədər vaxt aparacağı qeyri-müəyyəndir. Ona görə də təmir getdiyi vaxt ərzində bütün avadanlığın təzyiq altında qalması lazımsızdır.",
      "Bu, heç də ən yaxşı yol deyildir. Buna bir neçə səbəb göstərmək olar. Məsələn, əgər ikinci nasosun özündə və ya xəttlərdə bir problem olarsa, bu problem aşkar olununcaya və aradan qaldırılıncaya qədər keçən vaxt ərzində quyuya əlavə fluid paçkası düşə bilər.",
      "Qazmadan kənar şəxslərə hesablanmış cavabdır. Lay fluidinin quyudan kənarlaşdırılması, preventorun olmaması və ya ondan istifadəyə icazə verilmədiyi hallarda qəza tədbiri kimi yol verilə bilən təhlükəli bir əməliyyatdır.",
    ],
  },
  {
    question: "Əgər boğma zamanı məhlul şlanqı partlayarsa, nə etmək lazımdır?",
    options: [
      "Kəsici plaşkanı bağlamaq.",
      "Tərs dövrana hazırlaşmaq.",
      "Nasosu saxlamaq və qazma alətindəki təhlükəsizlik klapanını (kürəli, tam açılan) bağlamaq. Sonra ştuseri bağlamaq.",
    ],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 2,
    optionExplanations: [
      "Kəsici plaşkanın bağlanması böyük maddi itkilərə gətirib çıxara bilər. Əlavə olaraq qazma alətinin quyuda qalan hissəsi onun üzərində görülməsi zəruri olan işlərin aparılması üçün böyük çətinliklər törədər.",
      "Tərs dövran lazımsız bir hərəkət olardı.",
      "Aparıcı kvadratın təhlükəsizlik klapanının və ştuserin bağlanması mümkün qısa bir zaman ərzində quyunu tamamilə bağlı hala gətirir.",
    ],
  },
  {
    question: "Boğma zamanı ştuser xətti partlayarsa nə etmək lazımdır?",
    options: [
      "Əgər fluid paçkası başmağı keçmişsə boğmanı davam etdirmək.",
      "Nasosu saxlamaq və QB-nu kəsmək.",
      "Nasosları saxlamaq və ştuseri bağlamaq.",
      "Nasosları saxlamaq və ştuser xəttinin əsas siyirtməsini bağlamaq.",
    ],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 3,
    optionExplanations: [
      "Fluid paçkası başmağı keçmişsə belə, ştuser xətti partlamışsa təzyiqlərə nəzarət etmək mümkün olmayacaqdır.",
      "Bax Sual 2, cavab a.",
      "Ştuserin bağlanması ştuser xəttinin partlamış hissəsindən axını saxlamayacaqdır.",
      "Preventorun yan çıxış siyirtməsinin bağlanması ən qısa mümkün zaman ərzində quyunun bağlanmasını təmin edir.",
    ],
  },
  {
    question:
      "Məhlul/qaz separatorunun (MQS) içərisində təzyiqin artması nəyə görə təhlükəli ola bilər?",
    options: [
      "Qaz vibroələklər olan sahəyə keçə bilər.",
      "Bunun QB-nun təzyiqinə təsiri ola bilər.",
      "Bu, məhlul itkilərinin ehtimalını artıra bilər.",
      "Bu, qazın çıxış xətti ilə kənarlaşmasına imkan verər.",
    ],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 0,
    optionExplanations: [
      "Məhlul/Qaz separatorunun (MQS) funksiyası quyudan qayıdan məhlulu və qazı bir-birindən ayırmaqdır. Bu proses onun içərisində baş verir. Ayrılmadan sonra qaz çıxış xətti ilə yuxarıya-havaya qalxır, məhlul isə vibroələklərə istiqamətləndirilir. Həmin məhlul xəttinin üzərində 'maye tıxac' olmalıdır. 'Maye tıxac' U-şəkilli, və ya başqa formada boruda saxlanılan müəyyən məhlul sütunudur. Qazın vibroələklərə keçməsi üçün o, həmin məhlul sütununun hidrostatikasını dəf etməlidir. Bu, separatorun daxilində təzyiqin normadan artıq qalxması zamanı baş verə bilər.",
      "MQS dövran sistemində ştuserdən sonra gəlir. Buna görə də onun quyunun içərisindəki təzyiqlərə təsiri ola bilməz.",
      "Bax cavab b.",
      "Qazın ayrılması zamanı o, onsuz da çıxış xətti ilə havaya gedir.",
    ],
  },
  {
    question: "Boğma zamanı məhlul itkiləri adətən necə aşkar edilir?",
    options: [
      "Nasosun sürətinə (gediş/dəq) nəzarət etməklə.",
      "Aktiv məhlul çəninin səviyyəsinə nəzarət etməklə.",
      "Jolobda qayıdan axına nəzarət etməklə.",
      "Tal-bloka düşən yükə nəzarət etməklə.",
    ],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 1,
    optionExplanations: [
      "Əlaqəsiz müddəadır.",
      "Məhlul itkilərini birbaşa ya quyudan gələn axının miqdarını göstərən cihazdan, ya da aktiv məhlul çəninin səviyyəsindən aşkar etmək olur. Quyunun boğulması zamanı preventorlar bağlı olduğundan qayıdan axın normal yolu ilə ('jolob'la) getməyib, ştuserdən çıxır. Ona görə çənin səviyyəsinin dəyişməsi itkilərin aşkar olunmasının yeganə yoludur.",
      "Bax cavab b.",
      "Əlaqəsiz müddəadır.",
    ],
  },
  {
    question:
      "Qazmaçı metodu ilə boğmanın birinci dövrü zamanı nasosda sızma başlayır. Əgər bu zaman supervayzer QB-nun təzyiqini sabit saxlayarsa, QT (quyudibi təzyiq) necə dəyişər?",
    options: ["Artar", "Sabit qalar", "Azalar"],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 0,
    optionExplanations: [
      "Nasosda sızma baş verirsə bu, onun sürətinin azaldılması kimidir. Nasosun sürəti azaldıqda normal halda quyudibi təzyiqin sabit qalması üçün ştuser vasitəsilə HF-nın təzyiqini sabit saxlamaq lazımdır. Bu zaman nasosun təzyiqi düşməlidir. Əgər buna imkan verilməyibsə, deməli ştuser lazım olandan çox bağlanmışdır. Bu da o deməkdir ki, quyudibi təzyiq artmışdır.",
      "Cavab a-dan aydındır.",
      "Cavab a-dan aydındır.",
    ],
  },
  {
    question:
      "Əgər QB-nun içərisi tutulmuşsa və QBİT-i manometrdən götürmək olmursa, aşağıdakılardan hansıları hesablamaq olmaz? (İki cavab)",
    options: [
      "Başmaqdakı təzyiqi",
      "Lay təzyiqini",
      "İşçi məhlulun hidrostatik təzyiqini",
      "Layın yarılma təzyiqini",
      "Ağır məhlulun sıxlığını",
    ],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: [1, 4],
    optionExplanations: [
      "Başmaqdakı təzyiqi hesablamaq üçün QBİT yox, HFİT-dən istifadə olunur.",
      "Quyu bağlanan zaman lay təzyiqi (LT) QBİT ilə alətin içərisindəki hidrostatikanın cəminə bərabərdir. Alətin içərisindəki məhlulun sıxlığı məlum olduğundan QBİT-ni bu hidrostatika ilə toplayaraq lay təzyiqini tapırlar. Əgər QBİT məlum deyilsə boğma vərəqində istifadə olunan düsturların köməyilə lay təzyiqini hesablamaq olmaz.",
      "Hər hansı hidrostatik təzyiqi hesablamaq üçün ancaq verilmiş fluidin sıxlığı və hündürlüyü lazımdır. İzafi təzyiq hidrostatikanın hesablanması üçün lazım deyildir.",
      "Layın yarılma/sızma təzyiqi mühafizə kəməri buraxıldıqdan sonra, yarılma testi zamanı müəyyənləşdirilir. QBİT isə quyu işləyərək bağlandıqdan sonra müəyyən edilir. Ona görə də QBİT-nin layın yarılma təzyiqinin hesablanmasında heç bir rolu ola bilməz.",
      "Buradan quyunu boğmaq üçün lazım olan ağır məhlulun sıxlığını hesablamaq üçün lay təzyiqi lazımdır. Əgər QBİT məlum deyilsə boğma vərəqində istifadə olunan düsturların köməyilə ağır məhlulun sıxlığını hesablamaq olmaz.",
    ],
  },
  {
    question:
      "Quyu işləyərək bağlandıqdan sonra QB-nun və HF-nin təzyiqləri qalxmağa başlayır, amma stabilləşmədən əvvəl hər ikisi qəflətən düşür. Aşağıdakılardan hansı bunun ən ehtimallı səbəbidir?",
    options: [
      "Lay yarılmışdır.",
      "Qazma alətində yeyilmə baş vermişdir.",
      "Manometrlər sıradan çıxmışdır.",
      "Suxurlar uçaraq həlqəvi fəzanı bağlamışdır.",
      "Duzlu sudan ibarət olan lay fluidi quyuda miqrasiya etməkdədir.",
    ],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 0,
    optionExplanations: [
      "Əgər içərisində təzyiq olan qapalı sistemdə təzyiqin azalması müşahidə olunursa deməli sistemdə sızma var. Verilmiş halda sızma ya havaya (sualtı quyularda həm də suya), ya da laya ola bilər. Verilmiş cavablar arasında havaya sızma olmadığından yeganə düzgün cavab a olur.",
      "Əgər qazma alətində yeyilmə və ya deşik olsaydı onda hər iki təzyiqdə dəyişiklik ola bilərdi amma onların hər ikisi birdən azalmazdı.",
      "QBİT və HFİT-nin hər biri bir neçə manometrdən götürülə bilər. Bir neçə manometrin eyni zamanda sıradan çıxması isə olduqca az ehtimallı haldır.",
      "Əgər həlqəvi fəzada layın uçması baş versəydi onda HF-nin təzyiqi azala bilərdi amma QB-nin təzyiqi qalxmaqda davam etməli idi.",
      "Neft və qaz quyularında maye halında olan fluidin miqrasiyası hiss olunmaz dərəcədə yavaş-yavaş gedir. Ona görə də bu zaman kəsiyində onun təzyiqlərə təsiri ola bilməz. Amma hətta miqrasiya baş versəydi belə o, təzyiqləri azaltmalı yox, artırmalıydı.",
    ],
  },
  {
    question:
      "Ştuseri bağlayaraq QB-nun təzyiqini 150 psi qaldırmışlar (nasosun sürəti sabitdir). Başmağa düşən təzyiq necə dəyişər?",
    options: ["Artar", "Azalar", "Dəyişməz"],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 0,
    optionExplanations: [
      "Aşkardır. Ştuser bağlandıqda həlqəvi fəzada təzyiq artır. Bu təzyiq başmağa da ötürülür. Buna görə də başmağa düşən təzyiq artar.",
      "Səhvdir. Ştuser bağlandıqda başmağa düşən təzyiq azalmaz.",
      "Səhvdir. Ştuser bağlandıqda başmağa düşən təzyiq dəyişməz qalmaz.",
    ],
  },
  {
    question:
      "Ştuseri bağlayaraq QB-nun təzyiqini 150 psi qaldırmışlar (nasosun sürəti sabitdir). Quyudibi təzyiq necə dəyişər?",
    options: ["Artar", "Azalar", "Dəyişməz"],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 0,
    optionExplanations: [
      "Aşkardır. Ştuser bağlandıqda həlqəvi fəzada təzyiq artır. Bu təzyiq quyunun dibinə də ötürülür. Buna görə də quyudibi təzyiq artar.",
      "Səhvdir. Ştuser bağlandıqda quyudibi təzyiq azalmaz.",
      "Səhvdir. Ştuser bağlandıqda quyudibi təzyiq dəyişməz qalmaz.",
    ],
  },
  {
    question:
      "Ştuseri bağlayaraq QB-nun təzyiqini 150 psi qaldırmışlar (nasosun sürəti sabitdir). Ştuserin (HF-nın) təzyiqi necə dəyişər?",
    options: ["Artar", "Azalar", "Dəyişməz"],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 0,
    optionExplanations: [
      "Aşkardır. Ştuser bağlandıqda onun öz təzyiqi də artır. Çünki ştuserin bağlanması axını məhdudlaşdırır və bu da təzyiqin artmasına səbəb olur.",
      "Səhvdir. Ştuser bağlandıqda ştuserin təzyiqi azalmaz.",
      "Səhvdir. Ştuser bağlandıqda ştuserin təzyiqi dəyişməz qalmaz.",
    ],
  },
  {
    question:
      "QB-da yeyilmə getməkdədir. Bununla əlaqədar olaraq ştuseri bağlayırlar. Bunun QT-yə təsiri necə olacaqdır?",
    options: ["QT artacaq", "QT azalacaq", "QT dəyişməyəcək"],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 0,
    optionExplanations: [
      "QB-nun yeyilməsi zamanı quyudibi təzyiqin sabit qalması üçün nasosun təzyiqi düşməlidir (nəzərdə tutulur ki, onun sürəti sabitdir). Əgər operator ştuseri bağlayırsa, deməli o, nasosun təzyiqini sabit saxlamağa çalışır və eyni zamanda quyudibi təzyiqi artırır.",
      "Cavabdan aydındır.",
      "Cavabdan aydındır.",
    ],
  },
  {
    question: "Ştuserin yeyilməsini hansı əlamətə görə müəyyən etmək olar?",
    options: [
      "QB-nun təzyiqi qalxır, HF-nın təzyiqi dəyişmir.",
      "HF-nın təzyiqi qalxır, QB-nun təzyiqi dəyişmir.",
      "QB-nun və HF-nın təzyiqlərini sabit saxlamaq üçün ştuseri bağlamaq lazım gəlir.",
      "QB-nun və HF-nın təzyiqlərini sabit saxlamaq üçün ştuseri açmaq lazım gəlir.",
    ],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 2,
    optionExplanations: [
      "HF-nin təzyiqinin sabit qalması ilə QB-nin təzyiqinin artması müşahidə edildikdə bu, quyunun içində məhlulun yolunun tutulmasına (məsələn, baltanın gözünün tutulması və ya HF-nin uçmuş suxurlarla tutulması) dəlalət edə bilər.",
      "HF-nin təzyiqinin artması ilə QB-nin təzyiqinin sabit qalması ştuserin yeyilməsinə heç cür dəlalət edə bilməz. Boğmanın bəzi mərhələlərində bu ümumiyyətlə normal haldır. Məsələn, qaz paçkası qazmaçı metodu ilə yuyulursa, onda birinci dövr zamanı QB-nin təzyiqi sabit saxlanılır, HF-nin təzyiqi isə qazın genişlənməsi nəticəsində artır.",
      "Ştuser yeyildikdə həm QB-nun, həm HF-nın təzyiqləri, və nəticə olaraq quyudibi təzyiq düşür. Ona görə də quyudibi təzyiqi bərpa etmək üçün onu bir qədər bağlamaq lazım gəlir.",
      "Ştuseri açmaqla QB və HF-nin təzyiqlərinin sabitliyinin əldə edilməsi onun yeyilməsinin yox, tutulmasının əlamətidir.",
    ],
  },
  {
    question:
      "Boğma zamanı nasosun sürəti artırılarsa, quyudibi təzyiqi sabit saxlamaq üçün nə etmək lazımdır?",
    options: [
      "HF-nın təzyiqinin artmasına imkan vermək lazımdır.",
      "HF-nın təzyiqinin azalmasına imkan vermək lazımdır.",
      "HF-nın təzyiqini sabit saxlamaq lazımdır.",
    ],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 2,
    optionExplanations: [
      "Cavabdan aydındır.",
      "Cavabdan aydındır.",
      "Qəbul olunmuşdur ki, yerüstü quyuların/quru quyularının boğulması zamanı HF-da hidrodinamik müqavimət yoxdur (sıfra bərabərdir). Ona görə də nasosun sürətinin qısa zaman ərzində dəyişməsi zamanı HF-nın təzyiqinin sabit saxlanması quyudibi təzyiqin sabit saxlanmasını təmin edəcəkdir. QB-nun təzyiqi isə nasosun sürəti artdıqda artmalı, azaldıqda isə azalmalıdır.",
    ],
  },
  {
    question:
      "Ştuserin içərisinin tutulduğunu hansı əlamətə görə müəyyən etmək olar?",
    options: [
      "QB-nun təzyiqi düşür, HF-nın təzyiqi sabit qalır.",
      "Dövran təzyiqlərini lazımi səviyyədə saxlamaq üçün ştuseri tədricən açmaq lazım gəlir.",
      "HF-nın təzyiqi düşür, QB-nun təzyiqi dəyişmir.",
      "Dövran təzyiqlərini lazımi səviyyədə saxlamaq üçün ştuseri tədricən bağlamaq lazım gəlir.",
    ],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 1,
    optionExplanations: [
      "Belə əlamət, məsələn QB-nun yeyilməsi zamanı görünə bilər.",
      "Ştuser tutulduqda həm QB-nun təzyiqi, həm HF-nın təzyiqi, və nəticə olaraq quyudibi təzyiq artır. Ona görə də quyudibi təzyiqi bərpa etmək üçün onu bir qədər açmaq lazım gəlir.",
      "QB-nun təzyiqinin sabit qalması ilə HF-nin təzyiqinin düşməsi müəyyən mərhələdə normal hal ola bilər. Məsələn, ağır məhlulun HF ilə yuxarı getdiyi zaman. Amma bu, ştuserin tutulmasına dəlalət edə bilməz.",
      "Bu ştuserin yeyilməsinin əlamətidir.",
    ],
  },
  {
    question:
      "QB-da yeyilmə getməkdədir. Ştuseri bağlayırlar ki, QB-nun təzyiqini sabit saxlasınlar. Bu zaman QT necə dəyişir?",
    options: ["Azalır.", "Sabit qalır.", "Artır."],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 2,
    optionExplanations: [
      "Düzgün cavabdan aydındır.",
      "Düzgün cavabdan aydındır.",
      "QB-nun yeyilməsi zamanı HF-nın təzyiqinə nəzarət etmək lazımdır. Bu zaman təbii ki, alətin təzyiqi düşəcəkdir. O, əvvəlki qiymətinə qaytarılıbsa, deməli ştuser lazım olandan artıq bağlanmışdır.",
    ],
  },
  {
    question: "QB-nun yeyilməsi aşağıdakılardan hansına təsir edir?",
    options: [
      "MQİT - ə.",
      "Boğma sürətində nasosun təzyiqinə.",
      "Layın yarılma təzyiqinə.",
      "QT-ə.",
    ],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 1,
    optionExplanations: [
      "Yuxarıda qeyd edildiyi kimi, layın yarılma təzyiqi və maksimal quyuağzı izafi təzyiq (MQİT) mühafizə kəməri buraxıldıqdan sonra yarılma testi zamanı müəyyən edilir. Bu parametrlər ümumiyyətlə qazma işləri ilə deyil, təbii faktorlarla müəyyən edilir.",
      "Yuxarıdakı tapşırıqlardan aydındır. QB-nun yeyilməsi boğma sürətində nasosun təzyiqinə təsir edir.",
      "Yuxarıda qeyd edildiyi kimi, layın yarılma təzyiqi və maksimal quyuağzı izafi təzyiq (MQİT) mühafizə kəməri buraxıldıqdan sonra yarılma testi zamanı müəyyən edilir. Bu parametrlər ümumiyyətlə qazma işləri ilə deyil, təbii faktorlarla müəyyən edilir.",
      "Əgər ştuserə toxunulmazsa, QB-nun yeyilməsi QT-ə təsir etməyəcəkdir.",
    ],
  },
  {
    question:
      "Quyu aşağıdakı təzyiqlərlə bağlanmışdır: HFİT 0 psi, QBİT 435 psi. Ştuseri açaraq HF-nı yoxlamışlar. Oradan axın gəlmir. HFİT-in sıfır oxunmasının səbəbi aşağıdakılardan hansı ola bilər?",
    options: [
      "Svab baş vermişdir.",
      "Suxurlar uçaraq HF-nı bağlamışdır.",
      "Başmaqda lay cırılmışdır.",
      "QB-su açılmışdır.",
      "Ştuser təzyiqinin manometri düzgün işləmir.",
    ],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 1,
    optionExplanations: [
      "Svab qaldırma zamanı baş verə bilən hadisədir, amma məsələnin qoyuluşunda bu ifadə edilməyib. Digər tərəfdən, hətta quyu svab nəticəsində işləyərək bağlanmış olsa idi belə, bu iki təzyiq bərabər olmalı idi.",
      "HF-nın təzyiqinin manometrinin sıfır göstərməsi o deməkdir ki, ya orada təzyiq həqiqətən yoxdur, ya da təzyiq var, amma manometrlər sıradan çıxıb. Sualda bunun aydın göstəricisi vardır: deyilir ki, ştuser açılmış və oradan axının olmaması müşahidə edilmişdir. Yəni HF-da təzyiqin olmaması müəyyənləşdirilmişdir. Belə olan halda verilən cavablardan ancaq b doğru olur.",
      "Başmağın yarılması zamanı hər iki təzyiq müəyyən qədər düşməliydi.",
      "Qazma alətində borular bir-birindən açılsaydı belə, HF-da təzyiq sıfra düşməməliydi.",
      "Əgər HF-da təzyiq olsaydı, ştuserin (HF-nın) təzyiqinin manometri sıradan çıxmış olardı. Amma tapşırığın şərtində aşkar deyilir ki, ştuser açılaraq həlqəvi fəza yoxlanmış və orada təzyiqin olmadığı müəyyən edilmişdir.",
    ],
  },
  {
    question:
      "Boğma zamanı müəyyən edilmişdir ki, yüngül/nisbi məhlul itkisi gedir. Laya olan təzyiqi azaltmaq üçün aşağıdakılardan hansını yerinə yetirmək lazımdır?",
    options: [
      "Ağır məhlulun özlülüyünü azaltmaq.",
      "Nasosun sürətini azaltmaq və ya sement nasoslarından istifadə etməklə (onların məhsuldarlığı aşağıdır) quyudibi təzyiqi sabit və lay təzyiqindən böyük olmaqla, ona mümkün qədər yaxın saxlamaq.",
      "Dövranı saxlayaraq quyunu bağlamaq. Volumetrik metodla quyudibi təzyiqə nəzarət etməklə fluidin miqrasiya yolu ilə səthə çıxmasına imkan yaratmaq.",
    ],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 1,
    optionExplanations: [
      "Doğrudur ki, hidrodinamik müqavimət məhlulun özlülüyündən (qatılığından) asılıdır. Amma sualın qoyuluşundan aydındır ki, boğma prosesi artıq getməkdədir. Bu momentdə məhlulun özlülüyünün azaldılması və onun quyuya vurulması çox vaxt aparacaq və o vaxta qədər əhəmiyyətli itkilər baş vermiş olacaqdır.",
      "Yuxarıda deyilmişdi ki, yerüstü (quru) quyularda boğma zamanı HF-da hidrodinamik itkilərin sıfra bərabər olduğu qəbul edilmişdir. Amma həqiqətdə orada az da olsa təzyiq itkisi vardır. Bu təzyiq itkisi təxminən nasosun sürətinin kvadratı ilə düz mütənasibdir. Ona görə də başqa tədbirlər mümkün olmadıqda nasosun sürətini azaltmaqla, və ya daha az məhsuldar nasosdan istifadə etməklə laya göstərilən təzyiqi azaltmağa çalışmaq olar.",
      "Burada da bir neçə aspektə baxmaq lazımdır. 1) Kontekstdən aydındır ki, boğma dövran tələb edən (məs., Qazmaçı və G/A) metodlardan biri ilə aparılır. Volumetrik metod yalnız lay fluidinin qaz olduğu hallarda tətbiq edilə bilər. Burada isə bunun heç bir göstəricisi yoxdur. 2) Məlumdur ki, ancaq qaz fraksiyası miqrasiya edə bilir. Burada isə fluidin qaz, maye və ya qarışıq olduğu məlum deyildir. Ona görə də ümumiyyətlə bu halda volumetrik metodun tətbiqindən danışmaq olmaz. 3) Boğma zamanı nisbi itkilər mümkündür və onlar kritik həddə çatmayınca dövranı tam saxlamağa lüzum yoxdur.",
    ],
  },
  {
    question:
      "Boğma zamanı baltanın gözü tutulur. Heç bir tədbir görülməzsə QT necə dəyişər?",
    options: ["Artar.", "Azalar.", "Dəyişməz."],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 2,
    optionExplanations: [
      "Düzgün cavabdan aydındır.",
      "Düzgün cavabdan aydındır.",
      "Baltanın gözünün tutulması HF-dakı hidrodinamik itkilərə təsir etmir və ona görə də nə quyudibi təzyiqə, nə də ştuserin təzyiqinə təsir edir. Bu səbəbdən heç bir hərəkət edilməzsə (ştuserə toxunulmazsa) quyudibi təzyiq dəyişməz.",
    ],
  },
  {
    question: "Ştuserin yeyilməsini hansı əlamətə görə müəyyən etmək olar?",
    options: [
      "QB-nun və HF-nın təzyiqləri (hər ikisi) düşür.",
      "HF-nın təzyiqi artır, QB-nun təzyiqi isə dəyişmir.",
      "QB-nun və HF-nın təzyiqləri (hər ikisi) qalxır.",
      "QB-nun təzyiqi artır, amma HF-nın təzyiqi dəyişmir.",
    ],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 0,
    optionExplanations: [
      "Ştuser yeyildikdə həm QB-nun, həm HF-nın təzyiqləri, və nəticə olaraq quyudibi təzyiq düşür. Ona görə də quyudibi təzyiqi bərpa etmək üçün onu bir qədər bağlamaq lazım gəlir.",
      "HF-nin təzyiqinin artması ilə QB-nin təzyiqinin sabit qalması ştuserin yeyilməsinə heç cür dəlalət edə bilməz. Boğmanın bəzi mərhələlərində bu ümumiyyətlə normal haldır.",
      "İzahlar üçün Sual 11-ə bax.",
      "HF-nin təzyiqinin sabit qalması ilə QB-nin təzyiqinin artması müşahidə edildikdə bu, quyunun içində məhlulun yolunun tutulmasına (məsələn, baltanın gözünün tutulması və ya HF-nin uçmuş suxurlarla tutulması) dəlalət edə bilər.",
    ],
  },
  {
    question:
      "Quyu 35 gediş/dəq sürətilə boğulur. Nasosun təzyiqi = 700 psi, HF-nın təzyiqi = 1000 psi. HF-nın bu təzyiqini sabit saxlamaqla nasosun sürəti 25 gediş/dəq-yə qədər azaldılır. Bunun quyudibi təzyiqə təsiri necə olacaqdır?",
    options: [
      "Quyudibi təzyiq azalacaqdır",
      "Quyudibi təzyiq dəyişməyəcəkdir",
      "Quyudibi təzyiq artacaqdır",
    ],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 1,
    optionExplanations: [
      "Düzgün cavabdan aydındır.",
      "Əvvəllər qeyd olunmuşdu ki, HF-da hidrodinamik müqavimət nəzərə alınmazsa, nasosun sürətini dəyişərkən quyudibi təzyiqi sabit saxlamaq üçün onun (ştuserin) təzyiqini sabit saxlamaq lazımdır.",
      "Düzgün cavabdan aydındır.",
    ],
  },
  {
    question:
      "Boğma əməliyyatı zamanı, fluid paçkasının hələ də açıq lülədə olduğu vaxt HF-nın təzyiqi HFMİT-yə çatır. Nə etmək lazımdır?",
    options: [
      "Ştuseri açaraq HF-nın təzyiqinin HFMİT-ni aşmasına imkan verməmək.",
      "Quyuda mənfi balans yaratmamaq şərtilə bütün əlavə təzyiqləri aradan qaldırmaq.",
      "Alətin içərisinə mümkün qədər ağır məhlul vurmağa başlamaq.",
    ],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 1,
    optionExplanations: [
      "Ştuserin açılması HF-nın təzyiqinin azalması ilə bərabər quyudibi təzyiqin də düşməsinə və quyuya əlavə lay fluidinin düşməsinə səbəb olacaqdır. Bu isə az sonra orada təzyiqin daha da qalxmasına gətirib çıxaracaqdır. Beləliklə ştuserin açılması yekun hesabda HF-da təzyiqin azalmasına yox, artmasına səbəb olacaqdır.",
      "Bu situasiyada HF-nın təzyiqinin mümkün qədər azaldılması bir zərurətdir. Amma bu ifadə ümumidir və konkret tədbirlər barədə məlumat vermir. Konkret tədbirlərə nümunə kimi nasosun sürətinin, və ya ehtiyat kimi saxlanılan müsbət balansın azaldılmasını göstərmək olar.",
      "Lazımsız və təhlükəli hərəkətdir. Quyuya daha ağır məhlulun vurulması sonda onsuz da yarılmaqda olan laya daha artıq təzyiq verə bilər.",
    ],
  },
  {
    question:
      "Quyunun boğulması zamanı aşağıdakı hərəkətlərin quyudibi təzyiqə təsiri necə olacaqdır? QB-nun təzyiqi sabit saxlanılmaqla nasosun sürəti 20 gediş/dəq-dən 30 gediş/dəq-yə qədər artırılmışdır:",
    options: ["Artar", "Azalar", "Dəyişməz"],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 1,
    optionExplanations: [
      "Səhvdir. Bu halda QB-nun təzyiqi artmalıydı. Əgər buna imkan verməyiblərsə, deməli ştuseri lazım olandan daha çox açıblar və quyudibi təzyiqi azaldıblar.",
      "Bu halda QB-nun təzyiqi artmalıydı. Əgər buna imkan verməyiblərsə, deməli ştuseri lazım olandan daha çox açıblar və quyudibi təzyiqi azaldıblar.",
      "Səhvdir. Nasosun sürəti artdıqda QB-nun təzyiqi artmalıdır. Əgər sabit saxlanılıbsa, quyudibi təzyiq dəyişməz qalmaz.",
    ],
  },
  {
    question:
      "Quyunun boğulması zamanı aşağıdakı hərəkətlərin quyudibi təzyiqə təsiri necə olacaqdır? Ağır məhlul alətin içərisilə aşağı vurularkən QB-nun təzyiqi sabit saxlanılmışdır:",
    options: ["Artar", "Azalar", "Dəyişməz"],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 0,
    optionExplanations: [
      "Ağır məhlul alətin içərisi ilə aşağı getdiyi zaman hidrostatika artdığı üçün nasosun təzyiqi azalmalı idi. Əgər buna imkan verməyiblərsə, deməli ştuseri lazım olandan çox bağlayıblar və quyudibi təzyiqi artırıblar.",
      "Səhvdir. Ağır məhlul alətin içərisi ilə aşağı getdiyi zaman hidrostatika artdığı üçün nasosun təzyiqi azalmalı idi. Əgər buna imkan verməyiblərsə, deməli ştuseri lazım olandan çox bağlayıblar və quyudibi təzyiqi artırıblar.",
      "Səhvdir. Ağır məhlul alətin içərisi ilə aşağı getdiyi zaman hidrostatika artır. Bu səbəbdən quyudibi təzyiq dəyişməz qalmaz.",
    ],
  },
  {
    question:
      "Üfüqi quyu işləyir. Preventor bağlanır. HFİT = QBİT. Fluid quyudan qazmaçı metodu ilə yuyulur. Fluid paçkası üfüqi hissədən nisbətən şaquli hissəyə keçən zaman HF-nın təzyiqi qəflətən artır. Niyə?",
    options: [
      "Dövranın ekvivalent sıxlığı üfüqi hissədə şaquli hissəyə nisbətən dəfələrlə çoxdur.",
      "Ona görə ki, ağır məhlul boğmanın başlanğıcından vurulmamışdır.",
      "Qazmaçı metodundan istifadə olunduqda bu, bütün üfüqi və şaquli quyular üçün normal haldır.",
      "Fluid şaquli hissəyə çıxdıqda HF-dakı hidrostatika qəflətən dəyişir.",
    ],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 3,
    optionExplanations: [
      "HF-da hidrodinamik itkilər quyunun üfüqi və ya şaquli olmasından asılı deyildir.",
      "Məsələnin qoyuluşundan görünür ki, söhbət qazmaçı metodunun birinci dövründən gedir. Bu mərhələdə isə ağır məhlulun quyuya vurulması ümumiyyətlə nəzərdə tutulmur.",
      "Qazmaçı metodunun birinci dövrü zamanı HF-da təzyiqin qalxması müşahidə edilə bilər, amma həmişə yox. Bu o vaxt olur ki, lay fluidində qaz fraksiyası mövcuddur. Əgər fluid mayedirsə artım müşahidə edilməməlidir.",
      "Məlumdur ki, quyu bağlanan zaman (normal qazma əməliyyatları zamanı) QBİT və HFİT arasında fərq ona görə yaranır ki, lay fluidi HF-ya düşərək orada müəyyən hündürlüyü götürür. Bu hündürlük çox olduqca təzyiqlər arasındakı fərq də çox olur. Əgər söhbət üfüqi quyudan gedirsə və fluid üfüqi hissədədirsə onun tuta biləcəyi hündürlük həmin hissədə quyunun diametri ilə məhdudlaşır. Bu isə çox kiçik bir məsafədir və ona görə də ya təzyiqlər fərqində özünü heç büruzə vermir, ya da cüzi fərqə səbəb olur. Amma dövran zamanı fluid daha şaquli hissəyə keçdikcə tutduğu hündürlük sürətlə artır. Bu da HF-nın təzyiqinin sürətlə artmasına səbəb olur. Qəbul edirik ki, lay fluidinin sıxlığı məhlulun sıxlığından azdır.",
    ],
  },
  {
    question:
      "Boğma zamanı nasosun sürəti quyudibi təzyiqi sabit saxlamaqla artırılmışdır. Bu zaman nasosun təzyiqi necə dəyişmişdir?",
    options: ["Artmışdır.", "Dəyişməmişdir.", "Azalmışdır."],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 0,
    optionExplanations: [
      "Nasosun sürəti artdıqda hidrodinamik itkilər artır. Quyudibi təzyiqi sabit saxlamaq üçün ştuser vasitəsilə tənzimləmə aparılır, lakin nasosun özü daha çox təzyiq yaratmalı olur. Buna görə də nasosun təzyiqi artmışdır.",
      "Nasosun sürəti dəyişdikdə onun təzyiqi də dəyişir. Sürət artdıqda təzyiq artır, azaldıqda isə azalır. Buna görə də təzyiq dəyişməz qala bilməz.",
      "Nasosun sürəti artdıqda onun təzyiqi azalmaz, əksinə artar. Çünki daha yüksək sürətdə mayenin hərəkətinə qarşı müqavimət daha çox olur.",
    ],
  },
  {
    question:
      "Boğma zamanı supervayzer görür ki, həm QB-nun, həm də HF-nın təzyiqi tədricən azalır. O, ştuseri bağlamaqla, QB-nun təzyiqini əvvəlki qiymətinə qaytarır. Bu, quyudibi təzyiqə necə təsir edəcəkdir?",
    options: ["Azalacaq.", "Əvvəlki qiymətinə qayıdacaq.", "Dəyişməyəcək."],
    category: "Yerüstü quyular. Boğma zamanı problemlər",
    correctIndex: 1,
    optionExplanations: [
      "Ştuser bağlanaraq QB-nun təzyiqi əvvəlki qiymətinə qaytarıldıqda quyudibi təzyiq əvvəlki qiymətinə qayıdacaqdır. Çünki QB-nun təzyiqi ilə quyudibi təzyiq arasında birbaşa əlaqə vardır.",
      "Ştuser bağlanaraq QB-nun təzyiqi əvvəlki qiymətinə qaytarıldıqda quyudibi təzyiq də əvvəlki qiymətinə qayıdacaqdır. Çünki bu hərəkət əvvəlki təzyiq balansını bərpa edir.",
      "Ştuserin bağlanması təzyiqlərə təsir edir, buna görə də quyudibi təzyiq dəyişməz qala bilməz.",
    ],
  },
  {
    question:
      "Preventor stansiyasının verilmiş sxeminə görə avadanlıqların nömrələrini qeyd edin:",
    category: "Yerüstü quyular. Avadanlıq",
    questionType: "diagram-labeling",
    image: "images/image20.png",
    items: [
      { id: 1, label: "Elektrik nasosu", correctAnswer: "10" },
      { id: 2, label: "Akkumulyatorun buraxıcı klapanı", correctAnswer: "18" },
      {
        id: 3,
        label: "Elektrik nasosunun birtərəfli klapanı",
        correctAnswer: "15",
      },
      {
        id: 4,
        label: "Manifold təzyiqinin tənzimləyicisi (requlyatoru)",
        correctAnswer: "20",
      },
      {
        id: 5,
        label: "Akkumulyatorların ayırıcı siyirtməsi",
        correctAnswer: "16",
      },
      {
        id: 6,
        label: "Təzyiq sensorları (ötürücüləri)",
        correctAnswer: "31, 32, 33",
      },
      { id: 7, label: "Akkumulyatorlar (balonlar)", correctAnswer: "17" },
      {
        id: 8,
        label: "Universal preventorun təzyiqinin tənzimləyicisi",
        correctAnswer: "27",
      },
      { id: 9, label: "3 vəziyyətli 4 yollu klapanlar", correctAnswer: "22" },
      { id: 10, label: "Pnevmatik nasos", correctAnswer: "6" },
      {
        id: 11,
        label: "Akkumulyatorun təzyiqinin manometri",
        correctAnswer: "28",
      },
      {
        id: 12,
        label: "Universal preventorun təzyiqinin manometri",
        correctAnswer: "30",
      },
      { id: 13, label: "Manifold təzyiqinin manometri", correctAnswer: "29" },
      {
        id: 14,
        label: "Elektrik nasosunun qoşma/ayırma relesi (kontakt manometri)",
        correctAnswer: "11",
      },
      {
        id: 15,
        label: "Pnevmatik nasosun qoşma/ayırma relesi (kontakt manometri)",
        correctAnswer: "4",
      },
      { id: 16, label: "Baypas klapan", correctAnswer: "23" },
      { id: 17, label: "Stansiya/Panel çeviricisi", correctAnswer: "26" },
    ],
  },
  {
    question:
      "Qazmaçının distansion panelinin verilmiş sxemi əsasında: Dörd manometrdə normal təzyiq nə qədər olmalıdır?",
    category: "Yerüstü quyular. Avadanlıq",
    questionType: "diagram-labeling",
    image: "images/image21.png",
    items: [
      { id: 1, label: "No 1 (akkumulyator(psi))", correctAnswer: "3000" },
      { id: 2, label: "No 2 (hava(psi))", correctAnswer: "90-130" },
      { id: 3, label: "No 3 (manifold(psi))", correctAnswer: "1500" },
      { id: 4, label: "No 4 (universal(psi))", correctAnswer: "600-1500" },
    ],
  },
  {
    question:
      "Qazmaçının distansion panelinin verilmiş sxemi əsasında: Əgər No 2 sıfır göstərirsə, onda aşağıdakılardan hansı doğrudur?",
    category: "Yerüstü quyular. Avadanlıq",
    image: "images/image21.png",
    options: [
      "Universal preventoru bu paneldən bağlamaq olar.",
      "Bu paneldən drossel və boğma xəttlərinin hidravlik əsas siyirtmələrini (HCR) açıb-bağlamaq olar.",
      "Preventorun heç bir funksiyası bu paneldən yerinə yetirilə bilməz.",
      "Bu paneldən preventorun bütün funksiyalarını açıb-bağlamaq olar.",
    ],
    correctIndex: 2,
    optionExplanations: [
      "Səhvdir — panel pnevmatikdir, hava təzyiqi (No 2) sıfırdırsa, heç bir funksiya işləməz.",
      "Səhvdir — panel pnevmatikdir, hava təzyiqi (No 2) sıfırdırsa, heç bir funksiya işləməz.",
      "Düzgün cavabdır. Bu, pnevmatik distansion panel olduğu üçün bütün funksiyalar ancaq buruğun hava sistemində təzyiq olduqda işləyə bilir. İki nömrəli manometr həmin təzyiqi göstərir. Burada təzyiq yoxdursa, bu paneldən heç bir funksiyanı yerinə yetirmək olmaz.",
      "Səhvdir — panel pnevmatikdir, hava təzyiqi (No 2) sıfırdırsa, heç bir funksiya işləməz.",
    ],
  },
  {
    question:
      "Qazmaçının distansion panelinin verilmiş sxemi əsasında: Universal preventor bağlandıqda hansı iki manometrdə təzyiqlərin düşməsi gözlənilir?",
    category: "Yerüstü quyular. Avadanlıq",
    image: "images/image21.png",
    options: ["1 & 2", "2 & 4", "3 & 4", "1 & 4", "3 & 2"],
    correctIndex: 3,
    optionExplanations: [
      "1 nömrəli manometrdə təzyiq düşməlidir, amma 2 nömrəli manometrdə (qurğunun hava sistemində) təzyiq düşməməlidir. Buna səbəb odur ki, paneldən istifadə zamanı sərf olunan hava buruq sistemindəki havanın həcminin olduqca az bir hissəsini təşkil edir.",
      "Yenə də 2 nömrəli manometrdə təzyiq düşməməlidir.",
      "3 nömrəli manometrdə təzyiq düşməməlidir.",
      "Hər hansı funksiya yerinə yetirilərsə maye sərf olunur və bu maye akkumulyatordan götürülür. Ona görə də akkumulyatorun təzyiqi düşməlidir (manometr nömrə 1). Bu sualda universal preventor bağlandığı üçün universal preventorun xəttində də təzyiq düşməlidir (manometr nömrə 4).",
      "Nə 3, nə də 2 nömrəli manometrdə təzyiq düşməməlidir.",
    ],
  },
  {
    question:
      "Balonlarda hidravlik fluidin təzyiq altında saxlanmasının səbəbləri hansılardır? (İki cavab)",
    options: [
      "Preventorun bağlanma vaxtının tezləşdirilməsi (qısaldılması).",
      "Enerji mənbəyinin sıradan çıxdığı hallarda preventorun bağlanmasının təmin edilməsi.",
      "Hidravlik mayenin saxlanması.",
      "Distansion drosselin (ştuserin) işlədilməsi.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: [0, 1],
    optionExplanations: [
      "Düzgün cavabdır. Əgər hidravlik maye akkumulyator balonlarında hazır saxlanmasaydı, lazım olduqda nasosların işə salınaraq təzyiq yığmaları bir qədər vaxt götürərdi ki, bu da quyunun bağlanmasını gecikdirərdi.",
      "Düzgün cavabdır. Enerji mənbəyinin sıradan çıxdığı hallarda belə preventorun bağlanmasını təmin etmək üçün balonlarda təzyiq altında hidravlik fluid saxlanılır.",
      "Hidravlik mayeni elə adi qablarda, təzyiqsiz də saxlamaq olardı.",
      "Distansion ştuser bu təzyiqlə idarə olunmur.",
    ],
  },
  {
    question:
      "Azot - akkumulyatorların ilkin doldurulması/yüklənməsi üçün istifadə olunan qazdır.",
    options: ["Düzdür", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 0,
    optionExplanations: [
      "Düzgün cavab: Düzdür. Azot nisbətən inert qaz olduğuna (yanmadığına) görə akkumulyatorların ilkin yüklənməsi üçün istifadə edilir.",
      "Səhvdir. Azot akkumulyatorların ilkin doldurulması üçün istifadə olunan qazdır, çünki o, inertdir və yanmır.",
    ],
  },
  {
    question:
      "API (ANİ = Amerika Neft İnstitutu) RP53 normativlərinə görə ilkin yükləmə təzyiqi 1000 psi, minimum işçi təzyiq 1200 psi, maksimum işçi təzyiq isə 3000 psi – dır. Bir 10 qalonluq balondan neçə qalon faydalı maye götürmək olar?",
    options: ["3,3 qalon", "5,0 qalon", "8,3 qalon", "10,0 qalon"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Bu, Boyl qanununa görə 3000 psi təzyiqdə qazın tutduğu həcmdir: 1000 × 10 / 3000 = 3,3 qalon.",
      "Düzgün cavab: 5,0 qalon. Aşağıdakı şəklə baxaq \n[image9.png]\n. Tutaq ki, balonun həcmi 10 qalondur. Azotla ilkin yükləmə zamanı balonda işçi (hidravlik) maye yoxdur və onun təzyiqi 1000 psi – dır. Fluidlə tam yükləndikdə onun təzyiqi 3000 psi-ya çatır. Boyl qanununa görə akkumulyator balonunda qazın hansı həcmi tutduğunu tapmaq olar: 1000 x 10 / 3000 = 3,3 qalon. API normativlərinə görə bu balondan mayeni onun təzyiqi 1200 psi-ya düşüncəyə qədər götürmək olar. Yenə də Boyl qanununa görə bu təzyiqdə balondakı qazın həcmini hesablamaq olar: 1000 x 10 / 1200 = 8,3 qalon. Buradan belə çıxır ki, təzyiq 3000 psi-dan 1200 psi-ya düşüncə qazın həcmi 5 qalon artmışdır. Bu isə o deməkdir ki, balondan 5 qalon maye götürülmüşdür. Buna faydalı maye deyilir. Yuxarıdakıları bir ifadə ilə yazsaq alarıq: 1000 x 10/1200 - 1000 x 10/3000 = 5 qalon.",
      "Bu, Boyl qanununa görə 1200 psi təzyiqdə qazın tutduğu həcmdir: 1000 × 10 / 1200 = 8,3 qalon.",
      "Bu, balonun tam həcmidir, faydalı maye deyil.",
    ],
  },
  {
    question:
      "API (ANİ = Amerika Neft İnstitutu) RP53 normativlərinə görə ilkin yükləmə təzyiqi 1000 psi, minimum işçi təzyiq 1200 psi, maksimum işçi təzyiq isə 3000 psi – dır. Balonun həcmi 25 qalon olarsa, neçə qalon faydalı maye götürmək olar?",
    options: ["8,3 qalon", "12,5 qalon", "20,8 qalon", "25,0 qalon"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "Düzgün cavab: 12,5 qalon. \n[image9.png]\nYuxarıdakı tapşırıqdakı qeydə nəzər salsaq, dərhal deyə bilərik ki, bu balondan 12,5 qalon faydalı maye götürmək olar. Hesablama yenə də oxşardır: 1000 x 25/1200 - 1000 x 25/3000 = 20,8 - 8,3 = 12,5 qalon. Burada onu yadda saxlamaq olar ki, hər hansı tutumlu balondan API normativlərinə görə ancaq onun həcminin yarısı qədər faydalı maye götürmək olar. 25 qalonluq balon üçün bu 12,5 qalon edir.",
      "Bu, 1200 psi təzyiqdə qazın tutduğu həcmdir: 1000 × 25 / 1200 = 20,8 qalon.",
      "Bu, balonun tam həcmidir, faydalı maye deyil.",
    ],
  },
  {
    question:
      "3000 psi-lıq sistemdə 24 ədəd 10 qalonluq balon vardır. API normativlərinə görə bu sistemdən nə qədər faydalı maye götürmək olar. (Maksimal təzyiq 3000 psi, minimal təzyiq isə 1200 psi –dır).",
    options: ["240 qalon.", "480 qalon.", "120 qalon.", "100 qalon."],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 2,
    optionExplanations: [
      "Bu, balonların ümumi həcmidir (24 × 10 = 240), faydalı maye deyil.",
      "Səhv hesablamanın nəticəsidir.",
      "Tapşırıq 4-də hesabladıq ki, bir ədəd 10 qalonluq balondan götürülə bilən faydalı mayenin həcmi 5 qalondur. Ona görə 24 ədəd belə balondan götürülə bilən mayenin miqdarı 24 × 5 = 120 qalon olar.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Qazma zamanı 3 vəziyyətli 4 yollu klapanlar hansı vəziyyətdə olmalıdır?",
    options: ["Açıq", "Bağlı", "Açıq və ya bağlı"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 2,
    optionExplanations: [
      "Düzgün cavabdan aydındır. Qəbul olunmuş qaydalara görə qazma zamanı 3 vəziyyətli 4 yollu klapanlar onların aid olduğu avadanlıqdan asılı olaraq ya açıq, ya da bağlı olmalıdır. Onların heç biri neytral vəziyyətdə olmamalıdır.",
      "Düzgün cavabdan aydındır. Qəbul olunmuş qaydalara görə qazma zamanı 3 vəziyyətli 4 yollu klapanlar onların aid olduğu avadanlıqdan asılı olaraq ya açıq, ya da bağlı olmalıdır. Onların heç biri neytral vəziyyətdə olmamalıdır.",
      "Qəbul olunmuş qaydalara görə qazma zamanı 3 vəziyyətli 4 yollu klapanlar onların aid olduğu avadanlıqdan asılı olaraq ya açıq, ya da bağlı olmalıdır. Məsələn, əgər bu klapanlar preventorları açıb-bağlayırsa, onda onlar açıq vəziyyətdə, yan çıxış siyirtmələrini (əsas siyirtmələri) idarə edirsə, bağlı vəziyyətdə olmalıdır. Onların heç biri neytral vəziyyətdə olmamalıdır.",
    ],
  },
  {
    question:
      "Distansion paneldəki (Yüksək/Aşağı) baypas klapan açıldıqda akkumulyatorun təzyiqini aşağıdakılardan hansına verir (yerüstü preventor).",
    options: [
      "Ancaq plaşkalara.",
      "Ancaq universal preventora.",
      "Bütün funksiyalara.",
      "Plaşkalara və preventorun yan hidravlik siyirtmələrinə (HCR).",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 3,
    optionExplanations: [
      "Cavab tam deyildir: manifold təzyiqi ilə plaşkadan başqa, əsas hidravlik siyirtmələr də idarə olunur.",
      "Universal preventor ümumiyyətlə başqa təzyiqlə (universal preventorun təzyiqi ilə) idarə olunur.",
      "Yuxarıdakı cavablardan aydındır.",
      "Preventor stansiyasının sxeminə görə baypas klapan açıldıqda akkumulyatorda olan təzyiqi manifolda verir. Plaşkalar və əsas hidravlik siyirtmələr (preventorun yan çıxış siyirtmələri) idarəetmə təzyiqlərini manifolddan götürür.",
    ],
  },
  {
    question:
      "Akkumulyator stansiyasındakı 'Stansiya/Panel' (və ya 'Stansiya/Distansion') çeviricisi 'Stansiya' vəziyyətinə qoyulduqda aşağıdakılardan hansını yerinə yetirməyə imkan verir.",
    options: [
      "Universal preventorun təzyiqini distansion paneldən dəyişməyə.",
      "Manifoldun təzyiqini stansiyadan dəyişməyə.",
      "Manifoldun təzyiqini distansion paneldən dəyişməyə.",
      "Universal preventorun təzyiqini stansiyadan dəyişməyə.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 3,
    optionExplanations: [
      "Cavab d-yə bax.",
      "Bu çeviricinin manifold təzyiqinə ümumiyyətlə aidiyyəti yoxdur.",
      "Bu çeviricinin manifold təzyiqinə ümumiyyətlə aidiyyəti yoxdur.",
      "Bu çeviricinin ancaq universal preventora aidiyyatı vardır. 'Stansiya' vəziyyətində o, universal preventorun idarəetmə təzyiqini stansiyadan, 'Panel' vəziyyətində isə distansion panellərdən dəyişməyə imkan verir.",
    ],
  },
  {
    question:
      "API RP 53 normativlərinə görə preventor stansiyasındakı hidravlik maye çəninin (rezervuarının) həcmi ən azı nə qədər olmalıdır?",
    options: [
      "Akkumulyator sistemindəki faydalı mayenin həcmi qədər.",
      "Akkumulyator sistemindəki faydalı mayenin həcminin iki misli qədər.",
      "Akkumulyator sistemindəki faydalı mayenin həcminin üç misli qədər.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Bu API normativi deyil.",
      "Bu API normatividir. Preventor stansiyasındakı hidravlik maye çəninin (rezervuarının) həcmi ən azı akkumulyator sistemindəki faydalı mayenin həcminin iki misli qədər olmalıdır.",
      "Bu API normativi deyil.",
    ],
  },
  {
    question:
      "API RP 53 normativlərinə görə akkumulyator stansiyasının doldurucu (yükləyici) nasos sistemləri haqqında aşağıdakılardan hansı doğrudur?",
    options: [
      "Stansiyada ən azı bir nasos sistemi olmalıdır.",
      "Stansiyada ən azı iki elektrik nasos sistemi olmalıdır.",
      "Stansiyada iki pnevmatik nasos sistemi olmalıdır.",
      "Stansiyada müxtəlif enerji mənbələrindən qidalanan ən azı iki müxtəlif nasos sistemi olmalıdır.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 3,
    optionExplanations: [
      "API tələb edir ki, ən azı iki müstəqil nasos sistemi olsun.",
      "Hər iki nasos sisteminin elektrik olması zəruri deyil.",
      "Hər iki nasos sisteminin pnevmatik olması tələb deyil.",
      "Bu API standartıdır. Stansiyada müxtəlif enerji mənbələrindən qidalanan ən azı iki müxtəlif nasos sistemi olmalıdır.",
    ],
  },
  {
    question:
      "API RP 53 normativlərinə görə doldurucu sistem (nasoslar) minimum hansı təzyiqdə işləməyə başlamalıdır?",
    options: [
      "Akkumulyatorların təzyiqi 50% düşəndə.",
      "Akkumulyatorların təzyiqi 25% düşəndə.",
      "Akkumulyatorların təzyiqi 10% düşəndə.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 2,
    optionExplanations: [
      "Bu API normativi deyil.",
      "Bu API normativi deyil.",
      "Bu API normatividir. Doldurucu sistem (nasoslar) akkumulyatorların təzyiqi 10% düşəndə işləməyə başlamalıdır.",
    ],
  },
  {
    question:
      "API RP 53 normativlərinə görə akkumulyatorların ayrıldığı halda, doldurucu nasoslar aşağıdakı üç əməliyyatı nə qədər vaxta yerinə yetirməlidir: • Universal preventoru QB ətrafında bağlamaq; • Preventorun hidravlik yan çıxış siyirtmələrindən (əsas siyirtmələrindən) birini açmaq; • Sistemin təzyiqini ilkin yükləmə təzyiqindən 200 psi yuxarıya qədər qaldırmaq.",
    options: [
      "1 dəq və ya daha az.",
      "2 dəq və ya daha az.",
      "4 dəq və ya daha az.",
      "8 dəq və ya daha az.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Bu API normativi deyil.",
      "Bu API normatividir. Akkumulyatorların ayrıldığı halda, doldurucu nasoslar bu üç əməliyyatı 2 dəq və ya daha az vaxta yerinə yetirməlidir.",
      "Bu API normativi deyil.",
      "Bu API normativi deyil.",
    ],
  },
  {
    question:
      "API RP 53 normativlərinə görə 3000 psi-lıq akkumulyator stansiyası ilə preventorlar bloku arasındakı xəttlər üzərindəki siyirtmə, klapan və fitinqlərin nominal təzyiqi minimum nə qədər olmalıdır. (Preventor bloku 10000 psi-lıqdır).",
    options: ["1500 psi", "3000 psi", "10000 psi"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Bu API normativi deyil.",
      "Bu API normatividir. 3000 psi-lıq akkumulyator stansiyası ilə preventorlar bloku arasındakı xəttlər üzərindəki siyirtmə, klapan və fitinqlərin nominal təzyiqi minimum 3000 psi olmalıdır.",
      "Bu API normativi deyil. Preventor bloku 10000 psi-lıq olsa da, xəttlər sistemin işçi təzyiqinə uyğun olmalıdır.",
    ],
  },
  {
    question:
      "Aşağıdakılardan hansı distansion preventor panelindəki 'master' (əsas) düymənin/klapanın işlədilməsini düzgün təsvir edir?",
    options: [
      "'Master' (əsas) düyməni basdıqda, o, üçvəziyyətli klapanı bağlı vəziyyətə gətirir.",
      "'Master' (əsas) düyməni basdıqda, o, paneldəki işıqların işlədiyini yoxlayır.",
      "Hər hansı bir preventorun işçi funksiyasını (açma, bağlama) yerinə yetirərkən əsas düymə basılı olmalıdır.",
      "Əgər bu düymə basılaraq 5 saniyədən sonra buraxılarsa, bu, bütün funksiyaların yerinə yetirilməsinə imkan verir.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 2,
    optionExplanations: [
      "Əsas klapan açılarkən birbaşa 3 vəziyyətli 4 yollu klapanı idarə etmir. Bu, müvafiq funksiyanın (açma və ya bağlama) düyməsinin basılması ilə edilir. Əsas klapanın açılması dolayı yolla 4 yollu klapanın təkcə açılması üçün yox, həm də bağlanması üçün istifadə olunur.",
      "Panelin işıqlarının yoxlanması üçün tamamilə başqa bir düymə vardır.",
      "Əsas (master) klapan açılarkən pnevmatik panellərdə funksiyaların idarəetmə xəttlərinə buruğun hava sistemində olan təzyiqi verir. Bu, həmin klapanın düyməsi basılarkən baş verir. Həmin düymə buraxılan kimi idarəetmə xəttlərinə verilən havanın yolu bağlanır. Buna görə də hər hansı bir preventorun işçi funksiyasını (açma, bağlama) yerinə yetirərkən əsas düymə basılı olmalıdır.",
      "Əsas klapanın istifadə qaydası belədir ki, açma/bağlama düyməsini basmazdan əvvəl bu klapanın düyməsini basır və onu 5 saniyə bu vəziyyətdə saxlayırlar. Bu, bütün idarəetmə xəttlərində təzyiqin bərpa olunmasını təmin etmək üçündür. 5 saniyədən sonra açma və ya bağlama düyməsi basılır. Bu zaman əsas klapanın düyməsi basılı vəziyyətdə qalmalıdır. Əgər həmin vaxt əsas klapanın düyməsi buraxılarsa, funksiya işləməz.",
    ],
  },
  {
    question:
      "Distansion paneldəki əsas klapanın preventorun işçi funksiyasının düyməsinin basılmasından 5 saniyə əvvəl açılmasının məqsədi nədir?",
    options: [
      "Buruq sistemindəki havanın təzyiqinin normal olduğunu yoxlamaq.",
      "Üçvəziyyətli klapanların pnevmatik idarəetmə yollarında hava təzyiqinin yığılmasını təmin etmək.",
      "Sistemdəki havanı buraxmaq.",
      "Operatora nə edəcəyini götür-qoy etmək üçün imkan vermək.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Pnevmatik panellərin üzərində buruğun hava sistemindəki təzyiqi göstərən manometr vardır. Bu manometrdən həmin təzyiqi həmişə bilmək olar. Əsas klapanın düyməsinin basılması həmin təzyiqi idarəetmə xəttlərinə verir. İdarəetmə xəttlərinin təzyiqlərini göstərən manometr isə yoxdur.",
      "Distansion paneldəki əsas klapanın preventorun işçi funksiyasının düyməsinin basılmasından 5 saniyə əvvəl açılmasının məqsədi üçvəziyyətli klapanların pnevmatik idarəetmə yollarında hava təzyiqinin yığılmasını təmin etməkdir.",
      "Yuxarıdakı cavablardan aydındır.",
      "Mənasız cavabdır.",
    ],
  },
  {
    question:
      "Qazmaçının distansion panelindən siz universal preventoru bağlayırsınız və bağlı vəziyyətin işığı yanır. Bu işığın yanması sizə nə deyir?",
    options: [
      "Akkumulyator stansiyasına hidravlik siqnal göndərilmişdir.",
      "Universal preventor bağlanmışdır.",
      "Stansiyadakı dörd yollu klapan bağlı vəziyyətə keçmişdir və hidravlik maye universal preventora getməlidir.",
      "Qazmaçının distansion panelinin arxasındakı mikroaçar göstərir ki, siz əlcəyi axıra qədər onun 'bağlı' vəziyyətinə keçirmisiniz.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 2,
    optionExplanations: [
      "Qazmaçının distansion panelindən preventor stansiyasına hidravlik siqnal yox, panelin tipindən asılı olaraq ya pnevmatik, ya da elektrik siqnalı göndərilir.",
      "Düzgün cavabdakı mülahizələrdən aydındır ki, bunu demək olmaz. İşığın yanması o demək deyil ki, preventor bağlanıb. Yalnız mayenin bağlama kamerasına getməyə başladığını göstərir.",
      "Distansion paneldən müəyyən bir funksiya yerinə yetirilərkən, məsələn, universal preventor bağlanarkən, bir neçə əlamət hər şeyin normal olduğundan xəbər verir. Bunlardan ən birincisi paneldəki işığın dəyişməsidir (qırmızıdan yaşıla və ya yaşıldan qırmızıya). Bu əlamət ancaq onu təsdiqləyir ki, müvafiq 3-vəziyyətli 4-yollu klapan lazımi vəziyyəti (açıq və ya bağlı) almışdır. Amma bu hələ o demək deyildir ki, preventor bağlanır. Məsələn, əgər hidravlik mayenin yolunda (şlanqlarda) tutulma olarsa, klapanın açılmasına baxmayaraq maye preventorun bağlama kamerasına getməyəcəkdir.",
      "İşıqların mikroaçarları panelin arxasında olmur. Onlar preventor stansiyasında, 3 yollu 4 vəziyyətli klapanların üzərində, və ya yaxınlığında yerləşir.",
    ],
  },
  {
    question:
      "Preventorun distansion panelindəki işıqların açarları harada yerləşir?",
    options: [
      "Panelin arxasında.",
      "Dördyollu klapanların üstündə və ya yaxınlığında.",
      "Panelə gələn hava xəttinin üstündə.",
      "Plaşkanın və ya universal preventorun üstündə.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Bu avadanlığın konstruksiyasına görə belə deyil.",
      "Preventorun distansion panelindəki işıqların açarları dördyollu klapanların üstündə və ya yaxınlığında yerləşir. Bu avadanlığın konstruksiyasına görə belədir.",
      "Bu avadanlığın konstruksiyasına görə belə deyil.",
      "Bu avadanlığın konstruksiyasına görə belə deyil.",
    ],
  },
  {
    question:
      "Qazmaçının distansion paneli barədə aşağıdakı ifadə doğru, yoxsa səhvdir: Master/Əsas klapan başqa klapanlara hava yolunu açır.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 0,
    optionExplanations: [
      "Doğrudur. Master/Əsas klapan başqa klapanlara hava yolunu açır. Əsas klapan açılarkən pnevmatik panellərdə funksiyaların idarəetmə xəttlərinə buruğun hava sistemində olan təzyiqi verir.",
      "Səhvdir. Master/Əsas klapan başqa klapanlara hava yolunu açır.",
    ],
  },
  {
    question:
      "Qazmaçının distansion paneli barədə aşağıdakı ifadə doğru, yoxsa səhvdir: Hər hansı bir preventor bağlanmalıdırsa, master (əsas) klapanın düyməsi basılmalıdır.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 0,
    optionExplanations: [
      "Doğrudur. Hər hansı bir preventor bağlanmalıdırsa, master (əsas) klapanın düyməsi basılmalıdır. Çünki əsas klapan təzyiqi idarəetmə xəttlərinə verir və bu olmadan funksiya işləməz.",
      "Səhvdir. Hər hansı bir preventor bağlanmalıdırsa, master (əsas) klapanın düyməsi basılmalıdır.",
    ],
  },
  {
    question:
      "Qazmaçının distansion paneli barədə aşağıdakı ifadə doğru, yoxsa səhvdir: Əgər bir funksiyanın düyməsini əsas düyməni basmadan bassanız, bu funksiya işləməyəcəkdir.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 0,
    optionExplanations: [
      "Doğrudur. Əgər bir funksiyanın düyməsini əsas düyməni basmadan bassanız, bu funksiya işləməyəcəkdir. Çünki əsas klapan olmadan idarəetmə xəttlərinə təzyiq verilmir və 3 vəziyyətli 4 yollu klapan işləmir.",
      "Səhvdir. Əgər bir funksiyanın düyməsini əsas düyməni basmadan bassanız, bu funksiya işləməyəcəkdir.",
    ],
  },
  {
    question:
      "Qazmaçının distansion paneli barədə aşağıdakı ifadə doğru, yoxsa səhvdir: Əgər əsas düyməni basdıqdan 5 saniyə sonra funksiyanın da düyməsi basılarsa, bu funksiya işləməyəcəkdir.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Səhvdir. 5 saniyə gözləmə düzgündür. Əsas klapanın istifadə qaydası belədir ki, açma/bağlama düyməsini basmazdan əvvəl bu klapanın düyməsini basır və onu 5 saniyə bu vəziyyətdə saxlayırlar. Bu, bütün idarəetmə xəttlərində təzyiqin bərpa olunmasını təmin etmək üçündür. 5 saniyədən sonra açma və ya bağlama düyməsi basılır. Bu zaman əsas klapanın düyməsi basılı vəziyyətdə qalmalıdır. Funksiya işləyəcəkdir.",
      "Doğrudur. 5 saniyə gözləmə düzgündür və funksiya işləyəcəkdir.",
    ],
  },
  {
    question:
      "Qazmaçının distansion paneli barədə aşağıdakı ifadə doğru, yoxsa səhvdir: Əgər plaşkanın 'bağlı' işığı yanırsa, deməli bu plaşka bağlanır.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Səhvdir. Bu əlamət ancaq onu təsdiqləyir ki, müvafiq 3-vəziyyətli 4-yollu klapan lazımi vəziyyəti (açıq və ya bağlı) almışdır. Amma bu hələ o demək deyildir ki, preventor bağlanır. Məsələn, əgər hidravlik mayenin yolunda (şlanqlarda) tutulma olarsa, klapanın açılmasına baxmayaraq maye preventorun bağlama kamerasına getməyəcəkdir.",
      "Doğrudur. Bu əlamət ancaq onu təsdiqləyir ki, müvafiq 3-vəziyyətli 4-yollu klapan lazımi vəziyyəti (açıq və ya bağlı) almışdır. Amma bu hələ o demək deyildir ki, preventor bağlanır.",
    ],
  },
  {
    question:
      "Qazmaçının distansion paneli barədə aşağıdakı ifadə doğru, yoxsa səhvdir: Paneldəki 'bağlı' işığı yanırsa, siz bilirsiniz ki üçvəziyyətli dördyollu klapan bağlı vəziyyətinə keçmişdir.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 0,
    optionExplanations: [
      "Doğrudur. Paneldəki işığın dəyişməsi (qırmızıdan yaşıla və ya yaşıldan qırmızıya) ancaq onu təsdiqləyir ki, müvafiq 3-vəziyyətli 4-yollu klapan lazımi vəziyyəti (açıq və ya bağlı) almışdır. Bu, işığın funksiyasıdır.",
      "Səhvdir. Paneldəki 'bağlı' işığı yanırsa, bu, üçvəziyyətli dördyollu klapanın bağlı vəziyyətinə keçdiyini göstərir.",
    ],
  },
  {
    question:
      "Qazmaçının distansion panelindən plaşka bağlanır. Bağlı işığı yanır, amma manifoldun təzyiqi düşmür. Problem nədir?",
    options: [
      "Panelə hava gəlmir.",
      "Dördyollu klapan ilişərək vəziyyətini dəyişməmişdir.",
      "Stansiya ilə preventor arasındakı xətt tutulmuşdur.",
      "Siz əsas (master) düyməni basaraq 5 san saxlamağı unutmusunuz.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 2,
    optionExplanations: [
      "Əgər panelə gələn hava xəttində təzyiq olmasaydı, panelin üstündəki manometr bunu göstərməliydi. Bundan başqa, əgər təzyiq olmasaydı, onda müvafiq düymələr basılsaydı da 4-yollu klapan hərəkətə gəlməzdi.",
      "Əgər 4-yollu klapan vəziyyətini dəyişməsəydi, onda bağlı işığı yanmazdı.",
      "İşığın yanması göstərir ki, 4-yollu 3-vəziyyətli klapanın əlcəyi vəziyyətini dəyişmiş və hidravlik mayenin yolunu açmışdır. Amma təzyiqin düşməməsi onu göstərir ki, sistemdən maye sərf olunmur. Bunun mümkün səbəblərindən biri də xəttdə tutulma olmasıdır. Verilən cavablar arasında başqa uyğun variant yoxdur.",
      "Əgər əsas düymə basılmasaydı, onda heç bir dəyişiklik baş verməzdi.",
    ],
  },
  {
    question:
      "API-yə görə normal qazma əməliyyatları zamanı distansion paneldə yanan işıqların rəngi necə olmalıdır (yerüstü quyular)?",
    options: [
      "Yanan bütün işıqlar yaşıl rəngdə olmalıdır.",
      "Açıq funksiyalar qırmızı, bağlılar - yaşıl.",
      "Yanan bütün işıqların rəngi qırmızı olmalıdır.",
      "Açıqlar yaşıl, bağlılar - qırmızı.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 0,
    optionExplanations: [
      "Bu API normatividir. Normal qazma əməliyyatları zamanı distansion paneldə yanan bütün işıqlar yaşıl rəngdə olmalıdır.",
      "Bu API normativi deyil. Normal qazma əməliyyatları üçün bu düzgün deyil.",
      "Bu API normativi deyil. Normal qazma əməliyyatları üçün bu düzgün deyil.",
      "Bu API normativi deyil. Normal qazma əməliyyatları üçün bu düzgün deyil.",
    ],
  },
  {
    question:
      "Qazma zamanı stansiyadakı manometrlərin göstəriciləri belədir (heç bir funksiya işlədilməmişdir): \n[image10.png]\n Düzgün cavabı seçin:",
    options: [
      "Hər şey qaydasındadır.",
      "Hidravlik sistemdə sızma vardır.",
      "Hidravlik tənzimləyicilər (requlyatorlar) düzgün işləmir.",
      "Nasosların işə salma/qoşma releləri (kontakt manometrləri) və ya nasoslar özləri işləmir.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Təzyiqlərin dəyişməsi heç bir halda normal hesab oluna bilməz.",
      "Akkumulyatorun və daha bir təzyiqin (bu halda universal preventorun) təzyiqinin düşməsi onu göstərir ki, sistemdən maye sızması vardır. Hətta demək olar ki, bu sızma universal preventor təzyiqinin tənzimləyicisindən (requlyatorundan) sonra gedir.",
      "Problem ancaq tənzimləyicidə olsaydı başqa əlamətlər olmalıydı. Məsələn, akkumulyatorun təzyiqi azalardısa, amma universal preventorun təzyiqi artardısa, onda tənzimləyici buraxardı. Başqa nümunələr də gətirmək olar.",
      "Normativlərə görə nasosların işə salma releləri onları akkumulyatorun təzyiqi 10% düşəndə işə salmalıdır. 3000 psi-lıq sistem üçün bu ədəd 2700 psi-ya bərabərdir. Amma sxemdən göründüyü kimi akkumulyatorun təzyiqi hələ 2900 psi-ya bərabərdir.",
    ],
  },
  {
    question:
      "Qazma zamanı stansiyadakı manometrlərin göstəriciləri belədir (heç bir funksiya işlədilməmişdir): \n[image11.png]\n Düzgün cavabı seçin:",
    options: [
      "Hər şey qaydasındadır.",
      "Hidravlik sistemdə sızma vardır.",
      "Hidravlik tənzimləyicilər (requlyatorlar) düzgün işləmir.",
      "Nasosların işə salma/qoşma releləri (kontakt manometrləri) və ya nasoslar özləri işləmir.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 2,
    optionExplanations: [
      "Hər hansı bir təzyiqin dəyişməsi normal hal deyildir.",
      "Əgər sistemdə sızma olsaydı, akkumulyatorun da təzyiqi azalardı.",
      "Manifoldun təzyiqinin azalmasına baxmayaraq, nə akkumulyatorun, nə də universal preventorun təzyiqi azalmır. Problem ancaq manifoldun tənzimləyicisindədir.",
      "Akkumulyatorun təzyiqi öz nominal qiymətindədir (3000 psi). Ona görə də kontakt manometrlər hələ ki nasosları qoşmamalıdır.",
    ],
  },
  {
    question:
      "Qazma zamanı stansiyadakı manometrlərin göstəriciləri belədir (heç bir funksiya işlədilməmişdir): \n[image12.png]\n Düzgün cavabı seçin:",
    options: [
      "Hər şey qaydasındadır.",
      "Hidravlik sistemdə sızma vardır.",
      "Hidravlik tənzimləyicilər (requlyatorlar) düzgün işləmir.",
      "Nasosların işə salma/qoşma releləri (kontakt manometrləri) və ya nasoslar özləri işləmir.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 0,
    optionExplanations: [
      "Hər üç təzyiq norma daxilində və sabitdir. Manifold təzyiqi 3000 psi, universal preventorun təzyiqi 3000 psi, akkumulyatorun təzyiqi də 3000 psi-dir. Heç bir təzyiq düşməsi və ya qalxması yoxdur. Bütün göstəricilər normal iş rejimini əks etdirir. Heç bir problem görünmür.",
      "Sızma olsaydı, təzyiqlərdən ən azı biri (ümumiyyətlə akkumulyator və ya manifold təzyiqi) davamlı olaraq düşərdi. Lakin bütün təzyiqlər sabitdir. Buna görə də sızma ehtimalı yoxdur.",
      "Tənzimləyicilər düzgün işləməsəydi, təzyiqlər ya çox yüksək, ya da çox aşağı olardı. Burada isə bütün təzyiqlər normal həddədir (3000 psi). Tənzimləyicilər düzgün işləyir.",
      "Nasoslar işləməsəydi, akkumulyator təzyiqi tədricən aşağı düşərdi, çünki sistemdəki təbii sızmalar (kiçik olsa da) akkumulyatoru boşaldar. Lakin akkumulyator təzyiqi 3000 psi-də sabitdir. Bu da nasosların normal işlədiyini göstərir.",
    ],
  },
  {
    question:
      "Quyu işləyərək universal preventorla bağlanmışdır. Universal preventorun təzyiqi düşərək yenidən qalxmışdır və indi manometrlər aşağıdakıları göstərir: \n[image13.png]\n Düzgün cavabı seçin:",
    options: [
      "Hər şey qaydasındadır.",
      "Hidravlik sistemdə sızma vardır.",
      "Hidravlik tənzimləyicilər (requlyatorlar) düzgün işləmir.",
      "Nasosların işə salma/qoşma releləri (kontakt manometrləri) və ya nasoslar özləri işləmir.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 3,
    optionExplanations: [
      "Hər şey qaydasında deyil. Akkumulyatorun təzyiqi 2500 psi-ya düşmüşdür (normal 3000 psi olmalıdır). Manifold təzyiqi 3000 psi, universal preventorun təzyiqi isə 3000 psi olaraq qalır. Ancaq akkumulyator təzyiqinin bu qədər aşağı düşməsi normal deyil.",
      "Sızma olsaydı, akkumulyatorun təzyiqi ilə yanaşı, manifold və ya universal preventorun təzyiqi də təsirlənərdi. Lakin burada yalnız akkumulyator təzyiqi aşağıdır, digər təzyiqlər normaldır. Buna görə də sızma ehtimalı azdır.",
      "Tənzimləyicilər düzgün işləməsəydi, universal preventorun təzyiqi dəyişərdi (ya çox yüksək, ya da çox aşağı olardı). Lakin universal preventorun təzyiqi 3000 psi-də sabitdir. Buna görə də tənzimləyicilər düzgün işləyir.",
      "Akkumulyatorun təzyiqinin 2500 psi-ya düşməsinə baxmayaraq nasoslar işləmir. API RP 53 normativlərinə görə akkumulyatorun təzyiqi 10% düşdükdə (3000 psi üçün 2700 psi) nasoslar avtomatik işə düşməlidir. Lakin təzyiq 2500 psi-ya düşdüyü halda nasoslar işləmirsə, deməli ya relelər (kontakt manometrlər), ya da nasoslar özləri işləmir.",
    ],
  },
  {
    question:
      "Preventor blokunda bir universal preventor, üç plaşka və boğma və drossel xətlərinin hər birində bir ədəd olmaqla cəmi iki əsas hidravlik siyirtmə vardır. Onların açılması və bağlanması üçün tələb olunan hidravlik mayenin miqdarı belədir: Universal preventor: bağlamaq 31,1 qalon, açmaq 31,1 qalon; Plaşka: bağlamaq 24,9 qalon, açmaq 23 qalon; Əsas siyirtmə (HCR): bağlamaq 2 qalon, açmaq 2 qalon. Bütün bu funksiyaları bağlamaq, açmaq və yenidən bağlamaq üçün nə qədər maye (hidravlik fluid) tələb olunur?",
    options: ["280,5 qalon", "300,0 qalon", "323,7 qalon", "350,0 qalon"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 2,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
      "Universal preventor: 31,1 × 2 + 31,1 = 93,3 qalon\nPlaşkalar: 3 × (24,9 × 2 + 23) = 3 × (49,8 + 23) = 3 × 72,8 = 218,4 qalon\nƏsas siyirtmələr (HCR): 2 × (2 × 2 + 2) = 2 × (4 + 2) = 2 × 6 = 12 qalon\nCəmi: 93,3 + 218,4 + 12 = 323,7 qalon",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Preventor blokunda bir universal preventor, üç plaşka və boğma və drossel xətlərinin hər birində bir ədəd olmaqla cəmi iki əsas hidravlik siyirtmə vardır. Bütün bu funksiyaları bağlamaq, açmaq və yenidən bağlamaq üçün 323,7 qalon maye tələb olunur. API RP53 normativlərinə görə bu qədər faydalı maye üçün neçə 10 qalonluq balon tələb olunur?",
    options: ["55 balon", "60 balon", "65 balon", "70 balon"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 2,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
      "API-nin şərtləri ilə bir 10 qalonluq balondan 5 qalon faydalı maye götürmək olar. Ona görə də alınmış ədədi 5-ə bölürük: 323,7 / 5 = 64,74 = 65 balon.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Cameron 13 5/8', 10000 psi-lıq plaşkanın bağlama nisbəti 7:1-dir. Bu preventoru maksimal quyu təzyiqində bağlamaq üçün hansı bağlama təzyiqi tələb olunur?",
    options: ["1000 psi", "1429 psi", "1439 psi", "1500 psi"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 2,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir (10000 / 7 = 1428,6 ≈ 1429 psi).",
      "10000 / 7 = 1428,6 ≈ 1439 psi. (Diqqət: 10000/7 = 1428,6; lakin verilən cavab 1439 psi-dir)",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Cameron 13 5/8', 10000 psi-lıq plaşkanın bağlama nisbəti 7:1-dir. Akkumulyator sistemindən verilə bilən təzyiq 3000 psi və preventorun açma nisbəti 2,3 : 1 olarsa, quyudakı hansı təzyiqdə bağlı preventorla aləti quyunun dibinə endirmək olar?",
    options: ["6000 psi", "6900 psi", "7000 psi", "7500 psi"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "3000 × 2,3 = 6900 psi.",
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Cameron 13 5/8', 10000 psi-lıq plaşkanın bağlama nisbəti 7:1-dir. Bu preventor sisteminə lazım olan faydalı mayenin miqdarı 258 qalondursa, ona neçə ədəd 10 qalonluq akkumulyator balonu lazımdır? (Minimum təzyiq 1429 psi-dır)",
    options: ["60 balon", "65 balon", "70 balon", "75 balon"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 2,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
      "Bu misalda minimum təzyiq 1200 psi yox, 1429 psi-dır. Ona görə də hesablama fərqli olacaqdır: (1000 × 10) / 1429 - (1000 × 10) / 3000 = 10000/1429 - 10000/3000 = 7,0 - 3,3 = 3,7 qalon - bir balondan alınan faydalı maye. 258 / 3,7 = 69,7 ≈ 70 balon.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Divertor sistemləri quyunu tam (hermetik) bağlamaq üçündür. Düzdür/Səhvdir",
    options: ["Düzdür", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Səhvdir. Quyunu bağlamaq preventorun funksiyasıdır.",
      "Quyunu bağlamaq preventorun funksiyasıdır. Divertor isə, quyunu preventorla bağlamaq mümkün olmadıqda, onun içərisindən yuxarı laylardan gələn axını buruqdan kənarlaşdırmaq üçündür.",
    ],
  },
  {
    question:
      "Divertorun əsas məqsədi yuxarı laylardan gələn qazı kənarlaşdırmaqdır. Düzdür/Səhvdir",
    options: ["Düzdür", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 0,
    optionExplanations: [
      "Divertorun əsas məqsədi yuxarı laylardan gələn qazı kənarlaşdırmaqdır.",
      "Səhvdir. Divertorun əsas məqsədi yuxarı laylardan gələn qazı kənarlaşdırmaqdır. Sual 29-a bax.",
    ],
  },
  {
    question:
      "Divertorların atqı xəttləri kiçik diametrli olmalıdır. Düzdür/Səhvdir",
    options: ["Düzdür", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Səhvdir. Divertorun atqı xəttləri elə olmalıdır ki, onların içərisində hidrodinamik müqavimət mümkün qədər aşağı olsun. Bunu əldə etmək üçün onlara qarşı müəyyən tələblər qoyulur. Məsələn, onların diametri böyük (dəniz buruqları üçün bu 12 düymədən az olmamalıdır), içəri səthləri hamar olmalıdır; onların üzərində mümkün qədər az dirsək/döngə olmalıdır.",
      "Düzdür. Divertorun atqı xəttləri böyük diametrli olmalıdır ki, hidrodinamik müqavimət aşağı olsun.",
    ],
  },
  {
    question:
      "Divertor sistemində aşağı təzyiqə hesablanmış universal preventor və məhlul/qaz separatorundan keçən buraxıcı xətt (atqı xətti) olmalıdır. Düzdür/Səhvdir",
    options: ["Düzdür", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Səhvdir. Bu cavabın birinci hissəsi düz, ikinci hissəsi səhvdir. Divertorun pakeri mahiyyət etibarilə aşağı təzyiqə hesablanmış (200-300 psi) universal preventordur. Amma divertorun atqı xətti MQS-dan keçmir. O, birbaşa atmosferə çıxır.",
      "Düzdür. Divertorun pakeri aşağı təzyiqə hesablanmış universal preventordur, amma atqı xətti MQS-dan keçmir, birbaşa atmosferə çıxır.",
    ],
  },
  {
    question:
      "Divertorun işə salınmasının düzgün ardıcıllığını göstərin. Külək sağdan soladır.",
    options: [
      "Sağ atqı xəttini aç, vibroələklərin siyirtməsini bağla, divertoru (pakeri) bağla.",
      "Divertoru (pakeri) bağla, vibroələklərin siyirtməsini bağla, sağ atqı xəttini aç.",
      "Divertoru (pakeri) bağla, sol atqı xəttini aç, vibroələklərin siyirtməsini bağla.",
      "Sol atqı xəttini aç, vibroələklərin siyirtməsini bağla, divertoru (pakeri) bağla.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 3,
    optionExplanations: [
      "Sağ atqı xətti açılarsa külək xəttdən çıxan qazı qurğuya tərəf qaytarar və aşkar problemlər törədər. Ona görə də bu ardıcıllıq düzgün deyil.",
      "Heç birində əməllərin ardıcıllığı düzgün deyil: divertorun (pakerin) bağlanması birinci yox, sonuncu addım olmalıdır.",
      "Heç birində əməllərin ardıcıllığı düzgün deyil: divertorun (pakerin) bağlanması birinci yox, sonuncu addım olmalıdır.",
      "Divertorun istifadə qaydası belədir ki, əvvəlcə atqı xəttləri açılır, sonra qalan xəttlər, daha sonra isə divertor (paker) bağlanır. Külək sağdan sola olduğu üçün sol atqı xətti açılmalıdır.",
    ],
  },
  {
    question: "Divertorun hissələrinin nömrələrini yazın.\n[image22.png]",
    category: "Yerüstü quyular. Avadanlıq",
    questionType: "diagram-labeling",

    items: [
      { id: 1, label: "Xarici korpus", correctAnswer: "9" },
      { id: 2, label: "Divertorun kilidləri", correctAnswer: "5" },
      { id: 3, label: "Axın xətti (quyudan)", correctAnswer: "6" },
      { id: 4, label: "İdarəetmə bloku (Operating block)", correctAnswer: "1" },
      { id: 5, label: "Axın xəttinin kipgəcləri", correctAnswer: "7" },
      { id: 6, label: "Daxili pakerin kilidləri", correctAnswer: "2" },
      { id: 7, label: "Aktiv/Xarici paker", correctAnswer: "4" },
      { id: 8, label: "Daxili paker", correctAnswer: "3" },
      { id: 9, label: "Divertor (daxili korpus)", correctAnswer: "8" },
    ],
  },
  {
    question:
      "Universal preventorlar haqqında aşağıdakı ifadə doğru, yoxsa səhvdir: Universal preventorlar quyuda alət olmadığı halda onu bağlayır.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 0,
    optionExplanations: [
      "Doğrudur. Universal preventorlar quyuda alət olmadığı halda onu bağlayır.",
      "Səhvdir. Universal preventorlar quyuda alət olmadığı halda onu bağlayır.",
    ],
  },
  {
    question:
      "Universal preventorlar haqqında aşağıdakı ifadə doğru, yoxsa səhvdir: Universal preventorlar qazma alətinin hər bir elementi ətrafında bağlanır.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Səhvdir. Universal preventor məsələn, baltanın, stabilizatorların və spiral AşQB-nun ətrafında quyunu hermetik bağlaya bilməz.",
      "Doğrudur. Universal preventor qazma alətinin hər bir elementi ətrafında bağlana bilməz, çünki bəzi elementlər (balta, stabilizatorlar, spiral AşQB) onun hermetik bağlanmasına imkan vermir.",
    ],
  },
  {
    question:
      "Universal preventorlar haqqında aşağıdakı ifadə doğru, yoxsa səhvdir: Universal preventor bağlı halda içərisində aləti aşağı-yuxarı hərəkət etdirməyə (gəzdirməyə) imkan verir.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 0,
    optionExplanations: [
      "Doğrudur. Universal preventor bağlı halda içərisində aləti aşağı-yuxarı hərəkət etdirməyə (gəzdirməyə) imkan verir.",
      "Səhvdir. Universal preventor bağlı halda içərisində aləti aşağı-yuxarı hərəkət etdirməyə imkan verir.",
    ],
  },
  {
    question:
      "Universal preventorlar haqqında aşağıdakı ifadə doğru, yoxsa səhvdir: Universal preventorun bağlama/işçi təzyiqi situasiyadan asılı olaraq dəyişə bilir.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 0,
    optionExplanations: [
      "Doğrudur. Universal preventorun bağlama təzyiqi şəraitdən asılı olaraq dəyişə bilər. Məsələn, quyuya mühafizə kəməri buraxılan zaman bu təzyiq azaldılır, çünki preventor yüksək təzyiqlə bağlandıqda mühafizə borusu əzilə bilər.",
      "Səhvdir. Universal preventorun bağlama/işçi təzyiqi situasiyadan asılı olaraq dəyişə bilir.",
    ],
  },
  {
    question:
      "Universal preventorlar haqqında aşağıdakı ifadə doğru, yoxsa səhvdir: Bütün preventorların pakerlərində həmişə eyni tip rezindən/elastomerdən istifadə edilir.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Səhvdir. Preventorların rezin elementlərinin seçilməsi işlədilən məhlulun tipindən (su və ya sintetik əsaslı) və mühitin temperatur rejimindən asılıdır. Əgər quyuda işlədilən məhlul su əsaslıdırsa, onda həm yuxarı həm də aşağı temperatur rejimləri üçün təbii rezindən (izoprendən) istifadə olunması məsləhətdir. Əgər işlədilən məhlul sintetik (neft) əsaslıdırsa onda aşağı temperaturlar üçün neoprendən, yuxarı temperaturlar üçün isə nitrildən istifadə etmək məsləhət görülür. Beləliklə bütün hallarda eyni rezindən istifadə etmək məsləhət görülmür.",
      "Doğrudur. Bütün preventorların pakerlərində həmişə eyni tip rezindən istifadə edilmir, bu, məhlulun tipindən və temperaturdan asılıdır.",
    ],
  },
  {
    question:
      "Hydril GK universal preventorunun hissələrini müəyyən edin.\n[image23.png]",
    category: "Yerüstü quyular. Avadanlıq",
    questionType: "diagram-labeling",
    items: [
      { id: 1, label: "Açma kamerası", correctAnswer: "4" },
      { id: 2, label: "Paker", correctAnswer: "2" },
      { id: 3, label: "Bağlama kamerası", correctAnswer: "5" },
      { id: 4, label: "Başlıq (yivli)", correctAnswer: "1" },
      { id: 5, label: "Porşen", correctAnswer: "3" },
    ],
  },
  {
    question:
      "Shaffer universal preventorunun hissələrini müəyyən edin.\n[image24.png]",
    category: "Yerüstü quyular. Avadanlıq",
    questionType: "diagram-labeling",
    items: [
      { id: 1, label: "Açma kamerası", correctAnswer: "3" },
      { id: 2, label: "Bağlama kamerası", correctAnswer: "5" },
      { id: 3, label: "Paker", correctAnswer: "2" },
      { id: 4, label: "Porşen", correctAnswer: "4" },
      { id: 5, label: "Başlıq (kilidli)", correctAnswer: "1" },
    ],
  },
  {
    question: "Cameron 'D' nin hissələrinin nömrələrini yazın.\n[image25.png]",
    category: "Yerüstü quyular. Avadanlıq",
    questionType: "diagram-labeling",
    items: [
      { id: 1, label: "Açma kamerası", correctAnswer: "5" },
      { id: 2, label: "Bağlama kamerası", correctAnswer: "7" },
      { id: 3, label: "(Xarici) Paker (donut)", correctAnswer: "4" },
      { id: 4, label: "Daxili paker", correctAnswer: "3" },
      { id: 5, label: "Porşen", correctAnswer: "6" },
      { id: 6, label: "Başlıq (kilid)", correctAnswer: "2" },
      { id: 7, label: "Kipgəc üçün yataq", correctAnswer: "1" },
    ],
  },
  {
    question:
      "Hydril GL universal preventorunun hissələrini göstərin.\n[image26.png]",
    category: "Yerüstü quyular. Avadanlıq",
    questionType: "diagram-labeling",
    items: [
      { id: 1, label: "Açma kamerası", correctAnswer: "4" },
      { id: 2, label: "Bağlama kamerası", correctAnswer: "6" },
      { id: 3, label: "Əlavə kamera", correctAnswer: "8" },
      { id: 4, label: "Açma kamerasının başlığı (tavanı)", correctAnswer: "3" },
      { id: 5, label: "Paker", correctAnswer: "2" },
      { id: 6, label: "Porşen", correctAnswer: "5" },
      { id: 7, label: "Porşenin kipləşdiriciləri", correctAnswer: "7" },
    ],
  },
  {
    question:
      "Cameron 'U' plaşkasının hissələrini müəyyənləşdirin.\n[image27.png]",
    category: "Yerüstü quyular. Avadanlıq",
    questionType: "diagram-labeling",
    items: [
      { id: 1, label: "Korpus", correctAnswer: "1" },
      { id: 2, label: "İşçi silindr", correctAnswer: "6" },
      { id: 3, label: "Qapaq", correctAnswer: "3" },
      { id: 4, label: "Plaşka yığması", correctAnswer: "4" },
      { id: 5, label: "Qapağın kipləşdiricisi", correctAnswer: "22" },
      { id: 6, label: "Plaşkanı dəyişmə porşeni", correctAnswer: "9,1" },
      { id: 7, label: "Kilidləmə boltu", correctAnswer: "8" },
      { id: 8, label: "Aralıq flans", correctAnswer: "2" },
      { id: 9, label: "Ştokun kipləşdiriciləri", correctAnswer: "18-21" },
      { id: 10, label: "İşçi porşen", correctAnswer: "5" },
      { id: 11, label: "Plaşkanı dəyişmə silindri", correctAnswer: "11" },
    ],
  },
  {
    question:
      "Cameron kor/kəsici plaşkasının hissələrini müəyyən edin.\n[image28.png]",
    category: "Yerüstü quyular. Avadanlıq",
    questionType: "diagram-labeling",
    items: [
      { id: 1, label: "Yan pakerlər (kipləşdiricilər)", correctAnswer: "4" },
      { id: 2, label: "Bıçağın pakeri (kipləşdiricisi)", correctAnswer: "2" },
      { id: 3, label: "Üst/Yuxarı kipləşdirici", correctAnswer: "1" },
      { id: 4, label: "Yuxarı plaşkanın korpusu", correctAnswer: "3" },
      { id: 5, label: "Aşağı plaşkanın korpusu", correctAnswer: "5" },
    ],
  },
  {
    question:
      "Cameron boru plaşkasının hissələrini müəyyən edin.\n[image29.png]",
    category: "Yerüstü quyular. Avadanlıq",
    questionType: "diagram-labeling",
    items: [
      { id: 1, label: "Ön kipləşdirici (paker, rezin)", correctAnswer: "4" },
      { id: 2, label: "Üst/Yuxarı kipləşdirici", correctAnswer: "2" },
      { id: 3, label: "Plaşkanın korpusu", correctAnswer: "3" },
      {
        id: 4,
        label: "Kipləşdiricinin metal üzlük lövhələri",
        correctAnswer: "1",
      },
    ],
  },
  {
    question:
      "Kor/kəsici Shaffer plaşkasının hissələrini müəyyən edin.\n[image30.png]",
    category: "Yerüstü quyular. Avadanlıq",
    questionType: "diagram-labeling",
    items: [
      { id: 1, label: "Yuxarı plaşkanın korpusu", correctAnswer: "1" },
      { id: 2, label: "Aşağı plaşkanın korpusu", correctAnswer: "3" },
      {
        id: 3,
        label: "Yuxarı plaşkanın kipləşdiricisi (rezini)",
        correctAnswer: "7",
      },
      {
        id: 4,
        label: "Aşağı plaşkanın kipləşdiricisi (rezini)",
        correctAnswer: "2",
      },
      { id: 5, label: "Yuxarı plaşkanın yatağı", correctAnswer: "6" },
      { id: 6, label: "Aşağı plaşkanın yatağı", correctAnswer: "4" },
      { id: 7, label: "Aşağı plaşkanın bıcağı", correctAnswer: "5" },
    ],
  },
  {
    question:
      "Shaffer boru plaşkasının hissələrini müəyyən edin.\n[image31.png]",
    category: "Yerüstü quyular. Avadanlıq",
    questionType: "diagram-labeling",
    items: [
      { id: 1, label: "Yataq", correctAnswer: "3" },
      { id: 2, label: "Plaşkanın korpusu", correctAnswer: "1" },
      { id: 3, label: "Kipləşdirici (rezin)", correctAnswer: "2" },
    ],
  },
  {
    question:
      "Plaşkanın üzərindəki nəzarət dəliyinin əsas funksiyası nədir? (İki cavab)",
    options: [
      "Qapağın kipləşdiricisinin buraxdığını göstərmək.",
      "Plaşkanın ştokunun əsas kipləşdiricisinin buraxdığını göstərmək.",
      "Təzyiq sınağı zamanı artıq təzyiqi buraxmaq.",
      "Açma kamerasının zədələnməsinin qarşısını almaq.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: [1, 3],
    optionExplanations: [
      "Bu düzgün cavab deyil. Qapağın kipləşdiricisinin buraxdığını göstərmək nəzarət dəliyinin funksiyası deyil.",
      "Düzgün cavabdır. Aşağıdakı şəklə baxaq.\n [image14.png]\n Şəklin sağ tərəfi açma kamerası, sol tərəfi isə quyunun içərisidir. Aydındır ki, ştokun əsas kipləşdiricisi buraxarsa, nəzarət dəliyindən qazma məhlulu çıxacaqdır. Bu dəliyin köməyilə həm də açma kamerasının kipləşdiricisinin buraxdığını bilmək olar: əgər açma kamerasının kipgəcləri buraxarsa, onda dəlikdən hidravlik maye axacaqdır.",
      "Bu düzgün cavab deyil. Nəzarət dəliyinin əlaqəli olduğu boşluq normal halda sınaq zamanı təzyiqə məruz qalmamalıdır.",
      "Düzgün cavabdır. Əgər nəzarət dəliyi olmasaydı, onda əsas kipləşdirici buraxdığı hallarda təzyiq plaşkanın açma kamerasına keçə və onu zədələyə bilərdi. Beləliklə, nəzarət dəliyi açma kamerasının zədələnməsinin qarşısını alır.",
    ],
  },
  {
    question:
      "Əgər boğma zamanı yerüstü preventor blokunda plaşkanın əsas kipləşdiricisi buraxarsa, ikinci bir vasitə ilə kipləşmə yaratmaq olmaz. Düzdür/Səhvdir",
    options: ["Düzdür", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Səhvdir. Qeyd edək ki, söhbət quru quyularından gedir. Əgər plaşkanın ştokunun əsas kipləşdiriciləri buraxarsa, onda ikinci (və ya köməkçi) kipləşdiricini aktivləşdirmək olar. Qeyd: Sualtı quyular üçün cavab 'səhv' olardı, çünki, sualtı quyularda belə bir element nəzərdə tutulmamışdır.",
      "Doğrudur. Yerüstü quyularda plaşkanın əsas kipləşdiricisi buraxarsa, ikinci (köməkçi) kipləşdiricini aktivləşdirmək olar.",
    ],
  },
  {
    question:
      "Həftəlik təzyiq sınağı zamanı plaşkanın nəzarət dəliyindən maye axdığı məlum olur. Aşağıdakılardan hansı yerinə yetirilməlidir?",
    options: [
      "Nəzarət dəliyi ancaq bağlama kamerasının buraxdığına dəlalət edir, ona görə də onun təmirini növbəti texniki xidmətə qədər saxlamaq.",
      "İkinci (plastic/qəza) kipləşdiricisini aktivləşdirmək (yaratmaq). Əgər sızma dayanarsa, təmiri növbəti texniki xidmətə qədər saxlamaq.",
      "Əsas kipləşdirici buraxdığından onu dərhal təmir etmək.",
      "Plaşkanın kipləşdiricisi yeyildiyindən onu dəyişmək.",
      "Bu hallarda sızma normaldır, çünki metal/metal kontakt sahələri kipləşmə yaratmaq üçün müəyyən qədər yağlanma tələb edir.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 2,
    optionExplanations: [
      "Nəzarət dəliyi, onun içərisindən gələn mayenin tipindən asılı olaraq, açma kamerasının və ya plaşkanın ştokunun kipləşdiricilərinin buraxdığını göstərə bilər. Əgər gələn maye hidravlik mayedirsə, onda plaşkanın açma kamerası, qazma məhluludursa - ştokun kipləşdiricisi buraxır. Onun bağlama kamerası ilə birbaşa əlaqəsi yoxdur. İkinci tərəfdən, hətta bu bağlama kamerası olsaydı belə, onun təmirini növbəti xidmətə qədər saxlamaq olmazdı - təzyiq sınağının məqsədi nasaz avadanlığın aşkar edilməsi və onların təmir edilməsidir.",
      "Burada bir neçə qeyri-məntiqi mülahizə vardır. Cavab a-da deyildiyi kimi, əsas kipləşdirici bu şəraitdə dərhal təmir olunmalıdır. Əgər bu edilməzsə, onda əməliyyatlar ancaq statik vəziyyət üçün nəzərdə tutulmuş köməkçi plastik kipləşdiricinin ümidinə qalır. O, aktivləşdirildikdən sonra plaşka açılarsa və ya bağlanarsa, kipləşdirici hermetikliyini itirəcəkdir.",
      "Vurğulayaq ki, kipləşdiricinin buraxması təzyiq testi zamanı məlum olmuşdur. Ona görə də o, dərhal təmir edilməlidir.",
      "Nəzarət dəliyindən sızmanın plaşkanın kipləşdiricilərinin (ön və ya yuxarı) buraxması ilə əlaqəsi yoxdur. Plaşkanın öz kipləşdiriciləri (ön və ya yuxarı) buraxdıqda məhlul ştokun kipləşdiricilərindən nəzarət dəliyinə yox, onun özündən keçərək yuxarıya gedir. Bu isə, nizamlandığı halda, trip-tankın səviyyəsinin artmasında özünü büruzə verə bilər.",
      "Sızma heç bir halda normal hesab edilə bilməz.",
    ],
  },
  {
    question:
      "Plaşkalar haqqında aşağıdakı ifadə doğru, yoxsa səhvdir: Bütün plaşkaların kilid mexanizmi (fiksatoru) vardır.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 0,
    optionExplanations: [
      "Doğrudur. Konstruksiyasına görə bütün plaşkaların kilidləri olmalıdır.",
      "Səhvdir. Bütün plaşkaların kilid mexanizmi vardır.",
    ],
  },
  {
    question:
      "Plaşkalar haqqında aşağıdakı ifadə doğru, yoxsa səhvdir: Kilidlər plaşkalara düşən təzyiqi artırır.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Səhvdir. Kilidlərin funksiyası plaşkalar bağlandıqdan sonra onları bağlı vəziyyətdə kilidləməkdir. Plaşkaya düşən təzyiq dedikdə onun altındakı, yəni quyudakı təzyiq nəzərdə tutulur. Onun isə kilidlərlə heç bir əlaqəsi olmur.",
      "Doğrudur. Kilidlər plaşkalara düşən təzyiqi artırmır.",
    ],
  },
  {
    question:
      "Plaşkalar haqqında aşağıdakı ifadə doğru, yoxsa səhvdir: Əgər hidravlika sıradan çıxarsa kilidlər onları bağlı vəziyyətdə saxlayır.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 0,
    optionExplanations: [
      "Doğrudur. Cavab b-yə bax. Kilidlər plaşkalar bağlandıqdan sonra onları bağlı vəziyyətdə saxlayır. Hidravlika sıradan çıxsa belə, kilidlər sayəsində plaşkalar bağlı qalır.",
      "Səhvdir. Kilidlər hidravlika sıradan çıxdıqda plaşkaları bağlı vəziyyətdə saxlayır.",
    ],
  },
  {
    question:
      "Plaşkalar haqqında aşağıdakı ifadə doğru, yoxsa səhvdir: Bütün boru plaşkalarından aləti asmaq olur.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 0,
    optionExplanations: [
      "Doğrudur. Vurğulayaq ki, 'boru plaşkaları' termini kəsici və kor/kəsici plaşkaları əhatə etmir.",
      "Səhvdir. Bütün boru plaşkalarından aləti asmaq olur.",
    ],
  },
  {
    question:
      "Plaşkalar haqqında aşağıdakı ifadə doğru, yoxsa səhvdir: Plaşkalar konstruksiyasına görə təzyiqi həm aşağıdan, həm də yuxarıdan saxlamaq üçün nəzərdə tutulub.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Səhvdir. Plaşkalar konstruksiyasına görə təzyiqi ancaq aşağıdan saxlamalıdır.",
      "Doğrudur. Plaşkalar konstruksiyasına görə təzyiqi ancaq aşağıdan saxlamaq üçün nəzərdə tutulub.",
    ],
  },
  {
    question: "Plaşkanın bağlama nisbətinin düzgün tərifini seçin.",
    options: [
      "Plaşkanın rezininin sahəsinin onun metal hissəsinin sahəsinə olan nisbəti.",
      "Quyudakı hər hansı bir təzyiqin preventoru bu təzyiq üzərində bağlamaq üçün plaşkaya tələb olunan işçi (sistemdəki) təzyiqə nisbəti.",
      "Quyudakı hər hansı bir təzyiq üzərində plaşkanı açmaq üçün tələb olunan işçi təzyiq.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Əlaqəsiz təsvirdir.",
      "Bu, həmin terminin düzgün tərifidir. Bağlama nisbəti quyudakı təzyiqlə plaşkanı bağlamaq üçün tələb olunan işçi təzyiq arasındakı nisbətdir.",
      "Bu, plaşkanın açma nisbətinin tərifidir.",
    ],
  },
  {
    question:
      "Verilir: Preventor blokunun nominal təzyiqi 15000 psi, Plaşkanın bağlama nisbəti 7:1, Plaşkanın açma nisbəti 3:1, Akkumulyatorun təzyiqi 3000 psi. Maksimal quyuağzı təzyiqdə plaşkaları bağlamaq üçün tələb olunan minimal təzyiq nə qədərdir?",
    options: ["1500 psi", "2000 psi", "2143 psi", "3000 psi"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 2,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
      "Maksimal quyuağzı təzyiqdə plaşkaları bağlamaq üçün tələb olunan minimal təzyiq = 15000 / 7 = 2143 psi.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Verilir: Preventor blokunun nominal təzyiqi 15000 psi, Plaşkanın bağlama nisbəti 7:1, Plaşkanın açma nisbəti 3:1, Akkumulyatorun təzyiqi 3000 psi. Bağlı quyudakı maksimal təzyiqdə plaşkaları açmaq olar?",
    options: ["3000 psi", "6000 psi", "9000 psi", "15000 psi"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 2,
    optionExplanations: [
      "Bu, akkumulyatorun təzyiqidir, maksimal açma təzyiqi deyil.",
      "Səhv hesablamanın nəticəsidir.",
      "Bağlı quyudakı maksimal təzyiqdə plaşkaları açmaq üçün tələb olunan təzyiq = 3000 × 3 = 9000 psi.",
      "Bu, preventor blokunun nominal təzyiqidir.",
    ],
  },
  {
    question:
      "API RP 53 normativlərinə görə aşağıdakı komponentlərin bağlanması maksimum nə qədər vaxt götürməlidir? Yerüstü preventor:",
    options: [
      "13 5/8' 15K Plaşka - 30 saniyə, 21 1/4' 5K Universal preventor - 45 saniyə, 16 3/8' 5K Universal preventor - 30 saniyə, 11' 5K Plaşka - 30 saniyə",
      "13 5/8' 15K Plaşka - 45 saniyə, 21 1/4' 5K Universal preventor - 30 saniyə, 16 3/8' 5K Universal preventor - 45 saniyə, 11' 5K Plaşka - 30 saniyə",
      "13 5/8' 15K Plaşka - 30 saniyə, 21 1/4' 5K Universal preventor - 30 saniyə, 16 3/8' 5K Universal preventor - 45 saniyə, 11' 5K Plaşka - 45 saniyə",
      "13 5/8' 15K Plaşka - 45 saniyə, 21 1/4' 5K Universal preventor - 45 saniyə, 16 3/8' 5K Universal preventor - 30 saniyə, 11' 5K Plaşka - 30 saniyə",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 0,
    optionExplanations: [
      "Yerüstü preventor: 13 5/8' 15K Plaşka - 30 saniyə; 21 1/4' 5K Universal preventor - 45 saniyə; 16 3/8' 5K Universal preventor - 30 saniyə; 11' 5K Plaşka - 30 saniyə. Bu API RP 53 normativlərinə uyğundur.",
      "Səhvdir. 21 1/4' 5K Universal preventor 45 saniyə, 16 3/8' 5K Universal preventor isə 30 saniyə olmalıdır.",
      "Səhvdir. 21 1/4' 5K Universal preventor 45 saniyə, 16 3/8' 5K Universal preventor isə 30 saniyə olmalıdır.",
      "Səhvdir. 13 5/8' 15K Plaşka 30 saniyə, 21 1/4' 5K Universal preventor 45 saniyə olmalıdır.",
    ],
  },
  {
    question:
      "Aşağıdakı 4 kipləşdiricinin hər birinin hansı flansla (API 6B və ya API 6BX) işlənə biləcəyini göstərin: Tip R Oktagonal, Tip R Oval, Tip RX, Tip BX. Bu kipgəclərdən hansı ikisi xəttdəki təzyiq hesabına kipləşmə yaradır?",
    options: [
      "R Oktagonal - 6B, R Oval - 6B, RX - 6B, BX - 6BX; Təzyiq hesabına kipləşən: RX və BX",
      "R Oktagonal - 6BX, R Oval - 6BX, RX - 6B, BX - 6B; Təzyiq hesabına kipləşən: R Oktagonal və R Oval",
      "R Oktagonal - 6B, R Oval - 6BX, RX - 6BX, BX - 6B; Təzyiq hesabına kipləşən: RX və BX",
      "R Oktagonal - 6BX, R Oval - 6B, RX - 6B, BX - 6BX; Təzyiq hesabına kipləşən: R Oktagonal və R Oval",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 0,
    optionExplanations: [
      "a) Tip R Oktagonal - 6B; Tip R Oval - 6B; Tip RX - 6B; Tip BX - 6BX. b) Xəttdəki təzyiq hesabına kipləşmə yaradan kipgəclər: RX və BX.",
      "Səhvdir. R Oktagonal və R Oval 6B, RX 6B, BX isə 6BX flansı ilə işlənir.",
      "Səhvdir. R Oktagonal və R Oval 6B, RX 6B, BX isə 6BX flansı ilə işlənir.",
      "Səhvdir. R Oktagonal və R Oval 6B, RX 6B, BX isə 6BX flansı ilə işlənir.",
    ],
  },
  {
    question:
      "API kipləşdiriciləri və flansları barədə aşağıdakı ifadə doğru, yoxsa səhvdir: Təzyiqlə kipləşən kipgəclərdən təkrar istifadə oluna bilər.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Səhvdir. Təzyiqlə kipləşən kipləşdiricilər işlədilən zaman kipləşmə boltların sıxılma momenti hesabına yox, xəttdəki təzyiq hesabına yaranır. Xəttdə təzyiq yaranan kimi, kipləşdirici müəyyən dərəcədə deformasiyaya uğrayaraq oturduğu yuvaya sıxılır və kipləşmə yaradır. Ona görə də, onları ikinci dəfə başqa bir yuvada yerləşdirəndə yeni formanı tam almaya bilər.",
      "Doğrudur. Təzyiqlə kipləşən kipgəclərdən təkrar istifadə oluna bilməz.",
    ],
  },
  {
    question:
      "API kipləşdiriciləri və flansları barədə aşağıdakı ifadə doğru, yoxsa səhvdir: Flansın nominal ölçüsü onun üçün tələb olunan kipləşdiricinin diametridir.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Səhvdir. Flansın nominal diametri onun daxili diametridir.",
      "Doğrudur. Flansın nominal ölçüsü onun daxili diametridir, kipləşdiricinin diametri deyil.",
    ],
  },
  {
    question:
      "Preventor blokunun nominal təzyiqi barədə aşağıdakı ifadə doğru, yoxsa səhvdir: Preventor blokunun nominal təzyiqi onun konstruksiyasına görə içəridən saxlaya biləcəyi maksimal təzyiqdir.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 0,
    optionExplanations: [
      "Bu, preventorun nominal təzyiqinin tərifidir.",
      "Səhvdir. Preventor blokunun nominal təzyiqi onun içəridən saxlaya biləcəyi maksimal təzyiqdir.",
    ],
  },
  {
    question:
      "Preventor blokunun nominal təzyiqi barədə aşağıdakı ifadə doğru, yoxsa səhvdir: Qazılası quyular üçün preventorları seçərkən, onların nominal təzyiqinin müəyyən olunması üçün istifadə olunan meyar (şərt) quyu ağzında gözlənilən maksimal təzyiqdir.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 0,
    optionExplanations: [
      "Cavabı izah etmək üçün aşağıdakı nümunəyə baxaq: Tutaq ki, müəyyən yerdə quyu qazılmalıdır. Bu quyu üçün preventorun seçilməsi zamanı hökmən həmin nöqtədə gözlənilən maksimal quyuağzı təzyiq qiymətləndirilir. Tutaq ki, bu gözlənilən təzyiq 7000 psi – dır. Preventorların 2000 psi, 3000 psi, 5000 psi, 10000 psi, 15000 psi və s. təzyiqlərə hesablandığından bizim üçün ən əlverişli variant 10000 psi-lıq preventor olacaqdır. Beləliklə, biz bu preventoru seçərkən quyu ağzında gözlənilən maksimal təzyiqi əsas götürdük.",
      "Səhvdir. Qazılası quyular üçün preventorları seçərkən quyu ağzında gözlənilən maksimal təzyiq əsas götürülür.",
    ],
  },
  {
    question:
      "API normativlərinə görə preventorların təzyiq testi (sınağı) nə zaman keçirilməlidir? (Üç cavab)",
    options: [
      "Hər hansı texniki xidmətdən sonra.",
      "Yüksək təzyiq zonasına girməzdən əvvəl.",
      "Hər gün.",
      "Hər dəfə baltanı dəyişdikdən, və ya quyudibi yığmaya (AşQB, AQB) dəyişiklik edildikdən sonra.",
      "Hər dəfə mühafizə kəməri buraxıldıqdan sonra.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: [0, 1, 4],
    optionExplanations: [
      "Bunların hər üçü API-nın məsləhətidir. Hər hansı texniki xidmətdən sonra test keçirilməlidir.",
      "Bunların hər üçü API-nın məsləhətidir. Yüksək təzyiq zonasına girməzdən əvvəl test keçirilməlidir.",
      "Hər gün test keçirmək API tərəfindən tələb olunmur.",
      "Hər dəfə baltanı dəyişdikdən, və ya quyudibi yığmaya dəyişiklik edildikdən sonra test keçirmək API tərəfindən tələb olunmur.",
      "Bunların hər üçü API-nın məsləhətidir. Hər dəfə mühafizə kəməri buraxıldıqdan sonra test keçirilməlidir.",
    ],
  },
  {
    question:
      "Test tıxacı ilə təzyiq testi keçirərkən ondan aşağıda olan yan çıxış siyirtmələri açıq qalmalıdır. Bunun səbəbləri hansılardır? (İki cavab)",
    options: [
      "Test zamanı tal-bloka düşən yük həddindən artıq çoxalır.",
      "MB-nun və ya açıq lülənin zədələnməsinin qarşısını almaq üçün.",
      "Əgər onlar bağlı qalarsa tıxacı azad etmək üçün tərs dövran lazım gələcəkdir.",
      "Tıxacın buraxıb-buraxmadığını yoxlamaq üçün.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: [1, 3],
    optionExplanations: [
      "Test tıxacı mühafizə kəməri başlığının içərisinə oturulduqda tal-bloka düşən yük azalır. Buna görə də bu səbəb doğru deyil.",
      "Təzyiq sınağı zamanı test tıxacından istifadə edilərkən o, quyuağzı avadanlığın içərisinə oturulmalı və həmin yerdə quyunu hermetik şəkildə iki hissəyə ayırmalıdır. Əgər bu zaman hermetiklik yaranmırsa (tıxac təzyiqi buraxırsa) onda yuxarıdan verilən təzyiq ondan aşağıya - mühafizə kəmərinin başlığına və açıq lüləyə keçəcəkdir. Bu isə, MB-nu və ya layı zədələyə bilər. Ona görə də, bu hallarda tıxacın yerləşdiyi nöqtədən aşağıdakı fəzadan atmosferə çıxış yaradılır. Verilmiş sualda bu çıxışın rolunu mühafizə kəməri başlığının yan siyirtmələri oynayır.",
      "Test tıxacı ümumiyyətlə nə düz, nə də tərs dövrana imkan verir. Buna görə də bu səbəb doğru deyil.",
      "Tıxacın buraxıb-buraxmadığını yoxlamaq üçün yan siyirtmələr açıq qalır. Əgər tıxac buraxarsa, yan siyirtmələrdən axın müşahidə olunar.",
    ],
  },
  {
    question:
      "Hansı hallarda təzyiq testi zamanı tıxac tipli (TEST PLUG) sınaq alətinə nisbətən paker tipli ('CUP-TYPE') sınaq alətinə üstünlük verilir.",
    options: [
      "Heç bir fərqi yoxdur, onlar bir-birini tamamilə əvəz edir.",
      "Mühafizə kəmərinin başlığını, onun çıxışlarını və MB-ları ilə quyuağzı avadanlıq arasında hermetikliyi yoxlamaq istədikdə.",
      "Quyuağzı avadanlığa və ya mühafizə kəmərinə artıq təzyiq vermək istəmədikdə.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Düzgün cavabdan aydındır.",
      "Yuxarıda deyildi ki, test tıxacı mühafizə kəməri başlığının aşağısı ilə preventorun arasını bağlayır, və ona görə də ancaq preventorları və onlardan yuxarıda yerləşən avadanlıqları yoxlamağa imkan verir. Paker tipli tester isə kəmər başlığından bir qədər aşağıda yerləşdirilir. Ona görə də bu alət kəmər başlığının özünü, onun çıxışlarını, başlıqla preventor arasındakı kipləşdiriciləri təzyiq sınağı vasitəsilə yoxlamağa imkan verir.",
      "Yuxarıdakılardan aydındır.",
    ],
  },
  {
    question:
      "Preventor blokunun açma və bağlama şlanqlarını yerinə bağladıqdan sonra aşağıdakılardan ən birinci hansı yerinə yetirilməlidir?",
    options: [
      "Yavaş yuma təzyiqini götürmək.",
      "Akkumulyator balonlarını boşaltmaq və onların ilkin yükləmə təzyiqlərini yoxlamaq.",
      "Preventor blokunun hər bir funksiyasının işləyib-işləmədiyini yoxlamaq.",
      "Şlanqların dolması üçün bütün idarəetmə klapanlarını neytral (blok) vəziyyətinə qoymaq.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 2,
    optionExplanations: [
      "Aidiyyəti olmayan cavabdır.",
      "Aidiyyəti olmayan cavabdır.",
      "Şlanqlar indicə bağlandığı üçün onların buraxıb-buraxmamalarını və funksiyaların normal işləmələrini yoxlamaq təbiidir.",
      "Aidiyyəti olmayan cavabdır.",
    ],
  },
  {
    question:
      "API RP 53 normativlərinə görə alətə bağlanan təhlükəsizlik klapanları təzyiq testlərini keçməlidir: (İki cavab).",
    options: [
      "Preventor blokundan daha gec-gec.",
      "Hər dəfə preventorlar təzyiq testi keçəndə.",
      "Preventorlar sınanan təzyiqlə (maksimum 10000 psi).",
      "Top drayvın/Kvadratın yoxlandığı təzyiqə.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: [1, 2],
    optionExplanations: [
      "Düzgün deyil.",
      "Preventorlar HF-nı, təhlükəsizlik klapanları isə QB-nun içərisini bağlamaq üçündür. Bəzi hallarda təzahür zamanı alətin içərisində və çölündə təzyiqlər eyni ola bilər. Ona görə də onlar eyni rejimlə və eyni təzyiqlə yoxlanılmalıdır. Hər dəfə preventorlar təzyiq testi keçəndə təhlükəsizlik klapanları da testdən keçməlidir.",
      "Preventorlar HF-nı, təhlükəsizlik klapanları isə QB-nun içərisini bağlamaq üçündür. Bəzi hallarda təzahür zamanı alətin içərisində və çölündə təzyiqlər eyni ola bilər. Ona görə də onlar eyni rejimlə və eyni təzyiqlə yoxlanılmalıdır. Preventorlar sınanan təzyiqlə (maksimum 10000 psi) təhlükəsizlik klapanları da testdən keçməlidir.",
      "Top-drayv daha aşağı təzyiqə hesablana bilər.",
    ],
  },
  {
    question:
      "Şəkildə daxili preventor (birtərəfli klapan) verilmişdir. Onun hissələrini müəyyənləşdirin.\n[image32.png]",
    category: "Yerüstü quyular. Avadanlıq",
    questionType: "diagram-labeling",
    items: [
      { id: 1, label: "Klapanın yayı", correctAnswer: "8" },
      { id: 2, label: "Klapanın ucluğu", correctAnswer: "6" },
      { id: 3, label: "Azadedici mexanizm", correctAnswer: "3" },
      { id: 4, label: "Klapan", correctAnswer: "7" },
      { id: 5, label: "Klapanın yuvası", correctAnswer: "5" },
      { id: 6, label: "Daxili preventorun aşağı korpusu", correctAnswer: "9" },
      { id: 7, label: "Azadedici mexanizmin ştoku", correctAnswer: "2" },
      { id: 8, label: "Daxili preventorun yuxarı korpusu", correctAnswer: "4" },
      { id: 9, label: "Azadedici ştokun saxlayıcı bolt", correctAnswer: "1" },
    ],
  },
  {
    question: "Kürəli klapanın hissələrini müəyyənləşdirin.\n[image33.png]",
    category: "Yerüstü quyular. Avadanlıq",
    questionType: "diagram-labeling",
    items: [
      { id: 1, label: "Kürə", correctAnswer: "5" },
      { id: 2, label: "Aşağı yuva", correctAnswer: "3" },
      { id: 3, label: "Yuxarı yuva", correctAnswer: "4" },
      { id: 4, label: "Korpus", correctAnswer: "1" },
      { id: 5, label: "Açar yeri", correctAnswer: "2" },
    ],
  },
  {
    question:
      "Alətin içərisindən axın gəldiyi halda, kürəli klapanın ona birləşdirilməsi, birtərəfli klapanın birləşdirilməsindən asandır. Düzdür/Səhvdir",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 0,
    optionExplanations: [
      "Doğrudur. Birtərəfli klapanı aşağıdan yuxarıya axını buraxmadığından, axın olarsa onun alətə bağlanması çətinləşir. Təhlükəsizlik klapanı isə alətə açıq şəkildə bağlanır. Onun içərisini, bədənini alətə bağladıqdan sonra bağlayırlar.",
      "Səhvdir. Alətin içərisindən axın gəldiyi halda, kürəli klapanın birləşdirilməsi birtərəfli klapana nisbətən daha asandır.",
    ],
  },
  {
    question:
      "Birtərəfli klapanları bağlamaq üçün açar tələb olunur. Düzdür/Səhvdir",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Səhvdir. Birtərəfli klapanlar normal halda bağlı olurlar. Onları açmaq üçün isə açar yox, yuxarıdan aşağıya təzyiq verilir.",
      "Doğrudur. Birtərəfli klapanları bağlamaq üçün açar tələb olunmur, onlar normal halda bağlıdır.",
    ],
  },
  {
    question:
      "QBİT-i bilmək üçün kürəli klapanları nasosla məhlul vuraraq açmaq lazımdır. Düzdür/Səhvdir",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Səhvdir. Tam açılan klapanlar (təhlükəsizlik klapanları və ya kürəcikli klapanlar) açarın köməyi ilə açılır. Bağlı olduğu halda nasosları işlətməklə təzyiq yaradılması onları açmır.",
      "Doğrudur. Kürəli klapanları nasosla məhlul vuraraq açmaq olmaz, onlar açar vasitəsilə açılır.",
    ],
  },
  {
    question:
      "Kürəli klapan quyuya bağlı halda buraxılmamalıdır. Düzdür/Səhvdir",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 0,
    optionExplanations: [
      "Doğrudur. Əgər onlar quyuya bağlı halda buraxılarlarsa onda məhlul dövranı mümkün olmaz.",
      "Səhvdir. Kürəli klapan quyuya bağlı halda buraxılmamalıdır.",
    ],
  },
  {
    question:
      "Alətə bağlanan birtərəfli klapanlar (qapaqlı və ya yaylı) haqqında aşağıdakı ifadə doğru, yoxsa səhvdir: Birtərəfli klapanlar tərs dövrana imkan verir.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Səhvdir. Birtərəfli klapanlar ancaq yuxarıdan aşağıya axına imkan verir, tərs dövrana yox.",
      "Doğrudur. Birtərəfli klapanlar tərs dövrana imkan vermir.",
    ],
  },
  {
    question:
      "Alətə bağlanan birtərəfli klapanlar (qapaqlı və ya yaylı) haqqında aşağıdakı ifadə doğru, yoxsa səhvdir: Birtərəfli klapanlar endirmə zamanı laya təzyiqi artırır.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 0,
    optionExplanations: [
      "Doğrudur. Alətin endirilməsi zamanı birtərəfli klapan aşağıdan yuxarıya yolu bağladığı üçün laya olan təzyiqi artırır. Bu aşkardır. Bundan başqa qaldırma zamanı axının yolu açılsa da o, QB-nın daxili en kəsiyinin sahəsini azaltmaqla, az da olsa axına müqaviməti, və beləliklə də svab ehtimalını artırır.",
      "Səhvdir. Birtərəfli klapanlar endirmə zamanı laya təzyiqi artırır.",
    ],
  },
  {
    question:
      "Alətə bağlanan birtərəfli klapanlar (qapaqlı və ya yaylı) haqqında aşağıdakı ifadə doğru, yoxsa səhvdir: Birtərəfli klapanlar alətin içərisindən əks axının qarşısını alır.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 0,
    optionExplanations: [
      "Doğrudur - aşkardır.",
      "Səhvdir. Birtərəfli klapanlar alətin içərisindən əks axının qarşısını alır.",
    ],
  },
  {
    question:
      "Alətə bağlanan birtərəfli klapanlar (qapaqlı və ya yaylı) haqqında aşağıdakı ifadə doğru, yoxsa səhvdir: Birtərəfli klapanlar baltanın gözlərinin tutulmasının qarşısını alır.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 0,
    optionExplanations: [
      "Doğrudur. Birtərəfli klapanlar QB-nın içərisinə doğru əks axının qarşısını alır və oraya şlam, sement və ya başqa qırıntıların keçməsinə yol verməməklə baltanı tutulmaqdan qoruyur.",
      "Səhvdir. Birtərəfli klapanlar baltanın gözlərinin tutulmasının qarşısını alır.",
    ],
  },
  {
    question:
      "Alətə bağlanan birtərəfli klapanlar (qapaqlı və ya yaylı) haqqında aşağıdakı ifadə doğru, yoxsa səhvdir: Yuxarı laylardan qaz gözlənilirsə alətdə birtərəfli klapan olmalıdır.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 0,
    optionExplanations: [
      "Doğrudur. Yuxarı laylarda qaz olması ehtimalı vardırsa alətə əks klapanın qoyulması məsləhət görülür. Bu onun üçün edilir ki, quyu işləyərsə onun içərisindən qaz axını olmasın.",
      "Səhvdir. Yuxarı laylardan qaz gözlənilirsə alətdə birtərəfli klapan olmalıdır.",
    ],
  },
  {
    question:
      "Alətə bağlanan birtərəfli klapanlar (qapaqlı və ya yaylı) haqqında aşağıdakı ifadə doğru, yoxsa səhvdir: Birtərəfli klapanlar QBİT-ni əlavə tədbir görmədən manometrlərdən oxumağa imkan verir.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Səhvdir. Qazma alətində birtərəfli klapan varsa quyuda mənfi təzyiqlər balansı yaranan kimi o bağlanır. Bu zaman QBİT manometri ya sıfır ya da bir qalıq təzyiqi göstərir. Hər halda manometr həqiqi QBİT-i göstərmir. Bu halda QBİT-ni təyin etmək üçün alətin içərisilə quyuya çox aşağı sürətlə məhlul vururlar. QB-nin təzyiqi qalxmağa başlayır, amma HFİT əvvəlcə dəyişmir. Məhlulu vurmaqda davam edir və HFİT-ə nəzarət edirlər. Onun artmağa başladığı an QB-nin manometrinin göstərdiyi təzyiq QBİT-dir.",
      "Doğrudur. Birtərəfli klapanlar QBİT-ni əlavə tədbir görmədən manometrlərdən oxumağa imkan vermir.",
    ],
  },
  {
    question:
      "Endirmə zamanı alətdə birtərəfli klapan varsa, alətin içərisi müntəzəm surətdə yuxarıdan doldurulmalıdır. Əgər bu iş yerinə yetirilməzsə, nəticəsi nə olar? (İki cavab)",
    options: [
      "Alətin əzilməsi.",
      "Hava qabarcığı nəticəsində quyudibi təzyiqin azalması.",
      "Rayzerin əzilməsi.",
      "Məhlul itkisi.",
      "Alətin quyuda tutulması.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: [0, 1],
    optionExplanations: [
      "Aydındır ki, əgər QB uzun müddət doldurulmazsa, HF-dakı məhlulun hidrostatikası onu əzə bilər.",
      "Belə situasiyada QB uzun fasilədən sonra doldurulduqda onun içərisində hava qabarcığı qala bilər. Endirməni qurtarıb məhlul dövranına başlayarkən həmin hava qabarcığı HF-ya düşdükdə QT-ni azaldar.",
      "Söhbət quru quyularından gedir.",
      "Söhbət quru quyularından gedir.",
      "Söhbət quru quyularından gedir.",
    ],
  },
  {
    question:
      "Separatorun U- formalı borusunun içərisindəki məhlulun sıxlığı 11.3 ppg-dir.\n[image34.png]\n\nQazın vibroələklərə keçməməsi şərtilə MQS-nın içərisindəki təzyiq maksimum hansı qiyməti ala bilər (maksimal təhlükəsiz işçi təzyiq)?",
    options: ["4,2 psi", "5,8 psi", "6,4 psi", "7,1 psi"],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 1,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "10 x 11,3 x 0,052 = 5,8 psi. Qazın vibroələklərə keçməməsi şərtilə MQS-nın içərisindəki təzyiq maksimum 5,8 psi qiymətini ala bilər.",
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Boğmanın verilmiş sürətində MQS-nun içərisindəki faktiki təzyiqi təyin edən aşağıdakılardan hansıdır?\n[image34.png]",
    options: [
      "MQS-nun diametri və hündürlüyü.",
      "Maye tıxacın (U-şəkilli borunun) hündürlüyü və diametri.",
      "MQS-nun quyudan gələn axın xəttindən nə qədər hündürlükdə yerləşməsi.",
      "Çıxış xəttinin uzunluğu və diametri.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 3,
    optionExplanations: [
      "Səhv cavabdır. MQS-nun diametri və hündürlüyü onun daxilindəki təzyiqə birbaşa təsir etmir.",
      "Səhv cavabdır. Maye tıxacın hündürlüyü və diametri deyil, çıxış xəttinin parametrləri təzyiqi müəyyən edir.",
      "Səhv cavabdır. MQS-nun quyudan gələn axın xəttindən hündürlüyü faktiki təzyiqə təsir etmir.",
      "Düzgün cavabdır. Çıxış xəttinin diametri və uzunluğu onun içərisində yaranan hidrodinamik müqaviməti, və beləliklə də MQS-in daxilində faktiki təzyiqi müəyyən edir.",
    ],
  },
  {
    question:
      "Drosselin/Ştuserin ümumiyyətlə preventor sistemindəki rolu nədən ibarətdir?",
    options: [
      "Fluidi məhlul çəninə yönəltməkdən.",
      "Məhlula düşmüş qarışıqları yandırma çalasına və ya məşələ yönəltməkdən.",
      "Quyunu yumşaq bağlamaqdan.",
      "Fluidləri quyudan yuyan zaman (boğma zamanı) izafi (əlavə) təzyiq saxlamaqdan.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 3,
    optionExplanations: [
      "Ştuserdən çıxan məhlul qazla qarışıq olduqda həmin qarışıq məhlul çəninə yox, MQS-ə yönəldilir.",
      "Cavab a-dan aydındır.",
      "Ştuser hər bir bağlama metodu zamanı bağlanmalıdır, təkcə yumşaq bağlama zamanı yox.",
      "Ştuser boğma zamanı dövran sistemində təzyiq altında olan ən sonuncu avadanlıqdır. Onun açılıb-bağlanması bütün sistemdə əlavə təzyiqin tənzimlənməsini təmin edir.",
    ],
  },
  {
    question:
      "Drossel manifoldunda ən azı iki drosselin yerləşdirilməsinin əsas səbəbi nədir?",
    options: [
      "Əlavə (izafi) təzyiqi azaltmaq.",
      "Məhlulla qazın ayrılmasını təmin etmək.",
      "MQS-nun yükünü azaltmaq.",
      "Əgər onlardan biri sıradan çıxarsa, digərindən istifadə etmək.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 3,
    optionExplanations: [
      "Yerüstü quyularda ikinci ştuserin bu məqsədlə istifadəsi elə bir fayda vermir.",
      "Məhlulla qazın ayrılması əsasən MQS-də gedir. Az miqdarda qalan qaz məhluldan deqazatorda kənarlaşdırılır.",
      "MQS-in yükünü azaltmaq üçün əlavə 'baypas' xətdən istifadə edilir. Ştuserlərin buna ümumiyyətlə aidiyyəti yoxdur.",
      "Ştuser quyuya nəzarətdə ən mühüm avadanlıqlardan biridir və ona görə də sistemdə onun sıradan çıxması halları üçün hökmən ehtiyat ştuser olmalıdır.",
    ],
  },
  {
    question:
      "API normativlərinə görə drosseldən sonrakı xəttlərin və ya 'baypas' xəttinin minimal diametri nə qədər olmalıdır?",
    options: [
      "2 düymə.",
      "3 düymə.",
      "14 düymə.",
      "Drossel xəttinin diametri qədər.",
    ],
    category: "Yerüstü quyular. Avadanlıq",
    correctIndex: 3,
    optionExplanations: [
      "Səhv cavabdır.",
      "Səhv cavabdır.",
      "Səhv cavabdır.",
      "Bu API normatividir. Drosseldən sonrakı xətlərin və ya 'baypas' xəttinin minimal diametri drossel xəttinin diametri qədər olmalıdır.",
    ],
  },
  {
    question:
      "Dövran qazma nasosu ilə aparılır. Alətin içərisi ilə quyuya vurulan məhlul qayıdarkən hidravlik (distansion) drosseldən və MQS-dan keçir. Şəklə əsasən hansı siyirtmələr açıq olmalıdır?\n[image69.png]",
    category: "Yerüstü quyular. Avadanlıq",
    questionType: "diagram-labeling",
    items: [
      { id: 1, label: "Siyirtmə nömrəsi", correctAnswer: "1" },
      { id: 2, label: "Siyirtmə nömrəsi", correctAnswer: "3" },
      { id: 3, label: "Siyirtmə nömrəsi", correctAnswer: "6" },
      { id: 4, label: "Siyirtmə nömrəsi", correctAnswer: "7" },
      { id: 5, label: "Siyirtmə nömrəsi", correctAnswer: "8" },
      { id: 6, label: "Siyirtmə nömrəsi", correctAnswer: "9" },
      { id: 7, label: "Siyirtmə nömrəsi", correctAnswer: "10" },
      { id: 8, label: "Siyirtmə nömrəsi", correctAnswer: "16" },
    ],
  },
  {
    question:
      "Dövran sement nasosu ilə aparılır. Boğma xətti ilə quyuya vurulan məhlul qayıdarkən manual drosseldən və MQS-dan keçir. Şəklə əsasən hansı siyirtmələr açıq olmalıdır?\n[image70.png]",
    category: "Yerüstü quyular. Avadanlıq",
    questionType: "diagram-labeling",
    items: [
      { id: 1, label: "Siyirtmə nömrəsi", correctAnswer: "2" },
      { id: 2, label: "Siyirtmə nömrəsi", correctAnswer: "4" },
      { id: 3, label: "Siyirtmə nömrəsi", correctAnswer: "5" },
      { id: 4, label: "Siyirtmə nömrəsi", correctAnswer: "6" },
      { id: 5, label: "Siyirtmə nömrəsi", correctAnswer: "7" },
      { id: 6, label: "Siyirtmə nömrəsi", correctAnswer: "13" },
      { id: 7, label: "Siyirtmə nömrəsi", correctAnswer: "14" },
      { id: 8, label: "Siyirtmə nömrəsi", correctAnswer: "15" },
      { id: 9, label: "Siyirtmə nömrəsi", correctAnswer: "16" },
    ],
  },

  {
    question: "Aşağıdakı suallara cavab verin.\n[image71.png]",
    category: "Yerüstü quyular. Avadanlıq",
    questionType: "diagram-labeling",
    items: [
      {
        id: 1,
        label: "a) Universal preventoru təmir etmək olarmı? (b/x)",
        correctAnswer: "b",
        explanation:
          "Boğma və ştuser xəttlərinin çıxışları yuxarı plaşkalardan aşağıdır. Quyu yuxarı plaşkalarla bağlandığına və alət quyuda olduğuna görə normal dövran (yəni alətin içərisilə aşağı və ştuser xətti ilə yuxarı) mümkündür.",
      },
      {
        id: 2,
        label: 'b) 5" plaşkalar 3½" plaşkaya dəyişdirilə bilərmi? (b/x)',
        correctAnswer: "x",
        explanation:
          'Alət quyuda olmadığına görə onu ancaq kor/kəsici plaşka və ya universal preventorla bağlamaq olar. Bu zaman hər iki 5" plaşka olan yer təzyiq altında qalacaqdır. Ona görə də onların heç birini açıb dəyişmək olmaz.',
      },
      {
        id: 3,
        label:
          "c) Mühafizə kəməri başlığının çıxış siyirtmələri təmir oluna bilərmi? (b/x)",
        correctAnswer: "x",
        explanation:
          "Əgər quyu universal preventorla bağlanarsa mühafizə kəməri başlığının çıxış siyirtmələri təzyiq altında qalacaqdır. Ona görə də onları təmir etmək olmayacaqdır.",
      },
    ],
  },
  {
    question: "Aşağıdakı suallara cavab verin.\n[image72.png]",
    category: "Yerüstü quyular. Avadanlıq",
    questionType: "diagram-labeling",
    items: [
      {
        id: 1,
        label:
          'a) Alət quyudadır və o, 5" plaşka ilə bağlanmışdır. Əsas hidravlik siyirtmələri (HCR) təmir etmək olarmı? (b/x)',
        correctAnswer: "b",
        explanation:
          "Quyunun hansı preventorla bağlanmasından asılı olmayaraq manual siyirtmələri bağlayaraq hidravlik siyirtmələri təmir etmək olar.",
      },
      {
        id: 2,
        label:
          "b) Quyu kor/kəsici plaşka ilə bağlanmışsa, hidravlik siyirtmələri (HCR) təmir etmək olarmı? (b/x)",
        correctAnswer: "b",
        explanation:
          "Quyunun hansı preventorla bağlanmasından asılı olmayaraq manual siyirtmələri bağlayaraq hidravlik siyirtmələri təmir etmək olar.",
      },
      {
        id: 3,
        label:
          'c) Alət quyudadır və o, 5" plaşka ilə bağlanmışdır. Preventor blokuna daha bir cüt 5" plaşka əlavə oluna bilərmi? (b/x)',
        correctAnswer: "b",
        explanation:
          'Əgər alət quyudadırsa və o 5" plaşka ilə bağlanmışsa, onda kor/kəsici plaşka olan yer təzyiq altında olmaz və onu açaraq 5" plaşka ilə əvəz etmək və beləliklə preventor blokuna daha bir 5" plaşka əlavə etmək olar.',
      },
    ],
  },
  {
    question:
      "Sualtı quyuların yuxarı hissəsi qazılan zaman əsas təhlükə nədir?",
    options: [
      "Yuxarı/Dayaz laylardan gələn qaz",
      "QB-nun quyuda tutulması",
      "Məhlulla problemlər",
      "Təchizat problemləri",
    ],
    category:
      "Sualtı quyular. Nəzəriyyə. Yuxarı hissənin qazılması (preventorsuz)",
    correctIndex: 0,
    optionExplanations: [
      "Statistik məlumatlara görə yuxarı laylardan gələn qaz dəniz qurğuları üçün ən böyük təhlükə yaradan amildir. Əgər belə qaz quyuya daxil olarsa quyunu bağlamaq mümkün olmadığından onu divertorun köməyilə qurğudan kənarlaşdırırlar. Üzən qurğularda bu əməliyyatlar əksər hallarda müvəffəqiyyətsizliklə qurtarır. Bəzən qaz özünə quyunun çölü ilə səthə yol tapır. Bu hadisəyə qrifon deyilir. Qrifon quyunun içərisindən gələn axına nisbətən daha təhlükəlidir, çünki o tam nəzarətsiz baş verir. Əgər qazma qurğusu özüqalxandırsa, qaz onun ayaqlarının yanındakı suxurları dağıdaraq boşalda və həmin qurğunun aşmasına gətirib çıxara bilir. Əgər qurğu üzən qurğudursa suya düşən qaz onun xüsusi çəkisini azalda bilər və nəticədə Arximed qüvvəsi azaldığına görə üzən qurğu bata bilər. Yuxarıdakılardan əlavə, qurğunun tipindən asılı olmayaraq onlara üzən vasitələrlə (gəmi, qayıq və s.) yaxınlaşmaq təhlükəli olur. Belə halların sonu əksər hallarda yanğın və qurğunun itirilməsi ilə qurtarır.",
      "Bunların heç biri yuxarı laylardan gələn qaz qədər təhlükəli deyil.",
      "Bunların heç biri yuxarı laylardan gələn qaz qədər təhlükəli deyil.",
      "Bunların heç biri yuxarı laylardan gələn qaz qədər təhlükəli deyil.",
    ],
  },
  {
    question:
      "Əgər sualtı quyu qazılan yerdə yuxarı laylarda qazın təzahür ehtimalı varsa, aşağıdakılardan hansı nəzərdə tutulmalıdır? (Üç cavab)",
    options: [
      "Böyük diametrli quyunun qazılması",
      "Kiçik diametrli quyunun qazılması (pilot quyusu)",
      "Qaldırmanın nasosları işlədə-işlədə yerinə yetirilməsi",
      "Məhlulun özlülüyünün yüksək olması",
      "Alətə birtərəfli klapanın yerləşdirilməsi",
    ],
    category:
      "Sualtı quyular. Nəzəriyyə. Yuxarı hissənin qazılması (preventorsuz)",
    correctIndex: [1, 2, 4],
    optionExplanations: [
      "Böyük diametrli quyunun qazılması heç də yaxşı praktika deyil. Qazılmış suxurların həcmi böyük olduğundan HF-ə böyük miqdarda düşən şlam orada yolverilməz müsbət təzyiqlər balansına gətirib çıxara bilər. Digər tərəfdən əgər layda qaz vardırsa, HF-ə düşən qazın miqdarı həddindən artıq çox ola bilər ki, bu da orada hidrostatikanın azalmasına və quyunun işləməsinə başqa amillərlə birlikdə kömək edə bilər.",
      "Pilot quyusu, yuxarı layların öyrənilməsi məqsədilə preventorun qoyulacağı dərinliyə qədər qazılan kiçik diametrli quyudur. Operatorun, və ya qazma şirkətinin siyasətindən asılı olaraq onu ya əsas quyunun yerində, ya da oraya yaxın bir yerdə qazırlar. Birinci halda sonra onu əsas quyunun ölçüsünə qədər genişləndirərək qazmanı davam etdirirlər. İkinci halda onu sementləyərək əsas quyunun yerinə keçir və əsas (böyük diametrli) quyunun qazılmasına başlayırlar. Pilot quyusunun diametrinin kiçik olmasının müəyyən üstünlükləri vardır. Məsələn, onun diametri kiçik olduğundan həlqəvi fəzada hidrodinamik itkilər daha böyük olur ki, bu da təzahürün qarşısını almağa kömək edir. İkinci üstünlük ondadır ki, əsas quyunun yerində qazıldığı zaman o, həm şlamın, həm də lay fluidinin bir hissəsini əvvəlcədən quyudan çıxarır.",
      "Qaldırma zamanı nasoslar işlədilərsə bu həm qalxmaqda olan baltanın altını məhlulla doldurmaqla svabın qarşısını alar, həm də həlqəvi fəzada məhlulun hərəkəti nəticəsində müəyyən qədər sürtünmə yaratmaqla quyudibi təzyiqi artırar.",
      "Məhlulun özlülüyünün yüksək olması həlqəvi fəzada yüksək təzyiq itkisi ilə, və nəticədə quyudibi təzyiqin artması ilə nəticələnəcəkdir. Deməli layın yarılma ehtimalı artacaqdır. Bundan sonra suyun vurulması isə quyudibi təzyiqin kəskin şəkildə azalması deməkdir. Bu isə quyunun işləmə ehtimalını artırır.",
      "Belə hallarda alətə birtərəfli klapanın buraxılması da vacibdir. O, heç olmazsa alətin içərisindən axının gəlməsinin qarşısını alır.",
    ],
  },
  {
    question:
      "Sualtı quyularda buruğun hərəkətinin təsiri zamanı aşağıdakılardan hansı ikisi təzahürün göstəricisidir? (İki cavab)",
    options: [
      "Aktiv çəndə səviyyənin düşməsi",
      "Aktiv çəndə səviyyənin qalxması",
      "Quyudan gələn axının artması",
      "Qazmanın sürətinin artması",
      "Qazmanın sürətinin azalması",
    ],
    category: "Sualtı quyular. Nəzəriyyə. Buruğun hərəkətinin təsiri",
    correctIndex: [1, 2],
    optionExplanations: [
      "Məhlul çənində səviyyənin düşməsi təzahürün yox, məhlul itkisinin göstəricisidir.",
      "Aktiv çəndə səviyyənin qalxması təzahürün göstəricisidir. Aydındır.",
      "Quyudan gələn axının artması təzahürün göstəricisidir. Aydındır.",
      "Qazmanın mexaniki sürətinin artması təzahürün göstəricisi yox, əlamətidir.",
      "Qazmanın mexaniki sürətinin aşağı düşməsi nə təzahürün əlaməti, nə də göstəricisidir.",
    ],
  },
  {
    question:
      "Sualtı quyularda buruğun hərəkətinin təsiri zamanı aşağıdakılardan hansılar təzahürün aşkarlanmasını çətinləşdirə bilər? (Üç cavab)",
    options: [
      "Hava şəraiti",
      "Kran əməliyyatları",
      "Ballast əməliyyatları",
      "Eyni zamanda üç qazma nasosunun işlədilməsi",
      "Növbətçi gəmilərin çağrıla bilməsi",
    ],
    category: "Sualtı quyular. Nəzəriyyə. Buruğun hərəkətinin təsiri",
    correctIndex: [0, 1, 2],
    optionExplanations: [
      "Hava şəraiti qurğunun vəziyyətini dəyişir və buna görə də quyudan gələn əks axının artıb-azaldığını və ya aktiv çəndə səviyyənin qalxdığını və ya düşdüyünü müəyyənləşdirmək bir qədər çətinləşir.",
      "Kran əməliyyatları qurğunun vəziyyətini dəyişir və buna görə də quyudan gələn əks axının artıb-azaldığını və ya aktiv çəndə səviyyənin qalxdığını və ya düşdüyünü müəyyənləşdirmək bir qədər çətinləşir.",
      "Ballast əməliyyatları qurğunun vəziyyətini dəyişir və buna görə də quyudan gələn əks axının artıb-azaldığını və ya aktiv çəndə səviyyənin qalxdığını və ya düşdüyünü müəyyənləşdirmək bir qədər çətinləşir.",
      "Aidiyyəti olmayan cavabdır.",
      "Aidiyyəti olmayan cavabdır.",
    ],
  },
  {
    question:
      "Sualtı quyularda məhlulun dövran sistemi zamanı qazma zamanı aşağıdakılardan hansılar quyudibi təzyiqə təsir edir? (İki cavab)",
    options: [
      "Nasosdan rotora qədər olan xəttlərdə (Səth xəttlərində) təzyiq itkiləri",
      "Preventordan aşağıdakı həlqəvi fəzada təzyiq itkiləri",
      "Baltada təzyiq itkisi",
      "Alətin içərisində təzyiq itkisi",
      "Rayzerdəki təzyiq itkiləri",
    ],
    category: "Sualtı quyular. Nəzəriyyə. Məhlulun dövran sistemi",
    correctIndex: [1, 4],
    optionExplanations: [
      "Bu təzyiq itkiləri baltaya qədər baş verdiyindən onlar quyudibi təzyiqə təsir etmir.",
      "Məlumdur ki, HF-da quyunun dibindən joloba qədər baş verən hidrodinamik itkilər laya əlavə təzyiq verir.",
      "Bu təzyiq itkiləri baltaya qədər baş verdiyindən onlar quyudibi təzyiqə təsir etmir.",
      "Bu təzyiq itkiləri baltaya qədər baş verdiyindən onlar quyudibi təzyiqə təsir etmir.",
      "Məlumdur ki, HF-da quyunun dibindən joloba qədər baş verən hidrodinamik itkilər laya əlavə təzyiq verir.",
    ],
  },
  {
    question:
      "Sualtı quyularda məhlulun dövran sistemi zamanı əgər boğma zamanı nasosun sürəti artırılarsa, amma başqa heç bir tədbir görülməzsə, onda quyudibi təzyiq necə dəyişər?",
    options: ["Artar", "Azalar"],
    category: "Sualtı quyular. Nəzəriyyə. Məhlulun dövran sistemi",
    correctIndex: 0,
    optionExplanations: [
      "Boğma zamanı nasosun sürəti artırılarsa və heç bir tədbir görülməzsə, ştuserin təzyiqi artdığından quyudibi təzyiq artar. Onun sabitliyini təmin etmək üçün ştuseri açaraq HF-nın təzyiqini müəyyən qədər azaltmaq lazımdır.",
      "Quyudibi təzyiqin azalması nasosun sürətinin analoji vəziyyətdə azaldılması zamanı baş verərdi.",
    ],
  },
  {
    question:
      "Sualtı quyularda məhlulun dövran sistemi zamanı verilir: Alət üzrə/Şaquli dərinlik 12000 ft, Rayzerin uzunluğu 1000 ft, Məhlulun xüsusi çəkisi 13,6 ppg, Nasosun sürəti 100 spm. Təzyiq itkiləri: Səth xəttlərində 100 psi, Alətin içərisində 0,1 psi/ft, Baltada 1200 psi, Preventordan aşağıdakı HF-da 0,03 psi/ft, Rayzerdəki HF-da 0,02 psi/ft. Nasosun təzyiqini hesablayın.",
    options: ["2500 psi", "2650 psi", "2750 psi", "2850 psi"],
    category: "Sualtı quyular. Nəzəriyyə. Məhlulun dövran sistemi",
    correctIndex: 3,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
      "Dövran zamanı nasosun təzyiqi xəttlər boyu hidrodinamik itkilərin cəminə bərabərdir. Ona görə də axtarılan təzyiq: 100 (səthdəki xəttlər) + 12000 × 0,1 (alətin içərisi) + 1200 (balta) + 11000 × 0,03 (rayzerdən aşağı HF) + 1000 × 0,02 (rayzerin içərisindəki HF) = 100 + 1200 + 1200 + 330 + 20 = 2850 psi.",
    ],
  },
  {
    question:
      "Sualtı quyularda məhlulun dövran sistemi zamanı verilir: Alət üzrə/Şaquli dərinlik 12000 ft, Rayzerin uzunluğu 1000 ft, Məhlulun xüsusi çəkisi 13,6 ppg, Nasosun sürəti 100 spm. Təzyiq itkiləri: Səth xəttlərində 100 psi, Alətin içərisində 0,1 psi/ft, Baltada 1200 psi, Preventordan aşağıdakı HF-da 0,03 psi/ft, Rayzerdəki HF-da 0,02 psi/ft. Dövran zamanı quyudibi təzyiqi (Hidrodinamik quyudibi təzyiqi) hesablayın.",
    options: ["8500 psi", "8700 psi", "8836 psi", "9000 psi"],
    category: "Sualtı quyular. Nəzəriyyə. Məhlulun dövran sistemi",
    correctIndex: 2,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
      "Dövran zamanı (hidrodinamik) quyudibi təzyiq hidrostatik təzyiqlə HF-dakı hidrodinamik təzyiq itkilərinin cəminə bərabərdir. Hidrostatik təzyiq: 13,6 × 0,052 × 12000 = 8486 psi. Həlqəvi fəzada təzyiq itkisi: 11000 × 0,03 (rayzerdən aşağı) + 1000 × 0,02 (rayzer) = 330 + 20 = 350 psi. Buradan axtarılan təzyiq: 8486 + 350 = 8836 psi.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Sualtı quyularda məhlulun dövran sistemi zamanı verilir: Alət üzrə/Şaquli dərinlik 12000 ft, Rayzerin uzunluğu 1000 ft, Məhlulun xüsusi çəkisi 13,6 ppg, Nasosun sürəti 100 spm. Təzyiq itkiləri: Səth xəttlərində 100 psi, Alətin içərisində 0,1 psi/ft, Baltada 1200 psi, Preventordan aşağıdakı HF-da 0,03 psi/ft, Rayzerdəki HF-da 0,02 psi/ft. Ekvivalent dövran sıxlığını hesablayın.",
    options: ["13,8 ppg", "14,0 ppg", "14,2 ppg", "14,4 ppg"],
    category: "Sualtı quyular. Nəzəriyyə. Məhlulun dövran sistemi",
    correctIndex: 2,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
      "Ekvivalent dövran sıxlığı = 13,6 + 350 / (0,052 × 12000) = 13,6 + 350/624 = 13,6 + 0,56 = 14,2 ppg.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Sualtı quyularda məhlulun dövran sistemi zamanı ştuser xəttində sürtünmə (ŞXS) nasosların işə salınması zamanı quyudibi təzyiqə necə təsir edir?",
    options: ["Təsir etmir", "Azaldır", "Artırır"],
    category: "Sualtı quyular. Nəzəriyyə. Məhlulun dövran sistemi",
    correctIndex: 2,
    optionExplanations: [
      "c-dən aydındır.",
      "c-dən aydındır.",
      "Nasosun işə salınması zamanı ştuser xəttində sürtünmə (hidrodinamik müqavimət) əmələ gəlir. Bu xətt HF-nin davamı olduğuna görə bu sürtünmə laya artıq təzyiq verir.",
    ],
  },
  {
    question:
      "Sualtı quyularda məhlulun dövran sistemi zamanı aşağıdakılardan hansı ŞXS-nin təyin edilməsinin düzgün yoludur? (Üç cavab)",
    options: [
      "Məhlul boğma və ya ştuser xətti ilə vurulur. Axın jolobdan qayıdır. Bu zaman nasosun təzyiqi ŞXS – dir.",
      "Məhlul boğma xətti ilə quyuya vurulur. Qayıdan axın alətin içərisi ilə qalxır. Bu zaman nasosun təzyiqi ŞXS-dir.",
      "Məhlul rayzerlə quyuya vurulur. Qayıdan axın boğma xətti ilə qalxır. Bu zaman nasosun təzyiqi ŞXS-nin yarısıdır.",
      "YYT məhlulun normal dövran yolu ilə (axın joloba qayıtmaqla) götürülür. Sonra YYT, qayıdan axın ştuser xətti ilə qayıtmaqla götürülür. İkinci ilə birincinin fərqi ŞXS-dir.",
      "Məhlul boğma xətti ilə quyuya vurulur. Qayıdan axın ştuserdən buraxılır. Bu zaman ŞXS nasosun təzyiqinin yarısına bərabərdir.",
    ],
    category: "Sualtı quyular. Nəzəriyyə. Məhlulun dövran sistemi",
    correctIndex: [0, 3, 4],
    optionExplanations: [
      "Bu, müəyyən olunmuş prosedurlardan biridir. Məhlul boğma və ya ştuser xətti ilə vurulur. Axın jolobdan qayıdır. Bu zaman nasosun təzyiqi ŞXS-dir.",
      "Bu faktiki olaraq tərs dövrandır və oraya alətin içərisindəki təzyiq itkiləri də daxil olacaqdır. Bizə isə ancaq ştuser xəttindəki təzyiq lazımdır.",
      "Bu cür dövran ümumiyyətlə çətin ki, mümkün olsun.",
      "Bu, müəyyən olunmuş prosedurlardan biridir. YYT məhlulun normal dövran yolu ilə (axın joloba qayıtmaqla) götürülür. Sonra YYT, qayıdan axın ştuser xətti ilə qayıtmaqla götürülür. İkinci ilə birincinin fərqi ŞXS-dir.",
      "Bu, müəyyən olunmuş prosedurlardan biridir. Məhlul boğma xətti ilə quyuya vurulur. Qayıdan axın ştuserdən buraxılır. Bu zaman ŞXS nasosun təzyiqinin yarısına bərabərdir.",
    ],
  },
  {
    question:
      "Sualtı quyularda bağlama metodları zamanı aşağıdakılardan hansı üzən qazma qurğusunda sərt bağlamanı düzgün təsvir edir?",
    options: ["A variantı", "B variantı", "C variantı"],
    category: "Sualtı quyular. Nəzəriyyə. Bağlama metodları",
    correctIndex: 2,
    optionExplanations: [
      "Burada ştuser açıq vəziyyətdə olmuşdur, ona görə də bu sərt metod deyil.",
      "Burada əvvəlcə əsas siyirtmələr açılır, sonra preventor bağlanır. Ona görə də bu sərt metod deyildir.",
      "Müəyyən edilmiş metoddur. C variantı: Aləti dibdən qaldıraraq onu preventorun bağlanması üçün uyğun vəziyyətə gətirin. Top drayvı və nasosları saxlayın. Universal preventoru bağlayın. Ştuser bağlı olduğu halda əsas yan siyirtməni açın. Universal preventorun təzyiqini stripinqə (alətin bağlı preventorun içərisilə hərəkətinə) imkan verəcək dərəcədə azaldın. Boruların birləşməsini (muftanı) alətin asılacağı plaşkadan bir qədər yuxarıda yerləşdirin. Plaşkanı bağlayın. Aləti aşağı buraxaraq muftanı plaşkanın üstünə oturdun. Kompensatorun təzyiqini alətin çəkisinin yarısını götürəcək dərəcədə azaldın. Təzyiqləri qeyd edin.",
    ],
  },
  {
    question:
      "Sualtı quyularda bağlama metodları zamanı nə üçün qazmaçının qabarmalar və çəkilmələr barədə məlumatı olmalıdır?",
    options: [
      "Preventorların bağlama/açma təzyiqlərini nizamlamaq üçün",
      "Alətin preventorların bağlanması üçün uyğun vəziyyətinin müəyyən edilməsi üçün",
      "Buruğun hərəkətinin kompensasiyası məqsədilə baltaya düşən yükü və qazmanın mexaniki sürətinin müəyyən edilməsi üçün",
    ],
    category: "Sualtı quyular. Nəzəriyyə. Bağlama metodları",
    correctIndex: 1,
    optionExplanations: [
      "Aidiyyəti olmayan cavabdır.",
      "Quyunun bağlanması zamanı qazma borusu birləşmələrinin (muftaların) preventorlara uyğun vəziyyətə gətirilməsi üçün qazma meydançasından preventora qədər olan məsafə dəqiq məlum olmalıdır. Əgər dənizdə qabarma və ya çəkilmə olarsa suyun dərinliyi, və deməli rotordan preventora qədər olan məsafə, dəyişir. Ona görə də qazmaçı qabarma və çəkilmənin nə qədər olduğunu bilməsə, bu məsafəni hesablaya bilmir.",
      "Aidiyyəti olmayan cavabdır.",
    ],
  },
  {
    question:
      "Sualtı quyularda bağlama metodları zamanı quyu qaldırma-endirmə zamanı işləyir. Onu bağlamaq lazımdır. Aşağıdakılardan hansı ən birinci yerinə yetirilməlidir (hansı metod olursa-olsun)?",
    options: [
      "Alətə daxili preventor birləşdirmək. Sonra həmin daxili preventoru bağlamaq",
      "Universal preventoru bağlamaq",
      "Əsas siyirtmələri açmaq",
      "Alətə təhlükəsizlik klapanı (kürəli klapan) bağlamaq və həmin klapanı bağlamaq",
    ],
    category: "Sualtı quyular. Nəzəriyyə. Bağlama metodları",
    correctIndex: 3,
    optionExplanations: [
      "Daxili preventor mahiyyət etibarı ilə birtərəfli klapandır. Qaydalar tələb edir ki, onu alətə bağlamazdan əvvəl təhlükəsizlik klapanı bağlansın.",
      "Bunlar quyunun bağlanması prosesinin hissələridir. Yuxarıda deyildiyi kimi quyunun bağlanmasından əvvəl alətə təhlükəsizlik klapanı və daha sonra birtərəfli klapan bağlanmalıdır.",
      "Bunlar quyunun bağlanması prosesinin hissələridir. Yuxarıda deyildiyi kimi quyunun bağlanmasından əvvəl alətə təhlükəsizlik klapanı və daha sonra birtərəfli klapan bağlanmalıdır.",
      "Bu metodun tələbidir. Qaldırma - endirmə zamanı alətə ən birinci təhlükəsizlik klapanı birləşdirilməli və sonra o, bağlanmalıdır. Daha sonra sərt və ya yumşaq metodla quyu özü bağlanmalıdır.",
    ],
  },
  {
    question:
      "Sualtı quyularda bağlama metodları zamanı quyu bağlandıqdan sonra bağlanmış preventorun buraxdığını müəyyən etməyin normal yolu aşağıdakılardan hansıdır?",
    options: [
      "Trip-tankın köməyilə",
      "Divertoru bağlayaraq onun atqı xəttinin müşahidə edilməsi yolu ilə",
      "Jolobun müşahidə edilməsi yolu ilə",
    ],
    category: "Sualtı quyular. Nəzəriyyə. Bağlama metodları",
    correctIndex: 0,
    optionExplanations: [
      "Qəbul olunmuş qaydadır ki, preventoru bağladıqdan sonra rayzer trip-tanka qoşulur. Əgər trip-tankın səviyyəsi artırsa deməli preventor buraxır.",
      "Aidiyyəti olmayan bir cavabdır.",
      "Preventor bağlanan kimi rayzer trip-tanka nizamlanır və nasos vasitəsilə rayzerin yuxarı hissəsində məhlul dövran etdirilir. Ona görə də jolobdan axın gəlir və onu müşahidə etmək olur. Amma preventordan sızaraq keçən məhlulun miqdarı trip-tankın nasosunun yaratdığı axına nisbətən çox az olduğundan, bu axında preventorun buraxıb-buraxmadığını təyin etmək praktiki olaraq mümkün olmur. Trip-tankın səviyyəsinin qalxması isə aydın müşahidə oluna bilən bir hadisədir.",
    ],
  },
  {
    question:
      "Sualtı quyularda boğma metodları zamanı üzən qurğularda ŞXS-ni bilmək nəyə görə zəruridir? (Üç cavab)",
    options: [
      "Nasosların işə salınması zamanı HFİT-nin nə qədər artırılmalı olduğunu müəyyən etmək üçün",
      "Nasosların işə salınması zamanı HFİT-nin nə qədər azaldılmalı olduğunu müəyyən etmək üçün",
      "Ağır məhlul səthə çatan zaman QB-nun təzyiqinin nə qədər artacağını bilmək üçün",
      "ŞXS-nin HFİT-dən böyük olduğu hallarda YİT-i hesablamaq üçün",
      "Boğma və ştuser xəttlərini qlikolla doldura bilmək üçün",
    ],
    category: "Sualtı quyular. Nəzəriyyə. Boğma metodları",
    correctIndex: [1, 2, 3],
    optionExplanations: [
      "Bu, nasosların saxlanması zamanı doğrudur.",
      "Sualtı quyuların boğulması zamanı nasoslar işə salınarkən ŞXS yaranır və həmin təzyiq avtomatik olaraq quyudibi təzyiqə əlavə olunur. Bu artımı kompensə etmək üçün həmin mərhələdə nasoslar boğma sürətini alıncaya qədər HF-nın təzyiqinin ŞXS qədər azalmasına imkan verirlər (ştuseri açmaqla).",
      "Ağır məhlul ştuser xətti boyunca hərəkət etdikcə orada sürtünmə də artır (məhlulun sıxlığı artdığından). O, ştuserə çatdıqda bu artım maksimuma çatır. Bu arada QB-nun təzyiqini lazımi səviyyədə saxlamaq üçün ştuseri açmaq lazım gəlir, yoxsa birləşmiş qablar qanununa görə onun da təzyiqi ştuser xəttindəki təzyiq itkisi qədər artar. Ağır və işçi məhlulların sıxlıqları məlum olduğundan həmin artımı hesablamaq olur.",
      "Tapşırıq 3-ə bax.",
      "Aidiyyəti olmayan bir cavabdır.",
    ],
  },
  {
    question:
      "Sualtı quyularda boğma metodları zamanı verilir: Alət üzrə/Şaquli dərinlik 13500 ft, Məhlulun xüsusi çəkisi 11,3 ppg, YYT (Rayzer) @ 40 gediş/dəq (spm) 600 psi, YYT (Ştuser) @ 40 gediş/dəq (spm) 900 psi. ŞXS-ni hesablayın.",
    options: ["200 psi", "250 psi", "300 psi", "350 psi"],
    category: "Sualtı quyular. Nəzəriyyə. Boğma metodları",
    correctIndex: 2,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
      "ŞXS = YYT(Ştuser) - YYT(Rayzer) = 900 - 600 = 300 psi.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Sualtı quyularda boğma metodları zamanı verilir: Alət üzrə/Şaquli dərinlik 13500 ft, Məhlulun xüsusi çəkisi 11,3 ppg, YYT (Rayzer) @ 40 gediş/dəq (spm) 600 psi, YYT (Ştuser) @ 40 gediş/dəq (spm) 900 psi. Əks axın ştuserdən qayıtdıqda işçi məhlulla dinamik quyudibi təzyiqi hesablayın.",
    options: ["7933 psi", "8233 psi", "8533 psi", "8833 psi"],
    category: "Sualtı quyular. Nəzəriyyə. Boğma metodları",
    correctIndex: 1,
    optionExplanations: [
      "Bu, yalnız hidrostatik təzyiqdir: 13500 × 11,3 × 0,052 = 7933 psi.",
      "Dinamik quyudibi təzyiq = Hidrostatik təzyiq + ŞXS = 7933 + 300 = 8233 psi.",
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Sualtı quyularda boğma metodları zamanı verilir: Alət üzrə/Şaquli dərinlik 13500 ft, Məhlulun xüsusi çəkisi 11,3 ppg, YYT (Rayzer) @ 40 gediş/dəq (spm) 600 psi, YYT (Ştuser) @ 40 gediş/dəq (spm) 900 psi. Əks axın ştuserdən qayıtdıqda 12,5 ppg məhlulla dinamik quyudibi təzyiqi hesablayın.",
    options: ["8500 psi", "8800 psi", "9107 psi", "9500 psi"],
    category: "Sualtı quyular. Nəzəriyyə. Boğma metodları",
    correctIndex: 2,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
      "Yeni dinamik quyudibi təzyiq = (12,5/11,3) × 8233 = 9107 psi.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Sualtı quyularda boğma metodları zamanı verilir: Alət üzrə/Şaquli dərinlik 13500 ft, QBİT 100 psi, HFİT 200 psi, YYT (Rayzer) @ 30 gediş/dəq 500 psi, YYT (Ştuser xətti) @ 30 gediş/dəq 750 psi. 30 gediş/dəq sürətlə YİT-i tapın.",
    options: ["600 psi", "625 psi", "650 psi", "700 psi"],
    category: "Sualtı quyular. Nəzəriyyə. Boğma metodları",
    correctIndex: 2,
    optionExplanations: [
      "Bu, ilk baxışda YİT = QBİT + YYT (rayzer) = 100 + 500 = 600 psi kimi görünür, lakin bu səhvdir.",
      "Səhv hesablamanın nəticəsidir.",
      "İlk baxışda burada hər şey aydındır: axtarılan təzyiq QBİT ilə YYT (rayzer) – nin cəminə bərabərdir ki, bu da 100 + 500 = 600 psi olmalıdır. Lakin bir fakta fikir vermək lazımdır ki, ştuser xəttində sürtünmə 750 - 500 = 250 psi-dır. HFİT-i isə ancaq 200 psi-dır. Ona görə də həlqəvi fəzanın dinamik təzyiqi 200 - 250 = -50 psi olur ki, bu da mümkün deyil. Ştuserdə biz təzyiqi ancaq sıfra qədər endirə bilərik. HF-təzyiqinin 0 psi qiymətində isə QB-nun təzyiqi 600 + 50 = 650 psi olacaqdır. Ona görə də belə hallarda HFİT və ŞXS – nin fərqini həm QBİT- nə, həm də HFİT-nə əlavə edir və hesablamaları bu yeni qiymətlərlə aparırlar. Bizim nümunədə yeni qiymətlər Yeni QBİT = 100 + 50 = 150 psi və Yeni HFİT = 200 + 50 = 250 psi olacaqdır. Bundan sonra yuxarıdakı hesablamanı apararaq YİT-nin 650 psi olacağını tapırlar: YİT (yeni) = YYT rayzer + QBİT (yeni) = 500 + 150 = 650 psi.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Sualtı quyularda boğma metodları zamanı quyunun boğulması zamanı ŞXS böyük olduqda onu azaltmaq üçün aşağıdakılardan hansıları etmək lazımdır? (İki cavab)",
    options: [
      "Qazmaçı metodundan istifadə etmək",
      "Nasosları daha yüksək sürətlə işlətmək.",
      "Nasosları daha aşağı sürətlə işlətmək",
      "Əks axını eyni zamanda həm ştuser, həm də boğma xətti ilə götürmək",
      "Quyudan qayıdan bütün məhlul axınını dənizə buraxmaq",
    ],
    category: "Sualtı quyular. Nəzəriyyə. Boğma metodları",
    correctIndex: [2, 3],
    optionExplanations: [
      "ŞXS boğma metodundan deyil, məhlulun sıxlığından və nasosun sürətindən asılıdır.",
      "Nasosun sürəti artırılarsa, sürtünmə artar.",
      "ŞXS axının sürətindən asılı olduğundan, quyunu nasosun daha aşağı sürətilə yuduqda sürtünmə və quyudibi təzyiq nisbətən azalır.",
      "Əks axını eyni zamanda həm ştuser xətti ilə, həm də boğma xətti ilə götürdükdə faktiki olaraq ştuser və boğma xəttlərinin hər birinin içərisi ilə qalxan axının sürəti iki dəfə azalır. Ona görə də onların hər birinin içərisində sürtünmə, yəni laya düşən əlavə təzyiq təxminən dörd dəfə azalır.",
      "Bizim üçün ancaq quyunun daxilindəki sürtünmə rol oynayır. Ştuserdən çıxandan sonra axının hara getməsi heç nəyi dəyişmir.",
    ],
  },
  {
    question:
      "Sualtı quyularda boğma metodları zamanı boğma xəttinin manometrinin ən əsas funksiyası aşağıdakılardan hansıdır?",
    options: [
      "Quyuağzı təzyiqin ölçülməsi üçün ehtiyat manometr kimi istifadə",
      "Nasosların işə salınması zamanı statik (sürtünmənin təsiri olmayan) manometr kimi istifadə",
      "ŞXS-nin müəyyən edilməsi məqsədilə istifadə",
      "Qazma alətinin təzyiqinin əlavə/ehtiyat manometri kimi istifadə",
    ],
    category: "Sualtı quyular. Nəzəriyyə. Boğma metodları",
    correctIndex: 1,
    optionExplanations: [
      "Quyuağzı təzyiqi onsuz da bir neçə manometrdən götürmək olar.",
      "Sualtı quyuları boğarkən nasosların işə salınması zamanı həlqəvi fəzanın təzyiqini ŞXS qədər aşağı salmaq lazımdır. Bu, ŞXS-nin laya verdiyi artıq təzyiqi kompensə etmək üçündür. Bu zaman supervayzer həm nasosun sürətinə, həm də HF-nın təzyiqinin dəyişməsinə nəzarət etməlidir. İki dəyişənə nəzarət etmək bir qədər çətin olur. Ştuser təzyiqini düşürmək əvəzində boğma xəttinin təzyiqini sabit saxlamaq olar, çünki boğma xəttinin içərisində məhlul hərəkətsizdir və orada ŞXS effekti yoxdur.",
      "Düzdür ŞXS-in müəyyən edilməsi məqsədilə ondan istifadə etmək olar. Lakin bu, onun əsas funksiyası deyildir.",
      "Qazma alətinin təzyiqini ölçmək üçün manometr nasosdan alətə gedən xəttin üzərində olmalıdır.",
    ],
  },
  {
    question:
      "Sualtı quyularda boğma metodları zamanı sualtı quyu boğularkən qaz paçkası ştuser xəttinə girməyə başlayan zaman HF-nın təzyiqi necə dəyişəcək?",
    options: ["Artacaq", "Azalacaq"],
    category: "Sualtı quyular. Nəzəriyyə. Boğma metodları",
    correctIndex: 0,
    optionExplanations: [
      "Ştuser xəttinin en kəsiyinin sahəsi mühafizə kəmərindəki HF-nın nisbətən daha az olduğuna görə, qaz oraya girməyə başlayarkən onun hündürlüyü çoxalacaq (və ya qaz daha sürətlə qalxacaq), və buna görə də HF-nın təzyiqi artacaqdır.",
      "HF-da hidrostatika azaldığından (qazın hündürlüyü artır!) bu, alətin içərisi ilə çölünün yaratdığı birləşmiş qablardakı təzyiqlər balansını pozacaq və balansın bərpa edilməsi üçün QB-nun təzyiqi avtomatik olaraq düşəcəkdir.",
    ],
  },
  {
    question:
      "Sualtı quyularda boğma metodları zamanı sualtı quyu boğularkən qaz paçkası ştuser xəttinə girməyə başlayan zaman QB-nun təzyiqi necə dəyişəcək?",
    options: ["Artacaq", "Azalacaq"],
    category: "Sualtı quyular. Nəzəriyyə. Boğma metodları",
    correctIndex: 1,
    optionExplanations: [
      "HF-da hidrostatika azaldığından (qazın hündürlüyü artır!) bu, alətin içərisi ilə çölünün yaratdığı birləşmiş qablardakı təzyiqlər balansını pozacaq və balansın bərpa edilməsi üçün QB-nun təzyiqi avtomatik olaraq düşəcəkdir.",
      "Ştuser xəttinin en kəsiyinin sahəsi mühafizə kəmərindəki HF-nın nisbətən daha az olduğuna görə, qaz oraya girməyə başlayarkən onun hündürlüyü çoxalacaq (və ya qaz daha sürətlə qalxacaq), və buna görə də HF-nın təzyiqi artacaqdır.",
    ],
  },
  {
    question:
      "Sualtı quyularda boğma metodları zamanı sualtı quyu boğularkən qaz paçkası ştuser xəttinə girməyə başlayan zaman aşağıdakılardan hansı düzgün hərəkət olardı?",
    options: [
      "Ştuseri bir qədər bağlamaq.",
      "Ştuseri bir qədər açmaq.",
      "Heç nə etmək lazım deyil.",
    ],
    category: "Sualtı quyular. Nəzəriyyə. Boğma metodları",
    correctIndex: 0,
    optionExplanations: [
      "Dövran tələb edən iki metodun (Qazmaçı və Gözlə/Ağırlaşdır) hansından istifadə olunmasından asılı olmayaraq, qazın ştuser xəttinə girdiyi zaman QB-nun təzyiqini sabit saxlamaq lazım olur (qəbul edirik ki, QB-nun daxili tutumu həlqəvi fəzanın tutumundan kiçikdir). b-də deyilmişdi ki, QB-nun təzyiqi azalacaqdır. Ona görə də onu sabit saxlamaq üçün ştuseri bir qədər bağlamaq lazım gələcəkdir.",
      "QB-nun təzyiqi azalacaqdır. Onu sabit saxlamaq üçün ştuseri açmaq yox, bağlamaq lazımdır.",
      "Heç nə etmək lazım deyil. Çünki təzyiqlər dəyişir və müdaxilə tələb olunur.",
    ],
  },
  {
    question:
      "Sualtı quyularda boğma metodları zamanı sualtı quyu boğularkən qaz paçkası ştuser xəttinə girməyə başlayan zaman əgər əvvəlki sualda düzgün hərəkət seçilməzsə, quyudibi təzyiq necə dəyişər?",
    options: ["Artar", "Azalar"],
    category: "Sualtı quyular. Nəzəriyyə. Boğma metodları",
    correctIndex: 1,
    optionExplanations: [
      "Düzgün cavabdan aydındır.",
      "Əgər ştuseri bir qədər bağlamaq əvəzinə açmaq və ya heç nə etməmək seçilsə, quyudibi təzyiq azalacaqdır.",
    ],
  },
  {
    question:
      "Sualtı quyularda preventorda qalmış qaz zamanı verilir: Alət üzrə/Şaquli dərinlik 14100 ft, Suyun dərinliyi 4500 ft, Rayzerin uzunluğu 4570 ft, İşçi məhlulun sıxlığı 13,8 ppg, Ağır məhlulun sıxlığı 14,9 ppg, Atmosfer təzyiqi 14,7 psi. Quyunun boğulması indicə başa çatmışdır. Güman edilir ki, preventorun içərisində 5 barel (bbls) qaz qalmışdır. Rayzerin içərisindəki hələ də işçi məhluldur. Hal hazırda qazın təzyiqini hesablayın.",
    options: ["3270 psi", "3541 psi", "3556 psi", "3800 psi"],
    category: "Sualtı quyular. Nəzəriyyə. Preventorda qalmış qaz",
    correctIndex: 1,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "Hal hazırda qazın təzyiqi ağır məhlulun onun yerləşdiyi dərinlikdəki hidrostatikasına bərabərdir: 4570 × 14,9 × 0,052 = 3541 psi. QEYD: Tez-tez rast gəlinən səhv odur ki, ağır məhlul əvəzinə işçi məhlulun sıxlığını götürürlər. Amma nəzərdə tutmaq lazımdır ki, ştuser xətti ağır məhlulla doludur (quyunun boğulması indicə başa çatmışdır!). İşçi məhlul rayzerdədir. Amma preventor hələ açılmamışdır.",
      "Bu, atmosfer təzyiqinin əlavə edildiyi hesablamadır: 4570 × 14,9 × 0,052 + 14,7 = 3556 psi. Lakin bu halda qaz hələ açıq deyil.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Sualtı quyularda preventorda qalmış qaz zamanı verilir: Alət üzrə/Şaquli dərinlik 14100 ft, Suyun dərinliyi 4500 ft, Rayzerin uzunluğu 4570 ft, İşçi məhlulun sıxlığı 13,8 ppg, Ağır məhlulun sıxlığı 14,9 ppg, Atmosfer təzyiqi 14,7 psi. Quyunun boğulması indicə başa çatmışdır. Güman edilir ki, preventorun içərisində 5 barel (bbls) qaz qalmışdır. Rayzerin içərisindəki hələ də işçi məhluldur. Əgər bu qaz nəzarətsiz şəkildə atmosferə çıxarsa, onun tutacağı həcmi hesablayın.",
    options: ["1204 bbls", "1210 bbls", "1220 bbls", "1250 bbls"],
    category: "Sualtı quyular. Nəzəriyyə. Preventorda qalmış qaz",
    correctIndex: 0,
    optionExplanations: [
      "Atmosfer təzyiqi də məlum olduğundan axtarılan həcmi Boyl qanununun köməyilə aşağıdakı kimi tapmaq olar: 3541 psi təzyiqdə qazın həcmi 5 bbls - dirsə 14,7 psi təzyiqdə onun həcmi (3541 × 5) / 14,7 = 1204 bbls olar.",
      "Bu, atmosfer təzyiqinin əlavə edildiyi hesablamadır: (3556 × 5) / 14,7 = 1210 bbls. Lakin bu halda qaz hələ açıq deyil.",
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
    ],
    extraNote:
      "QEYD: Bəzən qazın təzyiqini taparkən ağır məhlulun hidrostatikasına atmosfer təzyiqini də əlavə edirlər, çünki quyu artıq açıqdır. Bu yolla getsək hesablamanı belə aparmaq lazım gəlir: Qazın təzyiqi = 4570 × 14,9 × 0,052 + 14,7 = 3541 + 14,7 = 3556 psi. Qazın həcmi = (3556 × 5) / 14,7 = 1210 bbls. Testlərdə verilmiş cavablardan biri bu ədədlərə bərabər olacaqdır.",
  },
  {
    question:
      "Sualtı quyularda preventorda qalmış qaz zamanı aşağıda preventorda qalmış qazın çıxarılması üçün atılan addımlar səhv ardıcıllıqla sadalanmışdır. Onların düzgün ardıcıllığını göstərin.",
    options: [
      "c, d, f, a, e, b",
      "c, f, d, a, e, b",
      "d, c, f, a, e, b",
      "c, d, f, a, b, e",
    ],
    category: "Sualtı quyular. Nəzəriyyə. Preventorda qalmış qaz",
    correctIndex: 0,
    optionExplanations: [
      "Düzgün ardıcıllıq: c, d, f, a, e, b\n1. Aşağı plaşkanı bağlayın (c)\n2. Boğma xətti ilə su vuraraq qayıdan axını ştuser xəttinə götürməklə onları su ilə doldurun (d)\n3. Boğma xəttinin əsas siyirtməsini bağlayın və ştuser xəttindən təzyiqi buraxın (f)\n4. Xətti trip-tanka nizamlayaraq universal preventoru açın (a)\n5. Quyunun statik halında rayzeri ağır məhlulla doldurun (e)\n6. Aşağı plaşkanı açın (b)",
      "Səhv ardıcıllıqdır.",
      "Səhv ardıcıllıqdır.",
      "Səhv ardıcıllıqdır.",
    ],
  },
  {
    question:
      "Sualtı quyularda rayzer üçün ehtiyat təzyiq zamanı verilir: Alət üzrə/Şaquli dərinlik 16050 ft, Suyun dərinliyi 2000 ft, Rayzerin uzunluğu 2070 ft, Dəniz suyunun qradienti 0,45 psi/ft, İşçi məhlulun sıxlığı 11,7 ppg. Rayzer üçün ehtiyat təzyiqi də nəzərə almaqla qazma üçün lazım olan məhlulun sıxlığı nə qədər olmalıdır?",
    options: ["11,7 ppg", "12,0 ppg", "12,2 ppg", "12,5 ppg"],
    category: "Sualtı quyular. Nəzəriyyə. Rayzer üçün ehtiyat təzyiq",
    correctIndex: 2,
    optionExplanations: [
      "Bu, işçi məhlulun sıxlığıdır, ehtiyat nəzərə alınmayıb.",
      "Səhv hesablamanın nəticəsidir.",
      "Rayzerdəki məhlulun hidrostatikası: 2070 × 11,7 × 0,052 = 1259 psi. Dəniz suyunun hidrostatikası: 2000 × 0,45 = 900 psi. Əgər rayzer itirilərsə hidrostatik təzyiqin azalması: 1259 - 900 = 359 psi. Quyunun dənizin dibindən aşağıdakı hissəsinin şaquli dərinliyi: 16050 - 2070 = 13980 ft. Təzyiq fərqini bu dərinlikdə sıxlığa çevirsək rayzer ehtiyatı üçün işçi məhlulun sıxlığının nə qədər artırmaq lazım olduğunu taparıq: 359 / 13980 / 0,052 = 0,5 ppg. Deməli lazımi məhlulun sıxlığı 11,7 + 0,5 = 12,2 ppg olmalıdır. Bu cavabı Düstur 28-dən istifadə etməklə də almaq olar.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Sualtı quyularda rayzer üçün ehtiyat təzyiq zamanı verilir: Alət üzrə/Şaquli dərinlik 9000 ft, Suyun dərinliyi 5000 ft, Rayzerin uzunluğu 5070 ft, Dəniz suyunun qradienti 0,45 psi/ft, İşçi məhlulun sıxlığı 10,3 ppg. Rayzer üçün ehtiyat təzyiqi də nəzərə almaqla qazma üçün lazım olan məhlulun sıxlığını hesablayın.",
    options: ["10,3 ppg", "12,0 ppg", "12,6 ppg", "13,0 ppg"],
    category: "Sualtı quyular. Nəzəriyyə. Rayzer üçün ehtiyat təzyiq",
    correctIndex: 2,
    optionExplanations: [
      "Bu, işçi məhlulun sıxlığıdır, ehtiyat nəzərə alınmayıb.",
      "Səhv hesablamanın nəticəsidir.",
      "Rayzer itirilərsə təzyiqin azalması: 5070 × 10,3 × 0,052 - 5000 × 0,45 = 2715 - 2250 = 465 psi. Onda axtarılan sıxlıq: 10,3 + 465 / (9000-5070) / 0,052 = 10,3 + 465 / 3930 / 0,052 = 10,3 + 465 / 204,36 = 10,3 + 2,3 = 12,6 ppg.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Sualtı quyularda rayzer üçün ehtiyat təzyiq zamanı verilir: Alət üzrə/Şaquli dərinlik 9000 ft, Suyun dərinliyi 5000 ft, Rayzerin uzunluğu 5070 ft, Dəniz suyunun qradienti 0,45 psi/ft, İşçi məhlulun sıxlığı 10,3 ppg. Əgər 9000 fut dərinlikdə layın yarılma qradienti 0,63 psi/ft dursa, həmin məhlulla qazma aparmaq olarmı?",
    options: ["Bəli", "Xeyr"],
    category: "Sualtı quyular. Nəzəriyyə. Rayzer üçün ehtiyat təzyiq",
    correctIndex: 1,
    optionExplanations: [
      "Bəli deyil. Rayzer ehtiyatı da daxil olmaqla tələb olunan məhlulun sıxlığını qradiyentə çevirsək 12,6 × 0,052 = 0,6552 psi/ft olar ki, bu da layın yarılma qradiyentindən (0,63 psi/ft) artıqdır. Ona görə də həmin məhlulla qazma aparmaq olmaz.",
      "Rayzer ehtiyatı da daxil olmaqla tələb olunan məhlulun sıxlığını qradiyentə çevirsək 12,6 × 0,052 = 0,6552 psi/ft olar ki, bu da layın yarılma qradiyentindən (0,63 psi/ft) artıqdır. Ona görə də həmin məhlulla qazma aparmaq olmaz.",
    ],
  },
  {
    question:
      "Sualtı quyularda rayzerin əzilməsi zamanı verilir: Rotor stolu ilə dənizin səviyyəsi arasındakı məsafə 70 fut, Suyun dərinliyi 2050 fut, Suyun qradienti 0,452 psi/ft, Məhlulun xüsusi çəkisi 13 ppg, Rayzerin əzilmə təzyiqi 520 psi. Rayzerin içərisində məhlulun səviyyəsi nə qədər düşməlidir ki, o əzilsin (məsafə rotor stolundan hesablanır)?",
    options: ["1150 fut", "1220 fut", "1300 fut", "1400 fut"],
    category: "Sualtı quyular. Nəzəriyyə. Rayzerin əzilməsi",
    correctIndex: 1,
    optionExplanations: [
      "Bu, yalnız dəniz suyunun əzilmə təzyiqi yaratdığı dərinlikdir: 520 / 0,452 = 1150 fut.",
      "Rayzerin əzilməsi dəniz suyunun hidrostatikasının təsiri altında baş verəcəkdir. Əzilmə təzyiqi suyun 520 / 0,452 = 1150 fut dərinliyində yaranır. Jolobun səviyyəsi suyun səviyyəsindən 70 fut hündür olduğu üçün rayzerin əzilməsi üçün məhlulun səviyyəsi onun içərisində 1150 + 70 = 1220 fut düşməlidir.",
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Sualtı quyularda rayzerin əzilməsi zamanı verilir: Rotor stolu ilə dənizin səviyyəsi arasındakı məsafə 70 fut, Suyun dərinliyi 2050 fut, Suyun qradienti 0,452 psi/ft, Məhlulun xüsusi çəkisi 13 ppg, Rayzerin əzilmə təzyiqi 520 psi. Əzilmənin qarşısını almaq üçün nə etmək lazımdır?",
    options: [
      "Rayzeri yuxarıdan doldurmaq lazımdır",
      "Rayzeri boşaltmaq lazımdır",
      "Heç nə etmək lazım deyil",
      "Rayzeri dəniz suyu ilə doldurmaq lazımdır",
    ],
    category: "Sualtı quyular. Nəzəriyyə. Rayzerin əzilməsi",
    correctIndex: 0,
    optionExplanations: [
      "Rayzerin əzilməsinin qarşısını almaq üçün rayzeri yuxarıdan doldurmaq lazımdır.",
      "Rayzeri boşaltmaq əzilməni artırar.",
      "Heç nə etmək olmaz, əzilmə baş verəcək.",
      "Rayzeri dəniz suyu ilə doldurmaq əzilməni artırar.",
    ],
  },
  {
    question:
      "Sualtı quyularda rayzerin əzilməsi zamanı verilir: Rotor stolu ilə dənizin səviyyəsi arasındakı məsafə 70 fut, Suyun dərinliyi 2050 fut, Suyun qradienti 0,452 psi/ft, Məhlulun xüsusi çəkisi 13 ppg, Rayzerin əzilmə təzyiqi 520 psi. Cavab b-yə alternativ kimi hansı avadanlıqdan istifadə etmək olar?",
    options: [
      "Rayzerlərin avtomatik doldurulması üçün diferensial təzyiqlə işləyən avtomatik klapanlar",
      "Rayzerin içərisinə hava vurmaq üçün kompressor",
      "Rayzeri xaricdən gücləndirmək üçün metal qarmaqlar",
      "Rayzerin dibinə tıxac qoymaq",
    ],
    category: "Sualtı quyular. Nəzəriyyə. Rayzerin əzilməsi",
    correctIndex: 0,
    optionExplanations: [
      "Rayzerlərin avtomatik doldurulması üçün onların üzərinə diferensial təzyiqlə işləyən avtomatik klapanların yerləşdirilməsi. Rayzerin içərisi ilə çölündə təzyiq fərqi 520 psi-ya (ümumi halda rayzerin əzilmə təzyiqinə) yaxınlaşdıqda həmin klapanlar açılır və rayzer dəniz suyu ilə dolur.",
      "Bu üsul tətbiq edilmir.",
      "Bu üsul tətbiq edilmir.",
      "Bu üsul tətbiq edilmir.",
    ],
  },
  {
    question:
      "Sualtı quyularda hidratlar zamanı aşağıdakılardan hansı hidratların düzgün təsviridir?",
    options: [
      "Hidratlar neft və suyun donmuş qarışığıdır.",
      "Hidratlar qaz və suyun donmuş qarışığıdır.",
      "Hidratlar neft və qazın donmuş qarışığıdır.",
    ],
    category: "Sualtı quyular. Nəzəriyyə. Hidratlar",
    correctIndex: 1,
    optionExplanations: [
      "Səhv cavabdır.",
      "Bu onların fiziki-kimyəvi tərkibidir. Hidratlar qaz və suyun donmuş qarışığıdır.",
      "Səhv cavabdır.",
    ],
  },
  {
    question:
      "Sualtı quyularda hidratlar zamanı hidratların yaranmasının qarşısını almaq üçün qazma məhluluna hansı maddələri əlavə etmək olar? (İki cavab)",
    options: ["Polimerlər.", "Duz.", "Qlikol.", "Barit.", "Kalsium karbonat."],
    category: "Sualtı quyular. Nəzəriyyə. Hidratlar",
    correctIndex: [1, 2],
    optionExplanations: [
      "Səhv cavabdır.",
      "Hidratların yaranmasının qarşısını almaq üçün qazma məhluluna duz əlavə etmək olar.",
      "Hidratların yaranmasının qarşısını almaq üçün qazma məhluluna qlikol əlavə etmək olar.",
      "Səhv cavabdır.",
      "Səhv cavabdır.",
    ],
  },
  {
    question:
      "Sualtı quyularda hidratlar zamanı boğma zamanı hidratlar sualtı preventordan başqa daha harada əmələ gələ bilər?",
    options: [
      "Məhlul çənlərində.",
      "Top-drayvda.",
      "Məhlul manifoldunda/Çənlərarası borularda.",
      "Ştuser manifoldunda.",
    ],
    category: "Sualtı quyular. Nəzəriyyə. Hidratlar",
    correctIndex: 3,
    optionExplanations: [
      "Səhv cavabdır.",
      "Səhv cavabdır.",
      "Səhv cavabdır.",
      "Məsələ burasındadır ki, qaz ştuserdən keçərək atmosferə keçən kimi genişlənir və soyuyur. Bu zaman ştuser manifoldunun içərisində temperaturla təzyiqin hidratların yaranması üçün əlverişli kombinasiyası yarana bilər.",
    ],
  },
  {
    question:
      "Sualtı quyularda boğma və ştuser xəttlərinin içərisindəki maye zamanı nəyə görə bəzən boğma və ştuser xəttlərində məhlul əvəzinə su saxlayırlar?",
    options: [
      "Donmanın qarşısını almaq üçün.",
      "Korroziyanı azaltmaq üçün.",
      "HFMİT-i azaltmaq üçün.",
      "Baritin çökməsi problemini aradan qaldırmaq üçün.",
    ],
    category:
      "Sualtı quyular. Nəzəriyyə. Boğma və ştuser xəttlərinin içərisindəki maye",
    correctIndex: 3,
    optionExplanations: [
      "Aidiyyəti olmayan cavabdır.",
      "Məhlulun öz tərkibində də korroziyaya qarşı qarışıqlar vardır.",
      "Su məhluldan yüngül olduğu üçün bu xəttlərdə suyun saxlanılması MQİT-i azaltmır, əksinə artırır.",
      "Boğma və ştuser xəttlərindən gündəlik əməliyyatlar zamanı istifadə olunmadığından onların içərisindəki məhlul uzun zaman hərəkətsiz qalır. Bu zaman onun tərkibində olan bərk hissəciklər (bərk fraksiya) çöküntüyə bilir. Baritin çökməsi həm xəttlərin tutulmasına, həm də maye fraksiyanın sıxlığının azalmasına səbəb ola bilir. Təzahür zamanı onlar sistemə qoşulduqda bu iki amilin hər ikisi problemlər yarada bilir. Bu kimi halların qarşısını almaq üçün iki yoldan istifadə olunur. Birincisi həmin xəttlərdə heç olmazsa növbədə bir dəfə məhlulu dövran etdirməkdir. Belə olduqda baritə çökmək üçün kifayət qədər vaxt qalmır. İkinci yol isə həmin xəttlərdə məhlul əvəzinə müəyyən qarışıqları olan su saxlamaqdır. Bu zaman suyun tərkibində bərk fraksiya olmadığından çökmə qorxusu yoxdur. Amma bu, MQİT-i artırır və bunu nəzərə almaq lazımdır.",
    ],
  },
  {
    question:
      "Sualtı quyularda boğma və ştuser xəttlərinin içərisindəki maye zamanı verilir: Quyunun alət üzrə/şaquli dərinliyi 12053 ft, Başmağın dərinliyi 9000 ft, Məhlulun maksimal sıxlığı 16,3 ppg, İşçi məhlulun sıxlığı 13,0 ppg, Qlikol/su qarışığının sıxlığı 8,5 ppg, Rayzerin uzunluğu 1530 fut. Ştuser xəttinin qlikol/su qarışığı ilə doldurulmuş olduğu halda HFMİT-ni tapın.",
    options: ["1544 psi", "1700 psi", "1902 psi", "2000 psi"],
    category:
      "Sualtı quyular. Nəzəriyyə. Boğma və ştuser xəttlərinin içərisindəki maye",
    correctIndex: 2,
    optionExplanations: [
      "Bu, ştuser xətti məhlulla doldurulmuş olduqda MQİT-dir: (16,3 - 13) × 9000 × 0,052 = 1544 psi.",
      "Səhv hesablamanın nəticəsidir.",
      "Ştuser xətti məhlulla doldurulmuş olduqda MQİT: (16,3-13) × 9000 × 0,052 = 1544 psi. Bu xətdə qlikol/su saxlandıqda orada hidrostatika fərqi: (13 - 8,5) × 1530 × 0,052 = 358 psi. Ona görə də xəttlərdə su saxlanıldıqda MQİT: 1544 + 358 = 1902 psi.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Sualtı quyularda yarılma qradiyenti zamanı üzən qurğudan rayzerlə 26' quyu qazılmaqdadır. Verilir: Qazma meydançasından suya qədər olan məsafə 70 ft, Dənizin dərinliyi 350 ft, 30' başmağın dərinliyi 800 ft, Dəniz suyunun qradienti 0,45 psi/ft, Dəniz dibindən aşağı layın möhkəmliyi/yarılma qradiyenti 0,7 psi/ft. Layı yarmamaq şərtilə istifadə oluna bilən qazma məhlulunun maksimal sıxlığı nə qədərdir? (Hesab edin ki, HF-da sürtünmə yoxdur.)",
    options: ["9,5 ppg", "10,1 ppg", "10,5 ppg", "11,0 ppg"],
    category: "Sualtı quyular. Nəzəriyyə. Sualtı quyularda yarılma qradiyenti",
    correctIndex: 1,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "Aşağıdakı şəklə baxaq.\n[image15.png]\n Dənizin dərinliyi 350 fut, başmağın dənizin dibindən dərinliyi 800 - (70 + 350) = 380 fut olduğundan, başmağın yarılma təzyiqi: 350 × 0,45 + 380 × 0,7 = 157,5 + 266 = 423,5 psi = 423 psi (aşağı yuvarlaşdırırıq). İndi bu təzyiqi sıxlığa çevirsək: 423 / 800 / 0,052 = 10,1 ppg (aşağı yuvarlaşdırırıq).",
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Sualtı quyularda yarılma qradiyenti zamanı üzən qurğudan rayzerlə 26' quyu qazılmaqdadır. Verilir: Qazma meydançasından suya qədər olan məsafə 80 ft, Dənizin dərinliyi 210 ft, 30' başmağın dərinliyi 650 ft, Dəniz suyunun qradienti 0,44 psi/ft, Dəniz dibindən aşağı layın möhkəmliyi 0,68 psi/ft. Əgər HF-da 10 psi təzyiq itkisi vardırsa layı yarmamaq şərtilə istifadə oluna bilən qazma məhlulunun maksimal sıxlığı nə qədərdir?",
    options: ["9,0 ppg", "9,6 ppg", "10,0 ppg", "10,5 ppg"],
    category: "Sualtı quyular. Nəzəriyyə. Sualtı quyularda yarılma qradiyenti",
    correctIndex: 1,
    optionExplanations: [
      "Səhv hesablamanın nəticəsidir.",
      "Tapşırıq 1-dəki yolla hesablama aparsaq taparıq ki, başmağı yaran təzyiq: 210 × 0,44 + (650 - (210 + 80)) × 0,68 = 92,4 + 244,8 = 337 psi. Lakin bu tapşırıqda HF-dakı sürtünməni (10 psi) bu təzyiqdən çıxmalı (337 - 10 = 327 psi) və qalan təzyiqi sıxlığa çevirməliyik: 327 / 650 / 0,052 = 9,6 ppg.",
      "Səhv hesablamanın nəticəsidir.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
  {
    question:
      "Aşağıdakı preventorun hissələrinin nömrələrini yazın.\n[sqa1.png]",
    category: "Sualtı quyular. Avadanlıq",
    questionType: "diagram-labeling",
    items: [
      { id: 1, label: "Yuxarı universal preventor", correctAnswer: "3" },
      { id: 2, label: "Quyuağzı (aşağı) hidromufta", correctAnswer: "9" },
      {
        id: 3,
        label: "Boğma/Ştuser xəttlərinin elastik hissələri",
        correctAnswer: "2",
      },
      { id: 4, label: "Plaşkalar", correctAnswer: "8" },
      {
        id: 5,
        label: "Şarnirli birləşmə (bucaq kompensatoru)",
        correctAnswer: "1",
      },
      {
        id: 6,
        label: "Rayzerin hidromuftası (Yuxarı hidromufta)",
        correctAnswer: "4",
      },
    ],
  },
  {
    question:
      "Sualtı quyularda avadanlıq - divertor sistemləri zamanı yarımdalan qazma qurğusu rayzerlə quyunun yuxarı hissəsini qazır. Əgər bu laylardan qaz gələrsə və o, divertor vasitəsilə kənarlaşdırılarsa, bu zaman ən ehtimallı risk nədir?",
    options: [
      "Rayzerin partlaması.",
      "Rayzerin əzilməsi.",
      "Qurğunun çevrilməsi.",
    ],
    category: "Sualtı quyular. Avadanlıq. Divertor sistemləri",
    correctIndex: 1,
    optionExplanations: [
      "Rayzerin içərisində təzyiq qalxsaydı, onda partlama ehtimalı ola bilərdi, hərçənd ki, verilmiş şəraitdə bu qeyri-mümkündür.",
      "Yuxarı laylardan qaz gələrkən o, divertor vasitəsilə buruqdan kənarlaşdırılır. Bu zaman rayzerin içərisinə qaz düşməsi nəticəsində oradakı hidrostatika azalır. Bu təzyiq düşməsi nəticəsində rayzerin içərisindəki və çölündəki təzyiqlər fərqi onun əzilmə təzyiqinə çata bilir. Bu isə ən təhlükəli nəticələrə apara bilər.",
      "Qazın kənarlaşdırılması zamanı qurğunun çevrilməsi dərhal yox, müəyyən hadisələr üzündən sonradan (məsələn yanğın baş verdikdən və qurğunun konstruksiyası zəiflədikdən sonra) baş verə bilər. Belə təhlükə qrifon zamanı daha çoxdur.",
    ],
  },
  {
    question:
      "Sualtı quyularda avadanlıq - divertor sistemləri zamanı əgər yuxarı laylardan qaz gələrsə və o, divertor vasitəsilə kənarlaşdırılarsa, ən tez hansı avadanlıq sıradan çıxa bilər?",
    options: [
      "Kompensator.",
      "Top drayv.",
      "Şarnirli birləşmə.",
      "Teleskopik birləşmə.",
    ],
    category: "Sualtı quyular. Avadanlıq. Divertor sistemləri",
    correctIndex: 3,
    optionExplanations: [
      "Düzgün cavabdan aydındır.",
      "Düzgün cavabdan aydındır.",
      "Düzgün cavabdan aydındır.",
      "Teleskopik birləşmənin kipləşdiricisi konstruksiyada ən zəif elementdir.",
    ],
  },
  {
    question:
      "Hydril GL universal preventorunun hissələrinin nömrələrini yazın.\n[uniprevent.png]",
    category: "Sualtı quyular. Avadanlıq",
    questionType: "diagram-labeling",
    items: [
      { id: 1, label: "Açma kamerası", correctAnswer: "4" },
      { id: 2, label: "Bağlama kamerası", correctAnswer: "6" },
      { id: 3, label: "Əlavə kamera", correctAnswer: "8" },
      {
        id: 4,
        label: "Açma kamerasının başlığı (yuxarısı)",
        correctAnswer: "3",
      },
      { id: 5, label: "Paker", correctAnswer: "2" },
      { id: 6, label: "Porşen", correctAnswer: "5" },
      { id: 7, label: "Porşenin kipləşdiriciləri", correctAnswer: "7" },
    ],
  },
  {
    question:
      "Sualtı quyularda avadanlıq - universal preventorlar zamanı Hydril GL universal preventorunun əlavə kamerası bir neçə üsulla birləşdirilə bilər. Aşağıdakı üsullardan hansı ən aşağı bağlama təzyiqi tələb edər?",
    options: [
      "Əlavə kamera rayzerlə birləşdirilərsə.",
      "Əlavə kamera bağlama kamerası ilə birləşdirildikdə.",
      "Əlavə kamera açma kamerası ilə birləşdirildikdə.",
    ],
    category: "Sualtı quyular. Avadanlıq. Universal preventorlar",
    correctIndex: 1,
    optionExplanations: [
      "Hər iki halda bağlama funksiyasını yerinə yetirən kameraların porşenlərinin sahəsi b-dəkindən az olacaqdır.",
      "Bu zaman bağlama funksiyasını yerinə yetirən iki kameranın porşenlərinin ümumi sahəsi daha böyük olduğundan, bağlanma üçün daha az təzyiq tələb olunur. Aşağıdakı şəklə bax.\n[image16.png]",
      "Hər iki halda bağlama funksiyasını yerinə yetirən kameraların porşenlərinin sahəsi b-dəkindən az olacaqdır.",
    ],
  },
  {
    question:
      "Sualtı quyularda avadanlıq - universal preventorlar zamanı universal preventorlar haqqında aşağıdakılardan hansı doğrudur? (İki cavab)",
    options: [
      "Bağlı halda onların içərisində aləti yuxarı-aşağı hərəkət etdirmək (gəzdirmək) olur.",
      "Onlar HF-nı alətin hər bir elementi ətrafında hermetik bağlaya bilir.",
      "Onlar bağlı halda aləti quyunun dibinə endirməyə (stripinq) imkan verir.",
      "Quyunun daxilindəki təzyiq bütün universal preventorların bağlanmasına kömək edir.",
    ],
    category: "Sualtı quyular. Avadanlıq. Universal preventorlar",
    correctIndex: [0, 2],
    optionExplanations: [
      "Konstruksiyalarına görə universal preventorlar bağlı halda onların içərisində aləti yuxarı-aşağı hərəkət etdirməyə (gəzdirməyə) imkan verir.",
      "Universal preventorlar balta və stabilizator kimi bir neçə elementin ətrafında bağlana bilməz.",
      "Konstruksiyalarına görə universal preventorlar bağlı halda aləti quyunun dibinə endirməyə (stripinq) imkan verir.",
      "Quyunun təzyiqi heç də bütün universal preventorların bağlanmasına kömək etmir. Məsələn, Cameron D universal preventorları bağlanan zaman quyunun təzyiqinin ona köməyi olmur.",
    ],
  },
  {
    question:
      "Sualtı quyularda avadanlıq - universal preventorlar zamanı yüksək temperatur şəraitində neft əsaslı məhlulla qazarkən universal preventorun pakeri üçün hansı rezindən (elastomerdən) istifadə edilməlidir?",
    options: ["Təbii rezin.", "Neopren.", "Nitril."],
    category: "Sualtı quyular. Avadanlıq. Universal preventorlar",
    correctIndex: 2,
    optionExplanations: [
      "Təbii rezin (izopren) su əsaslı məhlullar üçün istifadə olunur.",
      "Neopren sintetik (neft) əsaslı məhlullar üçün aşağı temperaturlarda istifadə olunur.",
      "Prevetorların rezin elementlərinin (elastomer materiallarının) seçilməsi işlədilən məhlulun tipindən (su və ya sintetik əsaslı) və mühitin temperatur rejimindən asılıdır. Əgər işlədilən məhlul sintetik əsaslıdırsa onda aşağı temperaturlar üçün neoprendən, yuxarı temperaturlar üçün isə nitrildən istifadə etmək məsləhət görülür. Yüksək temperatur şəraitində neft əsaslı məhlulla qazarkən nitril istifadə edilməlidir.",
    ],
  },
  {
    question:
      "Sualtı quyularda avadanlıq - universal preventorlar zamanı API-yə görə sualtı universal preventorların maksimum bağlama vaxtı nə qədərdir? 16 3/4' 10000 psi nominal",
    options: ["30 saniyə", "45 saniyə", "60 saniyə", "90 saniyə"],
    category: "Sualtı quyular. Avadanlıq. Universal preventorlar",
    correctIndex: 2,
    optionExplanations: [
      "Bu API normativi deyil.",
      "Bu API normativi deyil.",
      "16 3/4' 10000 psi nominal universal preventorun maksimum bağlama vaxtı 60 saniyədir.",
      "Bu API normativi deyil.",
    ],
  },
  {
    question:
      "Sualtı quyularda avadanlıq - universal preventorlar zamanı API-yə görə sualtı universal preventorların maksimum bağlama vaxtı nə qədərdir? 21 1/4' 5000 psi nominal",
    options: ["30 saniyə", "45 saniyə", "60 saniyə", "90 saniyə"],
    category: "Sualtı quyular. Avadanlıq. Universal preventorlar",
    correctIndex: 2,
    optionExplanations: [
      "Bu API normativi deyil.",
      "Bu API normativi deyil.",
      "21 1/4' 5000 psi nominal universal preventorun maksimum bağlama vaxtı 60 saniyədir.",
      "Bu API normativi deyil.",
    ],
  },
  {
    question:
      "Sualtı quyularda avadanlıq - plaşkalı preventorlar zamanı 13 5/8' 15K (15000 psi) nominal təzyiqli (sualtı!) plaşkanın maksimum bağlanma vaxtı nə qədərdir?",
    options: ["20 saniyə", "30 saniyə", "45 saniyə", "60 saniyə"],
    category: "Sualtı quyular. Avadanlıq. Plaşkalı preventorlar",
    correctIndex: 2,
    optionExplanations: [
      "Bu API normativi deyil.",
      "Bu API normativi deyil.",
      "13 5/8' 15K (15000 psi) nominal təzyiqli (sualtı!) plaşkanın maksimum bağlanma vaxtı 45 saniyədir. Bu API normatividir.",
      "Bu API normativi deyil.",
    ],
  },
  {
    question:
      "Sualtı quyularda avadanlıq - plaşkalı preventorlar zamanı plaşkalı preventorun bağlama nisbətinin düzgün tərifini seçin.",
    options: [
      "Pakerin sahəsinin porşenin ştokunun sahəsinə nisbəti.",
      "Quyuağzı təzyiqin preventoru həmin təzyiqə qarşı bağlamaq üçün tələb olunan sistem təzyiqinə nisbəti.",
      "Bağlama təzyiqinin kilidləmə təzyiqinə nisbəti.",
    ],
    category: "Sualtı quyular. Avadanlıq. Plaşkalı preventorlar",
    correctIndex: 1,
    optionExplanations: [
      "Səhv cavabdır.",
      "Bu, plaşkalı preventorun bağlama nisbətinin düzgün tərifidir. Quyuağzı təzyiqin preventoru həmin təzyiqə qarşı bağlamaq üçün tələb olunan sistem təzyiqinə nisbəti.",
      "Səhv cavabdır.",
    ],
  },
  {
    question:
      "Sualtı quyularda avadanlıq - plaşkalı preventorlar zamanı plaşkalı preventorlar haqqında aşağıdakı ifadə doğru, yoxsa səhvdir: Bütün plaşkaların kilidləri (fiksator) vardır.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Sualtı quyular. Avadanlıq. Plaşkalı preventorlar",
    correctIndex: 0,
    optionExplanations: [
      "Konstruksiyasına görə bütün plaşkaların kilidləri (fiksatorları) olmalıdır.",
      "Səhvdir. Bütün plaşkaların kilidləri vardır.",
    ],
  },
  {
    question:
      "Sualtı quyularda avadanlıq - plaşkalı preventorlar zamanı plaşkalı preventorlar haqqında aşağıdakı ifadə doğru, yoxsa səhvdir: Kilidləmə mexanizmləri (kilidlər) plaşkaların bağlanma təzyiqini artırır.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Sualtı quyular. Avadanlıq. Plaşkalı preventorlar",
    correctIndex: 1,
    optionExplanations: [
      "Səhvdir. Kilidlər ancaq plaşkaları hidravlikada problemlər olduğu halda bağlı vəziyyətdə saxlayır. Onlar bağlama təzyiqini artırmır.",
      "Doğrudur. Kilidlər plaşkaların bağlanma təzyiqini artırmır.",
    ],
  },
  {
    question:
      "Sualtı quyularda avadanlıq - plaşkalı preventorlar zamanı plaşkalı preventorlar haqqında aşağıdakı ifadə doğru, yoxsa səhvdir: Əgər hidravlika sıradan çıxarsa kilidlər plaşkanı bağlı vəziyyətdə saxlayır.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Sualtı quyular. Avadanlıq. Plaşkalı preventorlar",
    correctIndex: 0,
    optionExplanations: [
      "Kilidlər ancaq plaşkaları hidravlikada problemlər olduğu halda bağlı vəziyyətdə saxlayır.",
      "Səhvdir. Kilidlər hidravlika sıradan çıxarsa plaşkanı bağlı vəziyyətdə saxlayır.",
    ],
  },
  {
    question:
      "Sualtı quyularda avadanlıq - plaşkalı preventorlar zamanı plaşkalı preventorlar haqqında aşağıdakı ifadə doğru, yoxsa səhvdir: Aləti bütün boru plaşkalarından asmaq olur.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Sualtı quyular. Avadanlıq. Plaşkalı preventorlar",
    correctIndex: 0,
    optionExplanations: [
      "Aləti istər bir ölçüyə hesablanmış plaşkalardan, istərsə də universal plaşkalardan asmaq olar. Lakin bu zaman universal plaşkalardan daha az yük asmaq olur.",
      "Səhvdir. Aləti bütün boru plaşkalarından asmaq olar.",
    ],
  },
  {
    question:
      "Sualtı quyularda avadanlıq - plaşkalı preventorlar zamanı plaşkalı preventorlar haqqında aşağıdakı ifadə doğru, yoxsa səhvdir: Plaşkalar konstruksiyasına görə təzyiqi həm yuxarıdan, həm də aşağıdan saxlaya bilməlidir.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Sualtı quyular. Avadanlıq. Plaşkalı preventorlar",
    correctIndex: 1,
    optionExplanations: [
      "Səhvdir. Plaşkalar konstruksiyasına görə təzyiqi ancaq aşağıdan saxlaya bilməlidir.",
      "Doğrudur. Plaşkalar konstruksiyasına görə təzyiqi ancaq aşağıdan saxlaya bilməlidir.",
    ],
  },
  {
    question: "Aşağıdakı hissələrin nömrələrini yazın.\n[hidromuftalar.png]",
    category: "Sualtı quyular. Avadanlıq. Hidromuftalar",
    questionType: "diagram-labeling",
    items: [
      { id: 1, label: "Aşağı (quyuağzı) hidromufta", correctAnswer: "9" },
      { id: 2, label: "Şarnirli birləşmə", correctAnswer: "1" },
      {
        id: 3,
        label: "Rayzerin hidromuftası (Yuxarı hidromufta)",
        correctAnswer: "4",
      },
    ],
  },
  {
    question:
      "[hidromuftalar.png]\nŞəkildə 9 nömrə ilə göstərilən aşağı (quyuağzı) hidromuftanın minimal nominal təzyiqi (minimal dözə biləcəyi təzyiq) nəyə bərabər olmalıdır?",
    options: [
      "Rayzerin dözə biləcəyi (nominal) təzyiqə.",
      "Yuxarı universal preventorun nominal təzyiqinə.",
      "Aşağı universal preventorun nominal təzyiqinə.",
      "Plaşkaların nominal təzyiqinə.",
    ],
    category: "Sualtı quyular. Avadanlıq. Hidromuftalar",
    correctIndex: 3,
    optionExplanations: [
      "Rayzer quyu bağlandıqdan sonra ümumiyyətlə təzyiq altında olmur. Ona görə müqayisə yersizdir.",
      "Aşağı hidromufta preventor blokunun altında yerləşir və quyu hər hansı preventorla bağlanarkən təzyiq altında qalır. Ona görə də o, ondan yuxarıdakı preventorların dözə biləcəyi ən yüksək təzyiqə dözməlidir. Yuxarı universal preventorun nominal təzyiqi aşağı hidromufta üçün kifayət deyil.",
      "Aşağı universal preventorun nominal təzyiqi aşağı hidromufta üçün kifayət deyil.",
      "Aşağı hidromufta preventor blokunun altında yerləşir və quyu hər hansı preventorla bağlanarkən təzyiq altında qalır. Plaşkaların nominal təzyiqi universal preventorlara nisbətən daha böyük olduğundan bu cavab düzgündür.",
    ],
  },
  {
    question:
      "[hidromuftalar.png]\nŞəkildə 4 nömrə ilə göstərilən yuxarı (rayzer) hidromuftanın minimal nominal təzyiqi (minimal dözə biləcəyi təzyiq) nəyə bərabər olmalıdır?",
    options: [
      "Rayzerin dözə biləcəyi (nominal) təzyiqə.",
      "Yuxarı universal preventorun nominal təzyiqinə.",
      "Aşağı universal preventorun nominal təzyiqinə.",
      "Plaşkaların nominal təzyiqinə.",
    ],
    category: "Sualtı quyular. Avadanlıq. Hidromuftalar",
    correctIndex: 1,
    optionExplanations: [
      "Rayzer quyu bağlandıqdan sonra ümumiyyətlə təzyiq altında olmur.",
      "Sxemdən görünür ki, yuxarı hidromuftadan yuxarıda ancaq yuxarı universal preventor yerləşir. Ondan aşağıdakı preventorlar bağlanan zaman yuxarı hidromufta təzyiq altında olmur. Ona görə də onun minimal nominal təzyiqi yuxarı universal preventorun nominal təzyiqinə bərabər olmalıdır.",
      "Aşağı universal preventor yuxarı hidromuftadan aşağıda yerləşir.",
      "Plaşkalar yuxarı hidromuftadan aşağıda yerləşir.",
    ],
  },
  {
    question:
      "Hidromuftanın konstruksiyasının hansı xüsusiyyəti onun açılmasını asanlaşdırır?",
    options: [
      "Yayın enerjisi.",
      "Dəniz suyunun hidrostatikası.",
      "Açma kamerasının porşeninin sahəsinin daha böyük olması.",
      "Hidromuftanın açılması üçün həmişə daha yüksək təzyiq tələb olunur.",
    ],
    category: "Sualtı quyular. Avadanlıq",
    correctIndex: 2,
    optionExplanations: [
      "Yayın enerjisi hidromuftanın açılmasını asanlaşdırmır, əksinə bağlı saxlayır.",
      "Dəniz suyunun hidrostatikası hidromuftanın açılmasına kömək etmir, çünki o, hər iki tərəfdən eyni təzyiqə məruz qalır.",
      "Açma kamerasının porşeninin sahəsinin daha böyük olması hidromuftanın açılması üçün tələb olunan təzyiqi azaldır və bu, onun konstruksiyasının xüsusiyyətidir.",
      "Hidromuftanın açılması üçün həmişə daha yüksək təzyiq tələb olunmur. Bu ifadə səhvdir.",
    ],
  },
  {
    question:
      "Qazma zamanı boğma və ştuser xəttlərinin əsas siyirtmələri hansı vəziyyətdə olmalıdır?",
    options: ["Açıq", "Bağlı"],
    category:
      "Sualtı quyular. Avadanlıq. Boğma və ştuser xəttlərinin əsas (yan çıxış) siyirtmələri",
    correctIndex: 1,
    optionExplanations: [
      "Düzgün cavabdan aydındır. Qazma əməliyyatları gedərkən quyunun bağlanması zamanı qəbul edilmiş metoddan asılı olaraq (sərt və ya yumşaq) 3 əsas avadanlıq (preventorlar, əsas siyirtmələr və ştuserlər) müəyyən şəkildə nizamlanır. Preventorların açıq qalması hər bir metodun tələbidir. Çünki onlar bağlanarsa normal qazma əməliyyatları aparıla bilməz. Ştuserin vəziyyəti yumşaq bağlanan metodlar üçün açıq, sərt bağlanan metodu üçün bağlı olmalıdır. Yan çıxış siyirtmələrinin vəziyyəti hər bir metod üçün bağlı olmalıdır.",
      "Qazma əməliyyatları gedərkən quyunun bağlanması zamanı qəbul edilmiş metoddan asılı olaraq (sərt və ya yumşaq) 3 əsas avadanlıq (preventorlar, əsas siyirtmələr və ştuserlər) müəyyən şəkildə nizamlanır. Preventorların açıq qalması hər bir metodun tələbidir. Çünki onlar bağlanarsa normal qazma əməliyyatları aparıla bilməz. Ştuserin vəziyyəti yumşaq bağlanan metodlar üçün açıq, sərt bağlanan metodu üçün bağlı olmalıdır. Yan çıxış siyirtmələrinin vəziyyəti hər bir metod üçün bağlı olmalıdır.",
    ],
  },
  {
    question: "Cameron AF tipli siyirtmələr nəyin köməyilə bağlanır?",
    options: [
      "Dəniz suyunun hidrostatikasının.",
      "Ancaq hidravlik təzyiqin.",
      "Mexaniki kilidlərin.",
      "Yay və xəttlərdəki təzyiqin.",
    ],
    category:
      "Sualtı quyular. Avadanlıq. Boğma və ştuser xəttlərinin əsas (yan çıxış) siyirtmələri",
    correctIndex: 3,
    optionExplanations: [
      "Bunlar konstruksiyaya görə nəzərdə tutulmayıb.",
      "Bunlar konstruksiyaya görə nəzərdə tutulmayıb.",
      "Bunlar konstruksiyaya görə nəzərdə tutulmayıb.",
      "Cameron AF tipli siyirtmələr yay və xəttlərdəki təzyiqin köməyilə bağlanır. Bu onun konstruktiv xüsusiyyətidir.",
    ],
  },
  {
    question: "Aşağıdakı hissələrin nömrələrini yazın.\n[idaresystm1.png]",
    category: "Sualtı quyular. Avadanlıq. İdarəetmə sistemləri",
    questionType: "diagram-labeling",
    items: [
      {
        id: 1,
        label: "Preventorun üstündə yerləşdirilən akkumulyatorlar",
        correctAnswer: "6",
      },
      { id: 2, label: "Qazmaçının paneli", correctAnswer: "14" },
      { id: 3, label: "Mini panel", correctAnswer: "16" },
      { id: 4, label: "Enerji mənbəyi", correctAnswer: "8" },
      { id: 5, label: "Stansiyadakı akkumulyatorlar", correctAnswer: "1" },
      { id: 6, label: "Birləşdirici şlanq", correctAnswer: "2" },
      {
        id: 7,
        label: "Hidravlik idarəetmə manifoldu (stansiya)",
        correctAnswer: "11",
      },
      { id: 8, label: "Şlanq makarası", correctAnswer: "3" },
      { id: 9, label: "Çoxkanallı şlanqlar", correctAnswer: "4" },
      { id: 10, label: "Kollektor", correctAnswer: "5" },
    ],
  },
  {
    question:
      "Sualtı preventorların idarəetmə sistemində aşağıdakı dörd təzyiqdən istifadə edilir:\n1. Universal preventorun təzyiqi.\n2. Manifoldun təzyiqi.\n3. Pilot sisteminin təzyiqi.\n4. Akkumulyatorun tənzimlənməmiş təzyiqi.\n\nAşağıdakı funksiyaların hər biri bu təzyiqlərin hansı ilə idarə olunur?\nCavabınızı müvafiq rəqəmlə (1, 2, 3 və ya 4) qeyd edin.",
    category: "Sualtı quyular. Avadanlıq. İdarəetmə sistemləri",
    questionType: "diagram-labeling",
    items: [
      { id: 1, label: "a) Plaşkalar", correctAnswer: "2" },
      { id: 2, label: "b) Yuxarı universal preventor", correctAnswer: "1" },
      { id: 3, label: "c) Aşağı universal preventor", correctAnswer: "1" },
      { id: 4, label: "d) Kor/kəsici plaşka", correctAnswer: "4" },
      { id: 5, label: "e) Plaşkaların kilidləri", correctAnswer: "2" },
      { id: 6, label: "f) Rayzerin hidromuftası", correctAnswer: "2" },
      { id: 7, label: "g) SPM klapanlar", correctAnswer: "3" },
      { id: 8, label: "h) Sualtı təzyiq tənzimləyiciləri", correctAnswer: "3" },
      {
        id: 9,
        label: "i) Boğma və ştuser xəttlərinin əsas siyirtmələri",
        correctAnswer: "2",
      },
      {
        id: 10,
        label: "j) Sualtı (preventorun üzərinə qoyulmuş) akkumulyatorlar",
        correctAnswer: "4",
      },
    ],
  },

  {
    question:
      "Sualtı preventorların pilot idarəetmə sisteminin üç funksiyasını göstərin.",
    options: [
      "SPM klapanların açılması",
      "Təzyiq tənzimləyicilərinin (requlyatorlarının) nizamlanması (müəyyən təzyiqə)",
      "Plaşkaların bağlanması",
      "Təzyiq tənzimləyicilərinin çıxışındakı həqiqi təzyiqin panellərə və stansiyaya verilməsi",
    ],
    category: "Sualtı quyular. Avadanlıq. İdarəetmə sistemləri",
    correctIndex: [0, 1, 3],
    optionExplanations: [
      "Pilot idarəetmə sistemindən istifadə edərkən seçilmiş kollektorda işçi təzyiq funksiyadan asılı olaraq (universal preventor üçün 600-1500 psi, qalan funksiyalar üçün 1500 psi-a qədər) endirilərək uyğun SPM-lərə ötürülür və onların içərisində saxlanılır. Hər bir funksiya üçün biri onu açmaq, digəri bağlamaq üçün olmaqla iki SPM vardır. Bağlama düyməsini basdıqda pilot sistemindən verilən təzyiq uyğun SPM-i açır və işçi maye müvafiq bağlama kamerasına gedərək onu bağlayır. Bu pilot idarəetmə sisteminin iş prinsipidir.",
      "Yerüstü quyulardan fərqli olaraq sualtı quyularda təzyiq tənzimləyiciləri (requlyatorlar) kollektorlarda, dənizin dibindədir. Ona görə də onlara yaxınlaşaraq, manifoldun və ya universal preventorun bağlama təzyiqini dəyişmək olmur. Bunun üçün yenə də pilot sistemindən istifadə olunur (akkumulyator stansiyasındakı və ya distansion panellərdəki müvafiq düymə, əlcək və s. vasitəsilə təzyiqləri dəyişirlər).",
      "Plaşkalı preventoru bağlamaq və ümumiyyətlə hər hansı funksiyanı yerinə yetirmək üçün ancaq işçi sistemdən istifadə olunur. Pilot sistemi bunun üçün deyil.",
      "Bunu konkret misalla izah edək. Tutaq ki, əməliyyatlar universal preventorun bağlama təzyiqini 700 psi-ə düşməsini tələb edir. Biz qazma meydançasındakı paneldə tənzimləyicinin əlcəyini buraraq onu 700 psi ədədinin üzərinə qoyuruq. Bu zaman biz ancaq tənzimləyiciyə 'deyirik' ki, o universal preventorun təzyiqini 700 psi-ya qədər azaltsın. Amma bilmirik ki, o bunu yerinə yetirdi, yoxsa yox. Tənzimləyicinin verilmiş komandanı yerinə yetirib-yetirmədiyini bilmək üçün yenə də pilot sistemindən istifadə olunur. Tənzimləyicinin çıxış xətti üzərində təzyiq sensoru (ötürücüsü) quraşdırılır və bu xəttdəki həqiqi təzyiq pilot sisteminin köməyilə nəzarət üçün yuxarıya, preventor stansiyasına ötürülür.",
    ],
  },
  {
    question:
      "Sualtı preventorun pilot sistemi səthə çıxışı olan qapalı sistemdir.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Sualtı quyular. Avadanlıq. İdarəetmə sistemləri",
    correctIndex: 0,
    optionExplanations: [
      "İstifadə zamanı pilot sistemindən maye itirilmir. İşlənmiş maye səthə yerləşdirilmiş rezervuara qayıdır.",
      "Səhvdir. Pilot sistemi səthə çıxışı olan qapalı sistemdir.",
    ],
  },
  {
    question:
      "Normal halda sualtı preventorların idarəetmə sistemində hidravlik maye kimi aşağıdakılardan hansı işlədilir?",
    options: [
      "Neft",
      "Duzlu su",
      "Metanol",
      "Qlikol və lubricator qarışıqlı şirin su",
    ],
    category: "Sualtı quyular. Avadanlıq. İdarəetmə sistemləri",
    correctIndex: 3,
    optionExplanations: [
      "Səhv cavabdır.",
      "Səhv cavabdır.",
      "Səhv cavabdır.",
      "Normal halda sualtı preventorların idarəetmə sistemində hidravlik maye kimi qlikol və lubricator qarışıqlı şirin su işlədilir.",
    ],
  },
  {
    question:
      "Göndərilən pilot siqnalı/təzyiqi ancaq seçimli kollektora verilir.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Sualtı quyular. Avadanlıq. İdarəetmə sistemləri",
    correctIndex: 1,
    optionExplanations: [
      "Səhvdir. Pilot sistemdən siqnal göndərilərkən o, hər iki kollektora göndərilir və onların hər birindəki uyğun SPM-i açır. Amma işçi maye təzyiq altında ancaq seçilmiş kollektorda olduğundan, funksiya da həmin kollektordakı təzyiqlə yerinə yetirilir.",
      "Doğrudur. Pilot siqnalı hər iki kollektora göndərilir.",
    ],
  },
  {
    question: "Işçi təzyiq (siqnal) ancaq seçilmiş kollektora gedir.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Sualtı quyular. Avadanlıq. İdarəetmə sistemləri",
    correctIndex: 0,
    optionExplanations: [
      "Pilot idarəetmə sisteminin istifadə olunduğu preventorlarda işçi təzyiq ancaq bir kollektora verilir. Bu 'kollektor seçimi' keçiricisi vasitəsilə həyata keçirilir. Bu keçirici 'sarı' vəziyyətindədirsə təzyiq ancaq sarı kollektora, 'göy' vəziyyətindədirsə ancaq göy kollektora verilir.",
      "Səhvdir. İşçi təzyiq ancaq seçilmiş kollektora gedir.",
    ],
  },
  {
    question:
      "Məkik klapanlar (shuttle valves) işçi sistemi pilot sistemindən ayırmaq üçündür.",
    options: ["Doğrudur", "Səhvdir"],
    category: "Sualtı quyular. Avadanlıq. İdarəetmə sistemləri",
    correctIndex: 1,
    optionExplanations: [
      "Səhvdir. Məkik klapanın vəzifəsi bir kollektoru o birindən ayırmaqdır. Səklə baxaq.\n[image17.png]\n Burada məkik klapanın bir konstruksiyasının sxematik quruluşu göstərilmişdir. Təsəvvür edək ki, bu preventorlardan birinin bağlama xəttinin üstündəki klapandır. Sol və sağ tərəflərdə uyğun olaraq sarı və göy kollektorlardan gələn işçi xəttlər göstərilmişdir. Hal-hazırda sarı kollektor işləyir. Ona görə məkik sağ tərəfə hərəkət etmiş və göy kollektordan gələn girişi bağlamışdır. Sarı kollektordan gələn işçi maye aşağı, preventorun bağlama kamerasına gedərək onu bağlayır. Göründüyü kimi onun pilot sistemlə heç bir əlaqəsi yoxdur.",
      "Doğrudur. Məkik klapanlar işçi sistemi pilot sistemindən ayırmaq üçün deyil, bir kollektoru digərindən ayırmaq üçündür.",
    ],
  },
  {
    question:
      "Universal preventor bağlı vəziyyətdən sonra neytral vəziyyətə qoyulmuşdur. Aşağıdakılardan hansı doğrudur? (İki cavab)",
    options: [
      "Preventoru nə açıq, nə də bağlı vəziyyətdə saxlayan işçi təzyiq yoxdur.",
      "İşçi təzyiq hələ də onu bağlı vəziyyətdə saxlayır.",
      "Paneldəki işıqların hamısı sönmüş olacaqdır.",
      "'Yaddaş funksiyası' həm bağlı, həm də neytral vəziyyəti göstərən işıqları yana-yana saxlayacaqdır.",
    ],
    category: "Sualtı quyular. Avadanlıq. İdarəetmə sistemləri",
    correctIndex: [0, 3],
    optionExplanations: [
      "Sualtı preventor sistemlərində istifadə olunan 4-yollu 3-vəziyyətli klapanlar neytral vəziyyətə qoyulduqda bağlama və açma xətlərinin hər ikisi çıxış xətti ilə birləşir. Yəni onların heç birində təzyiq olmur. Ona görə də preventoru nə açıq, nə də bağlı vəziyyətdə saxlayan işçi təzyiq olmur.",
      "Sualtı sistemlərin distansion panellərində 4-yollu 3-vəziyyətli klapanların vəziyyətini göstərən 3 işıq olur. Qırmızı və yaşıl işıqlar onun bağlı və açıq vəziyyətlərini göstərir. İstifadəçi şirkətin qaydalarından asılı olaraq yaşıl işıq açıq, qırmızı isə bağlı və ya əksinə göstərə bilər. Bunlardan başqa klapanın neytral vəziyyətini göstərən üçüncü, narıncı işıq da vardır. Bu işıqların bir xüsusiyyəti ondan ibarətdir ki, hər hansı preventoru, məsələn, 'qırmızı' vəziyyətindən 'narıncı' (neytral) vəziyyətə keçirərkən narıncı işıqla bərabər, qırmızı işıq yanmaqda davam edir. Bu onun üçündür ki, panelə baxan kimi preventorun neytraldan əvvəl hansı vəziyyətdə olduğu bilinsin.",
      "Paneldəki işıqların hamısı sönməz. Çünki 'yaddaş funksiyası' sayəsində əvvəlki vəziyyətin işığı (bu halda bağlı vəziyyətin işığı) yanmaqda davam edir. Yalnız neytral vəziyyəti göstərən narıncı işıq da yanır.",
      "'Yaddaş funksiyası' həm bağlı, həm də neytral vəziyyəti göstərən işıqları yana-yana saxlayacaqdır. Bu, panelə baxan kimi preventorun neytraldan əvvəl hansı vəziyyətdə olduğunu göstərir.",
    ],
  },
  {
    question:
      "API (ANI) normativlərinə görə qazma əməliyyatı zamanı universal preventor hansı rəngdə işıqla göstərilməlidir?",
    options: ["Narıncı", "Yaşıl", "Göy", "Sarı", "Qırmızı"],
    category: "Sualtı quyular. Avadanlıq. İdarəetmə sistemləri",
    correctIndex: 1,
    optionExplanations: [
      "Bu, API normativi deyil. Universal preventor üçün bu rəng düzgün deyil.",
      "Universal preventor - Yaşıl. Bu, API-nin normatividir.",
      "Bu, API normativi deyil. Universal preventor üçün bu rəng düzgün deyil.",
      "Bu, API normativi deyil. Universal preventor üçün bu rəng düzgün deyil.",
      "Bu, API normativi deyil. Universal preventor üçün bu rəng düzgün deyil.",
    ],
  },
  {
    question:
      "API (ANI) normativlərinə görə qazma əməliyyatı zamanı plaşkalar hansı rəngdə işıqla göstərilməlidir?",
    options: ["Narıncı", "Yaşıl", "Göy", "Sarı", "Qırmızı"],
    category: "Sualtı quyular. Avadanlıq. İdarəetmə sistemləri",
    correctIndex: 1,
    optionExplanations: [
      "Bu, API normativi deyil. Plaşkalar üçün bu rəng düzgün deyil.",
      "Plaşkalar - Yaşıl. Bu, API-nin normatividir.",
      "Bu, API normativi deyil. Plaşkalar üçün bu rəng düzgün deyil.",
      "Bu, API normativi deyil. Plaşkalar üçün bu rəng düzgün deyil.",
      "Bu, API normativi deyil. Plaşkalar üçün bu rəng düzgün deyil.",
    ],
  },
  {
    question:
      "API (ANI) normativlərinə görə qazma əməliyyatı zamanı hidromuftalar hansı rəngdə işıqla göstərilməlidir?",
    options: ["Narıncı", "Yaşıl", "Göy", "Sarı", "Qırmızı"],
    category: "Sualtı quyular. Avadanlıq. İdarəetmə sistemləri",
    correctIndex: 1,
    optionExplanations: [
      "Bu, API normativi deyil. Hidromuftalar üçün bu rəng düzgün deyil.",
      "Hidromuftalar - Yaşıl. Bu, API-nin normatividir.",
      "Bu, API normativi deyil. Hidromuftalar üçün bu rəng düzgün deyil.",
      "Bu, API normativi deyil. Hidromuftalar üçün bu rəng düzgün deyil.",
      "Bu, API normativi deyil. Hidromuftalar üçün bu rəng düzgün deyil.",
    ],
  },
  {
    question:
      "API (ANI) normativlərinə görə qazma əməliyyatı zamanı kollektorların kilidləri hansı rəngdə işıqla göstərilməlidir?",
    options: ["Narıncı", "Yaşıl", "Göy", "Sarı", "Qırmızı"],
    category: "Sualtı quyular. Avadanlıq. İdarəetmə sistemləri",
    correctIndex: 1,
    optionExplanations: [
      "Bu, API normativi deyil. Kollektorların kilidləri üçün bu rəng düzgün deyil.",
      "Kollektorların kilidləri - Yaşıl. Bu, API-nin normatividir.",
      "Bu, API normativi deyil. Kollektorların kilidləri üçün bu rəng düzgün deyil.",
      "Bu, API normativi deyil. Kollektorların kilidləri üçün bu rəng düzgün deyil.",
      "Bu, API normativi deyil. Kollektorların kilidləri üçün bu rəng düzgün deyil.",
    ],
  },
  {
    question:
      "API (ANI) normativlərinə görə qazma əməliyyatı zamanı boğma və ştuser xəttlərinin əsas siyirtmələri hansı rəngdə işıqla göstərilməlidir?",
    options: ["Narıncı", "Yaşıl", "Göy", "Sarı", "Qırmızı"],
    category: "Sualtı quyular. Avadanlıq. İdarəetmə sistemləri",
    correctIndex: 1,
    optionExplanations: [
      "Bu, API normativi deyil. Boğma və ştuser xəttlərinin əsas siyirtmələri üçün bu rəng düzgün deyil.",
      "Boğma və ştuser xəttlərinin əsas siyirtmələri - Yaşıl. Bu, API-nin normatividir.",
      "Bu, API normativi deyil. Boğma və ştuser xəttlərinin əsas siyirtmələri üçün bu rəng düzgün deyil.",
      "Bu, API normativi deyil. Boğma və ştuser xəttlərinin əsas siyirtmələri üçün bu rəng düzgün deyil.",
      "Bu, API normativi deyil. Boğma və ştuser xəttlərinin əsas siyirtmələri üçün bu rəng düzgün deyil.",
    ],
  },
  {
    question:
      "API (ANI) normativlərinə görə qazma əməliyyatı zamanı seçilmiş kollektor hansı rəngdə işıqla göstərilməlidir?",
    options: ["Narıncı", "Yaşıl", "Göy", "Sarı", "Qırmızı"],
    category: "Sualtı quyular. Avadanlıq. İdarəetmə sistemləri",
    correctIndex: 2,
    optionExplanations: [
      "Bu, API normativi deyil. Seçilmiş kollektor üçün bu rəng düzgün deyil.",
      "Bu, API normativi deyil. Seçilmiş kollektor üçün bu rəng düzgün deyil.",
      "Seçilmiş kollektor - Göy/Sarı. Bu, API-nin normatividir.",
      "Bu, API normativi deyil. Seçilmiş kollektor üçün bu rəng düzgün deyil.",
      "Bu, API normativi deyil. Seçilmiş kollektor üçün bu rəng düzgün deyil.",
    ],
    extraNote:
      "Seçilmiş kollektorun rəngi Göy/Sarıdır. Bu, istifadə olunan kollektorun rəngindən asılıdır (göy və ya sarı kollektor).",
  },
  {
    question:
      "Sualtı preventorlarda plaşkaların 3-vəziyyətli 4-yollu klapanları hansı tipə aiddir?",
    options: [
      "Blok vəziyyətində (Neytral vəziyyətdə) təzyiqi buraxan selector tipli klapan.",
      "Blok vəziyyətində (Neytral vəziyyətdə) təzyiqi buraxan manipulyator tipli klapan.",
      "Blok vəziyyətində (Neytral vəziyyətdə) təzyiqi saxlayan selector tipli klapan.",
      "Blok vəziyyətində (Neytral vəziyyətdə) təzyiqi saxlayan manipulyator tipli klapan.",
    ],
    category: "Sualtı quyular. Avadanlıq. İdarəetmə sistemləri",
    correctIndex: 1,
    optionExplanations: [
      "Səhv cavabdır. Selector tipli klapanlar yerüstü quyularda istifadə olunur və blok vəziyyətində təzyiqi saxlayır.",
      "Preventorların idarəetmə sistemlərində istifadə olunan 4-yollu 3-vəziyyətli klapanlar, selector və manipulyator tipli olurlar. Selektor tipli klapanlar yerüstü quyularda, manipulyator tiplilər isə sualtı quyularda işlənir. Hər iki tipin iş prinsipini izah edək. Aşağıdakı şəkillərə baxaq. Şəkil A-da selector klapanın iş prinsipi göstərilmişdir (YERÜSTÜ SİSTEMLƏR!). \n[image18.png]\n Bu klapan bağlı vəziyyətə qoyularkən işçi maye təzyiq altında girişdən bağlama xəttinə gedir. Bu zaman klapanın açma xətti çıxış xətti ilə birləşir və açma xəttindəki maye bu yolla rezervuara qayıdır. Klapan açıq vəziyyətə qoyularkən təzyiq açma xəttinə verilir. Bu zaman bağlama xətti çıxışla birləşir və oradakı maye rezervuara qayıdır. Blok vəziyyətinə qoyulduqda isə giriş, açma və bağlama xəttləri bağlanır. Yalnız çıxış xətti rezervuara açıq qalır. Şəkil B-də manipulyator klapanın iş prinsipi göstərilmişdir (SUALTI SİSTEMLƏR!). \n[image19.png]\n Bu klapanlar açıq və bağlı vəziyyətə qoyulduqda yollar selector klapanlardakı kimi birləşir. Blok vəziyyətinə qoyulduqda isə fərqli vəziyyət alınır: açma və bağlama xəttləri çıxış xətti ilə birləşir və onlardan qayıdan maye SPM klapanlardan çıxaraq dənizə tökülür. Giriş xətti isə bağlanır. Göründüyü kimi burada təzyiq ancaq giriş xəttində qalır.",
      "Səhv cavabdır. Selector tipli klapanlar yerüstü quyularda istifadə olunur, sualtı quyularda isə manipulyator tipli klapanlar istifadə olunur.",
      "Səhv cavabdır. Sualtı quyularda manipulyator tipli klapanlar blok vəziyyətində təzyiqi saxlamır, buraxır.",
    ],
  },
  {
    question:
      "Qazmaçı panelindən plaşka bağlanırsa normal halda aşağıdakılarda hansı dəyişikliklər müşahidə olunmalıdır?\n\nCavablar: 1 - Sabit, 2 - Azalar sonra artar, 3 - İşıq dəyişər, 4 - İşləyər sonra dayanar",
    category: "Sualtı quyular. Avadanlıq. İdarəetmə sistemləri",
    questionType: "diagram-labeling",
    items: [
      {
        id: 1,
        label: "Universal preventorun pilot təzyiqi",
        correctAnswer: "1",
        explanation:
          "Pilot təzyiq sabit qalır, çünki o, yalnız siqnal ötürmək üçündür.",
      },
      {
        id: 2,
        label: "Universal preventorun həqiqi təzyiqi",
        correctAnswer: "1",
        explanation:
          "Universal preventorun xəttindəki təzyiq sabit qalır, çünki bu əməliyyat zamanı ona təsir olunmur.",
      },
      {
        id: 3,
        label: "Manifoldun pilot təzyiqi",
        correctAnswer: "1",
        explanation: "Manifoldun pilot təzyiqi sabit qalır.",
      },
      {
        id: 4,
        label: "Manifoldun həqiqi təzyiqi",
        correctAnswer: "2",
        explanation:
          "Plaşka bağlanarkən manifolddan maye sərf olunur, təzyiq əvvəlcə azalır, sonra nasoslar işə düşüb təzyiqi bərpa edir.",
      },
      {
        id: 5,
        label: "Akkumulyatorun təzyiqi",
        correctAnswer: "2",
        explanation:
          "Akkumulyatordan maye sərf olunduğu üçün təzyiq əvvəlcə azalır, sonra nasoslar işə düşüb təzyiqi bərpa edir.",
      },
      {
        id: 6,
        label: "Plaşkaların işıqları",
        correctAnswer: "3",
        explanation:
          "Plaşkanın vəziyyəti dəyişdiyi üçün işıq da dəyişir (açıqdan bağlıya və ya əksinə).",
      },
      {
        id: 7,
        label: "Hidravlik mayenin sərf göstəricisi",
        correctAnswer: "4",
        explanation:
          "Plaşka bağlanarkən maye sərf olunur, göstərici işləyir. Bağlanma bitdikdə dayanır.",
      },
      {
        id: 8,
        label: "Buruğun hava sisteminin təzyiqi",
        correctAnswer: "1",
        explanation:
          "Buruğun hava sistemindəki təzyiq bu əməliyyatdan təsirlənmir, sabit qalır.",
      },
    ],
  },
  {
    question:
      "Sualtı quyularda avadanlıq - sualtı akkumulyatorlar zamanı preventor stansiyasındakı akkumulyatorların normal ilkin yükləmə təzyiqi 1000 psi-dır. Əgər rayzerin uzunluğu 2000 fut, dəniz suyunun qradienti 0,45 psi/fut – dursa, preventorun üzərində yerləşdirilmiş akkumulyator balonlarının ilkin yükləmə təzyiqi nə qədər olmalıdır?",
    options: ["1000 psi", "1450 psi", "1900 psi", "2000 psi"],
    category: "Sualtı quyular. Avadanlıq. Sualtı akkumulyatorlar",
    correctIndex: 2,
    optionExplanations: [
      "Bu, yalnız normal ilkin yükləmə təzyiqidir, dəniz suyunun hidrostatikası nəzərə alınmayıb.",
      "Səhv hesablamanın nəticəsidir.",
      "Preventorun üzərinə yerləşdirilmiş (avtonom) akkumulyatorların ilkin yükləmə təzyiqi dəniz suyunun hidrostatikası qədər çox olmalıdır. Ona görə də axtarılan təzyiq: 1000 + 2000 × 0,45 = 1000 + 900 = 1900 psi.",
      "Səhv hesablamanın nəticəsidir.",
    ],
  },
];
