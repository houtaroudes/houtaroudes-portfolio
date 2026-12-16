/* ===== My projects, in the template's bento language =====
   A glass panel holding raised cards: brand-coloured stack marks, an orange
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
export const PROJECTS = [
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
    desc: "A browser game about writing CSS: a rendered target, fifteen levels, and checks that grade your code against it in a sandboxed frame.",
    tags: ["React", "Vite", "CSS", "Codemirror"],
    logos: ["/icons/react.svg", "/icons/vite.svg", "/icons/css3.svg"],
    demo: "https://pixcodes.vercel.app",
    code: "https://github.com/houtaroudes/pixcodes",
    shot: "/images/shot-pixcodes.png",
    story: {
      problem: "Learning CSS from docs gives you properties but not a feel for how they render, and existing practice tools grade multiple-choice answers rather than real code.",
      approach: "I built a browser game: you write actual CSS against a rendered target, fifteen levels ramp from flexbox to sticky navs, and a sandboxed frame grades your code pixel by pixel.",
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
    shot: "/images/shot-mfh.png",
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
