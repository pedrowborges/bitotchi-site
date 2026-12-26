// Languages: the page follows the browser's language (English, Portuguese, Spanish, Japanese, Chinese, Korean);
// ?lang=pt (etc.) picks one by hand. Elements with data-i18n="key" get the text of that key; TX(key, ...args)
// gives a text to scripts ({0}, {1} are filled in). Same languages as the game.
(function () {
  const LANGS = ["en", "pt", "es", "ja", "zh", "ko"];
  // key: [en, pt, es, ja, zh, ko]
  const S = {
    title: ["Bitotchi · You watch it, it watches you!", "Bitotchi · Você cuida dele, ele cuida de você!", "Bitotchi · Tú lo cuidas, ¡él te cuida a ti!", "Bitotchi · あなたが見守り、あなたを見守る！", "Bitotchi · 你守护它，它也守护你！", "Bitotchi · 당신이 돌보면, 그도 당신을 돌봐요!"],
    desc: ["Bitotchi is a tiny pixel pet that lives on your desktop and your phone. Care for it, focus with it, plan your day and play together.",
      "Bitotchi é um pet pixelado que vive no seu computador e no seu celular. Cuide dele, foque com ele, planeje seu dia e jogue junto.",
      "Bitotchi es una pequeña mascota pixelada que vive en tu escritorio y en tu móvil. Cuídala, concéntrate con ella, planifica tu día y jugad juntos.",
      "Bitotchiは、デスクトップとスマホに住む小さなピクセルペット。お世話して、一緒に集中して、一日を計画して、一緒に遊ぼう。",
      "Bitotchi是住在你电脑桌面和手机里的像素小宠物。照顾它、和它一起专注、规划你的一天、一起玩耍。",
      "Bitotchi는 데스크톱과 휴대폰에 사는 작은 픽셀 펫이에요. 돌보고, 함께 집중하고, 하루를 계획하고, 같이 놀아요."],
    "nav.care": ["Care", "Cuidar", "Cuidar", "お世話", "照顾", "돌보기"],
    "nav.focus": ["Focus", "Foco", "Foco", "集中", "专注", "집중"],
    "nav.plan": ["Plan", "Planejar", "Planear", "計画", "计划", "계획"],
    "nav.play": ["Play", "Jogar", "Jugar", "あそぶ", "玩耍", "놀기"],
    "nav.yours": ["Yours", "Seu", "Tuyo", "じぶん流", "专属", "나만의"],
    download: ["Download", "Baixar", "Descargar", "ダウンロード", "下载", "다운로드"],
    intro: ["A tiny pixel pet<br>for your desktop and phone", "Um Pixel Pet<br>para seu desktop e celular", "Una pequeña mascota pixelada<br>para tu escritorio y móvil", "小さなピクセルペット<br>デスクトップとスマホに", "一只像素小宠物<br>为你的电脑和手机", "작은 픽셀 펫<br>데스크톱과 휴대폰을 위한"],
    tagline: ["You watch it,<br><em>it watches you!</em>", "Você cuida dele,<br><em>ele cuida de você!</em>", "Tú lo cuidas,<br><em>¡él te cuida a ti!</em>", "あなたが見守り、<br><em>あなたを見守る！</em>", "你守护它，<br><em>它也守护你！</em>", "당신이 돌보면,<br><em>그도 당신을 돌봐요!</em>"],
    how: ["How it works", "Como funciona", "Cómo funciona", "あそびかた", "怎么玩", "이용 방법"],
    "care.ghost": ["CARE", "CUIDAR", "CUIDAR", "お世話", "照顾", "돌보기"],
    "care.h": ["Care<br>for it", "Cuide<br>dele", "Cuídalo", "お世話<br>しよう", "照顾<br>它", "돌봐<br>주세요"],
    "care.p": ["Your Bitbot gets hungry, thirsty and low on charge. Feed it the food it loves, keep it warm, clean and in the sun, and it grows happy with you.",
      "Seu Bitbot sente fome, sede e fica sem carga. Dê a comida que ele ama, mantenha ele quentinho, limpo e no sol, e ele cresce feliz com você.",
      "Tu Bitbot tiene hambre, sed y se queda sin carga. Dale la comida que le encanta, mantenlo calentito, limpio y al sol, y crecerá feliz contigo.",
      "Bitbotはおなかがすいたり、のどが渇いたり、充電が減ったりします。好きなごはんをあげて、あたたかく、きれいに、日なたに置いてあげれば、一緒に幸せに育ちます。",
      "你的Bitbot会饿、会渴、也会没电。喂它最爱的食物，让它保持温暖、干净、晒晒太阳，它就会和你一起快乐成长。",
      "Bitbot은 배고프고, 목마르고, 배터리가 떨어져요. 좋아하는 음식을 주고, 따뜻하고 깨끗하게, 햇볕 아래 두면 당신과 함께 행복하게 자라요."],
    "focus.ghost": ["FOCUS", "FOCO", "FOCO", "集中", "专注", "집중"],
    "focus.h": ["Focus<br>with it", "Foque<br>com ele", "Concéntrate<br>con él", "一緒に<br>集中", "和它<br>一起专注", "함께<br>집중해요"],
    "focus.p": ["Start a focus session and your Bitbot plays with its toy while you work. Tilt your phone and watch it slide away. It always finds its way back.",
      "Comece uma sessão de foco e seu Bitbot brinca com o brinquedo enquanto você trabalha. Incline o celular e veja ele escorregar. Ele sempre volta.",
      "Empieza una sesión de foco y tu Bitbot juega con su juguete mientras trabajas. Inclina el móvil y mira cómo se desliza. Siempre encuentra el camino de vuelta.",
      "集中を始めると、あなたが作業している間Bitbotはおもちゃで遊びます。スマホを傾けるとすべっていくけど、ちゃんと戻ってきます。",
      "开始专注后，你工作时Bitbot会玩它的玩具。倾斜手机，看它滑走。它总能找到回来的路。",
      "집중을 시작하면 당신이 일하는 동안 Bitbot은 장난감을 갖고 놀아요. 휴대폰을 기울이면 미끄러지지만, 언제나 돌아와요."],
    "plan.ghost": ["PLAN", "PLANO", "PLAN", "計画", "计划", "계획"],
    "plan.h": ["Plan<br>your day", "Planeje<br>seu dia", "Planea<br>tu día", "一日を<br>計画", "规划<br>你的一天", "하루를<br>계획해요"],
    "plan.google": ["Connecting Google is optional. Bitotchi only reads your Google Calendar to show your events and remind you, and syncs your save in your own Google Drive.", "Conectar o Google é opcional. O Bitotchi só lê seu Google Agenda para mostrar seus eventos e lembrar você, e sincroniza seu progresso no seu próprio Google Drive.", "Conectar Google es opcional. Bitotchi solo lee tu Google Calendar para mostrar tus eventos y recordártelos, y sincroniza tu partida en tu propio Google Drive.", "Googleとの連携は任意です。BitotchiはGoogleカレンダーを読み取り、予定の表示とお知らせだけに使います。セーブデータはあなた自身のGoogleドライブで同期されます。", "连接 Google 是可选的。Bitotchi 只会读取你的 Google 日历，用来显示日程和提醒你，并通过你自己的 Google 云端硬盘同步存档。", "Google 연결은 선택 사항이에요. Bitotchi는 일정을 보여 주고 알려 주기 위해 Google 캘린더를 읽기만 하며, 저장 데이터는 내 Google Drive로 동기화해요."],
    "plan.p": ["Your tasks and calendar on one timeline. When something is about to start, your Bitbot holds up a sign, and every task you finish earns XP.",
      "Suas tarefas e sua agenda em uma linha do tempo. Quando algo está para começar, seu Bitbot levanta uma placa, e cada tarefa concluída dá XP.",
      "Tus tareas y tu calendario en una línea de tiempo. Cuando algo está por empezar, tu Bitbot levanta un cartel, y cada tarea que terminas da XP.",
      "タスクとカレンダーをひとつのタイムラインに。何かが始まる前にBitbotが看板を掲げて、タスクを終えるたびにXPがもらえます。",
      "你的任务和日历都在一条时间线上。有事要开始时，Bitbot会举起牌子；每完成一个任务都能获得XP。",
      "할 일과 캘린더를 하나의 타임라인에. 무언가 시작될 때 Bitbot이 팻말을 들고, 할 일을 끝낼 때마다 XP를 받아요."],
    "play.ghost": ["PLAY", "JOGAR", "JUGAR", "あそぶ", "玩耍", "놀기"],
    "play.h": ["Play together", "Jogue junto", "Jugad juntos", "一緒にあそぼう", "一起玩", "함께 놀아요"],
    "play.p": ["Four little games, played side by side with your Bitbot. Try two of them right here.", "Quatro joguinhos para jogar lado a lado com seu Bitbot. Experimente dois aqui mesmo.", "Cuatro minijuegos para jugar junto a tu Bitbot. Prueba dos aquí mismo.", "Bitbotと並んであそぶ4つのミニゲーム。そのうち2つはここで遊べます。", "四个小游戏，和你的Bitbot并肩玩。其中两个现在就能玩。", "Bitbot과 나란히 즐기는 미니게임 4개. 그중 2개는 여기서 바로 해 보세요."],
    "g.memory": ["Memory", "Memória", "Memoria", "メモリー", "记忆", "기억력"],
    "g.ttt": ["Tic-tac-toe", "Jogo da velha", "Tres en raya", "まるばつ", "井字棋", "틱택토"],
    "g.fishing": ["Fishing", "Pescaria", "Pesca", "つり", "钓鱼", "낚시"],
    "g.catch": ["Catch", "Pegue", "Atrapa", "キャッチ", "接零食", "받기"],
    "g.here": ["play here", "jogue aqui", "juega aquí", "ここで遊ぶ", "在这里玩", "여기서 하기"],
    "g.app": ["in the app", "no app", "en la app", "アプリで", "在应用中", "앱에서"],
    "t.ttt": ["TIC-TAC-TOE", "JOGO DA VELHA", "TRES EN RAYA", "まるばつ", "井字棋", "틱택토"],
    "t.memory": ["MEMORY", "MEMÓRIA", "MEMORIA", "メモリー", "记忆", "기억력"],
    "t.fishing": ["FISHING", "PESCARIA", "PESCA", "つり", "钓鱼", "낚시"],
    "t.catch": ["CATCH", "PEGUE", "ATRAPA", "キャッチ", "接零食", "받기"],
    again: ["Play again", "Jogar de novo", "Jugar otra vez", "もう一度", "再玩一次", "다시 하기"],
    getapp: ["Get the app", "Baixe o app", "Consigue la app", "アプリを入手", "获取应用", "앱 받기"],
    score: ["You {0} · Pixel {1}", "Você {0} · Pixel {1}", "Tú {0} · Pixel {1}", "あなた {0} · Pixel {1}", "你 {0} · Pixel {1}", "나 {0} · Pixel {1}"],
    "mem.watch": ["Round {0} · watch…", "Rodada {0} · observe…", "Ronda {0} · mira…", "ラウンド{0} · よく見て…", "第{0}轮 · 看好…", "{0}라운드 · 잘 봐…"],
    "mem.turn": ["Round {0} · your turn", "Rodada {0} · sua vez", "Ronda {0} · tu turno", "ラウンド{0} · あなたの番", "第{0}轮 · 轮到你", "{0}라운드 · 당신 차례"],
    "mem.best": ["Round {0} · best {1}", "Rodada {0} · recorde {1}", "Ronda {0} · récord {1}", "ラウンド{0} · ベスト {1}", "第{0}轮 · 最佳 {1}", "{0}라운드 · 최고 {1}"],
    "yours.ghost": ["YOURS", "SEU", "TUYO", "じぶん流", "专属", "나만의"],
    "yours.h": ["Make it<br>yours", "Deixe<br>do seu jeito", "Hazlo<br>tuyo", "じぶん流に<br>しよう", "打造<br>专属于你", "나만의<br>스타일로"],
    "yours.p": ["Four races, each with its own favourite food and drink. Skins, shaders, toys, ornaments and island biomes in the Shop, and seasons with their own weather.",
      "Quatro raças, cada uma com sua comida e bebida favoritas. Skins, efeitos, brinquedos, enfeites e biomas de ilha na Loja, e estações com clima próprio.",
      "Cuatro razas, cada una con su comida y bebida favoritas. Aspectos, efectos, juguetes, adornos y biomas de isla en la Tienda, y estaciones con su propio clima.",
      "4つの種族、それぞれに好きな食べものと飲みもの。ショップにはスキン、エフェクト、おもちゃ、かざり、島のバイオーム。季節ごとに天気も変わります。",
      "四个种族，各有最爱的食物和饮料。商店里有皮肤、特效、玩具、装饰和岛屿生态，还有拥有自己天气的季节。",
      "4가지 종족, 각자 좋아하는 음식과 음료가 있어요. 상점에는 스킨, 효과, 장난감, 장식, 섬 바이옴이 있고, 계절마다 날씨도 달라요."],
    "yours.click": ["click a Bitbot to change its look", "clique num Bitbot para mudar o visual", "haz clic en un Bitbot para cambiar su aspecto", "Bitbotをクリックして見た目を変えよう", "点击Bitbot换个造型", "Bitbot을 클릭해 모습을 바꿔 보세요"],
    "get.ghost": ["GET YOURS", "GARANTA O SEU", "CONSIGUE EL TUYO", "手に入れよう", "领取你的", "지금 받기"],
    "get.h": ["Get yours", "Garanta o seu", "Consigue el tuyo", "手に入れよう", "领取你的", "지금 받기"],
    video: ["Play the trailer", "Ver o trailer", "Ver el tráiler", "トレーラーを再生", "播放预告片", "트레일러 재생"],
    "soon.big": ["COMING SOON", "EM BREVE", "PRÓXIMAMENTE", "近日公開", "即将推出", "곧 만나요"],
    "soon.where": ["for desktop and phone", "para desktop e celular", "para escritorio y móvil", "デスクトップとスマホで", "电脑与手机", "데스크톱과 휴대폰"],
    news: ["News", "Novidades", "Novedades", "ニュース", "新闻", "소식"],
    privacy: ["Privacy", "Privacidade", "Privacidad", "プライバシー", "隐私", "개인정보"],
    support: ["Support", "Suporte", "Soporte", "サポート", "支持", "지원"],
    terms: ["Terms", "Termos", "Términos", "利用規約", "条款", "약관"],
    "snd.on": ["Sound on", "Som ligado", "Sonido activado", "サウンドオン", "声音开", "소리 켬"],
    "snd.off": ["Sound off", "Som desligado", "Sonido desactivado", "サウンドオフ", "声音关", "소리 끔"],
  };
  const pick = () => {
    const q = new URLSearchParams(location.search).get("lang");
    if (q && LANGS.includes(q)) return q;
    try { const m = localStorage.getItem("bitotchi-lang"); if (LANGS.includes(m)) return m; } catch (e) {}   // picked before
    for (const l of navigator.languages || [navigator.language || "en"]) {
      const c = String(l).toLowerCase().split("-")[0];
      if (LANGS.includes(c)) return c;
    }
    return "en";
  };
  let lang = pick(), col = LANGS.indexOf(lang);
  window.LANG = lang;
  window.TX = (k, ...a) => (S[k] ? S[k][col] || S[k][0] : k).replace(/\{(\d)\}/g, (_, i) => a[i]);
  const apply = () => {
    document.documentElement.lang = { zh: "zh-Hans", pt: "pt-BR" }[lang] || lang;
    const b = document.getElementById("langBtn"); if (b) b.textContent = lang.toUpperCase();
    document.querySelectorAll("#langList [data-lang]").forEach((li) => li.setAttribute("aria-selected", li.dataset.lang === lang));
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.innerHTML = TX(el.dataset.i18n); });
    document.title = TX("title");
    const d = document.querySelector('meta[name="description"]'); if (d) d.content = TX("desc");
  };
  // the top bar's language button: pick one, the page switches at once and remembers it
  window.setLang = (l) => {
    if (!LANGS.includes(l)) return;
    lang = l; col = LANGS.indexOf(l); window.LANG = l;
    try { localStorage.setItem("bitotchi-lang", l); } catch (e) {}
    apply();
    dispatchEvent(new Event("langchange"));
  };
  const menu = () => {
    const b = document.getElementById("langBtn"), list = document.getElementById("langList");
    if (!b || !list) return;
    const show = (on) => { list.hidden = !on; b.setAttribute("aria-expanded", on); };
    b.addEventListener("click", (e) => { e.stopPropagation(); show(list.hidden); });
    list.addEventListener("click", (e) => { const li = e.target.closest("[data-lang]"); if (li) { setLang(li.dataset.lang); show(false); } });
    addEventListener("click", () => show(false));
    addEventListener("keydown", (e) => { if (e.key === "Escape") show(false); });
  };
  const start = () => { apply(); menu(); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
