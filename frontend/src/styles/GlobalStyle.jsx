import { createGlobalStyle } from "styled-components";

// True globals only: reset, CSS variables, base elements, theme attribute
// overrides and shared utility rules. Everything else lives in styled
// components next to the components they style.

const GlobalStyle = createGlobalStyle`

:root {
  --text: #6b7280;
  --text-h: #111827;
  --bg: #ffffff;
  --border: #e5e7eb;
  --code-bg: #f9fafb;
  --accent: #111827;
  --accent-bg: #f3f4f6;
  --accent-border: #e5e7eb;
  --social-bg: #f9fafb;
  --shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
  --sans: system-ui, 'Segoe UI', Roboto, sans-serif;
  --heading: system-ui, 'Segoe UI', Roboto, sans-serif;
  --mono: ui-monospace, Consolas, monospace;
}



body {
  margin: 0;
}

#root {
  width: 1126px;
  max-width: 100%;
  margin: 0 auto;
  text-align: center;
  border-inline: 1px solid var(--border);
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
}

h1,
h2 {
  font-family: var(--heading);
  font-weight: 500;
  color: var(--text-h);
}

h1 {
  font-size: 56px;
  letter-spacing: -1.68px;
  margin: 32px 0;
  @media (max-width: 1024px) {
    font-size: 36px;
    margin: 20px 0;
  }
}
h2 {
  font-size: 24px;
  line-height: 118%;
  letter-spacing: -0.24px;
  margin: 0 0 8px;
  @media (max-width: 1024px) {
    font-size: 20px;
  }
}
p {
  margin: 0;
}

code,
.counter {
  font-family: var(--mono);
  display: inline-flex;
  border-radius: 4px;
  color: var(--text-h);
}

code {
  font-size: 15px;
  line-height: 135%;
  padding: 4px 8px;
  background: var(--code-bg);
}


.counter {
  font-size: 16px;
  padding: 5px 10px;
  border-radius: 5px;
  color: var(--accent);
  background: var(--accent-bg);
  border: 2px solid transparent;
  transition: border-color 0.3s;
  margin-bottom: 24px;

  &:hover {
    border-color: var(--accent-border);
  }
  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
}

.hero {
  position: relative;

  .base,
  .framework,
  .vite {
    inset-inline: 0;
    margin: 0 auto;
  }

  .base {
    width: 170px;
    position: relative;
    z-index: 0;
  }

  .framework,
  .vite {
    position: absolute;
  }

  .framework {
    z-index: 1;
    top: 34px;
    height: 28px;
    transform: perspective(2000px) rotateZ(300deg) rotateX(44deg) rotateY(39deg)
      scale(1.4);
  }

  .vite {
    z-index: 0;
    top: 107px;
    height: 26px;
    width: auto;
    transform: perspective(2000px) rotateZ(300deg) rotateX(40deg) rotateY(39deg)
      scale(0.8);
  }
}

#center {
  display: flex;
  flex-direction: column;
  gap: 25px;
  place-content: center;
  place-items: center;
  flex-grow: 1;

  @media (max-width: 1024px) {
    padding: 32px 20px 24px;
    gap: 18px;
  }
}

#next-steps {
  display: flex;
  border-top: 1px solid var(--border);
  text-align: left;

  & > div {
    flex: 1 1 0;
    padding: 32px;
    @media (max-width: 1024px) {
      padding: 24px 20px;
    }
  }

  .icon {
    margin-bottom: 16px;
    width: 22px;
    height: 22px;
  }

  @media (max-width: 1024px) {
    flex-direction: column;
    text-align: center;
  }
}

#docs {
  border-right: 1px solid var(--border);

  @media (max-width: 1024px) {
    border-right: none;
    border-bottom: 1px solid var(--border);
  }
}

#next-steps ul {
  list-style: none;
  padding: 0;
  display: flex;
  gap: 8px;
  margin: 32px 0 0;

  .logo {
    height: 18px;
  }

  a {
    color: var(--text-h);
    font-size: 16px;
    border-radius: 6px;
    background: var(--social-bg);
    display: flex;
    padding: 6px 12px;
    align-items: center;
    gap: 8px;
    text-decoration: none;
    transition: box-shadow 0.3s;

    &:hover {
      box-shadow: var(--shadow);
    }
    .button-icon {
      height: 18px;
      width: 18px;
    }
  }

  @media (max-width: 1024px) {
    margin-top: 20px;
    flex-wrap: wrap;
    justify-content: center;

    li {
      flex: 1 1 calc(50% - 8px);
    }

    a {
      width: 100%;
      justify-content: center;
      box-sizing: border-box;
    }
  }
}

#spacer {
  height: 88px;
  border-top: 1px solid var(--border);
  @media (max-width: 1024px) {
    height: 48px;
  }
}

.ticks {
  position: relative;
  width: 100%;

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: -4.5px;
    border: 5px solid transparent;
  }

  &::before {
    left: 0;
    border-left-color: var(--border);
  }
  &::after {
    right: 0;
    border-right-color: var(--border);
  }
}


:root {
    --primary: #111827;
    --primary-dark: #000000;
    --primary-light: #f3f4f6;

    --success: #16a34a;
    --danger: #dc2626;
    --warning: #d97706;

    --text-primary: #111827;
    --text-secondary: #6b7280;
    --text-muted: #9ca3af;

    --background: #ffffff;
    --surface: #ffffff;

    --border: #e5e7eb;
    --border-light: #f1f5f9;

    --shadow-sm: none;

    --shadow:
        0 1px 2px rgba(0, 0, 0, 0.04);

    --shadow-lg:
        0 1px 3px rgba(0, 0, 0, 0.05);

    --radius-sm: 6px;
    --radius: 8px;
    --radius-lg: 12px;

    font-family:
        Inter,
        system-ui,
        -apple-system,
        BlinkMacSystemFont,
        "Segoe UI",
        sans-serif;

    color: var(--text-primary);
    background: var(--background);

    font-synthesis: none;
    text-rendering: optimizeLegibility;

    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
}



/* -------------------- */
/* Universal Dark Mode Text to White */
/* -------------------- */




/* Green Status Signal Protection */


/* =========================================================
   UNIFIED DARK MODE DESIGN SYSTEM
   Page BG:            #0f172a
   Card/Surface BG:    #1e293b
   Input/Nested BG:    #0f172a
   Border:             #334155
   Primary Accent:     #818cf8
   Primary Text:       #ffffff
   Secondary Text:     #94a3b8
========================================================= */

/* 1. Master Accent Highlights (#818cf8) */





/* 2. Master Page Backgrounds (#0f172a) */

/* 3. Master Surface & Component Cards (#1e293b) */

/* 4. Master Form Inputs & Inner Dropdowns (#0f172a) */



/* -------------------- */
/* Button Styling in Dark Mode */
/* -------------------- */





/* -------------------- */
/* Black-to-White Element Inversion in Dark Mode */
/* -------------------- */




* {
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    margin: 0;
    min-width: 320px;
    min-height: 100vh;

    background: var(--background);
}

body,
button,
input,
textarea,
select {
    font-family: inherit;
}

button {
    cursor: pointer;
}

a {
    color: inherit;
    text-decoration: none;
}

img {
    display: block;
    max-width: 100%;
}

#root {
    min-height: 100vh;
}

/* -------------------- */
/* Container */
/* -------------------- */

.container {
    width: min(1200px, calc(100% - 40px));
    margin: 0 auto;
}

/* -------------------- */
/* Buttons */
/* -------------------- */

.btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;

    min-height: 42px;
    padding: 0 18px;

    border: 1px solid transparent;
    border-radius: var(--radius-sm);

    font-size: 14px;
    font-weight: 600;

    transition:
        background 0.2s ease,
        color 0.2s ease,
        border 0.2s ease,
        transform 0.2s ease;
}

.btn:hover {
    opacity: 0.9;
}

.btn-primary {
    color: white;
    background: var(--primary);
}

.btn-primary:hover {
    background: #000000;
}

.btn-secondary {
    color: var(--text-primary);
    background: white;
    border-color: var(--border);
}

.btn-secondary:hover {
    background: #f8fafc;
}

.btn-danger {
    color: white;
    background: var(--danger);
}

/* -------------------- */
/* Page */
/* -------------------- */

.page {
    padding: 48px 0;
}

.page-header {
    margin-bottom: 32px;
}

.page-title {
    margin: 0;
    font-size: 32px;
    line-height: 1.2;
    font-weight: 750;
    letter-spacing: -0.7px;
}

.page-description {
    margin-top: 8px;
    color: var(--text-secondary);
    font-size: 15px;
}

/* -------------------- */
/* Loading */
/* -------------------- */

.page-loading {
    min-height: 60vh;

    display: flex;
    align-items: center;
    justify-content: center;

    color: var(--text-secondary);
}

/* -------------------- */
/* Responsive */
/* -------------------- */

@media (max-width: 768px) {
    .container {
        width: min(100% - 24px, 1200px);
    }

    .page {
        padding: 32px 0;
    }

    .page-title {
        font-size: 26px;
    }
}

.app-shell {
    min-height: 100vh;

    display: flex;
    flex-direction: column;
}

.main-content {
    flex: 1;
}
/* Shared items grid utility (previously duplicated in cards.css and my-items.css) */

.items-grid {
    display: grid;

    grid-template-columns:
        repeat(3, minmax(0, 1fr));

    gap: 18px;
}

@media (max-width: 1100px) {

    .items-grid {
        grid-template-columns:
            repeat(2, minmax(0, 1fr));
    }

}

@media (max-width: 700px) {

    .items-grid {
        grid-template-columns: 1fr;
    }

}

@media (max-width: 900px) {

    .items-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

}

@media (max-width: 600px) {

    .items-grid {
        grid-template-columns: 1fr;
    }

}
`;

export default GlobalStyle;
