/* ===== Brand colours for the tech icons in public/icons =====
   `color` present  -> the file is a single-colour glyph, so it is tinted
                       through a CSS mask using that brand colour.
   no entry         -> the file is a multi-colour mark, rendered as an <img>
                       (VS Code is the one used by Daily Drivers).
   `darkColor`      -> optional dark-mode override for near-black marks
                       that would disappear on the dark surface.

   Brand colours live here, not in index.css, because they are external
   brand identifiers rather than part of the site palette. Daily Drivers and
   the project cards both read from this map.
*/
export const ICON_BRANDS = {
  "/icons/react.svg": { color: "#61DAFB" },
  "/icons/typescript.svg": { color: "#3178C6" },
  "/icons/javascript.svg": { color: "#F7DF1E" },
  "/icons/nodedotjs.svg": { color: "#5FA04E" },
  "/icons/vite.svg": { color: "#646CFF" },
  "/icons/tailwindcss.svg": { color: "#06B6D4" },
  "/icons/html5.svg": { color: "#E34F26" },
  "/icons/css3.svg": { color: "#1572B6" },
  "/icons/php.svg": { color: "#777BB4" },
  "/icons/mysql.svg": { color: "#4479A1" },
  "/icons/git.svg": { color: "#F05032" },
  "/icons/github.svg": { color: "#181717", darkColor: "#E9EDF5" },
  "/icons/nextdotjs.svg": { color: "#000000", darkColor: "#E9EDF5" },
  "/icons/threedotjs.svg": { color: "#000000", darkColor: "#E9EDF5" },
  "/icons/python.svg": { color: "#3776AB" },
};
