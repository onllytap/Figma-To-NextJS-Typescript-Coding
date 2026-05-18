"use client";

import Image from "next/image";
import { useEffect } from "react";

type AssetProps = {
  src: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
};

const featureCards = [
  {
    title: "Clients",
    copy: "Manage all aspects of your clients in one place.",
    image: "/img/Clients.png",
    size: [180, 180],
  },
  {
    title: "Projects",
    copy: "Deliver your projects on time and on budget.",
    image: "/img/Frame.png",
    size: [144, 140],
    horizontal: true,
  },
  {
    title: "Prospects",
    copy: "Capture all your leads and opportunities easily.",
    image: "/img/6982901_3353179 1.png",
    size: [144, 140],
    horizontal: true,
  },
  {
    title: "Team Work",
    copy: "Collaboration between your team members easily.",
    image: "/img/5426167_2808350 1.png",
    size: [243, 243],
  },
];

const productivityBullets = [
  "Project templates to kick-start a new project",
  "Clone task to speed your time to action",
  "Communicate and collaborate with your team and clients",
  "Time tracking for the whole team",
];

const projectBullets = [
  "Easily see the progress of your project",
  "Collaborate with team members",
  "Break down your project into milestones and tasks",
];

const tools = [
  {
    title: "Tasks",
    copy: "Work through your task efficiently and intuitively.",
    image: "/img/Frame 34.png",
    size: [180, 185],
    className: "tool-top tool-tasks",
  },
  {
    title: "Invoicing",
    copy: "Invoice your clients and accept payments easily",
    image: "/img/Frame 35.png",
    size: [180, 180],
    className: "tool-top tool-invoicing",
  },
  {
    title: "Estimates",
    copy: "Quickly send your clients estimates and proposals",
    image: "/img/Frame.png",
    size: [144, 140],
    className: "tool-top tool-estimates",
  },
  {
    title: "User Roles",
    copy: "Control the resources your team members can access",
    image: "/img/5426167_2808350 1.png",
    size: [243, 243],
    className: "tool-large tool-user-roles",
  },
  {
    title: "Help Desk",
    copy: "Use the helpdesk to provide support for your clients",
    image: "/img/11786051_4812487 1.png",
    size: [180, 180],
    className: "tool-wide tool-help-desk",
  },
  {
    title: "Time Tracking",
    copy: "Advanced time tracking so you never miss a minute of time spent",
    image: "/img/Frame 22.png",
    size: [676, 182],
    className: "tool-wide tool-time-tracking tool-crop-source",
  },
  {
    title: "Work From Anywhere",
    copy: "Your team can now easily connect and work from anywhere",
    image: "/img/11786051_4812487 1.png",
    size: [180, 180],
    className: "tool-wide tool-work-anywhere",
  },
  {
    title: "Subscriptions",
    copy: "Accept recurring payments via Stripe, using the subscription feature",
    image: "/img/Frame 24.png",
    size: [141, 32],
    className: "tool-large tool-subscriptions",
  },
  {
    title: "Knowledgebase",
    copy: "Create engaging articles easily share information with all your stakeholders",
    image: "/img/Frame 23.png",
    size: [408, 88],
    className: "tool-wide tool-knowledgebase tool-text-asset",
  },
];

const footer = {
  Product: ["Store", "Developer", "Teams", "Pro", "API Docs", "Pricing", "Changelog"],
  Company: ["Careers", "Manifesto", "Privacy policy", "Terms of Service", "DPA", "Press Kit", "Contact"],
  Community: ["Community stories", "Slack", "Twitter", "GigHub", "Dribbble"],
};

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealVisible = () => {
      nodes.forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          node.dataset.visible = "true";
        }
      });
    };

    if (reduced) {
      nodes.forEach((node) => {
        node.dataset.visible = "true";
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.visible = "true";
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px", threshold: 0.01 },
    );

    nodes.forEach((node) => observer.observe(node));
    revealVisible();
    window.addEventListener("scroll", revealVisible, { passive: true });
    window.addEventListener("resize", revealVisible);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", revealVisible);
      window.removeEventListener("resize", revealVisible);
    };
  }, []);
}

function Asset({ src, width, height, className, priority }: Readonly<AssetProps>) {
  return <Image alt="" className={className} height={height} priority={priority} src={src} width={width} />;
}

function Button({
  children,
  tone = "fill",
  large = false,
}: Readonly<{ children: React.ReactNode; tone?: "fill" | "stroke" | "ghost"; large?: boolean }>) {
  return (
    <a className={`button button-${tone}${large ? " button-large" : ""}`} href="#start">
      {children}
    </a>
  );
}

function Dashboard({ large = false }: Readonly<{ large?: boolean }>) {
  return (
    <div className={`dashboard ${large ? "dashboard-large" : ""}`}>
      <div className="dash-left">
        <Asset src="/img/Screenshot big.png" width={280} height={541} />
      </div>
      <div className="dash-right">
        <p>3 priorities</p>
        <h3>Today&apos;s activity</h3>
        <Asset src="/img/Frame 15.png" width={295} height={44} />
        <Asset src="/img/Frame 16.png" width={295} height={44} />
        <Asset src="/img/Frame 17.png" width={295} height={44} />
        {large ? <Asset src="/img/Frame 18.png" width={295} height={44} /> : null}
      </div>
    </div>
  );
}

function CheckList({ items }: Readonly<{ items: string[] }>) {
  return (
    <ul className="check-list">
      {items.map((item) => (
        <li key={item}>
          <span>✓</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-surface" />
      <header className="nav">
        <div className="wordmark">MAX<span>.</span></div>
        <nav>
          <Button tone="ghost">Max Enterprise</Button>
          <Button tone="ghost">Pricing</Button>
          <Button tone="stroke">START</Button>
          <Button>GET STARTED</Button>
        </nav>
      </header>

      <div className="hero-copy" data-reveal data-visible="true">
        <h1>Track insights across the web without having to read everything</h1>
        <p>
          You tell Max AI what&apos;s important to you and it flags the important insights from everywhere,
          including news sites, blogs and newsletters
        </p>
        <div className="hero-actions">
          <Button tone="stroke">FREE TRIAL</Button>
          <Button>Get started</Button>
        </div>
      </div>

      <div className="hero-visual" data-reveal data-visible="true">
        <Dashboard />
        <Asset className="float left-s1" src="/img/left-s1.png" width={244} height={232} />
        <Asset className="float right-lg1" src="/img/right-lg1.png" width={331} height={301} />
        <Asset className="float right-sm2" src="/img/right-sm2.png" width={281} height={200} />
        <Asset className="float light-sm3" src="/img/light-sm3.png" width={224} height={201} />
        <Asset className="float dw-card" src="/img/dw.png" width={476} height={238} />
      </div>

      <div className="logo-clouds" data-reveal data-visible="true">
        <Asset src="/img/Logos Section.png" width={1110} height={110} />
      </div>
    </section>
  );
}

function Features() {
  return (
    <section className="features texture-section" data-reveal>
      <div className="section-title">
        <span>OUR FEATURES</span>
        <h2>All the important tools that you need</h2>
      </div>
      <div className="feature-layout">
        <article className="feature-card tall">
          <Asset src={featureCards[0].image} width={featureCards[0].size[0]} height={featureCards[0].size[1]} />
          <h3>{featureCards[0].title}</h3>
          <p>{featureCards[0].copy}</p>
        </article>
        <div className="feature-middle">
          {featureCards.slice(1, 3).map((card) => (
            <article className="feature-card horizontal" key={card.title}>
              <Asset src={card.image} width={card.size[0]} height={card.size[1]} />
              <div>
                <h3>{card.title}</h3>
                <p>{card.copy}</p>
              </div>
            </article>
          ))}
        </div>
        <article className="feature-card tall">
          <Asset src={featureCards[3].image} width={featureCards[3].size[0]} height={featureCards[3].size[1]} />
          <h3>{featureCards[3].title}</h3>
          <p>{featureCards[3].copy}</p>
        </article>
      </div>
    </section>
  );
}

function Productivity() {
  return (
    <section className="split split-productivity" data-reveal>
      <Dashboard large />
      <div className="split-copy">
        <p>INCREASE YOUR PRODUCTIVITY</p>
        <h2>Software that your team will love</h2>
        <span>Our application comes with a host of features that are designed to help increase your entire team&apos;s productivity.</span>
        <CheckList items={productivityBullets} />
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="cta" data-reveal>
      <h2>One tool to replace them all</h2>
      <p>Forget about jumping from one tool to another, just to get the job done.</p>
      <p>With our CRM, you get all the tools that you need in a single, easy to use application.</p>
      <div>
        <Button large>CREATE ACCOUNT</Button>
        <Button tone="stroke" large>SEE PRICING</Button>
      </div>
    </section>
  );
}

function ProjectManagement() {
  return (
    <section className="split project" data-reveal>
      <div className="split-copy">
        <p>ADVANCED PROJECT MANAGEMENT</p>
        <h2>Beat your project deadlines</h2>
        <span>
          Our CRM gives you the right tools to manage, collaborate and complete your projects on time.
          Your clients will be happy and your team will be happy.
        </span>
        <CheckList items={projectBullets} />
      </div>
      <Dashboard large />
    </section>
  );
}

function Tools() {
  return (
    <section className="tools texture-section" data-reveal>
      <div className="section-title">
        <span>OUR FEATURES</span>
        <h2>All the important tools that you need</h2>
      </div>
      <div className="tools-grid">
        {tools.map((tool) => (
          <article className={`tool-card ${tool.className}`} key={tool.title}>
            <div className="tool-illustration">
              <Asset src={tool.image} width={tool.size[0]} height={tool.size[1]} />
            </div>
            <h3>{tool.title}</h3>
            <p>{tool.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Analytics() {
  return (
    <section className="analytics texture-section" data-reveal>
      <div className="analytics-title">
        <h2>Productivity Redefined</h2>
        <p>The complete productivity tool for your business</p>
      </div>
      <div className="tabs">
        {["Tasks", "Invoices", "Support Tickets", "Clients", "Leads", "Knowledges"].map((item, index) => (
          <span className={index === 0 ? "active" : ""} key={item}>{item}</span>
        ))}
      </div>
      <div className="chart-device">
        <Dashboard />
        <div className="chart-area">
          <Asset src="/img/chart section.png" width={798} height={515} />
        </div>
      </div>
      <div className="analytics-actions">
        <Button large>CREATE ACCOUNT</Button>
        <Button tone="stroke" large>SEE PRICING</Button>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer" data-reveal>
      <div className="footer-brand">
        <span className="mark">M</span>
        <strong>MAX</strong>
      </div>
      <div className="footer-links">
        {Object.entries(footer).map(([title, links]) => (
          <div key={title}>
            <h3>{title}</h3>
            {links.map((link) => <a href="#" key={link}>{link}</a>)}
          </div>
        ))}
      </div>
    </footer>
  );
}

export default function Home() {
  useReveal();

  return (
    <main className="landing">
      <Hero />
      <Features />
      <Productivity />
      <Cta />
      <ProjectManagement />
      <Tools />
      <Analytics />
      <Footer />
    </main>
  );
}
