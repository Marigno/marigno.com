export const styles = `  :root{
    --blue:#1a73e8;        /* section headers */
    --link:#1155cc;        /* links */
    --ink:#202124;         /* near-black text */
    --body:#3c4043;        /* body text */
    --muted:#5f6368;       /* dates / secondary */
    --rule:#dadce0;        /* light dividers */
    --bg:#fafafa;          /* screen background (matches marigno.com) */
  }

  *{ box-sizing:border-box; }

  html,body{ margin:0; padding:0; }

  body{
    background:var(--bg);
    font-family:Arial,"Helvetica Neue",Helvetica,sans-serif;
    color:var(--body);
    font-size:13.2px;
    line-height:1.5;
    -webkit-font-smoothing:antialiased;
    -webkit-print-color-adjust:exact;
    print-color-adjust:exact;
  }

  /* ---------- Page card (screen) ---------- */
  .page{
    background:#fff;
    width:985px;
    max-width:100%;
    margin:34px auto;
    padding:65px 67px 72px;
    box-shadow:0 1px 6px rgba(0,0,0,.18);
  }

  /* ---------- Two-column grid ---------- */
  .cv-grid{
    display:grid;
    grid-template-columns:1.65fr 1fr;
    column-gap:53px;
    align-items:start;
  }
  .main-col > *:first-child,
  .side-col > *:first-child{ margin-top:0; }

  /* ---------- Name / header block ---------- */
  .name{
    font-size:50px;
    font-weight:400;
    color:var(--ink);
    line-height:1.05;
    letter-spacing:-.5px;
    margin:0 0 7px;
  }
  .subtitle{
    font-size:18px;
    color:var(--body);
    margin:0 0 5px;
  }
  .subtitle .sub-break{ display:none; }   /* desktop: keep on one line */
  .header-links{ font-size:13px; margin:0; }
  .header-links a{ color:var(--link); text-decoration:underline; }

  /* ---------- Contact block (sidebar top) ---------- */
  .contact{ margin-bottom:5px; padding-top:10px; }
  .contact p{ margin:0 0 3px; color:var(--body); }
  .contact .strong{ color:var(--ink); font-weight:700; }
  .contact a{ color:var(--link); text-decoration:underline; }

  /* ---------- Section headers ---------- */
  h2.sec{
    color:var(--blue);
    font-size:14.5px;
    font-weight:700;
    letter-spacing:.6px;
    text-transform:uppercase;
    margin:26px 0 14px;
    padding-bottom:0;
  }
  .side-col h2.sec{ margin-top:31px; }

  /* ---------- Experience / project entries ---------- */
  .entry{ margin-bottom:17px; break-inside:avoid; }
  .entry-title{
    font-size:15px;
    color:var(--muted);
    font-weight:400;
    margin:0;
    line-height:1.3;
  }
  .entry-title b{ color:var(--ink); font-weight:700; }
  .entry-url{ font-size:12.5px; margin:2px 0 0; }
  .entry-url a{ color:var(--link); text-decoration:underline; }
  .entry-date{ font-size:12px; color:var(--muted); margin:2px 0 4px; }
  .entry p.desc{ margin:0; color:var(--body); }

  /* ---------- Profile ---------- */
  .profile{ margin:0; color:var(--body); }

  /* ---------- Sidebar lists ---------- */
  ul.skills{ margin:0; padding-left:18px; }
  ul.skills li{ margin-bottom:6px; color:var(--body); }
  ul.skills li b{ color:var(--ink); font-weight:700; }

  .langs p, .links p{ margin:0 0 5px; color:var(--body); }
  .langs .lang-name{ color:var(--ink); font-weight:700; }
  .links a{ color:var(--link); text-decoration:underline; }
  .links .label{ color:var(--muted); }

  /* ---------- Mobile / phone ---------- */
  @media screen and (max-width:800px){
    body{ font-size:15px; line-height:1.55; }
    .page{
      width:auto;
      margin:16px;
      padding:31px 26px 38px;
      box-shadow:0 1px 5px rgba(0,0,0,.15);
      overflow-wrap:break-word;
    }
    /* One column, with the contact block right after the name. */
    .cv-grid{ display:flex; flex-direction:column; align-items:stretch; }
    .main-col, .side-col{ display:contents; }
    header{ order:-2; }
    .contact{ order:-1; }
    .main-body > .entry:last-child{ margin-bottom:0; }
    .name{ font-size:36px; }
    .subtitle{ font-size:17px; }
    .subtitle .sub-break{ display:inline; }  /* mobile: one role per line */
    .subtitle .sub-sep{ display:none; }      /* drop the dangling separator */
    .header-links{ font-size:14px; }
    h2.sec{ font-size:15px; margin:29px 0 14px; }
    .contact{ padding-top:19px; }
    .side-col h2.sec{ margin-top:29px; }
    .entry-title{ font-size:16px; }
    .entry-url{ font-size:14px; }
    .entry-date{ font-size:13px; }
    ul.skills{ padding-left:22px; }
  }

  /* ---------- Print ---------- */
  @page{ size:A4; margin:11mm 14mm 12mm; }

  @media print{
    body{ background:#fff; font-size:10.4px; line-height:1.45; }
    .page{
      width:auto;
      margin:0;
      padding:0;
      box-shadow:none;
    }
    .name{ font-size:36px; }
    .subtitle{ font-size:15px; }
    .header-links{ font-size:11px; }
    .cv-grid{ grid-template-columns:2.1fr 1fr; column-gap:32px; }
    .entry{ margin-bottom:10px; }
    h2.sec{ font-size:12.5px; margin:18px 0 10px; }
    .side-col h2.sec{ margin-top:20px; }
    .entry-title{ font-size:13px; }
    .entry-url{ font-size:11px; }
    .entry-date{ font-size:10.5px; margin:1px 0 3px; }
    .entry, .sec, .contact{ break-inside:avoid; }
    h2.sec{ break-after:avoid; }
  }`
