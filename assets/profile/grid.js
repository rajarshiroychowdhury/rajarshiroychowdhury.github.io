// The hero follows the six conductors in grid.svg.
const cables = [
  "M-20 445.3 Q110 496.68 210.7 414.52 Q246 426.8 345 352 Q536 546 839.4 366.64 Q921.0 380 987.75 257.9 Q1020 245.9 1080 178.9",
  "M-20 445.3 Q110 496.68 167.3 414.52 Q246 426.8 275 352 Q536 546 780.6 366.64 Q837.0 380 872.25 257.9 Q1020 245.9 1080 178.9",
  "M-20 464.0 Q110 516.4 215.04 435.6 Q246 454.0 352 386 Q536 580 845.28 395.2 Q929.4 414 999.3 314.0 Q1020 302 1080 235.0",
  "M-20 464.0 Q110 516.4 162.96 435.6 Q246 454.0 268 386 Q536 580 774.72 395.2 Q828.6 414 860.7 314.0 Q1020 302 1080 235.0",
  "M-20 482.7 Q110 536.12 211.94 456.68 Q246 481.2 347 420 Q536 614 841.08 423.76 Q923.4 448 991.05 370.1 Q1020 358.1 1080 291.1",
  "M-20 482.7 Q110 536.12 166.06 456.68 Q246 481.2 273 420 Q536 614 778.92 423.76 Q834.6 448 868.95 370.1 Q1020 358.1 1080 291.1"
];
const tower = `<g id="tower" stroke="currentColor" fill="none" stroke-linejoin="round">
<path stroke-width="2" d="M-33 210 -12 120 -7 34 0 0 7 34 12 120 33 210 M-7 31H7M-12 120h24M-20 154H20M-28 188H28"/>
<path d="M0 0V-7M-7 33l15 23-18 21 21 21-23 22 32 34-48 34 61 22M7 33-8 56l18 21-21 21 23 22-32 34 48 34-61 22M-11 102h22M-9 70H9M-7 41H7M-12 120l12 34 12-34M-20 154l20 34 20-34M-28 188l28 22 28-22"/>
<path stroke-width="1.7" d="M-8 38-36 35-5 22H5L36 35 8 38ZM-9 71-44 69-9 55H9L44 69 9 71ZM-11 105-38 103-11 91H11L38 103 11 105Z"/>
<path d="M-32 35l9-5 5 7 11-14m39 12-9-5-5 7L7 23M-39 69l9-5 6 6 6-11 8 12M39 69l-9-5-6 6-6-11-8 12M-34 103l6-4 6 5 5-10 6 11M34 103l-6-4-6 5-5-10-6 11"/>
<path stroke-width="2.7" stroke-dasharray="1.8 1" d="M-35 36v10M35 36v10M-42 70v10M42 70v10M-37 104v10M37 104v10"/>
</g>`;

function flow(path, phase, extra = "") {
  return `<g class="flow ${extra}" style="--phase:${phase}s">
    <path class="trail" d="${path}" />
    <path class="pulse" d="${path}" />
  </g>`;
}
const heroScene = document.querySelector(".skyline");
heroScene.innerHTML = `<svg viewBox="0 0 1000 600" preserveAspectRatio="none">
  ${cables.map((path,i) => flow(path,-i*1.41)).join("")}
</svg>`;

const demo = document.querySelector(".demonstration");
function turbine(x,y,scale,phase) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <path d="M-6 154L-2 0H2L6 154Z" fill="#f8fbff" stroke="#7893b0"/>
    <path d="M0 0H2L6 154H0Z" fill="#96b5ce"/>
    <g class="rotor" style="--phase:${phase}s">
      ${[0,120,240].map(a=>`<path transform="rotate(${a})" d="M-2 0L-6-17Q-5-41 1-83L3-78L4-16L2 0Z" fill="white" stroke="#6688ab" stroke-width="1.4"/>`).join("")}
      <circle r="6.5" fill="#e9f5ff" stroke="#456786" stroke-width="2"/>
    </g></g>`;
}
function building(x,y,width) {
  const height = 300-y;
  return `<g transform="translate(${x} ${y})">
    <rect width="${width}" height="${height}" fill="#324b6b"/>
    <rect width="${width-10}" height="${height}" fill="url(#windows)" />
    <path d="M0 0h${width}l-7 -5H5Z" fill="#88a9c3"/>
  </g>`;
}
function solar(x,y,scale) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <path d="M15 45v12M93 45v12" stroke="#334f78" stroke-width="5"/>
    <g transform="skewX(-21)"><rect width="115" height="46" fill="url(#cells)" stroke="#d1e9ff" stroke-width="2"/>
      <path d="M0 46H115" stroke="#173354" stroke-width="5"/>
    </g></g>`;
}
const wires = [];
for (const [offset,height] of [[35,46],[42,80],[37,114]]) {
  for (const side of [-1,1]) {
    const a = offset*side;
    wires.push(`M200 ${236+height*.33} Q270 ${228+height*.6} ${330+a*.85} ${102+height*.85} Q445 ${175+height} ${568+a*1.17} ${38+height*1.17} Q700 ${188+height} ${805+a*.88} ${100+height*.88} Q860 ${207+height*.5} 916 ${226+height*.39}`);
  }
}
const chargeLine = "M449 201 V255";
const windLine = "M98 246 L200 260";
const solarLine = "M200 278 V260";
const landscape = demo.querySelector(".landscape");
landscape.innerHTML = `<svg viewBox="0 0 1100 360" preserveAspectRatio="xMidYMid meet">
  <defs>
    ${tower}
    <linearGradient id="day" x2="0" y2="1">
      <stop stop-color="#9ed5fd"/><stop offset=".72" stop-color="#fff8eb"/>
    </linearGradient>
    <linearGradient id="dusk" x2="0" y2="1">
      <stop stop-color="#101d47"/><stop offset=".56" stop-color="#62659e"/><stop offset=".84" stop-color="#ffad77"/>
    </linearGradient>
    <pattern id="windows" width="16" height="26" patternUnits="userSpaceOnUse">
      <rect width="16" height="26" fill="#486785"/>
      <path d="M3 4h4v7H3zm8 12h4v7h-4Z" class="lights"/>
      <path d="M11 4h4v7h-4ZM3 16h4v7H3Z" fill="#7c9bb1"/>
    </pattern>
    <pattern id="cells" width="23" height="11.5" patternUnits="userSpaceOnUse">
      <rect width="23" height="11.5" fill="#244b89" stroke="#98d2fb"/>
    </pattern>
    <g id="tree"><path d="M0 0V-12" stroke="#274665" stroke-width="4"/><path d="M-12-7L-6-17H-10L-5-26H-8L0-44L8-26H5L10-17H6L12-7Z" fill="#24536a"/></g>
  </defs>
  <rect width="1100" height="360" fill="url(#day)"/>
  <g class="night">
    <rect width="1100" height="360" fill="url(#dusk)"/>
    <circle cx="888" cy="65" r="24" fill="#fffad3"/>
    ${Array.from({length:56},(_,i)=>`<circle cx="${i*151%1099}" cy="${i*83%136}" r="${i%3*.52+.55}" fill="#fff" opacity=".76"/>`).join("")}
  </g>
  <g class="day">
    <circle cx="742" cy="72" r="59" fill="#fff7cc" opacity=".27"/>
    <circle cx="742" cy="72" r="40" fill="#fff4bb"/>
    <g class="cloud" fill="white" opacity=".74">
      <path d="M235 60q8-16 28-12q26-36 56-7q26-3 33 19Z"/>
      <path d="M810 95q4-16 30-16q12-30 43-13q24-22 56 6q25 0 31 23Z"/>
    </g>
  </g>
  <g class="hills">
    <path fill="#a5bddd" d="M0 189L84 142 160 186 251 129 276 141 345 91 409 142 449 117 562 208 637 156 671 161 752 112 841 177 927 120 1100 197V360H0Z"/>
    <path fill="#e7f2fa" d="M309 117L345 91 390 127 349 110 330 121 334 110ZM704 141L752 112 797 145 752 126 741 134 736 130Z"/>
    <path fill="#789dbd" d="M0 234L88 194 189 226 332 159 485 221 613 164 720 214 818 180 908 213 1100 146V360H0Z"/>
    <path fill="#557f99" d="M0 246Q165 197 371 245T678 234T1100 227V360H0Z"/>
    <path fill="#709d92" d="M0 243Q200 234 423 266T825 249T1100 263V360H0Z"/>
    <path fill="#4c7f79" d="M0 294Q170 250 375 294T717 280T1100 282V360H0Z"/>
    <path fill="#365e6e" d="M0 328Q296 281 610 322T1100 300V360H0Z"/>
  </g>
  ${turbine(199,158,.58,-1.8)}
  ${turbine(98,101,.98,-.5)}
  ${building(914,183,54)}${building(966,116,52)}${building(1016,165,50)}
  ${building(1053,210,49)}${building(881,226,57)}${building(947,216,46)}
  <path stroke="#425e85" stroke-width="3" d="M989 113V78"/>
  <circle cx="989" cy="77" r="3" fill="#eb7052"/>
  <g class="pylons" color="#294a71">
    <use href="#tower" transform="translate(330 102) scale(.85)"/>
    <use href="#tower" transform="translate(568 38) scale(1.17)"/>
    <use href="#tower" transform="translate(805 100) scale(.88)"/>
  </g>
  <g class="powerlines" fill="none" stroke="#284966" stroke-width="1.6">
    ${[...wires,chargeLine,windLine,solarLine].map(d=>`<path d="${d}"/>`).join("")}
  </g>
  ${wires.map((d,i)=>flow(d,-i*1.3)).join("")}
  ${flow(windLine,-.1)}${flow(solarLine,-.25,"day")}${flow(chargeLine,0,"battery-path")}
  ${solar(186,246,.78)}${solar(77,254,1)}${solar(180,277,1)}
  <g transform="translate(408 255)">
    <rect x="-5" y="60" width="131" height="6" fill="#234667"/>
    <rect width="120" height="60" rx="3" fill="#edf4ff" stroke="#385873" stroke-width="2"/>
    <rect x="73" y="6" width="38" height="48" rx="3" fill="#8eaec3"/>
    <path d="M79 13h26m-26 6h26m-26 6h26m-26 6h26m-26 6h26m-26 6h26" stroke="#284965" stroke-width="3"/>
    <rect x="10" y="17" width="49" height="26" rx="4" fill="#163851"/>
    <path d="M60 25v10" stroke="#163851" stroke-width="5"/>
    <path d="M15 22h38v16H15Z" class="charge"/>
  </g>
  ${[27,46,302,365,385,636,658,681,723,738,851,868,890,990,1016,1079].map((x,i)=>`<use href="#tree" transform="translate(${x} ${296+i*17%44}) scale(${.54+i*3%7*.13})"/>`).join("")}
</svg>`;

demo.querySelectorAll("[data-time]").forEach(button => {
  button.addEventListener("click", () => {
    const mode = button.dataset.time;
    demo.dataset.mode = mode;
    demo.querySelectorAll("[data-time]").forEach(b=>b.setAttribute("aria-pressed",b === button));
    demo.querySelector("p").textContent = mode === "day"
      ? "Wind and solar power supply the city. Batteries store excess generation for later."
      : "As solar output falls, batteries discharge to help wind generation meet evening demand.";
  });
});

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
function setPaused(paused) {
  document.body.classList.toggle("paused",paused);
  document.querySelectorAll(".motion").forEach(button=>{
    button.title=paused ? "Play animations" : "Pause animations";
    button.setAttribute("aria-label",button.title);
  });
}
setPaused(reduced.matches);
reduced.addEventListener("change",()=>setPaused(reduced.matches));
document.querySelectorAll(".motion").forEach(button=>{
  button.addEventListener("click",()=>setPaused(!document.body.classList.contains("paused")));
});
const visibility = new IntersectionObserver(entries=>{
  entries.forEach(({target,isIntersecting})=>target.classList.toggle("offscreen", !isIntersecting));
});
visibility.observe(heroScene);
visibility.observe(landscape);
