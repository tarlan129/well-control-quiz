/* ================= HELPERS ================= */
const $ = (s, r = document) => r.querySelector(s);
const clean = (s) =>
  String(s ?? "")
    .replace(/\s+/g, " ")
    .trim();
const esc = (s) =>
  clean(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
const setsEq = (a, b) => a.size === b.size && [...a].every((x) => b.has(x));
const frac = (n, d) =>
  `<span class="frac"><span class="fn">${n}</span><span class="fd">${d}</span></span>`;
const escRaw = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
const keepNL = (s) =>
  String(s ?? "")
    .replace(/[ \t]+/g, " ")
    .replace(/\r/g, "")
    .trim();
let imgQueue = [];
const nextImgTag = () =>
  imgQueue.length
    ? `<img class="q-img" src="${clean(imgQueue.shift())}" alt="şəkil" loading="lazy">`
    : "";
const rich = (s) =>
  escRaw(keepNL(s))
    .replace(/\[image\]/gi, () => nextImgTag())
    .replace(
      /\[\s*((?:[\w.-]+\/)*[\w-]+\.(?:png|jpe?g|gif|webp|svg))\s*\]/gi,
      (m, name) =>
        `<img class="q-img" src="${name.includes("/") ? name : "images/" + name}" alt="şəkil" loading="lazy">`,
    )
    .replace(/\n/g, "<br>");

const LS_KEY = "wcq-state-v1";
let state = {};
try {
  state = JSON.parse(localStorage.getItem(LS_KEY)) || {};
} catch (e) {
  state = {};
}
const save = () => localStorage.setItem(LS_KEY, JSON.stringify(state));

const catOf = (q) => clean(q.category);
const categories = [...new Set(questions.map(catOf))];
const GROUPS = ["Yerüstü quyular", "Sualtı quyular"];
const groupOf = (c) => (c.startsWith("Sualtı") ? GROUPS[1] : GROUPS[0]);
const shortCat = (c) => c.replace(/^(Yerüstü|Sualtı)\s+quyular\.\s*/, "");

let view = { name: "dashboard" };
let multiSel = new Set();
let diagramVals = {};
let openGroups = { [GROUPS[0]]: false, [GROUPS[1]]: false };

const ICONS = {
  grid: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
  info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  list: '<svg viewBox="0 0 24 24"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>',
  doc: '<svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
  wave: '<svg viewBox="0 0 24 24"><path d="M2 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/></svg>',
  calc: '<svg viewBox="0 0 24 24"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="8" y2="11.01"/><line x1="12" y1="11" x2="12" y2="11.01"/><line x1="16" y1="11" x2="16" y2="11.01"/><line x1="8" y1="15" x2="8" y2="15.01"/><line x1="12" y1="15" x2="12" y2="15.01"/><line x1="16" y1="15" x2="16" y2="15.01"/><line x1="8" y1="19" x2="8" y2="19.01"/><line x1="12" y1="19" x2="12" y2="19.01"/><line x1="16" y1="19" x2="16" y2="19.01"/></svg>',
};

/* ================= SIDEBAR TOGGLE ================= */
$("#sidebarToggle").addEventListener("click", () => {
  const l = $(".layout");
  if (window.matchMedia("(max-width:920px)").matches)
    l.classList.toggle("mobile-open");
  else l.classList.toggle("collapsed");
});
$("#backdrop").addEventListener("click", () =>
  $(".layout").classList.remove("mobile-open"),
);
function closeSidebarIfMobile() {
  if (window.matchMedia("(max-width:920px)").matches)
    $(".layout").classList.remove("mobile-open");
}

function setView(v, keepToggle) {
  if (v.name === "cat") openGroups[groupOf(v.cat)] = true;
  if (v.name === "group" && !keepToggle) openGroups[v.group] = true;
  if (v.pos === undefined) v.pos = 0; // ← bu sətri əlavə et
  view = v;
  multiSel = new Set();
  diagramVals = {};
  render();
  closeSidebarIfMobile();
}

/* ================= SIDEBAR ================= */
function buildSidebar() {
  const nav = $("#sidebarNav");
  const items = [
    ["dashboard", "Dashboard", ICONS.grid],
    ["notice", "İstifadəçinin nəzərinə", ICONS.info],
    ["data", "Bəzi məlumatlar", ICONS.book],
    ["all", "Bütün suallar", ICONS.list],
  ];
  let html = `<div class="nav-title">Əsas</div>`;
  items.forEach(([v, label, icon]) => {
    html += `<button class="nav-item ${view.name === v ? "active" : ""}" data-nav="${v}">${icon}<span class="label">${label}</span></button>`;
  });

  GROUPS.forEach((g) => {
    const open = !!openGroups[g];
    const active = view.name === "group" && view.group === g;
    html += `<button class="parent-btn ${active ? "active" : ""}" data-group="${esc(g)}">
      ${g.startsWith("Sualtı") ? ICONS.wave : ICONS.doc}<span class="label">${g}</span>
      <span class="arrow">${open ? "▼" : "▶"}</span></button>
      <div class="submenu ${open ? "open" : ""}">`;
    categories
      .filter((c) => groupOf(c) === g)
      .forEach((c) => {
        const cActive = view.name === "cat" && view.cat === c;
        html += `<button class="nav-item sub ${cActive ? "active" : ""}" data-cat="${esc(c)}" title="${esc(c)}">
        <span class="sub-dot"></span><span class="label">${esc(shortCat(c))}</span></button>`;
      });
    html += `</div>`;
  });

  html += `<div class="nav-title">SAHƏ VAHİDLƏR SİSTEMİ</div>
    <button class="nav-item ${view.name === "formulas" ? "active" : ""}" data-nav="formulas">${ICONS.calc}<span class="label">Düsturlar</span></button>`;

  nav.innerHTML = html;
  nav
    .querySelectorAll("[data-nav]")
    .forEach((b) => (b.onclick = () => setView({ name: b.dataset.nav })));
  nav.querySelectorAll("[data-group]").forEach(
    (b) =>
      (b.onclick = () => {
        const g = b.dataset.group;
        openGroups[g] = !openGroups[g];
        setView({ name: "group", group: g, pos: 0 }, true);
      }),
  );
  nav
    .querySelectorAll("[data-cat]")
    .forEach(
      (b) =>
        (b.onclick = () =>
          setView({ name: "cat", cat: b.dataset.cat, pos: 0 })),
    );
}

/* ================= BADGE ================= */
function updateBadge() {
  let a = 0,
    k = 0;
  questions.forEach((_, i) => {
    const s = state[i];
    if (s) {
      a++;
      if (s.ok) k++;
    }
  });
  $("#scoreBadge").innerHTML =
    `Cavab: <b>${a}</b> / ${questions.length} • Düzgün: <b class="ok-t">${k}</b>`;
}

/* ================= DASHBOARD ================= */
function renderDashboard() {
  $("#pageTitle").textContent = "Dashboard";
  let answered = 0,
    correct = 0;
  questions.forEach((_, i) => {
    const s = state[i];
    if (s) {
      answered++;
      if (s.ok) correct++;
    }
  });
  const pct = answered ? Math.round((100 * correct) / answered) : 0;

  let html = `<div class="stats">
    <div class="stat"><span class="stat-num">${questions.length}</span><span class="stat-lbl">Ümumi suallar</span></div>
    <div class="stat"><span class="stat-num">${answered}</span><span class="stat-lbl">Cavablanmış</span></div>
    <div class="stat"><span class="stat-num ok">${correct}</span><span class="stat-lbl">Düzgün</span></div>
    <div class="stat"><span class="stat-num">${pct}%</span><span class="stat-lbl">Dəqiqlik</span></div>
  </div><div class="card"><h3 class="card-title">Bölmələr üzrə irəliləyiş</h3>`;

  categories.forEach((c) => {
    const idxs = questions
      .map((_, i) => i)
      .filter((i) => catOf(questions[i]) === c);
    const a = idxs.filter((i) => state[i]).length;
    const k = idxs.filter((i) => state[i] && state[i].ok).length;
    const w = Math.round((100 * a) / idxs.length);
    html += `<div class="cat-row">
      <div><span class="cat-name" title="${esc(c)}">${esc(c)}</span>
      <span class="cat-meta">${a}/${idxs.length} cavab • ${k} düzgün</span></div>
      <button class="btn small primary" data-cat="${esc(c)}">${a ? "Davam et" : "Başla"}</button>
      <div class="bar"><div class="bar-fill" style="width:${w}%"></div></div><div></div>
    </div>`;
  });
  html += `</div><div class="card"><button class="btn ghost" id="resetBtn">İrəliləyişi sıfırla</button></div>`;

  $("#content").innerHTML = html;
  $("#content")
    .querySelectorAll("[data-cat]")
    .forEach(
      (b) =>
        (b.onclick = () =>
          setView({ name: "cat", cat: b.dataset.cat, pos: 0 })),
    );
  $("#resetBtn").onclick = () => {
    if (confirm("Bütün cavablar silinsin?")) {
      state = {};
      save();
      render();
    }
  };
}

/* ================= İSTİFADƏÇİNİN NƏZƏRİNƏ ================= */
const TERMS = [
  {
    t: "HFİT – Həlqəvi Fəzada İzafi Təzyiq",
    p: [
      "Quyu işləyərək bağlandıqdan sonra həlqəvi fəzada (quyu ağzında) statik stabilləşmiş təzyiqdir.",
      "Bəzən bu təzyiq BQFHT (bağlı quyuda həlqəvi fəzanın təzyiqi), MBST (mühafizə borusunda statik təzyiq) və ya MBİT (mühafizə borusunun izafi təzyiqi) kimi də adlandırılır.",
    ],
  },
  {
    t: "MQİT – Maksimal Quyuağzı İzafi Təzyiq",
    p: [
      "HF-dakı məhlulun və başqa fluidlərin hidrostatikasından əlavə laya verildikdə onu yaran təzyiqdir. Quyuağzı təzyiqi göstərən (məsələn, ştuser manifoldundakı) manometrdən götürülür. Hər dəfə mühafizə kəməri buraxıldıqdan sonra keçirilən sızma/yarılma testi zamanı quyudakı məhlul üçün müəyyən edilir. Məhlulun sıxlığı dəyişdikdə yenidən hesablanır.",
      "Bəzən MBMİT (mühafizə borusunun maksimal izafi təzyiqi) və ya BQHFMT (bağlı quyuda həlqəvi fəzanın maksimal təzyiqi) kimi də adlandırılır.",
    ],
  },
  {
    t: "QBİT – Qazma Borusunda İzafi Təzyiq",
    p: [
      "Quyu işləyərək bağlandıqdan sonra qazma borusunun içərisində qazma meydançası səviyyəsində müşahidə olunan statik stabilləşmiş təzyiqdir. Dikboru manifoldunu göstərən manometrlərdən götürülür.",
      "Bəzən BQQBT (bağlı quyuda qazma borusunun təzyiqi) və ya QBST (qazma borusunda statik təzyiq) kimi də adlandırılır.",
    ],
  },
  {
    t: "QT – Quyudibi Təzyiq",
    p: [
      "Quyudakı qazma məhlulunun və ya başqa fluidlərin hidrostatik təzyiqlərinin, QB və ya HF-da saxlanılan izafi təzyiqlərin və həlqəvi fəzada hidrodinamik təzyiq itkilərinin cəmi şəklində quyu dibinə göstərilən təzyiqdir.",
    ],
  },
  {
    t: "YYT – Yavaş Yuma Təzyiqi (SCR – Slow Circulating Pressure)",
    p: [
      "Nasosun quyunu boğma surətində təzyiqidir. Bu təzyiq məhlulu yerüstü quyularda ancaq jolobdan, sualtı quyularda isə jolobdan (rayzerdən) və ştuserdən dövr etdirməklə götürülə bilər.",
      "Yerüstü quyularda bu təzyiqi təyin etmək üçün məhlul nasosun boğma sürətilə normal yolu ilə dövran etdirilir (qazma borusunun içərisilə aşağı, həlqəvi fəza ilə yuxarı və jolobdan çölə) və bu zaman dikborunun təzyiqi müəyyən edilir. Bu müəyyən edilmiş təzyiq yavaş yuma təzyiqi adlanır.",
      "Sualtı quyularda YYT jolobdan götürülərkən yerüstü quyulardakı kimi məhlul normal yolu ilə dövran etdirilir. Ştuserdən götürülən zaman isə preventorlardan biri bağlanır, ştuser xəttinin əsas siyirtməsi və ştuser tam açılır. Məhlulun ştuserdən çıxmaqla dövranı zamanı dikborunun stabilləşmiş təzyiqi götürülür.",
      "YYT-nin jolobdan və ştuserdən götürülmüş qiymətlərinin fərqi ştuser xəttində sürtünmədir (ŞXS). Bu, sualtı quyuların boğulması zamanı istifadə olunan bir parametrdir.",
      "Bəzən hidrodinamik təzyiq itkisi və ya hidrodinamik müqavimət də adlanır.",
    ],
  },
  {
    t: "ŞXS – Ştuser Xəttində Sürtünmə",
    p: [
      "YYT-nə bax.",
      "Bəzən buna ştuser xəttində hidrodinamik itkilər və ya təzyiq itkiləri də deyilir.",
    ],
  },
];
const UNITS = [
  ["Psi (pound per square inch)", "funt/kv.düymə (təzyiq vahidi)"],
  ["Ppg (pound per qallon)", "funt/qalon (xüsusi çəki vahidi)"],
  ["Bbls (barrels) və ya bbl (barrel)", "barel (həcm vahidi)"],
];

function renderNotice() {
  $("#pageTitle").textContent = "İstifadəçinin nəzərinə";
  let html = `<div class="card info-card">
    <p>Neft və qaz quyularında təzahürlərə nəzarət sahəsində azərbaycandilli kadrların hazırlanmasında IWCF və WellCAP (IADC) standartlarına uyğun yazılı materialların olmaması on ildən artıq müddət ərzində bir problem olaraq qalmışdır.</p>
    <p>Təqdim edilən vəsait bu boşluğu doldurmaq üçün edilən ilk cəhddir. Güman edirik ki, bu cəhd istifadəçilərə müəyyən fayda verəcəkdir.</p>
    <p>Beynəlxalq şirkətlərin Azərbaycana gəlişi neft sənayesinin bir çox sahələrində dəyişikliklərə səbəb oldu. Bu sahələrdən biri də terminologiyadır. Sovet dövründə qəbul olunmuş terminologiya ilə müasir şirkətlərin gətirdiyi terminologiyanın uyğunlaşdırılması əslində kifayət qədər yüksək səviyyədə aparılmalıdır. Amma ölkədə bu məsələni nizamlayan təşkilat fəaliyyət göstərmədiyindən terminləri hər bir şirkət özü üçün tərcümə etməklə vəziyyətdən çıxır. Bu da, kənar oxucular üçün istifadə olunan sözlərin mənasını başa düşməkdə müəyyən çətinliklər yaradır.</p>
    <p><b>Yuxarıdakıları nəzərə alaraq bu kitabda istifadə olunan bəzi ixtisar və ifadələrin izahını veririk.</b></p>
  </div><div class="terms-grid">`;
  TERMS.forEach((t) => {
    html += `<div class="term"><div class="term-name">${t.t}</div>${t.p.map((x) => `<p>${x}</p>`).join("")}</div>`;
  });
  html +=
    `<div class="term"><div class="term-name">Ölçü vahidləri</div>` +
    UNITS.map((u) => `<p><b>${u[0]}</b> – ${u[1]}</p>`).join("") +
    `</div></div>`;
  $("#content").innerHTML = html;
}

/* ================= BƏZİ MƏLUMATLAR ================= */
function renderData() {
  $("#pageTitle").textContent = "Bəzi məlumatlar";
  $("#content").innerHTML = `
  <div class="card info-card">
    <h3 class="sec-title">Təzahürün və ya müsbət təzyiqlər balansının azalmasının əlamətləri</h3>
    <p>Təzahürün əlamətləri, quyuda müsbət təzyiqlər balansının azaldığına və ya artıq mənfi təzyiqlər balansının yarandığına dəlalət edə bilən dəyişikliklərdir. Bu dəyişikliklər qazmanın parametrlərində, məhlulun xassələri və tərkibində, rotorun fırladıcı momentində və s.-də müşahidə edilə bilər. Bunlar hələ quyunun işlədiyini dəqiq göstərmir, amma təzahür ehtimalının olmasından xəbər verir.</p>
    <p>Qazmaçı bu əlamətlərin hər hansı birini müşahidə edərsə, o, qazmanı dayandırmalı və quyunun axmasını yoxlamalıdır (<b>flow check</b>). Bu yoxlama aşağıdakı kimi yerinə yetirilməlidir:</p>
    <ol class="step-list">
      <li>Baltanı quyunun dibindən qaldıraraq boru birləşməsini (muftanı) preventorların bağlanması üçün uyğun vəziyyətə gətirmək</li>
      <li>Rotoru / Topdrayvı saxlamaq</li>
      <li>Nasosları saxlamaq</li>
      <li>Quyudan gələn axını triptanka nizamlayaraq onun içərisindəki məhlulun səviyyəsinə nəzarət etmək. Əgər səviyyə qalxırsa, quyu işləyir. Əgər səviyyə sabitdirsə, quyu işləmir.</li>
    </ol>
    <div class="note"><b>QEYD:</b><br>1. Qazmaçı müşahidəni o vaxta qədər davam etdirməlidir ki, quyunun axmadığına əmin olsun.<br>2. Sistemdə triptank olmadığı hallarda bu müşahidəni jolobda aparmaq olar.</div>
    <p><b>Quyu axmazsa</b> qazma davam etdirilə bilər. <b>Quyu axarsa</b>, onu bağlamaq lazımdır.</p>
    <h4 class="sub-title">Təzahürün əlamətlərinin siyahısı:</h4>
    <ol class="step-list">
      <li>Qazmanın mexaniki sürətinin qəflətən və əhəmiyyətli dərəcədə (30%–50%) artması</li>
      <li>D-exponentin azalması</li>
      <li>Fırladıcı momentin artması</li>
      <li>Alətin yuxarı və aşağı istiqamətdə hərəkətinə (gəzdirilməsinə) müqavimətin artması</li>
      <li>Qayıdan məhlulda duzların miqdarının (elektrik keçiriciliyinin) artması</li>
      <li>Qayıdan məhlulun temperaturunun artması</li>
      <li>Qayıdan axında qazın ümumi miqdarının artması</li>
      <li>Boruların birləşdirilməsi zamanı lay fluidinin quyuya düşməsi</li>
      <li>Qayıdan axında şlamın miqdarının artması</li>
      <li>Qayıdan axında şlamın formasının dəyişməsi</li>
      <li>Qayıdan axında şlamın sıxlığının azalması</li>
    </ol>
  </div>

  <div class="card info-card">
    <h3 class="sec-title">Təzahürün göstəriciləri</h3>
    <p>Təzahürün göstəriciləri quyunun artıq işlədiyini göstərən müşahidələrdir. Bu göstəricilər və onlar müşahidə olunduqda qazmaçının görməli olduğu tədbirlər aşağıda verilir:</p>
    <div class="ind-item"><p><b>1. Qaldırma/endirmə zamanı boruların qaldırılan və ya endirilən həcmi ilə trip-tankdakı səviyyə dəyişikliklərinin uyğunsuzluğu:</b></p>
      <p>a) alət endirilən zaman triptanka qayıdan məhlulun həcminin endirilən boruların həcmindən çox olması;<br>b) alət qaldırılan zaman triptankdan gedən məhlulun həcminin qaldırılan boruların həcmindən az olması.</p>
      <p class="action">Bu zaman qazmaçı qaldırma/endirməni dayandırmalı və quyunun axmasını yoxlamalıdır. Quyu axarsa onu bağlamaq lazımdır. Quyu axmazsa, aləti dibə endirmək, onu yumağa başlamaq və dib paçka səthə çıxana kimi qayıdan axına və aktiv çənin səviyyəsinə nəzarət etmək lazımdır.</p></div>
    <div class="ind-item"><p><b>2. Qazma zamanı nasosların sürəti sabit qaldığı halda quyudan gələn axının artması.</b></p>
      <p class="action">Quyunu bağlamaq, vəziyyəti müzakirə etmək və onun boğulması üçün tədbirlərə başlamaq lazımdır.</p></div>
    <div class="ind-item"><p><b>3. Qazma zamanı nasosların sürəti sabit qaldığı halda məhlul çənində artım (səviyyənin qalxması).</b></p>
      <p class="action">Quyunu bağlamaq, vəziyyəti müzakirə etmək və onun boğulması üçün tədbirlərə başlamaq lazımdır.</p></div>
    <div class="ind-item"><p><b>4. Nasosun təzyiqinin düşməsi / sürətinin qalxması (eyni zamanda).</b></p>
      <p class="action">Quyunu bağlamaq, vəziyyəti müzakirə etmək və onun boğulması üçün tədbirlərə başlamaq lazımdır.</p>
      <div class="note"><b>QEYD:</b> Elektron sürət tənzimləyicilərilə təchiz olunmuş qazma nasoslarından istifadə edilərkən bu göstərici tam müşahidə edilə bilmir, çünki həmin tənzimləyicilər onun sürətinin dəyişməsinə imkan vermir.</div></div>
    <div class="ind-item"><p><b>5. Nasoslar işləmədiyi halda quyunun axması.</b></p>
      <p class="action">Quyunu bağlamaq, vəziyyəti müzakirə etmək və onun boğulması üçün tədbirlərə başlamaq lazımdır.</p></div>
  </div>

  <div class="card info-card">
    <h3 class="sec-title">Bağlama metodları</h3>
    <h4 class="sub-title">Qazma zamanı:</h4>
    <div class="warn"><b>QUYUNU BAĞLAMAZDAN ƏVVƏL:</b> BALTANI PREVENTORUN BAĞLANMASI ÜÇÜN UYĞUN VƏZİYYƏTƏ QALDIRIN, TOP-DRAYVI SAXLAYIN, NASOSLARI SAXLAYIN!!!</div>
    <img class="q-img" src="images/metod.png" alt="Bağlama metodu">
    <h4 class="sub-title">Qaldırma-endirmə zamanı:</h4>
    <ol class="step-list">
      <li>TƏHLÜKƏSİZLİK KLAPANINI (KÜRƏCİKLİ KLAPANI) ALƏTƏ AÇIQ VƏZİYYƏTDƏ BİRLƏŞDİRİN VƏ ONU BAĞLAYIN</li>
      <li>QUYUNU BAĞLAYIN (SƏRT VƏ YA YUMŞAQ METODLA)</li>
      <li>ENDİRMƏDƏN ƏVVƏL TƏHLÜKƏSİZLİK KLAPANININ ÜSTÜNDƏN ONA DAXİLİ PREVENTOR (BİRTƏRƏFLİ KLAPAN) BİRLƏŞDİRİN VƏ KÜRƏCİKLİ KLAPANI AÇIN.</li>
    </ol>
  </div>

  <div class="card info-card">
    <h3 class="sec-title">Boğma metodları haqqında məlumat</h3>
    <p>Normal şəraitdə ən çox istifadə olunan iki əsas boğma metodu mövcuddur:</p>
    <ol class="step-list"><li>Qazmaçı metodu.</li><li>Gözləmə və ağırlaşdırma metodu.</li></ol>
    <p>Bu metodların hər ikisi məhlul dövranı sisteminin işlək vəziyyətdə olmasını tələb edir. Şəraitdən asılı olaraq bu metodların bu və ya digərinə üstünlük verilir. Məsələn, əgər fluid svab (sorma) nəticəsində quyuya düşmüşsə, onda qazmaçı metodundan istifadə olunmalıdır. Digər hallarda, məsələn, laya göstərilən təzyiqi minimuma endirmək lazım gəldikdə (başmaqaltı laylar zəifdirsə) gözləmə və ağırlaşdırma metodundan istifadə etmək məsələhətdir. Tapşırıqlarda bu məsələ daha ətraflı nəzərdən keçirilir.</p>
    <h4 class="sub-title">Boğmaya başlamazdan əvvəl aşağıdakılar yerinə yetirilməlidir:</h4>
    <ol class="step-list">
      <li>Baltanı quyunun dibindən qaldıraraq birləşməni (muftanı) preventorların bağlanması üçün uyğun vəziyyətə gətirmək</li>
      <li>Rotoru / Top drayvı saxlamaq.</li>
      <li>Qazma nasoslarını saxlamaq.</li>
      <li>Quyuyu bağlamaq.</li>
      <li>Quyudakı lay fluidinin həcmini müəyyən etmək.</li>
      <li>Qazma borusundakı və ştuserdəki / həlqəvi fəzadakı (quyuağzı) stabilləşmiş təzyiqləri qeydə almaq.</li>
      <li>Boğma vərəqini doldurmaq.</li>
    </ol>
  </div>

  <div class="card info-card">
    <h3 class="sec-title">Qazmaçı metodu</h3>
    <p>Bu, minimum hesablama tələb edən boğma metodudur və iki dövrdən (sirkulyasiyadan) ibarətdir: birinci dövr zamanı lay fluidi işçi məhlulla quyudan yuyularaq çıxarılır. İkinci dövr zamanı ağır məhlul vurulur və quyu boğulur.</p>
    <p>Bu metod təfsilatı ilə aşağıdakı cədvəldə verilir:</p>
    <img class="q-img" src="images/merhele1.png" alt="Qazmaçı metodu — mərhələlər">
    <p>Birinci dövr gedən zaman ağır məhlul hazırlanır. İkinci dövrün sonunda quyu artıq boğulmuş olmalıdır.</p>
  </div>

  <div class="card info-card">
    <h3 class="sec-title">Gözləmə və ağırlaşdırma metodu</h3>
    <p>Bu metod bir dövrdən ibarətdir: əvvəlcə gözləyərək ağır məhlulu hazırlayır, sonra isə onun quyuya vurulması ilə eyni zamanda lay fluidi oradan çıxarılır. Metodun təfsilatı aşağıdakı cədvəldə verilir:</p>
    <img class="q-img" src="images/merhele2.png" alt="Gözləmə və ağırlaşdırma metodu — mərhələlər">
  </div>`;
}

/* ================= DÜSTURLAR ================= */
const FORMULAS = [
  {
    t: "HİDROSTATİK TƏZYİQ (PPG)",
    b: `Məhlulun sıxlığı (ppg) × 0.052 × Hşaq (ft)`,
  },
  { t: "TƏZYİQİN QRADİYENTİ (PSİ/FUT)", b: `Məhlulun sıxlığı (ppg) × 0.052` },
  {
    t: "QAZMA MƏHLULUNUN SIXLIĞI (PPG)",
    b: frac("Hidrostatik təzyiq (psi)", "Hşaq (ft) × 0.052"),
  },
  {
    t: "LAY TƏZYİQİ (PSİ)",
    b: `Alətin içərisindəki hidrostatika (psi) + QBİT (psi)`,
  },
  {
    t: "NASOSUN VURDUĞU HƏCM (BBLS/DƏQ)",
    b: `Nasosun məhsuldarlığı (bbl/gediş) × Nasosun sürəti (gediş/dəq)`,
  },
  {
    t: "HƏLQƏVİ FƏZADA AXININ SÜRƏTİ (FUT/DƏQ)",
    b: frac(
      "Nasosun vurduğu həcm (bbl/dəq)",
      "Həlqəvi fəzanın tutumu (bbl/ft)",
    ),
  },
  {
    t: "DÖVRANIN EKVİVALENT SIXLIĞI (PPG)",
    b:
      frac(
        "Həlqəvi fəzada təzyiq itkisi (psi)",
        "Şaquli dərinlik (ft) × 0.052",
      ) + ` + Məhlulun sıxlığı (ppg)`,
  },
  {
    t: "QALDIRMA/ENDİRMƏ ZAMANI MƏHLULUN SIXLIĞININ ARTIRILMASI (TƏHLÜKƏSİZLİK FAKTORU) (PPG)",
    b:
      frac("Saxlanılacaq müsbət balans (psi)", "Hşaq (ft) × 0.052") +
      ` + Məhlulun sıxlığı (ppg)`,
  },
  {
    t: "YENİ SÜRƏTLƏ NASOSUN TƏZYİQİ (PSİ)",
    b:
      `Əvvəlki təzyiq (psi) × ( ` +
      frac(
        "Nasosun yeni sürəti (ged/dəq)",
        "Nasosun əvvəlki sürəti (ged/dəq)",
      ) +
      ` )²`,
  },
  {
    t: "YENİ MƏHLULLA NASOSUN TƏZYİQİ (PSİ)",
    b:
      `Əvvəlki təzyiq (psi) × ` +
      frac("Məhlulun yeni sıxlığı (ppg)", "Məhlulun əvvəlki sıxlığı (ppg)"),
  },
  {
    t: "MƏHLULUN MAKSİMAL SIXLIĞI (PPG)",
    b:
      frac("Yarılma təzyiqi (psi)", "Hşaq başmaq (ft) × 0.052") +
      ` + Test məhlulunun sıxlığı (ppg)`,
  },
  {
    t: "MQİT (PSİ)",
    b: `[Məhlulun maksimal sıxlığı (ppg) − İşçi məhlulun sıxlığı (ppg)] × 0.052 × Hşaq başmaq (ft)`,
  },
  {
    t: "AĞIR MƏHLULUN SIXLIĞI (PPG)",
    b:
      frac("QBİT (psi)", "Hşaq (ft) × 0.052") +
      ` + İşçi məhlulun sıxlığı (ppg)`,
  },
  { t: "YİT (PSİ)", b: `YYT (psi) + QBİT (psi)` },
  {
    t: "YST (PSİ)",
    b:
      `YYT (psi) × ` +
      frac("Ağır məhlulun sıxlığı (ppg)", "İşçi məhlulun sıxlığı (ppg)"),
  },
  {
    t: "MƏHLULUN SIXLIĞINI ARTIRMAQ ÜÇÜN TƏLƏB OLUNAN BARİT (LB/BBLS)",
    b: frac(
      "[Ağır məhlulun sıxlığı (ppg) − İşçi məhlulun sıxlığı (ppg)] × 1500",
      "35.8 − Ağır məhlulun sıxlığı (ppg)",
    ),
  },
  {
    t: "MİQRASİYANIN SÜRƏTİ (FT/SAAT)",
    b: frac(
      "Səthdə təzyiq artımı (psi/saat)",
      "İşçi məhlulun sıxlığı (ppg) × 0.052",
    ),
  },
  {
    t: "QAZ QANUNU (BOYL QANUNU)",
    b:
      `P₁ × V₁ = P₂ × V₂<br>P₂ = ` +
      frac("P₁ × V₁", "V₂") +
      `&nbsp;&nbsp;&nbsp;V₂ = ` +
      frac("P₁ × V₁", "P₂"),
  },
  {
    t: "SİFONSUZ QALDIRILAN QB-NUN HƏR FUTUNA TƏZYİQİN AZALMASI (PSI/FT)",
    b: frac(
      "İşçi məhlulun sıxlığı (ppg) × 0.052 × Metalın xüsusi həcmi (bbl/ft)",
      "Rayzer və ya MB-nin xüsusi tutumu (bbl/ft) − Metalın xüsusi həcmi (bbl/ft)",
    ),
  },
  {
    t: "SİFONLA QALDIRILAN QB-NUN HƏR FUTUNA TƏZYİQİN AZALMASI (PSI/FT)",
    b: frac(
      "İşçi məhlulun sıxlığı (ppg) × 0.052 × Borunun bir futunun tam həcmi (bbl/ft)",
      "Rayzer və ya MB-nin xüsusi tutumu (bbl/ft) − Borunun bir futunun tam həcmi (bbl/ft)",
    ),
  },
  {
    t: "AşQB SİFONSUZ QALDIRILARKƏN SƏVİYYƏNİN DÜŞMƏSİ (FT)",
    b:
      `<div class="variant"><b>IWCF:</b><br>` +
      frac(
        "AşQB-nin uzunluğu (ft) × Metalın xüsusi həcmi (bbl/ft)",
        "Rayzer və ya MB-nin xüsusi tutumu (bbl/ft)",
      ) +
      `</div><div class="variant"><b>WellCAP / IADC:</b><br>` +
      frac(
        "AşQB-nin uzunluğu (ft) × Metalın xüsusi həcmi (bbl/ft)",
        "Rayzer və ya MB-nin xüsusi tutumu (bbl/ft) − Metalın xüsusi həcmi (bbl/ft)",
      ) +
      `</div>`,
  },
  {
    t: "AşQB SİFONLA QALDIRILARKƏN SƏVİYYƏNİN DÜŞMƏSİ (FT)",
    b:
      `<div class="variant"><b>IWCF:</b><br>` +
      frac(
        "AşQB-nin uzunluğu (ft) × AşQB-nin bir futunun tam həcmi (bbl/ft)",
        "Rayzer və ya MB-nin xüsusi tutumu (bbl/ft)",
      ) +
      `</div><div class="variant"><b>WellCAP / IADC:</b><br>` +
      frac(
        "AşQB-nin uzunluğu (ft) × AşQB-nin bir futunun tam həcmi (bbl/ft)",
        "Rayzer və ya MB-nin xüsusi tutumu (bbl/ft) − AşQB-nin bir futunun tam həcmi (bbl/ft)",
      ) +
      `</div>`,
  },
  {
    t: "MÜSBƏT BALANS İTİRİLƏNƏ QƏDƏR SİFONSUZ QALDIRILA BİLƏN BORUNUN UZUNLUĞU (FT)",
    b: frac(
      "Müsbət balans (psi) × [Rayzer və ya MB-nin xüsusi tutumu (bbl/ft) − Metalın xüsusi həcmi (bbl/ft)]",
      "Məhlulun qradienti × Metalın xüsusi həcmi (bbl/ft)",
    ),
  },
  {
    t: "MÜSBƏT BALANS İTİRİLƏNƏ QƏDƏR SİFONLA QALDIRILA BİLƏN BORUNUN UZUNLUĞU (FT)",
    b: frac(
      "Müsbət balans (psi) × [Rayzer və ya MB-nin xüsusi tutumu (bbl/ft) − AşQB-nin bir futunun tam həcmi (bbl/ft)]",
      "Məhlulun qradienti × AşQB-nin bir futunun tam həcmi (bbl/ft)",
    ),
  },
  {
    t: "QUYUDİBİ TƏZYİQİ LAY TƏZYİQİNƏ BƏRABƏRLƏŞDİRMƏK ÜÇÜN BURAXILA BİLƏCƏK MƏHLULUN HƏCMİ (BBLS)",
    b: frac(
      "Səthdə təzyiq artımı (psi) × Quyuya düşən fluidin həcmi (bbl)",
      "Lay təzyiqi (psi) − Səthdə təzyiq artımı (psi)",
    ),
  },
  {
    t: "AĞIR PAÇKANIN BOŞ BORUNUN VERİLMİŞ UZUNLUĞUNA UYĞUN OLAN HƏCMİ (BBLS)",
    b: frac(
      "Boş borunun uzunluğu (ft) × Borunun xüsusi tutumu (bbl/ft) × Qazma məhlulunun sıxlığı (ppg)",
      "Ağır paçkanın sıxlığı (ppg) − Qazma məhlulunun sıxlığı (ppg)",
    ),
  },
  {
    t: "AĞIR PAÇKA VURULARKƏN ÇƏNDƏKİ ARTIM (BBLS)",
    b:
      `Ağır paçkanın həcmi (bbls) × ` +
      frac("Ağır paçkanın sıxlığı (ppg)", "İşçi məhlulun sıxlığı (ppg)"),
  },
  {
    t: "RAYZERİN İTİRİLMƏSİ HALI ÜÇÜN MƏHLULUN SIXLIĞINA OLUNAN ƏLAVƏ (PPG)",
    b: frac(
      "Rayzerin uzunluğu (ft) × Məhlulun sıxlığı (ppg) − Suyun dərinliyi (ft) × Suyun sıxlığı (ppg)",
      "Quyunun şaquli dərinliyi (ft) − Rayzerin uzunluğu (ft)",
    ),
  },
  {
    t: "MB-NUN BİRTƏRƏFLİ KLAPANI BURAXDIĞI HALDA HİDROSTATİK TƏZYİQİN DÜŞMƏSİ (PSİ)",
    b: frac(
      "Məhlulun sıxlığı (ppg) × 0.052 × MB-nin xüsusi tutumu (bbl/ft) × MB-nin boş hissəsinin uzunluğu (ft)",
      "MB-nin xüsusi tutumu (bbl/ft) + Həlqəvi fəzanın xüsusi tutumu (bbl/ft)",
    ),
  },
  {
    t: "LAY FLUİDİNİN QRADİENTİ (PSİ/FUT)",
    b:
      `İşçi məhlulun qradienti (psi/ft) − ` +
      frac("HFİT (psi) − QBİT (psi)", "Fluidin hündürlüyü (ft)"),
  },
  {
    t: "HFİT (PSİ)",
    b: `QBİT (psi) + (İşçi məhlulun qradienti (psi/ft) − Lay fluidinin qradienti (psi/ft)) × Fluidin hündürlüyü (ft)`,
  },
];

function renderFormulas() {
  $("#pageTitle").textContent = "Düsturlar";
  $("#content").innerHTML =
    `<div class="formula-grid">` +
    FORMULAS.map(
      (f, i) => `
    <div class="card formula-card">
      <div class="f-head"><span class="f-num">${i + 1}</span><h4>${f.t}</h4></div>
      <div class="f-body">${f.b}</div>
    </div>`,
    ).join("") +
    `</div>`;
}

/* ================= QUIZ ================= */
function quizIdxs() {
  const all = questions.map((_, i) => i);
  if (view.name === "all") return all;
  if (view.name === "group")
    return all.filter((i) => groupOf(catOf(questions[i])) === view.group);
  return all.filter((i) => catOf(questions[i]) === view.cat);
}

function renderOptions(q, st, multi) {
  let html = multi
    ? `<p class="hint">Bu sualda ${q.correctIndex.length} düzgün cavab var — seçim sayı tamamlanan kimi avtomatik yoxlanılır.</p>`
    : "";
  q.options.forEach((opt, i) => {
    let cls = "option";
    if (st) {
      const isCorrect = multi
        ? q.correctIndex.includes(i)
        : q.correctIndex === i;
      const isSel = (st.sel || []).includes(i);
      if (isCorrect) cls += " correct";
      else if (isSel) cls += " wrong";
    }
    html += `<div><button class="${cls}" data-i="${i}" ${st ? "disabled" : ""}>
      <span class="letter">${String.fromCharCode(97 + i)}</span><span>${rich(opt)}</span></button>`;
    if (st && q.optionExplanations && q.optionExplanations[i])
      html += `<div class="expl">${rich(q.optionExplanations[i])}</div>`;
    html += `</div>`;
  });
  if (st)
    html += `<div class="result ${st.ok ? "ok" : "bad"}">${st.ok ? "✔ Düzgün cavab!" : "✘ Səhv cavab"}</div>`;
  return html;
}

function renderDiagram(q, st) {
  let html = `<p class="hint">Hər avadanlığın sxemdəki nömrəsini yazın. Yaxud suallara 'b' (Bəli) və ya 'x' (Xeyr) ilə cavab verin.</p><div class="diag">`;
  q.items.forEach((it, idx) => {
    const val = st ? (st.vals[idx] ?? "") : (diagramVals[it.id] ?? "");
    const perOk = st ? clean(val) === clean(it.correctAnswer) : null;
    html += `<div class="diag-row ${st ? (perOk ? "d-ok" : "d-bad") : ""}">
      <span class="diag-label">${esc(it.label)}</span>
      <input class="diag-input" data-id="${it.id}" value="${esc(val)}" ${st ? "disabled" : ""} placeholder="№">
      ${st ? `<span class="diag-ans">${perOk ? "✔" : "✘ düzgün: " + esc(it.correctAnswer)}</span>` : ""}
    </div>`;
    // İzahat göstər (əgər varsa)
    if (st && it.explanation) {
      html += `<div class="expl" style="margin-top:4px;margin-bottom:8px;padding:8px 12px;background:#f8f9fa;border-radius:6px;font-size:0.9rem;color:#475467;">${esc(it.explanation)}</div>`;
    }
  });
  html += `</div>`;
  if (!st)
    html += `<button class="btn primary" id="checkBtn" style="margin-top:12px">Yoxla</button>`;
  else
    html += `<div class="result ${st.ok ? "ok" : "bad"}">${st.ok ? "✔ Hamısı düzgün!" : "✘ Bəzi cavablar səhvdir"}</div>`;
  return html;
}

function renderQuiz() {
  const idxs = quizIdxs();
  const n = idxs.length;
  view.pos = Math.max(0, Math.min(Number(view.pos) || 0, n - 1));
  const qi = idxs[view.pos],
    q = questions[qi],
    st = state[qi];
  const isMulti = Array.isArray(q.correctIndex);
  const isDiagram = clean(q.questionType) === "diagram-labeling";

  imgQueue = q.images ? [...q.images] : q.image ? [q.image] : [];

  $("#pageTitle").textContent =
    view.name === "all"
      ? "Bütün suallar"
      : view.name === "group"
        ? view.group
        : shortCat(view.cat);

  let html =
    `<div class="card">
    <div class="q-top"><span class="chip">${esc(catOf(q))}</span>
    <span class="q-count">Sual ${view.pos + 1} / ${n}</span></div>
    <div class="nums">` +
    idxs
      .map((id, p) => {
        const s = state[id];
        return `<button class="num ${p === view.pos ? "cur" : s ? (s.ok ? "ok" : "bad") : ""}" data-pos="${p}">${p + 1}</button>`;
      })
      .join("") +
    `</div>
    <h2 class="q-text">${rich(q.question)}</h2>`;

  const bodyHtml = isDiagram
    ? renderDiagram(q, st)
    : renderOptions(q, st, isMulti);
  const tailHtml =
    q.extraNote && st
      ? `<div class="note"><b>Qeyd:</b> ${rich(q.extraNote)}</div>`
      : "";

  let midHtml = "",
    endHtml = "";
  if (imgQueue.length) {
    const imgsHtml = imgQueue
      .map(
        (src) =>
          `<img class="q-img" src="${clean(src)}" alt="şəkil" loading="lazy">`,
      )
      .join("");
    if (/şək|sxem/i.test(clean(q.question))) midHtml = imgsHtml;
    else if (st) endHtml = imgsHtml;
    else
      endHtml = `<p class="hint">📷 Şəkil cavab verdikdən sonra göstəriləcək.</p>`;
    imgQueue = [];
  }

  html +=
    midHtml +
    bodyHtml +
    endHtml +
    tailHtml +
    `</div>
    <div class="nav-row">
      <button class="btn ghost" id="prevBtn" ${view.pos === 0 ? "disabled" : ""}>← Əvvəlki</button>
      <button class="btn primary" id="nextBtn" ${view.pos === n - 1 ? "disabled" : ""}>Növbəti →</button>
    </div>`;

  $("#content").innerHTML = html;
  const go = (p) => {
    view.pos = p;
    multiSel = new Set();
    diagramVals = {};
    render();
  };
  $("#content")
    .querySelectorAll(".num")
    .forEach((b) => (b.onclick = () => go(+b.dataset.pos)));
  $("#prevBtn").onclick = () => go(view.pos - 1);
  $("#nextBtn").onclick = () => go(view.pos + 1);

  if (st) return;
  if (isDiagram) {
    $("#content")
      .querySelectorAll(".diag-input")
      .forEach(
        (inp) =>
          (inp.oninput = () => (diagramVals[inp.dataset.id] = inp.value)),
      );
    $("#checkBtn").onclick = () => {
      const vals = q.items.map((it) =>
        clean($("#content").querySelector(`input[data-id="${it.id}"]`).value),
      );
      state[qi] = {
        vals,
        ok: q.items.every((it, i) => vals[i] === clean(it.correctAnswer)),
      };
      save();
      render();
    };
  } else if (isMulti) {
    $("#content")
      .querySelectorAll(".option")
      .forEach(
        (b) =>
          (b.onclick = () => {
            const i = +b.dataset.i;
            multiSel.has(i) ? multiSel.delete(i) : multiSel.add(i);
            b.classList.toggle("selected");
            // seçim sayı düzgün cavab sayına çatanda AVTOMATİK yoxla
            if (multiSel.size === q.correctIndex.length) {
              state[qi] = {
                sel: [...multiSel],
                ok: setsEq(multiSel, new Set(q.correctIndex)),
              };
              save();
              render();
            }
          }),
      );
  } else {
    $("#content")
      .querySelectorAll(".option")
      .forEach(
        (b) =>
          (b.onclick = () => {
            const i = +b.dataset.i;
            state[qi] = { sel: [i], ok: i === q.correctIndex };
            save();
            render();
          }),
      );
  }
}

/* ================= RENDER ================= */
function render() {
  buildSidebar();
  updateBadge();
  switch (view.name) {
    case "dashboard":
      renderDashboard();
      break;
    case "notice":
      renderNotice();
      break;
    case "data":
      renderData();
      break;
    case "formulas":
      renderFormulas();
      break;
    default:
      renderQuiz();
  }
  window.scrollTo({ top: 0 });
}
render();
