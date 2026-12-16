// ============================================================
// ポータルサイト v2 掲載データ
//
// members : 所属機関ごとのカード
//   category : "domestic-univ"(国内大学・研究機関)
//              "overseas-univ"(海外大学)
//              "company"(企業)
//   name     : 機関名(日/英)
//   lab      : 研究室・部門名(日/英)  ※空欄なら非表示
//   labUrl   : 研究室サイト ※入れると研究室名がリンクになる。空欄ならただの文字
//   people   : 委員の氏名・役職・個人サイト [{ name, role, url }]
//              role は "chair"(委員長) / "vice"(副委員長)
//                      "secretary"(幹事) / "member"(委員)
//              url を入れると氏名がリンクになる(空欄ならリンクなし)
//   url      : 大学・企業の公式HP → カード下部の「公式サイトへ」ボタン
//
// 掲載順は下記の配列順にそのまま表示されます
// (早稲田→京都→東京→…→海外→企業)
//
// events  : イベント情報(date は "YYYY-MM-DD")
// videos  : YouTube動画ID(watch?v= 以降の11文字)。空なら「準備中」表示
// ============================================================

window.PORTAL_DATA = {
  members: [
    // ---------- 国内大学・研究機関 ----------
    {
      category: "domestic-univ",
      name: { ja: "早稲田大学", en: "Waseda University" },
      lab: {
        ja: "基幹理工学部 表現工学科 尾形研究室",
        en: "Ogata Laboratory, School of Fundamental Science and Engineering"
      },
      labUrl: "https://ogata-lab.jp/",
      people: [
        { name: { ja: "尾形 哲也", en: "Tetsuya Ogata" }, role: "chair", url: "https://ogata-lab.jp/ja/" },
        { name: { ja: "船橋 賢", en: "Satoshi Funabashi" }, role: "member", url: "https://sites.google.com/site/bashifunabashi/home" }
      ],
      url: "https://www.waseda.jp/"
    },
    {
      category: "domestic-univ",
      name: { ja: "京都大学", en: "Kyoto University" },
      labs: [
        { name: { ja: "大学院情報学研究科 谷口研究室(記号創発システム分野)", en: "Taniguchi Lab (Symbol Emergence Systems), Graduate School of Informatics" }, url: "https://www.tanichu.com/" },
        { name: { ja: "ヒューマンロボットインタラクション研究室(神田研究室)", en: "Human-Robot Interaction Laboratory (Kanda Lab)" }, url: "https://www.robot.soc.i.kyoto-u.ac.jp/" },
        { name: { ja: "学習機械分野(森本研究室)", en: "Learning Machines Group (Morimoto Lab)" }, url: "https://lm.sys.i.kyoto-u.ac.jp/" }
      ],
      people: [
        { name: { ja: "谷口 忠大", en: "Tadahiro Taniguchi" }, role: "vice", url: "https://www.tanichu.com/" },
        { name: { ja: "長野 匡隼", en: "Masatoshi Nagano" }, role: "secretary", url: "https://sites.google.com/view/nagano-lab/work-jp" },
        { name: { ja: "神田 崇行", en: "Takayuki Kanda" }, role: "member", url: "https://www.robot.soc.i.kyoto-u.ac.jp/" },
        { name: { ja: "森本 淳", en: "Jun Morimoto" }, role: "member", url: "https://lm.sys.i.kyoto-u.ac.jp/" },
        { name: { ja: "山森 聡", en: "Satoshi Yamamori" }, role: "member", url: "https://syamamori.github.io/" }
      ],
      url: "https://www.kyoto-u.ac.jp/"
    },
    {
      category: "domestic-univ",
      name: { ja: "東京大学", en: "The University of Tokyo" },
      labs: [
        { name: { ja: "情報システム工学研究室(JSK)", en: "JSK Robotics Laboratory" }, url: "http://www.jsk.t.u-tokyo.ac.jp/" },
        { name: { ja: "松尾・岩澤研究室", en: "Matsuo-Iwasawa Laboratory" }, url: "https://weblab.t.u-tokyo.ac.jp/" }
      ],
      people: [
        { name: { ja: "河原塚 健人", en: "Kento Kawaharazuka" }, role: "member", url: "https://haraduka.github.io/" },
        { name: { ja: "松嶋 達也", en: "Tatsuya Matsushima" }, role: "member", url: "https://weblab.t.u-tokyo.ac.jp/member/tatsuya-matsushima/" }
      ],
      url: "https://www.u-tokyo.ac.jp/"
    },
    {
      category: "domestic-univ",
      name: { ja: "大阪大学", en: "Osaka University" },
      labs: [
        { name: { ja: "大学院基礎工学研究科 石黒研究室", en: "Ishiguro Lab, Graduate School of Engineering Science" }, url: "https://www.irl.sys.es.osaka-u.ac.jp/" },
        { name: { ja: "大学院基礎工学研究科 吉川研究室", en: "Yoshikawa Lab, Graduate School of Engineering Science" }, url: "https://soro.sys.es.osaka-u.ac.jp/" },
        { name: { ja: "大学院基礎工学研究科 原田研究室", en: "Harada Lab, Graduate School of Engineering Science" }, url: "https://www.roboticmanipulation.org/" },
        { name: { ja: "大学院基礎工学研究科 吉野研究室", en: "Yoshino Lab, Graduate School of Engineering Science" }, url: "https://www.dis.sys.es.osaka-u.ac.jp/" },
        { name: { ja: "D3センター", en: "D3 Center" }, url: "https://www.d3c.osaka-u.ac.jp/" }
      ],
      people: [
        { name: { ja: "宮澤 和貴", en: "Kazuki Miyazawa" }, role: "secretary", url: "https://researchmap.jp/kazukimiyazawa" },
        { name: { ja: "原田 研介", en: "Kensuke Harada" }, role: "member", url: "https://www.roboticmanipulation.org/" },
        { name: { ja: "堀井 隆斗", en: "Takato Horii" }, role: "member", url: "https://www.takatohorii.jp/" },
        { name: { ja: "八木 聡明", en: "Satoshi Yagi" }, role: "member", url: "https://researchmap.jp/yagisatoshi" },
        { name: { ja: "吉野 幸一郎", en: "Koichiro Yoshino" }, role: "member", url: "https://pomdp.net/index_ja.html" },
        { name: { ja: "Erhan Oztop", en: "Erhan Oztop" }, role: "member", url: "https://www.ozyegin.edu.tr/en/faculty/erhanoztop" }
      ],
      url: "https://www.osaka-u.ac.jp/"
    },
    {
      category: "domestic-univ",
      name: { ja: "慶應義塾大学", en: "Keio University" },
      labs: [
        { name: { ja: "理工学部 杉浦孔明研究室(SMILab)", en: "Sugiura Lab (SMILab), Faculty of Science and Technology" }, url: "https://smilab.org/" },
        { name: { ja: "理工学部 野崎研究室", en: "Nozaki Lab, Faculty of Science and Technology" }, url: "https://nozaki-lab.jp/" },
        { name: { ja: "理工学部 村田研究室", en: "Murata Lab, Faculty of Science and Technology" }, url: "https://murata-lab.jp/" }
      ],
      people: [
        { name: { ja: "杉浦 孔明", en: "Komei Sugiura" }, role: "member", url: "https://komeisugiura.jp/" },
        { name: { ja: "野崎 貴裕", en: "Takahiro Nozaki" }, role: "member", url: "https://nozaki-lab.jp/" },
        { name: { ja: "村田 真悟", en: "Shingo Murata" }, role: "member", url: "https://murata-lab.jp/" }
      ],
      url: "https://www.keio.ac.jp/"
    },
    {
      category: "domestic-univ",
      name: { ja: "立命館大学", en: "Ritsumeikan University" },
      lab: {
        ja: "情報理工学部 エマージェントシステム研究室",
        en: "Emergent Systems Laboratory, College of Information Science and Engineering"
      },
      labUrl: "http://www.em.ci.ritsumei.ac.jp/",
      people: [
        { name: { ja: "長谷川 翔一", en: "Shoichi Hasegawa" }, role: "secretary", url: "https://shoichihasegawa.github.io/" }
      ],
      url: "https://www.ritsumei.ac.jp/"
    },
    {
      category: "domestic-univ",
      name: { ja: "九州工業大学", en: "Kyushu Institute of Technology" },
      lab: { ja: "", en: "" },
      labUrl: "",
      people: [
        { name: { ja: "谷口 彰", en: "Akira Taniguchi" }, role: "member", url: "https://sites.google.com/site/ataniguchi0403/" }
      ],
      url: "https://www.kyutech.ac.jp/"
    },
    {
      category: "domestic-univ",
      name: { ja: "東北大学", en: "Tohoku University" },
      labs: [
        { name: { ja: "タフ・サイバーフィジカルAI研究センター / ロボットシステム講座", en: "Tough Cyberphysical AI Research Center / Robotic Systems Lab" }, url: "https://www.rs.mech.tohoku.ac.jp/" },
        { name: { ja: "大学院情報科学研究科 金崎研究室", en: "Kanezaki Lab, Graduate School of Information Sciences" }, url: "https://www.is.tohoku.ac.jp/jp/laboratory/list_dept/b18.html" }
      ],
      people: [
        { name: { ja: "岡田 佳都", en: "Yoshito Okada" }, role: "member", url: "https://researchmap.jp/7000019098" },
        { name: { ja: "金崎 朝子", en: "Asako Kanezaki" }, role: "member", url: "https://kanezaki.github.io/index_jp.html" },
        { name: { ja: "山﨑 公俊", en: "Kimitoshi Yamazaki" }, role: "member", url: "https://www.rs.mech.tohoku.ac.jp/" }
      ],
      url: "https://www.tohoku.ac.jp/"
    },
    {
      category: "domestic-univ",
      name: { ja: "筑波大学", en: "University of Tsukuba" },
      lab: {
        ja: "システム情報系 モーションコントロール研究室",
        en: "Motion Control Laboratory, Faculty of Engineering, Information and Systems"
      },
      labUrl: "https://mclab.iit.tsukuba.ac.jp/",
      people: [
        { name: { ja: "境野 翔", en: "Sho Sakaino" }, role: "member", url: "https://mclab.iit.tsukuba.ac.jp/" }
      ],
      url: "https://www.tsukuba.ac.jp/"
    },
    {
      category: "domestic-univ",
      name: { ja: "奈良先端科学技術大学院大学", en: "NAIST" },
      lab: {
        ja: "先端科学技術研究科 ロボットラーニング研究室",
        en: "Robot Learning Laboratory, Division of Information Science"
      },
      labUrl: "https://sites.google.com/view/naist-robot-learning-jp",
      people: [
        { name: { ja: "松原 崇充", en: "Takamitsu Matsubara" }, role: "member", url: "https://sites.google.com/view/naist-robot-learning-jp" }
      ],
      url: "https://www.naist.jp/"
    },
    {
      category: "domestic-univ",
      name: { ja: "埼玉大学", en: "Saitama University" },
      lab: {
        ja: "工学部 電気電子物理工学科 辻研究室",
        en: "Tsuji Laboratory, Faculty of Engineering"
      },
      labUrl: "https://robotics.ees.saitama-u.ac.jp/",
      people: [
        { name: { ja: "辻 俊明", en: "Toshiaki Tsuji" }, role: "member", url: "https://robotics.ees.saitama-u.ac.jp/" }
      ],
      url: "https://www.saitama-u.ac.jp/"
    },
    {
      category: "domestic-univ",
      name: { ja: "名古屋大学", en: "Nagoya University" },
      lab: { ja: "", en: "" },
      labUrl: "",
      people: [
        { name: { ja: "下田 真吾", en: "Shingo Shimoda" }, role: "member", url: "https://researchmap.jp/ShingoShimoda" },
        { name: { ja: "本田 康平", en: "Kohei Honda" }, role: "member", url: "https://kohonda.github.io/" }
      ],
      url: "https://www.nagoya-u.ac.jp/"
    },
    {
      category: "domestic-univ",
      name: { ja: "名古屋工業大学", en: "Nagoya Institute of Technology" },
      lab: { ja: "", en: "" },
      labUrl: "",
      people: [
        { name: { ja: "高木 優", en: "Yu Takagi" }, role: "member", url: "https://takagilab.github.io/" }
      ],
      url: "https://www.nitech.ac.jp/"
    },
    {
      category: "domestic-univ",
      name: { ja: "東京理科大学", en: "Tokyo University of Science" },
      lab: {
        ja: "吉田研究室(Interactive Robotics Lab)",
        en: "Yoshida Lab (Interactive Robotics Lab)"
      },
      labUrl: "https://www.rs.tus.ac.jp/yoshida-lab/",
      people: [
        { name: { ja: "吉田 英一", en: "Eiichi Yoshida" }, role: "member", url: "https://www.rs.tus.ac.jp/yoshida-lab/" }
      ],
      url: "https://www.tus.ac.jp/"
    },
    {
      category: "domestic-univ",
      name: { ja: "玉川大学", en: "Tamagawa University" },
      lab: {
        ja: "脳科学研究所 知能ロボット研究センター",
        en: "AIBot Research Center, Brain Science Institute"
      },
      labUrl: "https://www.tamagawa.jp/research/brain/",
      people: [
        { name: { ja: "稲邑 哲也", en: "Tetsunari Inamura" }, role: "member", url: "https://www.tamagawa.jp/research/brain/aibot.html" }
      ],
      url: "https://www.tamagawa.jp/"
    },
    {
      category: "domestic-univ",
      name: { ja: "東京情報デザイン専門職大学", en: "Tokyo Information Design Professional University" },
      lab: { ja: "", en: "" },
      labUrl: "",
      people: [
        { name: { ja: "岡田 浩之", en: "Hiroyuki Okada" }, role: "member", url: "https://okadanet.notion.site/hiroyukiokada" }
      ],
      url: "https://www.tid.ac.jp/"
    },
    {
      category: "domestic-univ",
      name: { ja: "国立情報学研究所", en: "National Institute of Informatics" },
      labs: [
        {
          name: {
            ja: "情報学プリンシプル研究系 PRIN Lab",
            en: "Principles of Informatics Research Division, PRIN Lab"
          },
          url: "https://prinlab.org/"
        },
        {
          name: {
            ja: "コンテンツ科学研究系 栗田研",
            en: "Digital Content and Media Sciences Research Division, Kurita Lab"
          },
          url: "https://www.vla.nii.ac.jp/"
        }
      ],
      people: [
        { name: { ja: "小林 泰介", en: "Taisuke Kobayashi" }, role: "member", url: "https://kbys_t.gitlab.io/" },
        { name: { ja: "栗田 修平", en: "Shuhei Kurita" }, role: "member", url: "https://shuheikurita.github.io/" }
      ],
      url: "https://www.nii.ac.jp/"
    },
    {
      category: "domestic-univ",
      name: { ja: "大阪工業大学", en: "Osaka Institute of Technology" },
      lab: { ja: "", en: "" },
      labUrl: "",
      people: [
        { name: { ja: "内部 英治", en: "Eiji Uchibe" }, role: "member", url: "https://researchmap.jp/uchibe" }
      ],
      url: "https://www.oit.ac.jp/"
    },
    {
      category: "domestic-univ",
      name: { ja: "産業技術総合研究所", en: "AIST" },
      lab: {
        ja: "人工知能研究センター / 産総研-CNRS ロボット工学連携研究ラボ",
        en: "Artificial Intelligence Research Center / AIST-CNRS Robotics Collaborative Research Lab"
      },
      labUrl: "https://www.airc.aist.go.jp/",
      people: [
        { name: { ja: "坂東 宜昭", en: "Yoshiaki Bando" }, role: "member", url: "https://ybando.jp/" },
        { name: { ja: "室岡 雅樹", en: "Masaki Murooka" }, role: "member", url: "https://mmurooka.github.io/" },
        { name: { ja: "牧原 昂志", en: "Koshi Makihara" }, role: "secretary", url: "https://k-makihara.github.io/" }
      ],
      url: "https://www.aist.go.jp/"
    },
    {
      category: "domestic-univ",
      name: { ja: "統計数理研究所", en: "Institute of Statistical Mathematics" },
      lab: {
        ja: "計算言語学・機械学習研究室",
        en: "Computational Linguistics and Machine Learning Laboratory"
      },
      labUrl: "http://clml.ism.ac.jp/",
      people: [
        { name: { ja: "持橋 大地", en: "Daichi Mochihashi" }, role: "member", url: "http://chasen.org/~daiti-m/index-j.html" }
      ],
      url: "https://www.ism.ac.jp/"
    },

    // ---------- 海外大学 ----------
    {
      category: "overseas-univ",
      name: { ja: "オズィエイン大学", en: "Ozyegin University" },
      lab: {
        ja: "大阪大学と兼任",
        en: "Jointly appointed with Osaka University"
      },
      labUrl: "https://robotics.ozyegin.edu.tr/",
      people: [
        { name: { ja: "Erhan Oztop", en: "Erhan Oztop" }, role: "member", url: "https://www.ozyegin.edu.tr/en/faculty/erhanoztop" }
      ],
      url: "https://www.ozyegin.edu.tr/"
    },

    // ---------- 企業 ----------
    {
      category: "company",
      name: { ja: "ソニーグループ株式会社", en: "Sony Group Corporation" },
      lab: { ja: "", en: "" },
      labUrl: "",
      people: [
        { name: { ja: "有木 由香", en: "Yuka Ariki" }, role: "chiefsecretary", url: "https://researchmap.jp/arkoracle" }
      ],
      url: "https://www.sony.com/ja/"
    },
    {
      category: "company",
      name: { ja: "株式会社日立製作所", en: "Hitachi, Ltd." },
      lab: { ja: "研究開発グループ", en: "Research & Development Group" },
      labUrl: "https://www.hitachi.co.jp/rd/",
      people: [
        { name: { ja: "伊藤 洋", en: "Hiroshi Ito" }, role: "member", url: "https://sites.google.com/view/hiroshi-ito/" }
      ],
      url: "https://www.hitachi.co.jp/"
    },
    {
      category: "company",
      name: { ja: "SB Intuitions株式会社", en: "SB Intuitions Corp." },
      lab: { ja: "", en: "" },
      labUrl: "",
      people: [
        { name: { ja: "一藁 秀行", en: "Hideyuki Ichiwara" }, role: "member", url: "https://scholar.google.com/citations?user=rLTNi0MAAAAJ" }
      ],
      url: "https://www.sbintuitions.co.jp/"
    },
    {
      category: "company",
      name: { ja: "トヨタ自動車株式会社", en: "Toyota Motor Corporation" },
      lab: { ja: "未来創生センター", en: "Frontier Research Center" },
      labUrl: "https://global.toyota/jp/mobility/frontier-research/",
      people: [
        { name: { ja: "有馬 純平", en: "Junpei Arima" }, role: "member", url: "" },
        { name: { ja: "山崎 隆広", en: "Takahiro Yamazaki" }, role: "member", url: "" }
      ],
      url: "https://global.toyota/jp/"
    },
    {
      category: "company",
      name: { ja: "パナソニック ホールディングス株式会社", en: "Panasonic Holdings Corporation" },
      lab: { ja: "", en: "" },
      labUrl: "",
      people: [
        { name: { ja: "岡田 雅司", en: "Masashi Okada" }, role: "member", url: "https://tech-ai.panasonic.com/en/researcher_introduction/043/" }
      ],
      url: "https://holdings.panasonic/jp/"
    },
    {
      category: "company",
      name: { ja: "富士通株式会社", en: "Fujitsu Limited" },
      lab: { ja: "富士通研究所 人工知能研究所", en: "Fujitsu Research, Artificial Intelligence Laboratory" },
      labUrl: "https://www.fujitsu.com/jp/about/research/",
      people: [
        { name: { ja: "鈴木 彼方", en: "Kanata Suzuki" }, role: "member", url: "https://sites.google.com/site/canakanasuzu/" }
      ],
      url: "https://www.fujitsu.com/jp/"
    },
    {
      category: "company",
      name: { ja: "株式会社Preferred Networks", en: "Preferred Networks, Inc." },
      lab: { ja: "", en: "" },
      labUrl: "",
      people: [
        { name: { ja: "高橋 城志", en: "Kuniyuki Takahashi" }, role: "member", url: "https://sites.google.com/site/kuniyukitakahashi/home" }
      ],
      url: "https://www.preferred.jp/ja/"
    },
    {
      category: "company",
      name: { ja: "Microsoft Research", en: "Microsoft Research" },
      lab: { ja: "Microsoft Research Asia – Tokyo", en: "Microsoft Research Asia – Tokyo" },
      labUrl: "https://www.microsoft.com/en-us/research/lab/microsoft-research-asia/",
      people: [
        { name: { ja: "斎藤 菜美子", en: "Namiko Saito" }, role: "member", url: "https://sites.google.com/view/namikosaito/home" }
      ],
      url: "https://www.microsoft.com/en-us/research/"
    },
    {
      category: "company",
      name: { ja: "Google DeepMind", en: "Google DeepMind" },
      lab: { ja: "", en: "" },
      labUrl: "",
      people: [
        { name: { ja: "三木 崇弘", en: "Takahiro Miki" }, role: "member", url: "https://takahiromiki.com/" }
      ],
      url: "https://deepmind.google/"
    },
    {
      category: "company",
      name: { ja: "株式会社サイバーエージェント", en: "CyberAgent, Inc." },
      lab: { ja: "AI Lab", en: "AI Lab" },
      labUrl: "https://cyberagent.ai/",
      people: [
        { name: { ja: "米谷 竜", en: "Ryo Yonetani" }, role: "member", url: "https://yonetaniryo.github.io/ja/" }
      ],
      url: "https://www.cyberagent.co.jp/"
    },
    {
      category: "company",
      name: { ja: "川田テクノロジーズ株式会社", en: "Kawada Technologies, Inc." },
      lab: { ja: "技術研究所", en: "Technical Research Institute" },
      labUrl: "https://www.kawadarobot.co.jp/",
      people: [
        { name: { ja: "星野 由紀子", en: "Yukiko Hoshino" }, role: "member", url: "" }
      ],
      url: "https://www.kawada.jp/"
    },
    {
      category: "company",
      name: { ja: "ugo株式会社", en: "ugo Inc." },
      lab: { ja: "", en: "" },
      labUrl: "",
      people: [
        { name: { ja: "遠藤 雅紀", en: "Masaki Endo" }, role: "member", url: "" }
      ],
      url: "https://ugo.plus/"
    },

    // ---------- 団体・コンソーシアム ----------
    {
      category: "org",
      name: { ja: "一般社団法人 日本ロボット学会(RSJ)", en: "The Robotics Society of Japan (RSJ)" },
      lab: {
        ja: "本委員会の設置母体",
        en: "Parent society of this technical committee"
      },
      labUrl: "../",
      desc: {
        ja: "1983年創立。学会誌『日本ロボット学会誌』『Advanced Robotics』の発行や学術講演会の主催を通じ、日本のロボティクス研究を支える学術団体です。本専門委員会もRSJのもとに設置されています。",
        en: "Founded in 1983. An academic society supporting robotics research in Japan through its journals and annual conference. This technical committee is established under the RSJ."
      },
      people: [],
      url: "https://www.rsj.or.jp/"
    },
    {
      category: "org",
      name: { ja: "一般社団法人AIロボット協会(AIRoA)", en: "AI Robot Association (AIRoA)" },
      lab: { ja: "", en: "" },
      labUrl: "",
      desc: {
        ja: "2024年12月設立。ロボットとAIの融合による開発技術の革新を目指し、基盤モデル開発に必要なロボットデータの収集・公開やコミュニティ運営に取り組んでいます。",
        en: "Established in December 2024. Works on collecting and publishing robot data for foundation model development, aiming to innovate robot development through the fusion of robotics and AI."
      },
      people: [
        { name: { ja: "太田 佳", en: "Kei Ota" }, role: "member", url: "https://keiohta.github.io/" }
      ],
      url: "https://www.airoa.org/"
    },
    {
      category: "org",
      name: { ja: "MF AI-Robotics", en: "MF AI-Robotics" },
      lab: { ja: "独立研究ラボ", en: "Independent research laboratory" },
      labUrl: "",
      people: [
        { name: { ja: "藤田 雅博", en: "Masahiro Fujita" }, role: "member", url: "" }
      ],
      url: "https://mf-ai-robotics.com/"
    },

    // ---------- 学生団体 ----------
    {
      category: "student",
      name: { ja: "UTokyo Autonomy Forge (UTAF)", en: "UTokyo Autonomy Forge (UTAF)" },
      lab: { ja: "東京大学", en: "The University of Tokyo" },
      labUrl: "https://www.u-tokyo.ac.jp/",
      desc: {
        ja: "学部低学年からロボットとAIに本格的に取り組める場をつくる、東京大学のPhysical AI学生団体。学びの共有を通じて日本のロボティクスを支えることを目指しています。",
        en: "A Physical AI student organization at the University of Tokyo, creating a place where undergraduates can work seriously with robots and AI from their earliest years."
      },
      people: [],
      url: "https://www.utaf.dev/"
    },
    {
      category: "student",
      name: { ja: "KUPAC(京都大学 Physical AI コミュニティ)", en: "KUPAC (Kyoto University Physical AI Community)" },
      lab: { ja: "京都大学", en: "Kyoto University" },
      labUrl: "https://www.kyoto-u.ac.jp/",
      desc: {
        ja: "2025年7月発足。京都大学の学生・教員を中心に、企業や研究者も加わってPhysical AIの社会実装を議論するオープンなコミュニティです。",
        en: "Founded in July 2025. An open community centered on Kyoto University students and faculty, joined by companies and researchers, discussing the social implementation of Physical AI."
      },
      people: [],
      url: "https://www.kupac.org/ja/"
    },
    {
      category: "student",
      name: { ja: "OPAN(Osaka Physical AI Network)", en: "OPAN (Osaka Physical AI Network)" },
      lab: { ja: "大阪大学", en: "Osaka University" },
      labUrl: "https://www.osaka-u.ac.jp/",
      desc: {
        ja: "大阪大学を拠点とする学生主体のPhysical AIコミュニティ。論文輪読やハッカソン、実機開発、外部連携を通じて、Physical AIの学習と実践を進めるオープンなネットワークです。",
        en: "A student-led Physical AI community based at Osaka University. An open network advancing the learning and practice of Physical AI through paper reading groups, hackathons, robot development, and external collaboration."
      },
      people: [],
      url: "https://opan.website/"
    },
    {
      category: "student",
      name: { ja: "NU-ARC(Nagoya University AI and Robotics Community)", en: "NU-ARC (Nagoya University AI and Robotics Community)" },
      lab: { ja: "名古屋大学", en: "Nagoya University" },
      labUrl: "https://www.nagoya-u.ac.jp/",
      desc: {
        ja: "2026年10月発足。名古屋大学のフィジカルAI学生コミュニティ。ロボットとGPU計算機をそろえた環境で、勉強会・論文輪読や実機ハンズオン、自由プロジェクトを通じて、仲間と手を動かしながらフィジカルAIを学びます。",
        en: "Founded in October 2026. A Physical AI student community at Nagoya University, where members learn by building together through study sessions, paper reading groups, hands-on robot work, and self-directed projects in a space equipped with robots and GPU machines."
      },
      people: [],
      url: "https://nu-arc.pages.dev/"
    }
  ],

  events: [
    {
      date: "2026-11-27",
      time: { ja: "16:00 - 18:30", en: "16:00 - 18:30" },
      title: { ja: "フィジカルAI コミュニティ交流会", en: "Physical AI Community Meetup" },
      lead: {
        ja: "フィジカルAI時代をつなぐ学生コミュニティ",
        en: "Student communities connecting the Physical AI era"
      },
      status: "upcoming",
      badge: { ja: "開催予定", en: "Upcoming" },
      summary: {
        ja: "UTAF・KUPAC・本委員会の連携により、東京・京都の2拠点をつないで開催する交流イベントです。各コミュニティの活動・研究紹介に加え、第一線で活躍する研究者・企業による招待講演を実施し、地域や大学・研究室の枠を越えた学生同士の継続的な交流・協働のきっかけをつくります。",
        en: "A networking event co-organized by UTAF, KUPAC, and this committee, connecting venues in Tokyo and Kyoto. Alongside introductions to each community's activities and research, invited talks by leading researchers and companies will help build lasting connections among students across regions, universities, and laboratories."
      },
      format: {
        ja: "東京・京都の2拠点をオンライン接続して同時開催(Google Meet等)",
        en: "Held simultaneously at two sites in Tokyo and Kyoto, connected online (Google Meet, etc.)"
      },
      audience: {
        ja: "フィジカルAI・ロボティクスに関心を持つ学生・若手研究者・社会人",
        en: "Students, young researchers, and professionals interested in Physical AI and robotics"
      },
      schedule: [
        { part: { ja: "プログラム(予定)", en: "Program (tentative)" }, items: [
          { time: "16:00 - 16:10", label: { ja: "開会挨拶・イベント趣旨説明", en: "Opening remarks and introduction" } },
          { time: "16:10 - 16:40", label: { ja: "KUPAC・森本研究室の紹介(森本 淳 教授・京都大学)/ 研究紹介(南川 健志郎 氏・京都大学)", en: "KUPAC & Morimoto Lab (Prof. Jun Morimoto, Kyoto University) / Research talk (Kenshiro Minamikawa, Kyoto University)" } },
          { time: "16:40 - 17:10", label: { ja: "UTAFの活動紹介・研究紹介(河原塚 健人 講師・東京大学)", en: "UTAF: community and research introduction (Lecturer Kento Kawaharazuka, The University of Tokyo)" } },
          { time: "17:10 - 17:20", label: { ja: "休憩", en: "Break" } },
          { time: "17:20 - 17:50", label: { ja: "招待講演 1:三木 崇弘 氏(Google DeepMind)", en: "Invited Talk 1: Takahiro Miki (Google DeepMind)" } },
          { time: "17:50 - 18:20", label: { ja: "招待講演 2:加瀬 敬唯 氏(NVIDIA)", en: "Invited Talk 2: Kei Kase (NVIDIA)" } },
          { time: "18:20 - 18:30", label: { ja: "閉会挨拶", en: "Closing remarks" } },
          { time: "18:30 -", label: { ja: "交流会(東京・京都 各拠点)", en: "Networking session (at each site)" } }
        ]}
      ],
      scheduleNote: {
        ja: "※スケジュールは変更になる可能性があります。",
        en: "* The schedule is subject to change."
      },
      // イベント詳細ページ(portal と同じ階層の physical_ai_community_meetup_2026 フォルダ内)
      url: "https://sig.rsj-web.org/innovative-intelligence/physical_ai_community_meetup_2026/physical_ai_community_meetup_2026.html",
      linkLabel: { ja: "イベントサイトへ", en: "Event Website" }
    },
    {
      date: "2026-04-18",
      time: { ja: "13:00 - 17:00", en: "13:00 - 17:00" },
      title: { ja: "フィジカルAI入門講座", en: "Introduction to Physical AI" },
      lead: {
        ja: "身体と知能が融合する未来を体験する",
        en: "Experience a future where body and intelligence converge"
      },
      status: "past",
      badge: { ja: "開催報告", en: "Event Report" },
      gallery: [
        {
          src: "img/event-physical-ai-kyoto.jpg",
          caption: { ja: "京都大学 吉田キャンパス会場", en: "Kyoto University, Yoshida Campus venue" }
        },
        {
          src: "img/event-physical-ai-osaka.jpg",
          caption: { ja: "大阪大学 豊中キャンパス会場", en: "Osaka University, Toyonaka Campus venue" }
        }
      ],
      summary: {
        ja: "フィジカルAIに関する基礎講義に加え、ロボットシミュレーションのハンズオン体験と、実環境でのロボットデモンストレーションを実施しました。新入生・学部生をはじめ、フィジカルAIに関心を持つ多くの方にご参加いただきました。",
        en: "Alongside introductory lectures on Physical AI, the course featured a hands-on robot simulation session and live robot demonstrations, welcoming new and undergraduate students as well as others interested in Physical AI."
      },
      format: { ja: "2拠点同時・ハイブリッド開催", en: "Hybrid, held simultaneously at two sites" },
      venues: [
        { ja: "京都大学 吉田キャンパス 総合研究7号館1階 情報1講義室(107)", en: "Kyoto University, Yoshida Campus, Research Bldg. No.7, Lecture Room 107" },
        { ja: "大阪大学 豊中キャンパス 基礎工学国際棟 セミナー室", en: "Osaka University, Toyonaka Campus, Engineering Science International Bldg., Seminar Room" },
        { ja: "オンライン(Zoom)", en: "Online (Zoom)" }
      ],
      audience: {
        ja: "新入生・学部生、フィジカルAIに関心のある方",
        en: "New and undergraduate students, and anyone interested in Physical AI"
      },
      program: [
        {
          title: { ja: "フィジカルAI概論:知能の最前線", en: "Overview of Physical AI: The Frontier of Intelligence" },
          desc: {
            ja: "ChatGPTなどの「言葉のAI」が「現実の体」を持ったら?近年では、ロボットはフィジカルAI技術により、自ら判断して動く存在へと発展しています。本講座では、近年のロボットがどのようにして物理世界で動いているのか、その歩みと仕組みを概説します。",
            en: "What if language AI such as ChatGPT had a physical body? This session outlines how today's robots act in the physical world, and the technology behind it."
          }
        },
        {
          title: { ja: "ハンズオン:AIの「学習」を体験", en: "Hands-on: Experience How AI Learns" },
          desc: {
            ja: "シミュレータを使用し、ロボットが動作を獲得するプロセスを体験。数学やプログラミングの深い知識がなくても直感的に学べます。",
            en: "Using a simulator, experience how a robot acquires motion. Designed to be intuitive without deep mathematics or programming knowledge."
          }
        },
        {
          title: { ja: "実機デモ:動くロボットを間近で", en: "Live Demo: Robots in Action, Up Close" },
          desc: {
            ja: "最先端ロボットが目の前で稼働。AIによって制御されたスムーズな動きや、複雑なタスクをこなす様子を実際に目で見て体感します。",
            en: "See state-of-the-art robots operating in front of you, performing smooth AI-controlled motions and complex tasks."
          }
        }
      ],
      schedule: [
        { part: { ja: "第1部:講義・演習", en: "Part 1: Lectures & Exercises" }, items: [
          { time: "13:00 - 13:10", label: { ja: "イントロダクション", en: "Introduction" } },
          { time: "13:10 - 13:40", label: { ja: "講義1:フィジカルAIとロボティクスの全体像", en: "Lecture 1: Overview of Physical AI and Robotics" } },
          { time: "13:45 - 14:15", label: { ja: "講義2:ロボットを動かすシミュレーション環境", en: "Lecture 2: Simulation Environments for Robots" } },
          { time: "14:20 - 14:50", label: { ja: "講義3:ロボットを動かすAIモデル", en: "Lecture 3: AI Models that Drive Robots" } },
          { time: "15:00 - 15:40", label: { ja: "演習セッション", en: "Hands-on Session" } },
          { time: "15:40 - 15:50", label: { ja: "第1部クロージング", en: "Part 1 Closing" } }
        ]},
        { part: { ja: "第2部:ラボ見学", en: "Part 2: Laboratory Tour" }, items: [
          { time: "16:00 - 16:30", label: { ja: "希望者へのラボ見学", en: "Laboratory tour for interested participants" } },
          { time: "16:30 - 16:40", label: { ja: "第2部クロージング", en: "Part 2 Closing" } }
        ]}
      ],
      scheduleNote: {
        ja: "※当日の進行状況により、終了時間は前後する可能性があります(最大17:00想定)。",
        en: "* The end time may shift depending on the day's progress (up to 17:00)."
      },
      speakers: [
        {
          name: { ja: "長野 匡隼", en: "Masatoshi Nagano" },
          affil: { ja: "京都大学 情報学研究科 知能情報学コース 記号創発システム分野 助教", en: "Assistant Professor, Graduate School of Informatics, Kyoto University" },
          topic: { ja: "確率統計 / ロボット学習 / マルチモーダル時系列", en: "Probability & statistics / Robot learning / Multimodal time series" },
          url: "https://sites.google.com/view/nagano-lab/work-jp"
        },
        {
          name: { ja: "宮澤 和貴", en: "Kazuki Miyazawa" },
          affil: { ja: "大阪大学 基礎工学研究科 助教", en: "Assistant Professor, Graduate School of Engineering Science, Osaka University" },
          topic: { ja: "フィジカルAI / ヒューマノイド / 記号創発ロボティクス", en: "Physical AI / Humanoids / Symbol emergence in robotics" },
          url: "https://researchmap.jp/kazukimiyazawa"
        },
        {
          name: { ja: "長谷川 翔一", en: "Shoichi Hasegawa" },
          affil: { ja: "立命館大学 情報理工学研究科 博士後期課程学生", en: "Doctoral student, Graduate School of Information Science and Engineering, Ritsumeikan University" },
          topic: { ja: "サービスロボティクス / マルチモーダル言語理解", en: "Service robotics / Multimodal language understanding" },
          url: "https://shoichihasegawa.github.io/"
        }
      ],
      organizers: [
        { role: { ja: "主催", en: "Organizer" }, body: { ja: "日本ロボット学会 革新的ロボット学習と認知発達研究専門委員会", en: "Technical Committee on Innovative Robot Learning and Cognitive Development, RSJ" } },
        { role: { ja: "共催", en: "Co-organizer" }, body: { ja: "京都大学大学院情報学研究科 知能情報学講座 記号創発システム分野 谷口研究室", en: "Taniguchi Lab, Graduate School of Informatics, Kyoto University" } },
        { role: { ja: "協力", en: "In cooperation with" }, body: { ja: "一般社団法人AIロボット協会(AIRoA)、KUPAC", en: "AI Robot Association (AIRoA), KUPAC" } }
      ],
      flyer: "files/physical-ai-intro-2026.pdf",
      url: ""
    }
  ],

  videos: [
    {
      youtubeId: "",
      title: { ja: "委員会紹介ムービー", en: "Committee Introduction" },
      note: { ja: "準備中", en: "Coming soon" }
    }
  ]
};
