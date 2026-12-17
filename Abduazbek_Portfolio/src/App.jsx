import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Github, Send, Mail, Menu, X,
  Code2, Sparkles, Layers3, Globe2, ExternalLink, Monitor, Bot, Coffee,
  Gamepad2, ShoppingBag, LayoutDashboard, UserRound, CheckCircle2
} from "lucide-react";

const copy = {
  uz: {
    nav: ["Bosh sahifa", "Men haqimda", "Ko‘nikmalar", "Loyihalar", "Aloqa"],
    eyebrow: "SALOM, MEN",
    title: "Raqamli g‘oyalarni",
    titleAccent: "haqiqiy loyihalarga",
    titleEnd: "aylantiraman.",
    intro: "Men Abduazbek — zamonaviy web-ilovalar yaratishga qiziqadigan bo‘lajak Full-Stack dasturchiman.",
    projectsBtn: "Loyihalarni ko‘rish", contactBtn: "Bog‘lanish",
    available: "O‘rganish va yangi loyihalar ustida ishlashga tayyorman",
    aboutTag: "MEN HAQIMDA", aboutTitle: "Kod yozish, o‘rganish va yaratish.",
    aboutText: "Men Tashkent, O‘zbekistondanman. Frontend dasturlash, UI/UX dizayn va sun’iy intellekt vositalariga qiziqaman. Har bir yangi loyiha orqali bilimimni oshirib, g‘oyalarni foydali raqamli mahsulotlarga aylantirishga harakat qilaman.",
    focus: "Hozirgi yo‘nalishlar", focusText: "React, JavaScript va zamonaviy web interfeyslar",
    skillsTag: "TEXNOLOGIYALAR", skillsTitle: "Ishlatadigan vositalarim",
    frontend: "Frontend", tools: "Ishlab chiqish vositalari", concepts: "React bilimlari",
    aiTag: "AI TOOLKIT", aiTitle: "AI bilan samaraliroq ishlash",
    projectsTag: "TANLANGAN ISHLAR", projectsTitle: "Loyihalar va tajribalar",
    all: "Barchasi", react: "React", js: "JavaScript", ui: "UI/UX",
    details: "Batafsil", concept: "G‘oya / ishlab chiqilmoqda",
    contactTag: "BOG‘LANISH", contactTitle: "Keling, gaplashamiz.",
    contactText: "Savolingiz yoki qiziqarli g‘oyangiz bormi? Xabar yuboring.",
    name: "Ismingiz", email: "Email manzilingiz", subject: "Mavzu", message: "Xabaringiz",
    send: "Email orqali yuborish", formNote: "Tugma email ilovangizda yangi xabar tayyorlaydi.",
    footer: "G‘oyadan interfeysgacha — doim o‘rganishda.",
    viewGithub: "GitHub profilim", close: "Yopish", made: "Yaratildi"
  },
  en: {
    nav: ["Home", "About", "Skills", "Projects", "Contact"],
    eyebrow: "HELLO, I'M",
    title: "Turning digital ideas",
    titleAccent: "into real projects",
    titleEnd: ".",
    intro: "I'm Abduazbek — an aspiring Full-Stack Developer interested in building modern web applications.",
    projectsBtn: "Explore projects", contactBtn: "Get in touch",
    available: "Open to learning and building new projects",
    aboutTag: "ABOUT ME", aboutTitle: "Learning, building and creating with code.",
    aboutText: "I'm based in Tashkent, Uzbekistan. I'm interested in frontend development, UI/UX design and artificial intelligence tools. With every project, I aim to improve my skills and turn ideas into useful digital products.",
    focus: "Current focus", focusText: "React, JavaScript and modern web interfaces",
    skillsTag: "TECHNOLOGIES", skillsTitle: "Tools I work with",
    frontend: "Frontend", tools: "Development tools", concepts: "React concepts",
    aiTag: "AI TOOLKIT", aiTitle: "Building smarter with AI",
    projectsTag: "SELECTED WORK", projectsTitle: "Projects & experiments",
    all: "All", react: "React", js: "JavaScript", ui: "UI/UX",
    details: "View details", concept: "Concept / in development",
    contactTag: "CONTACT", contactTitle: "Let's talk.",
    contactText: "Have a question or an interesting idea? Send me a message.",
    name: "Your name", email: "Your email", subject: "Subject", message: "Your message",
    send: "Prepare email", formNote: "This button opens your email app with a prepared message.",
    footer: "From idea to interface — always learning.",
    viewGithub: "Visit my GitHub", close: "Close", made: "Made with"
  },
  ru: {
    nav: ["Главная", "Обо мне", "Навыки", "Проекты", "Контакты"],
    eyebrow: "ПРИВЕТ, Я",
    title: "Превращаю цифровые идеи",
    titleAccent: "в настоящие проекты",
    titleEnd: ".",
    intro: "Я Абдуазбек — начинающий Full-Stack разработчик, которому интересно создавать современные веб-приложения.",
    projectsBtn: "Смотреть проекты", contactBtn: "Связаться",
    available: "Открыт к обучению и новым проектам",
    aboutTag: "ОБО МНЕ", aboutTitle: "Учусь, создаю и развиваюсь с помощью кода.",
    aboutText: "Я из Ташкента, Узбекистан. Интересуюсь frontend-разработкой, UI/UX-дизайном и инструментами искусственного интеллекта. С каждым проектом я стараюсь улучшать навыки и превращать идеи в полезные цифровые продукты.",
    focus: "Текущий фокус", focusText: "React, JavaScript и современные веб-интерфейсы",
    skillsTag: "ТЕХНОЛОГИИ", skillsTitle: "Инструменты, которые я использую",
    frontend: "Frontend", tools: "Инструменты разработки", concepts: "Концепции React",
    aiTag: "AI TOOLKIT", aiTitle: "Эффективная работа с AI",
    projectsTag: "ИЗБРАННЫЕ РАБОТЫ", projectsTitle: "Проекты и эксперименты",
    all: "Все", react: "React", js: "JavaScript", ui: "UI/UX",
    details: "Подробнее", concept: "Идея / в разработке",
    contactTag: "КОНТАКТЫ", contactTitle: "Давайте обсудим.",
    contactText: "Есть вопрос или интересная идея? Напишите мне.",
    name: "Ваше имя", email: "Ваш email", subject: "Тема", message: "Сообщение",
    send: "Подготовить письмо", formNote: "Кнопка откроет почтовое приложение с готовым письмом.",
    footer: "От идеи до интерфейса — всегда учусь.",
    viewGithub: "Мой GitHub", close: "Закрыть", made: "Создано с"
  }
};

const projects = [
  { id: 1, title: "Game Zone", category: "React", icon: Gamepad2, description: {
    uz: "Gaming platforma: foydalanuvchi sahifasi, boshqaruv paneli va o‘yinlar katalogi uchun konsept.",
    en: "A gaming platform concept with a user area, admin dashboard and game catalog.",
    ru: "Концепция игровой платформы с пользовательской зоной, админ-панелью и каталогом игр."
  }, stack: ["React", "Tailwind CSS", "JavaScript"], color: "peach" },
  { id: 2, title: "Perfume Shop", category: "React", icon: ShoppingBag, description: {
    uz: "Mahsulotlar katalogi, savat va sevimlilar bo‘limiga ega onlayn atir do‘koni.",
    en: "An online perfume store with a product catalog, shopping cart and favorites.",
    ru: "Интернет-магазин парфюмерии с каталогом товаров, корзиной и избранным."
  }, stack: ["React", "Tailwind CSS", "Router"], color: "sage" },
  { id: 3, title: "Admin Dashboard", category: "JavaScript", icon: LayoutDashboard, description: {
    uz: "Mahsulotlar, buyurtmalar va mijozlarni boshqarish uchun dashboard konsepti.",
    en: "A dashboard concept for managing products, orders and customers.",
    ru: "Концепция панели управления товарами, заказами и клиентами."
  }, stack: ["JavaScript", "JSON Server", "CSS"], color: "lavender" },
  { id: 4, title: "Personal Portfolio", category: "UI/UX", icon: UserRound, description: {
    uz: "Shaxsiy portfolio: ko‘nikmalar, loyihalar va aloqa ma’lumotlarini namoyish etish.",
    en: "A personal portfolio to showcase skills, projects and contact information.",
    ru: "Личное портфолио для демонстрации навыков, проектов и контактов."
  }, stack: ["React", "UI/UX", "Tailwind CSS"], color: "sand" }
];

const groups = {
  frontend: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS"],
  tools: ["VS Code", "Vite", "Git", "GitHub", "React Router", "JSON Server"],
  concepts: ["Components", "Props", "useState", "useEffect", "useRef", "Context API"]
};

function SectionHeading({ tag, title, text }) {
  return <div className="section-heading"><span className="eyebrow">{tag}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function App() {
  const [lang, setLang] = useState(() => localStorage.getItem("portfolio-lang") || "uz");
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const t = copy[lang];
  const filters = ["All", "React", "JavaScript", "UI/UX"];
  const visibleProjects = useMemo(() => filter === "All" ? projects : projects.filter(p => p.category === filter), [filter]);

  function changeLang(value) {
    setLang(value);
    localStorage.setItem("portfolio-lang", value);
  }
  function sendEmail(e) {
    e.preventDefault();
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    const url = `mailto:maxkambayevfarruh@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = url;
  }
  const navIds = ["home", "about", "skills", "projects", "contact"];

  return <div className="site-shell">
    <header className="navbar">
      <a className="brand" href="#home" aria-label="Home"><span className="brand-mark">A.</span><span>abduazizbek<span className="brand-dot">.</span></span></a>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {t.nav.map((item, i) => <a key={item} href={`#${navIds[i]}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
      </nav>
      <div className="nav-actions">
        <select aria-label="Select language" value={lang} onChange={e => changeLang(e.target.value)} className="language-select">
          <option value="uz">🇺🇿 UZ</option><option value="en">🇬🇧 EN</option><option value="ru">🇷🇺 RU</option>
        </select>
        <a className="nav-cta" href="#contact">{t.contactBtn} <ArrowUpRight size={15}/></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }} className="availability"><span className="pulse-dot"/> {t.available}</motion.div>
          <span className="eyebrow">{t.eyebrow} ABDUAZBEK</span>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1, duration: .7 }}>{t.title}<br/><span>{t.titleAccent}</span>{t.titleEnd}</motion.h1>
          <p className="hero-intro">{t.intro}</p>
          <div className="hero-buttons"><a className="button button-dark" href="#projects">{t.projectsBtn} <ArrowUpRight size={17}/></a><a className="button button-light" href="#contact">{t.contactBtn} <ArrowRight size={17}/></a></div>
          <div className="hero-social"><a href="https://github.com/Abduaz564" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href="https://t.me/beltell7" target="_blank" rel="noreferrer"><Send size={16}/> Telegram</a></div>
        </div>
        <div className="hero-visual">
          <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
          <div className="avatar-card">
            <div className="avatar-top"><span>DEVELOPER / PORTFOLIO</span><span className="tiny-stars">✳ ✳ ✳</span></div>
            <div className="avatar-art"><div className="avatar-halo"/><div className="avatar-head"><div className="hair"/><div className="face"><i/><i/><b/></div><div className="neck"/></div><div className="avatar-body"><div className="hoodie-line"/></div><div className="avatar-sparkle sparkle-a">✦</div><div className="avatar-sparkle sparkle-b">✧</div></div>
            <div className="avatar-bottom"><div><strong>Abduazbek Islamov</strong><span>Aspiring Full-Stack Developer</span></div><span className="avatar-number">01 / 03</span></div>
          </div>
          <div className="floating-chip chip-code"><Code2 size={17}/> React Developer</div>
          <div className="floating-chip chip-ai"><Sparkles size={17}/> AI Explorer</div>
        </div>
        <a className="scroll-cue" href="#about"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
      </section>

      <section className="about section-wrap" id="about">
        <div className="about-label"><span className="eyebrow">{t.aboutTag}</span><div className="about-symbol"><UserRound size={28}/></div></div>
        <div className="about-content"><SectionHeading title={t.aboutTitle} text={t.aboutText}/><div className="focus-card"><div className="focus-icon"><Layers3 size={21}/></div><div><span>{t.focus}</span><strong>{t.focusText}</strong></div><ArrowUpRight className="focus-arrow"/></div></div>
      </section>

      <section className="skills section-wrap" id="skills">
        <SectionHeading tag={t.skillsTag} title={t.skillsTitle}/>
        <div className="skill-grid">
          {Object.entries(groups).map(([key, values]) => <div className="skill-panel" key={key}><div className="panel-title"><span className="panel-icon"><Code2 size={18}/></span><h3>{t[key]}</h3></div><div className="skill-list">{values.map((v, i) => <div className="skill-pill" key={v}><span className={`skill-mini mini-${i}`}>{v.slice(0,1)}</span>{v}</div>)}</div></div>)}
        </div>
        <div className="ai-block"><div className="ai-heading"><span className="eyebrow">{t.aiTag}</span><h3>{t.aiTitle}</h3></div><div className="ai-cards">
          {[["ChatGPT","Learning, brainstorming & debugging",Bot],["Google Stitch AI","UI/UX design & interface ideas",Sparkles],["OpenCode","AI-assisted coding & development",Monitor]].map(([name, desc, Icon]) => <div className="ai-card" key={name}><div className="ai-icon"><Icon size={21}/></div><div><strong>{name}</strong><span>{desc}</span></div><ArrowUpRight size={17}/></div>)}
        </div></div>
      </section>

      <section className="projects section-wrap" id="projects">
        <SectionHeading tag={t.projectsTag} title={t.projectsTitle}/>
        <div className="project-toolbar"><div className="filter-tabs">{filters.map(f => <button key={f} className={filter === f ? "filter active" : "filter"} onClick={() => setFilter(f)}>{f === "All" ? t.all : f === "JavaScript" ? t.js : f === "UI/UX" ? t.ui : t.react}</button>)}</div><span className="project-count">0{visibleProjects.length} / 04</span></div>
        <div className="project-grid">
          <AnimatePresence mode="popLayout">{visibleProjects.map((p, i) => { const Icon = p.icon; return <motion.article layout initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} exit={{opacity:0,y:12}} transition={{duration:.25}} className="project-card" key={p.id}>
            <button className={`project-art ${p.color}`} onClick={() => setSelected(p)} aria-label={`${t.details}: ${p.title}`}><div className="art-window"><div className="window-dots"><i/><i/><i/></div><div className="art-content"><div className="art-sidebar"/><div className="art-main"><div className="art-line long"/><div className="art-line short"/><div className="art-tiles"><i/><i/><i/></div></div></div></div><div className="project-art-icon"><Icon size={29}/></div><span className="art-open"><ArrowUpRight size={18}/></span></button>
            <div className="project-info"><div><span className="project-category">{p.category} · {t.concept}</span><h3>{p.title}</h3></div><button className="round-arrow" onClick={() => setSelected(p)} aria-label={t.details}><ArrowUpRight size={18}/></button></div>
            <p className="project-description">{p.description[lang]}</p><div className="tech-tags">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
          </motion.article>})}</AnimatePresence>
        </div>
      </section>

      <section className="contact section-wrap" id="contact">
        <div className="contact-left"><span className="eyebrow">{t.contactTag}</span><h2>{t.contactTitle}</h2><p>{t.contactText}</p>
          <div className="contact-links"><a href="https://t.me/beltell7" target="_blank" rel="noreferrer"><span><Send size={18}/></span><div><small>Telegram</small><strong>@beltell7</strong></div><ArrowUpRight size={17}/></a><a href="https://github.com/Abduaz564" target="_blank" rel="noreferrer"><span><Github size={18}/></span><div><small>GitHub</small><strong>Abduaz564</strong></div><ArrowUpRight size={17}/></a><a href="mailto:maxkambayevfarruh@gmail.com"><span><Mail size={18}/></span><div><small>Email</small><strong>maxkambayevfarruh@gmail.com</strong></div><ArrowUpRight size={17}/></a></div>
        </div>
        <form className="contact-form" onSubmit={sendEmail}><h3>{t.contactBtn}</h3><div className="form-row"><label>{t.name}<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Abduazbek"/></label><label>{t.email}<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label></div><label>{t.subject}<input required value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} placeholder="Hello!"/></label><label>{t.message}<textarea required rows="4" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="..."/></label><button className="button button-dark submit-button" type="submit">{t.send} <ArrowUpRight size={17}/></button><small className="form-note">{t.formNote}</small></form>
      </section>
    </main>

    <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">A.</span><span>abduazizbek<span className="brand-dot">.</span></span></a><span>{t.footer}</span><span>© {new Date().getFullYear()} Abduazbek Islamov</span></footer>

    <AnimatePresence>{selected && <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setSelected(null)}><motion.div className="project-modal" initial={{y:20,scale:.97}} animate={{y:0,scale:1}} exit={{y:15,scale:.98}} onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)} aria-label={t.close}><X/></button><span className="eyebrow">{selected.category} · {t.concept}</span><h2>{selected.title}</h2><p>{selected.description[lang]}</p><div className="tech-tags">{selected.stack.map(s=><span key={s}>{s}</span>)}</div><a className="button button-dark modal-github" href="https://github.com/Abduaz564" target="_blank" rel="noreferrer">{t.viewGithub} <ExternalLink size={16}/></a></motion.div></motion.div>}</AnimatePresence>
  </div>;
}

export default App;