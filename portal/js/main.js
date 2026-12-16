// 言語切り替え + データ描画 (v2)
(function () {
  const UI = {
    ja: {
      siteTitle: "革新的ロボット学習と認知発達研究専門委員会",
      siteSubtitle: "Technical Committee on Innovative Robot Learning and Cognitive Development",
      navAbout: "委員会について",
      navMembers: "大学・企業紹介",
      navEvents: "イベント",
      navVideos: "動画",
      navContact: "お問い合わせ",
      heroEyebrow: "Robot Learning / Cognitive Development / Physical AI",
      heroTitle: "ロボット学習と認知発達研究の\n未来をひらくコミュニティ",
      heroLead: "本専門委員会は、模倣学習・強化学習・Physical AI を軸に、国内外の大学・研究機関・企業をつなぐ研究コミュニティです。分野横断的な交流を通じて、次世代の知能ロボティクス研究を推進します。",
      kwImitation: "模倣学習",
      kwRL: "強化学習",
      kwPhysicalAI: "Physical AI",
      kwCogDev: "認知発達ロボティクス",
      aboutTitle: "研究委員会概要",
      aboutText: "当研究委員会は、ロボット学習および認知発達に関する革新的な研究を推進しています。企業協業可能な開かれた場を提供し、ロボットの知能システムの進化と未来社会への貢献を目指します。",
      aboutActivities: "委員会活動内容",
      aboutPoint1: "革新的ロボット学習と認知発達研究に関する発表者を招待したセミナー(年2回予定)",
      aboutPoint2: "企業主催のコンペティション",
      aboutPoint3: "作成したコミュニティメディアへのアクセス(AI・ロボティクス)",
      contactTitle: "お問い合わせ",
      contactText: "詳細については下記までお問い合わせください。",
      contactPerson: "有木 由香",
      membersTitle: "大学・企業紹介",
      membersNote: "本委員会に参画する大学・研究機関・企業と所属委員、および関連する学生団体を紹介します。",
      filterAll: "すべて",
      filterDomestic: "国内大学・研究機関",
      filterOverseas: "海外大学",
      filterCompany: "企業",
      filterOrg: "団体・コンソーシアム",
      filterStudent: "学生団体",
      eventsTitle: "イベント紹介",
      eventFormat: "開催形式",
      eventVenue: "会場",
      eventAudience: "参加対象者",
      eventGallery: "当日の様子",
      eventProgram: "プログラム内容",
      eventSchedule: "タイムスケジュール",
      eventSpeakers: "登壇者",
      eventOrganizer: "主催・共催",
      eventContact: "お問い合わせ",
      eventRegister: "参加申込フォーム",
      eventFlyer: "チラシ(PDF)",
      eventsEmpty: "現在ご案内できるイベントはありません。",
      heroEventLabel: "最新イベント",
      heroEventMore: "詳細を見る →",
      videosTitle: "ピックアップ動画",
      videosNote: "委員会活動や関連研究の動画を紹介します。",
      footerCopy: "© 2026 革新的ロボット学習と認知発達研究専門委員会",
      tagDomestic: "国内大学・研究機関",
      tagOverseas: "海外大学",
      tagCompany: "企業",
      tagOrg: "団体・コンソーシアム",
      tagStudent: "学生団体",
      visitSite: "公式サイトへ",
      eventDetail: "詳細",
      videoPlaceholder: "動画準備中",
      roleChair: "委員長",
      roleVice: "副委員長",
      roleChiefSecretary: "幹事長",
      roleSecretary: "幹事",
      roleMember: "委員",
      personalSite: "個人サイト・研究者情報"
    },
    en: {
      siteTitle: "Technical Committee on Innovative Robot Learning and Cognitive Development",
      siteSubtitle: "革新的ロボット学習と認知発達研究専門委員会",
      navAbout: "About",
      navMembers: "Universities & Companies",
      navEvents: "Events",
      navVideos: "Videos",
      navContact: "Contact",
      heroEyebrow: "Robot Learning / Cognitive Development / Physical AI",
      heroTitle: "A Community Shaping the Future of Robot Learning and Cognitive Development",
      heroLead: "This technical committee is a research community connecting universities, research institutes, and companies in Japan and abroad, centered on imitation learning, reinforcement learning, and Physical AI. Through cross-disciplinary exchange, we advance next-generation intelligent robotics research.",
      kwImitation: "Imitation Learning",
      kwRL: "Reinforcement Learning",
      kwPhysicalAI: "Physical AI",
      kwCogDev: "Cognitive Developmental Robotics",
      aboutTitle: "Committee Overview",
      aboutText: "This technical committee advances innovative research on robot learning and cognitive development. By providing an open forum where collaboration with industry is possible, we aim to advance robot intelligence systems and contribute to the society of the future.",
      aboutActivities: "Committee Activities",
      aboutPoint1: "Seminars with invited speakers on innovative robot learning and cognitive development (twice a year)",
      aboutPoint2: "Competitions hosted by member companies",
      aboutPoint3: "Access to the community media we produce (AI & robotics)",
      contactTitle: "Contact",
      contactText: "For further details, please contact us at the address below.",
      contactPerson: "Yuka Ariki",
      membersTitle: "Universities & Companies",
      membersNote: "Participating universities, research institutes and companies with their committee members, plus related student organizations.",
      filterAll: "All",
      filterDomestic: "Japanese Universities & Institutes",
      filterOverseas: "Overseas Universities",
      filterCompany: "Companies",
      filterOrg: "Associations & Consortia",
      filterStudent: "Student Organizations",
      eventsTitle: "Events",
      eventFormat: "Format",
      eventVenue: "Venue",
      eventAudience: "Who can attend",
      eventGallery: "Event Photos",
      eventProgram: "Program",
      eventSchedule: "Timetable",
      eventSpeakers: "Speakers",
      eventOrganizer: "Organizers",
      eventContact: "Contact",
      eventRegister: "Registration Form",
      eventFlyer: "Flyer (PDF)",
      eventsEmpty: "No events are scheduled at the moment.",
      videosTitle: "Featured Videos",
      videosNote: "Videos from committee activities and related research.",
      footerCopy: "© 2026 Technical Committee on Innovative Robot Learning and Cognitive Development",
      tagDomestic: "Japanese University / Institute",
      tagOverseas: "Overseas University",
      tagCompany: "Company",
      tagOrg: "Association / Consortium",
      tagStudent: "Student Organization",
      visitSite: "Official Site",
      eventDetail: "Details",
      videoPlaceholder: "Coming soon",
      roleChair: "Chair",
      roleVice: "Vice Chair",
      roleChiefSecretary: "Chief Secretary",
      roleSecretary: "Secretary",
      roleMember: "Member",
      personalSite: "Personal page"
    }
  };

  const CATEGORY_TAG = {
    "domestic-univ": "tagDomestic",
    "overseas-univ": "tagOverseas",
    "company": "tagCompany",
    "org": "tagOrg",
    "student": "tagStudent"
  };

  const ROLE_LABEL = {
    chair: "roleChair",
    vice: "roleVice",
    chiefsecretary: "roleChiefSecretary",
    secretary: "roleSecretary",
    member: "roleMember"
  };

  const data = window.PORTAL_DATA;
  let lang = localStorage.getItem("portal-lang") || "ja";
  let activeFilter = "all";

  function t(key) { return UI[lang][key] || key; }

  function applyStaticText() {
    document.documentElement.lang = lang;
    // トップページと検索結果で区別できるよう「ポータルサイト」を付ける
    document.title = (lang === "en" ? "Portal | " : "ポータルサイト | ") + t("siteTitle");
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll(".lang-opt").forEach(function (el) {
      el.classList.toggle("active", el.dataset.lang === lang);
    });
  }

  function renderMembers() {
    const grid = document.getElementById("member-grid");
    grid.innerHTML = "";
    data.members
      .filter(function (m) { return activeFilter === "all" || m.category === activeFilter; })
      .forEach(function (m) {
        const card = document.createElement("article");
        card.className = "member-card";
        if (m.category === "company") card.classList.add("cat-company");
        if (m.category === "org") card.classList.add("cat-org");
        if (m.category === "student") card.classList.add("cat-student");

        const tag = document.createElement("span");
        tag.className = "member-tag";
        tag.textContent = t(CATEGORY_TAG[m.category]);

        const name = document.createElement("h3");
        name.className = "member-name";
        name.textContent = m.name[lang];

        card.append(tag, name);

        // labs: [{name, url}] の配列。旧形式 lab/labUrl も1件の labs として扱う
        const labs = m.labs || ((m.lab && m.lab[lang]) ? [{ name: m.lab, url: m.labUrl }] : []);
        if (labs.length) {
          const lab = document.createElement("p");
          lab.className = "member-lab";
          labs.forEach(function (l, i) {
            if (i > 0) lab.appendChild(document.createElement("br"));
            if (l.url) {
              const labLink = document.createElement("a");
              labLink.className = "lab-link";
              labLink.href = l.url;
              labLink.target = "_blank";
              labLink.rel = "noopener noreferrer";
              labLink.textContent = l.name[lang];
              lab.appendChild(labLink);
            } else {
              lab.appendChild(document.createTextNode(l.name[lang]));
            }
          });
          card.appendChild(lab);
        }

        // 説明文(学生団体など、委員名を並べないカード向け)
        if (m.desc && m.desc[lang]) {
          const desc = document.createElement("p");
          desc.className = "member-desc";
          desc.textContent = m.desc[lang];
          card.appendChild(desc);
        }

        const list = document.createElement("ul");
        list.className = "people-list";
        (m.people || []).forEach(function (p) {
          const li = document.createElement("li");

          const badge = document.createElement("span");
          badge.className = "role-badge role-" + p.role;
          badge.textContent = t(ROLE_LABEL[p.role]);

          // 個人サイトがあれば氏名をリンクにする
          const pname = document.createElement(p.url ? "a" : "span");
          pname.className = "person-name";
          if (p.url) {
            pname.href = p.url;
            pname.target = "_blank";
            pname.rel = "noopener noreferrer";
            pname.title = t("personalSite");
          }
          pname.textContent = p.name[lang];

          li.append(badge, pname);
          list.appendChild(li);
        });
        card.appendChild(list);

        if (m.url) {
          const link = document.createElement("a");
          link.className = "member-link";
          link.href = m.url;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = t("visitSite") + " →";
          card.appendChild(link);
        }

        grid.appendChild(card);
      });
  }

  function formatDate(iso) {
    const d = new Date(iso + "T00:00:00");
    if (lang === "ja") {
      return d.getFullYear() + "年" + (d.getMonth() + 1) + "月" + d.getDate() + "日";
    }
    return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  }

  // 小さなヘルパー: 見出し付きブロックを作る
  function block(titleKey) {
    const wrap = document.createElement("div");
    wrap.className = "event-block";
    const h = document.createElement("h4");
    h.className = "event-block-title";
    h.textContent = t(titleKey);
    wrap.appendChild(h);
    return wrap;
  }

  function renderEvents() {
    const list = document.getElementById("event-list");
    list.innerHTML = "";

    if (!data.events.length) {
      const empty = document.createElement("p");
      empty.className = "event-empty";
      empty.textContent = t("eventsEmpty");
      list.appendChild(empty);
      return;
    }

    data.events.forEach(function (ev) {
      const card = document.createElement("article");
      card.className = "event-card";

      // --- ヘッダー(日時・タイトル・写真) ---
      const head = document.createElement("div");
      head.className = "event-head";

      const headText = document.createElement("div");

      const when = document.createElement("p");
      when.className = "event-when";
      when.textContent = formatDate(ev.date) + (ev.time ? "  " + ev.time[lang] : "");
      headText.appendChild(when);

      if (ev.lead && ev.lead[lang]) {
        const lead = document.createElement("p");
        lead.className = "event-lead";
        lead.textContent = ev.lead[lang];
        headText.appendChild(lead);
      }

      const title = document.createElement("h3");
      title.className = "event-title";
      title.textContent = ev.title[lang];
      headText.appendChild(title);

      if (ev.badge && ev.badge[lang]) {
        const badge = document.createElement("span");
        badge.className = "event-badge" + (ev.status === "past" ? " event-badge-past" : "");
        badge.textContent = ev.badge[lang];
        headText.appendChild(badge);
      }

      if (ev.summary && ev.summary[lang]) {
        const summary = document.createElement("p");
        summary.className = "event-summary";
        summary.textContent = ev.summary[lang];
        headText.appendChild(summary);
      }

      head.appendChild(headText);

      card.appendChild(head);

      // --- 当日の様子(会場ごとの写真) ---
      if (ev.gallery && ev.gallery.length) {
        const wrap = block("eventGallery");
        const grid = document.createElement("div");
        grid.className = "event-gallery";
        ev.gallery.forEach(function (g) {
          const figure = document.createElement("figure");
          figure.className = "event-figure";
          const img = document.createElement("img");
          img.className = "event-photo";
          img.src = g.src;
          img.alt = (g.caption && g.caption[lang]) || ev.title[lang];
          img.loading = "lazy";
          figure.appendChild(img);
          if (g.caption && g.caption[lang]) {
            const cap = document.createElement("figcaption");
            cap.textContent = g.caption[lang];
            figure.appendChild(cap);
          }
          grid.appendChild(figure);
        });
        wrap.appendChild(grid);
        card.appendChild(wrap);
      }

      // --- 開催形式・会場・参加対象 ---
      const facts = document.createElement("dl");
      facts.className = "event-facts";

      function fact(labelKey, valueNode) {
        const dt = document.createElement("dt");
        dt.textContent = t(labelKey);
        const dd = document.createElement("dd");
        dd.appendChild(valueNode);
        facts.append(dt, dd);
      }

      if (ev.format) fact("eventFormat", document.createTextNode(ev.format[lang]));

      if (ev.venues && ev.venues.length) {
        const ul = document.createElement("ul");
        ul.className = "event-venues";
        ev.venues.forEach(function (v) {
          const li = document.createElement("li");
          li.textContent = v[lang];
          ul.appendChild(li);
        });
        fact("eventVenue", ul);
      }

      if (ev.audience) fact("eventAudience", document.createTextNode(ev.audience[lang]));
      if (facts.children.length) card.appendChild(facts);

      // --- プログラム内容 ---
      if (ev.program && ev.program.length) {
        const wrap = block("eventProgram");
        const ol = document.createElement("ol");
        ol.className = "event-program";
        ev.program.forEach(function (p) {
          const li = document.createElement("li");
          const t1 = document.createElement("strong");
          t1.textContent = p.title[lang];
          const d1 = document.createElement("p");
          d1.textContent = p.desc[lang];
          li.append(t1, d1);
          ol.appendChild(li);
        });
        wrap.appendChild(ol);
        card.appendChild(wrap);
      }

      // --- タイムスケジュール ---
      if (ev.schedule && ev.schedule.length) {
        const wrap = block("eventSchedule");
        const cols = document.createElement("div");
        cols.className = "event-schedule";
        ev.schedule.forEach(function (part) {
          const col = document.createElement("div");
          const ph = document.createElement("h5");
          ph.className = "event-part";
          ph.textContent = part.part[lang];
          col.appendChild(ph);
          part.items.forEach(function (it) {
            const row = document.createElement("div");
            row.className = "event-slot";
            const tm = document.createElement("span");
            tm.className = "event-slot-time";
            tm.textContent = it.time;
            const lb = document.createElement("span");
            lb.textContent = it.label[lang];
            row.append(tm, lb);
            col.appendChild(row);
          });
          cols.appendChild(col);
        });
        wrap.appendChild(cols);
        if (ev.scheduleNote && ev.scheduleNote[lang]) {
          const note = document.createElement("p");
          note.className = "event-note";
          note.textContent = ev.scheduleNote[lang];
          wrap.appendChild(note);
        }
        card.appendChild(wrap);
      }

      // --- 登壇者 ---
      if (ev.speakers && ev.speakers.length) {
        const wrap = block("eventSpeakers");
        const grid = document.createElement("div");
        grid.className = "speaker-grid";
        ev.speakers.forEach(function (s) {
          const box = document.createElement("div");
          box.className = "speaker";

          const nm = document.createElement(s.url ? "a" : "p");
          nm.className = "speaker-name";
          if (s.url) {
            nm.href = s.url;
            nm.target = "_blank";
            nm.rel = "noopener noreferrer";
          }
          nm.textContent = s.name[lang];

          const af = document.createElement("p");
          af.className = "speaker-affil";
          af.textContent = s.affil[lang];

          box.append(nm, af);

          if (s.topic && s.topic[lang]) {
            const tp = document.createElement("p");
            tp.className = "speaker-topic";
            tp.textContent = s.topic[lang];
            box.appendChild(tp);
          }
          grid.appendChild(box);
        });
        wrap.appendChild(grid);
        card.appendChild(wrap);
      }

      // --- 主催・共催 ---
      if (ev.organizers && ev.organizers.length) {
        const wrap = block("eventOrganizer");
        const ul = document.createElement("ul");
        ul.className = "event-organizers";
        ev.organizers.forEach(function (o) {
          const li = document.createElement("li");
          const r = document.createElement("span");
          r.className = "organizer-role";
          r.textContent = o.role[lang];
          li.append(r, document.createTextNode(o.body[lang]));
          ul.appendChild(li);
        });
        wrap.appendChild(ul);
        card.appendChild(wrap);
      }

      // --- 申込ボタン・チラシ・問い合わせ ---
      const actions = document.createElement("div");
      actions.className = "event-actions";

      if (ev.url && ev.url !== "#") {
        const reg = document.createElement("a");
        reg.className = "event-cta";
        reg.href = ev.url;
        reg.target = "_blank";
        reg.rel = "noopener noreferrer";
        reg.textContent = (ev.linkLabel ? ev.linkLabel[lang] : t("eventRegister")) + " →";
        actions.appendChild(reg);
      }

      if (ev.flyer) {
        const fl = document.createElement("a");
        fl.className = "event-sub-cta";
        fl.href = ev.flyer;
        fl.target = "_blank";
        fl.rel = "noopener noreferrer";
        fl.textContent = t("eventFlyer");
        actions.appendChild(fl);
      }

      if (actions.children.length) card.appendChild(actions);

      if (ev.deadline && ev.deadline[lang]) {
        const dl = document.createElement("p");
        dl.className = "event-deadline";
        dl.textContent = ev.deadline[lang];
        card.appendChild(dl);
      }

      if (ev.contact) {
        const ct = document.createElement("p");
        ct.className = "event-contact";
        ct.textContent = t("eventContact") + ": ";
        const a = document.createElement("a");
        a.href = "mailto:" + ev.contact;
        a.textContent = ev.contact;
        ct.appendChild(a);
        card.appendChild(ct);
      }

      list.appendChild(card);
    });
  }

  function renderVideos() {
    const grid = document.getElementById("video-grid");
    grid.innerHTML = "";
    data.videos.forEach(function (v) {
      const card = document.createElement("div");
      card.className = "video-card";

      const frame = document.createElement("div");
      frame.className = "video-frame";

      if (v.youtubeId) {
        const iframe = document.createElement("iframe");
        iframe.src = "https://www.youtube-nocookie.com/embed/" + v.youtubeId;
        iframe.title = v.title[lang];
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;
        iframe.loading = "lazy";
        frame.appendChild(iframe);
      } else {
        const ph = document.createElement("div");
        ph.className = "video-placeholder";
        ph.textContent = t("videoPlaceholder");
        frame.appendChild(ph);
      }

      const caption = document.createElement("div");
      caption.className = "video-caption";
      caption.textContent = v.title[lang];
      if (v.note && v.note[lang]) {
        const small = document.createElement("small");
        small.textContent = v.note[lang];
        caption.appendChild(small);
      }

      card.append(frame, caption);
      grid.appendChild(card);
    });
  }


  // ヒーロー右側の最新イベント枠(events配列の先頭を表示)
  function renderHeroEvent() {
    const box = document.getElementById("hero-event");
    if (!box) return;
    const ev = data.events && data.events[0];
    if (!ev) { box.hidden = true; return; }
    box.hidden = false;
    box.innerHTML = "";

    const label = document.createElement("p");
    label.className = "hero-event-label";
    label.textContent = t("heroEventLabel");

    const when = document.createElement("p");
    when.className = "hero-event-when";
    when.textContent = formatDate(ev.date) + (ev.time ? "  " + ev.time[lang] : "");

    const title = document.createElement("p");
    title.className = "hero-event-title";
    title.textContent = ev.title[lang];

    box.append(label, when, title);

    if (ev.badge && ev.badge[lang]) {
      const badge = document.createElement("span");
      badge.className = "hero-event-badge" + (ev.status === "past" ? " hero-event-badge-past" : "");
      badge.textContent = ev.badge[lang];
      box.appendChild(badge);
    }

    const more = document.createElement("p");
    more.className = "hero-event-more";
    more.textContent = t("heroEventMore");
    box.appendChild(more);
  }

  function renderAll() {
    applyStaticText();
    renderHeroEvent();
    renderMembers();
    renderEvents();
    renderVideos();
  }

  document.getElementById("lang-toggle").addEventListener("click", function () {
    lang = lang === "ja" ? "en" : "ja";
    localStorage.setItem("portal-lang", lang);
    renderAll();
  });

  document.getElementById("member-filter").addEventListener("click", function (e) {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    document.querySelectorAll(".filter-btn").forEach(function (b) {
      b.classList.toggle("active", b === btn);
    });
    renderMembers();
  });

  renderAll();
})();
