import { useEffect, useRef } from 'react'

const BASE = import.meta.env.BASE_URL

function App() {
  const currentYear = new Date().getFullYear()
  const sectionRefs = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible')
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -50px 0px' }
    )
    sectionRefs.current.filter(Boolean).forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const navLinks = [
    { href: '#about', label: '關於' },
    { href: '#experience', label: '經歷' },
    { href: '#works', label: '作品與專案' },
    { href: '#skills', label: '技能與專長' },
    { href: '#education', label: '學歷' },
    { href: '#certifications', label: '證照' },
    { href: '#contact', label: '聯絡' },
  ]

  const expertise = [
    {
      category: '產品與技術規劃',
      desc: '產品規劃、Product Roadmap、產品定位、技術評估、新技術導入',
      tags: ['產品定位', '產品策略', '競品分析', '產品開發預算與成本控管', '專案溝通╱整合管理', '專案管理架構及專案說明', '協商談判能力', '市場調查企劃與執行', '產品生命週期', '危機與議題管理'],
    },
    {
      category: '研發與專案管理',
      desc: '跨部門研發協作、研發團隊管理、多專案管理、研發流程規劃、EVT / DVT 產品驗證',
      tags: ['執行產品可靠度測試與問題分析', '新產品導入的材料評核與確認', '新產品與進出貨檢驗', '產品驗證作業', '制訂新產品檢驗標準'],
    },
    {
      category: '機器人與自動化',
      desc: '自主移動機器人（AMR）、機器人產品開發、機器人系統架構、機器人系統整合、智慧物流自動化',
      tags: ['系統架構規劃', '產品開發', '模組化系統設計', '軟體工程系統開發', '軟體程式設計', '軟體整合測試'],
    },
    {
      category: 'ROS 系統',
      desc: 'Publish Subscribe Topic、Service、Action、SLAM、NAV2、Planner。ROS Base 開發（LiDAR、Motor-driver、IMU、MCU、Ds4）。Motor driver（C++）。',
      tags: ['Linux', 'C++', 'Python', 'MCU', '軟體工程系統開發'],
    },
    {
      category: '全端開發',
      desc: 'MVC 架構開發，相關作品請參考「專案成就」。熟練框架：Vue3、Vite、Bootstrap5、jQuery、Ajax、Python Flask、Express.js、ECharts、Vue-Router、CORS。',
      tags: ['JavaScript', 'HTML', 'CSS', 'MySQL', 'Python', 'C++', 'VueJS', 'Socket', 'Linux', 'Node.js'],
    },
  ]

  const worksAndProjects = [
    {
      img: `${BASE}2025exhibition.jpg`,
      alt: '2025 智慧製造展',
      date: '2024/4 — 2025/3',
      title: 'TAID-P2000 產品開發，並於 2025 年智慧製造展發表',
      summary: '帶領研發團隊做 TAID-P2000 自主拖板車，主要負責導航架構、視覺辨識與整機系統整合。',
      bullets: [
        '建立 ROS SLAM / Navigation 自主導航流程',
        'LiDAR、IMU、Odom 定位融合',
        '用 YOLOv6 訓練棧板辨識模型，做棧板定位與對位',
        '設計拖板車自動搬運流程（取板 / 搬運 / 放板）',
        '整合導航、視覺與車體控制系統',
      ],
    },
    {
      img: `${BASE}2024exhibition.jpg`,
      alt: '2024 智慧製造展',
      date: '2024/1 — 2024/4',
      title: '前移式棧板無人車，並於 2024 年智慧製造展發表',
      summary: '自行設計並開發 1.5 噸載重前移式棧板 AMR 概念車，採子母機架構。負責整機機構、動力與電控設計並完成原型車。',
      bullets: [
        '設計重載底盤結構，配置重心與承重分布',
        '計算馬達力矩、減速比、輪徑與輪距',
        '規劃平衡與配重結構，避免重載前傾',
        '設計前移式棧板搬運機構與受力結構',
        '規劃車體外型與板金結構',
        '設計電控架構與電路配置（控制器、驅動器、電源）',
        '完成整機組裝與概念車展示',
      ],
    },
    {
      img: `${BASE}tm.png`,
      alt: 'TM AMR',
      date: '2021/9 — 仍在進行',
      title: 'TMAMR 自主移動機器人',
      summary: '礙於公司商業機密，附圖為 DM，詳細內容不便於網路上提供。',
      skills: 'AMR 技能：C++、Python3、Linux(Ubuntu)、ROS/ROS2、MySQL、WebSocket、Serial Transmission、MQTT。GUI 技能：HTML5、CSS3、JavaScript、RWD、Vue3、Chart.js、Python Flask、Node.js、Socket.io、MySQL、TCP/IP。',
    },
    {
      img: `${BASE}competition.JPEG`,
      alt: '中原大學 100K 創新創業競賽',
      date: '2023/1 — 2023/4',
      title: '2023 中原大學 100K 創新創業競賽 佳作',
      summary: '與團隊共同提出 AMR 棧板型無人搬運車的創業構想，主要針對製造業與物流倉儲場域的棧板搬運需求，規劃以自主移動機器人取代傳統人工或電動拖板車搬運方式，以提升生產效率並降低工安風險。',
      bullets: [
        '在專案中主要負責技術面規劃，包含機器人導航系統架構設計與技術研究，整理 SLAM、Navigation 等自主導航相關技術，並研究 A*、Dijkstra、TEB、DWA 等路徑規劃演算法，評估其在工廠與倉儲場域中的應用方式。',
        '同時也規劃 LiDAR、IMU、深度相機等感測器的應用架構，以及 AMR 在環境感知、安全防護與多機調度上的基本設計概念。',
        '除了技術規劃外，團隊也實際參訪多家工廠了解產線與物流流程，分析棧板搬運的使用情境與市場需求，並規劃產品定位、商業模式與導入流程。',
      ],
    },
    {
      img: `${BASE}predict.png`,
      alt: '預測模型',
      date: '2022/8 — 仍在進行',
      title: '即時股市 K 線圖 - 預測股市（延伸訓練）',
      summary: '此專案為即時股市 K 線圖之延伸學習，基於使用專業商用預測模型，預測模型使用 Facebook 公司的 Prophet(Python)。',
      skills: '使用技能：Prophet。正在精進技能：統計、機率、線性回歸、最小二乘法、傅立葉轉換。',
    },
    {
      img: `${BASE}compalshow.jpg`,
      alt: 'Compal 展會',
      date: '',
      title: 'Compal 展會',
      summary: '展會活動紀錄。',
    },
  ]

  const experiences = [
    {
      date: '2025/5 — 仍在職',
      logo: `${BASE}眾陽logo.png`,
      title: '研發專案經理｜AMR 機器人事業部',
      company: '眾陽機械製造股份有限公司（電力機械器材製造修配業 100~500 人）· 新北市土城區 · 管理 13 人以上',
      desc: '負責自主移動機器人（AMR）產品整體規劃與技術發展方向，從 0 建立機器人研發部門與開發流程，帶領團隊推動機器人產品開發，並評估新技術與創新服務在產品中的應用。同時在產品規劃階段即納入長期產品佈局與資安風險考量，確保系統在實際場域部署的穩定性與安全性。',
      bullets: [
        '負責 AMR 產品策略、產品定位與產品路線規劃',
        '從 0 建立研發組織與開發流程，規劃 4 個研發部門（共 34 人）技術方向',
        '直接管理 9 人軟體研發團隊，推動核心系統開發',
        '同時負責 8 個機器人開發專案的技術規劃與進度推動',
        '協調機構、電子與軟體團隊進行跨部門研發整合',
        '研究機器人與 AI 技術論文，評估新技術導入產品的可行性',
        '分析機器人產業趨勢與市場需求，制定產品策略',
        '與外部技術廠商與合作夥伴合作，導入創新技術',
      ],
      coreAbilities: [
        '機器人產品策略與產品規劃',
        '大型研發團隊管理',
        '跨部門研發流程建立',
        '創新技術研究與導入',
        '機器人產品開發與導入',
        '產品長期技術佈局與資安風險評估',
      ],
      tags: ['產品定位', '產品開發', '競品分析', '專案成本╱品質╱風險管理', '專案規劃執行╱範圍管理', '產品策略'],
    },
    {
      date: '2023/4 — 2025/5（2 年 2 個月）',
      logo: `${BASE}台灣先進.png`,
      title: '總經理',
      company: '台灣先進智動科技有限公司（自動控制相關業）· 新北市板橋區 · 管理 9~12 人',
      desc: '專注於自主移動機器人 AMR 與智慧物流自動化技術，主導機器人產品研發、產業合作與市場拓展。具備機器人系統研發、產品化推進及產業資源整合能力，帶領團隊完成 AMR 產品開發並推動多項產業合作專案。',
      bullets: [
        '主導自主移動拖板車 AMR 產品開發',
        '推動產品開發流程 Product Planning → Prototype → EVT / DVT',
        '建立機器人研發團隊，整合機構、電子與軟體工程',
        '規劃 AMR 系統架構',
        '與國外機器人公司合作，成為台灣指定技術合作夥伴',
        '與台灣機器人公司合作 ODM / 代工與系統整合',
        '參與 SBIR 技術提案與研發規劃',
        '負責 Business Development 與客戶導入',
        '建立機器人供應鏈與產業合作網絡',
        '機器人與智慧製造研討會講師',
      ],
      coreAbilities: [
        '機器人產業策略與產品規劃',
        'AMR 產品開發與產品化',
        'EVT / DVT 產品驗證與量產導入',
        '機器人系統架構設計',
        '智慧物流自動化解決方案',
        '跨領域研發團隊管理',
        '技術與商務整合',
        '產業合作與供應鏈整合',
        '客戶開發與市場拓展',
        '政府科技專案與技術提案',
        '新創事業發展與技術商品化',
      ],
      bulletsLabel: '主要經歷與成果',
      coreAbilitiesLabel: '專長領域',
      tags: ['產品開發', '產品策略', '產品定位', '產品營運', '競品分析', '市場調查企劃與執行'],
    },
    {
      date: '2022/10 — 2023/3（6 個月）',
      logo: `${BASE}榮興.png`,
      title: '資深軟體研發工程師',
      company: '榮興自動化科技股份有限公司（自動控制相關業）· 台南市歸仁區',
      desc: '主要負責自主移動機器人（AMR）相關軟體開發與系統整合，包含機器人控制、感測器整合與系統架構規劃。',
      bullets: [
        'AMR 差速驅動底盤控制程式開發（Differential Drive Motor Control）',
        'SBUS 通訊整合，實現航模遙控器控制機器人之遠端操作與測試',
        'IMU Driver 開發與姿態資料整合',
        'AMR 軟體架構規劃與系統模組設計',
        '機器人馬達控制與感測器整合（Motor Control / Sensor Integration）',
        '與國外廠商協同進行機器人平台整合與標準機型開發',
        '研究與評估多篇機器人相關學術論文，應用於 AMR 控制與系統架構設計',
        '公司內部 AMR 技術教育訓練與技術導入',
      ],
      coreAbilities: [
        'AMR / Robotics',
        'C++、Python、Linux (Ubuntu)',
        'Embedded System Integration',
        'IMU / Motor Driver / Serial Communication',
        'SBUS / UART / CAN / TCP/IP',
      ],
      bulletsLabel: '工作內容',
      coreAbilitiesLabel: '相關技術',
      tags: ['Linux', 'C++', 'Python', 'TCP/IP', '系統架構規劃', '軟體工程系統開發'],
    },
    {
      date: '2021/9 — 2022/10（1 年 2 個月）',
      logo: `${BASE}凱鈺.png`,
      title: '軟體開發工程師',
      company: '凱鈺科技股份有限公司（IC 設計相關業 30~100 人）· 台南市安南區',
      desc: 'ROS-AMR 自主移動機器人。AMR 技能：C++、Python3、Linux(Ubuntu)、ROS/ROS2、MySQL、WebSocket、Serial Transmission、MQTT。GUI 技能：HTML5、CSS3、JavaScript、RWD、Vue3、Chart.js、Python Flask、Node.js、Socket.io、MySQL、TCP/IP。目前在穎霖集團旗下企業—凱鈺科技任職於「軟體開發工程師」。',
      bullets: [
        'MES System 開發',
        'ROS-Base 開發（LiDAR、Motor-driver、IMU、MCU、Ds4）',
        'Motor-driver 開發',
        'Dispatchering System 操作及 API',
        'Network Setup',
      ],
      bulletsLabel: '工作主要內容',
      tags: ['C++', 'Linux', 'Python', 'JavaScript', 'ROS系統', 'Flask'],
    },
    {
      date: '2021/7 — 2021/8（2 個月）',
      logo: `${BASE}成大.png`,
      title: '前端維護工程師',
      company: '成功大學人工智能數位轉型研究中心（數位內容產業 30~100 人）· 台南市東區',
      desc: '教育部食材登錄平台維運。使用技能：HTML5、CSS3、JavaScript、jQuery、RWD、Bootstrap4、Node.js。',
      tags: ['JavaScript', 'HTML', 'CSS', 'Git', 'MySQL', 'jQuery'],
      partTime: true,
    },
    {
      date: '2021/5 — 2021/6（2 個月）',
      title: '網頁前端開發工程師',
      company: '亞而特科技股份有限公司（機械器具零售業 1~30 人）· 台南市東區',
      desc: '此專案為獨立作業，獨立開發。使用技能：HTML5、CSS3、JavaScript、jQuery、RWD、Bootstrap4。',
      tags: ['HTML', 'JavaScript', 'CSS', 'AJAX', '軟體程式設計'],
      partTime: true,
    },
  ]

  const certifications = [
    {
      category: '電子類證照',
      items: [
        '丙級工業電子技術士',
        '乙級電腦硬體裝修',
      ],
    },
    {
      category: 'MTA 證照',
      items: [
        'MTA-微軟專業應用技術國際認證（Certiport）',
        'MTA: Security Fundamentals',
        'MTA: Introduction to Programming Using Python',
        'MTA: Database Fundamentals',
      ],
    },
  ]

  const education = [
    {
      date: '2023/9 — 2026/6',
      title: '雲端計算與物聯網數位學習碩士在職專班就讀中',
      company: '國立中正大學',
      desc: '（最高學歷）',
    },
    {
      date: '2022/9 — 2023/1',
      title: '電子工程系碩士班碩士肄業',
      company: '國立高雄科技大學',
      desc: '',
    },
    {
      date: '2018/9 — 2022/6',
      title: '資訊管理學系大學畢業',
      company: '台南應用科技大學',
      desc: '',
    },
  ]

  const contactLinks = [
    { href: 'mailto:m02230627@gmail.com', label: 'Email' },
    { href: 'tel:0938583229', label: '0938-583-229' },
    { label: '新北市三重區', textOnly: true },
  ]

  return (
    <>
      <nav className="nav">
        <a href="#" className="nav-brand">陳政輝</a>
        <div className="nav-links">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
      </nav>
      <header className="hero">
        <video
          className="hero-bg-video"
          src={`${BASE}cover_background.mov`}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
        />
        <div className="hero-overlay" aria-hidden />
        <div className="hero-content hero-entrance">
          <img
            src={`${BASE}hans.JPEG`}
            alt="陳政輝"
            className="hero-avatar hero-anim"
          />
          <h1 className="hero-anim hero-anim-1">陳政輝 <span className="hero-en-name">Hans Chen</span></h1>
          <p className="tagline hero-anim hero-anim-2">
            眾陽機械｜研發專案經理<br />
            國立中正大學 雲端計算與物聯網數位學習碩士在職專班就讀中
          </p>
          <p className="tagline-quote hero-anim hero-anim-3">「技術只有走進市場，才真正有價值。」</p>
          <dl className="hero-meta hero-anim hero-anim-4">
            <div className="hero-meta-item">
              <dt>通訊地</dt>
              <dd>新北市三重區</dd>
            </div>
            <div className="hero-meta-item">
              <dt>總年資</dt>
              <dd>4～5 年工作經驗</dd>
            </div>
            <div className="hero-meta-item">
              <dt>希望職稱</dt>
              <dd>產品經理</dd>
            </div>
          </dl>
          <a href="#contact" className="btn hero-anim hero-anim-5">
            與我聯絡
          </a>
        </div>
        <div className="scroll-hint">↓</div>
      </header>

      <main>
        <section id="about" className="section" ref={(el) => (sectionRefs.current[0] = el)}>
          <h2>關於我</h2>
          <p className="about-text">
            我主要專注在自主移動機器人（AMR）相關技術與產品開發，從早期的軟體工程師一路做到機器人公司創業與研發主管，職涯一直圍繞在機器人系統、產品開發與產業應用。
          </p>
          <p className="about-text">
            早期在機器人開發工作中，主要使用 ROS / ROS2 進行 AMR 系統開發，包含 SLAM、Navigation、定位與機器人控制等模組，也參與感測器整合、底盤控制與系統架構設計。技術上主要使用 C++、Python 與 Linux 開發環境，累積機器人系統整合與實作經驗。
          </p>
          <p className="about-text">
            之後創立台灣先進智動科技有限公司並擔任總經理，負責公司營運與機器人產品開發。期間主導自主移動拖板車 AMR 產品開發，從產品概念、技術規劃到 EVT / DVT 驗證流程，帶領團隊完成產品開發並推動產業合作，也與國內外機器人公司建立技術合作關係，並與台灣機器人公司進行 ODM 與系統整合合作。
          </p>
          <p className="about-text">
            目前在眾陽機械製造股份有限公司擔任 AMR 機器人事業部研發部經理，負責機器人產品整體規劃與技術方向，同時規劃四個研發部門（34 人）的開發流程並直接管理軟體研發團隊，同時推動多個機器人相關開發專案。除了產品開發與研發管理外，也持續研究機器人相關技術與論文，評估新技術在機器人產品中的應用可能。
          </p>
          <p className="about-text">
            平時也會參與機器人與智慧製造相關展覽與技術交流活動，曾以參展商身份參與多場產業展覽，與業界交流機器人技術與應用經驗。
          </p>
          <p className="about-text">
            我一直相信技術的價值不只是研發，而是能真正變成產品並解決問題。未來也希望持續在機器人與智慧自動化領域深耕，讓機器人技術真正走進產業與生活。
          </p>
          <p className="about-text">
            具備約五年自主移動機器人（AMR）與軟體系統研發經驗，曾擔任機器人公司總經理與研發主管，負責 AMR 產品規劃、系統架構設計與研發團隊管理。帶領團隊從 0 到 1 建立產品，從 prototype 一路推進到 EVT / DVT 驗證與實際場域導入，並參與產品展示與市場推廣。
          </p>
          <p className="about-text">
            主要技術包含 AMR navigation、SLAM、sensor fusion 與整機系統整合，熟悉 LiDAR、IMU、Camera、Odometry 等多感測器整合，並具備 C++、Python、Linux 與 ROS 開發經驗。除了技術研發，也負責產品規劃與客戶合作，與國內外機器人公司及供應商建立合作關係，推動 AMR 從技術開發到產品化與市場落地。
          </p>
          <p className="about-text">
            從面板廠自動化、工業倉儲物流，最後到醫療場域智慧物流，一路都在做同一件事：把 AMR 從技術概念變成真正能交付、能在場域長時間運行的產品。
          </p>
        </section>

        <section id="experience" className="section" ref={(el) => (sectionRefs.current[1] = el)}>
          <h2>工作經歷</h2>
          <div className="timeline">
            {experiences.map((item, i) => (
              <article key={i} className="timeline-item">
                <span className="timeline-date">{item.date}</span>
                <div className="timeline-content">
                  <div className="timeline-header">
                    {item.logo && (
                      <img src={item.logo} alt="" className="timeline-logo" />
                    )}
                    <div className="timeline-title-wrap">
                      <h3>
                        {item.title}
                        {item.partTime && <span className="timeline-badge">兼職</span>}
                      </h3>
                      <p className="company">{item.company}</p>
                    </div>
                  </div>
                  <p>{item.desc}</p>
                  {item.bullets && item.bullets.length > 0 && (
                    <>
                      <p className="timeline-subtitle">{item.bulletsLabel || '主要工作內容'}</p>
                      <ul className="timeline-bullets">
                        {item.bullets.map((b, j) => (
                          <li key={j}>{b}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  {item.coreAbilities && item.coreAbilities.length > 0 && (
                    <>
                      <p className="timeline-subtitle">{item.coreAbilitiesLabel || '核心能力'}</p>
                      <ul className="timeline-bullets timeline-core">
                        {item.coreAbilities.map((a, j) => (
                          <li key={j}>{a}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  {item.tags && item.tags.length > 0 && (
                    <div className="timeline-tags">
                      {item.tags.map((tag, j) => (
                        <span key={j} className="timeline-tag">{tag}</span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="works" className="section section-works" ref={(el) => (sectionRefs.current[2] = el)}>
          <h2>作品與專案</h2>
          <div className="work-cards">
            {worksAndProjects.map((item, i) => (
              <article key={i} className="work-card">
                <div className="work-card-img">
                  <img src={item.img} alt={item.alt} loading="lazy" />
                </div>
                <div className="work-card-body">
                  {item.date && <span className="work-card-date">{item.date}</span>}
                  <h3>{item.title}</h3>
                  <p className="work-card-summary">{item.summary}</p>
                  {item.bullets && (
                    <ul className="work-card-bullets">
                      {item.bullets.map((b, j) => (
                        <li key={j}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {item.skills && (
                    <p className="work-card-skills">{item.skills}</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section section-expertise" ref={(el) => (sectionRefs.current[3] = el)}>
          <h2>技能與專長</h2>
          {expertise.map((group, i) => (
            <div key={i} className="expertise-group">
              <h3 className="expertise-category">{group.category}</h3>
              <p className="expertise-desc">{group.desc}</p>
              <div className="expertise-tags">
                {group.tags.map((tag, j) => (
                  <span key={j} className="expertise-tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section id="education" className="section" ref={(el) => (sectionRefs.current[4] = el)}>
          <h2>學歷</h2>
          <div className="timeline">
            {education.map((item, i) => (
              <article key={i} className="timeline-item">
                <span className="timeline-date">{item.date}</span>
                <div className="timeline-content">
                  <h3>{item.title}</h3>
                  <p className="company">{item.company}</p>
                  {item.desc && <p>{item.desc}</p>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="certifications" className="section section-certifications" ref={(el) => (sectionRefs.current[5] = el)}>
          <h2>證照</h2>
          <div className="cert-grid">
            {certifications.map((group, i) => (
              <div key={i} className="cert-group">
                <h3 className="cert-category">{group.category}</h3>
                <ul className="cert-list">
                  {group.items.map((item, j) => (
                    <li key={j} className="cert-item">
                      <span className="cert-bullet" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact-section" ref={(el) => (sectionRefs.current[6] = el)}>
          <h2>聯絡方式</h2>
          <div className="contact-links">
            {contactLinks.map((item, i) =>
              item.textOnly ? (
                <span key={i} className="contact-text">{item.label}</span>
              ) : (
                <a
                  key={i}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                >
                  {item.label}
                </a>
              )
            )}
          </div>
        </section>
      </main>

      <footer>
        <p>© {currentYear} 陳政輝 (Hans Chen). 使用 React 製作。</p>
      </footer>
    </>
  )
}

export default App
