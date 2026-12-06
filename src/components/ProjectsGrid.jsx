import { useState, useRef, useEffect } from "react";
import UseAnimations from "react-useanimations";
import arrowUpRightIcon from "react-useanimations/lib/arrowUpRight";
import githubIcon from "react-useanimations/lib/github";
import DailyDrivers from "./DailyDrivers";

/* ===== My projects, in the template's bento language =====
   A glass panel holding raised cards: monochrome stack marks, an orange
   kicker, the title, one line of what it is, the stack tags and an arrow.
   Each card is an <a> straight to the live build (or its source when there
   is nothing deployed). Every highlight card carries a story button parked
   above the card: the long version of the work opens in a drawer instead of
   crowding the grid.

   Random Web Dev is the flagship, and St. Joseph Village and Trey KICKs are
   the second and third highlights: all three span the full row and carry a
   real screenshot, the way the template's wide cards carry their media.
   PixelPodWeb is the fourth and PixCodes the fifth: both two column
   screenshot cards, the same size on purpose, so they pair on one row.
   Motion Website is the sixth and Flipbook Portfolio the seventh, the other
   matched pair, with screenshots and their own build stories.
*/
const PROJECTS = [
  {
    id: "random-web-dev",
    flag: true,
    kicker: "Flagship build",
    title: "Random Web Dev",
    desc: "My gamified learning hub with 26+ quests, live previews and code challenges. Learn by doing, not by watching.",
    tags: ["React", "Vite", "HTML", "CSS"],
    logos: ["/icons/react.svg", "/icons/vite.svg", "/icons/javascript.svg"],
    demo: "https://random-learning-webdev-site.vercel.app",
    code: "https://github.com/houtaroudes/Random-Learning-WebDev",
    shot: "/images/shot-learning.png",
    story: {
      problem: "Learning resources are passive: videos and docs you watch but never touch. It is hard to tell whether you can actually build anything.",
      approach: "I built a hub that treats practice like a game: 26+ exercises with live previews you can open in the browser, code challenges with instant feedback, and progress that unlocks as you go.",
      proof: "Public repo on GitHub, deployed live on Vercel",
    },
  },
  {
    id: "st-joseph-village",
    flag: true,
    kicker: "Cinematic build",
    title: "St. Joseph Village",
    desc: "A cinematic concept landing page: a generated 3D village you fly through on scroll, an interactive 68-lot site plan and a live financing calculator.",
    tags: ["React", "Vite", "Three.js", "Framer Motion"],
    logos: ["/icons/react.svg", "/icons/vite.svg", "/icons/threedotjs.svg"],
    demo: "https://st-joseph-village.vercel.app",
    code: "https://github.com/houtaroudes/st-joseph-village",
    shot: "/images/shot-stjoseph.png",
    story: {
      problem: "Subdivision landing pages are static galleries: rows of photos that give no feel for the place or the actual math of buying a lot.",
      approach: "I made the village itself the page: a generated 3D scene in Three.js that you fly through on scroll, a clickable 68-lot site plan, and a financing calculator with real Pag-IBIG vs bank numbers.",
      proof: "Public repo on GitHub, deployed live on Vercel",
    },
  },
  {
    id: "trey-kicks",
    wide: true,
    kicker: "Commerce build",
    title: "Trey KICKs",
    desc: "A graded sneaker and streetwear store: pre-order catalog, cart, guest checkout, GCash receipts and a staff counter for orders, proofs, stock and reports.",
    tags: ["PHP", "MySQL", "React", "Three.js"],
    logos: ["/icons/php.svg", "/icons/mysql.svg", "/icons/react.svg"],
    demo: "https://trey-kicks.vercel.app",
    shot: "/images/shot-trey.jpg",
    story: {
      problem: "A reseller was taking pre-orders through messages: stock counts lived in a notebook, payment proofs in a chat, and every order had to be retyped before packing.",
      approach: "I built the shop and the counter together: a graded catalog with search and filters, a cart and guest checkout, GCash and cash payment paths, printable receipts, and a staff area for orders, proofs, stock, products and reports.",
      proof: "Built on PHP 8 and MySQL, with 137 passing tests and a 30-page prototype PDF. The live link is a static preview of the catalog and its pages; cart, checkout and the counter run on the PHP app.",
    },
  },
  {
    id: "pixelpod",
    hl: true,
    kicker: "Full Stack build",
    title: "PixelPodWeb",
    desc: "A photobooth app: PHP and MySQL behind the booking flow, an admin area for bookings, packages and payments, and a browser-only booth that composites the strip on a canvas.",
    tags: ["PHP", "MySQL", "JS", "Canvas"],
    logos: ["/icons/php.svg", "/icons/mysql.svg", "/icons/javascript.svg"],
    demo: "https://pixelpodweb.vercel.app",
    code: "https://github.com/houtaroudes/PixelPodWeb",
    shot: "/images/shot-pixelpod.png",
    story: {
      problem: "A photobooth business was run on paper: bookings taken by message, payments tracked in a notebook, and photos handed over as files on someone's laptop.",
      approach: "I built the app end to end: a PHP and MySQL backend with a booking flow and an admin area for bookings, packages, customers, payments and the photo sessions, plus a browser booth that composites the strip on a canvas before anything is saved.",
      proof: "Public repo on GitHub: the landing page is live on Vercel, the booth is live at pixelpod-booth.vercel.app, and the PHP side runs on PHP 8 and MySQL",
    },
  },
  {
    id: "pixcodes",
    hl: true,
    kicker: "Playable build",
    title: "PixCodes",
    desc: "A browser game about writing CSS: a rendered target, sixteen levels, and checks that grade your code against it in a sandboxed frame.",
    tags: ["React", "Vite", "CSS", "Codemirror"],
    logos: ["/icons/react.svg", "/icons/vite.svg", "/icons/css3.svg"],
    demo: "https://pixcodes.vercel.app",
    code: "https://github.com/houtaroudes/pixcodes",
    shot: "/images/shot-pixcodes.png",
    story: {
      problem: "Learning CSS from docs gives you properties but not a feel for how they render, and existing practice tools grade multiple-choice answers rather than real code.",
      approach: "I built a browser game: you write actual CSS against a rendered target, sixteen levels ramp from flexbox to sticky navs, and a sandboxed frame grades your code pixel by pixel.",
      proof: "Public repo on GitHub, deployed live on Vercel",
    },
  },
  {
    id: "motion",
    hl: true,
    kicker: "Frontend",
    title: "Motion Website",
    desc: "A front-end inspiration hub for exploring layout and animation ideas.",
    tags: ["HTML", "CSS", "JS"],
    logos: ["/icons/javascript.svg", "/icons/html5.svg", "/icons/css3.svg"],
    demo: "https://motion-website-des.vercel.app",
    code: "https://github.com/houtaroudes/motion-website",
    shot: "/images/shot-motion.png",
    story: {
      problem: "Good layout and animation references are scattered: demos and snippets spread across sites, with no single place to browse ideas at a glance.",
      approach: "I built an inspiration hub that collects layout and animation patterns so it is easy to skim ideas and steal the good parts for real builds.",
      proof: "Public repo on GitHub, deployed live on Vercel",
    },
  },
  {
    id: "flipbook",
    hl: true,
    kicker: "3D build",
    title: "Flipbook Portfolio",
    desc: "My work bound as a 3D book: covers drawn in the browser, eleven projects on the pages, and the site itself running inside whichever page you open.",
    tags: ["Three.js", "Vite", "JS"],
    logos: ["/icons/threedotjs.svg", "/icons/vite.svg", "/icons/javascript.svg"],
    demo: "https://houtaroudes-flipbook-portfolio.vercel.app",
    code: "https://github.com/houtaroudes/houtaroudes-flipbook-portfolio",
    shot: "/images/shot-flipbook.png",
  },
  {
    id: "voltcart",
    kicker: "Storefront build",
    title: "Voltcart",
    desc: "A gadget storefront: catalog with category filters, deals with countdowns, product pages, cart and wishlist. Live on Vercel.",
    tags: ["React", "Vite", "JS"],
    logos: ["/icons/react.svg", "/icons/vite.svg", "/icons/javascript.svg"],
    demo: "https://voltcart-gadgets.vercel.app",
    code: "https://github.com/houtaroudes/voltcart",
    shot: "/images/shot-voltcart.png",
  },
  {
    id: "mfh",
    kicker: "Full Stack Platform",
    title: "Modern Filipino Homes",
    desc: "A secure proptech platform: property showcase, financing calculator, AI assistant and lead capture, all shipped live.",
    tags: ["React", "Vite", "tRPC", "MySQL", "Tailwind"],
    logos: ["/icons/react.svg", "/icons/vite.svg", "/icons/tailwindcss.svg", "/icons/mysql.svg"],
    demo: "https://modern-fil-homes.vercel.app",
  },
  {
    id: "mediqueue",
    kicker: "Full Stack",
    title: "MediQueue",
    desc: "Campus clinic booking + walk-in queueing with a live NOW SERVING board and role-based dashboards.",
    tags: ["PHP", "MySQL", "JS", "CSS"],
    logos: ["/icons/php.svg", "/icons/mysql.svg", "/icons/javascript.svg"],
    code: "https://github.com/houtaroudes/mediqueue",
  },
  {
    id: "cafe",
    kicker: "Frontend",
    title: "Houtarou Cafe",
    desc: "A concept cafe site with minimalist design: ordering flow and a reservation system.",
    tags: ["HTML", "CSS", "JS"],
    logos: ["/icons/html5.svg", "/icons/css3.svg", "/icons/javascript.svg"],
    code: "https://github.com/houtaroudes/houtarou-cafe",
  },
  {
    id: "more",
    kicker: "Everything else",
    title: "All Repositories",
    desc: "Experiments, school projects and everything else over on GitHub.",
    tags: ["GitHub"],
    logos: ["/icons/github.svg"],
    code: "https://github.com/houtaroudes?tab=repositories",
  },
];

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
      {logos.map((src) => (
        <span key={src} className="prj-mark" style={{ "--logo-mask": `url('${src}')` }} />
      ))}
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
