const STORAGE_KEY = "minarah_city_v3";

// بدّل تاريخ رمضان كي تحب
const RAMADAN_TARGET = new Date("2026-02-18T00:00:00+01:00");
// ===== App Info =====
const APP_NAME = "منارة";
const APP_VERSION = "v1.0.0";
const LAST_UPDATE = "فيفري2 2026";
const DEVELOPER_NAME = "FaresDev";
// مدن/ولايات جاهزين (تقدر تزيد كامل الولايات هنا)
const DZ_CITIES = [
  { ar:"أدرار", api:"Adrar" },
  { ar:"الشلف", api:"Chlef" },
  { ar:"الأغواط", api:"Laghouat" },
  { ar:"أم البواقي", api:"Oum El Bouaghi" },
  { ar:"باتنة", api:"Batna" },
  { ar:"بجاية", api:"Bejaia" },
  { ar:"بسكرة", api:"Biskra" },
  { ar:"بشار", api:"Bechar" },
  { ar:"البليدة", api:"Blida" },
  { ar:"البويرة", api:"Bouira" },
  { ar:"تمنراست", api:"Tamanrasset" },
  { ar:"تبسة", api:"Tebessa" },
  { ar:"تلمسان", api:"Tlemcen" },
  { ar:"تيارت", api:"Tiaret" },
  { ar:"تيزي وزو", api:"Tizi Ouzou" },
  { ar:"الجزائر العاصمة", api:"Algiers" },
  { ar:"الجلفة", api:"Djelfa" },
  { ar:"جيجل", api:"Jijel" },
  { ar:"سطيف", api:"Setif" },
  { ar:"سعيدة", api:"Saida" },
  { ar:"سكيكدة", api:"Skikda" },
  { ar:"سيدي بلعباس", api:"Sidi Bel Abbes" },
  { ar:"عنابة", api:"Annaba" },
  { ar:"قالمة", api:"Guelma" },
  { ar:"قسنطينة", api:"Constantine" },
  { ar:"المدية", api:"Medea" },
  { ar:"مستغانم", api:"Mostaganem" },
  { ar:"المسيلة", api:"M'Sila" },
  { ar:"معسكر", api:"Mascara" },
  { ar:"ورقلة", api:"Ouargla" },
  { ar:"وهران", api:"Oran" },
  { ar:"البيض", api:"El Bayadh" },
  { ar:"إليزي", api:"Illizi" },
  { ar:"برج بوعريريج", api:"Bordj Bou Arreridj" },
  { ar:"بومرداس", api:"Boumerdes" },
  { ar:"الطارف", api:"El Tarf" },
  { ar:"تندوف", api:"Tindouf" },
  { ar:"تيسمسيلت", api:"Tissemsilt" },
  { ar:"الوادي", api:"El Oued" },
  { ar:"خنشلة", api:"Khenchela" },
  { ar:"سوق أهراس", api:"Souk Ahras" },
  { ar:"تيبازة", api:"Tipaza" },
  { ar:"ميلة", api:"Mila" },
  { ar:"عين الدفلى", api:"Ain Defla" },
  { ar:"النعامة", api:"Naama" },
  { ar:"عين تموشنت", api:"Ain Temouchent" },
  { ar:"غرداية", api:"Ghardaia" },
  { ar:"غليزان", api:"Relizane" },

  // ولايات جديدة (58)
  { ar:"تيميمون", api:"Timimoun" },
  { ar:"برج باجي مختار", api:"Bordj Badji Mokhtar" },
  { ar:"أولاد جلال", api:"Ouled Djellal" },
  { ar:"بني عباس", api:"Beni Abbes" },
  { ar:"إن صالح", api:"In Salah" },
  { ar:"إن قزام", api:"In Guezzam" },
  { ar:"تقرت", api:"Touggourt" },
  { ar:"جانت", api:"Djanet" },
  { ar:"المغير", api:"El Meghaier" },
  { ar:"المنيعة", api:"El Meniaa" },
];
const HADITHS = [
  { text:"إنما الأعمال بالنيات وإنما لكل امرئ ما نوى.", ref:"متفق عليه" },
  { text:"من كان يؤمن بالله واليوم الآخر فليقل خيرًا أو ليصمت.", ref:"متفق عليه" },
  { text:"الدال على الخير كفاعله.", ref:"رواه الترمذي" },
  { text:"أحب الأعمال إلى الله أدومها وإن قل.", ref:"متفق عليه" },
  { text:"اتق الله حيثما كنت وأتبع السيئة الحسنة تمحها وخالق الناس بخلق حسن.", ref:"رواه الترمذي" },
];

function renderHadith(wrap){
  const random = HADITHS[Math.floor(Math.random()*HADITHS.length)];
  wrap.innerHTML = `
    <div class="card classicCard center">
      <div class="hTitle">أحاديث نبوية ﷺ</div>
      <div class="muted2">اضغط لتبديل الحديث</div>
    </div>

    <div class="dhikrCard">
      <div class="dhikrText">${random.text}</div>
      <div class="dhikrRef">${random.ref}</div>
      <div class="center" style="margin-top:12px">
        <button class="miniBtn" id="newHadith">حديث آخر</button>
      </div>
    </div>

    <div class="card classicCard">
      <div class="hTitle">كل الأحاديث</div>
      <div class="muted2">هنا تقدر تزيد بزاف بنفس الشكل</div>
    </div>

    ${HADITHS.map(h=>`
      <div class="dhikrCard">
        <div class="dhikrText">${h.text}</div>
        <div class="dhikrRef">${h.ref}</div>
      </div>
    `).join("")}
  `;

  document.getElementById("newHadith").onclick = ()=> renderHadith(wrap);
}
// ===== وصفات رمضانية دزيرية (زيد/بدّل الصور كي تحب) =====
const RECIPES = [
  { title:"شوربة فريك",        img:"assets/recipes/chorba-frik.jpg",     url:"https://www.google.com/search?q=شوربة+فريك+وصفة" },
  { title:"شوربة بيضاء",       img:"assets/recipes/chorba-bayda.jpg",    url:"https://www.google.com/search?q=شوربة+بيضاء+وصفة+جزائرية" },
  { title:"بوراك (جاج/لحم)",   img:"assets/recipes/bourek.jpg",          url:"https://www.google.com/search?q=بوراك+رمضان+وصفة" },
  { title:"طاجين زيتون",       img:"assets/recipes/tajine-zitoun.jpg",   url:"https://www.google.com/search?q=طاجين+زيتون+وصفة+جزائرية" },
  { title:"رشتة",              img:"assets/recipes/rechta.jpg",          url:"https://www.google.com/search?q=رشتة+وصفة+جزائرية" },
  { title:"كسكس بالخضر",       img:"assets/recipes/couscous.jpg",        url:"https://www.google.com/search?q=كسكس+جزائري+بالخضر+وصفة" },
  { title:"شخشوخة",            img:"assets/recipes/chakhchoukha.jpg",    url:"https://www.google.com/search?q=شخشوخة+وصفة+جزائرية" },
  { title:"طعام لحم حلو",      img:"assets/recipes/lham-hlou.jpg",       url:"https://www.google.com/search?q=لحم+حلو+جزائري+وصفة" },
  { title:"دولمة",             img:"assets/recipes/dolma.jpg",           url:"https://www.google.com/search?q=دولمة+جزائرية+وصفة" },
  { title:"كفتة/كباب",         img:"assets/recipes/kofta.jpg",           url:"https://www.google.com/search?q=كفتة+جزائرية+وصفة" },
  { title:"محاجب",             img:"assets/recipes/mhadjeb.jpg",         url:"https://www.google.com/search?q=محاجب+وصفة+جزائرية" },
  { title:"كسرة (خبز الدار)",  img:"assets/recipes/kesra.jpg",           url:"https://www.google.com/search?q=كسرة+وصفة+جزائرية" },
  { title:"بغرير",             img:"assets/recipes/baghrir.jpg",         url:"https://www.google.com/search?q=بغرير+وصفة" },
  { title:"قلب اللوز",         img:"assets/recipes/kalb-el-louz.jpg",    url:"https://www.google.com/search?q=قلب+اللوز+وصفة+جزائرية" },
  { title:"زلابية",            img:"assets/recipes/zlabia.jpg",          url:"https://www.google.com/search?q=زلابية+وصفة+جزائرية" },
  { title:"مقروط",             img:"assets/recipes/makroud.jpg",         url:"https://www.google.com/search?q=مقروط+وصفة+جزائرية" },
  { title:"غريبية",            img:"assets/recipes/ghribia.jpg",         url:"https://www.google.com/search?q=غريبية+وصفة+جزائرية" },
  { title:"بصارة/تطبوخة لوبيا",img:"assets/recipes/loubia.jpg",          url:"https://www.google.com/search?q=لوبيا+وصفة+جزائرية" },
  { title:"شطيطحة",            img:"assets/recipes/chekhchouka.jpg",     url:"https://www.google.com/search?q=شطيطحة+وصفة+جزائرية" },
  { title:"سفنج",              img:"assets/recipes/sfenj.jpg",           url:"https://www.google.com/search?q=سفنج+وصفة" },
  { title:"رڨاڨ/مسمن",         img:"assets/recipes/msemen.jpg",          url:"https://www.google.com/search?q=مسمن+وصفة" },
  { title:"حريرة (اختياري)",   img:"assets/recipes/harira.jpg",          url:"https://www.google.com/search?q=حريرة+وصفة" },
];

// أذكار بزاف (زيد عليهم كيف تحب)
const ADHKAR = {
  morning: [
    {id:"m1", text:"أصبحنا وأصبح الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.", ref:"رواه مسلم", target:1},
    {id:"m2", text:"اللهم بك أصبحنا وبك أمسينا وبك نحيا وبك نموت وإليك النشور.", ref:"رواه الترمذي", target:1},
    {id:"m3", text:"سبحان الله وبحمده (100 مرة).", ref:"—", target:100},
    {id:"m4", text:"أستغفر الله وأتوب إليه (100 مرة).", ref:"—", target:100},
    {id:"m5", text:"لا إله إلا الله وحده لا شريك له له الملك وله الحمد وهو على كل شيء قدير (100 مرة).", ref:"—", target:100},
    {id:"m6", text:"حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم (7 مرات).", ref:"—", target:7},
    {id:"m7", text:"اللهم إني أسألك العفو والعافية في الدنيا والآخرة.", ref:"—", target:1},
    {id:"m8", text:"اللهم إني أسألك علماً نافعاً ورزقاً طيباً وعملاً متقبلاً.", ref:"—", target:1},
  ],
  evening: [
    {id:"e1", text:"أمسينا وأمسى الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له...", ref:"—", target:1},
    {id:"e2", text:"اللهم بك أمسينا وبك أصبحنا وبك نحيا وبك نموت وإليك المصير.", ref:"—", target:1},
    {id:"e3", text:"أعوذ بكلمات الله التامات من شر ما خلق (3 مرات).", ref:"—", target:3},
    {id:"e4", text:"سبحان الله وبحمده (100 مرة).", ref:"—", target:100},
    {id:"e5", text:"اللهم إني أعوذ بك من الهم والحزن...", ref:"—", target:1},
    {id:"e6", text:"اللهم صل وسلم على نبينا محمد (10 مرات).", ref:"—", target:10},
  ],
  after: [
    {id:"a1", text:"أستغفر الله (3 مرات) بعد الصلاة.", ref:"—", target:3},
    {id:"a2", text:"اللهم أنت السلام ومنك السلام تباركت يا ذا الجلال والإكرام.", ref:"—", target:1},
    {id:"a3", text:"سبحان الله 33 • الحمد لله 33 • الله أكبر 34.", ref:"—", target:100},
    {id:"a4", text:"لا إله إلا الله وحده لا شريك له له الملك وله الحمد وهو على كل شيء قدير.", ref:"—", target:1},
  ],
};

const $ = (id) => document.getElementById(id);

const state = {
  country: "Algeria",
  cityAr: "الجزائر العاصمة",
  cityApi: "Algiers",
  themeMode: "classic", // classic | dark
  bg: "nature",        // nature | islamic
  activeDhikrTab: "morning",
  adhkarCounters: {},
  tasbih: { count:0, target:33 },
};
async function renderQuranHome(wrap){
  const currentEd = getReciterEdition();

  wrap.innerHTML = `
    <div class="card classicCard">
      <div class="hTitle center">القرآن الكريم 📖</div>
      <div class="muted2 center" style="margin-top:6px">اختار سورة وتقدر تسمعها بصوت القارئ اللي تختارو</div>

      <div style="height:12px"></div>

      <div class="field">
        <label style="color:var(--txt);font-weight:900">🎙️ اختيار القارئ</label>
        <select id="reciterSelect" class="inputClassic"></select>
        <div class="muted2 small" style="margin-top:6px">
          إذا حبيت قارئ آخر: تقدر تبدّل edition id في الكود بسهولة.
        </div>
      </div>
    </div>

    <div id="surahList" class="stack"></div>
  `;

  const sel = document.getElementById("reciterSelect");
  sel.innerHTML = RECITERS.map(r => `
    <option value="${r.edition}" ${r.edition===currentEd ? "selected":""}>${r.name}</option>
  `).join("");

  sel.addEventListener("change", ()=>{
    setReciterEdition(sel.value);
  });

  const listEl = document.getElementById("surahList");
  listEl.innerHTML = `<div class="card classicCard"><div class="muted2">جاري تحميل السور...</div></div>`;

  try{
    const res = await fetch("https://api.alquran.cloud/v1/surah");
    const json = await res.json();
    const surahs = json?.data;
    if(!surahs) throw new Error("no surahs");

    listEl.innerHTML = surahs.map(s => `
      <button class="listItem" data-surah="${s.number}">
        <div class="liText">
          <div class="liTitle">${s.number}. ${s.name}</div>
          <div class="liSub">${s.englishName} • آيات: ${s.numberOfAyahs}</div>
        </div>
        <div class="liIcon">${s.number}</div><div class="liChev">‹</div>
      </button>
    `).join("");

    listEl.querySelectorAll("[data-surah]").forEach(btn=>{
      btn.addEventListener("click", async ()=>{
        const n = btn.getAttribute("data-surah");
        await renderSurahAyahs(wrap, n);
      });
    });

  }catch(e){
    listEl.innerHTML = `<div class="card classicCard"><div class="muted2">فشل تحميل السور. تأكد من الانترنت.</div></div>`;
  }
}
async function renderSurahAyahs(wrap, surahNumber){
  const edition = getReciterEdition();

  wrap.innerHTML = `
    <button class="miniBtn" id="backToSurahs" style="width:100%;margin-bottom:12px">⬅ رجوع لقائمة السور</button>

    <div class="card classicCard">
      <div class="muted2 center">جاري تحميل السورة بالصوت (${edition})...</div>
    </div>
  `;

  document.getElementById("backToSurahs").onclick = ()=> renderQuranHome(wrap);

  try{
    // ✅ هذا endpoint يعطيك النص + audio لكل آية حسب القارئ
    const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/${edition}`);
    const json = await res.json();
    const s = json?.data;
    if(!s?.ayahs) throw new Error("no ayahs");

    // audio player واحد
    const header = `
      <div class="card classicCard center">
        <div class="hTitle">${s.name}</div>
        <div class="muted2">عدد الآيات: ${s.numberOfAyahs}</div>
        <div class="muted2 small" style="margin-top:6px">القارئ: ${RECITERS.find(x=>x.edition===edition)?.name || edition}</div>

        <div style="height:12px"></div>

        <audio id="surahPlayer" controls style="width:100%"></audio>

        <div class="audioBar">
          <button class="audioBtn" id="playAll">▶️ تشغيل السورة</button>
          <button class="audioBtn" id="stopAll">⏹️ إيقاف</button>
          <button class="audioBtn" id="resume">⏯️ متابعة</button>
        </div>

        <div class="muted2 small" id="playStatus" style="margin-top:10px">تقدر تكليكي على أي آية باش تسمعها وحدها</div>
      </div>
    `;

    const body = s.ayahs.map(a => `
      <div class="dhikrCard ayahPlay" data-audio="${a.audio}" data-ayah="${a.numberInSurah}">
        <div class="dhikrText">${a.text}</div>
        <div class="dhikrRef">﴿ ${a.numberInSurah} ﴾ — اضغط للتلاوة</div>
      </div>
    `).join("");

    wrap.innerHTML = `
      <button class="miniBtn" id="backToSurahs2" style="width:100%;margin-bottom:12px">⬅ رجوع لقائمة السور</button>
      ${header}
      ${body}
    `;

    document.getElementById("backToSurahs2").onclick = ()=> renderQuranHome(wrap);

    const player = document.getElementById("surahPlayer");
    const status = document.getElementById("playStatus");

    let playingAll = false;
    let idx = 0;

    const playAyahIndex = (i)=>{
      idx = i;
      const a = s.ayahs[idx];
      if(!a?.audio){
        status.textContent = "الصوت غير متاح لهادي الآية.";
        return;
      }
      player.src = a.audio;
      player.play().catch(()=>{});
      status.textContent = `🔊 تلاوة الآية: ${a.numberInSurah}`;
    };

    // تشغيل السورة (آية بآية)
    const playAll = ()=>{
      playingAll = true;
      playAyahIndex(0);
    };

    const stopAll = ()=>{
      playingAll = false;
      player.pause();
      player.src = "";
      status.textContent = "⏹️ تم الإيقاف.";
    };

    document.getElementById("playAll").onclick = playAll;
    document.getElementById("stopAll").onclick = stopAll;
    document.getElementById("resume").onclick = ()=>{
      if(player.src){
        player.play().catch(()=>{});
      }else{
        playAll();
      }
    };

    // كي تكمّل آية: روح للي بعدها إذا playingAll
    player.addEventListener("ended", ()=>{
      if(!playingAll) return;
      idx += 1;
      if(idx >= s.ayahs.length){
        playingAll = false;
        status.textContent = "✅ كملت السورة.";
        return;
      }
      playAyahIndex(idx);
    });

    // تشغيل آية وحدها بالضغط عليها
    wrap.querySelectorAll(".ayahPlay").forEach(card=>{
      card.addEventListener("click", ()=>{
        const audio = card.getAttribute("data-audio");
        const ayahNo = card.getAttribute("data-ayah");
        playingAll = false; // نحطها “آية وحدها”
        player.src = audio;
        player.play().catch(()=>{});
        status.textContent = `🔊 تلاوة الآية: ${ayahNo}`;
      });
    });

  }catch(e){
    wrap.innerHTML = `<div class="card classicCard"><div class="muted2">ماقدرناش نحمّلو السورة بالصوت. جرّب تبدّل القارئ أو تأكد من الانترنت.</div></div>`;
  }
}
// ===== Ramadan Daily Plan =====
function getTodayKey(){
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth()+1).padStart(2,"0");
  const day = String(d.getDate()).padStart(2,"0");
  return `${y}-${m}-${day}`;
}

function planStoreKey(){
  return `ramadan_plan_${getTodayKey()}`;
}

function defaultPlan(){
  return [
    { id:"wird",   title:"📖 ورد قرآن",     sub:"اقرأ جزء/حزب حسب ختمتك", done:false },
    { id:"tara",   title:"🕌 التراويح",      sub:"صلاة التراويح اليوم", done:false },
    { id:"sadaqa", title:"💛 صدقة",         sub:"ولو بالقليل", done:false },
    { id:"adhkar", title:"🤲 أذكار",        sub:"صباح + مساء", done:false },
    { id:"dua",    title:"🌙 دعاء الإفطار", sub:"قبل المغرب", done:false },
    { id:"qiyam",  title:"✨ قيام الليل",    sub:"حتى ركعتين", done:false },
  ];
}

function loadTodayPlan(){
  try{
    const raw = localStorage.getItem(planStoreKey());
    if(!raw) return defaultPlan();
    const parsed = JSON.parse(raw);
    if(!Array.isArray(parsed)) return defaultPlan();
    return parsed;
  }catch(e){
    return defaultPlan();
  }
}

function saveTodayPlan(plan){
  localStorage.setItem(planStoreKey(), JSON.stringify(plan));
}

function renderRamadanPlan(wrap){
  const plan = loadTodayPlan();

  // أدعية رمضانية بسيطة (تقدر نزيدلك بزاف في خطوة منفصلة)
  const duaIftar = "اللهم لك صمتُ وعلى رزقك أفطرتُ";
  const duaLaylat = "اللهم إنك عفوٌ تحب العفو فاعفُ عني";

  const doneCount = plan.filter(x=>x.done).length;
  const total = plan.length;

  wrap.innerHTML = `
    <div class="card classicCard center">
      <div class="hTitle">✅ برنامج رمضان اليومي</div>
      <div class="muted2" style="margin-top:6px">التقدّم: ${doneCount}/${total}</div>
    </div>

    <div class="card classicCard">
      <div class="hTitle">📌 مهام اليوم</div>
      <div class="muted2">علّم كل مهمة كي تكملها</div>
      <div style="height:12px"></div>

      <div id="planList" class="stack"></div>

      <div style="height:12px"></div>
      <button class="miniBtn" id="resetPlan" style="width:100%">تصفير مهام اليوم</button>
    </div>

    <div class="dhikrCard">
      <div class="hTitle center">🌙 دعاء الإفطار</div>
      <div class="dhikrText" style="margin-top:10px">${duaIftar}</div>
      <div class="counterRow">
        <button class="miniBtn" id="copyIftar">نسخ</button>
        <button class="miniBtn" id="shareIftar">مشاركة</button>
      </div>
    </div>

    <div class="dhikrCard">
      <div class="hTitle center">✨ دعاء ليلة القدر</div>
      <div class="dhikrText" style="margin-top:10px">${duaLaylat}</div>
      <div class="counterRow">
        <button class="miniBtn" id="copyLayla">نسخ</button>
        <button class="miniBtn" id="shareLayla">مشاركة</button>
      </div>
    </div>
  `;

  // رسم اللائحة
  const list = document.getElementById("planList");
  list.innerHTML = plan.map(item => `
    <div class="checkRow">
      <div class="checkLeft">
        <div class="checkTitle">${item.title}</div>
        <div class="checkSub">${item.sub}</div>
      </div>
      <button class="checkBtn ${item.done ? "done":""}" data-id="${item.id}">
        ${item.done ? "✓" : "○"}
      </button>
    </div>
  `).join("");

  // تفعيل الكليك
  list.querySelectorAll("[data-id]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const id = btn.getAttribute("data-id");
      const newPlan = plan.map(p => p.id === id ? ({...p, done: !p.done}) : p);
      saveTodayPlan(newPlan);
      renderRamadanPlan(wrap); // rerender
    });
  });

  // reset
  document.getElementById("resetPlan").onclick = ()=>{
    saveTodayPlan(defaultPlan());
    renderRamadanPlan(wrap);
  };

  // نسخ/مشاركة
  const copyText = async (t)=> {
    try{ await navigator.clipboard.writeText(t); alert("تم النسخ ✅"); }
    catch(e){ alert("ماقدرش ينسخ (المتصفح منع)."); }
  };

  document.getElementById("copyIftar").onclick = ()=> copyText(duaIftar);
  document.getElementById("copyLayla").onclick = ()=> copyText(duaLaylat);

  document.getElementById("shareIftar").onclick = ()=> shareText("دعاء الإفطار", duaIftar);
  document.getElementById("shareLayla").onclick = ()=> shareText("دعاء ليلة القدر", duaLaylat);
}

async function shareText(title, text){
  try{
    if(navigator.share){
      await navigator.share({ title, text });
    }else{
      // fallback
      await navigator.clipboard.writeText(text);
      alert("المشاركة غير مدعومة، نسخت النص ✅");
    }
  }catch(e){}
}
// ===== Ramadan Khatma (Reading Plan) =====
const KHATMA_KEY = "ramadan_khatma_v1";

// مصحف المدينة 604 صفحة (تقريب شائع)
const TOTAL_PAGES = 604;

// تقسيمات بسيطة وفعّالة
function khatmaDefault(){
  return {
    modeDays: 30,     // 30 / 20 / 10
    startDate: null,  // ISO string
    dayIndex: 1,      // اليوم الحالي (1..modeDays)
    doneToday: false
  };
}

function loadKhatma(){
  try{
    const raw = localStorage.getItem(KHATMA_KEY);
    if(!raw) return khatmaDefault();
    const parsed = JSON.parse(raw);
    return { ...khatmaDefault(), ...parsed };
  }catch(e){
    return khatmaDefault();
  }
}

function saveKhatma(k){
  localStorage.setItem(KHATMA_KEY, JSON.stringify(k));
}

function startKhatma(modeDays){
  const k = khatmaDefault();
  k.modeDays = modeDays;
  k.startDate = new Date().toISOString();
  k.dayIndex = 1;
  k.doneToday = false;
  saveKhatma(k);
  return k;
}

// حساب ورد اليوم بالصفحات
function pagesPerDay(days){
  return Math.ceil(TOTAL_PAGES / days);
}

function todayPlanPages(k){
  const ppd = pagesPerDay(k.modeDays);
  const start = (k.dayIndex - 1) * ppd + 1;
  const end = Math.min(TOTAL_PAGES, k.dayIndex * ppd);
  return { start, end, ppd };
}

function renderKhatma(wrap){
  const k = loadKhatma();

  // إذا ما بداش
  const notStarted = !k.startDate;

  const now = new Date();
  const dateText = now.toLocaleDateString("ar-DZ",{weekday:"long", year:"numeric", month:"long", day:"numeric"});

  let planHtml = "";
  if(!notStarted){
    const { start, end } = todayPlanPages(k);
    const progress = Math.round(((k.dayIndex - 1) / k.modeDays) * 100);

    planHtml = `
      <div class="card classicCard center">
        <div class="hTitle">📖 ورد اليوم (${k.dayIndex}/${k.modeDays})</div>
        <div class="muted2" style="margin-top:6px">${dateText}</div>

        <div style="height:12px"></div>
        <div class="dhikrText" style="font-weight:900">
          اقرأ من الصفحة <b>${start}</b> إلى الصفحة <b>${end}</b>
        </div>

        <div style="height:14px"></div>
        <div class="progressBar"><div class="progressFill" style="width:${progress}%"></div></div>
        <div class="muted2" style="margin-top:8px">التقدم: ${progress}%</div>

        <div style="height:12px"></div>
        <button class="miniBtn" id="doneTodayBtn" style="width:100%">
          ${k.doneToday ? "✅ ورد اليوم مكمل" : "✅ علّم ورد اليوم كمكمل"}
        </button>

        <div style="height:10px"></div>
        <button class="miniBtn" id="nextDayBtn" style="width:100%">➡️ روح لليوم التالي</button>

        <div style="height:10px"></div>
        <button class="miniBtn" id="resetKhatma" style="width:100%">🔁 إعادة ضبط الختمة</button>
      </div>
    `;
  }

  wrap.innerHTML = `
    <div class="card classicCard center">
      <div class="hTitle">ختمة رمضان 📖✅</div>
      <div class="muted2" style="margin-top:6px">اختار خطة باش يعطيك ورد يومي ويحفظ التقدم</div>

      <div class="khatmaGrid">
        <button class="khatmaChip ${k.modeDays===30 ? "active":""}" data-days="30">30 يوم</button>
        <button class="khatmaChip ${k.modeDays===20 ? "active":""}" data-days="20">20 يوم</button>
        <button class="khatmaChip ${k.modeDays===10 ? "active":""}" data-days="10">10 أيام</button>
      </div>

      ${notStarted ? `
        <div style="height:12px"></div>
        <button class="miniBtn" id="startKhatmaBtn" style="width:100%">🚀 ابدأ الختمة</button>
      ` : ``}
    </div>

    ${planHtml}
  `;

  // اختيار mode
  wrap.querySelectorAll(".khatmaChip").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const days = parseInt(btn.getAttribute("data-days"),10);
      const kk = loadKhatma();
      kk.modeDays = days;
      saveKhatma(kk);
      renderKhatma(wrap);
    });
  });

  // start
  const startBtn = document.getElementById("startKhatmaBtn");
  if(startBtn){
    startBtn.onclick = ()=>{
      const kk = startKhatma(loadKhatma().modeDays);
      renderKhatma(wrap);
    };
  }

  // done today
  const doneBtn = document.getElementById("doneTodayBtn");
  if(doneBtn){
    doneBtn.onclick = ()=>{
      const kk = loadKhatma();
      kk.doneToday = !kk.doneToday;
      saveKhatma(kk);
      renderKhatma(wrap);
    };
  }

  // next day
  const nextBtn = document.getElementById("nextDayBtn");
  if(nextBtn){
    nextBtn.onclick = ()=>{
      const kk = loadKhatma();
      if(kk.dayIndex < kk.modeDays){
        kk.dayIndex += 1;
        kk.doneToday = false;
        saveKhatma(kk);
        renderKhatma(wrap);
      }else{
        alert("🎉 مبروك! كملت الختمة ✅");
      }
    };
  }

  // reset
  const resetBtn = document.getElementById("resetKhatma");
  if(resetBtn){
    resetBtn.onclick = ()=>{
      localStorage.removeItem(KHATMA_KEY);
      renderKhatma(wrap);
    };
  }
}
// ===== Quran Reciters (Editions) =====
const QARI_KEY = "quran_reciter_edition_v1";

const RECITERS = [
  { name:"مشاري راشد العفاسي", edition:"ar.alafasy" },
  { name:"عبد الباسط عبد الصمد (مرتّل)", edition:"ar.abdulbasitmurattal" },
  { name:"عبد الباسط عبد الصمد (مجود)", edition:"ar.abdulbasitmujawwad" },
  { name:"محمود خليل الحصري", edition:"ar.husary" },
  { name:"محمد صديق المنشاوي", edition:"ar.minshawi" },

  { name:"ماهر المعيقلي", edition:"ar.mahermuaiqly" },
  { name:"عبد الرحمن السديس", edition:"ar.abdurrahmansudais" },
  { name:"سعود الشريم", edition:"ar.saoodshuraym" },

  { name:"إسلام صبحي", edition:"ar.islamsobhi" },
  { name:"ياسر الدوسري", edition:"ar.yasseraldossary" },
  { name:"ناصر القطامي", edition:"ar.nasserqatami" },
  { name:"فارس عباد", edition:"ar.faresabbad" },
  { name:"خالد الجليل", edition:"ar.khaledaljalil" },

  { name:"علي جابر", edition:"ar.alijaber" },
  { name:"أحمد العجمي", edition:"ar.ahmedajamy" },

  { name:"الحصري (تعليمي)", edition:"ar.husaryqiraat" }
];

function getReciterEdition(){
  return localStorage.getItem(QARI_KEY) || "ar.alafasy";
}
function setReciterEdition(ed){
  localStorage.setItem(QARI_KEY, ed);
}
// ===== Hisn al-Muslim (Starter) =====
const HISN_DATA = [
  {
    cat:"أذكار الصباح",
    items:[
      { t:"أصبحنا وأصبح الملك لله والحمد لله، لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.", r:"(مرة)" },
      { t:"اللهم بك أصبحنا وبك أمسينا وبك نحيا وبك نموت وإليك النشور.", r:"(مرة)" },
      { t:"اللهم إني أسألك العفو والعافية في الدنيا والآخرة.", r:"(مرة)" },
      { t:"حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم.", r:"(7 مرات)" },
      { t:"سبحان الله وبحمده.", r:"(100 مرة)" },
    ]
  },
  {
    cat:"أذكار المساء",
    items:[
      { t:"أمسينا وأمسى الملك لله والحمد لله، لا إله إلا الله وحده لا شريك له...", r:"(مرة)" },
      { t:"اللهم بك أمسينا وبك أصبحنا وبك نحيا وبك نموت وإليك المصير.", r:"(مرة)" },
      { t:"اللهم إني أعوذ بك من الهم والحزن والعجز والكسل...", r:"(مرة)" },
      { t:"حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم.", r:"(7 مرات)" },
    ]
  },
  {
    cat:"أذكار بعد الصلاة",
    items:[
      { t:"أستغفر الله.", r:"(3 مرات)" },
      { t:"اللهم أنت السلام ومنك السلام تباركت يا ذا الجلال والإكرام.", r:"(مرة)" },
      { t:"سبحان الله • الحمد لله • الله أكبر", r:"(33/33/34)" },
      { t:"لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.", r:"(مرة)" },
    ]
  },
  {
    cat:"أذكار النوم",
    items:[
      { t:"باسمك اللهم أموت وأحيا.", r:"(مرة)" },
      { t:"اللهم قني عذابك يوم تبعث عبادك.", r:"(مرة)" },
      { t:"سبحان الله • الحمد لله • الله أكبر", r:"(33/33/34)" },
      { t:"آية الكرسي.", r:"(مرة)" },
    ]
  },
  {
    cat:"الاستيقاظ",
    items:[
      { t:"الحمد لله الذي أحيانا بعد ما أماتنا وإليه النشور.", r:"(مرة)" },
    ]
  },
  {
    cat:"دخول/خروج البيت",
    items:[
      { t:"بسم الله ولجنا وبسم الله خرجنا وعلى الله ربنا توكلنا.", r:"(مرة)" },
      { t:"اللهم إني أسألك خير المولج وخير المخرج.", r:"(مرة)" },
    ]
  },
  {
    cat:"الخروج من المنزل",
    items:[
      { t:"بسم الله توكلت على الله ولا حول ولا قوة إلا بالله.", r:"(مرة)" },
    ]
  },
  {
    cat:"دخول المسجد/الخروج",
    items:[
      { t:"اللهم افتح لي أبواب رحمتك.", r:"(دخول)" },
      { t:"اللهم إني أسألك من فضلك.", r:"(خروج)" },
    ]
  },
  {
    cat:"القلق والكرب",
    items:[
      { t:"لا إله إلا الله العظيم الحليم، لا إله إلا الله رب العرش العظيم...", r:"" },
      { t:"اللهم رحمتك أرجو فلا تكلني إلى نفسي طرفة عين...", r:"" },
    ]
  },
  {
    cat:"المرض والشفاء",
    items:[
      { t:"اللهم رب الناس أذهب البأس واشفِ أنت الشافي لا شفاء إلا شفاؤك شفاءً لا يغادر سقماً.", r:"" },
      { t:"أسأل الله العظيم رب العرش العظيم أن يشفيك.", r:"(7 مرات)" },
    ]
  }
];

function renderHisn(wrap){
  wrap.innerHTML = `
    <div class="card classicCard center">
      <div class="hTitle">🛡️ حصن المسلم</div>
      <div class="muted2">أقسام + بحث + نسخ/مشاركة</div>

      <div class="searchRow">
        <input id="hisnSearch" class="inputClassic" placeholder="ابحث: صباح، مساء، نوم..." />
        <button class="miniBtn" id="hisnClear">مسح</button>
      </div>

      <div class="tabsRow" id="hisnTabs"></div>
    </div>

    <div id="hisnList" class="stack"></div>
  `;

  const tabs = document.getElementById("hisnTabs");
  const list = document.getElementById("hisnList");
  const input = document.getElementById("hisnSearch");

  let activeCat = HISN_DATA[0]?.cat || "";
  const renderTabs = ()=>{
    tabs.innerHTML = HISN_DATA.map(x=>`
      <button class="tabBtn ${x.cat===activeCat ? "active":""}" data-cat="${x.cat}">${x.cat}</button>
    `).join("");

    tabs.querySelectorAll("[data-cat]").forEach(b=>{
      b.onclick = ()=>{
        activeCat = b.getAttribute("data-cat");
        input.value = "";
        renderList();
        renderTabs();
      };
    });
  };

  const renderList = ()=>{
    const q = (input.value || "").trim();
    const section = HISN_DATA.find(x=>x.cat===activeCat) || HISN_DATA[0];
    if(!section){ list.innerHTML=""; return; }

    let items = section.items;
    if(q){
      const qq = q.toLowerCase();
      items = items.filter(i => (i.t + " " + (i.r||"")).toLowerCase().includes(qq));
    }

    list.innerHTML = items.map((i,idx)=>`
      <div class="dhikrCard">
        <div class="dhikrText">${i.t}</div>
        <div class="dhikrRef">${i.r||""}</div>
        <div class="smallActions">
          <button class="miniBtn" data-copy="${encodeURIComponent(i.t)}">نسخ</button>
          <button class="miniBtn" data-share="${encodeURIComponent(i.t)}">مشاركة</button>
        </div>
      </div>
    `).join("");

    list.querySelectorAll("[data-copy]").forEach(b=>{
      b.onclick = async ()=>{
        const text = decodeURIComponent(b.getAttribute("data-copy"));
        try{ await navigator.clipboard.writeText(text); alert("تم النسخ ✅"); }catch(e){ alert("فشل النسخ"); }
      };
    });
    list.querySelectorAll("[data-share]").forEach(b=>{
      b.onclick = async ()=>{
        const text = decodeURIComponent(b.getAttribute("data-share"));
        try{
          if(navigator.share) await navigator.share({ title:"حصن المسلم", text });
          else { await navigator.clipboard.writeText(text); alert("المشاركة غير مدعومة، نسخت النص ✅"); }
        }catch(e){}
      };
    });
  };

  document.getElementById("hisnClear").onclick = ()=>{
    input.value = "";
    renderList();
  };
  input.addEventListener("input", renderList);

  renderTabs();
  renderList();
}
// ===== Ramadan Duas =====
const RAMADAN_DUAS = [
  { cat:"الإفطار", t:"اللهم لك صمتُ وعلى رزقك أفطرتُ.", r:"" },
  { cat:"الإفطار", t:"ذهب الظمأ وابتلت العروق وثبت الأجر إن شاء الله.", r:"" },
  { cat:"السحور", t:"اللهم بارك لنا في سحورنا واجعله عونًا على طاعتك.", r:"" },
  { cat:"بعد التراويح", t:"اللهم اجعلنا من المقبولين واكتبنا من عتقائك من النار.", r:"" },
  { cat:"قبل الفجر", t:"اللهم أعني على ذكرك وشكرك وحسن عبادتك.", r:"" },
  { cat:"قيام الليل", t:"اللهم اجعل قيامي لك خالصًا واجعلني من المقبولين.", r:"" },
  { cat:"العشر الأواخر", t:"اللهم بلغنا ليلة القدر واجعلنا فيها من الفائزين.", r:"" },
  { cat:"ليلة القدر", t:"اللهم إنك عفوٌ تحب العفو فاعفُ عني.", r:"" },
  { cat:"الاستغفار", t:"أستغفر الله العظيم الذي لا إله إلا هو الحي القيوم وأتوب إليه.", r:"" },
  { cat:"الدعاء العام", t:"اللهم أصلح لي ديني الذي هو عصمة أمري وأصلح لي دنياي التي فيها معاشي وأصلح لي آخرتي التي فيها معادي.", r:"" },
  { cat:"الدعاء العام", t:"اللهم اجعل القرآن ربيع قلبي ونور صدري وجلاء حزني وذهاب همي.", r:"" },
];

function renderRamadanDuas(wrap){
  const cats = [...new Set(RAMADAN_DUAS.map(x=>x.cat))];
  let active = cats[0] || "";

  wrap.innerHTML = `
    <div class="card classicCard center">
      <div class="hTitle">🤲 أدعية رمضان</div>
      <div class="muted2">اختار القسم ونسخ/مشاركة</div>
      <div class="tabsRow" id="duaTabs"></div>
    </div>
    <div id="duaList" class="stack"></div>
  `;

  const tabs = document.getElementById("duaTabs");
  const list = document.getElementById("duaList");

  const renderTabs = ()=>{
    tabs.innerHTML = cats.map(c=>`
      <button class="tabBtn ${c===active?"active":""}" data-cat="${c}">${c}</button>
    `).join("");
    tabs.querySelectorAll("[data-cat]").forEach(b=>{
      b.onclick = ()=>{
        active = b.getAttribute("data-cat");
        renderTabs();
        renderList();
      };
    });
  };

  const renderList = ()=>{
    const items = RAMADAN_DUAS.filter(x=>x.cat===active);
    list.innerHTML = items.map(i=>`
      <div class="dhikrCard">
        <div class="dhikrText">${i.t}</div>
        <div class="dhikrRef">${i.r||""}</div>
        <div class="smallActions">
          <button class="miniBtn" data-copy="${encodeURIComponent(i.t)}">نسخ</button>
          <button class="miniBtn" data-share="${encodeURIComponent(i.t)}">مشاركة</button>
        </div>
      </div>
    `).join("");

    list.querySelectorAll("[data-copy]").forEach(b=>{
      b.onclick = async ()=>{
        const text = decodeURIComponent(b.getAttribute("data-copy"));
        try{ await navigator.clipboard.writeText(text); alert("تم النسخ ✅"); }catch(e){ alert("فشل النسخ"); }
      };
    });
    list.querySelectorAll("[data-share]").forEach(b=>{
      b.onclick = async ()=>{
        const text = decodeURIComponent(b.getAttribute("data-share"));
        try{
          if(navigator.share) await navigator.share({ title:"أدعية رمضان", text });
          else { await navigator.clipboard.writeText(text); alert("المشاركة غير مدعومة، نسخت النص ✅"); }
        }catch(e){}
      };
    });
  };

  renderTabs();
  renderList();
}
// ===== Adhan Alerts (Notifications) =====
const ADHAN_KEY = "adhan_alerts_v1";

function defaultAdhanSettings(){
  return {
    enabled: false,
    minutesBefore: 10,
    prayers: { Fajr:true, Dhuhr:true, Asr:true, Maghrib:true, Isha:true },
  };
}
function loadAdhanSettings(){
  try{
    const raw = localStorage.getItem(ADHAN_KEY);
    if(!raw) return defaultAdhanSettings();
    return { ...defaultAdhanSettings(), ...JSON.parse(raw) };
  }catch(e){ return defaultAdhanSettings(); }
}
function saveAdhanSettings(s){
  localStorage.setItem(ADHAN_KEY, JSON.stringify(s));
}

// لازم نخزنو مواقيت اليوم هنا (نربطها مع كود جلب المواقيت)
window.PRAYER_TIMES = window.PRAYER_TIMES || null;

// helper: parse "HH:MM" to Date today
function timeToDateToday(hhmm){
  const [h,m] = hhmm.split(":").map(x=>parseInt(x,10));
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d;
}

let adhanTicker = null;
let lastNotifiedKey = "";

async function ensureNotificationPermission(){
  if(!("Notification" in window)) return false;
  if(Notification.permission === "granted") return true;
  if(Notification.permission === "denied") return false;
  const p = await Notification.requestPermission();
  return p === "granted";
}

function showNoti(title, body){
  try{
    new Notification(title, { body });
  }catch(e){}
}

function startAdhanScheduler(){
  stopAdhanScheduler();
  adhanTicker = setInterval(checkAdhanAlerts, 15 * 1000); // كل 15 ثانية
  checkAdhanAlerts();
}
function stopAdhanScheduler(){
  if(adhanTicker) clearInterval(adhanTicker);
  adhanTicker = null;
}

function checkAdhanAlerts(){
  const settings = loadAdhanSettings();
  if(!settings.enabled) return;
  if(!window.PRAYER_TIMES) return; // مازال ما جابش المواقيت

  const now = new Date();
  const mins = settings.minutesBefore;

  const times = window.PRAYER_TIMES; // {Fajr:"05:12",...}

  const entries = Object.entries(times).filter(([name])=> settings.prayers[name]);
  for(const [name, hhmm] of entries){
    if(!hhmm) continue;
    const prayerAt = timeToDateToday(hhmm);
    const notifyAt = new Date(prayerAt.getTime() - mins*60*1000);

    const key = `${getTodayKey()}_${name}_${mins}`; // getTodayKey عندك من STEP1
    // باش ما يعاودش نفس الإشعار عدة مرات
    if(now >= notifyAt && now < prayerAt){
      if(lastNotifiedKey !== key){
        lastNotifiedKey = key;
        showNoti(`🔔 قرب أذان ${name}`, `باقي ${mins} دقائق على الأذان (${hhmm})`);
      }
    }
  }
}

function renderAdhanAlerts(wrap){
  const s = loadAdhanSettings();
  wrap.innerHTML = `
    <div class="card classicCard center">
      <div class="hTitle">🔔 تنبيه قبل الأذان</div>
      <div class="muted2">يشترط السماح بالإشعارات + الأفضل تخلي الموقع مفتوح أو تثبتو كتطبيق</div>
    </div>

    <div class="card classicCard">
      <div class="hTitle">الإعدادات</div>

      <div class="checkRow" style="margin-top:12px">
        <div class="checkLeft">
          <div class="checkTitle">تفعيل التنبيه</div>
          <div class="checkSub">إشعار قبل الأذان</div>
        </div>
        <button class="checkBtn ${s.enabled?"done":""}" id="toggleAdhan">
          ${s.enabled?"✓":"○"}
        </button>
      </div>

      <div style="height:12px"></div>

      <div class="field">
        <label style="color:var(--txt);font-weight:900">⏱️ كم دقيقة قبل الأذان؟</label>
        <select id="minsBefore" class="inputClassic">
          ${[5,10,15,20].map(v=>`<option value="${v}" ${v===s.minutesBefore?"selected":""}>${v} دقائق</option>`).join("")}
        </select>
      </div>

      <div style="height:12px"></div>

      <div class="hTitle">اختيار الصلوات</div>

      <div class="stack" style="margin-top:10px">
        ${["Fajr","Dhuhr","Asr","Maghrib","Isha"].map(p=>`
          <div class="checkRow">
            <div class="checkLeft">
              <div class="checkTitle">${p}</div>
              <div class="checkSub">تنبيه قبل أذان ${p}</div>
            </div>
            <button class="checkBtn ${s.prayers[p]?"done":""}" data-prayer="${p}">
              ${s.prayers[p]?"✓":"○"}
            </button>
          </div>
        `).join("")}
      </div>

      <div style="height:12px"></div>
      <button class="miniBtn" id="reqPerm" style="width:100%">✅ السماح بالإشعارات</button>
    </div>
  `;

  document.getElementById("reqPerm").onclick = async ()=>{
    const ok = await ensureNotificationPermission();
    alert(ok ? "تم السماح ✅" : "رفض الإشعارات ❌ (روح لإعدادات المتصفح وفعّلها)");
  };

  document.getElementById("minsBefore").onchange = (e)=>{
    const ss = loadAdhanSettings();
    ss.minutesBefore = parseInt(e.target.value,10);
    saveAdhanSettings(ss);
  };

  document.getElementById("toggleAdhan").onclick = async ()=>{
    const ok = await ensureNotificationPermission();
    if(!ok){ alert("لازم تسمح بالإشعارات أولاً"); return; }
    const ss = loadAdhanSettings();
    ss.enabled = !ss.enabled;
    saveAdhanSettings(ss);
    if(ss.enabled) startAdhanScheduler();
    else stopAdhanScheduler();
    renderAdhanAlerts(wrap);
  };

  wrap.querySelectorAll("[data-prayer]").forEach(btn=>{
    btn.onclick = ()=>{
      const p = btn.getAttribute("data-prayer");
      const ss = loadAdhanSettings();
      ss.prayers[p] = !ss.prayers[p];
      saveAdhanSettings(ss);
      renderAdhanAlerts(wrap);
    };
  });

  // إذا مفعلة شغّل scheduler
  if(loadAdhanSettings().enabled) startAdhanScheduler();
}
// ===== About (Manara) =====
const INSTAGRAM_USERNAME = "sxnaxke";      // <-- بدّلها
const EMAIL_ADDRESS = "nafa.fares@gmail.com"; // <-- بدّلها

function renderAbout(wrap){
  const igUrl = `https://www.instagram.com/${INSTAGRAM_USERNAME}/`;

  wrap.innerHTML = `
    <div class="card classicCard center">
      <div class="hTitle">ℹ️ منارة 🌙</div>
      <div class="muted2">تطبيق رمضاني إسلامي: مواقيت • قرآن • أذكار • قبلة • أدوات</div>
    </div>

    <div class="card classicCard">
      <div class="hTitle">📌 شكون هي منارة؟</div>
      <div class="muted2" style="margin-top:10px;line-height:1.9">
        منارة مشروع صغير هدفه يسهل عليك رمضان: تعرف مواقيت الصلاة بدقة، تقرا القرآن، تسمع التلاوة،
        وتستعمل الأذكار والأدعية والأدوات الإسلامية في مكان واحد.  
        واجهة بسيطة وخفيفة وتخدم حتى كتطبيق (PWA).
      </div>
    </div>

    <div class="card classicCard">
      <div class="hTitle">✨ علاه أنشأت منارة؟</div>
      <div class="muted2" style="margin-top:10px;line-height:1.9">
        حبيت ندير تطبيق دزيري بسيط وفخم يساعد الناس في رمضان،
        ويجمع أهم الأدوات الإسلامية مع تصميم مريح للعين.
        (تقدر تزيد هنا قصتك الخاصة كي تحب).
      </div>
    </div>

    <div class="card classicCard">
      <div class="hTitle">📩 تواصل معايا</div>
      <div style="height:12px"></div>

      <div class="socialRow2">
        <button class="iconBtn ig" id="openIg" title="Instagram">
          <img src="instagram.jpeg" alt="Instagram">
          <div class="iconTxt">
            <div class="iconTitle">Instagram</div>
            <div class="iconSub">@${INSTAGRAM_USERNAME}</div>
          </div>
          <div class="liChev">‹</div>
        </button>

        <button class="iconBtn mail" id="openMail" title="Email">
          <img src="gmail.png" alt="Gmail">
          <div class="iconTxt">
            <div class="iconTitle">Email</div>
            <div class="iconSub">${EMAIL_ADDRESS}</div>
          </div>
          <div class="liChev">‹</div>
        </button>
      </div>

      <div style="height:10px"></div>
      <button class="miniBtn" id="copyMail" style="width:100%">📋 نسخ الإيميل</button>

      <div style="height:12px"></div>
      <div class="muted2 center">© ${new Date().getFullYear()} FaresDev</div>
    </div>
  `;

  document.getElementById("openIg").onclick = ()=> window.open(igUrl, "_blank");
  document.getElementById("openMail").onclick = ()=> window.location.href = `mailto:${EMAIL_ADDRESS}?subject=Manara App`;
  document.getElementById("copyMail").onclick = async ()=>{
    try{
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      alert("✅ تم نسخ الإيميل");
    }catch(e){
      alert("❌ المتصفح منع النسخ");
    }
  };
}
// ===== Live Radio (MP3Quran Radios) =====
async function renderRadio(wrap){
  wrap.innerHTML = `
    <div class="card classicCard center">
      <div class="hTitle">🎧 مذياع بث مباشر</div>
      <div class="muted2">اختار إذاعة واستمع مباشر (وتقدر تبدّل في أي وقت)</div>
    </div>

    <div class="card classicCard">
      <audio id="radioPlayer" controls style="width:100%"></audio>
      <div class="muted2 small" id="radioNow" style="margin-top:10px">مازال ماخترتش إذاعة</div>
    </div>

    <div class="card classicCard">
      <div class="hTitle">📻 قائمة الإذاعات</div>
      <div class="muted2">جاري التحميل...</div>
      <div style="height:12px"></div>
      <div id="radioList" class="stack"></div>
    </div>
  `;

  const player = document.getElementById("radioPlayer");
  const nowEl  = document.getElementById("radioNow");
  const listEl = document.getElementById("radioList");

  // helper
  const playStation = (name, url)=>{
    try{
      player.src = url;
      player.play().catch(()=>{});
      nowEl.textContent = `🔊 الآن: ${name}`;
      // نحفظ آخر محطة
      localStorage.setItem("radio_last_name", name);
      localStorage.setItem("radio_last_url", url);
    }catch(e){}
  };

  // إذا كان كاين آخر محطة محفوظة
  const lastName = localStorage.getItem("radio_last_name");
  const lastUrl  = localStorage.getItem("radio_last_url");
  if(lastName && lastUrl){
    nowEl.textContent = `آخر محطة: ${lastName} (اضغط تشغيل)`;
    player.src = lastUrl;
  }

  try{
    // API يجيب radios
    // doc: https://mp3quran.net/api/v3/radios  3
    const res = await fetch("https://mp3quran.net/api/v3/radios?language=ar");
    const json = await res.json();
    const radios = json?.radios;
    if(!Array.isArray(radios) || radios.length===0) throw new Error("no radios");

    // فلترة بسيطة: نخلي غير اللي عندهم url
    const clean = radios.filter(r => r?.url && r?.name);

    listEl.innerHTML = clean.slice(0, 80).map(r => `
      <button class="listItem" data-url="${r.url}" data-name="${escapeHtml(r.name)}">
        <div class="liText">
          <div class="liTitle">${escapeHtml(r.name)}</div>
          <div class="liSub">بث مباشر</div>
        </div>
        <div class="liIcon">🎧</div><div class="liChev">‹</div>
      </button>
    `).join("");

    listEl.querySelectorAll("[data-url]").forEach(btn=>{
      btn.addEventListener("click", ()=>{
        const url = btn.getAttribute("data-url");
        const name = btn.getAttribute("data-name");
        playStation(name, url);
      });
    });

  }catch(e){
    // fallback: قنوات live-tv (m3u8) من mp3quran 4
    listEl.innerHTML = `
      <button class="listItem" data-url="https://win.holol.com/live/quran/playlist.m3u8" data-name="قناة القرآن (Live)">
        <div class="liText"><div class="liTitle">قناة القرآن (Live)</div><div class="liSub">Fallback</div></div>
        <div class="liIcon">📡</div><div class="liChev">‹</div>
      </button>
      <button class="listItem" data-url="https://win.holol.com/live/sunnah/playlist.m3u8" data-name="قناة السنة (Live)">
        <div class="liText"><div class="liTitle">قناة السنة (Live)</div><div class="liSub">Fallback</div></div>
        <div class="liIcon">📡</div><div class="liChev">‹</div>
      </button>
      <div class="muted2 small" style="margin-top:10px">
        فشل تحميل قائمة الإذاعات. تأكد من الانترنت.
      </div>
    `;

    listEl.querySelectorAll("[data-url]").forEach(btn=>{
      btn.addEventListener("click", ()=>{
        playStation(btn.getAttribute("data-name"), btn.getAttribute("data-url"));
      });
    });
  }
}

// حماية بسيطة للنص
function escapeHtml(str){
  return String(str)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");
}
function load(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(!raw) return;
    const saved = JSON.parse(raw);
    Object.assign(state, saved);
  }catch(e){}
}
function save(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function applyTheme(){
  document.body.classList.remove("classic","dark");
  document.body.classList.add(state.themeMode);

  const bg = $("bg");
  bg.classList.remove("bg-nature","bg-islamic");
  bg.classList.add(state.bg === "islamic" ? "bg-islamic" : "bg-nature");

  $("cityLabel").textContent = state.cityAr;
  $("locSmall").textContent = `${state.cityAr} • ${state.country}`;
}

function showView(viewId){
  document.querySelectorAll(".view").forEach(v => v.classList.add("hidden"));
  $(viewId).classList.remove("hidden");

  document.querySelectorAll(".navItem").forEach(b => b.classList.remove("active"));
  document.querySelectorAll(`.navItem[data-go="${viewId}"]`).forEach(b => b.classList.add("active"));
}

function openCityModal(open){
  $("cityModal").classList.toggle("hidden", !open);
}

function fmtDateArabic(d){
  return d.toLocaleDateString("ar-DZ",{weekday:"long", year:"numeric", month:"long", day:"numeric"});
}

function toTodayDateTimeHHMM(hhmm){
  const clean = hhmm.split(" ")[0]; // احتياط إذا كان "06:18 (CET)"
  const [h,m] = clean.split(":").map(Number);
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d;
}

function normalizeTime(str){
  // يرجّع HH:MM فقط
  return (str || "").split(" ")[0].trim();
}

/* ===== جلب المواقيت بالمدينة (هذا اللي كنت حابو) ===== */
async function fetchPrayerTimesByCity(){
  const now = new Date();
  $("dateText").textContent = fmtDateArabic(now);

  const url = `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(state.cityApi)}&country=${encodeURIComponent(state.country)}&method=3`;

  $("timesList").innerHTML = `<div class="card classicCard"><div class="muted2">جاري التحميل...</div></div>`;
  $("miniTimes").innerHTML = "";

  try{
    const res = await fetch(url);
    const json = await res.json();
    const t = json?.data?.timings;
    const hijri = json?.data?.date?.hijri;
    const meta = json?.data?.meta;

    if(!t) throw new Error("No timings");

    if(hijri){
      $("hijriText").textContent = `${hijri.day} ${hijri.month?.ar || ""} ${hijri.year} هـ`;
    }else{
      $("hijriText").textContent = "—";
    }

    // (اختياري) تقدر تعرض timezone إذا تحب
    // console.log(meta?.timezone);

    const items = [
      { key:"Fajr", name:"الفجر", time: normalizeTime(t.Fajr), rak:"ركعتان" },
      { key:"Sunrise", name:"الشروق", time: normalizeTime(t.Sunrise), rak:"" },
      { key:"Dhuhr", name:"الظهر", time: normalizeTime(t.Dhuhr), rak:"أربع ركعات" },
      { key:"Asr", name:"العصر", time: normalizeTime(t.Asr), rak:"أربع ركعات" },
      { key:"Maghrib", name:"المغرب", time: normalizeTime(t.Maghrib), rak:"ثلاث ركعات" },
      { key:"Isha", name:"العشاء", time: normalizeTime(t.Isha), rak:"أربع ركعات" },
    ];

    $("timesList").innerHTML = items.map(x => `
      <div class="timeItem">
        <div class="timeLeft">
          <div class="timeVal">${x.time}</div>
          <div class="timeSub">${x.rak || ""}</div>
        </div>
        <div class="timeName">${x.name}</div>
      </div>
    `).join("");

    $("miniTimes").innerHTML = items.slice(0,6).map(x => `
      <div class="timeItem">
        <div class="timeVal">${x.time}</div>
        <div class="timeName">${x.name}</div>
      </div>
    `).join("");

    setupNextPrayerCountdown(items);

  }catch(e){
    $("timesList").innerHTML = `<div class="card classicCard"><div class="muted2">ماقدرناش نجيبو المواقيت. جرّب اسم مدينة آخر (بالإنجليزية).</div></div>`;
  }
}

/* ===== الصلاة القادمة + الوقت المتبقي ===== */
function setupNextPrayerCountdown(items){
  const now = new Date();

  // صلوات فقط (نحّينا الشروق)
  const prayers = items.filter(x => ["الفجر","الظهر","العصر","المغرب","العشاء"].includes(x.name));

  let next = null;
  for(const p of prayers){
    const dt = toTodayDateTimeHHMM(p.time);
    if(dt > now){ next = { ...p, dt }; break; }
  }
  if(!next){
    const fajr = prayers[0];
    const dt = toTodayDateTimeHHMM(fajr.time);
    dt.setDate(dt.getDate()+1);
    next = { ...fajr, dt };
  }

  $("nextName").textContent = next.name;
  $("nextTime").textContent = next.time;

  const tick = () => {
    const diff = next.dt.getTime() - Date.now();
    const s = Math.max(0, Math.floor(diff/1000));
    const hh = String(Math.floor(s/3600)).padStart(2,"0");
    const mm = String(Math.floor((s%3600)/60)).padStart(2,"0");
    const ss = String(s%60).padStart(2,"0");
    $("nextCountdown").textContent = `${hh}:${mm}:${ss}`;
  };

  tick();
  clearInterval(window.__nextTick);
  window.__nextTick = setInterval(tick, 1000);
}

/* ===== وصفات: كليك يفتح رابط + fallback للصور ===== */
function renderRecipes(){
  const wrap = $("recipesGrid");

  wrap.innerHTML = RECIPES.map((r, i) => `
    <div class="recipeCard" data-url="${r.url || "#"}">
      <img
        class="recipeImg"
        src="${r.img || ""}"
        alt="${escapeHtml(r.title || "وصفة")}"
        loading="lazy"
        referrerpolicy="no-referrer"
        onerror="this.onerror=null; this.src='assets/recipes/placeholder.jpg';"
      >
      <div class="recipeTitle">${escapeHtml(r.title || "وصفة")}</div>
    </div>
  `).join("");

  wrap.querySelectorAll(".recipeCard").forEach(card => {
    card.addEventListener("click", () => {
      const u = card.getAttribute("data-url");
      if(u && u !== "#") window.open(u, "_blank");
    });
  });
}

// حماية بسيطة للنص (باش ما يكسّرش HTML)
function escapeHtml(str){
  return String(str)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");
}

/* ===== أذكار بزاف + عدادات ===== */
function renderAdhkar(){
  const tab = state.activeDhikrTab;
  const list = ADHKAR[tab] || [];
  const wrap = $("adhkarList");

  wrap.innerHTML = list.map(d => {
    const current = state.adhkarCounters[d.id] || 0;
    const remain = Math.max(0, d.target - current);
    return `
      <div class="dhikrCard">
        <div class="dhikrText">${d.text}</div>
        <div class="dhikrRef">${d.ref}</div>
        <div class="counterRow">
          <button class="counterBtn" data-id="${d.id}">تسبيح</button>
          <div class="muted2">المتبقي: ${remain}</div>
          <div class="counterNum">${current}</div>
        </div>
      </div>
    `;
  }).join("");

  wrap.querySelectorAll(".counterBtn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      state.adhkarCounters[id] = (state.adhkarCounters[id] || 0) + 1;
      save();
      renderAdhkar();
    });
  });
}

function bindTabs(){
  document.querySelectorAll(".tab").forEach(t => {
    t.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach(x => x.classList.remove("active"));
      t.classList.add("active");
      state.activeDhikrTab = t.getAttribute("data-tab");
      save();
      renderAdhkar();
    });
  });
}

/* ===== قبلة: زاوية + محاولة بوصلة بالجهاز ===== */
function qiblaBearingFrom(lat, lon){
  // Kaaba
  const K_LAT = 21.4225 * Math.PI/180;
  const K_LON = 39.8262 * Math.PI/180;
  const φ = lat * Math.PI/180;
  const λ = lon * Math.PI/180;

  const y = Math.sin(K_LON-λ);
  const x = Math.cos(φ)*Math.tan(K_LAT) - Math.sin(φ)*Math.cos(K_LON-λ);
  let θ = Math.atan2(y, x) * 180/Math.PI;
  θ = (θ + 360) % 360;
  return θ;
}

/* نجيب lat/lng للمدينة من AlAdhan (meta) ولا من OpenStreetMap؟ 
   باش نبقى بسيط و100% بدون تعقيد:
   - نستخدم AlAdhan meta latitude/longitude إذا موجود (في timingsByCity يرجع meta أحياناً)
   - وإذا ماكانش: نخلي فقط "زاوية القبلة غير متاحة" وننصح يبدّل مدينة.
*/
async function getCityLatLngFallback(){
  // نستعمل نفس request تاع المواقيت ونستخرج meta
  const url = `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(state.cityApi)}&country=${encodeURIComponent(state.country)}&method=3`;
  const res = await fetch(url);
  const json = await res.json();
  const meta = json?.data?.meta;
  const lat = meta?.latitude;
  const lng = meta?.longitude;
  if(Number.isFinite(lat) && Number.isFinite(lng)) return {lat, lng};
  return null;
}

/* ===== سورة الكهف كاملة من API (من فوق لتحت) ===== */
async function renderSurahKahf(wrap){
  wrap.innerHTML = `<div class="card classicCard"><div class="muted2">جاري تحميل سورة الكهف...</div></div>`;
  try{
    // API: alquran.cloud (سورة 18)
    const res = await fetch("https://api.alquran.cloud/v1/surah/18/ar.alafasy");
    const json = await res.json();
    const ayahs = json?.data?.ayahs;
    if(!ayahs) throw new Error("No ayahs");

    const html = `
      <div class="card classicCard">
        <div class="hTitle center">سورة الكهف</div>
        <div class="muted2 center" style="margin-top:6px">نص كامل من فوق لتحت</div>
      </div>
      ${ayahs.map(a => `
        <div class="dhikrCard">
          <div class="dhikrText">${a.text}</div>
          <div class="dhikrRef">﴿ ${a.numberInSurah} ﴾</div>
        </div>
      `).join("")}
    `;
    wrap.innerHTML = html;
  }catch(e){
    wrap.innerHTML = `<div class="card classicCard"><div class="muted2">ماقدرناش نحمّلو السورة. تأكد من الانترنت.</div></div>`;
  }
}

/* ===== صفحات الأدوات ===== */
function openToolPage(tool){
  showView("view-toolpage");
  const wrap = $("toolContent");

  if(tool === "tool-theme"){
    wrap.innerHTML = `
      <div class="card classicCard">
        <div class="hTitle">تخصيص المظهر 🎨</div>
        <div class="stack" style="margin-top:12px">
          <button class="miniBtn" id="setClassic">كلاسيكي (خط أسود)</button>
          <button class="miniBtn" id="setDark">الوضع الداكن</button>
          <button class="miniBtn" id="bgNature">خلفية طبيعة</button>
          <button class="miniBtn" id="bgIslamic">خلفية إسلامية</button>
        </div>
      </div>
    `;
    $("setClassic").onclick = ()=>{ state.themeMode="classic"; save(); applyTheme(); };
    $("setDark").onclick    = ()=>{ state.themeMode="dark"; save(); applyTheme(); };
    $("bgNature").onclick   = ()=>{ state.bg="nature"; save(); applyTheme(); };
    $("bgIslamic").onclick  = ()=>{ state.bg="islamic"; save(); applyTheme(); };
  }
else if(tool === "tool-ramadan-plan"){
  renderRamadanPlan(wrap);
}
else if(tool === "tool-radio"){
  renderRadio(wrap);
}
else if(tool === "tool-about"){
  renderAbout(wrap);
}
else if(tool === "tool-hisn"){
  renderHisn(wrap);
}
else if(tool === "tool-ramadan-dua"){
  renderRamadanDuas(wrap);
}
else if(tool === "tool-adhan-alerts"){
  renderAdhanAlerts(wrap);
}
else if(tool === "tool-khatma"){
  renderKhatma(wrap);
}
  else if(tool === "tool-ramadan"){
    wrap.innerHTML = `
      <div class="card classicCard center">
        <div class="hTitle">عداد رمضان 🌙</div>
        <div class="bigTimer" id="ramCount">—</div>
        <div class="muted2">الوقت المتبقي</div>
      </div>
    `;
    const tick = () => {
      const diff = RAMADAN_TARGET.getTime() - Date.now();
      if(diff<=0){ $("ramCount").textContent="رمضان مبارك 🌙"; return; }
      const s = Math.floor(diff/1000);
      const d = Math.floor(s/(3600*24));
      const h = String(Math.floor((s%(3600*24))/3600)).padStart(2,"0");
      const m = String(Math.floor((s%3600)/60)).padStart(2,"0");
      const ss= String(s%60).padStart(2,"0");
      $("ramCount").textContent = `${d} يوم ${h}:${m}:${ss}`;
    };
    tick();
    clearInterval(window.__ramTick);
    window.__ramTick = setInterval(tick,1000);
  }

  else if(tool === "tool-tasbih"){
    wrap.innerHTML = `
      <div class="card classicCard center">
        <div class="hTitle">السبحة الإلكترونية 🧿</div>
        <div class="bigTimer" id="tasNum">${state.tasbih.count}</div>
        <button class="miniBtn" id="tasTap">اضغط للتسبيح</button>
        <div style="height:10px"></div>
        <div class="muted2">الهدف: ${state.tasbih.target}</div>
        <div style="margin-top:12px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
          <button class="miniBtn" data-target="33">33</button>
          <button class="miniBtn" data-target="99">99</button>
          <button class="miniBtn" data-target="100">100</button>
          <button class="miniBtn" id="tasReset">تصفير</button>
        </div>
      </div>
    `;
    $("tasTap").onclick = ()=>{ state.tasbih.count++; save(); $("tasNum").textContent = state.tasbih.count; };
    wrap.querySelectorAll("[data-target]").forEach(b=>{
      b.onclick=()=>{ state.tasbih.target=parseInt(b.getAttribute("data-target"),10); save(); openToolPage("tool-tasbih"); };
    });
    $("tasReset").onclick=()=>{ state.tasbih.count=0; save(); $("tasNum").textContent=0; };
  }

  else if(tool === "tool-zakat"){
    wrap.innerHTML = `
      <div class="card classicCard">
        <div class="hTitle">حاسبة الزكاة 💰</div>
        <div style="margin-top:12px">
          <input id="zMoney" placeholder="دخل المبلغ بالدينار" style="width:100%;padding:14px;border:3px solid var(--border);border-radius:16px;font-weight:900;background:rgba(255,255,255,.6)">
          <div style="height:10px"></div>
          <button class="miniBtn" id="zCalc" style="width:100%">احسب</button>
          <div class="center" style="margin-top:14px;font-weight:900;font-size:22px" id="zRes">—</div>
        </div>
      </div>
    `;
    $("zCalc").onclick=()=>{
      const v=parseFloat($("zMoney").value);
      if(!Number.isFinite(v)){$("zRes").textContent="دخل رقم صحيح";return;}
      $("zRes").textContent=`زكاتك: ${(v*0.025).toFixed(0)} دج`;
    };
  }

  else if(tool === "tool-qibla"){
    wrap.innerHTML = `
      <div class="card classicCard center">
        <div class="hTitle">اتجاه القبلة 🧭</div>
        <div class="muted2" id="qStatus">جاري الحساب...</div>
        <div class="bigTimer" id="qDeg">—</div>
        <div class="muted2">إذا الهاتف يسمح بالبوصلة، نقدر نعرض اتجاه حي</div>
        <div style="height:12px"></div>
        <button class="miniBtn" id="enableCompass">تشغيل البوصلة</button>
        <div class="muted2 small" id="compassOut" style="margin-top:10px"></div>
      </div>
    `;

    // نحسب زاوية القبلة من إحداثيات المدينة (من meta)
    getCityLatLngFallback().then(loc=>{
      if(!loc){
        $("qStatus").textContent = "ماقدرتش نجيب إحداثيات المدينة. جرّب مدينة أخرى.";
        return;
      }
      const deg = qiblaBearingFrom(loc.lat, loc.lng);
      $("qStatus").textContent = "زاوية القبلة بالنسبة للشمال:";
      $("qDeg").textContent = `${deg.toFixed(0)}°`;
      $("enableCompass").onclick = ()=> enableCompass(deg);
    });
  }

  else if(tool === "tool-kahf"){
    renderSurahKahf(wrap);
  }

  else if(tool === "tool-notif"){
    wrap.innerHTML = `
      <div class="card classicCard">
        <div class="hTitle">اختيار الإشعارات 🔔</div>
        <div class="muted2">حط ملف adhan.mp3 في نفس الفولدر وجرّبو</div>
        <div style="height:12px"></div>
        <audio controls style="width:100%">
          <source src="adhan.mp3" type="audio/mpeg">
        </audio>
      </div>
    `;
  }
  
  else if(tool === "tool-quran"){
  renderQuranHome(wrap);
}
else if(tool === "tool-hadith"){
  renderHadith(wrap);
}
else if(tool === "tool-radio"){
  renderRadio(wrap);
}
}

/* بوصلة الهاتف (إذا سمح المتصفح) */
async function enableCompass(qiblaDeg){
  const out = $("compassOut");
  out.textContent = "حاول حرّك الهاتف…";

  // iOS يحتاج Permission
  if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
    try{
      const p = await DeviceOrientationEvent.requestPermission();
      if(p !== "granted"){ out.textContent="ماعطاش صلاحية البوصلة."; return; }
    }catch(e){ out.textContent="فشل تفعيل البوصلة."; return; }
  }

  if(!window.DeviceOrientationEvent){
    out.textContent = "الهاتف/المتصفح مايدعمش DeviceOrientation.";
    return;
  }

  window.addEventListener("deviceorientation", (ev)=>{
    // alpha = اتجاه الشمال (تقريبي)
    const alpha = ev.alpha;
    if(alpha == null) { out.textContent="البوصلة غير متاحة."; return; }

    // نجيب فرق الاتجاه
    let diff = (qiblaDeg - alpha + 360) % 360;
    // نعرض هادي للuser
    out.textContent = `اتجاهك: ${alpha.toFixed(0)}° | نحو القبلة: لفّ ≈ ${diff.toFixed(0)}°`;
  }, { once:false });
}

/* ===== init ===== */
function init(){
  load();
  applyTheme();

  // جهّز select
  const sel = $("citySelect");
  sel.innerHTML = DZ_CITIES.map(c => `<option value="${c.api}">${c.ar}</option>`).join("");
  // خلي select على الحالي
  sel.value = state.cityApi;

  // فتح مودال المدينة
  $("cityPill").addEventListener("click", ()=> openCityModal(true));
  $("closeCity").addEventListener("click", ()=> openCityModal(false));

  // لما تختار من القائمة
  sel.addEventListener("change", ()=>{
    const found = DZ_CITIES.find(x=>x.api===sel.value);
    if(found){
      $("cityInput").value = found.api;
    }
  });

  // حفظ المدينة
  $("saveCity").addEventListener("click", async ()=>{
    // إذا كتب يدوي استعمله، وإلا خذ من select
    const typed = $("cityInput").value.trim();
    if(typed){
      state.cityApi = typed;
      // حاول نلقاو العربي من لائحة الجزائر
      const found = DZ_CITIES.find(x=>x.api.toLowerCase() === typed.toLowerCase());
      state.cityAr = found ? found.ar : typed;
    }else{
      const found = DZ_CITIES.find(x=>x.api===sel.value);
      state.cityApi = found?.api || "Algiers";
      state.cityAr  = found?.ar  || "الجزائر العاصمة";
    }
    save();
    applyTheme();
    openCityModal(false);
    await fetchPrayerTimesByCity();
    showView("view-home");
  });

  // navbar
  document.querySelectorAll(".navItem").forEach(btn=>{
    btn.addEventListener("click", async ()=>{
      const go = btn.getAttribute("data-go");
      showView(go);
      if(go === "view-home" || go === "view-times"){
        await fetchPrayerTimesByCity();
      }
      if(go === "view-recipes") renderRecipes();
      if(go === "view-adhkar") renderAdhkar();
    });
  });

  $("refreshTimes").addEventListener("click", fetchPrayerTimesByCity);

  // tabs
  bindTabs();
  // فعّل تاب محفوظ
  document.querySelectorAll(".tab").forEach(t=>{
    if(t.getAttribute("data-tab") === state.activeDhikrTab){
      document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));
      t.classList.add("active");
    }
  });

  // tools open
  document.querySelectorAll(".listItem").forEach(it=>{
    it.addEventListener("click", ()=> openToolPage(it.getAttribute("data-open")));
  });
  $("backBtn").addEventListener("click", ()=> showView("view-tools"));
  
// Quick tools buttons
document.querySelectorAll(".qBtn").forEach(b=>{
  b.addEventListener("click", ()=>{
    const tool = b.getAttribute("data-open");
    openToolPage(tool);
  });
});

  // أول تشغيل
  fetchPrayerTimesByCity();
  renderRecipes();
  renderAdhkar();
}
function runSplashThenStart(){
  const splash = document.getElementById("splash");
  const bar = document.getElementById("progressBar");

  const totalMs = 5000;
  const start = Date.now();

  const tick = ()=>{
    const elapsed = Date.now() - start;
    const p = Math.min(100, Math.round((elapsed / totalMs) * 100));
    if(bar) bar.style.width = p + "%";

    if(elapsed >= totalMs){
      // ✅ نحي splash مهما كان
      if(splash){
        splash.classList.add("hide");
        setTimeout(()=>{ try{splash.remove();}catch(e){} }, 450);
      }

      // ✅ شغل التطبيق
      try{
        if(typeof init === "function"){
          init();
        }else if(typeof showView === "function"){
          showView("view-home");
        }else{
          // fallback: نخفي السبللاش وخلاص
          console.log("Splash done. No init/showView found.");
        }
      }catch(e){
        console.error("Start error:", e);
      }

      return;
    }

    requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
}
runSplashThenStart();