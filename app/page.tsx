"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  MotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

const galleryImages = [
  "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
  "https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif",
  "https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif",
  "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
  "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
  "https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif",
  "https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif",
  "https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif",
  "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
  "https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif",
  "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif",
  "https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif",
  "https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif",
  "https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif",
  "https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif",
  "https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif",
  "https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif",
  "https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif",
  "https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif",
];

const experiences = [
  {
    number: "01",
    title: "Research",
    body: "XGBoost–SHAP 기반 고속도로 사고 심각도 분석, 교통정책과 공공자전거 이용 변화, 토지이용과 시간대별 OD 패턴까지 3건의 연구를 진행하고 있습니다.",
  },
  {
    number: "02",
    title: "Competition",
    body: "공공데이터·빅데이터·AI·ERP 아이디어 분야에서 5건의 공모전을 완료했고, 캠퍼스혁신파크 아이디어와 학습포트폴리오 공모전에서 수상했습니다.",
  },
  {
    number: "03",
    title: "Campus Activity",
    body: "HNU 학습튜터링, 재학생 교육 기획 평가단, 시스템운영팀 모니터링단, 고교-대학연계 리빙랩과 학술제에 참여했습니다.",
  },
  {
    number: "04",
    title: "External Activity",
    body: "ABC 프로젝트 멘토링을 통해 프로젝트 수행 과정을 함께 설계하고 전달했으며, ETRI 하계 연구연수생 지원 경험을 기록했습니다.",
  },
  {
    number: "05",
    title: "Data Storytelling",
    body: "복잡한 분석을 모델 성능에만 머물게 하지 않고, 의사결정자가 이해하고 활용할 수 있는 질문·시각·이야기로 번역합니다.",
  },
];

const projects = [
  {
    number: "01",
    category: "APTE · RESEARCH",
    title: "Freeway crash severity with XGBoost–SHAP",
    status: "진행 중",
    images: [galleryImages[5], galleryImages[3], galleryImages[0]],
  },
  {
    number: "02",
    category: "한국ITS학회 · RESEARCH",
    title: "교통정책과 서울시 공공자전거 이용 변화",
    status: "진행 중",
    images: [galleryImages[7], galleryImages[8], galleryImages[16]],
  },
  {
    number: "03",
    category: "URBAN MOBILITY · RESEARCH",
    title: "토지이용 특성과 시간대별 공공자전거 OD 패턴",
    status: "진행 중",
    images: [galleryImages[12], galleryImages[14], galleryImages[20]],
  },
];

const fadeEase = [0.25, 0.1, 0.25, 1] as [number, number, number, number];

function FadeIn({
  children,
  className,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{ delay, duration, ease: fadeEase }}
    >
      {children}
    </motion.div>
  );
}

function ContactButton({ label = "Contact me" }: { label?: string }) {
  return (
    <a href="#contact" className="contact-button">
      <span>{label}</span>
      <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  );
}

function Magnet({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  const move = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const bounds = ref.current.getBoundingClientRect();
    const x = event.clientX - (bounds.left + bounds.width / 2);
    const y = event.clientY - (bounds.top + bounds.height / 2);
    setActive(true);
    setPosition({ x: x / 3, y: y / 3 });
  };

  return (
    <div
      ref={ref}
      className="magnet"
      onMouseMove={move}
      onMouseLeave={() => {
        setActive(false);
        setPosition({ x: 0, y: 0 });
      }}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        transition: active ? "transform .3s ease-out" : "transform .6s ease-in-out",
      }}
    >
      {children}
    </div>
  );
}

function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const update = () => {
      if (!sectionRef.current) return;
      const sectionTop = sectionRef.current.offsetTop;
      setOffset((window.scrollY - sectionTop + window.innerHeight) * 0.3);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const firstRow = galleryImages.slice(0, 11);
  const secondRow = galleryImages.slice(11);

  return (
    <section ref={sectionRef} className="marquee-section" aria-label="프로젝트 비주얼 갤러리">
      <div className="marquee-row" style={{ transform: `translate3d(${offset - 600}px,0,0)` }}>
        {[...firstRow, ...firstRow, ...firstRow].map((src, index) => (
          <img key={`${src}-${index}`} src={src} alt="" loading="lazy" aria-hidden="true" />
        ))}
      </div>
      <div className="marquee-row" style={{ transform: `translate3d(${-offset - 2700}px,0,0)` }}>
        {[...secondRow, ...secondRow, ...secondRow].map((src, index) => (
          <img key={`${src}-${index}`} src={src} alt="" loading="lazy" aria-hidden="true" />
        ))}
      </div>
    </section>
  );
}

function AnimatedCharacter({
  character,
  progress,
  start,
  end,
}: {
  character: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const opacity = useTransform(progress, [start, end], [0.18, 1]);
  return <motion.span style={{ opacity }}>{character}</motion.span>;
}

function AnimatedText({ children }: { children: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.2"] });
  const chars = [...children];

  return (
    <p ref={ref} className="animated-text">
      {chars.map((character, index) => {
        const start = index / chars.length;
        const end = Math.min(1, start + 1 / chars.length + 0.025);
        return (
          <AnimatedCharacter
            key={`${character}-${index}`}
            character={character}
            progress={scrollYProgress}
            start={start}
            end={end}
          />
        );
      })}
    </p>
  );
}

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const targetScale = 1 - (projects.length - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div ref={ref} className="project-card-space">
      <motion.article
        className="project-card"
        style={{ scale, top: `calc(6rem + ${index * 28}px)` }}
      >
        <div className="project-card-head">
          <span className="project-number">{project.number}</span>
          <div className="project-name">
            <span>{project.category}</span>
            <h3>{project.title}</h3>
          </div>
          <span className="live-project"><Sparkles size={16} /> {project.status}</span>
        </div>
        <div className="project-images">
          <div className="project-images-left">
            <img src={project.images[0]} alt={`${project.title} 비주얼 1`} loading="lazy" />
            <img src={project.images[1]} alt={`${project.title} 비주얼 2`} loading="lazy" />
          </div>
          <img className="project-image-main" src={project.images[2]} alt={`${project.title} 메인 비주얼`} loading="lazy" />
        </div>
      </motion.article>
    </div>
  );
}

export default function Home() {
  return (
    <main className="site-wrapper">
      <section className="hero-section" id="top">
        <FadeIn className="hero-nav" y={-20}>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </FadeIn>

        <div className="hero-title-clip">
          <FadeIn delay={0.15} y={40}>
            <h1 className="hero-heading hero-title">Hi, i&apos;m Seong Jae</h1>
          </FadeIn>
        </div>

        <FadeIn className="hero-portrait" delay={0.6} y={30}>
          <Magnet>
            <img
              src="/profile-character.png"
              alt="이성재의 3D 캐릭터 프로필"
            />
          </Magnet>
        </FadeIn>

        <div className="hero-bottom-bar">
          <FadeIn delay={0.35} y={20}>
            <p>데이터와 AI로 도시의 움직임을 읽고 검증 가능한 해답을 만드는 연구자</p>
          </FadeIn>
          <FadeIn delay={0.5} y={20}>
            <ContactButton label="View portfolio" />
          </FadeIn>
        </div>
      </section>

      <MarqueeSection />

      <section className="about-section" id="about">
        <FadeIn className="about-object object-moon" delay={0.1} x={-80} y={0} duration={0.9}>
          <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png" alt="" aria-hidden="true" />
        </FadeIn>
        <FadeIn className="about-object object-left" delay={0.25} x={-80} y={0} duration={0.9}>
          <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png" alt="" aria-hidden="true" />
        </FadeIn>
        <FadeIn className="about-object object-lego" delay={0.15} x={80} y={0} duration={0.9}>
          <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png" alt="" aria-hidden="true" />
        </FadeIn>
        <FadeIn className="about-object object-right" delay={0.3} x={80} y={0} duration={0.9}>
          <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png" alt="" aria-hidden="true" />
        </FadeIn>

        <div className="about-content">
          <FadeIn y={40}>
            <h2 className="hero-heading section-title">About me</h2>
          </FadeIn>
          <AnimatedText>
            공공데이터 분석, 교통·도시 연구, 머신러닝 프로젝트를 통해 복잡한 현상을 명확한 질문과 검증 가능한 결과로 바꿉니다. 튜터링과 멘토링, 교육 기획 경험을 바탕으로 분석 과정을 다른 사람의 언어로 설명하고 함께 사용할 수 있는 결과를 만드는 일을 좋아합니다.
          </AnimatedText>
          <ContactButton label="Explore projects" />
        </div>
      </section>

      <section className="experience-section" id="experience">
        <FadeIn>
          <h2 className="experience-title">Experience</h2>
        </FadeIn>
        <div className="experience-list">
          {experiences.map((item, index) => (
            <FadeIn key={item.number} delay={index * 0.1}>
              <article className="experience-item">
                <span className="experience-number">{item.number}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="projects-section" id="projects">
        <FadeIn>
          <h2 className="hero-heading projects-title">Project</h2>
        </FadeIn>
        <div className="projects-stack">
          {projects.map((project, index) => (
            <ProjectCard key={project.number} project={project} index={index} />
          ))}
        </div>
      </section>

      <footer id="contact">
        <span>LEE SEONG JAE · DATA & AI PORTFOLIO</span>
        <a href="#top">Back to top <ArrowUpRight size={17} /></a>
      </footer>
    </main>
  );
}
