import { useState, useRef, useEffect } from "react";
import UseAnimations from "react-useanimations";
import arrowUpRightIcon from "react-useanimations/lib/arrowUpRight";
import githubIcon from "react-useanimations/lib/github";
import DailyDrivers from "./DailyDrivers";
import { PROJECTS } from "../data/projects";
import { ICON_BRANDS } from "../data/iconBrands.js";


export { PROJECT_COUNT };

const Eyebrow = () => (
  <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor" style={{ marginRight: 6 }} aria-hidden="true">
    <path d="M4 0L8 4L4 8L0 4Z" />
  </svg>
);

const PROJECT_COUNT = PROJECTS.filter((p) => p.id !== "more").length;

function Marks({ logos }) {
  return (
    <span className="prj-marks" aria-hidden="true">
      {logos.map((src) => {
        const brand = ICON_BRANDS[src];
        if (!brand?.color) {
          return <img key={src} className="prj-mark-img" src={src} alt="" width={22} height={22} loading="lazy" decoding="async" />;
        }
        return (
          <span
            key={src}
            className="prj-mark"
            style={{
              "--icon-url": `url('${src}')`,
              "--brand-color": brand.color,
              "--brand-color-dark": brand.darkColor ?? brand.color,
            }}
          />
        );
      })}
    </span>
  );
}

function StoryDrawer({ project, onClose }) {
  const panelRef = useRef(null);
  useEffect(() => {
    const panel = panelRef.current;
    /* aria-modal tells assistive tech the page behind is inert, so Tab has
       to stop at the drawer edges instead of walking out to the cards. */
    const focusables = () =>
      panel ? [...panel.querySelectorAll('a[href], button:not([disabled])')] : [];
    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const leavingBackwards = e.shiftKey && (document.activeElement === first || document.activeElement === panel);
      if (leavingBackwards) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    if (panel) panel.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);
  return (
    <div className="story-overlay" onClick={onClose}>
      <aside
        className="story-panel"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} build story`}
        ref={panelRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="story-close" onClick={onClose} aria-label="Close build story">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            <path d="M3 3l10 10M13 3L3 13" />
          </svg>
        </button>
        <span className="prj-kicker">Build story</span>
        <h3 className="story-title">{project.title}</h3>
        {project.shot && (
          <span className="story-shot">
            <img src={project.shot} alt={`${project.title} screenshot`} />
          </span>
        )}
        <div className="story-block">
          <span className="story-label">The problem</span>
          <p>{project.story.problem}</p>
        </div>
        <div className="story-block">
          <span className="story-label">The approach</span>
          <p>{project.story.approach}</p>
        </div>
        <p className="story-proof">
          <UseAnimations animation={githubIcon} size={15} />
          {project.story.proof}
        </p>
        <div className="story-actions">
          {project.demo && (
            <a className="story-btn story-btn--primary" href={project.demo} target="_blank" rel="noopener noreferrer">
              Open the live build
              <UseAnimations animation={arrowUpRightIcon} size={16} />
            </a>
          )}
          {project.code && (
            <a className="story-btn" href={project.code} target="_blank" rel="noopener noreferrer">
              View the code
            </a>
          )}
        </div>
      </aside>
    </div>
  );
}

function ProjectCard({ project, onStory }) {
  const href = project.demo || project.code;
  /* A project with neither a live site nor a public repo still earns a card,
     but not a link: an <a> with no href is a control that does nothing. */
  const CardTag = href ? "a" : "div";
  const cardSpan = project.wide
    ? " prj-card--wide"
    : project.flag && !project.story
      ? " prj-card--flag"
      : project.hl
        ? " prj-card--hl"
        : "";
  const wrapSpan = project.wide
    ? " prj-cardwrap--wide"
    : project.flag
      ? " prj-cardwrap--flag"
      : project.hl
        ? " prj-cardwrap--hl"
        : "";
  const card = (
    <CardTag
      className={`prj-card${href ? "" : " prj-card--static"}${cardSpan}`}
      {...(href ? { href, target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="prj-card-head">
        <Marks logos={project.logos} />
        <span className="prj-kicker">{project.kicker}</span>
        <span className="prj-title">{project.title}</span>
        <span className="prj-desc">{project.desc}</span>
        <span className="card-tags">
          {project.tags.map((t) => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </span>
        {href && (
          <span className="prj-arrow" aria-hidden="true">
            <UseAnimations animation={arrowUpRightIcon} size={18} />
          </span>
        )}
      </span>
      {project.shot && (
        <span className="prj-shot">
          <img src={project.shot} alt={`${project.title} screenshot`} loading="lazy" decoding="async" />
        </span>
      )}
    </CardTag>
  );
  if (!project.story) return card;
  return (
    <div className={`prj-cardwrap${wrapSpan}`}>
      <button
        type="button"
        className="prj-story-btn"
        onClick={(e) => onStory(project, e.currentTarget)}
      >
        Read the build story
      </button>
      {card}
    </div>
  );
}

export default function ProjectsGrid() {
  const [story, setStory] = useState(null);
  const storyTrigger = useRef(null);
  const openStory = (project, trigger) => {
    storyTrigger.current = trigger;
    setStory(project);
  };
  const closeStory = () => {
    setStory(null);
    if (storyTrigger.current) storyTrigger.current.focus();
  };
  return (
    <div className="prj">
      <header className="prj-head reveal">
        <div className="prj-headline">
          <div className="prj-heading">
            <div className="section-eyebrow">
              <Eyebrow /> Projects
            </div>
            <h1 className="prj-title-lg">Real apps, sites and builds you can open.</h1>
          </div>
          {/* The template's answer to "don't make them scroll to the bottom to
              reach me": a pill parked beside the headline that jumps straight
              to Contact. It is an anchor, not a route, because v2 is one page
              and `html { scroll-behavior: smooth }` already smooth-scrolls. */}
          <a className="prj-cta" href="#contact">
            Get in touch
            <UseAnimations animation={arrowUpRightIcon} size={17} />
          </a>
        </div>
        <p className="prj-lede">
          Everything here shipped. Open a card for the build story, the code, or the live site.
        </p>
      </header>

      {/* The tools strip rides between the head and the cards, the way the
          template puts it on Home. */}
      <DailyDrivers />

      <div className="prj-panel reveal">
        <span className="prj-hint" aria-hidden="true">
          Click a card to open it
        </span>
        <div className="prj-grid">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.id} project={p} onStory={openStory} />
          ))}
        </div>
      </div>
      {story && <StoryDrawer project={story} onClose={closeStory} />}
    </div>
  );
}
