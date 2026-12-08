import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Layers3,
  Mail,
  Palette,
  Shuffle,
  Sparkles,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";

type Locale = "en" | "vi";
type WorkCategory = "all" | "brand" | "digital";
type GalleryKey = "poster" | "type" | "social" | "interface";

const emailAddress = "thanhvyduong.03@gmail.com";

const projectDetails = [
  {
    key: "cheesebunny",
    category: "brand",
    number: "01",
    image: "/images/cheesebunny-project.webp",
    url: "https://www.behance.net/gallery/250226881/CheeseBunny-Dessert-Brand-Identity",
    alt: "CheeseBunny dessert packaging with a bunny mascot, stickers, pastries, and colorful identity elements",
    role: "Brand identity · Packaging",
    tools: ["Adobe Illustrator", "Photoshop", "InDesign"],
  },
  {
    key: "onoff",
    category: "digital",
    number: "02",
    image: "/images/onoff-project.webp",
    url: "https://do-an-e-commerce.netlify.app/",
    alt: "ON&OFF lighting shop interface displayed on desktop and mobile beside sculptural lamps",
    role: "UI/UX · Responsive web",
    tools: ["Figma", "VS Code", "HTML / CSS"],
  },
] as const;

const galleryArtwork: { key: GalleryKey; image: string }[] = [
  { key: "poster", image: "/images/playground-poster.svg" },
  { key: "type", image: "/images/playground-typography.svg" },
  { key: "social", image: "/images/playground-social.svg" },
  { key: "interface", image: "/images/playground-interface.svg" },
];

const softwareTools = [
  { name: "Figma", mark: "Fi", tone: "coral" },
  { name: "Adobe Illustrator", mark: "Ai", tone: "sun" },
  { name: "Adobe Photoshop", mark: "Ps", tone: "sky" },
  { name: "Adobe InDesign", mark: "Id", tone: "coral" },
  { name: "Canva", mark: "Ca", tone: "acid" },
  { name: "VS Code", mark: "</>", tone: "sky" },
] as const;

const translations = {
  en: {
    nav: {
      label: "Main navigation",
      about: "About",
      projects: "Projects",
      playground: "Playground",
      contact: "Contact",
      language: "Choose language",
    },
    hero: {
      eyebrow: "Portfolio · 2026",
      role: "UI/UX & Graphic Designer",
      tagline:
        "I craft user-centered digital experiences and visual identities with a fresh, fearless mindset.",
      viewProjects: "View projects",
      contactMe: "Contact me",
      statusTitle: "Open to Fresher / Junior Roles",
      statusNote: "Ready for the next good challenge",
      focusTitle: "Core focus",
      focus: ["UI/UX web design", "Brand identity"],
      avatarLabel: "A little visual intro",
      avatarName: "Thanh Vy Duong",
      remixAvatar: "Remix the portrait colors",
      locationNote: "Curious by nature · Designer by choice",
    },
    about: {
      eyebrow: "01 / About",
      title: "A curious eye. An open mind.",
      story:
        "My path began in English Language and grew into design through curiosity. I bring adaptability, a love of learning, and a storyteller’s eye to every brief—turning ideas into thoughtful visuals and clear, human experiences.",
      storyNote: "Fresh perspective, thoughtful details, always learning.",
      toolsTitle: "Tools I reach for",
      toolsNote: "From first sketch to final handoff.",
      educationTitle: "Learning & education",
      courseTitle: "Graphic Design & Web Design Courses",
      courseDescription: "UI/UX and frontend fundamentals",
      degreeTitle: "Bachelor of English Language",
      degreeDescription: "Ho Chi Minh City Open University (OU)",
    },
    projects: {
      eyebrow: "02 / Selected work",
      title: "A few things I’ve made.",
      intro: "Thoughtful systems, playful details, and useful experiences.",
      filterLabel: "Filter projects",
      filters: { all: "All work", brand: "Brand identity", digital: "UI/UX & web" },
      cards: {
        cheesebunny: {
          name: "CheeseBunny",
          descriptor: "Dessert Brand Identity",
          category: "Brand identity & packaging design",
          description:
            "A playful, sweet, and memorable identity for a dessert brand—from logo and color system to typography, mascots, illustrations, and packaging mockups.",
          action: "View case study on Behance",
        },
        onoff: {
          name: "ON&OFF",
          descriptor: "Modern Lighting E-Commerce",
          category: "UI/UX design & responsive web development",
          description:
            "An end-to-end storefront for a contemporary lighting shop, with categorized mega-menus, promotional banners, product filtering, and a slide-out shopping cart.",
          action: "Visit live website",
        },
      },
      openProject: "Open project",
    },
    gallery: {
      eyebrow: "03 / Just for fun",
      title: "Creative playground",
      intro: "Small experiments, happy accidents, and ideas in progress.",
      open: "Open artwork preview",
      close: "Close artwork preview",
      items: {
        poster: {
          title: "Make room for more",
          category: "Poster study",
          description: "A bold type-led poster built around curiosity and possibility.",
        },
        type: {
          title: "Type / play",
          category: "Typography experiment",
          description: "A playful exploration of scale, rhythm, and letterforms.",
        },
        social: {
          title: "Good mood club",
          category: "Social campaign",
          description: "A bright, modular social graphic system with a little spark.",
        },
        interface: {
          title: "Small screen, big feeling",
          category: "UI component study",
          description: "An interface sketch exploring calm hierarchy and clear actions.",
        },
      },
    },
    contact: {
      eyebrow: "04 / Say hello",
      title: "Let’s create something great together!",
      description: "Have a project, an opportunity, or a good idea? I’d love to hear about it.",
      copyEmail: "Copy email",
      copied: "Email copied",
      copyError: "Please use the email link below",
      emailLabel: "Email Thanh Vy",
      socials: "Find me around the web",
      visit: "Visit",
      copyright: "Thoughtfully made with curiosity.",
    },
  },
  vi: {
    nav: {
      label: "Điều hướng chính",
      about: "Giới thiệu",
      projects: "Dự án",
      playground: "Sáng tạo",
      contact: "Liên hệ",
      language: "Chọn ngôn ngữ",
    },
    hero: {
      eyebrow: "Portfolio · 2026",
      role: "Nhà thiết kế UI/UX & Đồ họa",
      tagline:
        "Mình tạo nên trải nghiệm số lấy người dùng làm trung tâm và nhận diện thị giác bằng tư duy mới mẻ, không ngại thử thách.",
      viewProjects: "Xem dự án",
      contactMe: "Liên hệ với mình",
      statusTitle: "Sẵn sàng cho vị trí Fresher / Junior",
      statusNote: "Luôn hào hứng với thử thách mới",
      focusTitle: "Lĩnh vực tập trung",
      focus: ["Thiết kế web UI/UX", "Nhận diện thương hiệu"],
      avatarLabel: "Một chút về mình",
      avatarName: "Thanh Vy Duong",
      remixAvatar: "Đổi màu minh họa",
      locationNote: "Tò mò từ bản tính · Thiết kế từ lựa chọn",
    },
    about: {
      eyebrow: "01 / Giới thiệu",
      title: "Tò mò để quan sát. Cởi mở để học hỏi.",
      story:
        "Mình bắt đầu với ngành Ngôn ngữ Anh và tìm thấy hướng đi trong thiết kế nhờ sự tò mò. Khả năng thích nghi, tinh thần ham học và góc nhìn kể chuyện giúp mình biến ý tưởng thành hình ảnh giàu cảm xúc cùng trải nghiệm rõ ràng, thân thiện.",
      storyNote: "Góc nhìn mới, chi tiết chỉn chu, luôn học hỏi.",
      toolsTitle: "Công cụ mình sử dụng",
      toolsNote: "Từ phác thảo đầu tiên đến sản phẩm hoàn thiện.",
      educationTitle: "Học tập & giáo dục",
      courseTitle: "Khóa học Thiết kế đồ họa & Thiết kế web",
      courseDescription: "Nền tảng UI/UX và frontend",
      degreeTitle: "Cử nhân Ngôn ngữ Anh",
      degreeDescription: "Trường Đại học Mở TP. Hồ Chí Minh (OU)",
    },
    projects: {
      eyebrow: "02 / Dự án tiêu biểu",
      title: "Một vài điều mình đã tạo nên.",
      intro: "Hệ thống chỉn chu, chi tiết thú vị và trải nghiệm hữu ích.",
      filterLabel: "Lọc dự án",
      filters: { all: "Tất cả", brand: "Nhận diện thương hiệu", digital: "UI/UX & web" },
      cards: {
        cheesebunny: {
          name: "CheeseBunny",
          descriptor: "Nhận diện thương hiệu bánh ngọt",
          category: "Nhận diện thương hiệu & thiết kế bao bì",
          description:
            "Hệ thống nhận diện ngọt ngào, vui tươi và dễ nhớ cho thương hiệu bánh — từ logo, màu sắc, kiểu chữ đến linh vật, minh họa và bao bì.",
          action: "Xem case study trên Behance",
        },
        onoff: {
          name: "ON&OFF",
          descriptor: "Website thương mại điện tử đèn hiện đại",
          category: "Thiết kế UI/UX & phát triển web responsive",
          description:
            "Website bán hàng trọn vẹn cho cửa hàng đèn hiện đại, với menu danh mục, banner khuyến mãi, bộ lọc sản phẩm và giỏ hàng trượt bên cạnh.",
          action: "Truy cập website",
        },
      },
      openProject: "Mở dự án",
    },
    gallery: {
      eyebrow: "03 / Thỏa sức sáng tạo",
      title: "Góc sáng tạo",
      intro: "Những thử nghiệm nhỏ, khoảnh khắc ngẫu hứng và ý tưởng đang thành hình.",
      open: "Mở xem tác phẩm",
      close: "Đóng phần xem tác phẩm",
      items: {
        poster: {
          title: "Dành chỗ cho điều mới",
          category: "Thử nghiệm poster",
          description: "Poster đậm chất chữ, khơi gợi sự tò mò và những khả năng mới.",
        },
        type: {
          title: "Chơi cùng kiểu chữ",
          category: "Thử nghiệm typography",
          description: "Khám phá nhịp điệu, tỉ lệ và hình dáng của các con chữ.",
        },
        social: {
          title: "Câu lạc bộ tâm trạng vui",
          category: "Chiến dịch mạng xã hội",
          description: "Hệ hình ảnh mạng xã hội tươi sáng, linh hoạt và giàu năng lượng.",
        },
        interface: {
          title: "Màn hình nhỏ, cảm xúc lớn",
          category: "Thử nghiệm thành phần UI",
          description: "Phác thảo giao diện với thứ bậc nhẹ nhàng và thao tác rõ ràng.",
        },
      },
    },
    contact: {
      eyebrow: "04 / Gửi lời chào",
      title: "Cùng nhau tạo nên điều thật tuyệt!",
      description: "Bạn có dự án, cơ hội hay một ý tưởng hay? Mình rất mong được lắng nghe.",
      copyEmail: "Sao chép email",
      copied: "Đã sao chép email",
      copyError: "Bạn có thể dùng liên kết email bên dưới",
      emailLabel: "Gửi email cho Thanh Vy",
      socials: "Tìm mình trên mạng",
      visit: "Truy cập",
      copyright: "Được tạo nên bằng sự tò mò và chỉn chu.",
    },
  },
} as const;

type GallerySelection = {
  image: string;
  title: string;
  category: string;
  description: string;
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Thanh Vy Duong — UI/UX & Graphic Designer" },
      {
        name: "description",
        content:
          "Portfolio of Thanh Vy Duong, a UI/UX and graphic designer creating user-centered digital experiences and expressive visual identities.",
      },
      { property: "og:title", content: "Thanh Vy Duong — UI/UX & Graphic Designer" },
      {
        property: "og:description",
        content:
          "Explore the design portfolio of Thanh Vy Duong, featuring brand identity, packaging, UI/UX, and web design.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      },
      { threshold: 0.12 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={elementRef} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

function Portfolio() {
  const [language, setLanguage] = useState<Locale>("en");
  const [activeFilter, setActiveFilter] = useState<WorkCategory>("all");
  const [remixed, setRemixed] = useState(false);
  const [activeWork, setActiveWork] = useState<GallerySelection | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const t = translations[language];

  const visibleProjects = useMemo(
    () => projectDetails.filter((project) => activeFilter === "all" || project.category === activeFilter),
    [activeFilter],
  );

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    if (copyState === "idle") return;
    const timeout = window.setTimeout(() => setCopyState("idle"), 2200);
    return () => window.clearTimeout(timeout);
  }, [copyState]);

  useEffect(() => {
    if (!activeWork) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.querySelector<HTMLButtonElement>("[data-lightbox-close]")?.focus();
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveWork(null);
    };
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeWork]);

  const handleCopyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard is unavailable");
      await navigator.clipboard.writeText(emailAddress);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  };

  const filterOptions: { key: WorkCategory; label: string }[] = [
    { key: "all", label: t.projects.filters.all },
    { key: "brand", label: t.projects.filters.brand },
    { key: "digital", label: t.projects.filters.digital },
  ];

  const socialLinks = [
    { name: "Behance", url: "https://www.behance.net/" },
    { name: "LinkedIn", url: "https://www.linkedin.com/" },
    { name: "Facebook", url: "https://www.facebook.com/" },
  ];

  return (
    <>
      <header className="portfolio-header sticky top-0 z-40 border-b border-border">
        <div className="portfolio-shell header-layout">
          <Link to="/" className="brand-lockup" aria-label="Thanh Vy Duong — home">
            <span className="brand-mark" aria-hidden="true">
              TV
            </span>
            <span className="brand-name-wrap">
              <span className="brand-name">Thanh Vy Duong</span>
              <span className="brand-caption">Design portfolio</span>
            </span>
          </Link>

          <nav className="header-nav" aria-label={t.nav.label}>
            <a href="#about">{t.nav.about}</a>
            <a href="#projects">{t.nav.projects}</a>
            <a href="#playground">{t.nav.playground}</a>
            <a href="#contact">{t.nav.contact}</a>
          </nav>

          <div className="header-locale" role="group" aria-label={t.nav.language}>
            {(["en", "vi"] as const).map((locale) => (
              <Button
                key={locale}
                type="button"
                size="sm"
                variant={language === locale ? "default" : "ghost"}
                aria-pressed={language === locale}
                onClick={() => setLanguage(locale)}
                className="rounded-full px-3 uppercase"
              >
                {locale}
              </Button>
            ))}
          </div>
        </div>
      </header>

      <main className="portfolio-shell page-content">
        <section id="home" className="hero-layout" aria-labelledby="hero-title">
          <Reveal className="hero-main card-surface card-hover rounded-3xl border border-border bg-card p-7 md:p-10 lg:p-12">
            <div className="hero-main-top">
              <span className="eyebrow-pill">
                <span className="eyebrow-dot" aria-hidden="true" />
                {t.hero.eyebrow}
              </span>
              <Sparkles className="hero-spark" aria-hidden="true" />
            </div>

            <div className="hero-copy">
              <h1 id="hero-title" className="font-display text-5xl font-bold leading-[0.98] md:text-7xl">
                Thanh Vy Duong<span className="hero-period">.</span>
              </h1>
              <p className="hero-role">{t.hero.role}</p>
              <p className="hero-tagline">{t.hero.tagline}</p>
              <div className="hero-actions">
                <Button asChild className="rounded-full px-5 py-5">
                  <a href="#projects">
                    {t.hero.viewProjects}
                    <ArrowDownRight aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild variant="outline" className="rounded-full px-5 py-5">
                  <a href="#contact">{t.hero.contactMe}</a>
                </Button>
              </div>
            </div>

            <div className="hero-main-bottom">
              <span>{t.hero.locationNote}</span>
              <span className="hero-index" aria-hidden="true">
                01 — 04
              </span>
            </div>
          </Reveal>

          <div className="hero-side-grid">
            <Reveal className="availability-card rounded-3xl border border-border bg-acid p-5 md:p-6">
              <div className="availability-heading">
                <span className="availability-indicator" aria-hidden="true" />
                <span>{t.hero.statusNote}</span>
              </div>
              <p>{t.hero.statusTitle}</p>
            </Reveal>

            <Reveal className="focus-card card-surface card-hover rounded-3xl border border-border bg-card p-5 md:p-6">
              <span className="card-kicker">{t.hero.focusTitle}</span>
              <div className="focus-tags">
                {t.hero.focus.map((focus) => (
                  <span key={focus} className="focus-tag">
                    {focus}
                  </span>
                ))}
              </div>
              <Palette className="focus-icon" aria-hidden="true" />
            </Reveal>

            <Reveal className="avatar-wrap">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setRemixed((current) => !current)}
                aria-label={t.hero.remixAvatar}
                className={`avatar-tile rounded-3xl ${remixed ? "avatar-tile--remixed" : ""}`}
              >
                <span className="avatar-tile-top">{t.hero.avatarLabel}</span>
                <span className="avatar-art" aria-hidden="true">
                  <span className="avatar-art-backplate" />
                  <span className="avatar-art-paper" />
                  <span className="avatar-art-letter">TV</span>
                  <span className="avatar-art-star">✳</span>
                </span>
                <span className="avatar-tile-bottom">
                  <span>{t.hero.avatarName}</span>
                  <Shuffle aria-hidden="true" />
                </span>
              </Button>
            </Reveal>
          </div>
        </section>

        <section id="about" className="content-section" aria-labelledby="about-title">
          <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} />
          <div className="about-grid">
            <Reveal className="about-story rounded-3xl border border-foreground bg-foreground p-6 text-background md:p-8">
              <div className="section-card-icon">
                <Sparkles aria-hidden="true" />
              </div>
              <p className="about-story-copy">{t.about.story}</p>
              <p className="about-story-note">{t.about.storyNote}</p>
            </Reveal>

            <Reveal className="tools-card card-surface card-hover rounded-3xl border border-border bg-card p-6 md:p-8">
              <div className="section-card-heading">
                <div className="section-card-icon section-card-icon--acid">
                  <Code2 aria-hidden="true" />
                </div>
                <div>
                  <h3>{t.about.toolsTitle}</h3>
                  <p>{t.about.toolsNote}</p>
                </div>
              </div>
              <div className="tools-grid">
                {softwareTools.map((tool) => (
                  <div key={tool.name} className="tool-badge">
                    <span className={`tool-mark tool-mark--${tool.tone}`} aria-hidden="true">
                      {tool.mark}
                    </span>
                    <span>{tool.name}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className="education-card card-surface card-hover rounded-3xl border border-border bg-card p-6 md:p-8">
              <div className="section-card-heading">
                <div className="section-card-icon section-card-icon--coral">
                  <Layers3 aria-hidden="true" />
                </div>
                <div>
                  <h3>{t.about.educationTitle}</h3>
                  <p>2021 — 2025 / 2025 — Present</p>
                </div>
              </div>
              <div className="education-list">
                <article className="education-entry">
                  <span className="education-year">2025 — Present</span>
                  <h4>{t.about.courseTitle}</h4>
                  <p>{t.about.courseDescription}</p>
                </article>
                <article className="education-entry">
                  <span className="education-year">2021 — 2025</span>
                  <h4>{t.about.degreeTitle}</h4>
                  <p>{t.about.degreeDescription}</p>
                </article>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="projects" className="content-section" aria-labelledby="projects-title">
          <div className="section-heading-row">
            <SectionHeading eyebrow={t.projects.eyebrow} title={t.projects.title} />
            <p className="section-intro">{t.projects.intro}</p>
          </div>

          <div className="project-filters" role="group" aria-label={t.projects.filterLabel}>
            {filterOptions.map((option) => (
              <Button
                key={option.key}
                type="button"
                size="sm"
                variant={activeFilter === option.key ? "default" : "outline"}
                aria-pressed={activeFilter === option.key}
                onClick={() => setActiveFilter(option.key)}
                className="rounded-full px-4"
              >
                {option.label}
              </Button>
            ))}
          </div>

          <div className="project-grid">
            {visibleProjects.map((project) => {
              const card = translations[language].projects.cards[project.key];
              const alt = language === "en" ? project.alt : `${card.name} — ${card.descriptor}`;

              return (
                <Reveal key={project.key} className="project-card card-surface card-hover rounded-3xl border border-border bg-card">
                  <a
                    className="project-image-frame"
                    href={project.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${t.projects.openProject}: ${card.name}`}
                  >
                    <img src={project.image} alt={alt} className="project-image" loading="lazy" />
                    <span className="project-image-index">{project.number} / 02</span>
                    <span className="project-image-arrow" aria-hidden="true">
                      <ArrowUpRight />
                    </span>
                  </a>
                  <div className="project-card-body">
                    <div className="project-card-topline">
                      <span className="project-category">{card.category}</span>
                      <span className="project-role">{project.role}</span>
                    </div>
                    <h3>{card.name}</h3>
                    <p className="project-descriptor">{card.descriptor}</p>
                    <p className="project-description">{card.description}</p>
                    <div className="project-tools" aria-label={language === "en" ? "Tools used" : "Công cụ sử dụng"}>
                      {project.tools.map((tool) => (
                        <span key={tool}>{tool}</span>
                      ))}
                    </div>
                    <Button asChild className="project-action rounded-full">
                      <a href={project.url} target="_blank" rel="noreferrer noopener">
                        {card.action}
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                    </Button>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section id="playground" className="content-section" aria-labelledby="playground-title">
          <div className="section-heading-row">
            <SectionHeading eyebrow={t.gallery.eyebrow} title={t.gallery.title} />
            <p className="section-intro">{t.gallery.intro}</p>
          </div>

          <div className="gallery-grid">
            {galleryArtwork.map((artwork) => {
              const item = t.gallery.items[artwork.key];
              return (
                <Reveal key={artwork.key} className="gallery-item">
                  <Button
                    type="button"
                    variant="ghost"
                    className="gallery-button rounded-3xl border border-border bg-card"
                    aria-label={`${item.title}. ${t.gallery.open}`}
                    onClick={() => setActiveWork({ image: artwork.image, ...item })}
                  >
                    <span className="gallery-image-frame">
                      <img src={artwork.image} alt={item.description} loading="lazy" />
                    </span>
                    <span className="gallery-caption">
                      <span>
                        <span className="gallery-category">{item.category}</span>
                        <span className="gallery-title">{item.title}</span>
                      </span>
                      <ArrowUpRight aria-hidden="true" />
                    </span>
                  </Button>
                </Reveal>
              );
            })}
          </div>
        </section>
      </main>

      <footer id="contact" className="portfolio-shell footer-shell">
        <section className="contact-panel rounded-3xl bg-foreground p-7 text-background md:p-10 lg:p-12" aria-labelledby="contact-title">
          <div className="contact-copy">
            <span className="contact-eyebrow">{t.contact.eyebrow}</span>
            <h2 id="contact-title" className="font-display text-4xl font-bold leading-tight md:text-5xl">
              {t.contact.title}
            </h2>
            <p>{t.contact.description}</p>
          </div>
          <div className="contact-actions">
            <Button type="button" onClick={handleCopyEmail} className="rounded-full px-5 py-5">
              {copyState === "copied" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
              {copyState === "copied" ? t.contact.copied : copyState === "error" ? t.contact.copyError : t.contact.copyEmail}
            </Button>
            <Button asChild variant="outline" className="contact-email-link rounded-full border-background/40 bg-transparent text-background hover:bg-background/10 hover:text-background">
              <a href={`mailto:${emailAddress}`} aria-label={t.contact.emailLabel}>
                <Mail aria-hidden="true" />
                {emailAddress}
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </section>

        <div className="footer-bottom">
          <span className="footer-note">© 2026 Thanh Vy Duong · {t.contact.copyright}</span>
          <div className="footer-socials">
            <span>{t.contact.socials}</span>
            {socialLinks.map((social) => (
              <Button key={social.name} asChild variant="ghost" size="sm" className="footer-social-link rounded-full">
                <a href={social.url} target="_blank" rel="noreferrer noopener" aria-label={`${t.contact.visit} ${social.name}`}>
                  {social.name}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            ))}
          </div>
        </div>
      </footer>

      {activeWork && (
        <div className="lightbox-backdrop" onClick={() => setActiveWork(null)} role="presentation">
          <div
            className="lightbox-panel"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeWork.title} — ${activeWork.category}`}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="lightbox-topline">
              <div>
                <p>{activeWork.category}</p>
                <h2>{activeWork.title}</h2>
              </div>
              <Button
                type="button"
                variant="outline"
                size="icon"
                data-lightbox-close
                aria-label={t.gallery.close}
                onClick={() => setActiveWork(null)}
                className="rounded-full"
              >
                <X aria-hidden="true" />
              </Button>
            </div>
            <img src={activeWork.image} alt={activeWork.description} className="lightbox-image" />
            <p className="lightbox-description">{activeWork.description}</p>
          </div>
        </div>
      )}
    </>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="section-heading-block">
      <span className="section-eyebrow">{eyebrow}</span>
      <h2 className="font-display text-3xl font-bold leading-tight md:text-4xl">{title}</h2>
    </div>
  );
}