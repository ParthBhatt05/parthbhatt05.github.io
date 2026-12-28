/* Auto-generated signature data-visualizations for the portfolio.
   Each viz_*() returns a self-contained inline SVG string. */

/* ==== licensePlate ==== */
function viz_licensePlate(){
  const NS='viz_licensePlate';
  const W=760, H=420;

  // ~8+ plate positions reading 'GJ 05 AB 1234'. 3 distorted positions carry candidate stacks.
  const positions=[
    {ch:'G',conf:1.00,distorted:false},
    {ch:'J',conf:1.00,distorted:false},
    {ch:'0',conf:1.00,distorted:false},
    {distorted:true,cands:[{c:'5',p:0.91},{c:'S',p:0.06},{c:'6',p:0.03}]},
    {ch:'A',conf:1.00,distorted:false},
    {distorted:true,cands:[{c:'B',p:0.88},{c:'8',p:0.09},{c:'R',p:0.03}]},
    {ch:'1',conf:1.00,distorted:false},
    {ch:'2',conf:1.00,distorted:false},
    {ch:'3',conf:1.00,distorted:false},
    {distorted:true,cands:[{c:'4',p:0.79},{c:'A',p:0.14},{c:'9',p:0.05},{c:'1',p:0.02}]}
  ];
  const resolved='GJ 05 AB 1234';

  const cellW=64, gap=9, n=positions.length;
  const gridW=n*cellW+(n-1)*gap;
  const padL=(W-gridW)/2;            // centered grid, ~19.5px each side
  const padT=98, headerH=26, candH=30, maxStack=4;
  const stackTop=padT+headerH+8;
  const bottomY=stackTop+maxStack*candH+6;

  const fmt=(p)=>p>=1?'1.00':p.toFixed(2);
  const num=(v)=>{let s=v.toFixed(2).replace(/0+$/,'').replace(/\.$/,'');return s===''?'0':s;};
  const dly=(v)=>` style="animation-delay:${v.toFixed(2)}s"`;

  let svg='';
  svg+=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" style="width:100%;max-width:760px;height:auto;display:block" role="img" aria-label="Distorted-plate OCR per-character confidence; max-probability assembly resolves to GJ 05 AB 1234; 625 of 700+ field-surveyed plates correct, about 89 percent">`;

  // Prefixed styles: hover lift + dim-siblings + reduced-motion-safe entrance/ambient animation
  svg+=`<style>`;
  svg+=`.${NS}-cell,.${NS}-hdr{transform-box:fill-box;transform-origin:center;cursor:default;}`;
  svg+=`.${NS}-grid:has(.${NS}-cell:hover) .${NS}-cell:not(:hover){opacity:.45;}`;
  svg+=`.${NS}-cell:hover{transform:translateY(-2px);}`;
  svg+=`.${NS}-cell:hover .${NS}-bg{stroke:#14A8AD;stroke-width:1.6;}`;
  svg+=`.${NS}-cell:hover .${NS}-ct{fill:#F0F0F0;}`;
  svg+=`.${NS}-hdr:hover{transform:translateY(-1px);}`;
  svg+=`.${NS}-pg{cursor:pointer;}`;
  svg+=`.${NS}-pg:hover .${NS}-pr{stroke:#14A8AD;}`;
  svg+=`@media (prefers-reduced-motion: no-preference){`;
  svg+=`.${NS}-cell,.${NS}-hdr{transition:opacity .18s ease,transform .18s ease;}`;
  svg+=`.${NS}-pg .${NS}-pr{transition:stroke .2s ease;}`;
  svg+=`.${NS}-in{animation:${NS}-kin .5s cubic-bezier(.22,.9,.35,1) backwards;}`;
  svg+=`@keyframes ${NS}-kin{from{opacity:0;transform:translateY(7px);}to{opacity:1;transform:none;}}`;
  svg+=`.${NS}-fd{animation:${NS}-kfd .45s ease-out backwards;}`;
  svg+=`@keyframes ${NS}-kfd{from{opacity:0;}to{opacity:1;}}`;
  svg+=`.${NS}-pop{transform-box:fill-box;transform-origin:center;animation:${NS}-kpop .45s cubic-bezier(.2,1.2,.4,1) backwards;}`;
  svg+=`@keyframes ${NS}-kpop{from{opacity:0;transform:scale(.92);}to{opacity:1;transform:none;}}`;
  svg+=`.${NS}-conn{animation:${NS}-kfd .45s ease-out .9s backwards,${NS}-kdash 1.6s linear infinite;}`;
  svg+=`@keyframes ${NS}-kdash{to{stroke-dashoffset:-24;}}`;
  svg+=`.${NS}-hglow{animation:${NS}-kpulse 3.6s ease-in-out 1.6s infinite;}`;
  svg+=`@keyframes ${NS}-kpulse{0%,100%{opacity:.35;}50%{opacity:.6;}}`;
  svg+=`}</style>`;

  svg+=`<defs><filter id="${NS}_blurF" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3.5"/></filter></defs>`;

  // background
  svg+=`<rect x="0" y="0" width="${W}" height="${H}" fill="#141414"/>`;

  // title block
  svg+=`<g class="${NS}-fd"${dly(0)}>`;
  svg+=`<text x="24" y="30" font-family="Inter,sans-serif" font-size="13.5" font-weight="600" fill="#F0F0F0">Distorted-plate OCR: per-character confidence</text>`;
  svg+=`<text x="24" y="48" font-family="Inter,sans-serif" font-size="11" fill="#909090">Character-position confidence &#8594; max-probability assembly</text>`;
  svg+=`</g>`;

  // headline metric (amber, reserved) with soft breathing glow
  svg+=`<g class="${NS}-fd"${dly(0.05)}><title>625 of 700+ field-surveyed plates resolved correctly &#8776; 89%</title>`;
  svg+=`<text class="${NS}-hglow" x="${W-24}" y="34" text-anchor="end" font-family="Inter,sans-serif" font-size="28" font-weight="700" fill="#E8A838" opacity="0.35" filter="url(#${NS}_blurF)">~89%</text>`;
  svg+=`<text x="${W-24}" y="34" text-anchor="end" font-family="Inter,sans-serif" font-size="28" font-weight="700" fill="#E8A838">~89%</text>`;
  svg+=`<text x="${W-24}" y="50" text-anchor="end" font-family="Inter,sans-serif" font-size="11" fill="#909090">625 of 700+ field-surveyed plates correct</text>`;
  svg+=`</g>`;

  // encoding legend
  svg+=`<text class="${NS}-fd"${dly(0.1)} x="24" y="${padT-10}" font-family="Inter,sans-serif" font-size="10" fill="#707070">cell shade &#8733; confidence  &#183;  bright border + amber text = argmax  &#183;  hover to highlight</text>`;

  svg+=`<g class="${NS}-grid">`;
  let x=padL;
  for(let i=0;i<positions.length;i++){
    const pos=positions[i];
    const cx=x+cellW/2;
    const hd=0.05+i*0.05;

    if(!pos.distorted){
      // clean confident character: header glyph + single argmax cell
      svg+=`<g class="${NS}-hdr ${NS}-in"${dly(hd)}><title>Position ${i+1}: '${pos.ch}' &#183; clean read</title>`;
      svg+=`<rect x="${num(x)}" y="${padT}" width="${cellW}" height="${headerH}" rx="3" fill="rgba(13,115,119,0.35)" stroke="#14A8AD" stroke-width="1"/>`;
      svg+=`<text x="${num(cx)}" y="${padT+18}" text-anchor="middle" font-family="Inter,sans-serif" font-size="15" font-weight="700" fill="#F0F0F0">${pos.ch}</text>`;
      svg+=`</g>`;
      const cy=stackTop;
      svg+=`<g class="${NS}-cell ${NS}-in"${dly(0.15+i*0.05)}><title>Position ${i+1}: '${pos.ch}' &#183; confidence ${fmt(pos.conf)} (clean read)</title>`;
      svg+=`<rect class="${NS}-bg" x="${num(x)}" y="${cy}" width="${cellW}" height="${candH}" rx="3" fill="rgba(13,115,119,0.35)" stroke="#14A8AD" stroke-width="1.4"/>`;
      svg+=`<text class="${NS}-ct" x="${num(x+22)}" y="${Math.round(cy+candH/2+4)}" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="700" fill="#E8A838">${pos.ch}</text>`;
      svg+=`<text x="${num(x+cellW-8)}" y="${Math.round(cy+candH/2+4)}" text-anchor="end" font-family="Inter,sans-serif" font-size="10" fill="#909090">${fmt(pos.conf)}</text>`;
      svg+=`</g>`;
    } else {
      // distorted position: header flagged + candidate stack
      svg+=`<g class="${NS}-hdr ${NS}-in"${dly(hd)}><title>Position ${i+1}: distorted &#183; ${pos.cands.length} candidates</title>`;
      svg+=`<rect x="${num(x)}" y="${padT}" width="${cellW}" height="${headerH}" rx="3" fill="#1A1A1A" stroke="#C75450" stroke-width="1" stroke-dasharray="3 2"/>`;
      svg+=`<text x="${num(cx)}" y="${padT+18}" text-anchor="middle" font-family="Inter,sans-serif" font-size="10.5" font-weight="600" fill="#C75450">distorted</text>`;
      svg+=`</g>`;
      for(let k=0;k<pos.cands.length;k++){
        const cand=pos.cands[k];
        const cy=stackTop+k*candH;
        const isMax=k===0;
        const op=(0.12+0.23*cand.p).toFixed(3);   // bg opacity proportional to confidence
        const border=isMax?'#14A8AD':'#262626';
        const bw=isMax?'1.4':'1';
        const txtFill=isMax?'#E8A838':'#F0F0F0';
        const ch=candH-3;
        svg+=`<g class="${NS}-cell ${NS}-in"${dly(0.15+i*0.05+k*0.06)}><title>Position ${i+1} candidate '${cand.c}' &#183; p=${fmt(cand.p)}${isMax?' &#183; argmax (selected)':''}</title>`;
        svg+=`<rect class="${NS}-bg" x="${num(x)}" y="${cy}" width="${cellW}" height="${ch}" rx="3" fill="rgba(13,115,119,${op})" stroke="${border}" stroke-width="${bw}"/>`;
        svg+=`<text class="${NS}-ct" x="${num(x+16)}" y="${Math.round(cy+ch/2+4)}" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="${isMax?700:500}" fill="${txtFill}">${cand.c}</text>`;
        svg+=`<text x="${num(x+cellW-8)}" y="${Math.round(cy+ch/2+4)}" text-anchor="end" font-family="Inter,sans-serif" font-size="10" fill="${isMax?'#F0F0F0':'#707070'}">${fmt(cand.p)}</text>`;
        const barW=(cellW-16)*cand.p;
        svg+=`<rect x="${num(x+8)}" y="${cy+ch-4}" width="${cellW-16}" height="2" rx="1" fill="rgba(255,255,255,0.06)"/>`;
        svg+=`<rect x="${num(x+8)}" y="${cy+ch-4}" width="${barW.toFixed(1)}" height="2" rx="1" fill="${isMax?'#14A8AD':'#0D7377'}"/>`;
        svg+=`</g>`;
      }
    }
    x+=cellW+gap;
  }
  svg+=`</g>`;

  // flow connector down to assembled string (dashes drift downward: confidence flowing into assembly)
  const asmY=352;
  const mid=Math.round(W/2);
  svg+=`<line class="${NS}-conn" x1="${mid}" y1="${bottomY}" x2="${mid}" y2="${asmY-46}" stroke="#0D7377" stroke-width="1.4" stroke-dasharray="5 7"/>`;
  svg+=`<path class="${NS}-fd"${dly(0.95)} d="M${mid-5},${asmY-52} L${mid},${asmY-44} L${mid+5},${asmY-52}" fill="none" stroke="#14A8AD" stroke-width="1.4"/>`;
  svg+=`<g class="${NS}-fd"${dly(1.0)}>`;
  svg+=`<rect x="${mid-82}" y="${bottomY+5}" width="164" height="14" fill="#141414"/>`;
  svg+=`<text x="${mid}" y="${bottomY+15}" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" fill="#707070">take argmax at every position</text>`;
  svg+=`</g>`;

  // assembled resolved plate (large); pops in last, click replays a stroke pulse
  const plateW=300, plateH=48, px=Math.round((W-plateW)/2), py=asmY-32;
  svg+=`<g id="${NS}_pg" class="${NS}-pg ${NS}-pop"${dly(1.05)}>`;
  svg+=`<title>Resolved plate: ${resolved} &#183; 3 distorted positions recovered via max probability &#183; click to pulse</title>`;
  svg+=`<rect class="${NS}-pr" x="${px}" y="${py}" width="${plateW}" height="${plateH}" rx="6" fill="#101010" stroke="#0D7377" stroke-width="1.2">`;
  svg+=`<animate attributeName="stroke-width" values="1.2;2.6;1.2" keyTimes="0;0.35;1" dur="0.7s" begin="${NS}_pg.click" fill="remove"/>`;
  svg+=`</rect>`;
  svg+=`<text x="${mid}" y="${py+32}" text-anchor="middle" font-family="Inter,sans-serif" font-size="25" font-weight="700" letter-spacing="3" fill="#F0F0F0">${resolved}</text>`;
  svg+=`</g>`;
  svg+=`<text class="${NS}-fd"${dly(1.15)} x="${mid}" y="${py+plateH+16}" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" fill="#909090">resolved plate string &#183; 3 distorted positions recovered via max probability</text>`;

  svg+=`</svg>`;
  return svg;
}

/* ==== musicMood ==== */
function viz_musicMood(){
  const NS = "viz_musicMood";
  const W = 760, H = 478;
  const N = 16, cell = 20, gx = 250, gy = 90;
  const half = N / 2;
  const right = gx + N * cell, bottom = gy + N * cell;
  const px = 40;

  // Quadrant base colours use ONLY the two legal teal RGBs. Amber is reserved
  // exclusively for the current-mood cell and the headline metric; red only for
  // the negative (skip) feedback path.
  const quads = {
    calm:  { name: "Calm",       r: 13, g: 115, b: 119 },
    energ: { name: "Energetic",  r: 20, g: 168, b: 173 },
    mela:  { name: "Melancholy", r: 13, g: 115, b: 119 },
    joy:   { name: "Joyful",     r: 20, g: 168, b: 173 }
  };
  const quadFor = (c, r) => {
    const left = c < half, top = r < half;
    if (top && left)  return "calm";
    if (top && !left) return "energ";
    if (!top && left) return "mela";
    return "joy";
  };
  const corner = { calm: [0, 0], energ: [N - 1, 0], mela: [0, N - 1], joy: [N - 1, N - 1] };
  const maxd = Math.sqrt(Math.pow(half - 1, 2) * 2);
  const intensity = (c, r, q) => {
    const co = corner[q];
    const d = Math.sqrt(Math.pow(c - co[0], 2) + Math.pow(r - co[1], 2));
    return Math.max(0, Math.min(1, 1 - d / maxd));
  };
  const baseAlpha = { calm: 0.10, energ: 0.13, mela: 0.07, joy: 0.16 };
  const spanAlpha = { calm: 0.50, energ: 0.30, mela: 0.55, joy: 0.30 };
  const cx = c => gx + c * cell + cell / 2;
  const cy = r => gy + r * cell + cell / 2;
  const n = v => { const s = (Math.round(v * 10) / 10).toString(); return s; };
  const val = c => (c / (N - 1)).toFixed(2);
  const en = r => (1 - r / (N - 1)).toFixed(2);

  // ---- matrix cells (diagonal-wave entrance via per-cell animation-delay) ----
  let cells = "";
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      const q = quadFor(c, r), Q = quads[q], t = intensity(c, r, q);
      const alpha = (baseAlpha[q] + t * spanAlpha[q]).toFixed(3);
      const x = gx + c * cell, y = gy + r * cell;
      const d = (0.1 + (r + c) * 0.016).toFixed(3);
      cells += `<rect class="${NS}_cell" style="animation-delay:${d}s" x="${x + 1}" y="${y + 1}" width="${cell - 2}" height="${cell - 2}" rx="1.5" fill="rgba(${Q.r},${Q.g},${Q.b},${alpha})"><title>${Q.name}, valence ${val(c)}, energy ${en(r)}</title></rect>`;
    }
  }

  // ---- listening-history song dots ----
  // (moved the dot that previously sat on the amber current cell (8,9) to (7,11)
  //  so the current-mood highlight stays clean.)
  const songs = [[2,3],[5,1],[3,6],[6,5],[12,2],[13,5],[11,8],[4,12],[2,14],[13,12],[7,11]];
  let dots = "";
  songs.forEach((p, i) => {
    const d = (0.8 + i * 0.04).toFixed(2);
    dots += `<circle class="${NS}_dot" style="animation-delay:${d}s" cx="${n(cx(p[0]))}" cy="${n(cy(p[1]))}" r="3.6" fill="#F0F0F0" stroke="#14A8AD" stroke-width="1.4"><title>Song in listening history, valence ${val(p[0])}, energy ${en(p[1])}</title></circle>`;
  });

  // ---- current mood cell (amber) + breathing halo + click-pulse ring ----
  const cmC = 8, cmR = 9;
  const cmx = gx + cmC * cell, cmy = gy + cmR * cell;
  const current =
    `<rect class="${NS}_halo" x="${cmx - 3}" y="${cmy - 3}" width="${cell + 6}" height="${cell + 6}" rx="3" fill="none" stroke="#E8A838" stroke-width="1" opacity="0.25"/>` +
    `<rect id="${NS}_cur" class="${NS}_cur" x="${cmx + 0.5}" y="${cmy + 0.5}" width="${cell - 1}" height="${cell - 1}" rx="1.5" fill="rgba(232,168,56,0.20)" stroke="#E8A838" stroke-width="2"><title>Current mood cell, valence ${val(cmC)}, energy ${en(cmR)}</title></rect>` +
    `<circle class="${NS}_ring" cx="${n(cx(cmC))}" cy="${n(cy(cmR))}" r="12" fill="none" stroke="#E8A838" stroke-width="1.5" opacity="0">` +
    `<animate attributeName="r" from="12" to="30" dur="0.6s" begin="${NS}_cur.click" fill="freeze"/>` +
    `<animate attributeName="opacity" from="0.7" to="0" dur="0.6s" begin="${NS}_cur.click" fill="freeze"/>` +
    `</circle>`;

  // ---- recommended next cell: single ADJACENT neighbour matched to history ----
  const rnC = 9, rnR = 8;
  const rnx = gx + rnC * cell, rny = gy + rnR * cell;
  const recCell = `<rect class="${NS}_rec" x="${rnx + 1}" y="${rny + 1}" width="${cell - 2}" height="${cell - 2}" rx="1.5" fill="rgba(13,115,119,0.35)" stroke="#14A8AD" stroke-width="2"><title>Recommended next cell, adjacent neighbour matched to listening history (valence ${val(rnC)}, energy ${en(rnR)})</title></rect>`;
  const ax = cx(cmC), ay = cy(cmR), bx = cx(rnC), by = cy(rnR);
  const connector =
    `<g class="${NS}_gConn">` +
    `<path class="${NS}_conn" d="M${n(ax)} ${n(ay)} L${n(bx)} ${n(by)}" fill="none" stroke="#14A8AD" stroke-width="1.6"/>` +
    `<circle cx="${n(bx)}" cy="${n(by)}" r="2.2" fill="#14A8AD"/>` +
    `</g>`;

  // ---- quadrant + axis labels ----
  const qlab =
    `<text class="${NS}_q" x="${gx}" y="${gy - 9}" text-anchor="start">Calm</text>` +
    `<text class="${NS}_q" x="${right}" y="${gy - 9}" text-anchor="end">Energetic</text>` +
    `<text class="${NS}_q" x="${gx}" y="${bottom + 15}" text-anchor="start">Melancholy</text>` +
    `<text class="${NS}_q" x="${right}" y="${bottom + 15}" text-anchor="end">Joyful</text>`;
  const axes =
    `<text class="${NS}_ax" x="${gx}" y="${bottom + 30}" text-anchor="start">low valence</text>` +
    `<text class="${NS}_ax" x="${right}" y="${bottom + 30}" text-anchor="end">high valence</text>` +
    `<text class="${NS}_ax" x="${gx - 8}" y="${gy + 4}" text-anchor="end" transform="rotate(-90 ${gx - 8} ${gy + 4})">energy &#8594;</text>`;

  // ---- title + tech caption ----
  const title =
    `<g class="${NS}_gTitle">` +
    `<text class="${NS}_t" x="${px}" y="40">Mood map + history-aware recommend + skip-feedback</text>` +
    `<text class="${NS}_st" x="${px}" y="58">Neural mood matrix &#183; feedback-driven reweighting</text>` +
    `</g>`;

  // ---- legend ----
  const ly = 104;
  const legend =
    `<g class="${NS}_gLeg">` +
    `<text class="${NS}_h" x="${px}" y="${ly - 12}">Legend</text>` +
    `<circle cx="${px + 6}" cy="${ly}" r="3.6" fill="#F0F0F0" stroke="#14A8AD" stroke-width="1.4"/>` +
    `<text class="${NS}_lg" x="${px + 18}" y="${ly + 4}">history song (11 mapped)</text>` +
    `<rect x="${px}" y="${ly + 14}" width="12" height="12" rx="2" fill="rgba(232,168,56,0.20)" stroke="#E8A838" stroke-width="2"/>` +
    `<text class="${NS}_lg" x="${px + 18}" y="${ly + 24}">current mood cell</text>` +
    `<rect x="${px}" y="${ly + 31}" width="12" height="12" rx="2" fill="rgba(13,115,119,0.35)" stroke="#14A8AD" stroke-width="2"/>` +
    `<text class="${NS}_lg" x="${px + 18}" y="${ly + 41}">recommended next</text>` +
    `</g>`;

  // ---- skip-feedback loop block (rows nudge on hover, tooltips carry values) ----
  const fy = 204;
  const fb =
    `<g class="${NS}_gFb">` +
    `<text class="${NS}_h" x="${px}" y="${fy}">Skip-feedback loop</text>` +
    `<g class="${NS}_fbrow"><title>Played fully &#8594; reinforce cell weight (+)</title>` +
    `<rect x="${px}" y="${fy + 12}" width="14" height="14" rx="3" fill="rgba(13,115,119,0.35)" stroke="#14A8AD" stroke-width="1.4"/>` +
    `<text class="${NS}_fbp" x="${px + 7}" y="${fy + 23}" text-anchor="middle">+</text>` +
    `<text class="${NS}_fb" x="${px + 23}" y="${fy + 18}">Played fully</text>` +
    `<text class="${NS}_fbs" x="${px + 23}" y="${fy + 31}">reinforce cell weight (+)</text>` +
    `</g>` +
    `<g class="${NS}_fbrow"><title>Skipped early &#8594; down-weight &amp; reshape map (&#8722;)</title>` +
    `<rect x="${px}" y="${fy + 44}" width="14" height="14" rx="3" fill="rgba(199,84,80,0.18)" stroke="#C75450" stroke-width="1.4"/>` +
    `<text class="${NS}_fbm" x="${px + 7}" y="${fy + 55}" text-anchor="middle">&#8211;</text>` +
    `<text class="${NS}_fb" x="${px + 23}" y="${fy + 50}">Skipped early</text>` +
    `<text class="${NS}_fbs" x="${px + 23}" y="${fy + 63}">down-weight &amp; reshape map (&#8722;)</text>` +
    `</g>` +
    `</g>`;

  // ---- curved arrow looping the user action back into the matrix ----
  // Loop label sits just under the feedback block; the curve now STARTS below the
  // label band so the dashed path never crosses the label text.
  const lpY = fy + 58 + 16;            // label baseline
  const loopStartX = px + 7, loopStartY = fy + 58 + 30; // start below label glyph band
  const loopEndX = cmx - 6, loopEndY = cmy + cell / 2;
  const loop =
    `<g class="${NS}_gLoop">` +
    `<text class="${NS}_lp" x="${px}" y="${lpY}">user action &#8594; reweight matrix</text>` +
    `<path class="${NS}_loop" d="M${n(loopStartX)} ${n(loopStartY)} C${px - 24} ${loopStartY + 20}, ${gx - 58} ${loopEndY + 34}, ${n(loopEndX)} ${n(loopEndY)}" fill="none" stroke="#0D7377" stroke-width="1.5" stroke-dasharray="4 3"/>` +
    `<path d="M${n(loopEndX - 8)} ${n(loopEndY - 5)} L${n(loopEndX)} ${n(loopEndY)} L${n(loopEndX - 8)} ${n(loopEndY + 5)} Z" fill="#14A8AD"/>` +
    `</g>`;

  // ---- headline metric (amber, soft glow) ----
  const my = 358;
  const metric =
    `<g class="${NS}_gMetric"><title>94% of history-matched picks played fully, not skipped</title>` +
    `<text class="${NS}_m" x="${px}" y="${my}">94%</text>` +
    `<text class="${NS}_msub" x="${px}" y="${my + 15}">of history-matched picks</text>` +
    `<text class="${NS}_msub" x="${px}" y="${my + 29}">played fully, not skipped</text>` +
    `</g>`;

  // ---- matched-to-history tag (right rail) ----
  const tagW = 148, tagH = 40;
  const tagX = right + 16;
  let tagY = rny - 26;
  if (tagY < gy) tagY = gy;
  const tag =
    `<g class="${NS}_gTag"><title>matched to history, next track unlikely to skip</title>` +
    `<rect class="${NS}_tagbox" x="${tagX}" y="${tagY}" width="${tagW}" height="${tagH}" rx="5" fill="#1A1A1A" stroke="#14A8AD" stroke-width="1"/>` +
    `<text class="${NS}_tagt" x="${tagX + 9}" y="${tagY + 16}">matched to history</text>` +
    `<text class="${NS}_tags" x="${tagX + 9}" y="${tagY + 30}">next track unlikely to skip</text>` +
    `<line x1="${tagX}" y1="${tagY + tagH / 2}" x2="${rnx + cell + 1}" y2="${n(cy(rnR))}" stroke="#14A8AD" stroke-width="1" stroke-dasharray="2 2"/>` +
    `</g>`;

  // All motion lives inside prefers-reduced-motion:no-preference; every entrance
  // uses fill-mode:backwards and lands exactly on the natural (resting) state,
  // so hover styles never fight a frozen animation and reduced-motion users see
  // the complete final chart.
  const css =
    `.${NS}_t{font-size:13.5px;font-weight:600;fill:#F0F0F0;font-family:Inter,sans-serif;}` +
    `.${NS}_st{font-size:11px;fill:#909090;font-family:Inter,sans-serif;}` +
    `.${NS}_q{font-size:11px;fill:#909090;font-weight:500;font-family:Inter,sans-serif;}` +
    `.${NS}_ax{font-size:10px;fill:#707070;font-family:Inter,sans-serif;}` +
    `.${NS}_lg{font-size:11px;fill:#909090;font-family:Inter,sans-serif;}` +
    `.${NS}_h{font-size:11.5px;font-weight:600;fill:#F0F0F0;font-family:Inter,sans-serif;}` +
    `.${NS}_fb{font-size:11px;fill:#F0F0F0;font-family:Inter,sans-serif;}` +
    `.${NS}_fbs{font-size:10px;fill:#909090;font-family:Inter,sans-serif;}` +
    `.${NS}_fbp{font-size:12px;font-weight:700;fill:#14A8AD;font-family:Inter,sans-serif;}` +
    `.${NS}_fbm{font-size:13px;font-weight:700;fill:#C75450;font-family:Inter,sans-serif;}` +
    `.${NS}_lp{font-size:10px;fill:#707070;font-family:Inter,sans-serif;}` +
    `.${NS}_tagt{font-size:10.5px;font-weight:600;fill:#14A8AD;font-family:Inter,sans-serif;}` +
    `.${NS}_tags{font-size:9.5px;fill:#909090;font-family:Inter,sans-serif;}` +
    `.${NS}_m{font-size:34px;font-weight:600;fill:#E8A838;font-family:Inter,sans-serif;filter:drop-shadow(0 0 8px rgba(232,168,56,0.28));}` +
    `.${NS}_msub{font-size:11px;fill:#909090;font-family:Inter,sans-serif;}` +
    `.${NS}_cell{transition:opacity .18s ease;cursor:crosshair;}` +
    `.${NS}_gridg:hover .${NS}_cell{opacity:.55;}` +
    `.${NS}_gridg .${NS}_cell:hover{opacity:1;stroke:#F0F0F0;stroke-width:1;}` +
    `.${NS}_dot{transform-box:fill-box;transform-origin:center;transition:transform .18s ease,opacity .18s ease;cursor:crosshair;}` +
    `.${NS}_dotsg:hover .${NS}_dot{opacity:.4;}` +
    `.${NS}_dotsg .${NS}_dot:hover{opacity:1;transform:scale(1.55);}` +
    `.${NS}_cur,.${NS}_rec{transform-box:fill-box;transform-origin:center;transition:stroke-width .18s ease;}` +
    `.${NS}_cur{cursor:pointer;}` +
    `.${NS}_cur:hover,.${NS}_rec:hover{stroke-width:3;}` +
    `.${NS}_conn{stroke-dasharray:4 3;}` +
    `.${NS}_fbrow{transition:transform .2s ease;}` +
    `.${NS}_fbrow:hover{transform:translateX(3px);}` +
    `.${NS}_tagbox{transition:stroke-width .18s ease;}` +
    `.${NS}_gTag:hover .${NS}_tagbox{stroke-width:1.6;}` +
    `.${NS}_ring,.${NS}_halo{pointer-events:none;}` +
    `@media (prefers-reduced-motion: no-preference){` +
    `@keyframes ${NS}_fade{from{opacity:0;}}` +
    `@keyframes ${NS}_rise{from{opacity:0;transform:translateY(8px);}}` +
    `@keyframes ${NS}_pop{from{opacity:0;transform:scale(.3);}}` +
    `@keyframes ${NS}_slideL{from{opacity:0;transform:translateX(10px);}}` +
    `@keyframes ${NS}_dash{to{stroke-dashoffset:-14;}}` +
    `@keyframes ${NS}_glow{0%,100%{opacity:.25;}50%{opacity:.6;}}` +
    `.${NS}_cell{animation:${NS}_fade .35s ease-out backwards;}` +
    `.${NS}_dot{animation:${NS}_pop .4s cubic-bezier(.34,1.56,.64,1) backwards;}` +
    `.${NS}_cur{animation:${NS}_pop .45s cubic-bezier(.34,1.56,.64,1) 1s backwards;}` +
    `.${NS}_rec{animation:${NS}_pop .45s cubic-bezier(.34,1.56,.64,1) 1.1s backwards;}` +
    `.${NS}_halo{animation:${NS}_fade .4s ease-out 1s backwards,${NS}_glow 3.6s ease-in-out 1.6s infinite;}` +
    `.${NS}_gTitle{animation:${NS}_rise .45s ease-out backwards;}` +
    `.${NS}_gLab{animation:${NS}_fade .5s ease-out .1s backwards;}` +
    `.${NS}_gLeg{animation:${NS}_rise .45s ease-out .3s backwards;}` +
    `.${NS}_gFb{animation:${NS}_rise .45s ease-out .45s backwards;}` +
    `.${NS}_gLoop{animation:${NS}_rise .45s ease-out .6s backwards;}` +
    `.${NS}_gMetric{animation:${NS}_rise .5s ease-out .75s backwards;}` +
    `.${NS}_gConn{animation:${NS}_fade .3s ease-out 1.25s backwards;}` +
    `.${NS}_gTag{animation:${NS}_slideL .4s ease-out 1.2s backwards;}` +
    `.${NS}_conn{animation:${NS}_dash 1.6s linear infinite;}` +
    `.${NS}_loop{animation:${NS}_dash 2.4s linear infinite;}` +
    `}`;

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" style="width:100%;max-width:760px;height:auto;display:block" role="img" aria-label="A 16 by 16 mood matrix split into Calm, Energetic, Melancholy and Joyful quadrants with 11 listening-history songs plotted as dots. One current-mood cell is highlighted in amber; an adjacent recommended-next cell matched to listening history is outlined in teal and connected to it. A skip-feedback loop shows played-fully tracks reinforcing cell weight and skipped tracks down-weighting and reshaping the mood map, with a curved arrow looping the user action back into the matrix.">`;
  svg += `<title>Mood map: history-aware recommend with skip-feedback loop</title>`;
  svg += `<style>${css}</style>`;
  svg += `<rect x="0" y="0" width="${W}" height="${H}" fill="#101010"/>`;
  svg += title;
  svg += `<rect class="${NS}_gLab" x="${gx - 1}" y="${gy - 1}" width="${N * cell + 2}" height="${N * cell + 2}" fill="none" stroke="#262626" stroke-width="1"/>`;
  svg += `<g class="${NS}_gridg">${cells}</g>`;
  svg += `<line class="${NS}_gLab" x1="${gx}" y1="${gy + half * cell}" x2="${right}" y2="${gy + half * cell}" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>`;
  svg += `<line class="${NS}_gLab" x1="${gx + half * cell}" y1="${gy}" x2="${gx + half * cell}" y2="${bottom}" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>`;
  svg += recCell + current + connector + `<g class="${NS}_dotsg">${dots}</g>` + `<g class="${NS}_gLab">${qlab}${axes}</g>` + tag + legend + fb + loop + metric;
  svg += `</svg>`;
  return svg;
}

/* ==== depression ==== */
function viz_depression(){
  const x0=40, x1=720, smax=27, H=420;
  const sx = s => x0 + (s/smax)*(x1-x0);
  const bands = [
    {name:'Minimal', lo:0, hi:5, fill:'#0D7377', route:'Info content'},
    {name:'Mild', lo:5, hi:10, fill:'#0F8488', route:'Self-help'},
    {name:'Moderate', lo:10, hi:15, fill:'#14A8AD', route:'Curated articles'},
    {name:'Mod. Severe', lo:15, hi:20, fill:'#9C8A4E', route:'Targeted support'},
    {name:'Severe', lo:20, hi:27, fill:'#E8A838', route:'Nearest therapist (geo-matched)'}
  ];
  const score = 16;
  const mx = sx(score);
  const trackY = 168, trackH = 30;
  // t-SNE behavioural clusters (fixed positions), funnelling down toward the band
  const clusters = [
    {x:95,  y:96, r:13, n:7},
    {x:170, y:84, r:11, n:5},
    {x:255, y:100, r:15, n:9},
    {x:355, y:82, r:12, n:6},
    {x:455, y:98, r:18, n:11},
    {x:560, y:86, r:13, n:7},
    {x:660, y:100, r:10, n:4}
  ];
  // dots inside a cluster on a fixed deterministic ring (teal, palette-safe)
  const dotsFor = (c) => {
    let s='';
    for(let i=0;i<c.n;i++){
      const a = (i/c.n)*Math.PI*2 + i*0.6;
      const rr = (c.r-3) * (0.35 + ((i*37)%100)/140);
      const dx = c.x + Math.cos(a)*rr;
      const dy = c.y + Math.sin(a)*rr*0.7;
      s += `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="2.1" fill="#14A8AD" opacity="0.75"/>`;
    }
    return s;
  };

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ${H}" style="width:100%;max-width:760px;height:auto;display:block" role="img" aria-label="PHQ-9 severity ruler from 0 to 27 split into five bands shaded teal to amber, with a posterior score marker at 16 (Moderately Severe) and resource routing under each band">`;

  // defs: glow filter + entrance choreography, ambient flow/pulse, hover states
  // (resting/final state is complete with all animation stripped)
  svg += `<defs>
    <filter id="viz_depression_glowF" x="-40%" y="-90%" width="180%" height="280%"><feGaussianBlur stdDeviation="5"/></filter>
    <style>
      .viz_depression_funnel{stroke-dasharray:2 4;opacity:0.6}
      .viz_depression_halo{opacity:0.35;pointer-events:none}
      .viz_depression_band{transition:opacity .25s;cursor:default}
      .viz_depression_bands:hover .viz_depression_band{opacity:0.45}
      .viz_depression_bands:hover .viz_depression_band:hover{opacity:1}
      .viz_depression_bandhov{transform-box:fill-box;transform-origin:center;transition:transform .2s ease,filter .2s ease}
      .viz_depression_band:hover .viz_depression_bandhov{transform:scaleY(1.1);filter:brightness(1.15)}
      .viz_depression_cl{transition:opacity .25s;cursor:default}
      .viz_depression_clusters:hover .viz_depression_cl{opacity:0.5}
      .viz_depression_clusters:hover .viz_depression_cl:hover{opacity:1}
      .viz_depression_clin{transform-box:fill-box;transform-origin:center;transition:transform .2s ease}
      .viz_depression_cl:hover .viz_depression_clin{transform:scale(1.08)}
      .viz_depression_card{transform-box:fill-box;transition:transform .2s ease,filter .2s ease;cursor:default}
      .viz_depression_card:hover{transform:translateY(-2px);filter:brightness(1.08)}
      .viz_depression_pinG{cursor:pointer}
      @media (prefers-reduced-motion: no-preference){
        .viz_depression_cl{transform-box:fill-box;transform-origin:center;animation:viz_depression_pop .5s ease-out both}
        .viz_depression_funnel{animation:viz_depression_ffade .5s ease-out .3s both,viz_depression_flow 1.6s linear .3s infinite}
        .viz_depression_bandgrow{transform-box:fill-box;transform-origin:left center;animation:viz_depression_grow .5s ease-out both}
        .viz_depression_fadein{animation:viz_depression_fade .5s ease-out both}
        .viz_depression_rise{animation:viz_depression_fadeup .45s ease-out both}
        .viz_depression_pinG{animation:viz_depression_drop .5s cubic-bezier(.34,1.4,.64,1) .95s both}
        .viz_depression_halo{animation:viz_depression_haloP 3s ease-in-out 1.6s infinite}
        @keyframes viz_depression_pop{0%{opacity:0;transform:scale(.4)}70%{transform:scale(1.12)}100%{opacity:1;transform:scale(1)}}
        @keyframes viz_depression_ffade{from{opacity:0}to{opacity:0.6}}
        @keyframes viz_depression_flow{to{stroke-dashoffset:-12}}
        @keyframes viz_depression_grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
        @keyframes viz_depression_fade{from{opacity:0}to{opacity:1}}
        @keyframes viz_depression_fadeup{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
        @keyframes viz_depression_drop{0%{opacity:0;transform:translateY(-12px)}100%{opacity:1;transform:translateY(0)}}
        @keyframes viz_depression_haloP{0%,100%{opacity:0.3}50%{opacity:0.6}}
      }
    </style>
  </defs>`;

  // background panel
  svg += `<rect x="0" y="0" width="760" height="${H}" fill="#141414"/>`;
  svg += `<rect x="16" y="16" width="728" height="${H-32}" rx="10" fill="#1A1A1A" stroke="#262626"/>`;

  // Title block (matches spec title)
  svg += `<text x="34" y="44" font-family="Inter,sans-serif" font-size="13.5" font-weight="600" fill="#F0F0F0">Behavioural signal &#8594; PHQ-9 band &#8594; resource routing</text>`;
  svg += `<text x="34" y="62" font-family="Inter,sans-serif" font-size="11" fill="#909090">Posterior PHQ-9 estimate routed to a resource tier</text>`;
  svg += `<text x="726" y="44" text-anchor="end" font-family="Inter,sans-serif" font-size="11" fill="#909090">no self-reported labels needed</text>`;

  // Cluster row label
  svg += `<text class="viz_depression_fadein" style="animation-delay:.1s" x="34" y="118" font-family="Inter,sans-serif" font-size="10" fill="#707070">t-SNE behavioural clusters</text>`;

  // funnel lines (ambient flowing dashes) + clusters (pop in, hover-scale, dim siblings)
  let funnels='', clG='';
  clusters.forEach((c,i)=>{
    const tx = mx + (c.x - mx)*0.35;
    funnels += `<line class="viz_depression_funnel" x1="${c.x}" y1="${(c.y + c.r).toFixed(1)}" x2="${tx.toFixed(1)}" y2="${trackY-8}" stroke="#0D7377" stroke-width="1"/>`;
    clG += `<g class="viz_depression_cl" style="animation-delay:${(i*0.06).toFixed(2)}s"><title>t-SNE cluster &#183; n=${c.n}</title><g class="viz_depression_clin"><circle cx="${c.x}" cy="${c.y}" r="${c.r}" fill="rgba(13,115,119,0.12)" stroke="rgba(13,115,119,0.35)"/>${dotsFor(c)}</g></g>`;
  });
  svg += funnels;
  svg += `<g class="viz_depression_clusters">${clG}</g>`;

  // Ruler track bands (teal -> amber gradient via palette ramp); grow from left, staggered
  svg += `<g class="viz_depression_bands">`;
  bands.forEach((b,i)=>{
    const bx = sx(b.lo), bw = sx(b.hi)-sx(b.lo), cx = bx + bw/2;
    svg += `<g class="viz_depression_band"><title>${b.name} (${b.lo}–${b.hi-(b.hi<27?1:0)}) → ${b.route}</title>`;
    svg += `<g class="viz_depression_bandhov"><rect class="viz_depression_bandgrow" style="animation-delay:${(0.4+i*0.08).toFixed(2)}s" x="${bx.toFixed(1)}" y="${trackY}" width="${bw.toFixed(1)}" height="${trackH}" fill="${b.fill}"/></g>`;
    // band name centered above
    svg += `<text class="viz_depression_fadein" style="animation-delay:${(0.55+i*0.06).toFixed(2)}s" x="${cx.toFixed(1)}" y="${trackY-12}" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" fill="#909090">${b.name}</text>`;
    // routing action under band
    svg += `<text class="viz_depression_fadein" style="animation-delay:${(0.65+i*0.06).toFixed(2)}s" x="${cx.toFixed(1)}" y="${trackY+trackH+24}" text-anchor="middle" font-family="Inter,sans-serif" font-size="${b.name==='Severe'?'9.5':'10'}" fill="${b.name==='Severe'?'#E8A838':'#909090'}">${b.route}</text>`;
    svg += `</g>`;
  });
  svg += `</g>`;

  // band boundary ticks + numeric labels + subtle connectors (fade in together)
  svg += `<g class="viz_depression_fadein" style="animation-delay:.8s">`;
  [0,5,10,15,20,27].forEach(s=>{
    const tx = sx(s);
    svg += `<line x1="${tx.toFixed(1)}" y1="${trackY+trackH}" x2="${tx.toFixed(1)}" y2="${trackY+trackH+6}" stroke="#262626" stroke-width="1"/>`;
    svg += `<text x="${tx.toFixed(1)}" y="${trackY+trackH+18}" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" fill="#707070">${s}</text>`;
  });
  bands.forEach(b=>{
    const cx = sx(b.lo)+(sx(b.hi)-sx(b.lo))/2;
    svg += `<line x1="${cx.toFixed(1)}" y1="${trackY+trackH+7}" x2="${cx.toFixed(1)}" y2="${trackY+trackH+12}" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>`;
  });
  svg += `</g>`;

  // POSTERIOR SCORE MARKER (headline, amber), drops in last, click replays a pulse ring
  const lblY = trackY-30;
  svg += `<g class="viz_depression_pinG" id="viz_depression_pinclick">`;
  svg += `<title>Posterior PHQ-9 = 16 &#183; Mod. Severe &#8594; Targeted support</title>`;
  svg += `<line x1="${mx.toFixed(1)}" y1="${trackY-6}" x2="${mx.toFixed(1)}" y2="${trackY+trackH+6}" stroke="#E8A838" stroke-width="2"/>`;
  svg += `<rect x="${(mx-7).toFixed(1)}" y="${trackY+trackH/2-7}" width="14" height="14" rx="2" transform="rotate(45 ${mx.toFixed(1)} ${trackY+trackH/2})" fill="#E8A838" stroke="#1A1A1A" stroke-width="1.5"/>`;
  svg += `<rect class="viz_depression_halo" x="${(mx-66).toFixed(1)}" y="${lblY}" width="132" height="22" rx="11" fill="#E8A838" filter="url(#viz_depression_glowF)"/>`;
  svg += `<rect x="${(mx-66).toFixed(1)}" y="${lblY}" width="132" height="22" rx="11" fill="#E8A838"/>`;
  svg += `<text x="${mx.toFixed(1)}" y="${lblY+15}" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="#101010">Score 16 &#183; Mod. Severe</text>`;
  svg += `<line x1="${mx.toFixed(1)}" y1="${lblY+22}" x2="${mx.toFixed(1)}" y2="${trackY-6}" stroke="#E8A838" stroke-width="1.5"/>`;
  svg += `</g>`;
  // click micro-interaction: expanding amber ring (SMIL, non-looping)
  svg += `<circle cx="${mx.toFixed(1)}" cy="${(trackY+trackH/2).toFixed(1)}" r="10" fill="none" stroke="#E8A838" stroke-width="1.5" opacity="0" pointer-events="none"><animate attributeName="r" values="10;32" dur="0.7s" begin="viz_depression_pinclick.click"/><animate attributeName="opacity" values="0.8;0" dur="0.7s" begin="viz_depression_pinclick.click"/></circle>`;
  svg += `<text class="viz_depression_fadein" style="animation-delay:1.1s" x="${mx.toFixed(1)}" y="${lblY-6}" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" fill="#707070">sample posterior</text>`;

  // Resource routing section divider + label
  const ry = trackY+trackH+44;
  svg += `<g class="viz_depression_fadein" style="animation-delay:.85s">`;
  svg += `<line x1="34" y1="${ry}" x2="726" y2="${ry}" stroke="#262626" stroke-width="1"/>`;
  svg += `<text x="34" y="${ry+22}" font-family="Inter,sans-serif" font-size="10" fill="#707070">ROUTING ACTION</text>`;
  svg += `</g>`;

  // highlighted routed outcome card (Mod. Severe -> Targeted support)
  const cardY = ry+34, cardW=300, cardX=34;
  svg += `<g class="viz_depression_rise" style="animation-delay:1.05s"><g class="viz_depression_card"><title>Score 16 &#8594; Mod. Severe &#8594; Targeted support</title>`;
  svg += `<rect x="${cardX}" y="${cardY}" width="${cardW}" height="46" rx="8" fill="rgba(13,115,119,0.12)" stroke="#E8A838"/>`;
  svg += `<rect x="${cardX}" y="${cardY+9}" width="3" height="28" fill="#E8A838" opacity="0.85"/>`;
  svg += `<text x="${cardX+16}" y="${cardY+19}" font-family="Inter,sans-serif" font-size="11" fill="#909090">Routed action</text>`;
  svg += `<text x="${cardX+16}" y="${cardY+37}" font-family="Inter,sans-serif" font-size="13" font-weight="600" fill="#E8A838">Targeted support</text>`;
  svg += `</g></g>`;

  // escalation note card (severe -> therapist)
  const c2X = cardX+cardW+24, c2W=358;
  svg += `<g class="viz_depression_rise" style="animation-delay:1.15s"><g class="viz_depression_card"><title>If escalates to Severe (20+) &#8594; Nearest therapist (geo-matched)</title>`;
  svg += `<rect x="${c2X}" y="${cardY}" width="${c2W}" height="46" rx="8" fill="#101010" stroke="#262626"/>`;
  svg += `<rect x="${c2X}" y="${cardY+9}" width="3" height="28" fill="#14A8AD" opacity="0.6"/>`;
  svg += `<text x="${c2X+16}" y="${cardY+19}" font-family="Inter,sans-serif" font-size="11" fill="#909090">If escalates to Severe (20+)</text>`;
  svg += `<text x="${c2X+16}" y="${cardY+37}" font-family="Inter,sans-serif" font-size="13" font-weight="600" fill="#14A8AD">Nearest therapist &#183; geo-matched</text>`;
  svg += `</g></g>`;

  svg += `</svg>`;
  return svg;
}

/* ==== parth ==== */
function viz_parth(){
  const W = 760, H = 478;
  const PAD = 16;
  const NS = "http://www.w3.org/2000/svg";
  const C = {
    bg: "#141414",
    panel: "#1A1A1A",
    grid: "#262626",
    teal: "#0D7377",
    tealBright: "#14A8AD",
    f12: "rgba(13,115,119,0.12)",
    f20: "rgba(13,115,119,0.2)",
    f35: "rgba(13,115,119,0.35)",
    amber: "#E8A838",
    text: "#F0F0F0",
    muted: "#909090",
    tick: "#707070",
    faint: "rgba(255,255,255,0.06)",
    red: "#C75450"
  };
  const r2 = (n)=>Math.round(n*100)/100;

  let s = '';
  s += '<svg xmlns="'+NS+'" viewBox="0 0 '+W+' '+H+'" style="width:100%;max-width:760px;height:auto;display:block" role="img" aria-label="CNC predictive maintenance. Panel A acoustic emission waveform: smooth low teal normal signature on the left, transitioning into growing-amplitude amber degradation with sharp anomaly spikes including two severe red peaks on the right. Panel B tool-tip half-life decay: remaining tool life percent versus machining cycles, descending and crossing a dashed red failure threshold, with an amber replace-by marker placed before the crossing. Headline result: 25 percent downtime reduction and 1.2 million dollars incremental weekly revenue.">';

  s += '<style>'
    + '.viz_parth_dotm,.viz_parth_marker{transform-box:fill-box;transform-origin:center}'
    + '.viz_parth_hero,.viz_parth_seg,.viz_parth_spikeg,.viz_parth_dotg,.viz_parth_curveg,.viz_parth_thrg,.viz_parth_failg,.viz_parth_marker{cursor:default}'
    + '.viz_parth_wav:hover .viz_parth_seg{opacity:.4}'
    + '.viz_parth_wav .viz_parth_seg:hover{opacity:1}'
    + '.viz_parth_spikeg:hover .viz_parth_spike{stroke-width:3.4}'
    + '.viz_parth_dotg:hover .viz_parth_dotm{transform:scale(1.7)}'
    + '.viz_parth_marker:hover{transform:scale(1.16)}'
    + '.viz_parth_curveg:hover .viz_parth_curve{stroke-width:3.4}'
    + '.viz_parth_curveg:hover .viz_parth_area{fill:'+C.f20+'}'
    + '.viz_parth_thrg:hover .viz_parth_thr{stroke-width:2.4}'
    + '.viz_parth_failg:hover .viz_parth_failDot{stroke-width:2.6}'
    + '.viz_parth_hero:hover .viz_parth_heroBox{fill-opacity:0.19;stroke-width:1.5}'
    + '@media (prefers-reduced-motion: no-preference){'
    + '.viz_parth_seg{transition:opacity .3s ease}'
    + '.viz_parth_spike,.viz_parth_curve,.viz_parth_thr,.viz_parth_failDot{transition:stroke-width .2s ease}'
    + '.viz_parth_dotm,.viz_parth_marker{transition:transform .22s ease}'
    + '.viz_parth_area{transition:fill .3s ease}'
    + '.viz_parth_heroBox{transition:fill-opacity .25s ease,stroke-width .25s ease}'
    + '.viz_parth_in{animation:viz_parth_fade .45s ease-out backwards}'
    + '.viz_parth_inf{animation:viz_parth_fadeo .5s ease-out backwards}'
    + '.viz_parth_d1{animation-delay:.05s}'
    + '.viz_parth_d2{animation-delay:.12s}'
    + '.viz_parth_d3{animation-delay:.2s}'
    + '.viz_parth_d4{animation-delay:.45s}'
    + '.viz_parth_d6{animation-delay:.9s}'
    + '.viz_parth_drawA{stroke-dasharray:var(--vp-len);animation:viz_parth_draw .55s ease-out .3s backwards}'
    + '.viz_parth_drawB{stroke-dasharray:var(--vp-len);animation:viz_parth_draw .5s ease-out .7s backwards}'
    + '.viz_parth_drawC{stroke-dasharray:var(--vp-len);animation:viz_parth_draw .7s ease-out .55s backwards}'
    + '.viz_parth_pop{transform-box:fill-box;transform-origin:center;animation:viz_parth_popk .4s cubic-bezier(.3,1.4,.5,1) backwards}'
    + '.viz_parth_p1{animation-delay:1.05s}'
    + '.viz_parth_p2{animation-delay:1.2s}'
    + '.viz_parth_thr{animation:viz_parth_dash 1.6s linear infinite}'
    + '.viz_parth_marker{animation:viz_parth_glow 3s ease-in-out 1.8s infinite}'
    + '@keyframes viz_parth_fade{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}'
    + '@keyframes viz_parth_fadeo{from{opacity:0}to{opacity:1}}'
    + '@keyframes viz_parth_popk{from{opacity:0;transform:scale(.3)}to{opacity:1;transform:scale(1)}}'
    + '@keyframes viz_parth_draw{from{stroke-dashoffset:var(--vp-len)}to{stroke-dashoffset:0}}'
    + '@keyframes viz_parth_dash{to{stroke-dashoffset:-20}}'
    + '@keyframes viz_parth_glow{0%,100%{opacity:1}50%{opacity:.72}}'
    + '}'
    + '</style>';

  s += '<rect x="0" y="0" width="'+W+'" height="'+H+'" fill="'+C.bg+'"/>';

  s += '<g class="viz_parth_in">';
  s += '<text x="'+PAD+'" y="25" font-family="Inter,sans-serif" font-size="13.5" font-weight="600" fill="'+C.text+'">Acoustic waveform anomaly &#8594; half-life prediction &#8594; service before failure</text>';
  s += '<text x="'+PAD+'" y="42" font-family="Inter,sans-serif" font-size="11" fill="'+C.muted+'">CNC predictive maintenance, acoustic emission monitoring + tool-tip remaining-life model</text>';
  s += '</g>';

  const hbY = 54, hbH = 30;
  s += '<g class="viz_parth_hero viz_parth_in viz_parth_d1">';
  s += '<title>Predict-before-failure servicing: 25% downtime reduction and +$1.2M incremental weekly revenue</title>';
  s += '<rect class="viz_parth_heroBox" x="'+PAD+'" y="'+hbY+'" width="'+(W-PAD*2)+'" height="'+hbH+'" rx="5" fill="'+C.amber+'" fill-opacity="0.12" stroke="'+C.amber+'" stroke-width="1"/>';
  s += '<circle cx="'+(PAD+15)+'" cy="'+(hbY+hbH/2)+'" r="3.2" fill="'+C.amber+'"/>';
  s += '<text x="'+(PAD+26)+'" y="'+(hbY+19)+'" font-family="Inter,sans-serif" font-size="14" font-weight="600" fill="'+C.amber+'">25% downtime reduction</text>';
  s += '<text x="'+(W-PAD-12)+'" y="'+(hbY+19)+'" text-anchor="end" font-family="Inter,sans-serif" font-size="14" font-weight="600" fill="'+C.amber+'">+$1.2M incremental weekly revenue</text>';
  s += '<line x1="'+r2(W/2)+'" y1="'+(hbY+7)+'" x2="'+r2(W/2)+'" y2="'+(hbY+hbH-7)+'" stroke="'+C.amber+'" stroke-width="1" opacity="0.4"/>';
  s += '</g>';

  const aX = PAD, aY = hbY + hbH + 12, aW = W - PAD*2, aH = 172;
  const wL = aX + 12, wR = aX + aW - 12, wTop = aY + 44, wBot = aY + aH - 24;
  const wMid = (wTop + wBot)/2, wW = wR - wL;
  const halfAmpMax = (wBot - wTop)/2 - 3;
  const transFrac = 0.52, transX = wL + wW*transFrac;
  const lblBandY = aY + 34;

  s += '<g class="viz_parth_in viz_parth_d2">';
  s += '<rect x="'+aX+'" y="'+aY+'" width="'+aW+'" height="'+aH+'" rx="6" fill="'+C.panel+'" stroke="'+C.faint+'" stroke-width="1"/>';
  s += '<rect x="'+(aX+12)+'" y="'+(aY+8)+'" width="3" height="11" rx="1" fill="'+C.teal+'"/>';
  s += '<text x="'+(aX+21)+'" y="'+(aY+17)+'" font-family="Inter,sans-serif" font-size="11.5" font-weight="600" fill="'+C.text+'">(a) Acoustic emission waveform, normal signature to degradation</text>';
  s += '<line x1="'+r2(wL)+'" y1="'+r2(wMid)+'" x2="'+r2(wR)+'" y2="'+r2(wMid)+'" stroke="'+C.grid+'" stroke-width="1"/>';
  s += '<rect x="'+r2(wL)+'" y="'+r2(wTop)+'" width="'+r2(transX-wL)+'" height="'+r2(wBot-wTop)+'" fill="'+C.f12+'" opacity="0.5"/>';
  s += '<line x1="'+r2(transX)+'" y1="'+r2(wTop)+'" x2="'+r2(transX)+'" y2="'+r2(wBot)+'" stroke="'+C.faint+'" stroke-width="1" stroke-dasharray="3 3"/>';
  s += '<text x="'+r2(wL+2)+'" y="'+lblBandY+'" font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="'+C.tealBright+'">Normal signature</text>';
  s += '<text x="'+r2(wR-2)+'" y="'+lblBandY+'" text-anchor="end" font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="'+C.amber+'">Anomaly, degradation</text>';
  s += '<text x="'+r2(wL)+'" y="'+(wBot+15)+'" font-family="Inter,sans-serif" font-size="10" fill="'+C.tick+'">t0</text>';
  s += '<text x="'+r2(transX)+'" y="'+(wBot+15)+'" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" fill="'+C.tick+'">degradation onset</text>';
  s += '<text x="'+r2(wR)+'" y="'+(wBot+15)+'" text-anchor="end" font-family="Inter,sans-serif" font-size="10" fill="'+C.tick+'">now</text>';
  s += '</g>';

  const N = 320;
  const jit = [0.12,-0.34,0.21,-0.47,0.18,-0.29,0.41,-0.15,0.33,-0.24,0.19,-0.38,0.27,-0.16,0.31,-0.44,0.22,-0.36,0.13,-0.28,0.40,-0.17,0.25,-0.30,0.36,-0.11,0.29,-0.42,0.14,-0.33,0.23,-0.19];
  const spikes = [
    {f:0.66, amp:0.78, red:false},
    {f:0.74, amp:0.92, red:false},
    {f:0.81, amp:1.20, red:true},
    {f:0.88, amp:1.00, red:false},
    {f:0.955, amp:1.30, red:true}
  ];
  const ampEnv = (f)=>{
    if(f <= transFrac) return 0.14;
    const g = (f - transFrac)/(1 - transFrac);
    return 0.18 + g*g*0.42;
  };
  const baseFreq = (f)=> f<=transFrac ? 26 : 26 + (f-transFrac)*40;
  const sampleY = (i)=>{
    const f = i/N, env = ampEnv(f);
    let val = Math.sin(f*baseFreq(f)*Math.PI*2);
    if(f>transFrac){
      val += 0.35*Math.sin(f*baseFreq(f)*Math.PI*5.3);
      val += 0.18*jit[i % jit.length];
    } else {
      val += 0.06*jit[i % jit.length];
    }
    let spikeBoost = 0;
    for(const sp of spikes){
      const dx = f - sp.f, w = 0.012;
      const g = Math.exp(-(dx*dx)/(2*w*w));
      if(g>0.02){
        const dir = (Math.round(sp.f*100) % 2 === 0) ? 1 : -1;
        spikeBoost += dir*g*sp.amp;
      }
    }
    let y = wMid - (val*env + spikeBoost) * halfAmpMax / 1.4;
    return Math.max(wTop+1, Math.min(wBot-1, y));
  };
  const pts = [];
  for(let i=0;i<=N;i++){ pts.push([wL + (i/N)*wW, sampleY(i)]); }
  const isRed = (i)=>{
    const f = i/N;
    for(const sp of spikes){ if(sp.red && Math.abs(f-sp.f)<0.018) return true; }
    return false;
  };
  const splitI = Math.round(transFrac*N);
  let dNorm = 'M'+r2(pts[0][0])+','+r2(pts[0][1]);
  for(let i=1;i<=splitI;i++){ dNorm += ' L'+r2(pts[i][0])+','+r2(pts[i][1]); }
  let dDeg = 'M'+r2(pts[splitI][0])+','+r2(pts[splitI][1]);
  for(let i=splitI+1;i<=N;i++){ dDeg += ' L'+r2(pts[i][0])+','+r2(pts[i][1]); }
  const segLen = (a,b)=>{
    let L = 0;
    for(let i=a+1;i<=b;i++){
      const dx=pts[i][0]-pts[i-1][0], dy=pts[i][1]-pts[i-1][1];
      L += Math.sqrt(dx*dx+dy*dy);
    }
    return Math.ceil(L);
  };
  const lenN = segLen(0,splitI), lenD = segLen(splitI,N);

  const redSegs = [];
  let cur = null;
  for(let i=splitI;i<=N;i++){
    if(isRed(i)){ if(cur===null) cur=[i]; else cur.push(i); }
    else { if(cur!==null){ redSegs.push(cur); cur=null; } }
  }
  if(cur!==null) redSegs.push(cur);
  const redPaths = [];
  for(const seg of redSegs){
    const a = Math.max(splitI, seg[0]-1), b = Math.min(N, seg[seg.length-1]+1);
    let dp = 'M'+r2(pts[a][0])+','+r2(pts[a][1]);
    for(let i=a+1;i<=b;i++){ dp += ' L'+r2(pts[i][0])+','+r2(pts[i][1]); }
    redPaths.push(dp);
  }

  s += '<g class="viz_parth_wav">';
  s += '<g class="viz_parth_seg viz_parth_in viz_parth_d2">';
  s += '<title>Normal signature, stable low-amplitude acoustic emission from a healthy tool</title>';
  s += '<path d="'+dNorm+'" fill="none" stroke="'+C.teal+'" stroke-opacity="0" stroke-width="13" style="pointer-events:stroke"/>';
  s += '<path d="'+dNorm+'" fill="none" stroke="'+C.teal+'" stroke-width="3.4" opacity="0.28" stroke-linejoin="round" stroke-linecap="round"/>';
  s += '<path class="viz_parth_drawA" style="--vp-len:'+lenN+'" d="'+dNorm+'" fill="none" stroke="'+C.tealBright+'" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>';
  s += '</g>';
  s += '<g class="viz_parth_seg viz_parth_in viz_parth_d4">';
  s += '<title>Anomaly, degradation: amplitude and harmonics grow as the tool tip wears</title>';
  s += '<path d="'+dDeg+'" fill="none" stroke="'+C.teal+'" stroke-opacity="0" stroke-width="13" style="pointer-events:stroke"/>';
  s += '<path d="'+dDeg+'" fill="none" stroke="'+C.amber+'" stroke-width="3.4" opacity="0.22" stroke-linejoin="round" stroke-linecap="round"/>';
  s += '<path class="viz_parth_drawB" style="--vp-len:'+lenD+'" d="'+dDeg+'" fill="none" stroke="'+C.amber+'" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>';
  s += '</g>';
  s += '<g class="viz_parth_seg viz_parth_pop viz_parth_p1">';
  for(const dp of redPaths){
    s += '<g class="viz_parth_spikeg">';
    s += '<title>Severe acoustic anomaly spike, tool/bearing fault signature</title>';
    s += '<path d="'+dp+'" fill="none" stroke="'+C.teal+'" stroke-opacity="0" stroke-width="11" style="pointer-events:stroke"/>';
    s += '<path class="viz_parth_spike" d="'+dp+'" fill="none" stroke="'+C.red+'" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"/>';
    s += '</g>';
  }
  for(const sp of spikes){
    if(sp.red){
      const idx = Math.round(sp.f*N);
      s += '<g class="viz_parth_dotg">';
      s += '<title>Severe acoustic anomaly spike, tool/bearing fault signature</title>';
      s += '<circle cx="'+r2(pts[idx][0])+'" cy="'+r2(pts[idx][1])+'" r="8" fill="'+C.teal+'" fill-opacity="0"/>';
      s += '<circle class="viz_parth_dotm" cx="'+r2(pts[idx][0])+'" cy="'+r2(pts[idx][1])+'" r="2.6" fill="'+C.red+'"/>';
      s += '</g>';
    }
  }
  s += '</g>';
  s += '</g>';

  const bY = aY + aH + 12, bX = PAD, bW = W - PAD*2, bH = H - bY - PAD;
  const pL = bX + 46, pR = bX + bW - 14, pT = bY + 28, pB = bY + bH - 26;
  const pW = pR - pL, pH = pB - pT;
  const sx = (cx)=>pL + (cx/100)*pW;
  const sy = (v)=>pB - (v/100)*pH;

  s += '<g class="viz_parth_in viz_parth_d3">';
  s += '<rect x="'+bX+'" y="'+bY+'" width="'+bW+'" height="'+bH+'" rx="6" fill="'+C.panel+'" stroke="'+C.faint+'" stroke-width="1"/>';
  s += '<rect x="'+(bX+12)+'" y="'+(bY+8)+'" width="3" height="11" rx="1" fill="'+C.teal+'"/>';
  s += '<text x="'+(bX+21)+'" y="'+(bY+17)+'" font-family="Inter,sans-serif" font-size="11.5" font-weight="600" fill="'+C.text+'">(b) Tool-tip half-life decay, remaining life vs machining cycles</text>';
  [0,25,50,75,100].forEach(v=>{
    const y = sy(v);
    s += '<line x1="'+r2(pL)+'" y1="'+r2(y)+'" x2="'+r2(pR)+'" y2="'+r2(y)+'" stroke="'+(v===0?C.grid:C.faint)+'" stroke-width="1"/>';
    s += '<text x="'+(pL-7)+'" y="'+r2(y+3.5)+'" text-anchor="end" font-family="Inter,sans-serif" font-size="10" fill="'+C.tick+'">'+v+'</text>';
  });
  [0,25,50,75,100].forEach(v=>{
    const x = sx(v);
    s += '<text x="'+r2(x)+'" y="'+(pB+15)+'" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" fill="'+C.tick+'">'+v+'</text>';
  });
  s += '<text x="'+(bX+14)+'" y="'+r2((pT+pB)/2)+'" transform="rotate(-90 '+(bX+14)+' '+r2((pT+pB)/2)+')" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" fill="'+C.muted+'">Remaining tool life %</text>';
  s += '<text x="'+r2((pL+pR)/2)+'" y="'+(pB+26)+'" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" fill="'+C.muted+'">Machining cycles</text>';
  const lgY = pT - 4;
  s += '<g font-family="Inter,sans-serif" font-size="9.5">';
  s += '<line x1="'+r2(pR-128)+'" y1="'+r2(lgY)+'" x2="'+r2(pR-114)+'" y2="'+r2(lgY)+'" stroke="'+C.tealBright+'" stroke-width="2.4"/>';
  s += '<text x="'+r2(pR-110)+'" y="'+r2(lgY+3.5)+'" fill="'+C.muted+'">remaining life</text>';
  s += '</g>';
  s += '</g>';

  const thr = 18, thrY = sy(thr);
  s += '<g class="viz_parth_thrg viz_parth_inf viz_parth_d6">';
  s += '<title>Failure threshold, 18% remaining tool life</title>';
  s += '<line x1="'+r2(pL)+'" y1="'+r2(thrY)+'" x2="'+r2(pR)+'" y2="'+r2(thrY)+'" stroke="'+C.teal+'" stroke-opacity="0" stroke-width="10" style="pointer-events:stroke"/>';
  s += '<line class="viz_parth_thr" x1="'+r2(pL)+'" y1="'+r2(thrY)+'" x2="'+r2(pR)+'" y2="'+r2(thrY)+'" stroke="'+C.red+'" stroke-width="1.6" stroke-dasharray="6 4"/>';
  s += '<text x="'+r2(pL)+'" y="'+r2(thrY-5)+'" font-family="Inter,sans-serif" font-size="10" fill="'+C.red+'">failure threshold (18%)</text>';
  s += '</g>';

  const halflife = 38;
  const decay = (cx)=> 100*Math.pow(0.5, cx/halflife);
  const pathPts = [];
  for(let cx=0; cx<=100; cx+=2){ pathPts.push([sx(cx), sy(decay(cx))]); }
  let d = 'M'+r2(pathPts[0][0])+','+r2(pathPts[0][1]);
  for(let i=1;i<pathPts.length;i++){ d += ' L'+r2(pathPts[i][0])+','+r2(pathPts[i][1]); }
  const crossCx = halflife * Math.log2(100/thr);
  const crossX = sx(crossCx), crossY = sy(thr);

  const area = d + ' L'+r2(sx(100))+','+r2(pB)+' L'+r2(sx(0))+','+r2(pB)+' Z';

  let plen = 0;
  for(let i=1;i<pathPts.length;i++){
    const dx=pathPts[i][0]-pathPts[i-1][0], dy=pathPts[i][1]-pathPts[i-1][1];
    plen += Math.sqrt(dx*dx+dy*dy);
  }
  plen = Math.ceil(plen);

  s += '<g class="viz_parth_curveg">';
  s += '<title>Half-life decay model, remaining tool life halves every '+halflife+' machining cycles</title>';
  s += '<path d="'+d+'" fill="none" stroke="'+C.teal+'" stroke-opacity="0" stroke-width="12" style="pointer-events:stroke"/>';
  s += '<path class="viz_parth_area viz_parth_inf viz_parth_d4" d="'+area+'" fill="'+C.f12+'"/>';
  s += '<path class="viz_parth_curve viz_parth_drawC" style="--vp-len:'+plen+'" d="'+d+'" fill="none" stroke="'+C.tealBright+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>';
  s += '</g>';

  s += '<g class="viz_parth_failg viz_parth_pop viz_parth_p2">';
  s += '<title>Predicted failure, remaining life crosses the 18% threshold near cycle '+Math.round(crossCx)+'</title>';
  s += '<circle cx="'+r2(crossX)+'" cy="'+r2(crossY)+'" r="9" fill="'+C.teal+'" fill-opacity="0"/>';
  s += '<circle class="viz_parth_failDot" cx="'+r2(crossX)+'" cy="'+r2(crossY)+'" r="4.5" fill="'+C.panel+'" stroke="'+C.red+'" stroke-width="1.6"/>';
  s += '<text x="'+r2(crossX-8)+'" y="'+r2(crossY+15)+'" text-anchor="end" font-family="Inter,sans-serif" font-size="9.5" fill="'+C.red+'">predicted failure</text>';
  s += '</g>';

  const repCx = crossCx - 18;
  const repV = decay(repCx);
  const repX = sx(repCx), repY = sy(repV);
  const lblY = repY - 30;
  s += '<g class="viz_parth_inf viz_parth_d6">';
  s += '<line x1="'+r2(repX)+'" y1="'+r2(repY)+'" x2="'+r2(repX)+'" y2="'+r2(pB)+'" stroke="'+C.amber+'" stroke-width="1" stroke-dasharray="2 3" opacity="0.55"/>';
  s += '<text x="'+r2(repX)+'" y="'+r2(lblY)+'" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="'+C.amber+'">Replace by</text>';
  s += '<text x="'+r2(repX)+'" y="'+r2(lblY+12)+'" text-anchor="middle" font-family="Inter,sans-serif" font-size="9.5" fill="'+C.amber+'">'+Math.round(repV)+'% life left</text>';
  s += '</g>';
  s += '<g class="viz_parth_pop viz_parth_p2">';
  s += '<g class="viz_parth_marker" id="viz_parth_mk">';
  s += '<title>Replace by cycle '+Math.round(repCx)+', '+Math.round(repV)+'% life left, 18 cycles before predicted failure</title>';
  s += '<circle cx="'+r2(repX)+'" cy="'+r2(repY)+'" r="6" fill="'+C.amber+'"/>';
  s += '<circle cx="'+r2(repX)+'" cy="'+r2(repY)+'" r="10.5" fill="none" stroke="'+C.amber+'" stroke-width="1.2" opacity="0.6">';
  s += '<animate attributeName="r" values="10.5;17;10.5" keyTimes="0;0.45;1" dur="0.7s" begin="viz_parth_mk.click"/>';
  s += '<animate attributeName="opacity" values="0.6;0.15;0.6" keyTimes="0;0.45;1" dur="0.7s" begin="viz_parth_mk.click"/>';
  s += '</circle>';
  s += '</g>';
  s += '</g>';

  s += '</svg>';
  return s;
}

/* ==== energyGrid ==== */
function viz_energyGrid(){
  const C = {
    bg:'#141414', panel:'#1A1A1A', teal:'#0D7377', tealBright:'#14A8AD',
    fill12:'rgba(13,115,119,0.12)', fill20:'rgba(13,115,119,0.2)', fill35:'rgba(13,115,119,0.35)',
    amber:'#E8A838', text:'#F0F0F0', muted:'#909090', tick:'#707070',
    grid:'#262626', faint:'rgba(255,255,255,0.06)', red:'#C75450'
  };
  const W = 760, H = 432;
  // Fixed hand-placed node coordinates (graph canvas region roughly y 96..376)
  const N = {
    SUB:  {x:380, y:128, label:'Substation', sub:'69 kV bus', type:'sub'},
    F1:   {x:212, y:208, label:'Feeder A',  sub:'12.5 kV', type:'feeder'},
    F2:   {x:380, y:208, label:'Feeder B',  sub:'12.5 kV', type:'feeder'},
    F3:   {x:556, y:208, label:'Feeder C',  sub:'12.5 kV', type:'feeder'},
    T1:   {x:148, y:300, label:'Transformer T1', sub:'1.5 MVA', type:'xfmr'},
    T2:   {x:300, y:300, label:'Transformer T2', sub:'2.0 MVA - FAULT', type:'xfmr', fault:true},
    T3:   {x:380, y:300, label:'Transformer T3', sub:'1.0 MVA', type:'xfmr'},
    T4:   {x:556, y:300, label:'Transformer T4', sub:'1.5 MVA', type:'xfmr'},
    D1:   {x:120, y:208, label:'DER - Solar', sub:'PV 800 kW', type:'der'},
    D2:   {x:648, y:300, label:'DER - Battery', sub:'BESS 1 MWh', type:'der'},
    L:    {x:300, y:368, label:'Load L (stranded)', sub:'restored via reroute', type:'leaf'}
  };
  // Entrance stagger (seconds) per node, substation first, downstream last
  const ND = {SUB:0.28, F1:0.40, F2:0.44, F3:0.48, T1:0.58, T2:0.66, T3:0.62, T4:0.66, D1:0.52, D2:0.72, L:0.82};

  // Edges: a=from, b=to, w=load weight (stroke width), kind for styling, dl=entrance delay
  const edges = [
    {a:'D1', b:'F1', w:1.6, kind:'der',    dl:0.50},
    {a:'SUB', b:'F1', w:3.4, kind:'normal', dl:0.22},
    {a:'SUB', b:'F2', w:3.0, kind:'normal', dl:0.30},
    {a:'SUB', b:'F3', w:3.6, kind:'normal', dl:0.38},
    {a:'F1', b:'T1', w:2.4, kind:'normal', dl:0.48},
    {a:'F3', b:'T4', w:2.6, kind:'normal', dl:0.54},
    {a:'F3', b:'D2', w:1.6, kind:'der',    dl:0.60},
    {a:'F2', b:'T3', w:2.0, kind:'normal', dl:0.50},
    // primary feed to faulted transformer T2 -> becomes OUTAGE (dashed/dim)
    {a:'F2', b:'T2', w:2.6, kind:'outage', dl:0.68},
    // faulted transformer's downstream edge to load -> OUTAGE
    {a:'T2', b:'L', w:2.2, kind:'outage', dl:0.78},
    // REROUTE path: T3 -> L picks up the stranded load via tie switch (drawn last: the story beat)
    {a:'T3', b:'L', w:2.4, kind:'reroute', dl:0.95}
  ];

  const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

  let svg = '';
  svg += `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" style="width:100%;max-width:760px;height:auto;display:block" role="img" aria-label="Distribution grid fault and reroute graph: Transformer T2 faults, its downstream feed goes to outage, and an alternate teal path reroutes power from Transformer T3 to restore the stranded load. Result: 22 percent fewer circuit faults and 18 million dollars annual improvement.">`;

  // ---- styles + keyframes (all names prefixed viz_energyGrid_) ----
  // Hover/state rules live outside the media query (instant, motion-free);
  // every animation + transition is gated behind prefers-reduced-motion: no-preference.
  // Resting state with all motion stripped is the complete final chart.
  svg += `<style>
    .viz_energyGrid_node{transform-box:fill-box;transform-origin:center}
    .viz_energyGrid_node:hover{transform:scale(1.12);filter:brightness(1.28)}
    .viz_energyGrid_edge:hover{filter:brightness(1.35)}
    .viz_energyGrid_net:hover .viz_energyGrid_it{opacity:.45}
    .viz_energyGrid_net:hover .viz_energyGrid_it:hover{opacity:1}
    #viz_energyGrid_faultHit{cursor:pointer}
    @media (prefers-reduced-motion: no-preference){
      .viz_energyGrid_it{transition:opacity .25s ease,filter .25s ease}
      .viz_energyGrid_node{transition:opacity .25s ease,filter .25s ease,transform .25s ease}
      .viz_energyGrid_fade{animation:viz_energyGrid_fadein .45s ease-out both}
      .viz_energyGrid_hero{animation:viz_energyGrid_rise .55s ease-out .12s both}
      .viz_energyGrid_pop{transform-box:fill-box;transform-origin:center;animation:viz_energyGrid_popin .5s cubic-bezier(.22,1.2,.36,1) both}
      .viz_energyGrid_draw{stroke-dasharray:var(--viz_energyGrid_d);stroke-dashoffset:var(--viz_energyGrid_o);animation:viz_energyGrid_drawin .55s ease-out both}
      .viz_energyGrid_div{transform-box:fill-box;transform-origin:left center;animation:viz_energyGrid_growx .6s ease-out both}
      .viz_energyGrid_pulseRing{transform-box:fill-box;transform-origin:center;animation:viz_energyGrid_pulse 2.4s ease-in-out 1.3s infinite both}
      .viz_energyGrid_flowDot{animation:viz_energyGrid_flow 2.4s linear 1.3s infinite}
      @keyframes viz_energyGrid_fadein{from{opacity:0}}
      @keyframes viz_energyGrid_rise{from{opacity:0;transform:translateY(-6px)}}
      @keyframes viz_energyGrid_popin{from{opacity:0;transform:scale(.4)}}
      @keyframes viz_energyGrid_drawin{to{stroke-dashoffset:0}}
      @keyframes viz_energyGrid_growx{from{transform:scaleX(0)}}
      @keyframes viz_energyGrid_pulse{0%,100%{opacity:.55;transform:scale(.82)}50%{opacity:.2;transform:scale(1.18)}}
      @keyframes viz_energyGrid_flow{from{stroke-dashoffset:var(--viz_energyGrid_l,100)}to{stroke-dashoffset:0}}
    }
  </style>`;

  // soft glow filter for the amber headline
  svg += `<defs><filter id="viz_energyGrid_blur" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3.5"/></filter></defs>`;

  // ---- background panel ----
  svg += `<rect x="0" y="0" width="${W}" height="${H}" rx="10" fill="${C.bg}"/>`;
  svg += `<rect x="0.5" y="0.5" width="${W-1}" height="${H-1}" rx="10" fill="none" stroke="${C.faint}"/>`;

  // ---- header (fades in first) ----
  svg += `<g class="viz_energyGrid_fade" style="animation-delay:0s">`;
  svg += `<text x="20" y="30" font-family="Inter,sans-serif" font-size="13.5" font-weight="600" fill="${C.text}">Grid as graph: detect fault → compute reroute</text>`;
  svg += `<text x="20" y="48" font-family="Inter,sans-serif" font-size="11" fill="${C.muted}">Distribution grid fault + reroute graph</text>`;
  svg += `</g>`;

  // ---- headline metric (amber, soft glow, rises in) ----
  const hx = W - 20;
  svg += `<g class="viz_energyGrid_hero"><title>Impact: 22% fewer circuit faults, $18M annual improvement</title>`;
  svg += `<g aria-hidden="true" filter="url(#viz_energyGrid_blur)" opacity="0.35">`;
  svg += `<text x="${hx}" y="28" text-anchor="end" font-family="Inter,sans-serif" font-size="20" font-weight="700" fill="${C.amber}">22% fewer circuit faults</text>`;
  svg += `<text x="${hx}" y="48" text-anchor="end" font-family="Inter,sans-serif" font-size="13" font-weight="600" fill="${C.amber}">$18M annual improvement</text>`;
  svg += `</g>`;
  svg += `<text x="${hx}" y="28" text-anchor="end" font-family="Inter,sans-serif" font-size="20" font-weight="700" fill="${C.amber}">22% fewer circuit faults</text>`;
  svg += `<text x="${hx}" y="48" text-anchor="end" font-family="Inter,sans-serif" font-size="13" font-weight="600" fill="${C.amber}">$18M annual improvement</text>`;
  svg += `</g>`;

  // ---- divider (draws left → right) ----
  svg += `<line x1="20" y1="62" x2="${W-20}" y2="62" stroke="${C.grid}" class="viz_energyGrid_div" style="animation-delay:.05s"/>`;

  // ---- network group: hovering any element gently dims its siblings ----
  svg += `<g class="viz_energyGrid_net">`;

  // ---- edges ----
  function edgePath(e){
    const A = N[e.a], B = N[e.b];
    const x1=A.x, y1=A.y, x2=B.x, y2=B.y;
    const len = Math.hypot(x2-x1,y2-y1);
    let stroke, sw, dash='', opacity=0.9, title='';
    if(e.kind==='outage'){
      stroke=C.red; sw=Math.max(1.6,e.w*0.7); dash=`stroke-dasharray="6 7"`; opacity=0.5;
      title=`${N[e.a].label} → ${N[e.b].label}: OUTAGE (de-energized)`;
    } else if(e.kind==='reroute'){
      stroke=C.tealBright; sw=Math.max(2.4,e.w);
      title=`${N[e.a].label} → ${N[e.b].label}: REROUTE (alternate feed restored)`;
    } else if(e.kind==='der'){
      stroke=C.teal; sw=e.w; opacity=0.7; dash=`stroke-dasharray="2 4"`;
      title=`${N[e.a].label} → ${N[e.b].label}: DER tie, load ${e.w.toFixed(1)}`;
    } else {
      stroke=C.teal; sw=e.w; opacity=0.85;
      title=`${N[e.a].label} → ${N[e.b].label}: line load ${e.w.toFixed(1)}`;
    }
    let s = `<g class="viz_energyGrid_it viz_energyGrid_edge"><title>${esc(title)}</title>`;
    // widened invisible hit area for easy hovering
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(0,0,0,0)" stroke-width="14"/>`;
    const core = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw.toFixed(2)}" stroke-linecap="round" opacity="${opacity}" ${dash}`;
    if(e.kind==='outage' || e.kind==='der'){
      // patterned lines fade into place (dash pattern is their resting style)
      s += `<g class="viz_energyGrid_fade" style="animation-delay:${e.dl}s">` + core + `/></g>`;
    } else {
      // solid lines draw in along their length (dash padded past len so no cap-dot shows pre-draw)
      s += core + ` class="viz_energyGrid_draw" style="--viz_energyGrid_d:${(len+4).toFixed(1)};--viz_energyGrid_o:${(len+5).toFixed(1)};animation-delay:${e.dl}s"/>`;
    }
    // flow dot drifting along the reroute path to show restored flow direction (ambient)
    if(e.kind==='reroute'){
      s += `<g class="viz_energyGrid_fade" style="animation-delay:1.1s"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.text}" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 ${(len-2).toFixed(1)}" stroke-dashoffset="0" class="viz_energyGrid_flowDot" style="--viz_energyGrid_l:${len.toFixed(1)}" opacity="0.9" pointer-events="none"/></g>`;
    }
    s += `</g>`;
    return s;
  }
  edges.forEach(e=>{ svg += edgePath(e); });

  // ---- nodes (pop in staggered; substation → feeders → transformers → DERs → load) ----
  function node(key){
    const n = N[key];
    const tip = `${n.label}, ${n.sub}`;
    let g = `<g class="viz_energyGrid_it viz_energyGrid_node"${n.fault?' id="viz_energyGrid_faultHit"':''}><title>${esc(tip)}</title>`;
    g += `<g class="viz_energyGrid_pop" style="animation-delay:${ND[key]}s">`;
    let shape='';
    if(n.type==='sub'){
      const s=22;
      shape += `<rect x="${n.x-s/2}" y="${n.y-s/2}" width="${s}" height="${s}" rx="3" fill="${C.fill35}" stroke="${C.tealBright}" stroke-width="2"/>`;
      shape += `<rect x="${n.x-6}" y="${n.y-6}" width="12" height="12" rx="2" fill="${C.tealBright}"/>`;
    } else if(n.type==='feeder'){
      shape += `<circle cx="${n.x}" cy="${n.y}" r="11" fill="${C.fill20}" stroke="${C.teal}" stroke-width="2"/>`;
      shape += `<circle cx="${n.x}" cy="${n.y}" r="4" fill="${C.teal}"/>`;
    } else if(n.type==='xfmr'){
      if(n.fault){
        // pulsing ring behind faulted transformer (resting state = static ring r=26)
        shape += `<circle cx="${n.x}" cy="${n.y}" r="26" fill="none" stroke="${C.red}" stroke-width="1.5" opacity="0.55" class="viz_energyGrid_pulseRing"/>`;
        shape += `<circle cx="${n.x}" cy="${n.y}" r="13" fill="rgba(199,84,80,0.25)" stroke="${C.red}" stroke-width="2.5"/>`;
        // fault bolt marker
        shape += `<path d="M${n.x-2} ${n.y-6} L${n.x+3} ${n.y-1} L${n.x} ${n.y} L${n.x+2} ${n.y+6} L${n.x-3} ${n.y+1} L${n.x} ${n.y} Z" fill="${C.red}"/>`;
        // click micro-interaction: one-shot ripple radiating from the fault (SMIL, resting opacity 0)
        shape += `<circle cx="${n.x}" cy="${n.y}" r="13" fill="none" stroke="${C.red}" stroke-width="2" opacity="0" pointer-events="none">`;
        shape += `<animate attributeName="r" values="13;40" dur="0.7s" begin="viz_energyGrid_faultHit.click"/>`;
        shape += `<animate attributeName="opacity" values="0.7;0" dur="0.7s" begin="viz_energyGrid_faultHit.click"/>`;
        shape += `</circle>`;
      } else {
        shape += `<circle cx="${n.x}" cy="${n.y}" r="10" fill="${C.fill12}" stroke="${C.teal}" stroke-width="1.8"/>`;
        shape += `<circle cx="${n.x}" cy="${n.y}" r="3.5" fill="${C.teal}"/>`;
      }
    } else if(n.type==='der'){
      // diamond, distinct + teal-bright
      const r=10;
      shape += `<path d="M${n.x} ${n.y-r} L${n.x+r} ${n.y} L${n.x} ${n.y+r} L${n.x-r} ${n.y} Z" fill="${C.fill20}" stroke="${C.tealBright}" stroke-width="2"/>`;
      shape += `<circle cx="${n.x}" cy="${n.y}" r="3" fill="${C.tealBright}"/>`;
    } else if(n.type==='leaf'){
      // stranded load triangle, restored -> teal-bright outline
      const r=11;
      shape += `<path d="M${n.x} ${n.y-r} L${n.x+r} ${n.y+r*0.8} L${n.x-r} ${n.y+r*0.8} Z" fill="${C.fill20}" stroke="${C.tealBright}" stroke-width="2"/>`;
    }
    g += shape;
    g += `</g></g>`;
    return g;
  }
  Object.keys(N).forEach(k=> svg += node(k));

  svg += `</g>`; // end network group

  // ---- node labels (fade in after the build) ----
  function label(key, dy, anchor){
    const n = N[key];
    anchor = anchor || 'middle';
    let color = C.muted;
    if(n.fault) color = C.red;
    let x = n.x;
    if(anchor==='start') x = n.x + 16;
    if(anchor==='end') x = n.x - 16;
    let s = `<text x="${x}" y="${n.y+dy}" text-anchor="${anchor}" font-family="Inter,sans-serif" font-size="10.5" fill="${color}" font-weight="${n.fault?600:400}">${esc(n.label)}</text>`;
    return s;
  }
  svg += `<g class="viz_energyGrid_fade" style="animation-delay:1s">`;
  svg += label('SUB', -18);
  svg += label('F1', -16);
  svg += label('F2', -16);
  svg += label('F3', -16);
  svg += label('T1', 24);
  // T2 label nudged to the left side so it does not sit on the vertical T2->L outage line
  svg += label('T2', 4, 'end');
  svg += label('T3', 24);
  svg += label('T4', 24);
  svg += `<text x="${N.D1.x}" y="${N.D1.y-16}" text-anchor="middle" font-family="Inter,sans-serif" font-size="10.5" fill="${C.tealBright}">DER • Solar</text>`;
  svg += `<text x="${N.D2.x}" y="${N.D2.y+24}" text-anchor="middle" font-family="Inter,sans-serif" font-size="10.5" fill="${C.tealBright}">DER • Battery</text>`;
  svg += `<text x="${N.L.x}" y="${N.L.y+24}" text-anchor="middle" font-family="Inter,sans-serif" font-size="10.5" fill="${C.tealBright}" font-weight="600">Load L • restored</text>`;
  svg += `</g>`;

  // ---- legend (bottom, in its own band clear of node labels; fades in last) ----
  const ly = H - 18;
  // separator above the legend band
  svg += `<line x1="20" y1="${ly-16}" x2="${W-20}" y2="${ly-16}" stroke="${C.grid}" class="viz_energyGrid_div" style="animation-delay:1.05s"/>`;
  let lx = 20;
  function legItem(drawer, txt, gap){
    let s = `<g>` + drawer(lx) + `<text x="${lx+22}" y="${ly+4}" font-family="Inter,sans-serif" font-size="10.5" fill="${C.muted}">${esc(txt)}</text></g>`;
    lx += 22 + txt.length*6.1 + (gap||22);
    return s;
  }
  svg += `<g class="viz_energyGrid_fade" style="animation-delay:1.15s">`;
  svg += legItem(x=>`<line x1="${x}" y1="${ly}" x2="${x+16}" y2="${ly}" stroke="${C.teal}" stroke-width="3" stroke-linecap="round"/>`, 'Energized line (width = load)');
  svg += legItem(x=>`<line x1="${x}" y1="${ly}" x2="${x+16}" y2="${ly}" stroke="${C.red}" stroke-width="2.5" stroke-dasharray="5 5" stroke-linecap="round"/>`, 'Outage');
  svg += legItem(x=>`<line x1="${x}" y1="${ly}" x2="${x+16}" y2="${ly}" stroke="${C.tealBright}" stroke-width="3" stroke-linecap="round"/>`, 'Reroute');
  svg += legItem(x=>`<circle cx="${x+8}" cy="${ly}" r="6" fill="rgba(199,84,80,0.25)" stroke="${C.red}" stroke-width="2"/>`, 'Fault (transformer)');
  svg += `</g>`;

  svg += `</svg>`;
  return svg;
}

/* ==== causalML ==== */
function viz_causalML(){
  const W=760, pad=16, H=432;
  const lx=pad, lw=380;
  const plotTop=96, plotBot=286, plotH=plotBot-plotTop;
  const axisX=lx+44;
  const channels=[
    {name:"Promotions", naive:88, causal:41},
    {name:"Pricing",    naive:72, causal:54},
    {name:"Digital",    naive:64, causal:23},
    {name:"In-store",   naive:49, causal:31}
  ];
  const maxVal=100;
  const yOf=v=>plotBot-(v/maxVal)*plotH;
  const groupW=(lw-(axisX-lx)-12)/channels.length;
  const barW=26, gap=8;

  let grid="";
  for(let g=0; g<=4; g++){
    const gv=g*25, gy=yOf(gv);
    grid+=`<line x1="${axisX}" y1="${gy.toFixed(1)}" x2="${lx+lw}" y2="${gy.toFixed(1)}" stroke="#262626" stroke-width="1"/>`;
    grid+=`<text x="${axisX-8}" y="${(gy+3).toFixed(1)}" font-family="Inter,sans-serif" font-size="10" fill="#707070" text-anchor="end">${gv}</text>`;
  }

  let bars="";
  channels.forEach((c,i)=>{
    const gx=axisX+8+i*groupW;
    const naiveX=gx, causalX=gx+barW+gap;
    const nY=yOf(c.naive), cY=yOf(c.causal);
    const nH=plotBot-nY, cH=plotBot-cY;
    const d1=(0.10+i*0.12).toFixed(2), d2=(0.18+i*0.12).toFixed(2), d3=(0.55+i*0.08).toFixed(2), d4=(0.45+i*0.06).toFixed(2);
    bars+=`<g class="viz_causalML_ch"><title>${c.name}, naive ${c.naive} vs causal ${c.causal} (index)</title>`;
    bars+=`<rect class="viz_causalML_bar viz_causalML_nv" style="animation-delay:${d1}s" x="${naiveX.toFixed(1)}" y="${nY.toFixed(1)}" width="${barW}" height="${nH.toFixed(1)}" rx="2" fill="rgba(13,115,119,0.2)" stroke="#0D7377" stroke-width="1"><title>${c.name}, Naive correlation: ${c.naive}</title></rect>`;
    bars+=`<rect class="viz_causalML_bar viz_causalML_cs" style="animation-delay:${d2}s" x="${causalX.toFixed(1)}" y="${cY.toFixed(1)}" width="${barW}" height="${cH.toFixed(1)}" rx="2" fill="#14A8AD"><title>${c.name}, Causal effect: ${c.causal}</title></rect>`;
    bars+=`<line class="viz_causalML_fd" style="animation-delay:${d3}s" x1="${causalX.toFixed(1)}" y1="${nY.toFixed(1)}" x2="${(causalX+barW).toFixed(1)}" y2="${nY.toFixed(1)}" stroke="#909090" stroke-width="1" stroke-dasharray="2 2" opacity="0.55"/>`;
    bars+=`<text class="viz_causalML_val" x="${(naiveX+barW/2).toFixed(1)}" y="${(nY-5).toFixed(1)}" font-family="Inter,sans-serif" font-size="9" fill="#909090" text-anchor="middle">${c.naive}</text>`;
    bars+=`<text class="viz_causalML_val" x="${(causalX+barW/2).toFixed(1)}" y="${(cY-5).toFixed(1)}" font-family="Inter,sans-serif" font-size="9" fill="#14A8AD" text-anchor="middle">${c.causal}</text>`;
    bars+=`<text class="viz_causalML_fd" style="animation-delay:${d4}s" x="${(gx+barW+gap/2).toFixed(1)}" y="${plotBot+16}" font-family="Inter,sans-serif" font-size="10" fill="#909090" text-anchor="middle">${c.name}</text>`;
    bars+=`</g>`;
  });

  const axis=`<line x1="${axisX}" y1="${plotTop}" x2="${axisX}" y2="${plotBot}" stroke="#262626" stroke-width="1"/><line x1="${axisX}" y1="${plotBot}" x2="${lx+lw}" y2="${plotBot}" stroke="#262626" stroke-width="1"/>`;

  const legY=plotBot+30;
  const legend=`<rect x="${axisX}" y="${legY}" width="12" height="12" rx="2" fill="rgba(13,115,119,0.2)" stroke="#0D7377" stroke-width="1"/>`+
    `<text x="${axisX+18}" y="${legY+10}" font-family="Inter,sans-serif" font-size="11" fill="#909090">Naive correlation (overstated)</text>`+
    `<rect x="${axisX+208}" y="${legY}" width="12" height="12" rx="2" fill="#14A8AD"/>`+
    `<text x="${axisX+226}" y="${legY+10}" font-family="Inter,sans-serif" font-size="11" fill="#909090">Causal effect</text>`;

  const rx=pad+402, rw=W-pad-rx;
  const rPlotL=rx+34, rPlotR=rx+rw;
  const rTop=120, rBot=262;
  const observed=[40,44,49,55,62,70,77,83,88,92];
  const counter =[40,42,45,48,52,55,59,62,65,68];
  const n=observed.length, rmax=100, rmin=30;
  const xOf=i=>rPlotL+(i/(n-1))*(rPlotR-rPlotL);
  const ryOf=v=>rBot-((v-rmin)/(rmax-rmin))*(rBot-rTop);

  let rgrid="";
  for(let g=0; g<=3; g++){
    const gv=rmin+g*((rmax-rmin)/3), gy=ryOf(gv);
    rgrid+=`<line x1="${rPlotL}" y1="${gy.toFixed(1)}" x2="${rPlotR}" y2="${gy.toFixed(1)}" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>`;
  }

  let gapPts="";
  for(let i=0;i<n;i++){ gapPts+=`${xOf(i).toFixed(1)},${ryOf(observed[i]).toFixed(1)} `; }
  for(let i=n-1;i>=0;i--){ gapPts+=`${xOf(i).toFixed(1)},${ryOf(counter[i]).toFixed(1)} `; }
  const gapPoly=`<polygon class="viz_causalML_gap" points="${gapPts.trim()}" fill="rgba(232,168,56,0.2)"><title>Causal lift: gap between observed and counterfactual sales</title></polygon>`;

  const obsPath="M"+observed.map((v,i)=>`${xOf(i).toFixed(1)},${ryOf(v).toFixed(1)}`).join(" L");
  const cfPath ="M"+counter.map((v,i)=>`${xOf(i).toFixed(1)},${ryOf(v).toFixed(1)}`).join(" L");
  const cfLine=`<g class="viz_causalML_fd" style="animation-delay:.25s"><path class="viz_causalML_cf" d="${cfPath}" fill="none" stroke="#909090" stroke-width="2" stroke-dasharray="5 4" stroke-linejoin="round" stroke-linecap="round"><title>Counterfactual (no intervention): 40 to 68 over T0 - T9</title></path></g>`;
  const obsLine=`<path class="viz_causalML_obs" d="${obsPath}" fill="none" stroke="#14A8AD" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"><title>Observed sales: 40 to 92 over T0 - T9</title></path>`;

  const step=(rPlotR-rPlotL)/(n-1);
  let cols="";
  for(let i=0;i<n;i++){
    const cx=xOf(i), x0=Math.max(rPlotL,cx-step/2), x1=Math.min(rPlotR,cx+step/2);
    cols+=`<g class="viz_causalML_col"><title>T${i}, Observed: ${observed[i]} &#183; Counterfactual: ${counter[i]}</title>`+
      `<rect x="${x0.toFixed(1)}" y="${rTop}" width="${(x1-x0).toFixed(1)}" height="${rBot-rTop}" fill="rgba(0,0,0,0)"/>`+
      `<line class="viz_causalML_guide" x1="${cx.toFixed(1)}" y1="${rTop}" x2="${cx.toFixed(1)}" y2="${rBot}" stroke="#707070" stroke-width="1"/>`+
      `<circle class="viz_causalML_mk" cx="${cx.toFixed(1)}" cy="${ryOf(observed[i]).toFixed(1)}" r="3" fill="#14A8AD"/>`+
      `<circle class="viz_causalML_mk" cx="${cx.toFixed(1)}" cy="${ryOf(counter[i]).toFixed(1)}" r="3" fill="#1A1A1A" stroke="#909090" stroke-width="1.2"/>`+
      `</g>`;
  }

  const obsDot=`<circle class="viz_causalML_dot" cx="${xOf(n-1).toFixed(1)}" cy="${ryOf(observed[n-1]).toFixed(1)}" r="3.5" fill="#14A8AD"><title>Observed, T9: 92</title></circle>`;
  const cfDot=`<circle class="viz_causalML_dot" cx="${xOf(n-1).toFixed(1)}" cy="${ryOf(counter[n-1]).toFixed(1)}" r="3" fill="#1A1A1A" stroke="#909090" stroke-width="1.5"><title>Counterfactual, T9: 68</title></circle>`;

  const gMidY=(ryOf(observed[n-1])+ryOf(counter[n-1]))/2;
  const gapLabel=`<g class="viz_causalML_rs" style="animation-delay:1.15s"><title>+7% causal lift at T9, observed 92 vs counterfactual 68</title>`+
    `<line x1="${(xOf(n-1)-5).toFixed(1)}" y1="${ryOf(observed[n-1]).toFixed(1)}" x2="${(xOf(n-1)-5).toFixed(1)}" y2="${ryOf(counter[n-1]).toFixed(1)}" stroke="#E8A838" stroke-width="2"/>`+
    `<text x="${(xOf(n-1)-12).toFixed(1)}" y="${(gMidY+4).toFixed(1)}" font-family="Inter,sans-serif" font-size="12" font-weight="600" fill="#E8A838" text-anchor="end">+7% causal lift</text></g>`;

  const rAxis=`<line x1="${rPlotL}" y1="${rTop}" x2="${rPlotL}" y2="${rBot}" stroke="#262626" stroke-width="1"/><line x1="${rPlotL}" y1="${rBot}" x2="${rPlotR}" y2="${rBot}" stroke="#262626" stroke-width="1"/>`;
  let rticks="";
  [["T0",0],["T5",5],["T9",9]].forEach(t=>{
    rticks+=`<text x="${xOf(t[1]).toFixed(1)}" y="${rBot+15}" font-family="Inter,sans-serif" font-size="10" fill="#707070" text-anchor="middle">${t[0]}</text>`;
  });
  const obsLbl=`<text class="viz_causalML_fd" style="animation-delay:.9s" x="${xOf(1).toFixed(1)}" y="${(ryOf(observed[1])-9).toFixed(1)}" font-family="Inter,sans-serif" font-size="11" fill="#14A8AD">Observed</text>`;
  const cfLbl=`<text class="viz_causalML_fd" style="animation-delay:.55s" x="${xOf(6).toFixed(1)}" y="${(ryOf(counter[6])+18).toFixed(1)}" font-family="Inter,sans-serif" font-size="11" fill="#909090" text-anchor="middle">Counterfactual (no intervention)</text>`;

  const title=`<text class="viz_causalML_fd" x="${pad}" y="28" font-family="Inter,sans-serif" font-size="13.5" font-weight="600" fill="#F0F0F0">Isolating true treatment effect from confounders</text>`;
  const sub=`<text class="viz_causalML_fd" style="animation-delay:.08s" x="${pad}" y="46" font-family="Inter,sans-serif" font-size="11" fill="#909090">Causal attribution vs correlation + counterfactual</text>`;
  const lTitle=`<text class="viz_causalML_fd" style="animation-delay:.05s" x="${lx}" y="78" font-family="Inter,sans-serif" font-size="11" fill="#909090">Attributed effect by channel (index)</text>`;
  const rTitle=`<text class="viz_causalML_fd" style="animation-delay:.05s" x="${rx}" y="78" font-family="Inter,sans-serif" font-size="11" fill="#909090">Sales: observed vs counterfactual</text>`;

  const bandY=384;
  const hlDiv=`<line class="viz_causalML_fd" style="animation-delay:.3s" x1="${pad}" y1="${bandY-44}" x2="${W-pad}" y2="${bandY-44}" stroke="#262626" stroke-width="1"/>`;
  const headline=`<g class="viz_causalML_rs" style="animation-delay:.8s">`+
    `<g class="viz_causalML_hl"><title>+7% sales uplift attributable to true treatment</title>`+
    `<text class="viz_causalML_hero" x="${pad}" y="${bandY+6}" font-family="Inter,sans-serif" font-size="28" font-weight="700" fill="#E8A838">+7%<animate attributeName="opacity" values="1;.45;1" dur="0.5s" begin="click"/></text>`+
    `<text x="${pad+66}" y="${bandY-4}" font-family="Inter,sans-serif" font-size="12" fill="#F0F0F0">sales uplift</text>`+
    `<text x="${pad+66}" y="${bandY+12}" font-family="Inter,sans-serif" font-size="10.5" fill="#909090">attributable to true treatment</text></g>`+
    `<line x1="${pad+250}" y1="${bandY-22}" x2="${pad+250}" y2="${bandY+12}" stroke="#262626" stroke-width="1"/>`+
    `<g class="viz_causalML_hl"><title>+22% recommendation acceptance vs correlation-based targeting</title>`+
    `<text x="${pad+274}" y="${bandY+6}" font-family="Inter,sans-serif" font-size="28" font-weight="700" fill="#E8A838">+22%<animate attributeName="opacity" values="1;.45;1" dur="0.5s" begin="click"/></text>`+
    `<text x="${pad+362}" y="${bandY-4}" font-family="Inter,sans-serif" font-size="12" fill="#F0F0F0">recommendation acceptance</text>`+
    `<text x="${pad+362}" y="${bandY+12}" font-family="Inter,sans-serif" font-size="10.5" fill="#909090">vs correlation-based targeting</text></g>`+
    `</g>`;
  const divider=`<line class="viz_causalML_fd" style="animation-delay:.1s" x1="${pad+390}" y1="64" x2="${pad+390}" y2="${bandY-52}" stroke="#262626" stroke-width="1"/>`;

  const css=`<style>`+
    `.viz_causalML_ch{transition:opacity .2s ease;cursor:default}`+
    `.viz_causalML_barsg:hover .viz_causalML_ch{opacity:.4}`+
    `.viz_causalML_barsg .viz_causalML_ch:hover{opacity:1}`+
    `.viz_causalML_nv,.viz_causalML_cs{transition:fill .15s ease,stroke .15s ease,filter .15s ease}`+
    `.viz_causalML_ch:hover .viz_causalML_nv{stroke:#14A8AD;fill:rgba(13,115,119,0.3)}`+
    `.viz_causalML_ch:hover .viz_causalML_cs{filter:brightness(1.2)}`+
    `.viz_causalML_val{opacity:0;transition:opacity .15s ease;pointer-events:none}`+
    `.viz_causalML_ch:hover .viz_causalML_val{opacity:1}`+
    `.viz_causalML_bar{transform-box:fill-box;transform-origin:50% 100%}`+
    `.viz_causalML_dot{transform-box:fill-box;transform-origin:center;transition:transform .15s ease}`+
    `.viz_causalML_dot:hover{transform:scale(1.35)}`+
    `.viz_causalML_col{cursor:crosshair}`+
    `.viz_causalML_guide,.viz_causalML_mk{opacity:0;transition:opacity .12s ease;pointer-events:none}`+
    `.viz_causalML_col:hover .viz_causalML_guide{opacity:.55}`+
    `.viz_causalML_col:hover .viz_causalML_mk{opacity:1}`+
    `.viz_causalML_hl{cursor:default}`+
    `@media (prefers-reduced-motion:no-preference){`+
    `@keyframes viz_causalML_fade{from{opacity:0}}`+
    `@keyframes viz_causalML_grow{from{transform:scaleY(0)}}`+
    `@keyframes viz_causalML_rise{from{opacity:0;transform:translateY(7px)}}`+
    `@keyframes viz_causalML_draw{from{stroke-dashoffset:330}}`+
    `@keyframes viz_causalML_pop{from{opacity:0;transform:scale(0)}}`+
    `@keyframes viz_causalML_flow{to{stroke-dashoffset:-18}}`+
    `@keyframes viz_causalML_glow{0%,100%{filter:drop-shadow(0 0 0 rgba(232,168,56,0))}50%{filter:drop-shadow(0 0 5px rgba(232,168,56,0.5))}}`+
    `.viz_causalML_fd{animation:viz_causalML_fade .45s ease-out backwards}`+
    `.viz_causalML_bar{animation:viz_causalML_grow .5s cubic-bezier(.2,.8,.3,1) backwards}`+
    `.viz_causalML_rs{animation:viz_causalML_rise .4s ease-out backwards}`+
    `.viz_causalML_obs{stroke-dasharray:330;animation:viz_causalML_draw .9s ease-out .35s backwards}`+
    `.viz_causalML_dot{animation:viz_causalML_pop .3s ease-out 1.2s backwards}`+
    `.viz_causalML_gap{animation:viz_causalML_fade .45s ease-out 1s backwards}`+
    `.viz_causalML_cf{animation:viz_causalML_flow 3s linear 1.6s infinite}`+
    `.viz_causalML_hero{animation:viz_causalML_glow 3.4s ease-in-out 2.2s infinite}`+
    `}</style>`;

  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" style="width:100%;max-width:760px;height:auto;display:block" role="img" aria-label="Isolating true treatment effect from confounders. Left: grouped bars for four channels (Promotions, Pricing, Digital, In-store) where faint teal naive-correlation bars overstate impact versus the smaller solid teal causal-effect bars. Right: an observed sales line rising above a counterfactual no-intervention line over ten time points, the amber gap labelled plus 7 percent causal lift. Headline: 7 percent sales uplift and 22 percent better recommendation acceptance.">`+
    css+
    `<rect x="0" y="0" width="${W}" height="${H}" fill="#141414"/>`+
    `<rect x="8" y="8" width="${W-16}" height="${H-16}" rx="6" fill="#1A1A1A" stroke="rgba(13,115,119,0.12)" stroke-width="1"/>`+
    title+sub+lTitle+rTitle+divider+
    `<g class="viz_causalML_fd">${grid}${axis}</g>`+
    `<g class="viz_causalML_barsg">${bars}</g>`+
    `<g class="viz_causalML_rs" style="animation-delay:.65s">${legend}</g>`+
    `<g class="viz_causalML_fd" style="animation-delay:.1s">${rgrid}${rAxis}</g>`+
    gapPoly+cfLine+obsLine+cols+obsDot+cfDot+gapLabel+
    `<g class="viz_causalML_fd" style="animation-delay:.5s">${rticks}</g>`+
    obsLbl+cfLbl+
    hlDiv+headline+
    `</svg>`;
  return svg;
}

/* ==== forecastExplain ==== */
function viz_forecastExplain(){
  const W=760, H=420, padL=72, padR=24, padT=96, padB=84;
  const plotW=W-padL-padR, plotH=H-padT-padB;
  const baseY=padT+plotH;
  const axisMax=130, axisMin=0;
  const yOf=v=>baseY-(v-axisMin)/(axisMax-axisMin)*plotH;
  const fmt=v=>(v>0?"+":(v<0?"−":""))+Math.abs(v);

  const steps=[
    {label:"Last Year", type:"anchor", value:100, start:0, end:100},
    {label:"Seasonality", type:"pos", value:14},
    {label:"Price", type:"neg", value:-8},
    {label:"Promo", type:"pos", value:9},
    {label:"Distribution", type:"pos", value:6},
    {label:"Macro", type:"neg", value:-5},
    {label:"Current Forecast", type:"final", value:116, start:0, end:116}
  ];
  let run=100;
  for(let i=1;i<steps.length-1;i++){const s=steps[i]; s.start=run; run+=s.value; s.end=run;}

  const n=steps.length;
  const slot=plotW/n;
  const barW=Math.min(64, slot*0.56);
  const cx=i=>padL+slot*i+slot/2;

  const COL={surface:"#141414",teal:"#14A8AD",tealDim:"#0D7377",red:"#C75450",amber:"#E8A838",
    text:"#F0F0F0",muted:"#909090",tick:"#707070",grid:"#262626",faint:"rgba(255,255,255,0.06)"};

  let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" style="width:100%;max-width:760px;height:auto;display:block" role="img" aria-label="Forecast-change waterfall: Last Year 100, plus Seasonality 14, minus Price 8, plus Promo 9, plus Distribution 6, minus Macro 5, equals Current Forecast 116.">';

  svg+='<style>'
    +'.viz_forecastExplain_g{cursor:default}'
    +'.viz_forecastExplain_bar{transform-box:fill-box}'
    +'.viz_forecastExplain_up{transform-origin:50% 100%}'
    +'.viz_forecastExplain_dn{transform-origin:50% 0%}'
    +'.viz_forecastExplain_conn{stroke-dasharray:4 4}'
    +'.viz_forecastExplain_bars:hover .viz_forecastExplain_g{opacity:.45}'
    +'.viz_forecastExplain_bars:hover .viz_forecastExplain_g:hover{opacity:1}'
    +'.viz_forecastExplain_g:hover .viz_forecastExplain_bar{stroke-width:2.5;filter:brightness(1.3)}'
    +'@media (prefers-reduced-motion: no-preference){'
      +'.viz_forecastExplain_g{transition:opacity .25s ease}'
      +'.viz_forecastExplain_bar{transition:transform .2s ease,filter .2s ease,stroke-width .2s ease;animation:viz_forecastExplain_grow .5s cubic-bezier(.2,.8,.3,1) backwards}'
      +'.viz_forecastExplain_g:hover .viz_forecastExplain_bar{transform:scale(1.05,1.02)}'
      +'.viz_forecastExplain_hd{animation:viz_forecastExplain_pop .55s ease-out backwards}'
      +'.viz_forecastExplain_ax{animation:viz_forecastExplain_fade .5s ease-out .06s backwards}'
      +'.viz_forecastExplain_val,.viz_forecastExplain_cat{animation:viz_forecastExplain_pop .35s ease-out backwards}'
      +'.viz_forecastExplain_conn{animation:viz_forecastExplain_fade .4s ease-out backwards,viz_forecastExplain_flow 1.8s linear infinite}'
      +'.viz_forecastExplain_halo{animation:viz_forecastExplain_fade .4s ease-out 1.1s backwards,viz_forecastExplain_pulse 3.2s ease-in-out 1.5s infinite}'
      +'@keyframes viz_forecastExplain_grow{from{transform:scaleY(0)}}'
      +'@keyframes viz_forecastExplain_fade{from{opacity:0}}'
      +'@keyframes viz_forecastExplain_pop{from{opacity:0;transform:translateY(5px)}}'
      +'@keyframes viz_forecastExplain_flow{to{stroke-dashoffset:-16}}'
      +'@keyframes viz_forecastExplain_pulse{0%,100%{opacity:.18}50%{opacity:.34}}'
    +'}'
    +'</style>';

  svg+='<rect x="0" y="0" width="'+W+'" height="'+H+'" fill="#101010"/>';

  svg+='<g class="viz_forecastExplain_hd">';
  svg+='<text x="20" y="30" font-family="Inter,sans-serif" font-size="13.5" font-weight="600" fill="'+COL.text+'">Why the forecast moved: driver attribution</text>';
  svg+='<text x="20" y="48" font-family="Inter,sans-serif" font-size="11" fill="'+COL.muted+'">Forecast-change waterfall, Last Year → Current decomposed by driver</text>';
  svg+='<text x="20" y="65" font-family="Inter,sans-serif" font-size="11" fill="'+COL.muted+'">Surrogate model + elasticity + dynamic programming; deployed in Anaplan</text>';
  svg+='</g>';

  svg+='<g class="viz_forecastExplain_ax">';
  const ticks=[0,25,50,75,100,125];
  for(const t of ticks){
    const y=yOf(t);
    svg+='<line x1="'+padL+'" y1="'+y.toFixed(1)+'" x2="'+(W-padR)+'" y2="'+y.toFixed(1)+'" stroke="'+(t===0?COL.grid:COL.faint)+'" stroke-width="1"/>';
    svg+='<text x="'+(padL-10)+'" y="'+(y+3.5).toFixed(1)+'" font-family="Inter,sans-serif" font-size="10" fill="'+COL.tick+'" text-anchor="end">'+t+'</text>';
  }
  const axisMidY=(padT+plotH/2).toFixed(1);
  svg+='<text x="22" y="'+axisMidY+'" font-family="Inter,sans-serif" font-size="10" fill="'+COL.tick+'" transform="rotate(-90 22 '+axisMidY+')" text-anchor="middle">index vs Last Year</text>';
  svg+='</g>';

  for(let i=0;i<n-1;i++){
    const a=steps[i];
    const lvl=(a.type==="anchor"||a.type==="final")?a.value:a.end;
    const yConnect=yOf(lvl);
    const x1=cx(i)+barW/2;
    const x2=cx(i+1)-barW/2;
    const dConn=(0.10+0.13*i+0.16).toFixed(2);
    svg+='<line class="viz_forecastExplain_conn" style="animation-delay:'+dConn+'s" x1="'+x1.toFixed(1)+'" y1="'+yConnect.toFixed(1)+'" x2="'+x2.toFixed(1)+'" y2="'+yConnect.toFixed(1)+'" stroke="'+COL.tick+'" stroke-width="1"><title>Carried level: '+lvl+'</title></line>';
  }

  svg+='<g class="viz_forecastExplain_bars">';
  for(let i=0;i<n;i++){
    const s=steps[i];
    const x=cx(i)-barW/2;
    const top=yOf(Math.max(s.start,s.end));
    const bot=yOf(Math.min(s.start,s.end));
    const h=Math.max(2,bot-top);
    const d=(0.10+0.13*i);
    let fill,stroke;
    if(s.type==="final"){fill=COL.amber;stroke=COL.amber;}
    else if(s.type==="anchor"){fill="rgba(13,115,119,0.2)";stroke=COL.tealDim;}
    else if(s.type==="pos"){fill="rgba(13,115,119,0.35)";stroke=COL.teal;}
    else {fill="rgba(199,84,80,0.22)";stroke=COL.red;}

    let tip;
    if(s.type==="anchor") tip=s.label+': '+s.value+' (baseline)';
    else if(s.type==="final") tip=s.label+': '+s.value+' (+16 vs Last Year)';
    else tip=s.label+': '+fmt(s.value)+' ('+s.start+' → '+s.end+')';

    svg+='<g class="viz_forecastExplain_g">';
    svg+='<title>'+tip+'</title>';
    if(s.type==="final"){
      svg+='<rect class="viz_forecastExplain_halo" x="'+(x-3).toFixed(1)+'" y="'+(top-3).toFixed(1)+'" width="'+(barW+6).toFixed(1)+'" height="'+(h+6).toFixed(1)+'" rx="4" fill="none" stroke="'+COL.amber+'" stroke-width="4" opacity="0.18"/>';
    }
    svg+='<rect class="viz_forecastExplain_bar viz_forecastExplain_'+(s.type==="neg"?"dn":"up")+'" style="animation-delay:'+d.toFixed(2)+'s" x="'+x.toFixed(1)+'" y="'+top.toFixed(1)+'" width="'+barW.toFixed(1)+'" height="'+h.toFixed(1)+'" rx="2" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.5"'
      +(s.type==="final"?'><animate attributeName="stroke-width" values="1.5;4;1.5" keyTimes="0;0.3;1" dur="0.5s" begin="click"/></rect>':'/>');

    const valY=top-7;
    const valColor=(s.type==="final")?COL.amber:(s.type==="anchor"?COL.text:(s.type==="pos"?COL.teal:COL.red));
    const valTxt=(s.type==="anchor"||s.type==="final")?String(s.value):fmt(s.value);
    const valWeight=(s.type==="final")?"700":"600";
    const valSize=(s.type==="final")?"15":"12";
    svg+='<text class="viz_forecastExplain_val" style="animation-delay:'+(d+0.20).toFixed(2)+'s" x="'+cx(i).toFixed(1)+'" y="'+valY.toFixed(1)+'" font-family="Inter,sans-serif" font-size="'+valSize+'" font-weight="'+valWeight+'" fill="'+valColor+'" text-anchor="middle">'+valTxt+'</text>';

    const words=s.label.split(" ");
    const catDelay=(d+0.10).toFixed(2);
    if(words.length>1){
      svg+='<text class="viz_forecastExplain_cat" style="animation-delay:'+catDelay+'s" x="'+cx(i).toFixed(1)+'" y="'+(baseY+18)+'" font-family="Inter,sans-serif" font-size="10.5" fill="'+(s.type==="final"?COL.amber:COL.muted)+'" font-weight="'+(s.type==="final"?"600":"400")+'" text-anchor="middle">'+words[0]+'</text>';
      svg+='<text class="viz_forecastExplain_cat" style="animation-delay:'+catDelay+'s" x="'+cx(i).toFixed(1)+'" y="'+(baseY+31)+'" font-family="Inter,sans-serif" font-size="10.5" fill="'+(s.type==="final"?COL.amber:COL.muted)+'" font-weight="'+(s.type==="final"?"600":"400")+'" text-anchor="middle">'+words[1]+'</text>';
    } else {
      const isAnchor=s.type==="anchor";
      svg+='<text class="viz_forecastExplain_cat" style="animation-delay:'+catDelay+'s" x="'+cx(i).toFixed(1)+'" y="'+(baseY+18)+'" font-family="Inter,sans-serif" font-size="10.5" fill="'+(isAnchor?COL.text:COL.muted)+'" font-weight="'+(isAnchor?"600":"400")+'" text-anchor="middle">'+s.label+'</text>';
    }
    svg+='</g>';
  }
  svg+='</g>';

  // legend removed, it merged with the waterfall bars

  svg+='</svg>';
  return svg;
}

/* ==== salesForecast ==== */
function viz_salesForecast(){
  const W = 760, H = 360;
  const pad = 16;
  const PX = (n) => Math.round(n * 100) / 100;

  // ---- Left line chart geometry ----
  const lx = pad + 8;           // plot left
  const lw = 430;               // plot width
  const ly = 78;                // plot top
  const lh = 200;               // plot height
  const lr = lx + lw;           // plot right
  const lb = ly + lh;           // plot bottom

  const months = ["J","F","M","A","M","J","J","A","S","O","N","D"];
  const monthFull = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  // Actual sales (indexed values), 12 months
  const actual   = [62, 58, 71, 80, 76, 88, 96, 92, 105, 113, 121, 130];
  // Ensemble forecast tracks closely
  const forecast = [60, 60, 69, 78, 79, 86, 93, 95, 103, 110, 118, 132];
  // Confidence band half-width per month
  const ci       = [7, 7, 8, 8, 9, 9, 10, 10, 11, 12, 13, 14];

  const vMin = 40, vMax = 150;
  const sx = (i) => lx + (lw * i) / (months.length - 1);
  const sy = (v) => lb - (lh * (v - vMin)) / (vMax - vMin);

  // gridlines
  let grid = "";
  const yticks = [40, 70, 100, 130];
  yticks.forEach((v) => {
    grid += `<line x1="${PX(lx)}" y1="${PX(sy(v))}" x2="${PX(lr)}" y2="${PX(sy(v))}" stroke="#262626" stroke-width="1"/>`;
    grid += `<text x="${PX(lx - 8)}" y="${PX(sy(v) + 3.5)}" text-anchor="end" font-family="Inter,sans-serif" font-size="10" fill="#707070">${v}</text>`;
  });

  // month ticks
  let xlabels = "";
  months.forEach((m, i) => {
    xlabels += `<text x="${PX(sx(i))}" y="${PX(lb + 16)}" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" fill="#707070">${m}</text>`;
  });

  // confidence band polygon (upper then lower reversed)
  let bandTop = "", bandBot = "";
  forecast.forEach((v, i) => {
    bandTop += `${PX(sx(i))},${PX(sy(v + ci[i]))} `;
  });
  for (let i = forecast.length - 1; i >= 0; i--) {
    bandBot += `${PX(sx(i))},${PX(sy(forecast[i] - ci[i]))} `;
  }
  const bandPts = (bandTop + bandBot).trim();

  // line path builder
  const pathOf = (arr) => {
    let d = "";
    arr.forEach((v, i) => {
      d += (i === 0 ? "M" : "L") + PX(sx(i)) + " " + PX(sy(v)) + " ";
    });
    return d.trim();
  };
  const dActual = pathOf(actual);
  const dForecast = pathOf(forecast);

  // markers on forecast line, staggered pop entrance
  let fdots = "";
  forecast.forEach((v, i) => {
    fdots += `<circle class="viz_salesForecast_fdot" style="animation-delay:${PX(1 + i * 0.03)}s" cx="${PX(sx(i))}" cy="${PX(sy(v))}" r="2.4" fill="#14A8AD"/>`;
  });

  // per-month invisible hover columns: guide line + highlight dots + tooltip
  const colW = lw / (months.length - 1);
  let hovers = "";
  months.forEach((m, i) => {
    const cxp = PX(sx(i));
    hovers += `<g class="viz_salesForecast_hcol">`
      + `<title>${monthFull[i]}, actual ${actual[i]} &#183; ensemble forecast ${forecast[i]} (95% CI ±${ci[i]})</title>`
      + `<rect x="${PX(sx(i) - colW / 2)}" y="${ly}" width="${PX(colW)}" height="${lh}" fill="transparent"/>`
      + `<line class="viz_salesForecast_hint" x1="${cxp}" y1="${ly}" x2="${cxp}" y2="${PX(lb)}" stroke="#707070" stroke-width="1" stroke-dasharray="3 3"/>`
      + `<circle class="viz_salesForecast_hint" cx="${cxp}" cy="${PX(sy(actual[i]))}" r="3.5" fill="#F0F0F0"/>`
      + `<circle class="viz_salesForecast_hint" cx="${cxp}" cy="${PX(sy(forecast[i]))}" r="3.5" fill="#14A8AD" stroke="#F0F0F0" stroke-width="1"/>`
      + `</g>`;
  });

  // ---- Right error-bar panel ----
  const rx0 = 540;                 // bars left baseline x
  const rBaseY = lb;               // shared baseline with chart bottom
  const barTop = ly + 24;          // top reference for tallest bar
  const barW = 56;
  const gap = 56;
  const b1x = rx0;                 // Elastic Net
  const b2x = rx0 + barW + gap;    // Ensemble

  // Elastic Net error = 100% (relative). Ensemble = 88% (12% shorter).
  const fullH = rBaseY - barTop;   // pixels for 100%
  const enH = PX(fullH * 0.84);          // elastic net (taller), headroom left for callout
  const ensH = PX(fullH * 0.84 * 0.88);  // ensemble (12% shorter)
  const enTopY = PX(rBaseY - enH);
  const ensTopY = PX(rBaseY - ensH);

  // baseline for right panel
  const rBaseline = `<line x1="${PX(rx0 - 6)}" y1="${PX(rBaseY)}" x2="${PX(b2x + barW + 6)}" y2="${PX(rBaseY)}" stroke="#262626" stroke-width="1"/>`;

  // SMIL grow animations (resting state = final height/y already on rect, so safe if stripped)
  const enAnim = `<animate attributeName="height" from="0" to="${PX(enH)}" dur="1s" begin="0s" fill="freeze" calcMode="spline" keySplines="0.22 1 0.36 1"/><animate attributeName="y" from="${PX(rBaseY)}" to="${enTopY}" dur="1s" begin="0s" fill="freeze" calcMode="spline" keySplines="0.22 1 0.36 1"/>`;
  const ensAnim = `<animate attributeName="height" from="0" to="${ensH}" dur="1s" begin="0.15s" fill="freeze" calcMode="spline" keySplines="0.22 1 0.36 1"/><animate attributeName="y" from="${PX(rBaseY)}" to="${ensTopY}" dur="1s" begin="0.15s" fill="freeze" calcMode="spline" keySplines="0.22 1 0.36 1"/>`;

  const midX = PX((b1x + b2x) / 2 + barW / 2);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" style="width:100%;max-width:760px;height:auto;display:block" role="img" aria-label="Ensemble forecast accuracy: actual versus Bayesian-tuned ensemble forecast tracking closely over twelve months, with the tuned ensemble cutting forecast error 12 percent below the Elastic Net baseline.">
<style>
.viz_salesForecast_hint{opacity:0}
.viz_salesForecast_hcol{cursor:default}
.viz_salesForecast_hcol:hover .viz_salesForecast_hint{opacity:1}
.viz_salesForecast_bar{transform-box:fill-box;transform-origin:50% 100%}
.viz_salesForecast_bars:hover .viz_salesForecast_bar{opacity:.55}
.viz_salesForecast_bars .viz_salesForecast_bar:hover{opacity:1;transform:scale(1.03,1.015)}
.viz_salesForecast_barEN:hover{stroke:#14A8AD}
.viz_salesForecast_fdot{transform-box:fill-box;transform-origin:center}
.viz_salesForecast_flow,.viz_salesForecast_glow{pointer-events:none}
@media (prefers-reduced-motion: no-preference){
  @keyframes viz_salesForecast_draw{from{stroke-dashoffset:1400}to{stroke-dashoffset:0}}
  @keyframes viz_salesForecast_fade{from{opacity:0}to{opacity:1}}
  @keyframes viz_salesForecast_rise{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
  @keyframes viz_salesForecast_pop{from{opacity:0;transform:scale(.2)}to{opacity:1;transform:scale(1)}}
  @keyframes viz_salesForecast_flowK{from{stroke-dashoffset:0}to{stroke-dashoffset:-65}}
  @keyframes viz_salesForecast_pulse{0%,100%{opacity:0}50%{opacity:.4}}
  .viz_salesForecast_line{stroke-dasharray:1400;stroke-dashoffset:1400;animation:viz_salesForecast_draw 1.1s ease-out forwards}
  .viz_salesForecast_l2{animation-delay:.2s}
  .viz_salesForecast_gfade{animation:viz_salesForecast_fade .5s ease-out .05s backwards}
  .viz_salesForecast_band{animation:viz_salesForecast_fade .6s ease-out .15s backwards}
  .viz_salesForecast_rmeta{animation:viz_salesForecast_fade .5s ease-out .35s backwards}
  .viz_salesForecast_fdot{animation:viz_salesForecast_pop .3s ease-out backwards}
  .viz_salesForecast_callout{animation:viz_salesForecast_rise .45s ease-out 1.15s backwards}
  .viz_salesForecast_flow{stroke-dasharray:2 11;animation:viz_salesForecast_flowK 5s linear 1.9s infinite,viz_salesForecast_fade .8s ease-out 1.9s forwards}
  .viz_salesForecast_glow{animation:viz_salesForecast_pulse 3.4s ease-in-out 2.2s infinite}
  .viz_salesForecast_hint{transition:opacity .15s ease}
  .viz_salesForecast_bar{transition:opacity .18s ease,transform .18s ease,stroke .18s ease}
}
</style>
<rect x="0" y="0" width="${W}" height="${H}" fill="#141414"/>

<text x="${pad}" y="30" font-family="Inter,sans-serif" font-size="13.5" font-weight="600" fill="#F0F0F0">Ensemble forecast accuracy</text>
<text x="${pad}" y="48" font-family="Inter,sans-serif" font-size="11" fill="#909090">Elastic Net baseline &#8594; Bayesian-tuned ensemble</text>

<rect x="${PX(lx - 0.5)}" y="${ly}" width="${PX(lw + 1)}" height="${lh}" fill="#101010" stroke="#262626" stroke-width="1"/>
<g class="viz_salesForecast_gfade">${grid}</g>

<polygon class="viz_salesForecast_band" points="${bandPts}" fill="rgba(13,115,119,0.20)"><title>95% confidence band, half-width &#177;7 to &#177;14 index points</title></polygon>

<path d="${dActual}" fill="none" stroke="#F0F0F0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="viz_salesForecast_line"><title>Actual sales (indexed volume)</title></path>
<path d="${dForecast}" fill="none" stroke="#14A8AD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="viz_salesForecast_line viz_salesForecast_l2"><title>Bayesian-tuned ensemble forecast</title></path>
<path class="viz_salesForecast_flow" d="${dForecast}" fill="none" stroke="#14A8AD" stroke-width="2" stroke-opacity="0.35" stroke-linecap="round" opacity="0"/>
<g>${fdots}</g>
${hovers}

<g class="viz_salesForecast_gfade">
${xlabels}
<text x="${PX(lx)}" y="${PX(lb + 34)}" font-family="Inter,sans-serif" font-size="10" fill="#707070">Months (indexed sales volume)</text>

<g font-family="Inter,sans-serif">
  <line x1="${PX(lx)}" y1="64" x2="${PX(lx + 20)}" y2="64" stroke="#F0F0F0" stroke-width="2"/>
  <text x="${PX(lx + 26)}" y="67.5" font-size="11" fill="#909090">Actual</text>
  <line x1="${PX(lx + 86)}" y1="64" x2="${PX(lx + 106)}" y2="64" stroke="#14A8AD" stroke-width="2"/>
  <text x="${PX(lx + 112)}" y="67.5" font-size="11" fill="#909090">Ensemble forecast</text>
  <rect x="${PX(lx + 232)}" y="59" width="11" height="10" fill="rgba(13,115,119,0.20)"/>
  <text x="${PX(lx + 248)}" y="67.5" font-size="11" fill="#909090">95% confidence</text>
</g>
</g>

<g class="viz_salesForecast_rmeta" font-family="Inter,sans-serif">
<text x="${PX(rx0 - 6)}" y="64" font-size="11" fill="#909090">Forecast error (relative)</text>
${rBaseline}
<text x="${PX(b1x + barW / 2)}" y="${PX(rBaseY + 16)}" text-anchor="middle" font-size="11" fill="#909090">Elastic Net</text>
<text x="${PX(b1x + barW / 2)}" y="${PX(rBaseY + 30)}" text-anchor="middle" font-size="10" fill="#707070">baseline</text>
<text x="${PX(b2x + barW / 2)}" y="${PX(rBaseY + 16)}" text-anchor="middle" font-size="11" fill="#F0F0F0">Ensemble</text>
<text x="${PX(b2x + barW / 2)}" y="${PX(rBaseY + 30)}" text-anchor="middle" font-size="10" fill="#707070">LGBM+LSTM+TS</text>
<text x="${PX(rx0 - 6)}" y="${PX(lb + 50)}" font-size="10" fill="#707070">Bayesian hyperparameter optimization</text>
</g>

<g class="viz_salesForecast_bars">
<rect class="viz_salesForecast_bar viz_salesForecast_barEN" x="${PX(b1x)}" y="${enTopY}" width="${barW}" height="${PX(enH)}" fill="rgba(13,115,119,0.35)" stroke="#0D7377" stroke-width="1">
  <title>Elastic Net baseline, relative forecast error 100%</title>
  ${enAnim}
</rect>
<rect class="viz_salesForecast_bar" x="${PX(b2x)}" y="${ensTopY}" width="${barW}" height="${ensH}" fill="#14A8AD">
  <title>Bayesian-tuned LGBM + LSTM + TS ensemble, 12% lower error</title>
  ${ensAnim}
</rect>
</g>

<g class="viz_salesForecast_callout">
  <title>Ensemble cuts relative forecast error 12% below the Elastic Net baseline</title>
  <rect class="viz_salesForecast_glow" x="${PX(midX - 51.5)}" y="74.5" width="103" height="29" rx="7.5" fill="none" stroke="#E8A838" stroke-width="1" opacity="0"/>
  <rect x="${PX(midX - 48)}" y="78" width="96" height="22" rx="5" fill="#1A1A1A" stroke="#E8A838" stroke-width="1.2"/>
  <text x="${midX}" y="93" text-anchor="middle" font-family="Inter,sans-serif" font-size="11.5" font-weight="700" fill="#E8A838">&#8722;12% error</text>
  <line x1="${midX}" y1="100" x2="${midX}" y2="110" stroke="#E8A838" stroke-width="1.2"/>
  <line x1="${PX(b1x + barW / 2)}" y1="110" x2="${PX(b2x + barW / 2)}" y2="110" stroke="#E8A838" stroke-width="1.2"/>
  <line x1="${PX(b1x + barW / 2)}" y1="110" x2="${PX(b1x + barW / 2)}" y2="${PX(enTopY - 8)}" stroke="#E8A838" stroke-width="1.2"/>
  <path d="M${PX(b1x + barW / 2 - 4)},${PX(enTopY - 9)} L${PX(b1x + barW / 2)},${PX(enTopY - 2)} L${PX(b1x + barW / 2 + 4)},${PX(enTopY - 9)} Z" fill="#E8A838"/>
  <line x1="${PX(b2x + barW / 2)}" y1="110" x2="${PX(b2x + barW / 2)}" y2="${PX(ensTopY - 8)}" stroke="#E8A838" stroke-width="1.2"/>
  <path d="M${PX(b2x + barW / 2 - 4)},${PX(ensTopY - 9)} L${PX(b2x + barW / 2)},${PX(ensTopY - 2)} L${PX(b2x + barW / 2 + 4)},${PX(ensTopY - 9)} Z" fill="#E8A838"/>
</g>
</svg>`;
  return svg;
}

/* ==== roboCar ==== */
function viz_roboCar(){
  var W=760,H=400,pad=16;

  // --- centerline of a windy closed circuit (hairpin + S-curve chicane + sweepers) ---
  var CENTER="M 140.0 152.0 C 149.6 149.4 194.2 129.0 208.0 126.0 C 221.8 123.0 265.2 119.8 278.0 122.0 C 290.8 124.2 327.8 141.8 336.0 148.0 C 344.2 154.2 361.4 177.4 360.0 184.0 C 358.6 190.6 325.0 206.0 322.0 214.0 C 319.0 222.0 324.8 255.6 330.0 264.0 C 335.2 272.4 363.6 293.8 374.0 298.0 C 384.4 302.2 423.4 307.2 434.0 306.0 C 444.6 304.8 472.6 291.8 480.0 286.0 C 487.4 280.2 506.0 255.8 508.0 248.0 C 510.0 240.2 504.4 213.8 500.0 208.0 C 495.6 202.2 471.2 190.4 464.0 190.0 C 456.8 189.6 433.0 199.0 428.0 204.0 C 423.0 209.0 414.4 231.8 414.0 240.0 C 413.6 248.2 424.2 277.8 424.0 286.0 C 423.8 294.2 420.0 316.0 412.0 322.0 C 404.0 328.0 360.8 343.2 344.0 346.0 C 327.2 348.8 262.2 350.8 244.0 350.0 C 225.8 349.2 176.0 342.6 162.0 338.0 C 148.0 333.4 112.0 312.6 104.0 304.0 C 96.0 295.4 84.4 262.4 82.0 252.0 C 79.6 241.6 78.8 208.4 80.0 200.0 C 81.2 191.6 90.8 172.8 94.0 168.0 C 97.2 163.2 107.4 153.6 112.0 152.0 C 116.6 150.4 130.4 154.6 140.0 152.0 Z";
  // --- chosen avoidance racing line: smooth path swerving around the obstacles, kept inside the lane ---
  var RACE="M 140.0 151.9 C 141.1 151.5 148.8 148.5 151.4 147.1 C 154.0 145.8 165.2 139.4 168.4 137.3 C 171.5 135.2 182.9 126.4 185.9 124.5 C 189.0 122.5 198.9 116.5 201.6 115.8 C 204.4 115.1 213.0 116.4 216.1 116.8 C 219.1 117.2 231.2 119.6 234.7 120.0 C 238.2 120.4 251.2 120.9 254.5 121.0 C 257.9 121.1 268.8 121.2 271.4 121.4 C 274.0 121.5 280.2 122.5 282.5 123.1 C 284.9 123.7 294.1 127.2 296.9 128.3 C 299.7 129.5 310.6 134.3 313.4 135.7 C 316.3 137.1 325.9 141.9 328.0 143.1 C 330.2 144.3 335.4 147.5 336.8 148.7 C 338.3 149.9 342.6 154.4 343.9 156.0 C 345.2 157.6 350.0 164.3 351.0 166.3 C 352.0 168.2 354.5 175.9 354.5 177.4 C 354.5 179.0 351.7 182.8 351.1 183.1 C 350.6 183.3 349.5 179.4 348.6 180.0 C 347.7 180.6 342.8 188.0 341.2 190.0 C 339.6 192.0 333.1 200.2 331.5 202.1 C 329.9 204.1 324.4 209.6 323.5 211.1 C 322.5 212.6 321.4 216.7 321.2 218.4 C 321.1 220.2 321.5 228.2 321.8 230.6 C 322.0 233.1 323.6 242.6 324.1 245.1 C 324.6 247.6 326.7 256.0 327.4 257.9 C 328.1 259.8 330.2 264.3 331.3 265.8 C 332.5 267.3 337.9 272.6 339.8 274.3 C 341.7 275.9 349.6 282.3 351.9 284.0 C 354.1 285.6 362.3 291.4 364.3 292.6 C 366.3 293.9 372.1 297.2 374.1 297.9 C 376.0 298.5 382.9 299.7 385.5 299.8 C 388.0 299.9 399.0 299.2 402.1 298.8 C 405.2 298.4 416.5 295.7 419.2 295.3 C 421.9 295.0 429.4 295.0 431.2 295.4 C 433.0 295.7 437.0 298.7 438.9 299.0 C 440.8 299.3 449.6 299.1 452.1 298.7 C 454.5 298.2 463.1 295.1 465.3 294.2 C 467.5 293.2 474.5 289.6 476.0 288.7 C 477.6 287.7 481.2 285.0 482.5 283.7 C 483.8 282.5 488.7 277.1 490.1 275.3 C 491.6 273.6 496.9 266.5 498.3 264.6 C 499.7 262.7 504.1 256.0 505.1 254.4 C 506.1 252.9 508.4 248.8 509.1 247.3 C 509.8 245.8 511.7 240.1 512.4 238.1 C 513.0 236.1 515.7 227.6 515.9 225.3 C 516.0 223.0 515.2 214.8 514.3 212.9 C 513.4 211.1 507.6 206.1 506.0 205.2 C 504.4 204.2 498.2 203.0 496.4 202.3 C 494.5 201.7 488.1 199.0 486.2 198.2 C 484.3 197.4 477.3 194.3 475.6 193.6 C 473.8 192.8 468.0 190.7 466.6 190.4 C 465.2 190.1 461.7 190.1 460.3 190.3 C 458.9 190.5 452.9 192.2 451.1 192.8 C 449.3 193.4 442.5 196.0 440.8 196.8 C 439.0 197.6 433.2 200.4 431.9 201.2 C 430.6 202.0 427.8 204.2 427.0 205.2 C 426.1 206.3 423.6 210.9 422.8 212.4 C 422.1 214.0 419.4 220.5 418.7 222.3 C 418.0 224.1 415.9 230.7 415.5 232.3 C 415.0 233.9 414.0 238.5 414.0 240.0 C 414.0 241.5 414.8 246.8 415.2 248.7 C 415.6 250.6 417.8 258.8 418.4 261.1 C 419.0 263.4 421.3 271.9 421.9 274.0 C 422.4 276.1 423.7 282.5 423.9 284.1 C 424.1 285.7 423.8 289.6 423.6 291.1 C 423.4 292.6 422.4 298.7 422.0 300.5 C 421.7 302.3 420.1 308.8 419.6 310.7 C 419.2 312.5 418.0 318.6 417.4 320.5 C 416.7 322.4 414.1 329.4 412.4 331.3 C 410.7 333.2 401.9 339.7 398.8 341.0 C 395.6 342.2 382.1 344.4 378.3 344.9 C 374.5 345.3 360.8 345.7 357.5 345.8 C 354.2 346.0 345.5 346.6 342.2 346.8 C 339.0 347.0 326.5 347.8 322.1 348.1 C 317.7 348.3 299.6 349.2 294.5 349.4 C 289.5 349.5 271.2 350.0 266.7 350.1 C 262.3 350.1 249.4 350.2 246.0 350.1 C 242.6 350.0 233.3 349.2 229.8 348.9 C 226.3 348.5 212.1 346.9 208.0 346.3 C 204.0 345.8 189.2 343.6 185.4 343.0 C 181.7 342.3 170.0 340.1 167.2 339.4 C 164.4 338.7 157.8 336.4 155.3 335.4 C 152.9 334.3 143.1 329.4 140.2 327.8 C 137.3 326.2 126.6 320.1 123.9 318.3 C 121.2 316.5 112.2 310.3 110.5 308.6 C 108.8 306.9 105.8 301.9 105.2 299.9 C 104.7 297.9 104.7 289.6 104.3 287.1 C 103.9 284.6 101.8 274.9 100.7 272.4 C 99.6 270.0 93.5 262.0 92.0 260.1 C 90.5 258.2 85.4 253.2 84.3 251.5 C 83.3 249.8 81.4 243.8 81.0 241.6 C 80.6 239.4 79.9 230.0 79.8 227.4 C 79.6 224.8 79.4 215.3 79.4 213.0 C 79.5 210.6 79.6 203.6 79.8 202.0 C 79.9 200.4 80.8 196.5 81.2 195.0 C 81.7 193.6 83.8 188.1 84.5 186.5 C 85.2 184.9 87.9 179.2 88.6 177.7 C 89.3 176.3 91.8 171.7 92.4 170.6 C 93.0 169.5 94.4 167.1 94.8 166.2 C 95.3 165.2 97.0 161.7 97.3 160.4 C 97.7 159.1 98.6 153.4 99.1 152.0 C 99.5 150.5 101.2 145.2 102.3 144.4 C 103.3 143.6 109.0 142.8 110.4 143.1 C 111.8 143.5 116.4 147.4 117.6 148.2 C 118.9 149.0 122.9 151.2 124.2 151.7 C 125.5 152.1 130.3 152.7 131.7 152.8 C 133.0 152.8 138.3 152.3 139.0 152.2 C 139.8 152.1 138.9 152.4 140.0 151.9 Z";
  var LANE=30; // lane width (uniform, stroked)

  // obstacles ON the lane (sampled on the centerline). teal barrels/cones + two red + one moving car.
  var obs=[
    {t:"barrel",x:203.9,y:127.1,c:"#14A8AD",s:11,label:"Barrel"},
    {t:"cone",  x:356.9,y:188.0,c:"#0D7377",r:7, label:"Cone"},
    {t:"car",   x:426.6,y:306.1,c:"#C75450",w:22,h:12,a:12,label:"Moving car"},
    {t:"cone",  x:504.5,y:219.2,c:"#14A8AD",r:7, label:"Cone"},
    {t:"barrel",x:394.5,y:330.3,c:"#0D7377",s:11,label:"Barrel"},
    {t:"barrel",x:90.9, y:278.7,c:"#C75450",s:11,label:"Barrel"},
    {t:"cone",  x:109.3,y:153.4,c:"#14A8AD",r:7, label:"Cone"}
  ];
  var carX=296.9,carY=128.3; // car marker on the racing line (on the top sweeper)

  // gauge
  var gx=636,gy=210,gr=76,gsw=20,pct=0.90;
  var circ=2*Math.PI*gr, dash=circ*pct, gap=circ-dash;

  var s='';
  s+='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" style="width:100%;max-width:760px;height:auto;display:block" role="img" aria-label="Top-down windy race circuit with a hairpin, an S-curve chicane and sweeping bends. Seven obstacles sit on the lane and a smooth teal avoidance racing line swerves around them. An amber gauge shows 90 percent obstacle avoidance.">';

  // styles: hover interactivity always on; ALL motion gated behind prefers-reduced-motion.
  // Resting state (animation stripped) is complete: solid bright line, filled gauge, visible obstacles.
  s+='<defs><style>'
    +'.viz_roboCar_item{transform-box:fill-box;transform-origin:center;transition:transform .18s ease,opacity .18s ease;cursor:pointer}'
    +'.viz_roboCar_obs:hover .viz_roboCar_item{opacity:.45}'
    +'.viz_roboCar_obs .viz_roboCar_item:hover{opacity:1;transform:scale(1.25)}'
    +'.viz_roboCar_rtop{transition:stroke-width .2s ease}'
    +'.viz_roboCar_race:hover .viz_roboCar_rtop{stroke-width:3.4}'
    +'.viz_roboCar_glow{transition:opacity .25s ease}'
    +'.viz_roboCar_gw:hover .viz_roboCar_glow{opacity:.3}'
    +'.viz_roboCar_srow{transition:opacity .18s ease}'
    +'.viz_roboCar_stats:hover .viz_roboCar_srow{opacity:.5}'
    +'.viz_roboCar_stats .viz_roboCar_srow:hover{opacity:1}'
    +'.viz_roboCar_carm{cursor:pointer}'
    +'@media (prefers-reduced-motion: no-preference){'
    +'@keyframes viz_roboCar_draw{from{stroke-dashoffset:1370}to{stroke-dashoffset:0}}'
    +'@keyframes viz_roboCar_flow{from{stroke-dashoffset:0}to{stroke-dashoffset:-240}}'
    +'@keyframes viz_roboCar_fadein{from{opacity:0}to{opacity:1}}'
    +'@keyframes viz_roboCar_fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}'
    +'@keyframes viz_roboCar_pop{0%{opacity:0;transform:scale(0)}70%{opacity:1;transform:scale(1.18)}100%{opacity:1;transform:scale(1)}}'
    +'@keyframes viz_roboCar_gfill{from{stroke-dasharray:0 '+circ.toFixed(1)+'}to{stroke-dasharray:'+dash.toFixed(1)+' '+gap.toFixed(1)+'}}'
    +'@keyframes viz_roboCar_pulse{0%,100%{opacity:.8;transform:scale(1)}50%{opacity:.3;transform:scale(1.5)}}'
    +'.viz_roboCar_draw{stroke-dasharray:1370;animation:viz_roboCar_draw .95s cubic-bezier(.33,1,.68,1) .15s both}'
    +'.viz_roboCar_rtop{stroke-dasharray:7 13;animation:viz_roboCar_flow 8s linear 1.1s infinite,viz_roboCar_fadein .5s ease-out .9s both}'
    +'.viz_roboCar_fade{animation:viz_roboCar_fade .5s cubic-bezier(.33,1,.68,1) both}'
    +'.viz_roboCar_pop{transform-box:fill-box;transform-origin:center;animation:viz_roboCar_pop .45s cubic-bezier(.33,1,.68,1) both}'
    +'.viz_roboCar_gauge{animation:viz_roboCar_gfill 1.15s cubic-bezier(.33,1,.68,1) .25s both}'
    +'.viz_roboCar_pulse{transform-box:fill-box;transform-origin:center;animation:viz_roboCar_pulse 2.6s ease-in-out 1.6s infinite}'
    +'}</style></defs>';

  // background
  s+='<rect x="0" y="0" width="'+W+'" height="'+H+'" fill="#141414"/>';

  // titles (top-left)
  s+='<g class="viz_roboCar_fade" style="animation-delay:.05s">';
  s+='<text x="'+pad+'" y="30" font-family="Inter,sans-serif" font-size="13.5" font-weight="600" fill="#F0F0F0">LIDAR + CNN → real-time avoidance path</text>';
  s+='<text x="'+pad+'" y="48" font-family="Inter,sans-serif" font-size="11" fill="#909090">Top-down circuit &#183; perception-planned racing line around obstacles</text>';
  s+='</g>';

  // track lane: two parallel offset borders rendered as a wider edge stroke + asphalt fill stroke
  s+='<g class="viz_roboCar_fade">';
  s+='<path d="'+CENTER+'" fill="none" stroke="#262626" stroke-width="'+(LANE+3)+'" stroke-linejoin="round" stroke-linecap="round"/>';
  s+='<path d="'+CENTER+'" fill="none" stroke="rgba(13,115,119,0.12)" stroke-width="'+LANE+'" stroke-linejoin="round" stroke-linecap="round"/>';
  // dashed lane centerline marking
  s+='<path d="'+CENTER+'" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1.2" stroke-dasharray="4 10"/>';
  s+='</g>';

  // infield label (placed in the open left-loop interior, clear of the lane)
  s+='<g class="viz_roboCar_fade" style="animation-delay:.3s">';
  s+='<text x="205" y="236" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" fill="#909090">CIRCUIT</text>';
  s+='<text x="205" y="252" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" fill="#707070">hairpin &#183; chicane &#183; sweepers</text>';
  s+='</g>';

  // avoidance racing line: dark outline + teal base draw in; bright dashed top flows along the path.
  // Resting (no animation): solid bright line over teal base, identical story.
  s+='<g class="viz_roboCar_race">';
  s+='<title>Avoidance racing line, planned in real time around 7 obstacles</title>';
  s+='<path class="viz_roboCar_draw" d="'+RACE+'" fill="none" stroke="#101010" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>';
  s+='<path class="viz_roboCar_draw" d="'+RACE+'" fill="none" stroke="#0D7377" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>';
  s+='<path class="viz_roboCar_rtop" d="'+RACE+'" fill="none" stroke="#14A8AD" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>';
  s+='</g>';

  // obstacles: staggered pop-in, hover lifts one and dims siblings, tooltips on all
  s+='<g class="viz_roboCar_obs">';
  for(var i=0;i<obs.length;i++){
    var o=obs[i], od=(0.55+i*0.08).toFixed(2);
    var rot=(o.t==="car")?(' rotate('+o.a+')'):'';
    s+='<g transform="translate('+o.x+','+o.y+')'+rot+'"><g class="viz_roboCar_item"><g class="viz_roboCar_pop" style="animation-delay:'+od+'s">';
    if(o.t==="barrel"){
      s+='<rect x="'+(-o.s/2).toFixed(1)+'" y="'+(-o.s/2).toFixed(1)+'" width="'+o.s+'" height="'+o.s+'" rx="2" fill="'+o.c+'" stroke="#101010" stroke-width="1"/><title>'+o.label+'</title>';
    } else if(o.t==="cone"){
      s+='<circle cx="0" cy="0" r="'+o.r+'" fill="'+o.c+'" stroke="#101010" stroke-width="1"/><title>'+o.label+'</title>';
    } else if(o.t==="car"){
      s+='<rect x="'+(-o.w/2).toFixed(1)+'" y="'+(-o.h/2).toFixed(1)+'" width="'+o.w+'" height="'+o.h+'" rx="2.5" fill="'+o.c+'" stroke="#101010" stroke-width="1"/><title>'+o.label+' (hazard)</title>';
    }
    s+='</g></g></g>';
  }
  s+='</g>';

  // car marker on the racing line: pops in last, gentle halo pulse, click emits a radar ping (SMIL)
  s+='<g id="viz_roboCar_car" class="viz_roboCar_carm" transform="translate('+carX+','+carY+')">';
  s+='<g class="viz_roboCar_pop" style="animation-delay:1.15s">';
  s+='<circle class="viz_roboCar_pulse" cx="0" cy="0" r="9" fill="rgba(13,115,119,0.35)"/>';
  s+='<rect x="-6" y="-4" width="12" height="8" rx="2" fill="#F0F0F0" stroke="#0D7377" stroke-width="1.5"/>';
  s+='<title>Autonomous car (on avoidance line)</title>';
  s+='</g>';
  s+='<circle r="9" fill="none" stroke="#14A8AD" stroke-width="1.5" opacity="0">';
  s+='<animate attributeName="r" values="9;26" dur="0.7s" begin="viz_roboCar_car.click"/>';
  s+='<animate attributeName="opacity" values="0.85;0" dur="0.7s" begin="viz_roboCar_car.click"/>';
  s+='</circle>';
  s+='</g>';

  // legend (bottom)
  var ly=384;
  s+='<g class="viz_roboCar_fade" style="animation-delay:1s">';
  s+='<rect x="'+pad+'" y="'+(ly-9)+'" width="11" height="11" rx="2" fill="#14A8AD"/>';
  s+='<text x="'+(pad+18)+'" y="'+ly+'" font-family="Inter,sans-serif" font-size="10" fill="#909090">Barrel</text>';
  s+='<circle cx="'+(pad+82)+'" cy="'+(ly-3)+'" r="5.5" fill="#0D7377"/>';
  s+='<text x="'+(pad+92)+'" y="'+ly+'" font-family="Inter,sans-serif" font-size="10" fill="#909090">Cone</text>';
  s+='<rect x="'+(pad+140)+'" y="'+(ly-8)+'" width="14" height="9" rx="2" fill="#C75450"/>';
  s+='<text x="'+(pad+158)+'" y="'+ly+'" font-family="Inter,sans-serif" font-size="10" fill="#909090">Moving car</text>';
  s+='<line x1="'+(pad+232)+'" y1="'+(ly-3)+'" x2="'+(pad+258)+'" y2="'+(ly-3)+'" stroke="#14A8AD" stroke-width="2.4"/>';
  s+='<text x="'+(pad+264)+'" y="'+ly+'" font-family="Inter,sans-serif" font-size="10" fill="#909090">Avoidance line</text>';
  s+='</g>';

  // gauge (right), 90% grows in amber (single highlight) with a faint static glow ring
  s+='<g class="viz_roboCar_gw">';
  s+='<title>Obstacle avoidance rate: 90%</title>';
  s+='<g class="viz_roboCar_fade" style="animation-delay:.15s"><circle cx="'+gx+'" cy="'+gy+'" r="'+gr+'" fill="none" stroke="#262626" stroke-width="'+gsw+'"/></g>';
  s+='<g transform="rotate(-90 '+gx+' '+gy+')">';
  s+='<circle class="viz_roboCar_gauge viz_roboCar_glow" cx="'+gx+'" cy="'+gy+'" r="'+gr+'" fill="none" stroke="#E8A838" stroke-width="'+(gsw+6)+'" opacity="0.12" stroke-linecap="round" stroke-dasharray="'+dash.toFixed(1)+' '+gap.toFixed(1)+'" stroke-dashoffset="'+gap.toFixed(1)+'"/>';
  s+='<circle class="viz_roboCar_gauge" cx="'+gx+'" cy="'+gy+'" r="'+gr+'" fill="none" stroke="#E8A838" stroke-width="'+gsw+'" stroke-linecap="round" stroke-dasharray="'+dash.toFixed(1)+' '+gap.toFixed(1)+'" stroke-dashoffset="'+gap.toFixed(1)+'"/>';
  s+='</g>';
  s+='<g class="viz_roboCar_fade" style="animation-delay:.55s"><text x="'+gx+'" y="'+(gy+4)+'" text-anchor="middle" font-family="Inter,sans-serif" font-size="34" font-weight="700" fill="#E8A838">90%</text></g>';
  s+='<g class="viz_roboCar_fade" style="animation-delay:.65s"><text x="'+gx+'" y="'+(gy+24)+'" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" fill="#909090">obstacle avoidance</text></g>';
  s+='<g class="viz_roboCar_fade" style="animation-delay:.2s"><text x="'+gx+'" y="'+(gy-gr-14)+'" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="#F0F0F0">Avoidance rate</text></g>';
  s+='</g>';

  // stat note (right, below gauge), rows slide in, hover highlights one row
  var sx=552,syb=316;
  s+='<g class="viz_roboCar_stats">';
  s+='<g class="viz_roboCar_fade" style="animation-delay:.8s"><line x1="'+sx+'" y1="'+(syb-14)+'" x2="'+(sx+184)+'" y2="'+(syb-14)+'" stroke="#262626" stroke-width="1"/></g>';
  var stats=[["9","NASCAR / F1-style tracks"],["200+","obstacles encountered"],["7","unplanned stops"],["LIDAR+CNN","sensing + perception"]];
  for(var j=0;j<stats.length;j++){
    var yy=syb+j*16, sd=(0.9+j*0.08).toFixed(2);
    s+='<g class="viz_roboCar_srow"><g class="viz_roboCar_fade" style="animation-delay:'+sd+'s">';
    s+='<rect x="'+(sx-6)+'" y="'+(yy-11)+'" width="196" height="15" fill="transparent"/>';
    s+='<text x="'+sx+'" y="'+yy+'" font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="#14A8AD">'+stats[j][0]+'</text>';
    s+='<text x="'+(sx+74)+'" y="'+yy+'" font-family="Inter,sans-serif" font-size="10" fill="#909090">'+stats[j][1]+'</text>';
    s+='<title>'+stats[j][0]+', '+stats[j][1]+'</title>';
    s+='</g></g>';
  }
  s+='</g>';

  s+='</svg>';
  var svg=s;
  return svg;
}

/* ==== crypto ==== */
function viz_crypto(){
  var H=384;
  var leftBoxX=16, leftBoxY=46, leftBoxW=420, leftBoxH=296;
  var rightBoxX=472, rightBoxY=46, rightBoxW=272, rightBoxH=296;
  var plotX0=72, plotX1=412, plotY0=82, plotY1=276;
  var n=16;
  var sent=[0.30,0.40,0.55,0.70,0.80,0.74,0.58,0.42,0.34,0.44,0.62,0.78,0.86,0.80,0.66,0.52];
  var price=[0.26,0.30,0.34,0.45,0.60,0.72,0.79,0.72,0.56,0.42,0.36,0.46,0.62,0.76,0.83,0.77];
  function xAt(i){ return plotX0+(plotX1-plotX0)*(i/(n-1)); }
  function yAt(v){ return plotY1-(plotY1-plotY0)*v; }
  function smooth(arr){
    var pts=[],i;
    for(i=0;i<n;i++) pts.push([xAt(i),yAt(arr[i])]);
    var d="M"+pts[0][0].toFixed(1)+" "+pts[0][1].toFixed(1);
    for(i=0;i<pts.length-1;i++){
      var p0=pts[i>0?i-1:i], p1=pts[i], p2=pts[i+1], p3=pts[i+2<pts.length?i+2:i+1];
      var c1x=p1[0]+(p2[0]-p0[0])/6, c1y=p1[1]+(p2[1]-p0[1])/6;
      var c2x=p2[0]-(p3[0]-p1[0])/6, c2y=p2[1]-(p3[1]-p1[1])/6;
      d+=" C"+c1x.toFixed(1)+" "+c1y.toFixed(1)+" "+c2x.toFixed(1)+" "+c2y.toFixed(1)+" "+p2[0].toFixed(1)+" "+p2[1].toFixed(1);
    }
    return d;
  }
  var sentPath=smooth(sent), pricePath=smooth(price);
  var dayTicks=[0,3,6,9,12,15], dayLabels=["D1","D4","D7","D10","D13","D16"];
  var lags=[-3,-2,-1,0,1,2,3], corr=[0.10,0.22,0.40,0.58,0.86,0.62,0.30], peakIdx=4;
  var rPlotX0=rightBoxX+34, rPlotX1=rightBoxX+rightBoxW-18, rPlotY0=96, rPlotY1=250;
  var bw=(rPlotX1-rPlotX0)/lags.length, barW=bw*0.62;
  var i,j;
  var s='';
  s+='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 '+H+'" style="width:100%;max-width:760px;height:auto;display:block" role="img" aria-label="Twitter sentiment leads Bitcoin price; cross-correlation peaks at a positive lag of about two days.">';
  s+='<defs><filter id="viz_crypto_glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="3.5"/></filter></defs>';
  var css='';
  css+='.viz_crypto_series{transition:opacity .25s ease}';
  css+='.viz_crypto_lines:hover .viz_crypto_series{opacity:.35}';
  css+='.viz_crypto_lines .viz_crypto_series:hover{opacity:1}';
  css+='.viz_crypto_line{transition:stroke-width .2s ease}';
  css+='.viz_crypto_series:hover .viz_crypto_line{stroke-width:3}';
  css+='.viz_crypto_hit{fill:none;stroke:rgba(0,0,0,0);stroke-width:14;cursor:default;pointer-events:stroke}';
  css+='.viz_crypto_pt{fill:rgba(0,0,0,0);stroke:rgba(0,0,0,0);stroke-width:9;cursor:default;transition:fill .15s ease;pointer-events:all}';
  css+='.viz_crypto_ptT:hover{fill:#14A8AD}';
  css+='.viz_crypto_ptA:hover{fill:#E8A838}';
  css+='.viz_crypto_barg{transition:opacity .25s ease}';
  css+='.viz_crypto_bars:hover .viz_crypto_barg{opacity:.45}';
  css+='.viz_crypto_bars .viz_crypto_barg:hover{opacity:1}';
  css+='.viz_crypto_bar{transform-box:fill-box;transform-origin:50% 100%;transition:transform .2s ease,fill .2s ease;cursor:default}';
  css+='.viz_crypto_bar:hover{transform:scaleY(1.03)}';
  css+='.viz_crypto_barT:hover{fill:rgba(13,115,119,0.55)}';
  css+='.viz_crypto_barA:hover{fill:rgba(232,168,56,0.55)}';
  css+='@media (prefers-reduced-motion:no-preference){';
  css+='.viz_crypto_fade{opacity:0;animation:viz_crypto_in .5s ease-out both}';
  css+='.viz_crypto_rise{opacity:0;animation:viz_crypto_up .5s cubic-bezier(.2,.8,.3,1) both}';
  css+='.viz_crypto_line{stroke-dasharray:1.02 2;stroke-dashoffset:1.02;animation:viz_crypto_draw .85s cubic-bezier(.35,.1,.25,1) both}';
  css+='.viz_crypto_barg{transform-box:fill-box;transform-origin:50% 100%;animation:viz_crypto_grow .55s cubic-bezier(.2,.8,.3,1) both}';
  css+='.viz_crypto_pop{transform-box:fill-box;transform-origin:50% 50%;animation:viz_crypto_pin .45s cubic-bezier(.2,.9,.4,1.3) both}';
  css+='.viz_crypto_halo{animation:viz_crypto_pulse 3.6s ease-in-out 1.8s infinite}';
  css+='.viz_crypto_drift{opacity:.55}';
  css+='@keyframes viz_crypto_in{from{opacity:0}to{opacity:1}}';
  css+='@keyframes viz_crypto_up{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}';
  css+='@keyframes viz_crypto_draw{from{stroke-dashoffset:1.02}to{stroke-dashoffset:0}}';
  css+='@keyframes viz_crypto_grow{from{transform:scaleY(0)}to{transform:scaleY(1)}}';
  css+='@keyframes viz_crypto_pin{0%{opacity:0;transform:scale(0)}70%{opacity:1;transform:scale(1.3)}100%{opacity:1;transform:scale(1)}}';
  css+='@keyframes viz_crypto_pulse{0%,100%{opacity:.3}50%{opacity:.65}}';
  css+='}';
  s+='<style>'+css+'</style>';
  s+='<rect x="0" y="0" width="760" height="'+H+'" fill="#101010"/>';
  s+='<g class="viz_crypto_fade">';
  s+='<rect x="'+leftBoxX+'" y="'+leftBoxY+'" width="'+leftBoxW+'" height="'+leftBoxH+'" rx="6" fill="#1A1A1A" stroke="#262626"/>';
  s+='<line x1="'+(leftBoxX+8)+'" y1="'+(leftBoxY+1)+'" x2="'+(leftBoxX+leftBoxW-8)+'" y2="'+(leftBoxY+1)+'" stroke="rgba(20,168,173,0.22)" stroke-width="1"/>';
  s+='</g>';
  s+='<g class="viz_crypto_fade" style="animation-delay:.06s">';
  s+='<rect x="'+rightBoxX+'" y="'+rightBoxY+'" width="'+rightBoxW+'" height="'+rightBoxH+'" rx="6" fill="#141414" stroke="#262626"/>';
  s+='<line x1="'+(rightBoxX+8)+'" y1="'+(rightBoxY+1)+'" x2="'+(rightBoxX+rightBoxW-8)+'" y2="'+(rightBoxY+1)+'" stroke="rgba(20,168,173,0.22)" stroke-width="1"/>';
  s+='</g>';
  s+='<g class="viz_crypto_fade">';
  s+='<text x="16" y="24" font-family="Inter,sans-serif" font-size="13.5" font-weight="600" fill="#F0F0F0">Does sentiment lead Bitcoin price?</text>';
  s+='<text x="16" y="40" font-family="Inter,sans-serif" font-size="11" fill="#909090">Cross-correlation confirms a short lead</text>';
  s+='</g>';
  var lgX=268, lgY=leftBoxY+16;
  s+='<g class="viz_crypto_fade" style="animation-delay:.15s">';
  s+='<text x="'+(leftBoxX+16)+'" y="'+(leftBoxY+20)+'" font-family="Inter,sans-serif" font-size="11" fill="#909090">Normalized series over 16 days</text>';
  s+='<line x1="'+lgX+'" y1="'+lgY+'" x2="'+(lgX+16)+'" y2="'+lgY+'" stroke="#14A8AD" stroke-width="2.5"/>';
  s+='<text x="'+(lgX+22)+'" y="'+(lgY+3.5)+'" font-family="Inter,sans-serif" font-size="10" fill="#F0F0F0">BTC price</text>';
  s+='<line x1="'+(lgX+84)+'" y1="'+lgY+'" x2="'+(lgX+100)+'" y2="'+lgY+'" stroke="#E8A838" stroke-width="2.5"/>';
  s+='<text x="'+(lgX+106)+'" y="'+(lgY+3.5)+'" font-family="Inter,sans-serif" font-size="10" fill="#F0F0F0">Sentiment</text>';
  s+='</g>';
  s+='<g class="viz_crypto_fade" style="animation-delay:.22s">';
  s+='<line x1="'+plotX0+'" y1="'+plotY1+'" x2="'+plotX1+'" y2="'+plotY1+'" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>';
  for(i=0;i<dayTicks.length;i++){
    var tx=xAt(dayTicks[i]);
    s+='<line x1="'+tx.toFixed(1)+'" y1="'+plotY1+'" x2="'+tx.toFixed(1)+'" y2="'+(plotY1+4)+'" stroke="#262626" stroke-width="1"/>';
    s+='<text x="'+tx.toFixed(1)+'" y="'+(plotY1+16)+'" font-family="Inter,sans-serif" font-size="10" fill="#707070" text-anchor="middle">'+dayLabels[i]+'</text>';
  }
  s+='</g>';
  s+='<g class="viz_crypto_lines">';
  s+='<g class="viz_crypto_series"><title>Sentiment &#183; normalized, 16 days</title>';
  s+='<path class="viz_crypto_line" style="animation-delay:.3s" pathLength="1" d="'+sentPath+'" fill="none" stroke="#E8A838" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.92"/>';
  s+='<path class="viz_crypto_hit" d="'+sentPath+'"/>';
  for(i=0;i<n;i++){
    s+='<circle class="viz_crypto_pt viz_crypto_ptA" cx="'+xAt(i).toFixed(1)+'" cy="'+yAt(sent[i]).toFixed(1)+'" r="3"><title>D'+(i+1)+' &#183; Sentiment '+sent[i].toFixed(2)+'</title></circle>';
  }
  s+='<circle class="viz_crypto_pop" style="animation-delay:1.1s" cx="'+xAt(n-1).toFixed(1)+'" cy="'+yAt(sent[n-1]).toFixed(1)+'" r="2.8" fill="#E8A838"><title>D16 &#183; Sentiment '+sent[n-1].toFixed(2)+'</title></circle>';
  s+='</g>';
  s+='<g class="viz_crypto_series"><title>BTC price &#183; normalized, 16 days</title>';
  s+='<path class="viz_crypto_line" style="animation-delay:.15s" pathLength="1" d="'+pricePath+'" fill="none" stroke="#14A8AD" stroke-width="2.25" stroke-linejoin="round" stroke-linecap="round"/>';
  s+='<path class="viz_crypto_hit" d="'+pricePath+'"/>';
  for(i=0;i<n;i++){
    s+='<circle class="viz_crypto_pt viz_crypto_ptT" cx="'+xAt(i).toFixed(1)+'" cy="'+yAt(price[i]).toFixed(1)+'" r="3"><title>D'+(i+1)+' &#183; BTC price '+price[i].toFixed(2)+'</title></circle>';
  }
  s+='<circle class="viz_crypto_pop" style="animation-delay:1s" cx="'+xAt(n-1).toFixed(1)+'" cy="'+yAt(price[n-1]).toFixed(1)+'" r="2.8" fill="#14A8AD"><title>D16 &#183; BTC price '+price[n-1].toFixed(2)+'</title></circle>';
  s+='</g>';
  s+='</g>';
  s+='<g class="viz_crypto_drift" opacity="0"><circle r="2.4" fill="#E8A838" opacity="0">';
  s+='<animateMotion dur="12s" begin="1.8s" repeatCount="indefinite" path="'+sentPath+'"/>';
  s+='<animate attributeName="opacity" values="0;0.9;0.9;0" keyTimes="0;0.08;0.9;1" dur="12s" begin="1.8s" repeatCount="indefinite"/>';
  s+='</circle></g>';
  var sPeakX=xAt(4), pPeakX=xAt(6), brkY=plotY0+2;
  s+='<g class="viz_crypto_rise" style="animation-delay:.95s"><title>Sentiment peaks near D5 &#183; price peaks near D7 &#183; lead of about 2 days</title>';
  s+='<line x1="'+sPeakX.toFixed(1)+'" y1="'+brkY+'" x2="'+pPeakX.toFixed(1)+'" y2="'+brkY+'" stroke="#909090" stroke-width="1"/>';
  s+='<line x1="'+sPeakX.toFixed(1)+'" y1="'+brkY+'" x2="'+sPeakX.toFixed(1)+'" y2="'+(brkY+5)+'" stroke="#909090" stroke-width="1"/>';
  s+='<line x1="'+pPeakX.toFixed(1)+'" y1="'+brkY+'" x2="'+pPeakX.toFixed(1)+'" y2="'+(brkY+5)+'" stroke="#909090" stroke-width="1"/>';
  s+='<text x="'+((sPeakX+pPeakX)/2).toFixed(1)+'" y="'+(brkY-5)+'" font-family="Inter,sans-serif" font-size="10" fill="#E8A838" text-anchor="middle">sentiment leads ~2 days</text>';
  s+='</g>';
  s+='<g class="viz_crypto_fade" style="animation-delay:.1s">';
  s+='<text x="'+(rightBoxX+16)+'" y="'+(rightBoxY+20)+'" font-family="Inter,sans-serif" font-size="11.5" font-weight="600" fill="#F0F0F0">Cross-correlation by lag</text>';
  s+='</g>';
  var labS='';
  s+='<g class="viz_crypto_bars">';
  for(j=0;j<lags.length;j++){
    var cx=rPlotX0+bw*j+bw/2, bh=(rPlotY1-rPlotY0)*corr[j], by=rPlotY1-bh;
    var isPk=(j===peakIdx);
    var fillc=isPk?'rgba(232,168,56,0.35)':'rgba(13,115,119,0.35)';
    var stroke=isPk?'#E8A838':'#14A8AD';
    var lab=(lags[j]>0?'+':'')+lags[j];
    s+='<g class="viz_crypto_barg" style="animation-delay:'+(0.35+j*0.07).toFixed(2)+'s">';
    s+='<title>Lag '+lab+' &#183; r = '+corr[j].toFixed(2)+(isPk?' &#183; peak':'')+'</title>';
    if(isPk){
      s+='<rect class="viz_crypto_halo" x="'+(cx-barW/2).toFixed(1)+'" y="'+by.toFixed(1)+'" width="'+barW.toFixed(1)+'" height="'+bh.toFixed(1)+'" rx="2" fill="none" stroke="#E8A838" stroke-width="2.5" opacity="0.35" filter="url(#viz_crypto_glow)"/>';
    }
    s+='<rect class="viz_crypto_bar '+(isPk?'viz_crypto_barA':'viz_crypto_barT')+'" x="'+(cx-barW/2).toFixed(1)+'" y="'+by.toFixed(1)+'" width="'+barW.toFixed(1)+'" height="'+bh.toFixed(1)+'" rx="2" fill="'+fillc+'" stroke="'+stroke+'" stroke-width="1.2">';
    if(isPk){
      s+='<animate attributeName="stroke-width" values="1.2;3.2;1.2" keyTimes="0;0.3;1" dur="0.5s" begin="click"/>';
    }
    s+='</rect>';
    s+='</g>';
    labS+='<text x="'+cx.toFixed(1)+'" y="'+(rPlotY1+15)+'" font-family="Inter,sans-serif" font-size="10" fill="#707070" text-anchor="middle">'+lab+'</text>';
  }
  s+='</g>';
  s+='<g class="viz_crypto_fade" style="animation-delay:.3s">';
  s+='<line x1="'+rPlotX0+'" y1="'+rPlotY1+'" x2="'+rPlotX1+'" y2="'+rPlotY1+'" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>';
  s+=labS;
  s+='<text x="'+(rightBoxX+rightBoxW/2)+'" y="'+(rPlotY1+34)+'" font-family="Inter,sans-serif" font-size="10" fill="#909090" text-anchor="middle">+lag = sentiment leads price</text>';
  s+='</g>';
  var pkCx=rPlotX0+bw*peakIdx+bw/2, pkBy=rPlotY1-(rPlotY1-rPlotY0)*corr[peakIdx];
  s+='<g class="viz_crypto_rise" style="animation-delay:1.1s"><title>Peak cross-correlation &#183; r = 0.86</title>';
  s+='<text x="'+pkCx.toFixed(1)+'" y="'+(pkBy-6).toFixed(1)+'" font-family="Inter,sans-serif" font-size="10" font-weight="600" fill="#E8A838" text-anchor="middle">peak</text>';
  s+='</g>';
  s+='<g class="viz_crypto_fade" style="animation-delay:.3s">';
  s+='<text x="16" y="'+(H-12)+'" font-family="Inter,sans-serif" font-size="10" fill="#707070">VADER / TextBlob &#183; LSTM &#183; Elephas on Spark</text>';
  s+='</g>';
  s+='</svg>';
  return s;
}

/* ==== nlToPython ==== */
function viz_nlToPython(){
  const W = 760, pad = 16;
  const cardX = pad, cardW = W - pad*2;
  const enY = 96, enH = 78;
  const pyY = enY + enH + 36;

  const colors = { k:"#14A8AD", s:"#E8A838", c:"#707070", i:"#F0F0F0" };

  const codeLines = [
    [["import","k"],[" pandas ","i"],["as","k"],[" pd","i"]],
    [["import","k"],[" matplotlib.pyplot ","i"],["as","k"],[" plt","i"]],
    [["# load data and aggregate revenue by region","c"]],
    [["df ","i"],["= pd.read_csv(","i"],["\"sales.csv\"","s"],[")","i"]],
    [["by_region ","i"],["= df.groupby(","i"],["\"region\"","s"],[")","i"]],
    [["by_region[","i"],["\"revenue\"","s"],["].resample(","i"],["\"M\"","s"],[").sum().plot()","i"]]
  ];

  const lineH = 22;
  const codeTop = pyY + 44;
  const gutterW = 30;
  const codeX = cardX + 18 + gutterW;
  const pyH = 44 + codeLines.length*lineH + 18;
  const tagY = pyY + pyH + 30;
  const H = tagY + 24;

  const esc = (str) => str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");

  const p = [];
  p.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 '+H+'" style="width:100%;max-width:760px;height:auto;display:block" role="img" aria-label="A two-pane code card showing a plain English instruction transformed into working pandas and matplotlib Python code, with a note that this Seq2Seq with Attention model predates GitHub Copilot by over three years.">');

  p.push('<style>'
    + '.viz_nlToPython_line{cursor:default}'
    + '.viz_nlToPython_lbg{opacity:0}'
    + '.viz_nlToPython_line:hover .viz_nlToPython_lbg{opacity:1}'
    + '.viz_nlToPython_line:hover .viz_nlToPython_ln{fill:#14A8AD}'
    + '.viz_nlToPython_code:hover .viz_nlToPython_line{opacity:.45}'
    + '.viz_nlToPython_code .viz_nlToPython_line:hover{opacity:1}'
    + '.viz_nlToPython_en:hover .viz_nlToPython_enbox{stroke:#0D7377}'
    + '.viz_nlToPython_arrowg:hover .viz_nlToPython_flow{stroke:#14A8AD}'
    + '#viz_nlToPython_tag{cursor:pointer}'
    + '#viz_nlToPython_tag:hover .viz_nlToPython_halo{opacity:.5}'
    + '@media (prefers-reduced-motion:no-preference){'
    +   '.viz_nlToPython_line{transition:opacity .18s ease,transform .18s ease}'
    +   '.viz_nlToPython_line:hover{transform:translate(3px,0)}'
    +   '.viz_nlToPython_lbg{transition:opacity .18s ease}'
    +   '.viz_nlToPython_halo{transition:opacity .25s ease}'
    +   '.viz_nlToPython_enbox{transition:stroke .2s ease}'
    +   '@keyframes viz_nlToPython_fade{from{opacity:0}}'
    +   '@keyframes viz_nlToPython_fadeup{from{opacity:0;transform:translate(0,8px)}}'
    +   '@keyframes viz_nlToPython_slide{from{opacity:0;transform:translate(-10px,0)}}'
    +   '@keyframes viz_nlToPython_grow{from{transform:scaleY(0)}}'
    +   '@keyframes viz_nlToPython_pop{from{opacity:0;transform:scale(.6)}}'
    +   '@keyframes viz_nlToPython_caretin{from{opacity:0}to{opacity:.9}}'
    +   '@keyframes viz_nlToPython_blink{0%,45%{opacity:.9}55%,100%{opacity:0}}'
    +   '@keyframes viz_nlToPython_dash{to{stroke-dashoffset:-14}}'
    +   '.viz_nlToPython_frame{animation:viz_nlToPython_fade .35s ease-out both}'
    +   '.viz_nlToPython_hdr{animation:viz_nlToPython_fadeup .4s ease-out .05s both}'
    +   '.viz_nlToPython_en{animation:viz_nlToPython_fadeup .4s ease-out .15s both}'
    +   '.viz_nlToPython_arrowg{transform-box:fill-box;transform-origin:50% 0;animation:viz_nlToPython_grow .3s ease-out .35s both}'
    +   '.viz_nlToPython_py{animation:viz_nlToPython_fadeup .4s ease-out .28s both}'
    +   '.viz_nlToPython_lin{animation:viz_nlToPython_slide .4s ease-out both}'
    +   '.viz_nlToPython_flow{animation:viz_nlToPython_dash 1.5s linear infinite;transition:stroke .2s ease}'
    +   '.viz_nlToPython_caret{animation:viz_nlToPython_caretin .25s ease-out 1.3s both,viz_nlToPython_blink 1.1s steps(1) 1.6s infinite}'
    +   '.viz_nlToPython_tagg{transform-box:fill-box;transform-origin:0 50%;animation:viz_nlToPython_pop .35s cubic-bezier(.34,1.56,.64,1) 1.2s both}'
    + '}'
    + '</style>');

  p.push('<rect class="viz_nlToPython_frame" x="'+(cardX-4)+'" y="'+(pad-4)+'" width="'+(cardW+8)+'" height="'+(H-pad)+'" rx="10" fill="#141414" stroke="#262626"/>');

  p.push('<g class="viz_nlToPython_hdr">'
    + '<title>Neural machine translation: plain English in, runnable Python out</title>'
    + '<text x="'+(cardX+4)+'" y="'+(pad+22)+'" font-family="Inter,sans-serif" font-size="13.5" font-weight="600" fill="#F0F0F0">Plain English in, working Python out</text>'
    + '<text x="'+(cardX+4)+'" y="'+(pad+42)+'" font-family="Inter,sans-serif" font-size="11" fill="#909090">Natural-language instruction translated into runnable pandas + matplotlib</text>'
    + '</g>');

  p.push('<g class="viz_nlToPython_en">'
    + '<title>Input, plain English: "Read sales.csv, group by region, and plot monthly revenue."</title>'
    + '<rect class="viz_nlToPython_enbox" x="'+cardX+'" y="'+enY+'" width="'+cardW+'" height="'+enH+'" rx="8" fill="#1A1A1A" stroke="#262626"/>'
    + '<rect x="'+(cardX+1.5)+'" y="'+(enY+12)+'" width="2.5" height="'+(enH-24)+'" rx="1.25" fill="rgba(20,168,173,0.35)"/>'
    + '<text x="'+(cardX+16)+'" y="'+(enY+22)+'" font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="#909090" letter-spacing="0.5">ENGLISH</text>'
    + '<text x="'+(cardX+16)+'" y="'+(enY+50)+'" font-family="Inter,sans-serif" font-size="14.5" fill="#F0F0F0">Read sales.csv, group by region, and plot monthly revenue.</text>'
    + '</g>');

  const arrCx = cardX + Math.floor(cardW/2);
  const arrTop = enY + enH + 5;
  p.push('<g class="viz_nlToPython_arrowg">'
    + '<title>Seq2Seq + Attention model, encodes the English sentence, decodes Python tokens</title>'
    + '<rect x="'+(arrCx-14)+'" y="'+(enY+enH)+'" width="28" height="'+(pyY-4-(enY+enH))+'" fill="none" pointer-events="all"/>'
    + '<line class="viz_nlToPython_flow" x1="'+arrCx+'" y1="'+arrTop+'" x2="'+arrCx+'" y2="'+(pyY-11)+'" stroke="#0D7377" stroke-width="2" stroke-dasharray="4 3"/>'
    + '<path d="M '+(arrCx-5)+' '+(pyY-12)+' L '+arrCx+' '+(pyY-6)+' L '+(arrCx+5)+' '+(pyY-12)+'" fill="none" stroke="#14A8AD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
    + '</g>');

  p.push('<g class="viz_nlToPython_py">'
    + '<rect x="'+cardX+'" y="'+pyY+'" width="'+cardW+'" height="'+pyH+'" rx="8" fill="#101010" stroke="#262626"/>'
    + '<line x1="'+cardX+'" y1="'+(pyY+32)+'" x2="'+(cardX+cardW)+'" y2="'+(pyY+32)+'" stroke="#262626"/>'
    + '<circle cx="'+(cardX+18)+'" cy="'+(pyY+16)+'" r="3.5" fill="#262626"/><circle cx="'+(cardX+32)+'" cy="'+(pyY+16)+'" r="3.5" fill="#262626"/><circle cx="'+(cardX+46)+'" cy="'+(pyY+16)+'" r="3.5" fill="#262626"/>'
    + '<text x="'+(cardX+cardW-16)+'" y="'+(pyY+20)+'" text-anchor="end" font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="#909090" letter-spacing="0.5">PYTHON</text>'
    + '<text x="'+(cardX+62)+'" y="'+(pyY+20)+'" font-family="Inter,sans-serif" font-size="10.5" fill="#707070"><title>Generated file: revenue_report.py</title>revenue_report.py</text>'
    + '<line x1="'+(cardX+18+gutterW-8)+'" y1="'+(pyY+40)+'" x2="'+(cardX+18+gutterW-8)+'" y2="'+(pyY+pyH-8)+'" stroke="#262626"/>'
    + '</g>');

  p.push('<g class="viz_nlToPython_code">');
  let lastRight = codeX;
  for (let li=0; li<codeLines.length; li++){
    const line = codeLines[li];
    const ly = codeTop + li*lineH + 12;
    const rowY = codeTop + li*lineH - 3;
    const delay = (0.5 + li*0.13).toFixed(2);
    let tspans = '', plain = '';
    let approx = codeX;
    for (let si=0; si<line.length; si++){
      const txt = line[si][0], c = line[si][1];
      tspans += '<tspan fill="'+colors[c]+'">'+esc(txt)+'</tspan>';
      plain += txt;
      approx += txt.length * 8.05;
    }
    p.push('<g class="viz_nlToPython_line">'
      + '<title>Line '+(li+1)+': '+esc(plain)+'</title>'
      + '<rect class="viz_nlToPython_lbg" x="'+(cardX+8)+'" y="'+rowY+'" width="'+(cardW-16)+'" height="'+lineH+'" rx="4" fill="rgba(13,115,119,0.14)" opacity="0"/>'
      + '<g class="viz_nlToPython_lin" style="animation-delay:'+delay+'s">'
      + '<text class="viz_nlToPython_ln" x="'+(cardX+18+gutterW-16)+'" y="'+ly+'" text-anchor="end" font-family="ui-monospace,Menlo,monospace" font-size="10" fill="#707070">'+(li+1)+'</text>'
      + '<text x="'+codeX+'" y="'+ly+'" font-family="ui-monospace,Menlo,monospace" font-size="13" font-weight="500" xml:space="preserve">'+tspans+'</text>'
      + '</g></g>');
    if (li === codeLines.length-1) lastRight = approx;
  }
  p.push('</g>');

  const caretX = Math.min(lastRight + 5, cardX + cardW - 20);
  const caretY = codeTop + (codeLines.length-1)*lineH + 2;
  p.push('<rect class="viz_nlToPython_caret" x="'+caretX.toFixed(1)+'" y="'+caretY+'" width="7" height="15" fill="#14A8AD" opacity="0.9"/>');

  const sqX = cardX + 4, sqY = tagY - 13;
  p.push('<g id="viz_nlToPython_tag" class="viz_nlToPython_tagg">'
    + '<title>Seq2Seq + Attention, neural code generation shipped 3+ years before GitHub Copilot</title>'
    + '<rect class="viz_nlToPython_halo" x="'+(sqX-3.5)+'" y="'+(sqY-3.5)+'" width="16" height="16" rx="4.5" fill="#E8A838" opacity="0.2"/>'
    + '<rect x="'+sqX+'" y="'+sqY+'" width="9" height="9" rx="4" fill="#E8A838" opacity="0" pointer-events="none">'
    +   '<animate attributeName="opacity" values="0.75;0" begin="viz_nlToPython_tag.click" dur="0.7s"/>'
    +   '<animate attributeName="x" values="'+sqX+';'+(sqX-8)+'" begin="viz_nlToPython_tag.click" dur="0.7s"/>'
    +   '<animate attributeName="y" values="'+sqY+';'+(sqY-8)+'" begin="viz_nlToPython_tag.click" dur="0.7s"/>'
    +   '<animate attributeName="width" values="9;25" begin="viz_nlToPython_tag.click" dur="0.7s"/>'
    +   '<animate attributeName="height" values="9;25" begin="viz_nlToPython_tag.click" dur="0.7s"/>'
    + '</rect>'
    + '<rect x="'+sqX+'" y="'+sqY+'" width="9" height="9" rx="2" fill="#E8A838"/>'
    + '<text x="'+(cardX+20)+'" y="'+(tagY-4)+'" font-family="Inter,sans-serif" font-size="11.5" font-weight="600" fill="#E8A838">Seq2Seq + Attention, predates GitHub Copilot by 3+ years</text>'
    + '</g>');

  p.push('</svg>');
  const svg = p.join('');
  return svg;
}

/* ==== transliteration ==== */
function viz_transliteration(){
  const src = ["maru","dil","ek","dariyo","chhe"];
  const tgt = ["my","heart","is","an","ocean"];
  // rows = English output tokens (tgt), cols = source tokens (src)
  // weights[row][col] in 0..1 ; idiomatic remap, not a clean diagonal
  const W = [
    [0.82, 0.10, 0.04, 0.06, 0.05], // my    <- maru
    [0.14, 0.88, 0.05, 0.10, 0.06], // heart <- dil
    [0.05, 0.07, 0.30, 0.12, 0.62], // is    <- chhe (off-diagonal, far right)
    [0.06, 0.05, 0.20, 0.55, 0.10], // an    <- dariyo (slight remap)
    [0.05, 0.08, 0.06, 0.95, 0.08]  // ocean <- dariyo (BRIGHTEST -> amber)
  ];

  const W_px = 760;
  const padL = 92, padR = 26, padT = 86, padB = 66;
  const nCols = src.length, nRows = tgt.length;
  const gridW = W_px - padL - padR;
  const cell = Math.floor(gridW / nCols); // square-ish cells
  const gridPxW = cell * nCols;
  const gridPxH = cell * nRows;
  const H = padT + gridPxH + padB;

  // find brightest cell for amber highlight
  let bestR = 0, bestC = 0, bestV = -1;
  for (let r = 0; r < nRows; r++)
    for (let c = 0; c < nCols; c++)
      if (W[r][c] > bestV) { bestV = W[r][c]; bestR = r; bestC = c; }

  // per-row / per-column peak alignments (for axis-label tooltips)
  const rowPeak = [], colPeak = [];
  for (let r = 0; r < nRows; r++) {
    let m = -1, mi = 0;
    for (let c = 0; c < nCols; c++) if (W[r][c] > m) { m = W[r][c]; mi = c; }
    rowPeak[r] = [mi, m];
  }
  for (let c = 0; c < nCols; c++) {
    let m = -1, mi = 0;
    for (let r = 0; r < nRows; r++) if (W[r][c] > m) { m = W[r][c]; mi = r; }
    colPeak[c] = [mi, m];
  }

  const teal = "#0D7377";
  const muted = "#909090";
  const txt = "#F0F0F0";
  const amber = "#E8A838";

  let s = '';
  s += '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ' + H + '" style="width:100%;max-width:760px;height:auto;display:block" role="img" aria-label="Attention alignment heatmap mapping romanized Gujarati source tokens to English output tokens, showing idiomatic remapping where dariyo maps to ocean and dil maps to heart rather than a literal word-for-word diagonal">';

  // styles: hover states always on; entrance + ambient motion gated by reduced-motion
  s += '<style>'
    + '.viz_transliteration_cellgrp{cursor:crosshair;}'
    + '.viz_transliteration_dim{transition:opacity .25s ease;}'
    + '.viz_transliteration_cell{transform-box:fill-box;transform-origin:center;transition:transform .18s ease,stroke .2s ease;}'
    + '.viz_transliteration_cellgrp:hover .viz_transliteration_cell{stroke:#14A8AD;stroke-width:1.5;transform:scale(1.05);}'
    + '.viz_transliteration_cellgrp:hover .viz_transliteration_amber{stroke:#E8A838;}'
    + '.viz_transliteration_grid:hover .viz_transliteration_dim{opacity:.45;}'
    + '.viz_transliteration_grid .viz_transliteration_cellgrp:hover .viz_transliteration_dim{opacity:1;}'
    + '.viz_transliteration_val,.viz_transliteration_scan{pointer-events:none;}'
    + '@media (prefers-reduced-motion: no-preference){'
    + '@keyframes viz_transliteration_in{from{opacity:0;transform:translateY(8px);}to{opacity:1;transform:translateY(0);}}'
    + '@keyframes viz_transliteration_fadein{from{opacity:0;}to{opacity:1;}}'
    + '@keyframes viz_transliteration_glow{0%,100%{opacity:.92;}50%{opacity:1;}}'
    + '@keyframes viz_transliteration_halopulse{0%,100%{fill-opacity:.05;}50%{fill-opacity:.16;}}'
    + '@keyframes viz_transliteration_scanmove{0%{transform:translateX(0);opacity:0;}7%{opacity:.07;}93%{opacity:.07;}100%{transform:translateX(' + (gridPxW - 3) + 'px);opacity:0;}}'
    + '.viz_transliteration_hd{animation:viz_transliteration_fadein .5s ease-out backwards;}'
    + '.viz_transliteration_fade{animation:viz_transliteration_fadein .5s ease-out backwards;}'
    + '.viz_transliteration_cellgrp{animation:viz_transliteration_in .45s cubic-bezier(.22,.7,.35,1) backwards;}'
    + '.viz_transliteration_ax{animation:viz_transliteration_in .4s ease-out backwards;}'
    + '.viz_transliteration_val{animation:viz_transliteration_fadein .35s ease-out backwards;}'
    + '.viz_transliteration_amber{animation:viz_transliteration_glow 3.6s ease-in-out 1.8s infinite;}'
    + '.viz_transliteration_halo{animation:viz_transliteration_halopulse 3.6s ease-in-out 1.8s infinite;}'
    + '.viz_transliteration_scan{animation:viz_transliteration_scanmove 9s linear 2.2s infinite;}'
    + '}'
    + '</style>';

  // background panel
  s += '<rect x="0" y="0" width="760" height="' + H + '" fill="#141414"/>';
  s += '<rect x="' + (padL-1) + '" y="' + (padT-1) + '" width="' + (gridPxW+2) + '" height="' + (gridPxH+2) + '" fill="#101010"/>';

  // Title + subtitle (spec title is the bold title)
  s += '<text class="viz_transliteration_hd" style="animation-delay:0s" x="16" y="26" font-family="Inter,sans-serif" font-size="13.5" font-weight="600" fill="' + txt + '">Where the model looks: meaning over literal order</text>';
  s += '<text class="viz_transliteration_hd" style="animation-delay:.06s" x="16" y="44" font-family="Inter,sans-serif" font-size="11" fill="' + muted + '">Attention alignment heatmap &#183; source tokens (cols) &#8594; English output (rows)</text>';
  s += '<text class="viz_transliteration_hd" style="animation-delay:.12s" x="16" y="60" font-family="Inter,sans-serif" font-size="11" fill="' + muted + '">Bahdanau attention, LSTM</text>';

  // legend: opacity scale (right-aligned, within bounds)
  s += '<defs><linearGradient id="viz_transliteration_grad" x1="0" y1="0" x2="1" y2="0">'
    + '<stop offset="0" stop-color="' + teal + '" stop-opacity="0.08"/>'
    + '<stop offset="1" stop-color="' + teal + '" stop-opacity="0.92"/>'
    + '</linearGradient></defs>';
  const lgRight = padL + gridPxW;       // 732
  const lgStripW = 84;
  const lgStripX = lgRight - lgStripW;  // 648
  s += '<text class="viz_transliteration_hd" style="animation-delay:.15s" x="' + (lgStripX - 6) + '" y="22" text-anchor="end" font-family="Inter,sans-serif" font-size="10" fill="#707070">low</text>';
  s += '<rect class="viz_transliteration_hd" style="animation-delay:.15s" x="' + lgStripX + '" y="14" width="' + lgStripW + '" height="8" rx="2" fill="url(#viz_transliteration_grad)"/>';
  s += '<text class="viz_transliteration_hd" style="animation-delay:.18s" x="' + lgRight + '" y="36" text-anchor="end" font-family="Inter,sans-serif" font-size="10" fill="#707070">high attention</text>';

  // axis group labels
  s += '<text class="viz_transliteration_fade" style="animation-delay:.5s" x="' + (padL + gridPxW/2) + '" y="' + (padT - 12) + '" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" fill="' + muted + '">source: romanized Gujarati</text>';
  s += '<text class="viz_transliteration_fade" style="animation-delay:.5s" x="' + (padL - 74) + '" y="' + (padT + gridPxH/2) + '" transform="rotate(-90 ' + (padL - 74) + ' ' + (padT + gridPxH/2) + ')" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" fill="' + muted + '">English output</text>';

  // cells: staggered diagonal build-in; hover raises a cell and dims siblings
  let valIdx = 0;
  s += '<g class="viz_transliteration_grid">';
  for (let r = 0; r < nRows; r++) {
    for (let c = 0; c < nCols; c++) {
      const x = padL + c * cell;
      const y = padT + r * cell;
      const w = W[r][c];
      const isBest = (r === bestR && c === bestC);
      // teal opacity scaled by attention weight (min floor so weak cells faintly visible)
      const op = (0.06 + w * 0.86).toFixed(3);
      const fill = isBest ? amber : teal;
      const cellFillOp = isBest ? Math.max(0.62, w).toFixed(3) : op;
      const delay = (0.12 + (r + c) * 0.07).toFixed(2);

      s += '<g class="viz_transliteration_cellgrp" style="animation-delay:' + delay + 's">';
      s += '<title>' + tgt[r] + ' &#8592; ' + src[c] + '  (attention ' + w.toFixed(2) + ')</title>';
      s += '<g class="viz_transliteration_dim">';
      if (isBest) {
        // soft breathing halo behind the key amber cell; click the cell to flash its ring
        s += '<rect class="viz_transliteration_halo" x="' + (x-1.5) + '" y="' + (y-1.5) + '" width="' + (cell+3) + '" height="' + (cell+3) + '" rx="6" fill="' + amber + '" fill-opacity="0.10" stroke="' + amber + '" stroke-opacity="0" stroke-width="2">'
          + '<animate attributeName="stroke-opacity" values="0;0.7;0" dur="0.8s" begin="viz_transliteration_bestcell.click" fill="remove"/>'
          + '</rect>';
      }
      // base dark tile so gaps read on dark bg
      s += '<rect x="' + (x+1.5) + '" y="' + (y+1.5) + '" width="' + (cell-3) + '" height="' + (cell-3) + '" rx="3" fill="#1A1A1A"/>';
      s += '<rect class="viz_transliteration_cell' + (isBest ? ' viz_transliteration_amber' : '') + '"' + (isBest ? ' id="viz_transliteration_bestcell"' : '') + ' x="' + (x+1.5) + '" y="' + (y+1.5) + '" width="' + (cell-3) + '" height="' + (cell-3) + '" rx="3" fill="' + fill + '" fill-opacity="' + cellFillOp + '" stroke="' + (isBest ? 'rgba(232,168,56,0.5)' : 'rgba(255,255,255,0.06)') + '" stroke-width="1"/>';
      // label strong cells with weight value (pops in last)
      if (w >= 0.5) {
        const lblColor = isBest ? "#101010" : txt;
        s += '<text class="viz_transliteration_val" style="animation-delay:' + (1.0 + valIdx * 0.06).toFixed(2) + 's" x="' + (x + cell/2) + '" y="' + (y + cell/2 + 4) + '" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="' + lblColor + '">' + w.toFixed(2) + '</text>';
        valIdx++;
      }
      s += '</g></g>';
    }
  }
  s += '</g>';

  // ambient scanline drifting across the grid (motion-gated, non-interactive)
  s += '<rect class="viz_transliteration_scan" x="' + padL + '" y="' + padT + '" width="3" height="' + gridPxH + '" fill="#14A8AD" opacity="0"/>';

  // X axis token labels (source)
  for (let c = 0; c < nCols; c++) {
    const x = padL + c * cell + cell/2;
    const isAmberCol = (c === bestC);
    s += '<text class="viz_transliteration_ax" style="animation-delay:' + (0.65 + c * 0.05).toFixed(2) + 's" x="' + x + '" y="' + (padT + gridPxH + 18) + '" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="' + (isAmberCol ? '600' : '400') + '" fill="' + (isAmberCol ? amber : txt) + '">' + src[c]
      + '<title>' + src[c] + ' &#8594; ' + tgt[colPeak[c][0]] + ' &#183; peak attention ' + colPeak[c][1].toFixed(2) + '</title></text>';
  }
  // Y axis token labels (target)
  for (let r = 0; r < nRows; r++) {
    const y = padT + r * cell + cell/2 + 4;
    const isAmberRow = (r === bestR);
    s += '<text class="viz_transliteration_ax" style="animation-delay:' + (0.65 + r * 0.05).toFixed(2) + 's" x="' + (padL - 10) + '" y="' + y + '" text-anchor="end" font-family="Inter,sans-serif" font-size="11" font-weight="' + (isAmberRow ? '600' : '400') + '" fill="' + (isAmberRow ? amber : txt) + '">' + tgt[r]
      + '<title>' + tgt[r] + ' &#8592; ' + src[rowPeak[r][0]] + ' &#183; peak attention ' + rowPeak[r][1].toFixed(2) + '</title></text>';
  }

  // note line (own row below axis labels, no overlap)
  s += '<text class="viz_transliteration_fade" style="animation-delay:1.1s" x="' + padL + '" y="' + (padT + gridPxH + 46) + '" text-anchor="start" font-family="Inter,sans-serif" font-size="10" fill="#707070">preserves metaphor &amp; tonal stress, not word-for-word &#183; brightest cell: dariyo &#8594; ocean</text>';

  s += '</svg>';
  return s;
}

/* ==== cabDemand ==== */
function viz_cabDemand(){
  // ---- layout constants ----
  const W = 760, H = 392;
  const pad = 16;
  // grid geometry
  const gridX = pad + 4;      // 20
  const gridY = 86;
  const cell = 44;            // cell size
  const N = 6;                // 6x6
  const gridW = cell * N;     // 264
  const gridH = cell * N;     // 264

  // demand intensity 0..1 per zone (row-major, 6x6). Most cool, 2-3 amber hotspots.
  // fixed values (no randomness) -> reproducible
  const demand = [
    [0.10,0.14,0.20,0.18,0.12,0.08],
    [0.16,0.26,0.34,0.30,0.20,0.12],
    [0.22,0.40,0.62,0.55,0.30,0.16],
    [0.18,0.48,0.78,0.92,0.50,0.22],
    [0.12,0.30,0.58,0.74,0.96,0.34],
    [0.09,0.18,0.28,0.40,0.55,0.30]
  ];

  // color ramp: teal (cool) -> teal-bright -> amber (hot)
  // anchors as rgb
  const cool   = [15,58,62];    // clear teal-tinted cool surface
  const mid    = [13,115,119];  // #0D7377 teal
  const bright = [20,168,173];  // #14A8AD teal-bright
  const hot    = [232,168,56];  // #E8A838 amber
  const lerp = (a,b,t)=>[
    Math.round(a[0]+(b[0]-a[0])*t),
    Math.round(a[1]+(b[1]-a[1])*t),
    Math.round(a[2]+(b[2]-a[2])*t)
  ];
  const ramp = (v)=>{
    // 0..0.40 cool->mid ; 0.40..0.70 mid->bright ; 0.70..1 bright->hot
    let c;
    if(v < 0.40)      c = lerp(cool,  mid,    v/0.40);
    else if(v < 0.70) c = lerp(mid,   bright,(v-0.40)/0.30);
    else              c = lerp(bright,hot,   (v-0.70)/0.30);
    return `rgb(${c[0]},${c[1]},${c[2]})`;
  };

  const cx = (col)=> gridX + col*cell + cell/2;
  const cy = (row)=> gridY + row*cell + cell/2;

  const P = 'viz_cabDemand';

  // ---- build cells (each wrapped for staggered diagonal-wave entrance; rect handles hover) ----
  let cells = '';
  for(let r=0;r<N;r++){
    for(let c=0;c<N;c++){
      const v = demand[r][c];
      const x = gridX + c*cell;
      const y = gridY + r*cell;
      const fill = ramp(v);
      const isHot = v >= 0.85;
      const pct = Math.round(v*100);
      const zoneId = `Z${r+1}${c+1}`;
      const delay = (0.12 + 0.045*(r+c)).toFixed(3);
      cells += `<g class="${P}_cell" style="animation-delay:${delay}s">`
        + `<rect class="${P}_cr" x="${x+1.5}" y="${y+1.5}" width="${cell-3}" height="${cell-3}" rx="3" fill="${fill}" opacity="${isHot?1:0.95}">`
        + `<title>Zone ${zoneId}, predicted demand ${pct}%</title></rect></g>`;
    }
  }
  const cellGrid = `<g class="${P}_grid">${cells}</g>`;

  // ---- grid lines ----
  let lines = '';
  for(let i=0;i<=N;i++){
    const gx = gridX + i*cell;
    const gy = gridY + i*cell;
    lines += `<line x1="${gx}" y1="${gridY}" x2="${gx}" y2="${gridY+gridH}" stroke="#262626" stroke-width="1"/>`;
    lines += `<line x1="${gridX}" y1="${gy}" x2="${gridX+gridW}" y2="${gy}" stroke="#262626" stroke-width="1"/>`;
  }

  // ---- a couple zone labels ----
  let zlabels = '';
  zlabels += `<text x="${cx(0)}" y="${cy(0)+3}" font-size="9" fill="#909090" text-anchor="middle" font-family="Inter,sans-serif">Z11</text>`;
  zlabels += `<text x="${cx(5)}" y="${cy(0)+3}" font-size="9" fill="#909090" text-anchor="middle" font-family="Inter,sans-serif">Z16</text>`;
  zlabels += `<text x="${cx(0)}" y="${cy(5)+3}" font-size="9" fill="#909090" text-anchor="middle" font-family="Inter,sans-serif">Z61</text>`;

  // ---- routing path: cab on a cool zone -> hottest zone (modified Dijkstra) ----
  // cab start: cool zone at row0,col1
  // hottest zone: row4,col4 (0.96)
  const wp = [
    {r:0,c:1}, // cab
    {r:1,c:2},
    {r:2,c:2},
    {r:3,c:3},
    {r:4,c:4}  // hotspot
  ];
  const pts = wp.map(p=>({x:cx(p.c),y:cy(p.r)}));
  // path string
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for(let i=1;i<pts.length;i++){ d += ` L ${pts[i].x} ${pts[i].y}`; }

  // path length for dash animation (exact for polyline)
  let plen = 0;
  const seg = [0];
  for(let i=1;i<pts.length;i++){
    plen += Math.hypot(pts[i].x-pts[i-1].x, pts[i].y-pts[i-1].y);
    seg.push(plen);
  }
  plen = Math.round(plen);
  const dashLen = plen + 2;

  // arrowhead pointing into hotspot
  const aEnd = pts[pts.length-1];
  const aPrev = pts[pts.length-2];
  const ang = Math.atan2(aEnd.y-aPrev.y, aEnd.x-aPrev.x);
  // bring arrow tip just shy of cell center
  const tipX = aEnd.x - Math.cos(ang)*9;
  const tipY = aEnd.y - Math.sin(ang)*9;
  const ah = 9;       // arrow length
  const aw = 5.5;     // half width
  const bx = tipX - Math.cos(ang)*ah;
  const by = tipY - Math.sin(ang)*ah;
  const lx = bx + Math.cos(ang+Math.PI/2)*aw;
  const ly = by + Math.sin(ang+Math.PI/2)*aw;
  const rx = bx + Math.cos(ang-Math.PI/2)*aw;
  const ry = by + Math.sin(ang-Math.PI/2)*aw;
  const arrow = `<polygon points="${tipX.toFixed(1)},${tipY.toFixed(1)} ${lx.toFixed(1)},${ly.toFixed(1)} ${rx.toFixed(1)},${ry.toFixed(1)}" fill="#E8A838"/>`;

  // edge-weight node dots along path, pop in as the drawn route reaches them
  let nodes = '';
  for(let i=1;i<pts.length-1;i++){
    const z = `Z${wp[i].r+1}${wp[i].c+1}`;
    const dv = Math.round(demand[wp[i].r][wp[i].c]*100);
    const nd = (0.55 + 0.7*(seg[i]/plen)).toFixed(2);
    nodes += `<g class="${P}_popE" style="animation-delay:${nd}s">`
      + `<circle class="${P}_node" cx="${pts[i].x}" cy="${pts[i].y}" r="2.6" fill="#101010" stroke="#14A8AD" stroke-width="1.3">`
      + `<title>Route node ${z}, zone demand ${dv}%</title></circle></g>`;
  }

  // route label (tooltip) built from waypoints
  const routeLabel = wp.map(p=>`Z${p.r+1}${p.c+1}`).join(' → ');

  // routing path: CSS draw-in (resting state without CSS/motion = solid path)
  // + travelling white dash on top (ambient, fades in after the build; hidden if reduced motion)
  const pathEls =
    `<g class="${P}_routeg"><title>Modified Dijkstra route, ${routeLabel} &#183; edge weights = traffic + demand</title>`
    + `<path class="${P}_route ${P}_routeU" d="${d}" fill="none" stroke="#0D7377" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.35"/>`
    + `<path class="${P}_route" d="${d}" fill="none" stroke="#14A8AD" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path class="${P}_flow" d="${d}" fill="none" stroke="#F0F0F0" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="10 ${plen}">`
    + `<animate attributeName="stroke-dashoffset" values="0;-${plen+10}" dur="3.2s" repeatCount="indefinite"/></path>`
    + `</g>`;

  // ---- cab marker on cool start zone (pops in; hover replays a sonar ping) ----
  const cab = pts[0];
  const cabMarker =
    `<g class="${P}_popE" style="animation-delay:0.3s"><g id="${P}_cabg" class="${P}_cabg">`
    + `<circle cx="${cab.x}" cy="${cab.y}" r="9" fill="#101010" stroke="#14A8AD" stroke-width="1.6"/>`
    + `<circle cx="${cab.x}" cy="${cab.y}" r="9" fill="none" stroke="#14A8AD" stroke-width="1.4" opacity="0">`
    + `<animate attributeName="r" values="9;16" dur="0.9s" begin="${P}_cabg.mouseover" fill="remove"/>`
    + `<animate attributeName="opacity" values="0.6;0" dur="0.9s" begin="${P}_cabg.mouseover" fill="remove"/></circle>`
    // tiny cab glyph
    + `<rect x="${cab.x-4.5}" y="${cab.y-2.6}" width="9" height="5.2" rx="1.4" fill="#14A8AD"/>`
    + `<rect x="${cab.x-2.6}" y="${cab.y-4.4}" width="5.2" height="3" rx="1" fill="#14A8AD"/>`
    + `<title>Cab, current position (cool zone Z12)</title>`
    + `</g></g>`;

  // hotspot marker: pulsing amber ring (the ONE key ambient pulse) + arrowhead, pop in last
  const hotspot =
    `<g class="${P}_popE" style="animation-delay:1.15s">`
    + `<title>Target hotspot, Zone Z55 &#183; 96% predicted demand</title>`
    + `<circle cx="${aEnd.x}" cy="${aEnd.y}" r="15" fill="none" stroke="#E8A838" stroke-width="1.4" opacity="0.55">`
    + `<animate attributeName="r" values="13;20;13" dur="2.6s" repeatCount="indefinite"/>`
    + `<animate attributeName="opacity" values="0.55;0;0.55" dur="2.6s" repeatCount="indefinite"/></circle>`
    + arrow
    + `</g>`;

  // ---- legend (demand color scale) ----
  const legX = gridX + gridW + 56;   // ~340
  const legTop = gridY + 6;
  const stops = 18;
  let legGrad = '';
  const legCellH = 11.4;
  for(let i=0;i<stops;i++){
    const v = 1 - i/(stops-1);   // amber (High) at top, cool (Low) at bottom, matches labels
    legGrad += `<rect x="${legX}" y="${(legTop + i*legCellH).toFixed(2)}" width="14" height="${(legCellH+0.5).toFixed(2)}" fill="${ramp(v)}">`
      + `<title>Demand scale ≈ ${Math.round(v*100)}%</title></rect>`;
  }
  const legH = stops*legCellH;
  const legend =
    `<g class="${P}_in" style="animation-delay:0.45s" font-family="Inter,sans-serif">`
    + `<text x="${legX}" y="${legTop-10}" font-size="11" fill="#909090">Predicted demand</text>`
    + legGrad
    + `<rect x="${legX}" y="${legTop}" width="14" height="${legH.toFixed(1)}" fill="none" stroke="#262626" stroke-width="1"/>`
    + `<text x="${legX+22}" y="${legTop+8}" font-size="10" fill="#707070">High</text>`
    + `<text x="${legX+22}" y="${(legTop+legH/2+4).toFixed(1)}" font-size="10" fill="#707070">Med</text>`
    + `<text x="${legX+22}" y="${(legTop+legH).toFixed(1)}" font-size="10" fill="#707070">Low</text>`
    + `</g>`;

  // ---- headline metric (amber, subtle glow; hover intensifies) ----
  const metricX = legX + 70;
  const metricY = gridY + 70;
  const headline =
    `<g class="${P}_in ${P}_headg" style="animation-delay:0.6s" font-family="Inter,sans-serif">`
    + `<title>Peak zone Z55, 96% predicted demand &#183; next 15-min window</title>`
    + `<text x="${metricX}" y="${metricY}" font-size="11" fill="#909090">Peak zone demand</text>`
    + `<text class="${P}_num ${P}_popE" style="animation-delay:0.75s" x="${metricX}" y="${metricY+38}" font-size="40" font-weight="700" fill="#E8A838">96%</text>`
    + `<text x="${metricX}" y="${metricY+58}" font-size="11" fill="#909090">Zone Z55 &#183; next 15-min window</text>`
    + `<g transform="translate(${metricX},${metricY+78})">`
    + `<rect x="0" y="0" width="11" height="11" rx="2" fill="#E8A838"/>`
    + `<text x="18" y="9.5" font-size="10.5" fill="#909090">target hotspot</text>`
    + `<rect x="120" y="0" width="11" height="11" rx="2" fill="#101010" stroke="#14A8AD" stroke-width="1.3"/>`
    + `<text x="138" y="9.5" font-size="10.5" fill="#909090">routed cab</text>`
    + `</g>`
    + `</g>`;

  // ---- titles ----
  const titles =
    `<g class="${P}_in" font-family="Inter,sans-serif">`
    + `<text x="${pad}" y="28" font-size="13.5" font-weight="600" fill="#F0F0F0">Predicted demand → shortest weighted path to the hotspot</text>`
    + `<text x="${pad}" y="46" font-size="11" fill="#909090">NYC zone demand heatmap with modified-Dijkstra routing overlay</text>`
    + `</g>`;

  // ---- footer note ----
  const note =
    `<text class="${P}_in" style="animation-delay:0.9s" x="${pad}" y="${H-16}" font-size="10.5" fill="#707070" font-family="Inter,sans-serif">`
    + `LSTM demand per zone &#215; time window &#183; edge weights = traffic + demand signal &#183; modified Dijkstra shortest path`
    + `</text>`;

  // grid frame + lines fade in together (decorative overlay, never intercepts cell hover)
  const gridChrome =
    `<g class="${P}_in" style="animation-delay:0.1s" pointer-events="none">`
    + lines
    + `<rect x="${gridX}" y="${gridY}" width="${gridW}" height="${gridH}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>`
    + `</g>`;

  // zone labels + axis caption (decorative overlay, never intercepts cell hover)
  const gridText =
    `<g class="${P}_in" style="animation-delay:0.5s" pointer-events="none">`
    + zlabels
    + `<text x="${gridX}" y="${gridY+gridH+14}" font-size="10" fill="#707070" font-family="Inter,sans-serif">6 &#215; 6 zone grid &#183; Manhattan service area</text>`
    + `</g>`;

  // ---- styles: entrance choreography, hover states, ambient gating (all prefixed) ----
  const css =
    `<style>`
    + `.${P}_cr{transform-box:fill-box;transform-origin:center;transition:opacity .18s ease,transform .18s ease;cursor:default;stroke-width:0}`
    + `.${P}_grid:hover .${P}_cr{opacity:.5}`
    + `.${P}_grid .${P}_cr:hover{opacity:1;transform:scale(1.07);stroke:#F0F0F0;stroke-width:1.2}`
    + `.${P}_node{transform-box:fill-box;transform-origin:center;transition:transform .15s ease;cursor:default}`
    + `.${P}_node:hover{transform:scale(1.8)}`
    + `.${P}_cabg{cursor:default}`
    + `.${P}_headg{cursor:default}`
    + `.${P}_num{filter:drop-shadow(0 0 6px rgba(232,168,56,0.30))}`
    + `.${P}_headg:hover .${P}_num{filter:drop-shadow(0 0 11px rgba(232,168,56,0.55))}`
    + `.${P}_routeg path{transition:stroke-width .18s ease}`
    + `.${P}_routeg:hover .${P}_route{stroke-width:3.2}`
    + `.${P}_routeg:hover .${P}_routeU{stroke-width:6}`
    + `.${P}_flow{opacity:0}`
    + `@media (prefers-reduced-motion: no-preference){`
    +   `.${P}_in{animation:${P}_fadeUp .5s ease-out both}`
    +   `.${P}_cell{transform-box:fill-box;transform-origin:center;animation:${P}_cellIn .38s ease-out both}`
    +   `.${P}_popE{transform-box:fill-box;transform-origin:center;animation:${P}_pop .32s cubic-bezier(.22,1.5,.36,1) both}`
    +   `.${P}_route{stroke-dasharray:${dashLen};stroke-dashoffset:${dashLen};animation:${P}_draw .7s ease-out .55s both}`
    +   `.${P}_flow{animation:${P}_flowIn .4s ease-out 1.25s both}`
    +   `@keyframes ${P}_fadeUp{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}`
    +   `@keyframes ${P}_cellIn{from{opacity:0;transform:scale(.55)}to{opacity:1;transform:scale(1)}}`
    +   `@keyframes ${P}_pop{from{opacity:0;transform:scale(0)}to{opacity:1;transform:scale(1)}}`
    +   `@keyframes ${P}_draw{to{stroke-dashoffset:0}}`
    +   `@keyframes ${P}_flowIn{from{opacity:0}to{opacity:.55}}`
    + `}`
    + `</style>`;

  // ---- assemble ----
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" style="width:100%;max-width:760px;height:auto;display:block" role="img" aria-label="NYC 6 by 6 zone demand heatmap shaded teal to amber, with a cab marker on a cool zone and a modified Dijkstra routing path arrowing into the hottest amber zone at 96 percent predicted demand. Legend maps the demand color scale.">`
    + css
    + `<rect x="0" y="0" width="${W}" height="${H}" fill="#141414"/>`
    + `<rect x="${pad-2}" y="58" width="${W-2*(pad-2)}" height="${H-58-30}" rx="6" fill="#1A1A1A" stroke="rgba(255,255,255,0.04)" stroke-width="1"/>`
    + titles
    + cellGrid
    + gridChrome
    + gridText
    + pathEls
    + nodes
    + hotspot
    + cabMarker
    + legend
    + headline
    + note
    + `</svg>`;

  return svg;
}

/* ==== battery ==== */
function viz_battery(){
  const W=760,H=400,pad=16;
  const text="#F0F0F0",muted="#909090",tick="#707070",faint="#262626";
  const teal="#0D7377",tealB="#14A8AD",amber="#E8A838";
  const surf="#141414";
  const sx0=70,sx1=410,sy0=70,sy1=320;
  const cl=[
    {fill:"#0D7377",stroke:"#14A8AD",cx:0.30,cy:0.68,name:"High-velocity / stable"},
    {fill:"#14A8AD",stroke:"#14A8AD",cx:0.62,cy:0.40,name:"Mid-velocity"},
    {fill:"rgba(13,115,119,0.35)",stroke:"#0D7377",cx:0.78,cy:0.78,name:"Low-velocity / tail"},
    {fill:"#E8A838",stroke:"#E8A838",cx:0.40,cy:0.20,name:"Volatile outliers"}
  ];
  const pts=[
    [0.26,0.62,0],[0.31,0.71,0],[0.22,0.66,0],[0.35,0.64,0],[0.29,0.74,0],
    [0.24,0.58,0],[0.33,0.69,0],[0.38,0.72,0],[0.27,0.78,0],[0.20,0.70,0],
    [0.58,0.36,1],[0.64,0.44,1],[0.55,0.32,1],[0.68,0.41,1],[0.60,0.47,1],
    [0.66,0.34,1],[0.52,0.39,1],[0.70,0.45,1],[0.57,0.30,1],[0.63,0.49,1],
    [0.74,0.74,2],[0.80,0.81,2],[0.76,0.70,2],[0.83,0.77,2],[0.71,0.79,2],
    [0.85,0.73,2],[0.78,0.84,2],[0.73,0.66,2],[0.81,0.86,2],[0.88,0.80,2],
    [0.36,0.16,3],[0.43,0.24,3],[0.38,0.12,3],[0.46,0.19,3],[0.34,0.27,3],
    [0.48,0.14,3],[0.41,0.30,3],[0.44,0.10,3],[0.39,0.22,3],[0.50,0.26,3]
  ];
  const px=v=>sx0+v*(sx1-sx0);
  const py=v=>sy1-v*(sy1-sy0);
  let clusters="";
  for(let ci=0;ci<cl.length;ci++){
    const c=cl[ci],cxp=px(c.cx),cyp=py(c.cy),col=ci===3?amber:tealB;
    let g=`<g class="viz_battery_cross" opacity="0.85" style="animation-delay:${820+ci*100}ms"><title>Centroid &#183; ${c.name} (velocity ${c.cx.toFixed(2)}, volatility ${c.cy.toFixed(2)})</title><line x1="${(cxp-7).toFixed(1)}" y1="${cyp.toFixed(1)}" x2="${(cxp+7).toFixed(1)}" y2="${cyp.toFixed(1)}" stroke="${col}" stroke-width="1.4"/><line x1="${cxp.toFixed(1)}" y1="${(cyp-7).toFixed(1)}" x2="${cxp.toFixed(1)}" y2="${(cyp+7).toFixed(1)}" stroke="${col}" stroke-width="1.4"/><circle cx="${cxp.toFixed(1)}" cy="${cyp.toFixed(1)}" r="11" fill="none" stroke="${col}" stroke-width="0.8" stroke-dasharray="2 2" opacity="0.6"/></g>`;
    for(let i=0;i<pts.length;i++){
      const p=pts[i];
      if(p[2]!==ci)continue;
      g+=`<circle class="viz_battery_dot" cx="${px(p[0]).toFixed(1)}" cy="${py(p[1]).toFixed(1)}" r="4.5" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1" opacity="0.95" style="animation-delay:${80+i*18}ms"><title>${c.name} &#183; velocity ${p[0].toFixed(2)} &#183; volatility ${p[1].toFixed(2)}</title></circle>`;
    }
    clusters+=`<g class="viz_battery_cg">${g}</g>`;
  }
  let grid="";
  for(let i=0;i<=4;i++){
    const gx=sx0+i*(sx1-sx0)/4, gy=sy0+i*(sy1-sy0)/4;
    grid+=`<line x1="${gx.toFixed(1)}" y1="${sy0}" x2="${gx.toFixed(1)}" y2="${sy1}" stroke="${faint}" stroke-width="1"/>`;
    grid+=`<line x1="${sx0}" y1="${gy.toFixed(1)}" x2="${sx1}" y2="${gy.toFixed(1)}" stroke="${faint}" stroke-width="1"/>`;
  }
  const bx0=470,bxRaw=540,bxAfter=640,bw=56;
  const baseY=320,topY=110;
  const rmseRaw=2.84,rmseAfter=1.61,maxR=3.1;
  const scaleR=(baseY-topY)/maxR;
  const rawH=rmseRaw*scaleR, afterH=rmseAfter*scaleR;
  const rawTop=baseY-rawH, afterTop=baseY-afterH;
  const gain=Math.round((1-rmseAfter/rmseRaw)*100);
  const midRaw=bxRaw+bw/2, midAfter=bxAfter+bw/2;
  let bgrid="";
  for(let v=0;v<=3;v++){
    const gy=baseY-v*scaleR;
    bgrid+=`<line x1="${bx0}" y1="${gy.toFixed(1)}" x2="710" y2="${gy.toFixed(1)}" stroke="${faint}" stroke-width="1"/>`;
    bgrid+=`<text x="${bx0-6}" y="${(gy+3.5).toFixed(1)}" font-family="Inter,sans-serif" font-size="10" fill="${tick}" text-anchor="end">${v.toFixed(1)}</text>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" style="width:100%;max-width:760px;height:auto;display:block" role="img" aria-label="Store-item clustering scatter and RMSE improvement after outlier treatment and clustering">
<style>
.viz_battery_dot,.viz_battery_cross,.viz_battery_badge{transform-box:fill-box;transform-origin:center;cursor:default}
.viz_battery_bar{transform-box:fill-box;transform-origin:center bottom;cursor:default}
.viz_battery_accent{transform-box:fill-box;transform-origin:left center}
.viz_battery_cgs:hover .viz_battery_cg{opacity:.3}
.viz_battery_cgs:hover .viz_battery_cg:hover{opacity:1}
.viz_battery_dot:hover{stroke-width:1.8;transform:scale(1.5)}
.viz_battery_cross:hover{transform:scale(1.18)}
.viz_battery_bar:hover{filter:brightness(1.35)}
.viz_battery_badge:hover{transform:scale(1.06)}
@media (prefers-reduced-motion: no-preference){
.viz_battery_cg{transition:opacity .18s ease}
.viz_battery_dot{animation:viz_battery_pop .5s ease-out backwards;transition:transform .15s ease,stroke-width .15s ease}
.viz_battery_cross{animation:viz_battery_pop .45s ease-out backwards;transition:transform .18s ease}
.viz_battery_bar{animation:viz_battery_grow .7s cubic-bezier(.22,1,.36,1) backwards;transition:filter .15s ease}
.viz_battery_val,.viz_battery_leg{animation:viz_battery_rise .45s ease-out backwards}
.viz_battery_accent{animation:viz_battery_growx .6s ease-out .1s backwards}
.viz_battery_flow{animation:viz_battery_fade .4s ease-out .9s backwards,viz_battery_dash 2.4s linear infinite}
.viz_battery_badge{animation:viz_battery_bpop .5s ease-out 1s backwards,viz_battery_glow 3.6s ease-in-out 1.8s infinite;transition:transform .18s ease}
@keyframes viz_battery_pop{from{opacity:0;transform:scale(0)}}
@keyframes viz_battery_grow{from{transform:scaleY(0)}}
@keyframes viz_battery_rise{from{opacity:0;transform:translateY(6px)}}
@keyframes viz_battery_growx{from{transform:scaleX(0)}}
@keyframes viz_battery_fade{from{opacity:0}}
@keyframes viz_battery_bpop{from{opacity:0;transform:scale(.7)}}
@keyframes viz_battery_dash{to{stroke-dashoffset:-10}}
@keyframes viz_battery_glow{0%,100%{filter:drop-shadow(0 0 0 rgba(232,168,56,0))}50%{filter:drop-shadow(0 0 7px rgba(232,168,56,.45))}}
}
</style>
<rect x="0" y="0" width="${W}" height="${H}" fill="#101010"/>
<text x="${pad}" y="30" font-family="Inter,sans-serif" font-size="13.5" font-weight="600" fill="${text}">Store-item clustering + RMSE improved</text>
<text x="${pad}" y="48" font-family="Inter,sans-serif" font-size="11" fill="${muted}">Cluster the noise out &#8594; forecast &#8594; disaggregate</text>
<rect x="${sx0}" y="${sy0}" width="${sx1-sx0}" height="${sy1-sy0}" fill="${surf}" stroke="${faint}" stroke-width="1"/>
<rect class="viz_battery_accent" x="${sx0}" y="${sy0}" width="${sx1-sx0}" height="2" fill="${teal}" opacity="0.45"/>
${grid}
<g class="viz_battery_cgs">${clusters}</g>
<line x1="${sx0}" y1="${sy0}" x2="${sx0}" y2="${sy1}" stroke="${faint}" stroke-width="1.4"/>
<line x1="${sx0}" y1="${sy1}" x2="${sx1}" y2="${sy1}" stroke="${faint}" stroke-width="1.4"/>
<text x="${(sx0+sx1)/2}" y="${sy1+26}" font-family="Inter,sans-serif" font-size="10" fill="${tick}" text-anchor="middle">sales velocity &#8594;</text>
<text x="${sx0-12}" y="${(sy0+sy1)/2}" font-family="Inter,sans-serif" font-size="10" fill="${tick}" text-anchor="middle" transform="rotate(-90 ${sx0-12} ${(sy0+sy1)/2})">demand volatility &#8594;</text>
<text x="${sx0}" y="${sy0-8}" font-family="Inter,sans-serif" font-size="10.5" fill="${muted}">40 store-items &#183; 4 k-means clusters</text>
<g class="viz_battery_leg" font-family="Inter,sans-serif" font-size="10" style="animation-delay:500ms">
<circle cx="${sx0+4}" cy="${sy1+40}" r="4" fill="${teal}" stroke="${tealB}" stroke-width="1"/><text x="${sx0+12}" y="${sy1+43}" fill="${muted}">stable</text>
<circle cx="${sx0+70}" cy="${sy1+40}" r="4" fill="${tealB}"/><text x="${sx0+78}" y="${sy1+43}" fill="${muted}">mid</text>
<circle cx="${sx0+118}" cy="${sy1+40}" r="4" fill="rgba(13,115,119,0.35)" stroke="${teal}" stroke-width="1"/><text x="${sx0+126}" y="${sy1+43}" fill="${muted}">tail</text>
<circle cx="${sx0+158}" cy="${sy1+40}" r="4" fill="${amber}"/><text x="${sx0+166}" y="${sy1+43}" fill="${amber}">volatile outliers</text>
</g>
<text x="${bx0}" y="${sy0-8}" font-family="Inter,sans-serif" font-size="10.5" fill="${muted}">Forecast error (RMSE)</text>
${bgrid}
<rect class="viz_battery_bar" x="${bxRaw}" y="${rawTop.toFixed(1)}" width="${bw}" height="${rawH.toFixed(1)}" fill="rgba(13,115,119,0.35)" stroke="${teal}" stroke-width="1" style="animation-delay:150ms"><title>Raw RMSE (with outliers): ${rmseRaw.toFixed(2)}</title></rect>
<rect class="viz_battery_bar" x="${bxAfter}" y="${afterTop.toFixed(1)}" width="${bw}" height="${afterH.toFixed(1)}" fill="${teal}" stroke="${tealB}" stroke-width="1" style="animation-delay:350ms"><title>RMSE after outlier treatment + clustering: ${rmseAfter.toFixed(2)}</title></rect>
<text class="viz_battery_val" style="animation-delay:560ms" x="${bxRaw+bw/2}" y="${rawTop-8}" font-family="Inter,sans-serif" font-size="12" font-weight="600" fill="${text}" text-anchor="middle">${rmseRaw.toFixed(2)}</text>
<text class="viz_battery_val" style="animation-delay:760ms" x="${bxAfter+bw/2}" y="${afterTop-8}" font-family="Inter,sans-serif" font-size="12" font-weight="600" fill="${text}" text-anchor="middle">${rmseAfter.toFixed(2)}</text>
<text x="${bxRaw+bw/2}" y="${baseY+15}" font-family="Inter,sans-serif" font-size="10" fill="${muted}" text-anchor="middle">Raw</text>
<text x="${bxRaw+bw/2}" y="${baseY+27}" font-family="Inter,sans-serif" font-size="9.5" fill="${tick}" text-anchor="middle">with outliers</text>
<text x="${bxAfter+bw/2}" y="${baseY+15}" font-family="Inter,sans-serif" font-size="10" fill="${muted}" text-anchor="middle">Treated</text>
<text x="${bxAfter+bw/2}" y="${baseY+27}" font-family="Inter,sans-serif" font-size="9.5" fill="${tick}" text-anchor="middle">+ clustering</text>
<path class="viz_battery_flow" d="M ${midRaw} ${rawTop.toFixed(1)} L ${midRaw} ${afterTop.toFixed(1)} L ${midAfter} ${afterTop.toFixed(1)}" fill="none" stroke="${amber}" stroke-width="1.2" stroke-dasharray="3 2" opacity="0.8"/>
<g class="viz_battery_badge"><title>RMSE ${rmseRaw.toFixed(2)} &#8594; ${rmseAfter.toFixed(2)} &#183; ${gain}% lower</title><rect x="${bxRaw+bw+14}" y="${(rawTop+afterTop)/2-22}" width="62" height="42" rx="5" fill="rgba(232,168,56,0.12)" stroke="${amber}" stroke-width="1"/>
<text x="${bxRaw+bw+45}" y="${(rawTop+afterTop)/2-3}" font-family="Inter,sans-serif" font-size="17" font-weight="600" fill="${amber}" text-anchor="middle">${gain}%</text>
<text x="${bxRaw+bw+45}" y="${(rawTop+afterTop)/2+13}" font-family="Inter,sans-serif" font-size="8.5" fill="${amber}" text-anchor="middle">lower RMSE</text></g>
<text x="${bx0}" y="${H-22}" font-family="Inter,sans-serif" font-size="10" fill="${muted}">Forecast at cluster level &#8594; disaggregate to store-item.</text>
<text x="${bx0}" y="${H-9}" font-family="Inter,sans-serif" font-size="10" fill="${muted}">Recall thresholds maintained.</text>
</svg>`;
}

/* ==== plugPredict ==== */
function viz_plugPredict(){
  const W=760, H=440, pad=16;
  const axisY=210, axisX0=44, nowX=296;
  const rightEdge=W-pad-16;

  const events=[
    {t:0.06,label:"Dx",sub:"Initial diagnosis"},
    {t:0.27,label:"Rx",sub:"Prescription"},
    {t:0.49,label:"Proc",sub:"Procedure"},
    {t:0.71,label:"Surg",sub:"Surgery"},
    {t:0.93,label:"Note",sub:"Clinical note"}
  ];
  const ex=t=>axisX0+(nowX-axisX0-20)*t;

  const horizons=[
    {m:"3 mo",x:nowX+34},
    {m:"6 mo",x:nowX+82},
    {m:"12 mo",x:nowX+132}
  ];

  const nodeCx=410, nodeCy=axisY-46, nodeW=130, nodeH=48;
  const nodeL=nodeCx-nodeW/2, nodeR=nodeCx+nodeW/2;
  const recX=556, recW=156, recH=42;
  const recRxY=axisY-70, recPrY=axisY+2;

  const bandTop=axisY-108, bandBot=axisY+96;

  const gx=118, gy=H-78, gr=29, gsw=8;
  const pct=0.72;
  const circ=2*Math.PI*gr;
  const dash=circ*pct, gap=circ-dash;
  const axLen=nowX-axisX0;

  let s='';
  s+=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" style="width:100%;max-width:760px;height:auto;display:block" role="img" aria-label="Patient history timeline leading to a predicted future diagnosis that drives recommended drug regimen and procedures, with 72 percent precision">`;

  s+=`<style>
    .viz_plugPredict_flow{stroke-dasharray:5 4}
    .viz_plugPredict_arc{filter:drop-shadow(0 0 3px rgba(232,168,56,0.30))}
    .viz_plugPredict_ev,.viz_plugPredict_hz,.viz_plugPredict_gauge{transform-box:fill-box;transform-origin:center}
    .viz_plugPredict_ev,.viz_plugPredict_hz,.viz_plugPredict_gauge,.viz_plugPredict_chip,.viz_plugPredict_stat{cursor:default}
    .viz_plugPredict_ev{transition:transform .18s ease,opacity .25s ease}
    .viz_plugPredict_ev:hover{transform:scale(1.12)}
    .viz_plugPredict_ev:hover circle{stroke:#F0F0F0}
    .viz_plugPredict_evs:hover .viz_plugPredict_ev:not(:hover){opacity:.4}
    .viz_plugPredict_chip{transition:transform .22s ease}
    .viz_plugPredict_chip:hover{transform:translateY(-3px)}
    .viz_plugPredict_chip:hover rect:first-of-type{stroke:#14A8AD}
    .viz_plugPredict_hz{transition:transform .18s ease}
    .viz_plugPredict_hz:hover{transform:scale(1.12)}
    .viz_plugPredict_hz:hover circle{fill:#14A8AD}
    .viz_plugPredict_hz:hover text{fill:#F0F0F0}
    .viz_plugPredict_gauge{transition:transform .25s ease}
    .viz_plugPredict_gauge:hover{transform:scale(1.05)}
    @media (prefers-reduced-motion: no-preference){
      .viz_plugPredict_in{animation:viz_plugPredict_up .5s cubic-bezier(.22,1,.36,1) both}
      .viz_plugPredict_pop{animation:viz_plugPredict_popk .38s cubic-bezier(.34,1.45,.64,1) both}
      .viz_plugPredict_axis{animation:viz_plugPredict_draw .55s ease-out .12s both}
      .viz_plugPredict_flow{animation:viz_plugPredict_fade .45s ease-out both,viz_plugPredict_dash 1.6s linear infinite}
      .viz_plugPredict_arc{animation:viz_plugPredict_gl 3.6s ease-in-out 2s infinite}
      @keyframes viz_plugPredict_up{from{opacity:0;transform:translateY(8px)}}
      @keyframes viz_plugPredict_popk{from{opacity:0;transform:scale(.4)}}
      @keyframes viz_plugPredict_draw{from{stroke-dasharray:${axLen};stroke-dashoffset:${axLen}}to{stroke-dasharray:${axLen};stroke-dashoffset:0}}
      @keyframes viz_plugPredict_fade{from{opacity:0}}
      @keyframes viz_plugPredict_dash{to{stroke-dashoffset:-18}}
      @keyframes viz_plugPredict_gl{0%,100%{filter:drop-shadow(0 0 2px rgba(232,168,56,0.20))}50%{filter:drop-shadow(0 0 6px rgba(232,168,56,0.55))}}
    }
  </style>`;

  s+=`<defs>`;
  s+=`<marker id="viz_plugPredict_arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#14A8AD"/></marker>`;
  s+=`</defs>`;

  s+=`<rect x="0" y="0" width="${W}" height="${H}" fill="#141414"/>`;
  s+=`<rect x="${pad}" y="${pad}" width="${W-2*pad}" height="${H-2*pad}" rx="10" fill="#1A1A1A" stroke="#262626"/>`;

  s+=`<g class="viz_plugPredict_in">`;
  s+=`<rect x="${pad+8}" y="36" width="3" height="32" rx="1.5" fill="#0D7377"/>`;
  s+=`<text x="${pad+18}" y="46" font-family="Inter,sans-serif" font-size="13.5" font-weight="600" fill="#F0F0F0">Patient history &#8594; predicted diagnosis &#8594; drug &amp; procedure recommendations</text>`;
  s+=`<text x="${pad+18}" y="66" font-family="Inter,sans-serif" font-size="11" fill="#909090">The model predicts the likely future diagnosis, which drives the drug &amp; procedure recommendations</text>`;
  s+=`</g>`;

  s+=`<g font-family="Inter,sans-serif" font-size="10" class="viz_plugPredict_in" style="animation-delay:.08s">`;
  s+=`<rect x="${pad+18}" y="86" width="10" height="10" rx="2" fill="rgba(13,115,119,0.35)" stroke="#14A8AD"/>`;
  s+=`<text x="${pad+34}" y="95" fill="#909090">Recorded history</text>`;
  s+=`<rect x="${pad+148}" y="86" width="10" height="10" rx="2" fill="rgba(13,115,119,0.12)" stroke="#0D7377" stroke-dasharray="2 2"/>`;
  s+=`<text x="${pad+164}" y="95" fill="#909090">Predicted output</text>`;
  s+=`</g>`;

  s+=`<g class="viz_plugPredict_in" style="animation-delay:.15s">`;
  s+=`<rect x="${nowX}" y="${bandTop}" width="${rightEdge-nowX}" height="${bandBot-bandTop}" rx="8" fill="rgba(13,115,119,0.12)"/>`;
  s+=`<text x="${rightEdge-8}" y="${bandTop-7}" font-family="Inter,sans-serif" font-size="10" fill="#707070" text-anchor="end">prediction horizon (3 / 6 / 12 mo)</text>`;
  s+=`</g>`;

  s+=`<line class="viz_plugPredict_axis" x1="${axisX0}" y1="${axisY}" x2="${nowX}" y2="${axisY}" stroke="#0D7377" stroke-width="2.5"/>`;
  s+=`<line class="viz_plugPredict_in" style="animation-delay:.45s" x1="${nowX}" y1="${axisY}" x2="${rightEdge-8}" y2="${axisY}" stroke="#0D7377" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.6"/>`;
  s+=`<text class="viz_plugPredict_in" style="animation-delay:.3s" x="${axisX0}" y="${axisY+44}" font-family="Inter,sans-serif" font-size="10" fill="#707070">earlier history</text>`;

  horizons.forEach((h,i)=>{
    s+=`<g class="viz_plugPredict_hz viz_plugPredict_pop" style="animation-delay:${(0.55+i*0.08).toFixed(2)}s"><title>Prediction horizon: ${h.m} ahead of NOW</title>`;
    s+=`<line x1="${h.x}" y1="${axisY}" x2="${h.x}" y2="${axisY+24}" stroke="#262626" stroke-width="1" stroke-dasharray="2 3"/>`;
    s+=`<circle cx="${h.x}" cy="${axisY}" r="3" fill="#0D7377" stroke="#14A8AD" stroke-width="1.2"/>`;
    s+=`<text x="${h.x}" y="${axisY+38}" font-family="Inter,sans-serif" font-size="10.5" font-weight="600" fill="#14A8AD" text-anchor="middle">${h.m}</text>`;
    s+=`</g>`;
  });

  s+=`<g class="viz_plugPredict_evs">`;
  events.forEach((e,i)=>{
    const x=ex(e.t);
    const up=i%2===0;
    const ly=up?axisY-22:axisY+22;
    const ty=up?axisY-37:axisY+24;
    s+=`<g class="viz_plugPredict_ev viz_plugPredict_pop" style="animation-delay:${(0.3+i*0.09).toFixed(2)}s"><title>${e.label}: ${e.sub} (recorded history)</title>`;
    s+=`<line x1="${x}" y1="${axisY}" x2="${x}" y2="${ly}" stroke="#262626" stroke-width="1"/>`;
    s+=`<circle cx="${x}" cy="${axisY}" r="5.5" fill="#1A1A1A" stroke="#14A8AD" stroke-width="2"/>`;
    s+=`<circle cx="${x}" cy="${axisY}" r="2" fill="#14A8AD"/>`;
    const lw=e.label.length*6.6+14;
    s+=`<rect x="${x-lw/2}" y="${ty}" width="${lw}" height="15" rx="4" fill="rgba(13,115,119,0.2)" stroke="#0D7377"/>`;
    s+=`<text x="${x}" y="${ty+11}" font-family="Inter,sans-serif" font-size="10" font-weight="600" fill="#F0F0F0" text-anchor="middle">${e.label}</text>`;
    s+=`</g>`;
  });
  s+=`</g>`;

  s+=`<g class="viz_plugPredict_in" style="animation-delay:.55s"><title>NOW: the model predicts forward from this point</title>`;
  s+=`<line x1="${nowX}" y1="${axisY-112}" x2="${nowX}" y2="${axisY+112}" stroke="#909090" stroke-width="1.5" stroke-dasharray="3 4"/>`;
  s+=`<circle cx="${nowX}" cy="${axisY}" r="6" fill="#1A1A1A" stroke="#F0F0F0" stroke-width="1.5"/>`;
  s+=`<rect x="${nowX-22}" y="${axisY-130}" width="44" height="17" rx="4" fill="#101010" stroke="#262626"/>`;
  s+=`<text x="${nowX}" y="${axisY-118}" font-family="Inter,sans-serif" font-size="10.5" font-weight="600" fill="#F0F0F0" text-anchor="middle">NOW</text>`;
  s+=`</g>`;

  s+=`<path class="viz_plugPredict_flow" style="animation-delay:.75s" d="M ${nowX+8} ${axisY-14} C ${nowX+34} ${axisY-14}, ${nodeL-30} ${nodeCy}, ${nodeL-4} ${nodeCy}" fill="none" stroke="#14A8AD" stroke-width="2" marker-end="url(#viz_plugPredict_arr)"/>`;
  s+=`<text class="viz_plugPredict_in" style="animation-delay:.8s" x="${(nowX+nodeL)/2}" y="${nodeCy-20}" font-family="Inter,sans-serif" font-size="9" fill="#707070" text-anchor="middle">predict</text>`;

  s+=`<g class="viz_plugPredict_chip viz_plugPredict_in" style="animation-delay:.85s"><title>The model predicts the likely future diagnosis first</title>`;
  s+=`<rect x="${nodeL}" y="${nodeCy-nodeH/2}" width="${nodeW}" height="${nodeH}" rx="8" fill="rgba(13,115,119,0.35)" stroke="#14A8AD" stroke-width="1.5"/>`;
  s+=`<circle cx="${nodeL+16}" cy="${nodeCy-nodeH/2+15}" r="8" fill="#0D7377" stroke="#14A8AD" stroke-width="1"/>`;
  s+=`<text x="${nodeL+16}" y="${nodeCy-nodeH/2+18.5}" font-family="Inter,sans-serif" font-size="9" font-weight="700" fill="#F0F0F0" text-anchor="middle">1</text>`;
  s+=`<text x="${nodeCx+10}" y="${nodeCy-5}" font-family="Inter,sans-serif" font-size="8.5" fill="#909090" text-anchor="middle">PREDICTED</text>`;
  s+=`<text x="${nodeCx+10}" y="${nodeCy+12}" font-family="Inter,sans-serif" font-size="13" font-weight="600" fill="#F0F0F0" text-anchor="middle">Diagnosis</text>`;
  s+=`</g>`;

  s+=`<path class="viz_plugPredict_flow" style="animation-delay:.95s" d="M ${nodeR+2} ${nodeCy-6} C ${nodeR+34} ${nodeCy-6}, ${recX-34} ${recRxY+recH/2}, ${recX-4} ${recRxY+recH/2}" fill="none" stroke="#14A8AD" stroke-width="2" marker-end="url(#viz_plugPredict_arr)"/>`;
  s+=`<path class="viz_plugPredict_flow" style="animation-delay:.95s" d="M ${nodeR+2} ${nodeCy+10} C ${nodeR+34} ${nodeCy+10}, ${recX-34} ${recPrY+recH/2}, ${recX-4} ${recPrY+recH/2}" fill="none" stroke="#14A8AD" stroke-width="2" marker-end="url(#viz_plugPredict_arr)"/>`;
  s+=`<text class="viz_plugPredict_in" style="animation-delay:1s" x="${(nodeR+recX)/2}" y="${nodeCy-26}" font-family="Inter,sans-serif" font-size="9" fill="#707070" text-anchor="middle">informs</text>`;

  function recChip(y,n,tag,full,d){
    s+=`<g class="viz_plugPredict_chip viz_plugPredict_in" style="animation-delay:${d}s"><title>${full}, recommended from the predicted diagnosis</title>`;
    s+=`<rect x="${recX}" y="${y}" width="${recW}" height="${recH}" rx="8" fill="rgba(13,115,119,0.12)" stroke="#0D7377" stroke-dasharray="3 2"/>`;
    s+=`<rect x="${recX}" y="${y}" width="3" height="${recH}" rx="1.5" fill="#14A8AD"/>`;
    s+=`<circle cx="${recX+18}" cy="${y+14}" r="8" fill="#1A1A1A" stroke="#0D7377" stroke-width="1"/>`;
    s+=`<text x="${recX+18}" y="${y+17.5}" font-family="Inter,sans-serif" font-size="9" font-weight="700" fill="#14A8AD" text-anchor="middle">${n}</text>`;
    s+=`<text x="${recX+34}" y="${y+18}" font-family="Inter,sans-serif" font-size="11.5" font-weight="600" fill="#F0F0F0">${tag}</text>`;
    s+=`<text x="${recX+14}" y="${y+34}" font-family="Inter,sans-serif" font-size="9.5" fill="#909090">${full}</text>`;
    s+=`</g>`;
  }
  recChip(recRxY,"2","Drug regimen","Recommended medications",1.05);
  recChip(recPrY,"3","Procedures","Recommended interventions",1.15);

  s+=`<g id="viz_plugPredict_gd" class="viz_plugPredict_gauge viz_plugPredict_in" style="animation-delay:.85s"><title>72% precision predicting the future diagnosis on held-out patient histories (click to replay)</title>`;
  s+=`<g transform="translate(${gx},${gy})">`;
  s+=`<circle r="${gr}" fill="none" stroke="#262626" stroke-width="${gsw}"/>`;
  s+=`<circle class="viz_plugPredict_arc" r="${gr}" fill="none" stroke="#E8A838" stroke-width="${gsw}" stroke-linecap="round" stroke-dasharray="${dash.toFixed(1)} ${gap.toFixed(1)}" transform="rotate(-90)">`;
  s+=`<animate attributeName="stroke-dasharray" from="0 ${circ.toFixed(1)}" to="${dash.toFixed(1)} ${gap.toFixed(1)}" dur="0.8s" begin="0.8s;viz_plugPredict_gd.click" fill="freeze" calcMode="spline" keySplines="0.25 0.1 0.25 1"/>`;
  s+=`</circle>`;
  s+=`<text x="0" y="2" font-family="Inter,sans-serif" font-size="17" font-weight="700" fill="#E8A838" text-anchor="middle">72%</text>`;
  s+=`<text x="0" y="15" font-family="Inter,sans-serif" font-size="8" fill="#909090" text-anchor="middle">precision</text>`;
  s+=`</g></g>`;
  s+=`<g class="viz_plugPredict_in" style="animation-delay:.95s">`;
  s+=`<text x="${gx+gr+16}" y="${gy-4}" font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="#F0F0F0">Diagnosis prediction precision</text>`;
  s+=`<text x="${gx+gr+16}" y="${gy+12}" font-family="Inter,sans-serif" font-size="10" fill="#707070">measured on held-out patient histories</text>`;
  s+=`</g>`;

  const fy=H-24;
  s+=`<g font-family="Inter,sans-serif">`;
  s+=`<g class="viz_plugPredict_stat viz_plugPredict_in" style="animation-delay:1s"><title>Deployed across 12 therapy areas</title>`;
  s+=`<text x="${pad+18}" y="${fy}" font-size="11"><tspan fill="#14A8AD" font-weight="600">12</tspan><tspan fill="#909090"> therapy areas</tspan></text>`;
  s+=`</g>`;
  s+=`<g class="viz_plugPredict_stat viz_plugPredict_in" style="animation-delay:1.08s"><title>2/3 reduction in doctor preparation time per patient</title>`;
  s+=`<line x1="${pad+148}" y1="${fy-11}" x2="${pad+148}" y2="${fy+1}" stroke="#262626"/>`;
  s+=`<text x="${pad+162}" y="${fy}" font-size="11"><tspan fill="#E8A838" font-weight="600">2/3</tspan><tspan fill="#909090"> reduction in doctor prep time</tspan></text>`;
  s+=`</g>`;
  s+=`<g class="viz_plugPredict_stat viz_plugPredict_in" style="animation-delay:1.16s"><title>Architecture: deep neural network plus ensemble</title>`;
  s+=`<line x1="${pad+388}" y1="${fy-11}" x2="${pad+388}" y2="${fy+1}" stroke="#262626"/>`;
  s+=`<text x="${pad+402}" y="${fy}" font-size="11"><tspan fill="#909090">deep neural net + ensemble</tspan></text>`;
  s+=`</g>`;
  s+=`</g>`;

  s+=`</svg>`;
  return s;
}

/* ==== vaccine ==== */
function viz_vaccine(){
  const W = 760, H = 470;
  const padL = 52, padR = 18, padT = 88, padB = 116;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const x0 = padL, y0 = padT;
  const x1 = padL + plotW, y1 = padT + plotH;
  const PX = (n) => '' + (Math.round(n * 100) / 100);

  const months = ["Jul","Aug","Sep","Oct","Nov","Dec","Jan","Feb","Mar","Apr","May","Jun"];
  const maxUnits = 1000;
  const sx = (i) => x0 + (plotW * i) / (months.length - 1);
  const sy = (u) => y1 - (u / maxUnits) * plotH;

  // Pre-season forecast: set early, steadier baseline routine stock (broad seasonal plateau).
  const preseason = [200, 280, 400, 520, 600, 640, 630, 560, 440, 320, 240, 200];
  // In-season forecast: reactive, tracks the actual demand surge (sharper, higher fall/winter peak).
  const inseason  = [180, 250, 420, 650, 850, 920, 830, 640, 440, 300, 220, 185];
  // On-hand inventory: replenished by orders; sawtooth declining with demand, jumping on each order.
  const onhand    = [560, 470, 600, 410, 560, 350, 540, 470, 600, 520, 470, 540];

  // Routine orders: scheduled/baseline, driven by the pre-season plan (small teal squares).
  const routine = [
    {i:0, u:onhand[0]},
    {i:2, u:onhand[2]},
    {i:6, u:onhand[6]},
    {i:8, u:onhand[8]}
  ];
  // Ad-hoc orders: reactive spikes triggered when in-season demand exceeds plan (amber dots).
  const adhoc = [
    {i:4, u:onhand[4]},
    {i:5, u:onhand[5]}
  ];

  const yTicks = [0, 250, 500, 750, 1000];

  const pathOf = (arr) => arr.map((v,i)=> (i===0?"M":"L") + PX(sx(i)) + " " + PX(sy(v))).join(" ");
  const dPre = pathOf(preseason);
  const dIn  = pathOf(inseason);
  const dInv = pathOf(onhand);

  // Light demand envelope fill under the in-season line.
  const inArea = "M" + PX(sx(0)) + " " + PX(y1) + " " +
    inseason.map((v,i)=> "L" + PX(sx(i)) + " " + PX(sy(v))).join(" ") +
    " L" + PX(sx(months.length-1)) + " " + PX(y1) + " Z";

  // Surge gap band: where in-season exceeds pre-season (drives the ad-hoc orders).
  const gapIdx = [3,4,5,6];
  let gapPts = gapIdx.map(i=> PX(sx(i)) + "," + PX(sy(inseason[i]))).join(" ") + " " +
    gapIdx.slice().reverse().map(i=> PX(sx(i)) + "," + PX(sy(preseason[i]))).join(" ");

  // Invisible per-month hover targets with value tooltips + a small dot that lights up.
  const ptsOf = (arr, color, label) => arr.map((v,i)=>
    '<g class="viz_vaccine-pt"><title>'+months[i]+' &#183; '+label+': '+v+' doses</title>'+
    '<circle cx="'+PX(sx(i))+'" cy="'+PX(sy(v))+'" r="9" fill="transparent"/>'+
    '<circle class="viz_vaccine-ptc" cx="'+PX(sx(i))+'" cy="'+PX(sy(v))+'" r="3.2" fill="'+color+'" stroke="#101010" stroke-width="1"/>'+
    '</g>').join('');

  let s = '';
  s += '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" style="width:100%;max-width:760px;height:auto;display:block" role="img" aria-label="Pre-season plus in-season forecasts driving routine and ad-hoc vaccine orders across a flu season. A steadier pre-season forecast line sets baseline routine stock while a reactive in-season forecast tracks the autumn-winter demand surge. An on-hand inventory line is replenished by scheduled routine orders shown as small teal squares and by reactive ad-hoc orders shown as amber dots that fire when in-season demand exceeds the pre-season plan. Pilot to full rollout cut stockouts by 34 percent.">';

  // defs: staggered entrance (<=1.6s), two calm ambient loops, JS-free hover states.
  // ALL motion (entrance, ambient, hover transitions) lives inside the reduced-motion media query;
  // the resting/reduced-motion state is fully drawn and hover state-changes still apply instantly.
  s += '<defs><style>'+
    '@keyframes viz_vaccineDraw{from{stroke-dashoffset:1600}to{stroke-dashoffset:0}}'+
    '@keyframes viz_vaccineFade{from{opacity:0}to{opacity:1}}'+
    '@keyframes viz_vaccineFadeL{from{opacity:0}to{opacity:.5}}'+
    '@keyframes viz_vaccineRise{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}'+
    '@keyframes viz_vaccinePop{from{opacity:0;transform:scale(0)}to{opacity:1;transform:scale(1)}}'+
    '@keyframes viz_vaccineHalo{0%,100%{opacity:.15}50%{opacity:.45}}'+
    '@keyframes viz_vaccineRing{0%{transform:scale(.5);opacity:.5}70%{transform:scale(2.4);opacity:0}100%{transform:scale(2.4);opacity:0}}'+
    '@media (prefers-reduced-motion: no-preference){'+
      '.viz_vaccine-t0{animation:viz_vaccineFade .45s ease-out both}'+
      '.viz_vaccine-ax{animation:viz_vaccineFade .5s ease-out .05s both}'+
      '.viz_vaccine-area{animation:viz_vaccineFade .7s ease-out .15s both}'+
      '.viz_vaccine-chip{animation:viz_vaccineRise .5s ease-out .15s both}'+
      '.viz_vaccine-lpre{stroke-dasharray:1600;animation:viz_vaccineDraw .8s ease-out .2s both}'+
      '.viz_vaccine-lin{stroke-dasharray:1600;animation:viz_vaccineDraw .8s ease-out .45s both}'+
      '.viz_vaccine-inv{animation:viz_vaccineFade .6s ease-out .7s both}'+
      '.viz_vaccine-mkw{transform-box:fill-box;transform-origin:center;animation:viz_vaccinePop .35s cubic-bezier(.2,1.4,.4,1) both}'+
      '.viz_vaccine-ldr{animation:viz_vaccineFadeL .5s ease-out 1s both}'+
      '.viz_vaccine-lg{animation:viz_vaccineFade .6s ease-out .95s both}'+
      '.viz_vaccine-note{animation:viz_vaccineFade .5s ease-out 1.05s both}'+
      '.viz_vaccine-ann{animation:viz_vaccineFade .5s ease-out 1.1s both}'+
      '.viz_vaccine-halo{animation:viz_vaccineHalo 4s ease-in-out 2s infinite}'+
      '.viz_vaccine-ring{transform-box:fill-box;transform-origin:center;animation:viz_vaccineRing 3.4s ease-out 2.1s infinite}'+
      '.viz_vaccine-ser{transition:opacity .2s}'+
      '.viz_vaccine-lf,.viz_vaccine-li{transition:stroke-width .2s}'+
      '.viz_vaccine-mk{transition:transform .18s ease-out}'+
      '.viz_vaccine-ptc{transition:opacity .15s}'+
    '}'+
    '.viz_vaccine-plot:has(.viz_vaccine-ser:hover) .viz_vaccine-ser{opacity:.35}'+
    '.viz_vaccine-plot:has(.viz_vaccine-ser:hover) .viz_vaccine-ser:hover{opacity:1}'+
    '.viz_vaccine-ser:hover .viz_vaccine-lf{stroke-width:3.3}'+
    '.viz_vaccine-ser:hover .viz_vaccine-li{stroke-width:2}'+
    '.viz_vaccine-mk{transform-box:fill-box;transform-origin:center;cursor:pointer}'+
    '.viz_vaccine-mk:hover{transform:scale(1.35)}'+
    '.viz_vaccine-pt{cursor:pointer}'+
    '.viz_vaccine-ptc{opacity:0}'+
    '.viz_vaccine-pt:hover .viz_vaccine-ptc{opacity:1}'+
    '</style></defs>';

  // panels
  s += '<rect x="0" y="0" width="'+W+'" height="'+H+'" rx="10" fill="#141414"/>';
  s += '<rect x="'+x0+'" y="'+y0+'" width="'+plotW+'" height="'+plotH+'" fill="#101010" stroke="#262626" stroke-width="1"/>';

  // title block
  s += '<g class="viz_vaccine-t0">';
  s += '<text x="16" y="28" font-family="Inter,sans-serif" font-size="13.5" font-weight="600" fill="#F0F0F0">Pre-season + in-season forecasts &#8594; routine &amp; ad-hoc orders</text>';
  s += '<text x="16" y="46" font-family="Inter,sans-serif" font-size="11" fill="#909090">Smart vaccine ordering across a flu season &#183; forecast tracks demand, orders replenish stock</text>';
  s += '</g>';

  // headline metric chip (amber, prominent) top-right, with a soft pulsing amber halo
  const chipW = 150, chipH = 40, chipX = W - padR - chipW, chipY = 12;
  s += '<g class="viz_vaccine-chip"><title>Pilot &#8594; full rollout cut stockouts by 34% vs. baseline</title>';
  s += '<rect x="'+chipX+'" y="'+chipY+'" width="'+chipW+'" height="'+chipH+'" rx="6" fill="rgba(13,115,119,0.12)" stroke="#262626"/>';
  s += '<rect class="viz_vaccine-halo" x="'+chipX+'" y="'+chipY+'" width="'+chipW+'" height="'+chipH+'" rx="6" fill="none" stroke="#E8A838" stroke-width="1" opacity="0.22"/>';
  s += '<text x="'+(chipX+12)+'" y="'+(chipY+28)+'" font-family="Inter,sans-serif" font-size="20" font-weight="600" fill="#E8A838">&#8722;34%</text>';
  s += '<text x="'+(chipX+70)+'" y="'+(chipY+18)+'" font-family="Inter,sans-serif" font-size="10" fill="#F0F0F0">stockouts</text>';
  s += '<text x="'+(chipX+70)+'" y="'+(chipY+31)+'" font-family="Inter,sans-serif" font-size="10" fill="#909090">vs. baseline</text>';
  s += '</g>';

  // gridlines + y ticks + x ticks + axis labels (fade in together)
  s += '<g class="viz_vaccine-ax">';
  for(const v of yTicks){
    const yy = sy(v);
    s += '<line x1="'+x0+'" y1="'+PX(yy)+'" x2="'+x1+'" y2="'+PX(yy)+'" stroke="#262626" stroke-width="1"/>';
    s += '<text x="'+(x0-8)+'" y="'+PX(yy+3.5)+'" text-anchor="end" font-family="Inter,sans-serif" font-size="10" fill="#707070">'+v+'</text>';
  }
  months.forEach((m,i)=>{
    s += '<text x="'+PX(sx(i))+'" y="'+(y1+17)+'" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" fill="#707070">'+m+'</text>';
  });
  s += '<text x="'+PX((x0+x1)/2)+'" y="'+(y1+34)+'" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" fill="#707070">flu season (months, peak fall/winter)</text>';
  s += '<text x="13" y="'+PX((y0+y1)/2)+'" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" fill="#707070" transform="rotate(-90 13 '+PX((y0+y1)/2)+')">doses (units)</text>';
  s += '</g>';

  // demand envelope fill + surge gap band (tooltips on both)
  s += '<g class="viz_vaccine-area">';
  s += '<path d="'+inArea+'" fill="rgba(13,115,119,0.12)"><title>In-season demand envelope (peak 920 doses in Dec)</title></path>';
  s += '<polygon points="'+gapPts+'" fill="rgba(13,115,119,0.2)"><title>Oct&#8211;Jan surge &#183; in-season demand exceeds the pre-season plan, triggers ad-hoc orders</title></polygon>';
  s += '</g>';

  // series layer: hovering any one series/marker set dims the siblings
  s += '<g class="viz_vaccine-plot">';

  // pre-season forecast line (steadier, darker teal) + per-month hover values
  s += '<g class="viz_vaccine-ser">';
  s += '<path class="viz_vaccine-lf viz_vaccine-lpre" d="'+dPre+'" fill="none" stroke="#0D7377" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><title>Pre-season forecast &#183; set early, steadier baseline (peak 640 doses in Dec)</title></path>';
  s += ptsOf(preseason, '#0D7377', 'pre-season forecast');
  s += '</g>';

  // in-season forecast line (reactive, teal-bright) + per-month hover values
  s += '<g class="viz_vaccine-ser">';
  s += '<path class="viz_vaccine-lf viz_vaccine-lin" d="'+dIn+'" fill="none" stroke="#14A8AD" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"><title>In-season forecast &#183; reactive, tracks the demand surge (peak 920 doses in Dec)</title></path>';
  s += ptsOf(inseason, '#14A8AD', 'in-season forecast');
  s += '</g>';

  // on-hand inventory line (muted dashed, replenished by orders) -- fades in so the 5 4 dash is preserved
  s += '<g class="viz_vaccine-ser">';
  s += '<path class="viz_vaccine-li viz_vaccine-inv" d="'+dInv+'" fill="none" stroke="#909090" stroke-width="1.4" stroke-dasharray="5 4" stroke-linejoin="round" stroke-linecap="round"><title>On-hand inventory &#183; drawn down by demand, replenished by each order</title></path>';
  s += ptsOf(onhand, '#909090', 'on-hand inventory');
  s += '</g>';

  // order markers (pop in last, month by month; hover raises them)
  s += '<g class="viz_vaccine-ser">';
  // routine order markers (small teal squares on the inventory line)
  for(const o of routine){
    const cx = sx(o.i), cy = sy(o.u);
    s += '<g class="viz_vaccine-mkw" style="animation-delay:'+PX(0.78 + o.i*0.06)+'s">';
    s += '<rect class="viz_vaccine-mk" x="'+PX(cx-4)+'" y="'+PX(cy-4)+'" width="8" height="8" rx="1" fill="#0D7377" stroke="#F0F0F0" stroke-width="1" opacity="0.95"><title>Routine order &#183; '+months[o.i]+', scheduled replenishment from the pre-season plan (restocks to '+o.u+' doses)</title></rect>';
    s += '</g>';
  }
  // ad-hoc order markers (amber dots, reactive) with leaders up to in-season demand + gentle sonar ring
  adhoc.forEach((o,k)=>{
    const cx = sx(o.i), cy = sy(o.u);
    s += '<line class="viz_vaccine-ldr" x1="'+PX(cx)+'" y1="'+PX(cy)+'" x2="'+PX(cx)+'" y2="'+PX(sy(inseason[o.i]))+'" stroke="#E8A838" stroke-width="1" stroke-dasharray="2 3" opacity="0.5"/>';
    s += '<g class="viz_vaccine-mkw" style="animation-delay:'+PX(0.78 + o.i*0.06)+'s">';
    s += '<circle class="viz_vaccine-ring" cx="'+PX(cx)+'" cy="'+PX(cy)+'" r="4.8" fill="none" stroke="#E8A838" stroke-width="1.2" opacity="0"'+(k===1?' style="animation-delay:2.9s"':'')+'/>';
    s += '<circle class="viz_vaccine-mk" cx="'+PX(cx)+'" cy="'+PX(cy)+'" r="4.8" fill="#E8A838" stroke="#101010" stroke-width="1.4"><title>Ad-hoc order &#183; '+months[o.i]+', reactive top-up: in-season demand ('+inseason[o.i]+' doses) exceeded the pre-season plan (restocks to '+o.u+' doses)</title></circle>';
    s += '</g>';
  });
  s += '</g>';

  s += '</g>'; // /viz_vaccine-plot

  // surge annotation near the peak
  s += '<text class="viz_vaccine-ann" x="'+PX(sx(5))+'" y="'+PX(sy(inseason[5])-9)+'" text-anchor="middle" font-family="Inter,sans-serif" font-size="9.5" fill="#E8A838">demand &gt; plan</text>';

  // note line (under axis, above legend)
  s += '<text class="viz_vaccine-note" x="16" y="'+(y1+52)+'" font-family="Inter,sans-serif" font-size="10" fill="#909090">reorder point per SKU per channel &#183; pilot &#8594; full rollout</text>';

  // ---- legend: two rows (forecasts | orders) ----
  const lgY1 = H - 34, lgY2 = H - 14;
  s += '<g class="viz_vaccine-lg">';
  let lx = 16;
  s += '<text x="'+lx+'" y="'+lgY1+'" font-family="Inter,sans-serif" font-size="10" fill="#707070">Forecasts</text>'; lx += 62;
  s += '<line x1="'+lx+'" y1="'+(lgY1-4)+'" x2="'+(lx+20)+'" y2="'+(lgY1-4)+'" stroke="#0D7377" stroke-width="2.6"/>';
  s += '<text x="'+(lx+26)+'" y="'+lgY1+'" font-family="Inter,sans-serif" font-size="11" fill="#909090">Pre-season (baseline)</text>'; lx += 160;
  s += '<line x1="'+lx+'" y1="'+(lgY1-4)+'" x2="'+(lx+20)+'" y2="'+(lgY1-4)+'" stroke="#14A8AD" stroke-width="2.6"/>';
  s += '<text x="'+(lx+26)+'" y="'+lgY1+'" font-family="Inter,sans-serif" font-size="11" fill="#909090">In-season (reactive)</text>'; lx += 152;
  s += '<line x1="'+lx+'" y1="'+(lgY1-4)+'" x2="'+(lx+20)+'" y2="'+(lgY1-4)+'" stroke="#909090" stroke-width="1.4" stroke-dasharray="5 4"/>';
  s += '<text x="'+(lx+26)+'" y="'+lgY1+'" font-family="Inter,sans-serif" font-size="11" fill="#909090">On-hand inventory</text>';

  let mx = 16;
  s += '<text x="'+mx+'" y="'+lgY2+'" font-family="Inter,sans-serif" font-size="10" fill="#707070">Orders</text>'; mx += 62;
  s += '<rect x="'+mx+'" y="'+(lgY2-8)+'" width="8" height="8" rx="1" fill="#0D7377" stroke="#F0F0F0" stroke-width="1"/>';
  s += '<text x="'+(mx+16)+'" y="'+lgY2+'" font-family="Inter,sans-serif" font-size="11" fill="#909090">Routine (scheduled)</text>'; mx += 156;
  s += '<circle cx="'+(mx+4)+'" cy="'+(lgY2-4)+'" r="4.8" fill="#E8A838" stroke="#101010" stroke-width="1.2"/>';
  s += '<text x="'+(mx+14)+'" y="'+lgY2+'" font-family="Inter,sans-serif" font-size="11" fill="#909090">Ad-hoc (reactive)</text>'; mx += 140;
  s += '<rect x="'+mx+'" y="'+(lgY2-9)+'" width="14" height="10" fill="rgba(13,115,119,0.2)"/>';
  s += '<text x="'+(mx+20)+'" y="'+lgY2+'" font-family="Inter,sans-serif" font-size="11" fill="#909090">demand &gt; plan</text>';
  s += '</g>';

  s += '</svg>';
  return s;
}

/* ==== patientCare ==== */
function viz_patientCare(){
  const W = 760;
  const rows = ["Dermatology","Allergy","ENT","Pulmonology","Oncology","Rare Disease","Gastroenterology","Immunology"];
  const cols = ["New Patient Prediction","Next Best Action","Smart Alerts","Customer Journey","Next Best Content","HCP Targeting","Competitive Launch Readiness","Patient Support","OCCP"];
  // delivery-coverage matrix, values 2..4 (most cells well covered = consistent delivery). value 5 = flagship (amber), exactly 5 cells.
  const m = [
    [5,3,4,3,3,4,3,3,3],
    [4,3,3,3,4,3,3,3,2],
    [3,3,3,4,3,3,2,3,3],
    [3,4,3,3,3,5,3,2,3],
    [4,3,3,3,3,3,4,3,5],
    [3,2,4,3,3,3,3,4,3],
    [3,3,3,3,5,3,2,3,3],
    [4,3,3,3,3,4,3,5,3]
  ];
  // teal fill ramp by coverage
  const tealFill = (v)=>{
    if(v<=1) return "rgba(13,115,119,0.12)";
    if(v===2) return "rgba(13,115,119,0.2)";
    if(v===3) return "rgba(13,115,119,0.35)";
    return "#0D7377"; // v===4 strongest teal
  };
  const tealStroke = (v)=> v>=4 ? "#14A8AD" : "#262626";
  // layout
  const padL = 16, padT = 16;
  const labelW = 116;             // left row-label column (fits "Gastroenterology")
  const topLabelH = 112;          // rotated column labels (clears "Competitive Launch Readiness")
  const titleSub = 44;            // title + subtitle vertical space
  const gridX = padL + labelW;
  const gridTop = padT + titleSub + topLabelH;
  const sideW = 176;              // right metric block
  const sideGap = 18;
  const gridRight = W - padL - sideW - sideGap;
  const gridW = gridRight - gridX;
  const nCols = cols.length, nRows = rows.length;
  const gap = 4;
  const cellW = (gridW - gap*(nCols-1)) / nCols;
  const cellH = 23;
  const gridH = cellH*nRows + gap*(nRows-1);
  const H = gridTop + gridH + 36;
  const P = "viz_patientCare";
  const sweepD = (gridW + 38).toFixed(0);

  let s = "";
  s += `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" style="width:100%;max-width:760px;height:auto;display:block" role="img" aria-label="Patient-care portfolio coverage matrix: 8 therapy indications by 9 use cases, shaded teal by delivery coverage with five amber flagship cells, alongside a side metric block showing about 120 million dollars profit impact across 12 use cases delivered and 8 indications">`;

  // style: staggered entrance build, gentle grid scanline + amber headline glow (ambient),
  // hover raise/brighten + dim-siblings on the grid, tooltips everywhere (resting state fully complete)
  s += `<style>`
     + `.${P}-cell{cursor:default;transform-box:fill-box;transform-origin:center;transition:transform .18s ease,opacity .25s ease,stroke .18s ease,stroke-width .18s ease}`
     + `.${P}-cell:hover{stroke:#14A8AD;stroke-width:1.5;transform:scale(1.1)}`
     + `.${P}-grid:hover .${P}-cell{opacity:.5}`
     + `.${P}-grid:hover .${P}-cell:hover{opacity:1}`
     + `.${P}-flag{cursor:pointer;filter:drop-shadow(0 0 3px rgba(232,168,56,.35))}`
     + `.${P}-flag:hover{stroke:#E8A838;stroke-width:1.5;filter:drop-shadow(0 0 8px rgba(232,168,56,.6))}`
     + `.${P}-dot{pointer-events:none;transform-box:fill-box;transform-origin:center}`
     + `.${P}-hd{filter:drop-shadow(0 0 5px rgba(232,168,56,.25))}`
     + `.${P}-leg{opacity:.85;transition:opacity .2s ease}`
     + `.${P}-leg:hover{opacity:1}`
     + `.${P}-scan{opacity:0;pointer-events:none}`
     + `@media (prefers-reduced-motion: no-preference){`
     + `.${P}-cell,.${P}-dot{animation:${P}-pop .4s ease-out backwards}`
     + `@keyframes ${P}-pop{from{opacity:0;transform:scale(.55)}to{opacity:1;transform:scale(1)}}`
     + `.${P}-fade{animation:${P}-fadein .45s ease-out backwards}`
     + `@keyframes ${P}-fadein{from{opacity:0}to{opacity:1}}`
     + `.${P}-rise{animation:${P}-riseup .45s ease-out backwards}`
     + `@keyframes ${P}-riseup{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`
     + `.${P}-slide{animation:${P}-slidein .5s ease-out .55s backwards}`
     + `@keyframes ${P}-slidein{from{opacity:0;transform:translateX(12px)}to{opacity:1;transform:none}}`
     + `.${P}-rowlab{animation:${P}-rowin .4s ease-out backwards}`
     + `@keyframes ${P}-rowin{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:none}}`
     + `.${P}-bar{transform-box:fill-box;transform-origin:50% 0;animation:${P}-grow .6s ease-out .75s backwards}`
     + `@keyframes ${P}-grow{from{transform:scaleY(0)}to{transform:scaleY(1)}}`
     + `.${P}-hd{animation:${P}-riseup .45s ease-out .85s backwards,${P}-glow 3.6s ease-in-out 1.8s infinite}`
     + `@keyframes ${P}-glow{0%,100%{filter:drop-shadow(0 0 4px rgba(232,168,56,.2))}50%{filter:drop-shadow(0 0 9px rgba(232,168,56,.5))}}`
     + `.${P}-scan{animation:${P}-sweep 9s linear 2.4s infinite}`
     + `@keyframes ${P}-sweep{0%{transform:translateX(0);opacity:0}7%{opacity:1}80%{opacity:1}92%{transform:translateX(${sweepD}px);opacity:0}100%{transform:translateX(${sweepD}px);opacity:0}}`
     + `}`
     + `</style>`;

  // background panel
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#141414"/>`;
  s += `<rect x="${padL-6}" y="${padT-6}" width="${W-2*padL+12}" height="${H-2*padT+12}" rx="8" fill="#1A1A1A" stroke="#262626"/>`;

  // clip for the ambient scanline (kept inside the grid area)
  s += `<clipPath id="${P}_clip"><rect x="${gridX}" y="${gridTop}" width="${gridW.toFixed(1)}" height="${gridH}"/></clipPath>`;

  // title + subtitle
  s += `<text class="${P}-rise" style="animation-delay:0s" x="${padL+2}" y="${padT+14}" font-family="Inter,sans-serif" font-size="13.5" font-weight="600" fill="#F0F0F0">Patient-care portfolio: 8 indications x 9 use cases</text>`;
  s += `<text class="${P}-rise" style="animation-delay:.08s" x="${padL+2}" y="${padT+31}" font-family="Inter,sans-serif" font-size="11" fill="#909090">Delivery coverage across the patient-care use-case grid</text>`;

  // rotated column labels (anchored at start, rotate -42deg so long labels clear the title and each other)
  for(let c=0;c<nCols;c++){
    const cx = gridX + c*(cellW+gap) + cellW/2;
    const cy = gridTop - 9;
    s += `<text class="${P}-fade" style="animation-delay:${(0.1+c*0.03).toFixed(2)}s" transform="translate(${cx.toFixed(1)} ${cy}) rotate(-42)" font-family="Inter,sans-serif" font-size="10" fill="#909090" text-anchor="start">${cols[c]}</text>`;
  }

  // row labels (staggered slide-in from the left)
  for(let r=0;r<nRows;r++){
    const ry = gridTop + r*(cellH+gap);
    s += `<text class="${P}-rowlab" style="animation-delay:${(0.15+r*0.045).toFixed(2)}s" x="${gridX-10}" y="${(ry+cellH/2+3.5).toFixed(1)}" font-family="Inter,sans-serif" font-size="11" fill="#F0F0F0" text-anchor="end">${rows[r]}</text>`;
  }

  // cells (diagonal-wave pop-in; hover raises the cell and dims siblings; flagship cells pulse their dot on click)
  s += `<g class="${P}-grid">`;
  let flagIdx = 0;
  for(let r=0;r<nRows;r++){
    const ry = gridTop + r*(cellH+gap);
    for(let c=0;c<nCols;c++){
      const cx = gridX + c*(cellW+gap);
      const v = m[r][c];
      const flag = v===5;
      const fill = flag ? "#E8A838" : tealFill(v);
      const stroke = flag ? "#E8A838" : tealStroke(v);
      const cls = flag ? `${P}-cell ${P}-flag` : `${P}-cell`;
      const qLabel = flag ? "flagship" : (v>=4?"strong":v===3?"consistent":v===2?"developing":"early");
      const d = (0.2 + r*0.045 + c*0.028).toFixed(2);
      const fid = flag ? `${P}_f${flagIdx}` : "";
      s += `<rect class="${cls}"${flag?` id="${fid}"`:``} x="${cx.toFixed(1)}" y="${ry.toFixed(1)}" width="${cellW.toFixed(1)}" height="${cellH}" rx="3" fill="${fill}" stroke="${stroke}" stroke-width="${flag?1.2:0.75}" style="animation-delay:${d}s">`
         + `<title>${rows[r]} &#183; ${cols[c]}, ${qLabel} delivery</title>`
         + `</rect>`;
      if(flag){
        s += `<circle class="${P}-dot" style="animation-delay:${(1.0+flagIdx*0.05).toFixed(2)}s" cx="${(cx+cellW/2).toFixed(1)}" cy="${(ry+cellH/2).toFixed(1)}" r="2.4" fill="#1A1A1A">`
           + `<animate attributeName="r" values="2.4;5.4;2.4" dur="0.5s" begin="${fid}.click"/>`
           + `</circle>`;
        flagIdx++;
      }
    }
  }
  s += `</g>`;

  // ambient scanline drifting across the grid (clipped, non-interactive, hidden at rest)
  s += `<g clip-path="url(#${P}_clip)" pointer-events="none">`
     + `<g class="${P}-scan">`
     + `<rect x="${gridX-34}" y="${gridTop}" width="30" height="${gridH}" fill="rgba(20,168,173,0.05)"/>`
     + `<rect x="${gridX-5.5}" y="${gridTop}" width="1.5" height="${gridH}" fill="rgba(20,168,173,0.3)"/>`
     + `</g></g>`;

  // legend (bottom-left under grid)
  const legY = gridTop + gridH + 22;
  const legItems = [
    {f:"rgba(13,115,119,0.2)",t:"developing"},
    {f:"rgba(13,115,119,0.35)",t:"consistent"},
    {f:"#0D7377",t:"strong"},
    {f:"#E8A838",t:"flagship"}
  ];
  let lx = gridX-10;
  for(let i=0;i<legItems.length;i++){
    s += `<g class="${P}-leg ${P}-fade" style="animation-delay:${(0.95+i*0.05).toFixed(2)}s"><title>${legItems[i].t} delivery coverage</title>`;
    s += `<rect x="${lx}" y="${legY-9}" width="12" height="12" rx="2" fill="${legItems[i].f}" stroke="#262626" stroke-width="0.75"/>`;
    s += `<text x="${lx+17}" y="${legY+1}" font-family="Inter,sans-serif" font-size="10" fill="#707070">${legItems[i].t}</text>`;
    s += `</g>`;
    lx += 17 + legItems[i].t.length*5.6 + 18;
  }

  // ===== side metric block (amber accent) =====
  const sx = gridRight + sideGap;
  const sy = gridTop;
  const sH = gridH;
  s += `<g class="${P}-slide">`;
  s += `<rect x="${sx}" y="${sy.toFixed(1)}" width="${sideW}" height="${sH.toFixed(1)}" rx="6" fill="#101010" stroke="#262626"/>`;
  s += `<rect class="${P}-bar" x="${sx}" y="${sy.toFixed(1)}" width="3" height="${sH.toFixed(1)}" rx="1.5" fill="#E8A838"/>`;

  s += `<text class="${P}-fade" style="animation-delay:.7s" x="${sx+16}" y="${(sy+22).toFixed(1)}" font-family="Inter,sans-serif" font-size="11" fill="#909090">Business impact</text>`;
  s += `<g><title>~$2B delivered across portfolio</title>`;
  s += `<text class="${P}-hd" x="${sx+16}" y="${(sy+52).toFixed(1)}" font-family="Inter,sans-serif" font-size="30" font-weight="600" fill="#E8A838">~$2B</text>`;
  s += `<text class="${P}-fade" style="animation-delay:.95s" x="${sx+16}" y="${(sy+69).toFixed(1)}" font-family="Inter,sans-serif" font-size="10" fill="#707070">delivered across portfolio</text>`;
  s += `</g>`;

  // divider
  s += `<line class="${P}-fade" style="animation-delay:.9s" x1="${sx+16}" y1="${(sy+86).toFixed(1)}" x2="${sx+sideW-16}" y2="${(sy+86).toFixed(1)}" stroke="#262626"/>`;

  const stats = [
    {n:"12", l:"use cases delivered"},
    {n:"8", l:"indications"}
  ];
  let syy = sy+114;
  for(let i=0;i<stats.length;i++){
    s += `<g class="${P}-rise" style="animation-delay:${(0.95+i*0.12).toFixed(2)}s"><title>${stats[i].n} ${stats[i].l}</title>`;
    s += `<text x="${sx+16}" y="${syy.toFixed(1)}" font-family="Inter,sans-serif" font-size="22" font-weight="600" fill="#F0F0F0">${stats[i].n}</text>`;
    s += `<text x="${sx+50}" y="${syy.toFixed(1)}" font-family="Inter,sans-serif" font-size="11" fill="#909090">${stats[i].l}</text>`;
    s += `</g>`;
    syy += 32;
  }

  // small footer note inside block
  s += `<g class="${P}-rise" style="animation-delay:1.15s"><title>5 flagship cells</title>`;
  s += `<text x="${sx+16}" y="${(sy+sH-14).toFixed(1)}" font-family="Inter,sans-serif" font-size="10" fill="#707070">5 flagship cells</text>`;
  s += `<rect x="${sx+sideW-26}" y="${(sy+sH-23).toFixed(1)}" width="10" height="10" rx="2" fill="#E8A838"/>`;
  s += `</g>`;
  s += `</g>`;

  s += `</svg>`;
  return s;
}

/* ==== impactDashboard ==== */
function viz_impactDashboard(){
  const W = 760, H = 252;
  const teal = "#0D7377", tealBright = "#14A8AD", amber = "#E8A838";
  const text = "#F0F0F0", muted = "#909090";
  const stroke = "#262626";
  const fill12 = "rgba(13,115,119,0.12)", fill20 = "rgba(13,115,119,0.2)";

  const pad = 16;
  const titleH = 48;
  const cols = 3, rows = 2;
  const gridX = pad, gridY = titleH;
  const gridW = W - pad * 2;
  const gridH = H - titleH - pad;
  const cellW = gridW / cols;
  const cellH = gridH / rows;

  const tiles = [
    { value: "$2B+", label: "Client value influenced", type: "ring", ratio: 1.0, hero: true },
    { value: "700+", label: "Practitioners trained", type: "bars", bars: [0.35, 0.55, 0.72, 0.9, 1.0] },
    { value: "$50M+", label: "New firm revenue", type: "bars", bars: [0.45, 0.62, 0.8, 1.0] },
    { value: "22%", label: "Fewer circuit faults", type: "ring", ratio: 0.22 },
    { value: "25%", label: "Less downtime", type: "ring", ratio: 0.25 },
    { value: "72%", label: "Prediction precision", type: "spark", points: [0.2, 0.32, 0.28, 0.5, 0.62, 0.58, 0.78, 0.85, 0.72] }
  ];

  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const parts = [];

  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" style="width:100%;max-width:760px;height:auto;display:block" role="img" aria-label="Impact, by the numbers: 2 billion dollars plus in client value influenced, 700 plus practitioners trained, 50 million dollars plus new firm revenue, 22 percent fewer circuit faults, 25 percent less downtime, 72 percent prediction precision.">`);

  parts.push(`<rect x="0" y="0" width="${W}" height="${H}" rx="10" fill="#141414"/>`);
  parts.push(`<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="10" fill="none" stroke="${stroke}"/>`);

  parts.push(`<text x="${pad}" y="27" font-family="Inter,sans-serif" font-size="13.5" font-weight="600" fill="${text}">Impact, by the numbers</text>`);
  parts.push(`<text x="${pad}" y="42" font-family="Inter,sans-serif" font-size="11" fill="${muted}">Outcomes delivered across engagements</text>`);
  parts.push(`<line x1="${pad}" y1="${titleH - 0.5}" x2="${W - pad}" y2="${titleH - 0.5}" stroke="${stroke}"/>`);

  for (let c = 1; c < cols; c++) {
    const x = gridX + cellW * c;
    parts.push(`<line x1="${x}" y1="${gridY + 10}" x2="${x}" y2="${gridY + gridH - 10}" stroke="${stroke}"/>`);
  }
  const midY = gridY + cellH;
  parts.push(`<line x1="${gridX + 6}" y1="${midY}" x2="${W - pad - 6}" y2="${midY}" stroke="${stroke}"/>`);

  tiles.forEach((t, i) => {
    const r = Math.floor(i / cols);
    const c = i % cols;
    const cx = gridX + cellW * c + cellW / 2;
    const cyTop = gridY + cellH * r;
    const gTop = cyTop + 8;

    const valY = cyTop + cellH - 22;
    const labY = cyTop + cellH - 7;
    const valColor = t.hero ? amber : text;

    parts.push(`<g font-family="Inter,sans-serif"><title>${esc(t.value)}, ${esc(t.label)}</title>`);

    if (t.type === "ring") {
      const rad = 19;
      const sw = 6;
      const circ = 2 * Math.PI * rad;
      const ringColor = t.hero ? amber : tealBright;
      const ringCy = gTop + rad;
      parts.push(`<circle cx="${cx}" cy="${ringCy}" r="${rad}" fill="none" stroke="${fill20}" stroke-width="${sw}"/>`);
      const dashFull = (t.ratio * circ).toFixed(2);
      const gap = (circ - t.ratio * circ).toFixed(2);
      parts.push(`<circle cx="${cx}" cy="${ringCy}" r="${rad}" fill="none" stroke="${ringColor}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${dashFull} ${gap}" transform="rotate(-90 ${cx} ${ringCy})">`);
      parts.push(`<animate attributeName="stroke-dasharray" from="0 ${circ.toFixed(2)}" to="${dashFull} ${gap}" dur="1.1s" begin="${(0.15 * i).toFixed(2)}s" fill="freeze" calcMode="spline" keySplines="0.4 0 0.2 1"/></circle>`);
      parts.push(`<text x="${cx}" y="${ringCy + 3.5}" text-anchor="middle" font-size="10" fill="${muted}">${esc(t.value)}</text>`);
    } else if (t.type === "bars") {
      const n = t.bars.length;
      const totalW = 60;
      const bw = totalW / (n * 1.6);
      const gapW = (totalW - bw * n) / (n - 1);
      const maxH = 34;
      const baseY = gTop + 36;
      const startX = cx - totalW / 2;
      for (let b = 0; b < n; b++) {
        const bx = startX + b * (bw + gapW);
        const bh = (t.bars[b] * maxH).toFixed(2);
        const by = baseY - bh;
        const col = b === n - 1 ? tealBright : teal;
        parts.push(`<rect x="${bx.toFixed(2)}" y="${by}" width="${bw.toFixed(2)}" height="${bh}" rx="1.5" fill="${col}">`);
        parts.push(`<animate attributeName="height" from="0" to="${bh}" dur="0.8s" begin="${(0.12 * i + 0.07 * b).toFixed(2)}s" fill="freeze" calcMode="spline" keySplines="0.4 0 0.2 1"/>`);
        parts.push(`<animate attributeName="y" from="${baseY}" to="${by}" dur="0.8s" begin="${(0.12 * i + 0.07 * b).toFixed(2)}s" fill="freeze" calcMode="spline" keySplines="0.4 0 0.2 1"/></rect>`);
      }
      parts.push(`<line x1="${(startX - 3).toFixed(2)}" y1="${baseY + 1}" x2="${(startX + totalW + 3).toFixed(2)}" y2="${baseY + 1}" stroke="${stroke}"/>`);
    } else if (t.type === "spark") {
      const n = t.points.length;
      const totalW = 66;
      const maxH = 34;
      const baseY = gTop + 36;
      const startX = cx - totalW / 2;
      const step = totalW / (n - 1);
      let d = "";
      const coords = [];
      for (let p = 0; p < n; p++) {
        const px = startX + p * step;
        const py = baseY - t.points[p] * maxH;
        coords.push([px, py]);
        d += (p === 0 ? "M" : "L") + px.toFixed(2) + " " + py.toFixed(2) + " ";
      }
      const last = coords[coords.length - 1];
      const area = d + `L${(startX + totalW).toFixed(2)} ${baseY} L${startX.toFixed(2)} ${baseY} Z`;
      parts.push(`<path d="${area}" fill="${fill12}" stroke="none"/>`);
      const lineLen = 260;
      parts.push(`<path d="${d.trim()}" fill="none" stroke="${tealBright}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${lineLen}" stroke-dashoffset="0">`);
      parts.push(`<animate attributeName="stroke-dashoffset" from="${lineLen}" to="0" dur="1.1s" begin="${(0.15 * i).toFixed(2)}s" fill="freeze" calcMode="spline" keySplines="0.4 0 0.2 1"/></path>`);
      parts.push(`<circle cx="${last[0].toFixed(2)}" cy="${last[1].toFixed(2)}" r="3" fill="${tealBright}"><animate attributeName="opacity" from="0" to="1" dur="0.3s" begin="${(0.15 * i + 0.9).toFixed(2)}s" fill="freeze"/></circle>`);
      parts.push(`<line x1="${startX.toFixed(2)}" y1="${baseY + 1}" x2="${(startX + totalW).toFixed(2)}" y2="${baseY + 1}" stroke="${stroke}"/>`);
    }

    parts.push(`<text x="${cx}" y="${valY}" text-anchor="middle" font-size="25" font-weight="600" fill="${valColor}" letter-spacing="-0.5">${esc(t.value)}</text>`);
    parts.push(`<text x="${cx}" y="${labY}" text-anchor="middle" font-size="11" fill="${muted}">${esc(t.label)}</text>`);

    parts.push(`</g>`);
  });

  parts.push(`</svg>`);

  return parts.join("");
}

/* ==== skillsRadar ==== */
function viz_skillsRadar(){
  const W=460,H=366,cx=230,cy=204,R=112;
  const axes=[
    {k:"Causal Inference",v:0.95},
    {k:"Forecasting",v:0.92},
    {k:"Deep Learning",v:0.90},
    {k:"NLP",v:0.86},
    {k:"Optimization",v:0.82},
    {k:"Explainability",v:0.90},
    {k:"Leadership",v:0.94}
  ];
  const n=axes.length;
  const ang=i=>(-90+i*360/n)*Math.PI/180;
  const PX=x=>Math.round(x*100)/100;
  const pt=(i,r)=>[PX(cx+r*Math.cos(ang(i))),PX(cy+r*Math.sin(ang(i)))];
  let rings="";
  [0.25,0.5,0.75,1].forEach(level=>{
    let p="";
    for(let i=0;i<n;i++){const a=pt(i,R*level);p+=(i?"L":"M")+a[0]+" "+a[1]+" ";}
    rings+=`<path d="${p}Z" fill="none" stroke="#262626" stroke-width="1"/>`;
  });
  let spokes="";
  for(let i=0;i<n;i++){const a=pt(i,R);spokes+=`<line x1="${cx}" y1="${cy}" x2="${a[0]}" y2="${a[1]}" stroke="#262626" stroke-width="1"/>`;}
  let poly="",dots="";
  for(let i=0;i<n;i++){const a=pt(i,R*axes[i].v);poly+=(i?"L":"M")+a[0]+" "+a[1]+" ";dots+=`<circle cx="${a[0]}" cy="${a[1]}" r="3.2" fill="#14A8AD"/>`;}
  poly+="Z";
  let labels="";
  for(let i=0;i<n;i++){
    const a=ang(i),co=Math.cos(a),si=Math.sin(a);
    const lx=PX(cx+(R+16)*co),ly=PX(cy+(R+16)*si);
    const anchor=co>0.25?"start":(co<-0.25?"end":"middle");
    const dy=si>0.4?12:(si<-0.4?-2:4);
    labels+=`<text x="${lx}" y="${ly+dy}" text-anchor="${anchor}" font-family="Inter,sans-serif" font-size="12" fill="#C8C8C8">${axes[i].k}</text>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${W}px;height:auto;display:block" role="img" aria-label="Capability radar across seven dimensions: causal inference, forecasting, deep learning, NLP, optimization, explainability and leadership, all rated high.">
  <style>@keyframes viz_skillsRadar_in{from{transform:scale(0.15);opacity:0}to{transform:scale(1);opacity:1}}
  @media (prefers-reduced-motion: no-preference){.viz_skillsRadar_poly{transform-box:fill-box;transform-origin:${cx}px ${cy}px;animation:viz_skillsRadar_in .9s cubic-bezier(.22,1,.36,1) forwards}}</style>
  <rect x="0" y="0" width="${W}" height="${H}" fill="#1A1A1A"/>
  <text x="18" y="28" font-family="Inter,sans-serif" font-size="14" font-weight="600" fill="#F0F0F0">Capability profile</text>
  <text x="18" y="46" font-family="Inter,sans-serif" font-size="11" fill="#909090">Proficiency across seven dimensions</text>
  ${rings}${spokes}
  <g class="viz_skillsRadar_poly"><path d="${poly}" fill="rgba(20,168,173,0.22)" stroke="#14A8AD" stroke-width="2" stroke-linejoin="round"/>${dots}</g>
  ${labels}
</svg>`;
}

function viz_domainDonut(){
  const W=520,H=300,cx=120,cy=166,r=76,sw=26;
  const circ=2*Math.PI*r;
  const PX=x=>Math.round(x*100)/100;
  const segs=[
    {k:"Healthcare & Life Sciences",v:30,c:"#E8A838"},
    {k:"CPG & Retail",v:22,c:"#14A8AD"},
    {k:"Energy & Utilities",v:20,c:"#0D7377"},
    {k:"Manufacturing",v:16,c:"#2f8f86"},
    {k:"Financial Planning",v:12,c:"#5cb0a8"}
  ];
  let arcs="",acc=0;
  segs.forEach(s=>{
    const dash=PX(s.v/100*circ);
    arcs+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.c}" stroke-width="${sw}" stroke-dasharray="${dash} ${PX(circ-dash)}" stroke-dashoffset="${PX(-acc/100*circ)}" transform="rotate(-90 ${cx} ${cy})"><title>${s.k}: ${s.v}%</title></circle>`;
    acc+=s.v;
  });
  let legend="",lx=242,ly0=94,step=33;
  segs.forEach((s,i)=>{
    const y=ly0+i*step;
    legend+=`<rect x="${lx}" y="${y-12}" width="14" height="14" rx="3" fill="${s.c}"/>`;
    legend+=`<text x="${lx+22}" y="${y}" font-family="Inter,sans-serif" font-size="13" fill="#D0D0D0">${s.k}</text>`;
    legend+=`<text x="${W-18}" y="${y}" text-anchor="end" font-family="Inter,sans-serif" font-size="13" font-weight="600" fill="${i===0?'#E8A838':'#909090'}">${s.v}%</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${W}px;height:auto;display:block" role="img" aria-label="Domain coverage: Healthcare and Life Sciences 30 percent, CPG and Retail 22 percent, Energy and Utilities 20 percent, Manufacturing 16 percent, Financial Planning 12 percent.">
  <style>@keyframes viz_domainDonut_in{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:scale(1)}}
  @media (prefers-reduced-motion: no-preference){.viz_domainDonut_ring{transform-box:fill-box;transform-origin:${cx}px ${cy}px;animation:viz_domainDonut_in .8s cubic-bezier(.22,1,.36,1) forwards}}</style>
  <rect x="0" y="0" width="${W}" height="${H}" fill="#1A1A1A"/>
  <text x="18" y="28" font-family="Inter,sans-serif" font-size="14" font-weight="600" fill="#F0F0F0">Where the work lands</text>
  <text x="18" y="46" font-family="Inter,sans-serif" font-size="11" fill="#909090">Engagements by industry</text>
  <g class="viz_domainDonut_ring">${arcs}</g>
  <text x="${cx}" y="${cy-2}" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="700" fill="#F0F0F0">Domains</text>
  <text x="${cx}" y="${cy+16}" text-anchor="middle" font-family="Inter,sans-serif" font-size="10.5" fill="#909090">5 industries</text>
  ${legend}
</svg>`;
}

/* ==== tradeCompliance ==== */
function viz_tradeCompliance(){
  const NS='viz_tradeCompliance';
  const W=760,H=560;
  const T='#14A8AD',A='#E8A838',R=v=>Math.round(v*100)/100;
  const txt=(x,y,t,o={})=>`<text x="${x}" y="${y}" ${o.anchor?`text-anchor="${o.anchor}" `:''}font-family="Inter,sans-serif" font-size="${o.size||11}" ${o.weight?`font-weight="${o.weight}" `:''}fill="${o.fill||'#C8C8C8'}">${t}</text>`;
  const panel=(x,y,w,h,label)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="#202020" stroke="#2a2a2a"/>`+txt(x+16,y+24,label,{size:10,weight:600,fill:T});
  let s='';

  // ---------- Panel 1: read the product -> codes ----------
  s+=panel(20,66,350,230,'1 &#183; READ THE PRODUCT, ASSIGN THE CODE');
  const docIcon=(x,y,label,c)=>`<g class="${NS}_n"><path d="M${x} ${y} h18 l8 8 v26 h-26 z" fill="rgba(20,168,173,0.10)" stroke="${c}" stroke-width="1.6"/><path d="M${x+18} ${y} v8 h8" fill="none" stroke="${c}" stroke-width="1.6"/><line x1="${x+5}" y1="${y+18}" x2="${x+21}" y2="${y+18}" stroke="${c}"/><line x1="${x+5}" y1="${y+25}" x2="${x+21}" y2="${y+25}" stroke="${c}"/><line x1="${x+5}" y1="${y+32}" x2="${x+15}" y2="${y+32}" stroke="${c}"/></g>`+txt(x+13,y+54,label,{anchor:'middle',size:9.5,fill:'#A8A8A8'});
  s+=docIcon(38,100,'BOMs',T)+docIcon(38,166,'Product docs',T);
  // globe
  s+=`<g class="${NS}_n"><circle cx="51" cy="258" r="14" fill="rgba(232,168,56,0.08)" stroke="${A}" stroke-width="1.6"/><ellipse cx="51" cy="258" rx="6" ry="14" fill="none" stroke="${A}"/><line x1="37" y1="258" x2="65" y2="258" stroke="${A}"/></g>`+txt(51,284,'Web sources',{anchor:'middle',size:9.5,fill:'#A8A8A8'});
  // classifier net
  const L=[[130,[132,176,220]],[178,[118,160,196,238]],[226,[176]]];
  L[0][1].forEach(a=>L[1][1].forEach(b=>{s+=`<line x1="130" y1="${a}" x2="178" y2="${b}" stroke="rgba(20,168,173,0.35)"/>`;}));
  L[1][1].forEach(a=>L[2][1].forEach(b=>{s+=`<line x1="178" y1="${a}" x2="226" y2="${b}" stroke="rgba(20,168,173,0.35)"/>`;}));
  L.forEach((l,li)=>l[1].forEach((y,i)=>{s+=`<circle class="${NS}_pulse" style="animation-delay:${(li*.3+i*.15).toFixed(2)}s" cx="${l[0]}" cy="${y}" r="${li===2?9:6}" fill="${li===2?'rgba(232,168,56,0.9)':'rgba(20,168,173,0.85)'}"/>`;}));
  [[90,122],[90,182],[90,258]].forEach(p=>{s+=`<path d="M${p[0]} ${p[1]+14} C 105 ${p[1]+14}, 112 176, 124 176" fill="none" stroke="rgba(20,168,173,0.45)" stroke-dasharray="3 4"/>`;});
  s+=txt(178,268,'Supervised +',{anchor:'middle',size:9.5,fill:'#A8A8A8'})+txt(178,280,'semi-supervised',{anchor:'middle',size:9.5,fill:'#A8A8A8'});
  // code tags
  const tag=(y,label,fill)=>`<g class="${NS}_n" style="animation-delay:.4s"><rect x="262" y="${y}" width="92" height="30" rx="15" fill="rgba(13,115,119,0.18)" stroke="${T}" stroke-width="1.5"/>${txt(276,y+19,label,{size:11,weight:700,fill:'#F0F0F0'})}${txt(318,y+19,'&#183; &#183; &#183; &#183; &#183;',{size:11,fill:A})}</g><rect x="262" y="${y+36}" width="92" height="5" rx="2.5" fill="#2a2a2a"/><rect class="${NS}_meter" x="262" y="${y+36}" width="${fill}" height="5" rx="2.5" fill="${T}"/>`;
  s+=tag(132,'ECCN',82)+tag(198,'HTS',76);
  s+=txt(308,266,'confidence meter',{anchor:'middle',size:9,fill:'#707070'});
  s+=line(228,176,258,150)+line(228,176,258,213);
  function line(x1,y1,x2,y2){return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(20,168,173,0.6)" stroke-width="1.4"/>`;}

  // ---------- Panel 2: screening network ----------
  s+=panel(390,66,350,230,'2 &#183; SCREEN THE PARTIES');
  const N={sup:[565,200],par:[565,122],s1:[484,214],s2:[646,214],s3:[565,250],m:[486,140],c1:[430,258],c2:[700,262],c3:[690,150]};
  const edge=(a,b,c,w,d)=>`<line x1="${N[a][0]}" y1="${N[a][1]}" x2="${N[b][0]}" y2="${N[b][1]}" stroke="${c}" stroke-width="${w||1.5}"${d?` stroke-dasharray="${d}"`:''}/>`;
  s+=edge('par','sup','rgba(20,168,173,0.6)')+edge('sup','s1','rgba(20,168,173,0.6)')+edge('sup','s2',A,2.4)+edge('sup','s3','rgba(20,168,173,0.6)')+edge('par','m','rgba(255,255,255,0.35)',1.3,'3 4')+edge('s1','c1','rgba(20,168,173,0.5)')+edge('s2','c2',A,2.4)+edge('par','c3',A,2.4);
  const node=(k,r,fill,stroke,label,dy)=>`<circle cx="${N[k][0]}" cy="${N[k][1]}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`+(label?txt(N[k][0],N[k][1]+dy,label,{anchor:'middle',size:9.5,fill:'#B8B8B8'}):'');
  s+=`<circle class="${NS}_glow" cx="${N.s2[0]}" cy="${N.s2[1]}" r="20" fill="rgba(232,168,56,0.18)"/>`;
  s+=node('par',15,'rgba(20,168,173,0.2)',T,'Parent company',-22)+node('sup',18,'rgba(20,168,173,0.3)',T,'Supplier',32)+node('s1',10,'rgba(20,168,173,0.2)',T,'Subsidiary',24)+node('s2',11,'rgba(232,168,56,0.3)',A,'Subsidiary',25)+node('s3',10,'rgba(20,168,173,0.2)',T,'Subsidiary',24);
  // missing info node
  s+=`<circle class="${NS}_dash" cx="${N.m[0]}" cy="${N.m[1]}" r="12" fill="none" stroke="#e8e8e8" stroke-dasharray="3 3"/>`+txt(N.m[0],N.m[1]+4,'?',{anchor:'middle',size:13,weight:700,fill:'#F0F0F0'})+txt(N.m[0],N.m[1]-18,'Missing info, found',{anchor:'middle',size:9,fill:'#A8A8A8'});
  [['c1','Country'],['c2','Country'],['c3','Country']].forEach(c=>{const hot=c[0]!=='c1';s+=`<rect x="${N[c[0]][0]-20}" y="${N[c[0]][1]-9}" width="40" height="18" rx="4" fill="${hot?'rgba(232,168,56,0.18)':'rgba(20,168,173,0.14)'}" stroke="${hot?A:T}"/>`+txt(N[c[0]][0],N[c[0]][1]+4,c[1],{anchor:'middle',size:8.5,fill:'#E0E0E0'});});
  s+=`<circle cx="410" cy="284" r="4" fill="${T}"/>`+txt(420,288,'Clear',{size:9.5,fill:'#A8A8A8'})+`<circle cx="456" cy="284" r="4" fill="${A}"/>`+txt(466,288,'Elevated risk',{size:9.5,fill:'#A8A8A8'});
  s+=txt(724,288,'ML risk profile',{anchor:'end',size:9.5,fill:'#A8A8A8'});

  // ---------- Panel 3: route by confidence ----------
  s+=panel(20,312,350,226,'3 &#183; ROUTE BY CONFIDENCE');
  const cols=20,rows=5,gx=16,gy=16,ox=40,oy=352;
  for(let i=0;i<cols*rows;i++){
    const c=i%cols,r=Math.floor(i/cols);
    const review=(c*7+r*3)%4===0&&((c*7+r*3)%8===0||r>2)?true:false;
    s+='';
  }
  // deterministic 25 amber of 100
  const amber=new Set();let k=3;while(amber.size<25){amber.add(k%100);k+=37;}
  for(let i=0;i<cols*rows;i++){
    const c=i%cols,r=Math.floor(i/cols),a=amber.has(i);
    s+=`<circle class="${NS}_dot" style="animation-delay:${(i*0.012).toFixed(3)}s" cx="${ox+c*gx}" cy="${oy+r*gy}" r="5.2" fill="${a?A:T}" opacity="${a?1:.8}"/>`;
  }
  s+=`<circle cx="42" cy="452" r="4" fill="${T}"/>`+txt(52,456,'Cleared automatically',{size:10,fill:'#B8B8B8'})+`<circle cx="190" cy="452" r="4" fill="${A}"/>`+txt(200,456,'Sent to a reviewer',{size:10,fill:'#B8B8B8'});
  s+=txt(40,486,'Reviewer decisions retrain the model.',{size:10.5,fill:'#D0D0D0'});
  s+=`<g><circle class="${NS}_spin" cx="48" cy="510" r="8" fill="none" stroke="${T}" stroke-dasharray="4 3"/></g>`+txt(64,514,'Tariff and rule changes re-run both models.',{size:10.5,fill:'#D0D0D0'});
  s+=txt(354,452,'Illustrative',{anchor:'end',size:9,fill:'#707070'});

  // ---------- Panel 4: outcomes ----------
  s+=panel(390,312,350,226,'PROJECTED PROGRAM OUTCOME');
  const cx=466,cy=428,rr=46,circ=2*Math.PI*rr;
  s+=`<circle cx="${cx}" cy="${cy}" r="${rr}" fill="none" stroke="#2a2a2a" stroke-width="12"/><circle class="${NS}_arc" cx="${cx}" cy="${cy}" r="${rr}" fill="none" stroke="${A}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${R(circ*.9)} ${R(circ)}" transform="rotate(-90 ${cx} ${cy})"/>`;
  s+=txt(cx,cy+6,'90%',{anchor:'middle',size:22,weight:700,fill:A})+txt(cx,cy+72,'classification accuracy',{anchor:'middle',size:10,fill:'#B8B8B8'});
  // workload bars
  s+=txt(560,372,'Manual workload',{size:10,fill:'#B8B8B8'});
  s+=`<rect x="560" y="380" width="160" height="14" rx="4" fill="rgba(136,136,136,0.35)"/>`+txt(560,408,'Before',{size:9,fill:'#808080'});
  s+=`<rect x="560" y="414" width="160" height="14" rx="4" fill="#2a2a2a"/><rect class="${NS}_bar" x="560" y="414" width="40" height="14" rx="4" fill="${T}"/>`+txt(560,442,'After, 75% lower',{size:9,fill:T});
  // $20M
  s+=txt(560,486,'$20M',{size:30,weight:700,fill:A})+txt(560,506,'lower misclassification cost',{size:10,fill:'#B8B8B8'});
  s+=`<path d="M690 470 l14 0 l-7 18 z" fill="${T}" transform="rotate(180 697 479)"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${W}px;height:auto;display:block" role="img" aria-label="Trade compliance AI infographic: product documents feed a classifier that assigns ECCN and HTS codes with confidence meters, an ownership network screens parties for risk, results are routed by confidence to automatic clearance or reviewers, with projected 90 percent accuracy, 75 percent less manual workload and 20 million dollars lower misclassification cost.">
  <style>@keyframes ${NS}_in{from{opacity:0}to{opacity:1}}@keyframes ${NS}_pulse{0%,100%{opacity:.55}50%{opacity:1}}@keyframes ${NS}_spin{to{transform:rotate(360deg)}}@keyframes ${NS}_pop{from{opacity:0;transform:scale(.2)}to{opacity:1;transform:scale(1)}}@keyframes ${NS}_grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}@keyframes ${NS}_glow{0%,100%{opacity:.25}50%{opacity:.9}}
  @media (prefers-reduced-motion: no-preference){.${NS}_n{opacity:0;animation:${NS}_in .7s ease forwards}.${NS}_pulse{animation:${NS}_pulse 2.4s ease-in-out infinite}.${NS}_spin{transform-box:fill-box;transform-origin:center;animation:${NS}_spin 6s linear infinite}.${NS}_dot{transform-box:fill-box;transform-origin:center;opacity:0;animation:${NS}_pop .4s ease forwards}.${NS}_bar,.${NS}_meter{transform-box:fill-box;transform-origin:left;animation:${NS}_grow 1.2s ease .4s both}.${NS}_glow{animation:${NS}_glow 2s ease-in-out infinite}.${NS}_dash{animation:${NS}_pulse 1.8s ease-in-out infinite}}</style>
  <rect x="0" y="0" width="${W}" height="${H}" fill="#1A1A1A"/>
  ${txt(20,30,'Trade compliance AI',{size:14,weight:600,fill:'#F0F0F0'})}
  ${s}
</svg>`;
}

/* ==== pnlForecast ==== */
function viz_pnlForecast(){
  const NS='viz_pnlForecast';
  const W=760,H=580;
  const T='#14A8AD',A='#E8A838',R=v=>Math.round(v*100)/100;
  const txt=(x,y,t,o={})=>`<text x="${x}" y="${y}" ${o.anchor?`text-anchor="${o.anchor}" `:''}font-family="Inter,sans-serif" font-size="${o.size||11}" ${o.weight?`font-weight="${o.weight}" `:''}fill="${o.fill||'#C8C8C8'}">${t}</text>`;
  const panel=(x,y,w,h,label)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="#202020" stroke="#2a2a2a"/>`+txt(x+16,y+24,label,{size:10,weight:600,fill:T});
  let s='';

  // ---- P1: isometric cube ----
  s+=panel(20,66,240,250,'FORECAST GRAIN');
  const ox=140,oy=208,u=68,c30=Math.cos(Math.PI/6),s30=.5;
  const P=(x,y,z)=>[R(ox+(x-y)*c30*u),R(oy+(x+y)*s30*u-z*u)];
  const poly=(pts,fill,stroke)=>`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>`;
  const n=4;
  // faces: top (z=1), left (y=1 plane, x varies), right (x=1 plane, y varies)
  s+=poly([P(0,0,1),P(1,0,1),P(1,1,1),P(0,1,1)],'rgba(20,168,173,0.30)','#14A8AD');
  s+=poly([P(0,1,0),P(1,1,0),P(1,1,1),P(0,1,1)],'rgba(13,115,119,0.38)','#14A8AD');
  s+=poly([P(1,0,0),P(1,1,0),P(1,1,1),P(1,0,1)],'rgba(13,115,119,0.20)','#14A8AD');
  for(let i=1;i<n;i++){const f=i/n;
    s+=`<polyline points="${[P(f,0,1),P(f,1,1)].map(p=>p.join(',')).join(' ')}" stroke="rgba(255,255,255,.18)" fill="none"/><polyline points="${[P(0,f,1),P(1,f,1)].map(p=>p.join(',')).join(' ')}" stroke="rgba(255,255,255,.18)" fill="none"/>`;
    s+=`<polyline points="${[P(f,1,0),P(f,1,1)].map(p=>p.join(',')).join(' ')}" stroke="rgba(255,255,255,.14)" fill="none"/><polyline points="${[P(0,1,f),P(1,1,f)].map(p=>p.join(',')).join(' ')}" stroke="rgba(255,255,255,.14)" fill="none"/>`;
    s+=`<polyline points="${[P(1,f,0),P(1,f,1)].map(p=>p.join(',')).join(' ')}" stroke="rgba(255,255,255,.1)" fill="none"/><polyline points="${[P(1,0,f),P(1,1,f)].map(p=>p.join(',')).join(' ')}" stroke="rgba(255,255,255,.1)" fill="none"/>`;
  }
  // highlighted cell on top face
  const a=[2/4,1/4];
  s+=`<polygon class="${NS}_cell" points="${[P(a[0],a[1],1),P(a[0]+.25,a[1],1),P(a[0]+.25,a[1]+.25,1),P(a[0],a[1]+.25,1)].map(p=>p.join(',')).join(' ')}" fill="${A}" stroke="#fff" stroke-width="1"/>`;
  s+=txt(140,304,'Product category &#215; Channel &#215; Customer',{anchor:'middle',size:10,fill:'#D0D0D0'});
  s+=txt(140,114,'One forecast per cell, rolled up',{anchor:'middle',size:10,fill:A});

  // ---- P2: model probing leaderboard ----
  s+=panel(276,66,248,250,'MODEL PROBING');
  const bars=[.96,.93,.9,.78,.7,.62,.5];
  bars.forEach((v,i)=>{
    const y=96+i*24,top=i<3;
    s+=`<rect x="300" y="${y}" width="150" height="14" rx="4" fill="#262626"/><rect class="${NS}_bar" style="animation-delay:${(.3+i*.1).toFixed(2)}s" x="300" y="${y}" width="${R(150*v)}" height="14" rx="4" fill="${top?A:'rgba(20,168,173,0.55)'}"/>`;
    s+=txt(296,y+11,'M'+(i+1),{anchor:'end',size:9,fill:'#808080'});
  });
  s+=`<path d="M458 94 q10 0 10 10 v52 q0 10 -10 10" fill="none" stroke="${A}" stroke-width="1.6"/>`+txt(474,134,'Ensemble',{size:10,weight:600,fill:A});
  const meth=[['Backtests',0],['Cross-validation',1],['Holdout',2]];
  meth.forEach(m=>{const x=294+m[1]*76;s+=`<rect x="${x}" y="276" width="70" height="24" rx="12" fill="rgba(13,115,119,0.16)" stroke="${T}"/>`+txt(x+35,292,m[0],{anchor:'middle',size:8.6,fill:'#E0E0E0'});});
  s+=txt(300,268,'Selection approaches used',{size:9.5,fill:'#A8A8A8'});
  s+=txt(512,310,'Illustrative',{anchor:'end',size:9,fill:'#707070'});

  // ---- P3: accuracy gauge + horizon ----
  s+=panel(540,66,200,250,'CONFIRMED ACCURACY');
  const cx=640,cy=158,r=52,circ=2*Math.PI*r;
  s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#2a2a2a" stroke-width="14"/><circle class="${NS}_arc" cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${A}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${R(circ*.97)} ${R(circ)}" transform="rotate(-90 ${cx} ${cy})"/>`;
  s+=txt(cx,cy+8,'~97%',{anchor:'middle',size:26,weight:700,fill:A})+txt(cx,cy+78,'1 minus WMAPE',{anchor:'middle',size:10,fill:'#B8B8B8'});
  s+=txt(cx,262,'12-MONTH HORIZON',{anchor:'middle',size:9.5,weight:600,fill:T});
  for(let i=0;i<12;i++){s+=`<rect class="${NS}_cal" style="animation-delay:${(.8+i*.07).toFixed(2)}s" x="${562+i*14.3}" y="270" width="11" height="20" rx="3" fill="${i<3?A:'rgba(232,168,56,0.45)'}"/>`;}
  s+=txt(cx,306,'month 1',{anchor:'start',size:8.5,fill:'#707070'}).replace('x="640"','x="562"')+txt(718,306,'month 12',{anchor:'end',size:8.5,fill:'#707070'});

  // ---- P4: forecast vs actual ----
  s+=panel(20,332,720,226,'FORECAST VS. ACTUAL, NEXT 12 MONTHS');
  const x0=64,x1=716,y0=404,y1=524;
  const sx=i=>x0+(x1-x0)*i/11;
  const act=i=>112+i*1.6+16*Math.sin(i/11*2*Math.PI*1.2-1)+3*Math.sin(i*2.1);
  const fc=i=>act(i)+2.4*Math.sin(i*1.7+.5);
  const lo=88,hi=150,sy=v=>y1-(v-lo)/(hi-lo)*(y1-y0);
  for(let k=0;k<4;k++){const y=R(y0+(y1-y0)*k/3);s+=`<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="#2a2a2a"/>`;}
  let ap='',fp='',bp='',bb='';
  for(let i=0;i<12;i++){ap+=(i?'L':'M')+R(sx(i))+' '+R(sy(act(i)))+' ';fp+=(i?'L':'M')+R(sx(i))+' '+R(sy(fc(i)))+' ';bp+=(i?'L':'M')+R(sx(i))+' '+R(sy(fc(i)+4))+' ';bb='L'+R(sx(i))+' '+R(sy(fc(i)-4))+' '+bb;}
  s+=`<path d="${bp+bb}Z" fill="rgba(232,168,56,0.14)"/>`;
  s+=`<path class="${NS}_draw" d="${ap}" fill="none" stroke="${T}" stroke-width="2.6" stroke-linejoin="round" pathLength="1"/>`;
  s+=`<path class="${NS}_draw" style="animation-delay:.6s" d="${fp}" fill="none" stroke="${A}" stroke-width="2.4" stroke-dasharray="6 5"/>`;
  for(let i=0;i<12;i++){s+=`<circle cx="${R(sx(i))}" cy="${R(sy(act(i)))}" r="3.4" fill="${T}"/>`;s+=txt(sx(i),y1+18,'M'+(i+1),{anchor:'middle',size:9,fill:'#707070'});}
  s+=`<line x1="${x0}" y1="372" x2="${x0+22}" y2="372" stroke="${T}" stroke-width="2.6"/>`+txt(x0+28,376,'Actual',{size:10,fill:'#C8C8C8'})+`<line x1="${x0+84}" y1="372" x2="${x0+106}" y2="372" stroke="${A}" stroke-width="2.4" stroke-dasharray="6 5"/>`+txt(x0+112,376,'Ensemble forecast',{size:10,fill:'#C8C8C8'});
  s+=txt(716,354,'Illustrative shape',{anchor:'end',size:9,fill:'#707070'});

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${W}px;height:auto;display:block" role="img" aria-label="Business unit P&L forecast infographic: an isometric cube of product category, channel and customer, a ranked model leaderboard with the top models ensembled, a 97 percent confirmed accuracy gauge over a 12 month horizon, and forecast versus actual lines.">
  <style>@keyframes ${NS}_grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}@keyframes ${NS}_arc{from{stroke-dashoffset:400}to{stroke-dashoffset:0}}@keyframes ${NS}_draw{from{stroke-dasharray:1;stroke-dashoffset:1}to{stroke-dasharray:1;stroke-dashoffset:0}}@keyframes ${NS}_pulse{0%,100%{opacity:.55}50%{opacity:1}}@keyframes ${NS}_fade{from{opacity:0}to{opacity:1}}
  @media (prefers-reduced-motion: no-preference){.${NS}_bar{transform-box:fill-box;transform-origin:left;animation:${NS}_grow 1s ease both}.${NS}_cell{animation:${NS}_pulse 1.8s ease-in-out infinite}.${NS}_cal{opacity:0;animation:${NS}_fade .4s ease forwards}.${NS}_draw{animation:${NS}_draw 1.4s ease both}}</style>
  <rect x="0" y="0" width="${W}" height="${H}" fill="#1A1A1A"/>
  ${txt(20,30,'Business unit P&L forecast, aggregated bottom-up',{size:14,weight:600,fill:'#F0F0F0'})}
  ${s}
</svg>`;
}

/* ==== agenticForecast ==== */
function viz_agenticForecast(){
  const NS='viz_agenticForecast';
  const W=760,H=600;
  const T='#14A8AD',A='#E8A838',R=v=>Math.round(v*100)/100;
  const txt=(x,y,t,o={})=>`<text x="${x}" y="${y}" ${o.anchor?`text-anchor="${o.anchor}" `:''}font-family="Inter,sans-serif" font-size="${o.size||11}" ${o.weight?`font-weight="${o.weight}" `:''}fill="${o.fill||'#C8C8C8'}">${t}</text>`;
  const panel=(x,y,w,h,label)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="#202020" stroke="#2a2a2a"/>`+(label?txt(x+16,y+24,label,{size:10,weight:600,fill:T}):'');
  const G=(t,x,y)=>{const c=`fill="none" stroke="${T}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"`;
    if(t==='search')return `<circle cx="${x-2}" cy="${y-2}" r="7" ${c}/><line x1="${x+3}" y1="${y+3}" x2="${x+9}" y2="${y+9}" ${c}/>`;
    if(t==='bars')return `<rect x="${x-9}" y="${y+1}" width="5" height="8" ${c}/><rect x="${x-2}" y="${y-5}" width="5" height="14" ${c}/><rect x="${x+5}" y="${y-10}" width="5" height="19" ${c}/>`;
    if(t==='doc')return `<path d="M${x-7} ${y-10} h10 l5 5 v15 h-15 z" ${c}/><line x1="${x-3}" y1="${y}" x2="${x+4}" y2="${y}" ${c}/><line x1="${x-3}" y1="${y+4}" x2="${x+4}" y2="${y+4}" ${c}/>`;
    if(t==='funnel')return `<path d="M${x-10} ${y-8} h20 l-7 9 v8 l-6 -3 v-5 z" ${c}/>`;
    if(t==='nodes')return `<circle cx="${x-7}" cy="${y+5}" r="3" ${c}/><circle cx="${x+7}" cy="${y+5}" r="3" ${c}/><circle cx="${x}" cy="${y-7}" r="3" ${c}/><line x1="${x-5}" y1="${y+3}" x2="${x-2}" y2="${y-4}" ${c}/><line x1="${x+5}" y1="${y+3}" x2="${x+2}" y2="${y-4}" ${c}/><line x1="${x-4}" y1="${y+5}" x2="${x+4}" y2="${y+5}" ${c}/>`;
    if(t==='model')return `<circle cx="${x-8}" cy="${y-5}" r="2.5" ${c}/><circle cx="${x-8}" cy="${y+5}" r="2.5" ${c}/><circle cx="${x}" cy="${y-8}" r="2.5" ${c}/><circle cx="${x}" cy="${y}" r="2.5" ${c}/><circle cx="${x}" cy="${y+8}" r="2.5" ${c}/><circle cx="${x+8}" cy="${y}" r="2.5" ${c}/><line x1="${x-5}" y1="${y-5}" x2="${x-2}" y2="${y-8}" ${c}/><line x1="${x-5}" y1="${y+5}" x2="${x-2}" y2="${y+8}" ${c}/><line x1="${x+2.5}" y1="${y-1}" x2="${x+5.5}" y2="${y}" ${c}/>`;
    return `<polyline points="${x-10},${y} ${x-5},${y} ${x-2},${y-8} ${x+2},${y+8} ${x+5},${y} ${x+10},${y}" ${c}/>`;};
  let s='';
  s+=panel(20,64,720,336,'');
  s+=txt(36,88,'SHARE THE DATA. AGENTS RUN THE REST.',{size:10,weight:600,fill:T});

  // left: messy data
  const mess=[[40,150,'tab'],[84,172,'brace'],[48,206,'lines'],[92,236,'tab'],[42,262,'brace'],[88,290,'lines'],[56,322,'tab']];
  mess.forEach((m,i)=>{
    const x=m[0],y=m[1],d=(i*.15).toFixed(2);
    let g='';
    if(m[2]==='tab')g=`<rect x="${x}" y="${y}" width="24" height="16" rx="2" fill="none" stroke="${A}"/><line x1="${x}" y1="${y+8}" x2="${x+24}" y2="${y+8}" stroke="${A}"/><line x1="${x+12}" y1="${y}" x2="${x+12}" y2="${y+16}" stroke="${A}"/>`;
    if(m[2]==='brace')g=txt(x,y+14,'{ }',{size:15,weight:700,fill:A});
    if(m[2]==='lines')g=`<line x1="${x}" y1="${y+2}" x2="${x+26}" y2="${y+2}" stroke="${A}"/><line x1="${x}" y1="${y+8}" x2="${x+18}" y2="${y+8}" stroke="${A}"/><line x1="${x}" y1="${y+14}" x2="${x+22}" y2="${y+14}" stroke="${A}"/>`;
    s+=`<g class="${NS}_float" style="animation-delay:${d}s">${g}</g>`;
  });
  s+=txt(66,356,'Any dataset,',{anchor:'middle',size:10,fill:'#D0D0D0'})+txt(66,370,'any shape',{anchor:'middle',size:10,fill:'#D0D0D0'});

  // center orbit
  const cx=330,cy=232,Rr=112;
  s+=`<circle class="${NS}_orbit" cx="${cx}" cy="${cy}" r="${Rr}" fill="none" stroke="rgba(20,168,173,0.4)" stroke-dasharray="4 7"/>`;
  s+=`<circle cx="${cx}" cy="${cy}" r="46" fill="rgba(232,168,56,0.10)" stroke="${A}" stroke-width="2"/><circle class="${NS}_core" cx="${cx}" cy="${cy}" r="46" fill="none" stroke="${A}" stroke-width="1"/>`;
  s+=txt(cx,cy-4,'ML pipeline',{anchor:'middle',size:11,weight:700,fill:'#F2C04A'})+txt(cx,cy+11,'end to end',{anchor:'middle',size:10,fill:'#D0D0D0'});
  const ag=[['search','Data understanding'],['bars','EDA'],['doc','MRD generation'],['funnel','Transformation'],['nodes','Feature engineering'],['model','Model pipeline'],['pulse','Drift monitoring']];
  ag.forEach((a,i)=>{
    const ang=(-90+i*360/7)*Math.PI/180,x=R(cx+Rr*Math.cos(ang)),y=R(cy+Rr*Math.sin(ang));
    s+=`<g class="${NS}_n" style="animation-delay:${(.2+i*.12).toFixed(2)}s"><title>${a[1]}</title><circle cx="${x}" cy="${y}" r="25" fill="#1A1A1A" stroke="${T}" stroke-width="1.8"/>${G(a[0],x,y)}</g>`;
    const co=Math.cos(ang),si=Math.sin(ang);
    const lx=R(x+(co>.3?32:co<-.3?-32:0)),ly=R(y+(si>.5?42:si<-.5?-34:4));
    s+=txt(lx,ly,a[1],{anchor:co>.3?'start':co<-.3?'end':'middle',size:10,fill:'#D0D0D0'});
  });
  s+=`<circle r="4" fill="${A}"><animateMotion dur="9s" repeatCount="indefinite" path="M${cx} ${cy-Rr} a${Rr} ${Rr} 0 1 1 -0.01 0"/></circle>`;
  // data -> core
  [[120,170],[118,240],[116,320]].forEach(p=>{s+=`<path d="M${p[0]} ${p[1]} C 170 ${p[1]}, 200 232, ${cx-48} 232" fill="none" stroke="rgba(232,168,56,0.4)" stroke-dasharray="3 5"/>`;});

  // MCP + dashboard
  s+=`<line x1="${cx+Rr+30}" y1="232" x2="518" y2="232" stroke="rgba(20,168,173,0.55)" stroke-width="1.6"/><line x1="554" y1="232" x2="568" y2="232" stroke="rgba(20,168,173,0.55)" stroke-width="1.6"/><circle r="3.5" fill="${A}"><animateMotion dur="2.4s" repeatCount="indefinite" path="M${cx+Rr+30} 232 H568"/></circle>`;
  s+=`<g><rect x="518" y="214" width="36" height="36" rx="8" fill="rgba(232,168,56,0.12)" stroke="${A}" stroke-width="1.6"/>${txt(536,237,'MCP',{anchor:'middle',size:10,weight:700,fill:'#F2C04A'})}</g>`;
  s+=`<g class="${NS}_n" style="animation-delay:1s"><rect x="568" y="120" width="160" height="224" rx="10" fill="#161616" stroke="${T}" stroke-width="1.6"/><rect x="568" y="120" width="160" height="22" rx="10" fill="rgba(20,168,173,0.2)"/><circle cx="580" cy="131" r="3" fill="#E8A838"/><circle cx="591" cy="131" r="3" fill="#14A8AD"/><circle cx="602" cy="131" r="3" fill="#888"/>${txt(648,135,'Anaplan',{size:9.5,weight:600,fill:'#E0E0E0'})}`;
  [[578,150],[650,150]].forEach((k,i)=>{s+=`<rect x="${k[0]}" y="${k[1]}" width="68" height="36" rx="6" fill="rgba(13,115,119,0.18)" stroke="#2f2f2f"/>`+txt(k[0]+8,k[1]+22,i?'$ forecast':'accuracy',{size:8.5,fill:'#A0A0A0'});});
  s+=`<rect x="578" y="200" width="140" height="70" rx="6" fill="none" stroke="#2f2f2f"/>`;
  [18,30,24,40,34,50,44].forEach((h,i)=>{s+=`<rect x="${586+i*18}" y="${268-h}" width="10" height="${h}" rx="2" fill="${T}" opacity=".8"/>`;});
  s+=`<polyline points="578,330 600,318 622,324 644,306 666,312 688,292 718,284" fill="none" stroke="${A}" stroke-width="2"/>`+`<rect x="578" y="278" width="140" height="58" rx="6" fill="none" stroke="#2f2f2f"/>`;

  // drift strip
  s+=panel(20,416,720,160,'DRIFT MONITORING, ALSO RUN BY AGENTS');
  const x0=48,x1=520,yb=548,yt=450;
  const pts=[];for(let i=0;i<=40;i++){const x=x0+(x1-x0)*i/40;let v=.28+.05*Math.sin(i*1.3);if(i>22&&i<=30)v+=(i-22)*.07;if(i>30)v=.28+Math.max(0,.56-(i-30)*.07)+.03*Math.sin(i);pts.push([R(x),R(yb-v*(yb-yt)/.9)]);}
  const path=pts.map((p,i)=>(i?'L':'M')+p[0]+' '+p[1]).join(' ');
  s+=`<line x1="${x0}" y1="${R(yb-.55*(yb-yt)/.9)}" x2="${x1}" y2="${R(yb-.55*(yb-yt)/.9)}" stroke="${A}" stroke-dasharray="5 5"/>`+txt(x0,R(yb-.55*(yb-yt)/.9)-5,'drift threshold',{anchor:'start',size:9,fill:A});
  s+=`<path class="${NS}_draw" d="${path}" fill="none" stroke="${T}" stroke-width="2.4" stroke-linejoin="round" pathLength="1"/>`;
  s+=`<circle class="${NS}_alarm" cx="${pts[30][0]}" cy="${pts[30][1]}" r="7" fill="none" stroke="${A}" stroke-width="2"/>`+txt(pts[30][0]-8,pts[30][1]-14,'Drift caught',{anchor:'end',size:9.5,weight:600,fill:'#F2C04A'});
  s+=txt(pts[38][0],pts[38][1]-12,'Back on track',{anchor:'middle',size:9.5,fill:T});
  // outcome chips
  [['2','demo wins','$400K+ combined'],['1','pipeline','any data, no rebuild'],['#1','benchmark','for AI finance work']].forEach((c,i)=>{
    const y=446+i*40;
    s+=`<rect x="548" y="${y}" width="176" height="34" rx="8" fill="rgba(13,115,119,0.14)" stroke="#2a2a2a"/>`+txt(564,y+23,c[0],{size:17,weight:700,fill:A})+txt(594,y+15,c[1],{size:10.5,weight:600,fill:'#F0F0F0'})+txt(594,y+28,c[2],{size:9.5,fill:'#A8A8A8'});
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${W}px;height:auto;display:block" role="img" aria-label="Agentic forecasting infographic: any dataset enters an orbit of seven agents covering data understanding, EDA, MRD generation, transformation, feature engineering, the model pipeline and drift monitoring, connected through MCP to an Anaplan dashboard, with a drift alert strip and results of two demo wins worth over 400 thousand dollars.">
  <style>@keyframes ${NS}_in{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:scale(1)}}@keyframes ${NS}_spin{to{transform:rotate(360deg)}}@keyframes ${NS}_core{0%,100%{opacity:.2;transform:scale(1)}50%{opacity:.8;transform:scale(1.12)}}@keyframes ${NS}_float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}@keyframes ${NS}_draw{from{stroke-dasharray:1;stroke-dashoffset:1}to{stroke-dasharray:1;stroke-dashoffset:0}}@keyframes ${NS}_alarm{0%,100%{opacity:.3;transform:scale(1)}50%{opacity:1;transform:scale(1.5)}}
  @media (prefers-reduced-motion: no-preference){.${NS}_n{transform-box:fill-box;transform-origin:center;opacity:0;animation:${NS}_in .6s ease forwards}.${NS}_orbit{transform-box:fill-box;transform-origin:center;animation:${NS}_spin 40s linear infinite}.${NS}_core{transform-box:fill-box;transform-origin:center;animation:${NS}_core 2.6s ease-in-out infinite}.${NS}_float{animation:${NS}_float 3s ease-in-out infinite}.${NS}_draw{animation:${NS}_draw 2s ease both}.${NS}_alarm{transform-box:fill-box;transform-origin:center;animation:${NS}_alarm 1.6s ease-in-out infinite}}</style>
  <rect x="0" y="0" width="${W}" height="${H}" fill="#1A1A1A"/>
  ${txt(20,30,'Agentic forecasting pipeline',{size:14,weight:600,fill:'#F0F0F0'})}
  ${s}
</svg>`;
}

/* ==== homeAuto ==== */
function viz_homeAuto(){
  const NS='viz_homeAuto';
  const W=760, H=444;

  // ---------- deterministic stylised waveform samples (no Math.random) ----------
  const owner=[0.22,0.40,0.62,0.85,0.70,0.48,0.66,0.92,0.78,0.55,0.74,0.96,0.82,0.60,0.78,0.90,0.66,0.44,0.62,0.80,0.58,0.38,0.52,0.34,0.24,0.16];
  const unkn =[0.30,0.18,0.46,0.26,0.58,0.34,0.20,0.52,0.30,0.62,0.24,0.44,0.66,0.28,0.50,0.22,0.40,0.60,0.26,0.48,0.32,0.18,0.42,0.24,0.36,0.20];

  const n=owner.length;

  // helper: build a centred waveform strip inside a box (per-bar entrance stagger)
  const waveStrip=(x,y,w,h,data,stroke,d0)=>{
    const midY=y+h/2;
    const gap=2.2;
    const bw=(w-(n-1)*gap)/n;
    let s='';
    for(let i=0;i<n;i++){
      const bx=x+i*(bw+gap);
      const bh=Math.max(2,data[i]*(h*0.86));
      s+=`<rect x="${bx.toFixed(2)}" y="${(midY-bh/2).toFixed(2)}" width="${bw.toFixed(2)}" height="${bh.toFixed(2)}" rx="${Math.min(1.6,bw/2).toFixed(2)}" fill="${stroke}" style="animation-delay:${(d0+i*0.016).toFixed(3)}s"/>`;
    }
    return s;
  };

  let svg='';
  svg+=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" style="width:100%;max-width:760px;height:auto;display:block" role="img" aria-label="Owner-only home automation. Panel A: a CNN speaker-identification gate accepts the owner voice (teal, check) and rejects an unknown voice (red, x); false-acceptance rate under 0.1 percent at sub-200 millisecond latency. Panel B: a self-learned 24-hour schedule with on-windows for lights, thermostat, water heater and coffee maker, inferred automatically from routine on a Raspberry Pi.">`;

  // ---------- prefixed styles: staggered build, calm ambient motion, hover states ----------
  svg+=`<style>`
    // interactive states (safe without motion)
    +`.${NS}-strip,.${NS}-bar,.${NS}-badge,.${NS}-cnn,.${NS}-chip,.${NS}-trk{cursor:default;}`
    +`.${NS}-strip:hover rect{fill:#14A8AD;}`
    +`.${NS}-gate:hover .${NS}-strip{opacity:.45;}.${NS}-gate:hover .${NS}-strip:hover{opacity:1;}`
    +`.${NS}-cnn:hover{filter:brightness(1.25);}`
    +`.${NS}-badge:hover{filter:brightness(1.2);}`
    +`.${NS}-chip:hover{filter:brightness(1.35);}`
    +`.${NS}-rows:hover .${NS}-bar{opacity:.4;}.${NS}-rows:hover .${NS}-bar:hover{opacity:1;filter:brightness(1.25);}`
    // all motion gated behind reduced-motion preference; resting state is complete without it
    +`@media (prefers-reduced-motion: no-preference){`
    +`.${NS}-strip,.${NS}-bar,.${NS}-badge,.${NS}-cnn,.${NS}-chip{transition:opacity .25s ease,filter .25s ease;}`
    +`@keyframes ${NS}-fi{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}`
    +`@keyframes ${NS}-o{from{opacity:0}to{opacity:1}}`
    +`@keyframes ${NS}-pop{from{opacity:0;transform:scale(.82)}to{opacity:1;transform:scale(1)}}`
    +`@keyframes ${NS}-wv{from{transform:scaleY(0)}to{transform:scaleY(1)}}`
    +`@keyframes ${NS}-gx{from{transform:scaleX(0)}to{transform:scaleX(1)}}`
    +`@keyframes ${NS}-dash{to{stroke-dashoffset:-12}}`
    +`@keyframes ${NS}-pulse{0%,100%{stroke-opacity:1}50%{stroke-opacity:.55}}`
    +`@keyframes ${NS}-glow{0%,100%{opacity:.32}50%{opacity:.5}}`
    +`@keyframes ${NS}-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}`
    +`.${NS}-fi{animation:${NS}-fi .5s ease-out both;}`
    +`.${NS}-wv rect{transform-box:fill-box;transform-origin:center;animation:${NS}-wv .45s ease-out both;}`
    +`.${NS}-pp{transform-box:fill-box;transform-origin:center;animation:${NS}-pop .45s ease-out both;}`
    +`.${NS}-ln{stroke-dasharray:7 5;animation:${NS}-o .45s ease-out .5s both,${NS}-dash 1.2s linear infinite;}`
    +`.${NS}-bga{transform-box:fill-box;transform-origin:left center;animation:${NS}-gx .55s ease-out both;}`
    +`.${NS}-amber{transform-box:fill-box;transform-origin:left center;animation:${NS}-gx .55s ease-out .77s both,${NS}-pulse 3.8s ease-in-out 1.8s infinite;}`
    +`.${NS}-mk{stroke-dasharray:1;animation:${NS}-draw .35s ease-out both;}`
    +`.${NS}-glow{animation:${NS}-glow 4s ease-in-out 1.8s infinite;}`
    +`}`
    +`</style>`;

  // soft glow for the amber headline metric
  svg+=`<defs><filter id="${NS}-gf" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="4"/></filter></defs>`;

  // ---------- background ----------
  svg+=`<rect x="0" y="0" width="${W}" height="${H}" fill="#101010"/>`;

  // ---------- title block ----------
  svg+=`<g class="${NS}-fi">`;
  svg+=`<text x="24" y="30" font-family="Inter,sans-serif" font-size="13.5" font-weight="600" fill="#F0F0F0">Owner-only voice control + self-learned routine</text>`;
  svg+=`<text x="24" y="48" font-family="Inter,sans-serif" font-size="11" fill="#909090">Voice + IoT-sensor home automation that responds only to its owner</text>`;
  svg+=`</g>`;

  // ---------- headline metric (amber, reserved) with subtle glow ----------
  svg+=`<g class="${NS}-fi" style="animation-delay:.08s"><title>false-acceptance rate &lt; 0.1% at sub-200ms latency</title>`;
  svg+=`<text x="${W-24}" y="34" text-anchor="end" font-family="Inter,sans-serif" font-size="24" font-weight="700" fill="#E8A838" filter="url(#${NS}-gf)" opacity="0.32" class="${NS}-glow">&lt; 0.1%</text>`;
  svg+=`<text x="${W-24}" y="34" text-anchor="end" font-family="Inter,sans-serif" font-size="24" font-weight="700" fill="#E8A838">&lt; 0.1%</text>`;
  svg+=`<text x="${W-24}" y="50" text-anchor="end" font-family="Inter,sans-serif" font-size="11" fill="#909090">false-acceptance rate &#183; sub-200ms latency</text>`;
  svg+=`</g>`;

  // ========================================================================
  // PANEL A, speaker-identity gate
  // ========================================================================
  const aY=70, aH=146;
  svg+=`<g class="${NS}-fi" style="animation-delay:.04s">`;
  svg+=`<rect x="16" y="${aY}" width="${W-32}" height="${aH}" rx="6" fill="#141414" stroke="#262626" stroke-width="1"/>`;
  svg+=`<rect x="24" y="${aY+13}" width="3" height="10" rx="1" fill="#0D7377"/>`;
  svg+=`<text x="32" y="${aY+22}" font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="#909090">A &#183; Speaker-identity gate</text>`;

  // strip geometry
  const stripW=190, stripH=58, stripY=aY+40;
  const leftX=36, rightX=W-36-stripW;

  // central CNN node
  const cnnCX=W/2, cnnY=stripY, cnnW=130, cnnH=38;
  const cnnX=cnnCX-cnnW/2;

  // -- strip labels + boxes --
  svg+=`<text x="${leftX}" y="${stripY-8}" font-family="Inter,sans-serif" font-size="11" fill="#F0F0F0">Owner</text>`;
  svg+=`<rect x="${leftX}" y="${stripY}" width="${stripW}" height="${stripH}" rx="4" fill="#101010" stroke="#262626" stroke-width="1"/>`;
  svg+=`<text x="${rightX}" y="${stripY-8}" font-family="Inter,sans-serif" font-size="11" fill="#F0F0F0">Unknown voice</text>`;
  svg+=`<rect x="${rightX}" y="${stripY}" width="${stripW}" height="${stripH}" rx="4" fill="#101010" stroke="#262626" stroke-width="1"/>`;

  // -- waveform strips (hover one to focus it, sibling dims) --
  svg+=`<g class="${NS}-gate">`;
  svg+=`<g class="${NS}-strip ${NS}-wv">${waveStrip(leftX+8,stripY,stripW-16,stripH,owner,'#14A8AD',0.28)}<title>Owner voice sample &#8594; enrolled speaker embedding</title></g>`;
  svg+=`<g class="${NS}-strip ${NS}-wv">${waveStrip(rightX+8,stripY,stripW-16,stripH,unkn,'#0D7377',0.28)}<title>Unknown voice sample &#8594; does not match enrolled speaker</title></g>`;
  svg+=`</g>`;

  // -- flow arrows from each strip into central CNN node (ambient dash flow) --
  const stripMidY=stripY+stripH/2;
  // left -> cnn
  svg+=`<line class="${NS}-ln" x1="${leftX+stripW}" y1="${stripMidY}" x2="${cnnX-7}" y2="${stripMidY}" stroke="#0D7377" stroke-width="1.4"/>`;
  svg+=`<path class="${NS}-pp" style="animation-delay:.66s" d="M${cnnX-7},${stripMidY-4} L${cnnX},${stripMidY} L${cnnX-7},${stripMidY+4} Z" fill="#14A8AD"/>`;
  // right -> cnn
  svg+=`<line class="${NS}-ln" x1="${rightX}" y1="${stripMidY}" x2="${cnnX+cnnW+7}" y2="${stripMidY}" stroke="#0D7377" stroke-width="1.4"/>`;
  svg+=`<path class="${NS}-pp" style="animation-delay:.66s" d="M${cnnX+cnnW+7},${stripMidY-4} L${cnnX+cnnW},${stripMidY} L${cnnX+cnnW+7},${stripMidY+4} Z" fill="#14A8AD"/>`;

  // -- central CNN speaker-ID node --
  svg+=`<g class="${NS}-cnn ${NS}-pp" style="animation-delay:.58s"><title>CNN speaker ID &#183; embedding match gate &#183; decides in under 200ms</title>`;
  svg+=`<rect x="${cnnX}" y="${cnnY}" width="${cnnW}" height="${cnnH}" rx="5" fill="rgba(13,115,119,0.2)" stroke="#14A8AD" stroke-width="1.2"/>`;
  svg+=`<text x="${cnnCX}" y="${cnnY+16}" text-anchor="middle" font-family="Inter,sans-serif" font-size="11.5" font-weight="700" fill="#F0F0F0">CNN speaker ID</text>`;
  svg+=`<text x="${cnnCX}" y="${cnnY+30}" text-anchor="middle" font-family="Inter,sans-serif" font-size="9.5" fill="#909090">embedding match gate</text>`;
  svg+=`</g>`;

  // -- decision badges below each strip --
  const badgeY=stripY+stripH+12, badgeH=26;
  // ACCEPT (left, teal, check draws in)
  const accW=132, accX=leftX+(stripW-accW)/2;
  svg+=`<g class="${NS}-badge ${NS}-pp" style="animation-delay:.8s"><title>Owner voice matched, command accepted</title>`;
  svg+=`<rect x="${accX}" y="${badgeY}" width="${accW}" height="${badgeH}" rx="13" fill="rgba(13,115,119,0.35)" stroke="#14A8AD" stroke-width="1.4"/>`;
  svg+=`<path class="${NS}-mk" style="animation-delay:.98s" pathLength="1" d="M${accX+22},${badgeY+13} l4,5 l8,-10" fill="none" stroke="#14A8AD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
  svg+=`<text x="${accX+44}" y="${badgeY+17}" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#F0F0F0">ACCEPT</text></g>`;
  // REJECT (right, red, x draws in)
  const rejW=132, rejX=rightX+(stripW-rejW)/2;
  svg+=`<g class="${NS}-badge ${NS}-pp" style="animation-delay:.9s"><title>Unknown voice, command rejected &#183; false-acceptance &lt; 0.1%</title>`;
  svg+=`<rect x="${rejX}" y="${badgeY}" width="${rejW}" height="${badgeH}" rx="13" fill="#1A1A1A" stroke="#C75450" stroke-width="1.4"/>`;
  svg+=`<path class="${NS}-mk" style="animation-delay:1.08s" pathLength="1" d="M${rejX+22},${badgeY+9} l10,8 M${rejX+32},${badgeY+9} l-10,8" fill="none" stroke="#C75450" stroke-width="2" stroke-linecap="round"/>`;
  svg+=`<text x="${rejX+46}" y="${badgeY+17}" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#C75450">REJECT</text></g>`;
  svg+=`</g>`; // end panel A

  // ========================================================================
  // PANEL B, self-learned daily schedule
  // ========================================================================
  const bY=228, bH=185;
  svg+=`<g class="${NS}-fi" style="animation-delay:.12s">`;
  svg+=`<rect x="16" y="${bY}" width="${W-32}" height="${bH}" rx="6" fill="#141414" stroke="#262626" stroke-width="1"/>`;
  svg+=`<rect x="24" y="${bY+11}" width="3" height="10" rx="1" fill="#0D7377"/>`;
  svg+=`<text x="32" y="${bY+20}" font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="#909090">B &#183; Self-learned daily schedule</text>`;
  svg+=`</g>`;

  // sensor-context chips (top-right of panel B), right-aligned
  let chx=W-32;
  const chipY=bY+9, chipH=18;
  const chipDefs=[['light',58],['motion',64],['temp',52]];
  svg+=`<g class="${NS}-fi" style="animation-delay:.45s">`;
  for(let i=0;i<chipDefs.length;i++){
    const cw=chipDefs[i][1];
    chx-=cw;
    svg+=`<g class="${NS}-chip"><title>context sensor &#183; ${chipDefs[i][0]}</title>`;
    svg+=`<rect x="${chx}" y="${chipY}" width="${cw}" height="${chipH}" rx="9" fill="#101010" stroke="#0D7377" stroke-width="1"/>`;
    svg+=`<circle cx="${chx+11}" cy="${chipY+chipH/2}" r="2.6" fill="#14A8AD"/>`;
    svg+=`<text x="${chx+19}" y="${chipY+13}" font-family="Inter,sans-serif" font-size="10" fill="#909090">${chipDefs[i][0]}</text>`;
    svg+=`</g>`;
    chx-=8;
  }
  svg+=`</g>`;

  // timeline geometry
  const tlX=140, tlRight=W-40, tlW=tlRight-tlX;
  const rowsTop=bY+40, rowH=22, rowGap=6;
  const hourToX=(h)=>tlX+(h/24)*tlW;

  // appliance rows with learned ON windows (24h)
  const rows=[
    {name:'Lights',      win:[[18,23]]},
    {name:'Thermostat',  win:[[18,22]]},
    {name:'Water heater',win:[[6,7],[19,21]]},
    {name:'Coffee maker',win:[[6,8]]}
  ];

  // vertical gridlines + axis ticks at 0,6,12,18,24
  const ticks=[0,6,12,18,24];
  const gridBottom=rowsTop+rows.length*(rowH+rowGap)-rowGap;
  svg+=`<g class="${NS}-fi" style="animation-delay:.3s">`;
  for(let i=0;i<ticks.length;i++){
    const gx=hourToX(ticks[i]);
    svg+=`<line x1="${gx.toFixed(1)}" y1="${rowsTop-6}" x2="${gx.toFixed(1)}" y2="${gridBottom+4}" stroke="#262626" stroke-width="1"/>`;
    svg+=`<text x="${gx.toFixed(1)}" y="${gridBottom+16}" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" fill="#707070">${ticks[i]}h</text>`;
  }
  svg+=`</g>`;

  // muted "now" indicator at 6.4h (time cursor; amber reserved for the headline + key learned rule)
  const nowH=6.4, nowX=hourToX(nowH);

  // row labels + track baselines
  svg+=`<g class="${NS}-fi" style="animation-delay:.38s">`;
  for(let r=0;r<rows.length;r++){
    const ry=rowsTop+r*(rowH+rowGap);
    const cy=ry+rowH/2;
    const winStr=rows[r].win.map(w=>`${w[0]}:00&#8211;${w[1]}:00`).join(', ');
    svg+=`<text x="${tlX-12}" y="${cy+4}" text-anchor="end" font-family="Inter,sans-serif" font-size="11" fill="#F0F0F0">${rows[r].name}</text>`;
    svg+=`<rect class="${NS}-trk" x="${tlX}" y="${ry}" width="${tlW}" height="${rowH}" rx="4" fill="#101010" stroke="rgba(255,255,255,0.06)" stroke-width="1"><title>${rows[r].name} &#183; learned ON ${winStr}</title></rect>`;
  }
  svg+=`</g>`;

  // learned ON windows (grow from left; hover a bar to focus, siblings dim)
  svg+=`<g class="${NS}-rows">`;
  for(let r=0;r<rows.length;r++){
    const ry=rowsTop+r*(rowH+rowGap);
    const isCoffee=rows[r].name==='Coffee maker';
    for(let w=0;w<rows[r].win.length;w++){
      const a=rows[r].win[w][0], b=rows[r].win[w][1];
      const bx=hourToX(a), bw=hourToX(b)-hourToX(a);
      const hilite=isCoffee; // single amber highlight: the self-learned 6-8am coffee rule
      if(hilite){
        svg+=`<rect class="${NS}-bar ${NS}-amber" x="${bx.toFixed(1)}" y="${ry+4}" width="${bw.toFixed(1)}" height="${rowH-8}" rx="3" fill="rgba(232,168,56,0.35)" stroke="#E8A838" stroke-width="1.4"><title>${rows[r].name}: learned ON ${a}:00&#8211;${b}:00 &#183; headline self-learned rule</title></rect>`;
      } else {
        svg+=`<rect class="${NS}-bar ${NS}-bga" style="animation-delay:${(0.5+r*0.09+w*0.06).toFixed(2)}s" x="${bx.toFixed(1)}" y="${ry+4}" width="${bw.toFixed(1)}" height="${rowH-8}" rx="3" fill="rgba(13,115,119,0.35)" stroke="#14A8AD" stroke-width="1.2"><title>${rows[r].name}: learned ON ${a}:00&#8211;${b}:00</title></rect>`;
      }
    }
  }
  svg+=`</g>`;

  // muted "now" vertical line drawn last so it sits above tracks
  svg+=`<g class="${NS}-fi" style="animation-delay:1.05s"><title>now &#8776; 06:24</title>`;
  svg+=`<line x1="${nowX.toFixed(1)}" y1="${rowsTop-6}" x2="${nowX.toFixed(1)}" y2="${gridBottom+4}" stroke="#909090" stroke-width="1.2" stroke-dasharray="3 2"/>`;
  svg+=`<text x="${nowX.toFixed(1)}" y="${rowsTop-10}" text-anchor="middle" font-family="Inter,sans-serif" font-size="9.5" fill="#909090">now</text>`;
  svg+=`</g>`;

  // legend for ON window
  const lgY=gridBottom+30;
  svg+=`<g class="${NS}-fi" style="animation-delay:1s">`;
  svg+=`<rect x="140" y="${lgY-9}" width="14" height="10" rx="2" fill="rgba(13,115,119,0.35)" stroke="#14A8AD" stroke-width="1.1"/>`;
  svg+=`<text x="160" y="${lgY}" font-family="Inter,sans-serif" font-size="10" fill="#707070">learned ON window</text>`;
  svg+=`<rect x="296" y="${lgY-9}" width="14" height="10" rx="2" fill="rgba(232,168,56,0.35)" stroke="#E8A838" stroke-width="1.1"/>`;
  svg+=`<text x="316" y="${lgY}" font-family="Inter,sans-serif" font-size="10" fill="#707070">key morning rule</text>`;
  svg+=`</g>`;

  // ---------- footnote ----------
  svg+=`<text class="${NS}-fi" style="animation-delay:1.1s" x="24" y="${H-12}" font-family="Inter,sans-serif" font-size="10.5" fill="#909090">Schedule rules learned automatically from routine, no manual programming &#183; Raspberry Pi</text>`;

  svg+=`</svg>`;
  return svg;
}

/* ==== libraryRec ==== */
function viz_libraryRec(){
  const W=760, H=496;
  const COL={bg:"#141414",panel:"#1A1A1A",panel2:"#101010",teal:"#14A8AD",tealDim:"#0D7377",
    f12:"rgba(13,115,119,0.12)",f20:"rgba(13,115,119,0.2)",f35:"rgba(13,115,119,0.35)",
    amber:"#E8A838",text:"#F0F0F0",muted:"#909090",tick:"#707070",grid:"#262626",faint:"rgba(255,255,255,0.06)"};
  const NS="viz_libraryRec";

  // (1) LDA topic mixture, sums to 100
  const topics=[
    {name:"Mystery",pct:38},
    {name:"Historical",pct:27},
    {name:"Sci-Fi",pct:21},
    {name:"Biography",pct:14}
  ];
  // (4) Ranked recommendations, genre labels + relevance scores
  const recs=[
    {label:"Historical fiction",score:0.94,top:true},
    {label:"Mystery / thriller",score:0.89},
    {label:"Literary fiction",score:0.83},
    {label:"Sci-fi",score:0.77},
    {label:"Biography",score:0.71}
  ];

  let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" style="width:100%;max-width:760px;height:auto;display:block" role="img" aria-label="Library book recommender pipeline: user-intent LDA topic mixture (Mystery 38 percent, Historical 27 percent, Sci-Fi 21 percent, Biography 14 percent) plus a reading-history vector feed a CatBoost plus AdaBoost ensemble, producing a ranked recommendation list led by Historical fiction at 0.94, then Mystery thriller 0.89, Literary fiction 0.83, Sci-fi 0.77, Biography 0.71. Deployed live on the library site.">';

  // prefixed styles: hover always on; ALL motion gated behind prefers-reduced-motion
  svg+='<style>'
    +'.'+NS+'-titem,.'+NS+'-row,.'+NS+'-tok,.'+NS+'-node,.'+NS+'-tag{cursor:default}'
    +'.'+NS+'-tgroup:hover .'+NS+'-titem{opacity:.45}'
    +'.'+NS+'-titem:hover{opacity:1}'
    +'.'+NS+'-titem:hover .'+NS+'-bar{fill:rgba(13,115,119,0.55);stroke-width:1.4}'
    +'.'+NS+'-list:hover .'+NS+'-row{opacity:.5}'
    +'.'+NS+'-row:hover{opacity:1;transform:translateY(-1px)}'
    +'.'+NS+'-row:hover .'+NS+'-rowbg{stroke:#14A8AD;stroke-width:1.4}'
    +'.'+NS+'-row:hover .'+NS+'-rowtop{stroke-width:2}'
    +'.'+NS+'-tok:hover{stroke:#14A8AD;stroke-width:1.4}'
    +'.'+NS+'-node:hover .'+NS+'-nodebox{stroke-width:2;fill:'+COL.f20+'}'
    +'.'+NS+'-tag:hover .'+NS+'-tagbg{fill:rgba(232,168,56,0.18)}'
    +'@media (prefers-reduced-motion: no-preference){'
    +'.'+NS+'-titem,.'+NS+'-row{transition:opacity .18s ease,transform .18s ease}'
    +'.'+NS+'-bar,.'+NS+'-rowbg,.'+NS+'-rowtop,.'+NS+'-tok,.'+NS+'-nodebox,.'+NS+'-tagbg{transition:fill .2s ease,stroke .2s ease,stroke-width .15s ease}'
    +'@keyframes '+NS+'-in{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}'
    +'.'+NS+'-in{animation:'+NS+'-in .45s cubic-bezier(.22,.61,.36,1) both}'
    +'@keyframes '+NS+'-growx{from{transform:scaleX(.001)}to{transform:scaleX(1)}}'
    +'.'+NS+'-grow{transform-box:fill-box;transform-origin:left center;animation:'+NS+'-growx .5s cubic-bezier(.22,.61,.36,1) both}'
    +'@keyframes '+NS+'-drawin{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}'
    +'.'+NS+'-draw{stroke-dasharray:1 1;animation:'+NS+'-drawin .45s ease-out both}'
    +'@keyframes '+NS+'-pop{0%{opacity:0;transform:scale(.85)}70%{opacity:1;transform:scale(1.03)}100%{opacity:1;transform:none}}'
    +'.'+NS+'-pop{transform-box:fill-box;transform-origin:center;animation:'+NS+'-pop .4s cubic-bezier(.22,.61,.36,1) both}'
    +'@keyframes '+NS+'-fade{from{opacity:0}to{opacity:1}}'
    +'.'+NS+'-tokin{animation:'+NS+'-fade .4s ease-out both}'
    +'@keyframes '+NS+'-dash{to{stroke-dashoffset:-32}}'
    +'@keyframes '+NS+'-dashin{from{opacity:0}to{opacity:.75}}'
    +'.'+NS+'-dashflow{stroke-dasharray:4 12;animation:'+NS+'-dashin .6s ease-out 1.1s both,'+NS+'-dash 2.6s linear 1.1s infinite}'
    +'@keyframes '+NS+'-ping{0%{opacity:.8;transform:scale(1)}80%{opacity:0;transform:scale(2.7)}100%{opacity:0;transform:scale(2.7)}}'
    +'.'+NS+'-ping{transform-box:fill-box;transform-origin:center;animation:'+NS+'-ping 3s ease-out 1.8s infinite}'
    +'}'
    +'</style>';

  // subtle static amber glow for the key highlight (top match)
  svg+='<defs><filter id="'+NS+'-glowA" x="-80%" y="-80%" width="260%" height="260%">'
    +'<feDropShadow dx="0" dy="0" stdDeviation="2.6" flood-color="'+COL.amber+'" flood-opacity="0.4"/>'
    +'</filter></defs>';

  svg+='<rect x="0" y="0" width="'+W+'" height="'+H+'" fill="'+COL.bg+'"/>';

  // ---- title block ----
  svg+='<g class="'+NS+'-in">';
  svg+='<text x="22" y="30" font-family="Inter,sans-serif" font-size="13.5" font-weight="600" fill="'+COL.text+'">Intent + history &#8594; ranked recommendations</text>';
  svg+='<text x="22" y="48" font-family="Inter,sans-serif" font-size="11" fill="'+COL.muted+'">LDA intent mixture + reading-history vector &#8594; gradient-boosting ensemble</text>';
  svg+='</g>';

  // headline tag (amber, reserved), deployed live; pops in last, dot pings gently
  const tagText="Deployed live on the library site", tagW=224, tagX=W-22-tagW, tagY=20, tagH=24;
  svg+='<g class="'+NS+'-tag '+NS+'-pop" style="animation-delay:1.2s"><title>Key highlight &#183; model deployed live on the library site</title>';
  svg+='<rect class="'+NS+'-tagbg" x="'+tagX+'" y="'+tagY+'" width="'+tagW+'" height="'+tagH+'" rx="12" fill="rgba(232,168,56,0.12)" stroke="'+COL.amber+'" stroke-width="1.2"/>';
  svg+='<circle class="'+NS+'-ping" cx="'+(tagX+16)+'" cy="'+(tagY+tagH/2)+'" r="4.5" fill="none" stroke="'+COL.amber+'" stroke-width="1" opacity="0"/>';
  svg+='<circle cx="'+(tagX+16)+'" cy="'+(tagY+tagH/2)+'" r="3.4" fill="'+COL.amber+'" filter="url(#'+NS+'-glowA)"/>';
  svg+='<text x="'+(tagX+28)+'" y="'+(tagY+tagH/2+4)+'" font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="'+COL.amber+'">'+tagText+'</text>';
  svg+='</g>';

  // ================= INPUTS COLUMN (left) =================
  const inX=22, inW=300;

  // (1) LDA topic mixture panel
  const lpY=74, lpH=132;
  svg+='<g class="'+NS+'-in" style="animation-delay:.05s">';
  svg+='<rect x="'+inX+'" y="'+lpY+'" width="'+inW+'" height="'+lpH+'" rx="6" fill="'+COL.panel+'" stroke="'+COL.grid+'" stroke-width="1"/>';
  svg+='<text x="'+(inX+14)+'" y="'+(lpY+20)+'" font-family="Inter,sans-serif" font-size="11.5" font-weight="600" fill="'+COL.text+'">User-intent topic mixture</text>';
  svg+='<text x="'+(inX+14)+'" y="'+(lpY+35)+'" font-family="Inter,sans-serif" font-size="10" fill="'+COL.tick+'">LDA &#183; 4 topics &#183; sums to 100%</text>';

  const barX=inX+96, barTrack=(inX+inW-14)-barX, tBarH=12, tGap=20, tStartY=lpY+52;
  svg+='<g class="'+NS+'-tgroup">';
  for(let i=0;i<topics.length;i++){
    const t=topics[i], by=tStartY+i*tGap, bw=barTrack*(t.pct/100);
    svg+='<g class="'+NS+'-titem"><title>'+t.name+' &#183; '+t.pct+'% of intent</title>';
    svg+='<text x="'+(barX-8)+'" y="'+(by+tBarH-2.5)+'" text-anchor="end" font-family="Inter,sans-serif" font-size="10.5" fill="'+COL.muted+'">'+t.name+'</text>';
    svg+='<rect x="'+barX+'" y="'+by+'" width="'+barTrack+'" height="'+tBarH+'" rx="3" fill="'+COL.faint+'"/>';
    svg+='<rect class="'+NS+'-bar '+NS+'-grow" style="animation-delay:'+(0.2+0.07*i).toFixed(2)+'s" x="'+barX+'" y="'+by+'" width="'+bw.toFixed(1)+'" height="'+tBarH+'" rx="3" fill="'+COL.f35+'" stroke="'+COL.teal+'" stroke-width="1"/>';
    svg+='<text x="'+(barX+bw+8)+'" y="'+(by+tBarH-2.5)+'" font-family="Inter,sans-serif" font-size="10.5" font-weight="600" fill="'+COL.teal+'">'+t.pct+'%</text>';
    svg+='</g>';
  }
  svg+='</g>';
  svg+='</g>';

  // (2) reading-history vector chip
  const cY=lpY+lpH+14, cH=44;
  svg+='<g class="'+NS+'-in" style="animation-delay:.15s">';
  svg+='<rect x="'+inX+'" y="'+cY+'" width="'+inW+'" height="'+cH+'" rx="6" fill="'+COL.panel2+'" stroke="'+COL.grid+'" stroke-width="1"/>';
  svg+='<text x="'+(inX+14)+'" y="'+(cY+18)+'" font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="'+COL.text+'">Reading-history vector</text>';
  // small token cells
  const tokVals=[0.8,0.3,0.95,0.55,0.2,0.7,0.4,0.85];
  const tokX=inX+150, tokW=15, tokG=3, tokTop=cY+12, tokH=20;
  svg+='<text x="'+(inX+14)+'" y="'+(cY+34)+'" font-family="Inter,sans-serif" font-size="10" fill="'+COL.tick+'">embedded token</text>';
  for(let i=0;i<tokVals.length;i++){
    const tx=tokX+i*(tokW+tokG), op=(0.12+0.23*tokVals[i]).toFixed(3);
    svg+='<rect class="'+NS+'-tok '+NS+'-tokin" style="animation-delay:'+(0.3+0.04*i).toFixed(2)+'s" x="'+tx+'" y="'+tokTop+'" width="'+tokW+'" height="'+tokH+'" rx="2" fill="rgba(13,115,119,'+op+')" stroke="'+COL.tealDim+'" stroke-width="1"><title>history token '+(i+1)+' &#183; weight '+tokVals[i]+'</title></rect>';
  }
  svg+='</g>';

  // ================= ENSEMBLE NODE (center-right of inputs) =================
  const nodeX=inX+inW+62, nodeW=298, nodeY=120, nodeH=70;
  // (3) arrows from inputs into node, draw in, then carry a calm flowing dash
  const aFromX=inX+inW, aMidX=nodeX-10;
  const lda_cy=lpY+lpH/2, hist_cy=cY+cH/2, node_cy=nodeY+nodeH/2;
  const dLda='M'+aFromX+','+lda_cy.toFixed(1)+' C'+(aFromX+30)+','+lda_cy.toFixed(1)+' '+(aMidX-30)+','+node_cy+' '+aMidX+','+node_cy;
  const dHist='M'+aFromX+','+hist_cy.toFixed(1)+' C'+(aFromX+30)+','+hist_cy.toFixed(1)+' '+(aMidX-30)+','+node_cy+' '+aMidX+','+node_cy;
  svg+='<path class="'+NS+'-draw" style="animation-delay:.5s" pathLength="1" d="'+dLda+'" fill="none" stroke="'+COL.tealDim+'" stroke-width="1.4"/>';
  svg+='<path class="'+NS+'-draw" style="animation-delay:.56s" pathLength="1" d="'+dHist+'" fill="none" stroke="'+COL.tealDim+'" stroke-width="1.4"/>';
  svg+='<path class="'+NS+'-dashflow" d="'+dLda+'" fill="none" stroke="'+COL.teal+'" stroke-width="1.2" opacity="0"/>';
  svg+='<path class="'+NS+'-dashflow" d="'+dHist+'" fill="none" stroke="'+COL.teal+'" stroke-width="1.2" opacity="0"/>';
  svg+='<path class="'+NS+'-in" style="animation-delay:.85s" d="M'+(aMidX-7)+','+(node_cy-5)+' L'+aMidX+','+node_cy+' L'+(aMidX-7)+','+(node_cy+5)+'" fill="none" stroke="'+COL.teal+'" stroke-width="1.4"/>';

  // node box
  svg+='<g class="'+NS+'-node '+NS+'-pop" style="animation-delay:.6s"><title>CatBoost + AdaBoost ensemble &#183; combines LDA topic mixture + reading-history vector</title>';
  svg+='<rect class="'+NS+'-nodebox" x="'+nodeX+'" y="'+nodeY+'" width="'+nodeW+'" height="'+nodeH+'" rx="8" fill="'+COL.f12+'" stroke="'+COL.teal+'" stroke-width="1.4"/>';
  svg+='<text x="'+(nodeX+nodeW/2)+'" y="'+(nodeY+30)+'" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="700" fill="'+COL.text+'">CatBoost + AdaBoost ensemble</text>';
  svg+='<text x="'+(nodeX+nodeW/2)+'" y="'+(nodeY+50)+'" text-anchor="middle" font-family="Inter,sans-serif" font-size="10.5" fill="'+COL.muted+'">combines topic vector + history vector</text>';
  svg+='</g>';

  // arrow from node DOWN into ranked list
  const listY=286;
  const nodeBotX=nodeX+nodeW/2;
  svg+='<line class="'+NS+'-draw" style="animation-delay:.9s" pathLength="1" x1="'+nodeBotX+'" y1="'+(nodeY+nodeH)+'" x2="'+nodeBotX+'" y2="'+(listY-22)+'" stroke="'+COL.tealDim+'" stroke-width="1.4"/>';
  svg+='<line class="'+NS+'-dashflow" x1="'+nodeBotX+'" y1="'+(nodeY+nodeH)+'" x2="'+nodeBotX+'" y2="'+(listY-22)+'" stroke="'+COL.teal+'" stroke-width="1.2" opacity="0"/>';
  svg+='<path class="'+NS+'-in" style="animation-delay:1.05s" d="M'+(nodeBotX-5)+','+(listY-28)+' L'+nodeBotX+','+(listY-20)+' L'+(nodeBotX+5)+','+(listY-28)+'" fill="none" stroke="'+COL.teal+'" stroke-width="1.4"/>';
  // caption placed BESIDE the arrow (left-aligned) so it never overlaps the connector/arrowhead
  svg+='<text class="'+NS+'-in" style="animation-delay:1.05s" x="'+(nodeBotX+12)+'" y="'+(nodeY+nodeH+15)+'" font-family="Inter,sans-serif" font-size="10" fill="'+COL.tick+'">rank by relevance score</text>';

  // ================= CENTERPIECE: RANKED RECOMMENDATION LIST =================
  const listX=22, listW=W-44;
  svg+='<g class="'+NS+'-in" style="animation-delay:.8s">';
  svg+='<text x="'+listX+'" y="'+(listY-6)+'" font-family="Inter,sans-serif" font-size="11.5" font-weight="600" fill="'+COL.text+'">Ranked recommendations</text>';
  svg+='<text x="'+(listX+listW)+'" y="'+(listY-6)+'" text-anchor="end" font-family="Inter,sans-serif" font-size="10" fill="'+COL.tick+'">relevance score &#8226; top match highlighted</text>';
  svg+='</g>';

  const rowH=32, rowG=6, rankW=30, labelX=listX+rankW+14, scoreBarX=listX+300;
  const scoreTrack=(listX+listW-58)-scoreBarX, maxScore=1.0;
  svg+='<g class="'+NS+'-list">';
  for(let i=0;i<recs.length;i++){
    const r=recs[i], ry=listY+8+i*(rowH+rowG);
    const isTop=r.top;
    const rowStroke=isTop?COL.amber:COL.grid;
    const rowFill=isTop?"rgba(232,168,56,0.10)":COL.panel;
    const barFill=isTop?COL.amber:COL.f35;
    const barStroke=isTop?COL.amber:COL.teal;
    const scoreColor=isTop?COL.amber:COL.teal;
    const labelColor=COL.text;
    const bw=scoreTrack*(r.score/maxScore);

    svg+='<g class="'+NS+'-row"><title>#'+(i+1)+' '+r.label+' &#183; relevance '+r.score.toFixed(2)+(isTop?' &#183; top match':'')+'</title>';
    svg+='<g class="'+NS+'-in" style="animation-delay:'+(0.75+0.06*i).toFixed(2)+'s">';
    svg+='<rect class="'+(isTop?NS+'-rowtop':NS+'-rowbg')+'" x="'+listX+'" y="'+ry+'" width="'+listW+'" height="'+rowH+'" rx="5" fill="'+rowFill+'" stroke="'+rowStroke+'" stroke-width="'+(isTop?'1.4':'1')+'"/>';
    // rank number
    svg+='<text x="'+(listX+16)+'" y="'+(ry+rowH/2+4.5)+'" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="'+(isTop?COL.amber:COL.tick)+'">'+(i+1)+'</text>';
    // label
    svg+='<text x="'+labelX+'" y="'+(ry+rowH/2+4.5)+'" font-family="Inter,sans-serif" font-size="'+(isTop?'12.5':'12')+'" font-weight="'+(isTop?'600':'500')+'" fill="'+labelColor+'">'+r.label+(isTop?'  &#9733;':'')+'</text>';
    // score bar track
    svg+='<rect x="'+scoreBarX+'" y="'+(ry+rowH/2-5)+'" width="'+scoreTrack+'" height="10" rx="3" fill="'+COL.faint+'"/>';
    svg+='<rect class="'+NS+'-grow" style="animation-delay:'+(0.82+0.06*i).toFixed(2)+'s" x="'+scoreBarX+'" y="'+(ry+rowH/2-5)+'" width="'+bw.toFixed(1)+'" height="10" rx="3" fill="'+barFill+'" stroke="'+barStroke+'" stroke-width="1"'+(isTop?' filter="url(#'+NS+'-glowA)"':'')+'/>';
    // score value
    svg+='<text x="'+(listX+listW-8)+'" y="'+(ry+rowH/2+4)+'" text-anchor="end" font-family="Inter,sans-serif" font-size="11.5" font-weight="'+(isTop?'700':'600')+'" fill="'+scoreColor+'">'+r.score.toFixed(2)+'</text>';
    svg+='</g>';
    svg+='</g>';
  }
  svg+='</g>';

  svg+='</svg>';
  return svg;
}

/* ==== itemPlan ==== */
function viz_itemPlan(){
  const W = 760;
  const C = {
    bg:'#141414', panel:'#1A1A1A', deep:'#101010', grid:'#262626',
    teal:'#0D7377', tealBright:'#14A8AD',
    f12:'rgba(13,115,119,0.12)', f20:'rgba(13,115,119,0.2)', f35:'rgba(13,115,119,0.35)',
    amber:'#E8A838', text:'#F0F0F0', muted:'#909090', tick:'#707070',
    faint:'rgba(255,255,255,0.06)'
  };
  const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const r1 = n => Math.round(n*10)/10;

  // ---- data ----
  const cols = ['Flagship','Urban','Suburban','Rural'];
  const rows = ['Seasonal','Core','Premium','Value','Local'];
  // relative store count per cluster (sums ~1.0); Suburban largest, Flagship smallest
  const share = { Flagship:0.10, Urban:0.24, Suburban:0.42, Rural:0.24 };
  const storeN = { Flagship:248, Urban:596, Suburban:1042, Rural:596 };
  // assortment depth 1..4 per [row][col]; depth 5 marks the amber priority cells
  // priority cells: Premium x Flagship, Local x Rural, Seasonal x Urban
  const depth = [
    // Flagship, Urban, Suburban, Rural
    [3, 5, 4, 2],  // Seasonal  -> Urban priority
    [4, 4, 4, 3],  // Core
    [5, 3, 3, 1],  // Premium   -> Flagship priority
    [2, 3, 4, 4],  // Value
    [2, 2, 3, 5]   // Local     -> Rural priority
  ];
  const tealFill = v => v<=1 ? C.f12 : v===2 ? C.f20 : v===3 ? C.f35 : C.teal;
  const tealStroke = v => v>=4 ? C.tealBright : C.grid;
  const depthWord = v => v>=4 ? 'deep' : v===3 ? 'broad' : v===2 ? 'curated' : 'edited';

  // ---- layout ----
  const padL = 16, padT = 16;
  const labelW = 86;
  const gridX = padL + labelW + 8;
  const gridRight = W - padL - 18;
  const gridW = gridRight - gridX;
  const nCols = cols.length, nRows = rows.length;
  const gap = 6;
  const cellW = (gridW - gap*(nCols-1)) / nCols;
  const colCx = i => gridX + i*(cellW+gap) + cellW/2;

  // cluster band (part a)
  const bubY = 118;          // bubble centre row
  const matTop = 200;        // matrix cells start
  const cellH = 30;
  const gridH = cellH*nRows + gap*(nRows-1);
  const matBottom = matTop + gridH;
  const colLabY = matBottom + 15;   // column labels under matrix
  const legY = matBottom + 42;      // legend + sparkline band (extra gap below col labels)
  const noteY = legY + 24;
  const H = noteY + 14;

  let s = '';
  s += `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" style="width:100%;max-width:760px;height:auto;display:block" role="img" aria-label="Two-part retail item plan. Part a: four store clusters from K-means, Flagship Urban Suburban and Rural, shown as bubbles sized by relative store count with Suburban the largest. Part b centerpiece: a five-by-four assortment-depth matrix, rows Seasonal Core Premium Value Local against the four clusters, cells shaded teal by planned assortment depth with three amber priority cells, Seasonal in Urban, Premium in Flagship and Local in Rural. Headline: forecasting at store-item granularity across about 2,482 stores.">`;

  // ---- styles (prefixed; resting state = final state with all motion stripped) ----
  s += `<style>`
    // hover affordances (instant state changes; their easing lives in the motion-safe block)
    + `.viz_itemPlan_bub{transform-box:fill-box;transform-origin:center}`
    + `.viz_itemPlan_ba:hover .viz_itemPlan_bub{opacity:.55}`
    + `.viz_itemPlan_ba .viz_itemPlan_bub:hover{opacity:1;transform:scale(1.05)}`
    + `.viz_itemPlan_cellg{transform-box:fill-box;transform-origin:center;cursor:default}`
    + `.viz_itemPlan_mx:hover .viz_itemPlan_cellg{opacity:.5}`
    + `.viz_itemPlan_mx .viz_itemPlan_cellg:hover{opacity:1;transform:scale(1.035)}`
    + `.viz_itemPlan_cellg:hover .viz_itemPlan_cr{stroke:${C.tealBright};stroke-width:1.6}`
    + `.viz_itemPlan_crp{cursor:pointer;filter:drop-shadow(0 0 3px rgba(232,168,56,0.3))}`
    + `.viz_itemPlan_cellg:hover .viz_itemPlan_crp{stroke-width:2;filter:drop-shadow(0 0 7px rgba(232,168,56,0.45))}`
    + `.viz_itemPlan_hl{filter:drop-shadow(0 0 8px rgba(232,168,56,0.28))}`
    + `.viz_itemPlan_lg:hover .viz_itemPlan_lgs{stroke:${C.tealBright}}`
    + `.viz_itemPlan_scan{opacity:0;pointer-events:none}`
    // entrance choreography + ambient motion + hover easing (motion-safe only)
    + `@media (prefers-reduced-motion: no-preference){`
    +   `.viz_itemPlan_bub{transition:opacity .2s ease,transform .2s ease}`
    +   `.viz_itemPlan_cellg{transition:opacity .18s ease,transform .18s ease}`
    +   `.viz_itemPlan_cr{transition:stroke .18s ease,stroke-width .18s ease}`
    +   `.viz_itemPlan_lg .viz_itemPlan_lgs{transition:stroke .18s ease}`
    +   `.viz_itemPlan_cellg:hover .viz_itemPlan_crp{animation:none}`
    +   `.viz_itemPlan_fx{animation:viz_itemPlan_fade .45s ease-out both}`
    +   `.viz_itemPlan_rise{animation:viz_itemPlan_riseK .4s ease-out both}`
    +   `.viz_itemPlan_pop{transform-box:fill-box;transform-origin:center;animation:viz_itemPlan_popK .5s cubic-bezier(.2,.8,.3,1) both}`
    +   `.viz_itemPlan_dot{transform-box:fill-box;transform-origin:center;animation:viz_itemPlan_popK .3s ease-out both;animation-delay:1.3s}`
    +   `.viz_itemPlan_spark{stroke-dasharray:240;stroke-dashoffset:240;animation:viz_itemPlan_draw .6s ease-out both;animation-delay:.95s}`
    +   `.viz_itemPlan_crp{animation:viz_itemPlan_glow 3.4s ease-in-out infinite;animation-delay:1.6s}`
    +   `.viz_itemPlan_scan{animation:viz_itemPlan_scanK 7s linear infinite;animation-delay:2s}`
    +   `@keyframes viz_itemPlan_fade{from{opacity:0}to{opacity:1}}`
    +   `@keyframes viz_itemPlan_riseK{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}`
    +   `@keyframes viz_itemPlan_popK{0%{opacity:0;transform:scale(.5)}70%{opacity:1;transform:scale(1.06)}100%{opacity:1;transform:scale(1)}}`
    +   `@keyframes viz_itemPlan_draw{from{stroke-dashoffset:240}to{stroke-dashoffset:0}}`
    +   `@keyframes viz_itemPlan_glow{0%,100%{filter:drop-shadow(0 0 2px rgba(232,168,56,0.15))}50%{filter:drop-shadow(0 0 8px rgba(232,168,56,0.5))}}`
    +   `@keyframes viz_itemPlan_scanK{0%{transform:translateY(0);opacity:0}10%{opacity:.9}88%{opacity:.9}100%{transform:translateY(${r1(gridH-12)}px);opacity:0}}`
    + `}`
    + `</style>`;

  // ---- background ----
  s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${C.bg}"/>`;
  s += `<rect x="${padL-6}" y="${padT-6}" width="${W-2*padL+12}" height="${H-2*padT+12}" rx="8" fill="${C.panel}" stroke="${C.grid}"/>`;

  // ---- title block ----
  s += `<text class="viz_itemPlan_fx" x="${padL+2}" y="${padT+14}" font-family="Inter,sans-serif" font-size="13.5" font-weight="600" fill="${C.text}">Cluster stores &#8594; plan assortment per cluster</text>`;
  s += `<text class="viz_itemPlan_fx" style="animation-delay:.06s" x="${padL+2}" y="${padT+31}" font-family="Inter,sans-serif" font-size="11" fill="${C.muted}">K-means store clusters &#183; assortment depth planned for each cluster</text>`;

  // ---- headline metric (amber, top-right, subtle glow) ----
  const hx = W - padL - 2;
  s += `<g class="viz_itemPlan_fx" style="animation-delay:.08s"><title>headline: ~2,482 stores forecast at store-item granularity</title>`
    + `<text class="viz_itemPlan_hl" x="${hx}" y="${padT+15}" text-anchor="end" font-family="Inter,sans-serif" font-size="20" font-weight="700" fill="${C.amber}">~2,482 stores</text>`
    + `<text x="${hx}" y="${padT+31}" text-anchor="end" font-family="Inter,sans-serif" font-size="11" fill="${C.muted}">forecast at store-item granularity</text></g>`;

  // ---- section (a) label ----
  s += `<text class="viz_itemPlan_fx" style="animation-delay:.05s" x="${padL+2}" y="68" font-family="Inter,sans-serif" font-size="10" fill="${C.tick}">(a) STORE CLUSTERS &#183; sized by relative store count</text>`;
  s += `<text class="viz_itemPlan_fx" style="animation-delay:.05s" x="${hx}" y="68" text-anchor="end" font-family="Inter,sans-serif" font-size="10" fill="${C.tick}">sales velocity &#183; format &#183; regional demand &#183; item perf.</text>`;

  // ---- cluster bubbles (part a): pop in staggered, hover raises + dims siblings ----
  s += `<g class="viz_itemPlan_ba">`;
  for(let i=0;i<nCols;i++){
    const name = cols[i];
    const cx = colCx(i);
    const rr = 11 + Math.sqrt(share[name]) * 32;   // area ~ store count
    const isLargest = name==='Suburban';
    const fill = isLargest ? C.f35 : C.f20;
    const stroke = isLargest ? C.tealBright : C.teal;
    s += `<g class="viz_itemPlan_pop" style="animation-delay:${(0.12+i*0.07).toFixed(2)}s">`
      + `<g class="viz_itemPlan_bub">`
      + `<title>${esc(name)} cluster &#183; ${storeN[name]} stores (${Math.round(share[name]*100)}% of fleet)</title>`
      + `<circle cx="${r1(cx)}" cy="${bubY}" r="${r1(rr)}" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>`
      + `<text x="${r1(cx)}" y="${bubY+4}" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="${C.text}">${Math.round(share[name]*100)}%</text>`
      + `</g>`
      // cluster name + count under bubble (outside hover group so labels never shift)
      + `<text x="${r1(cx)}" y="${bubY+rr+16}" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="${C.text}">${name}</text>`
      + `<text x="${r1(cx)}" y="${bubY+rr+29}" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" fill="${C.muted}">${storeN[name]} stores</text>`
      + `</g>`;
  }
  s += `</g>`;

  // ---- divider between (a) and (b) ----
  s += `<g class="viz_itemPlan_fx" style="animation-delay:.35s">`
    + `<line x1="${padL+2}" y1="180" x2="${W-padL-2}" y2="180" stroke="${C.grid}"/>`
    + `<text x="${padL+2}" y="${matTop-8}" font-family="Inter,sans-serif" font-size="10" fill="${C.tick}">(b) ASSORTMENT PLAN &#183; category depth per cluster</text>`
    + `</g>`;

  // ---- column header connectors (link bubbles to matrix columns) ----
  s += `<g class="viz_itemPlan_fx" style="animation-delay:.4s">`;
  for(let i=0;i<nCols;i++){
    const cx = colCx(i);
    s += `<line x1="${r1(cx)}" y1="184" x2="${r1(cx)}" y2="${matTop-4}" stroke="${C.faint}" stroke-width="1"/>`;
  }
  s += `</g>`;

  // ---- row labels (fade in with their rows) ----
  for(let r=0;r<nRows;r++){
    const ry = matTop + r*(cellH+gap);
    s += `<text class="viz_itemPlan_fx" style="animation-delay:${(0.42+r*0.05).toFixed(2)}s" x="${gridX-12}" y="${r1(ry+cellH/2+3.5)}" text-anchor="end" font-family="Inter,sans-serif" font-size="11" fill="${C.text}">${rows[r]}</text>`;
  }

  // ---- matrix cells (part b, centerpiece): staggered rise-in, hover dims siblings ----
  s += `<g class="viz_itemPlan_mx">`;
  let delay = 0.45;
  for(let r=0;r<nRows;r++){
    const ry = matTop + r*(cellH+gap);
    for(let c=0;c<nCols;c++){
      const cx = gridX + c*(cellW+gap);
      const v = depth[r][c];
      const pri = v===5;
      const fill = pri ? C.amber : tealFill(v);
      const stroke = pri ? C.amber : tealStroke(v);
      const word = pri ? 'priority &#183; expanded assortment' : depthWord(v)+' assortment &#183; depth '+v+' of 4';
      delay += 0.025;
      s += `<g class="viz_itemPlan_rise" style="animation-delay:${delay.toFixed(3)}s"><g class="viz_itemPlan_cellg">`
        + `<title>${rows[r]} &#215; ${cols[c]}, ${word}</title>`
        + `<rect class="${pri?'viz_itemPlan_crp':'viz_itemPlan_cr'}" x="${r1(cx)}" y="${r1(ry)}" width="${r1(cellW)}" height="${cellH}" rx="3" fill="${fill}" stroke="${stroke}" stroke-width="${pri?1.3:0.75}">`
        + (pri ? `<animate attributeName="opacity" begin="click" dur="0.45s" values="1;.55;1"/>` : ``)
        + `</rect>`;
      // depth label inside cell + priority glyph (always light-on-fill, never dark-on-dark)
      if(pri){
        s += `<text x="${r1(cx+cellW/2)}" y="${r1(ry+cellH/2+4)}" text-anchor="middle" font-family="Inter,sans-serif" font-size="10.5" font-weight="700" fill="${C.deep}">PRIORITY</text>`;
      } else {
        const col = v>=4 ? C.text : C.muted;
        s += `<text x="${r1(cx+cellW/2)}" y="${r1(ry+cellH/2+4)}" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" fill="${col}">${depthWord(v)}</text>`;
      }
      s += `</g></g>`;
    }
  }
  s += `</g>`;

  // ---- ambient scanline drifting down the matrix (hidden at rest, motion-safe only) ----
  s += `<rect class="viz_itemPlan_scan" x="${r1(gridX-1)}" y="${matTop}" width="${r1(gridW+2)}" height="12" rx="3" fill="${C.f12}"/>`;

  // ---- compact column labels under the matrix ----
  for(let i=0;i<nCols;i++){
    const cx = colCx(i);
    s += `<text class="viz_itemPlan_fx" style="animation-delay:.95s" x="${r1(cx)}" y="${colLabY}" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" font-weight="600" fill="${C.muted}">${cols[i]}</text>`;
  }

  // ---- legend: depth ramp (bottom-left) ----
  const legItems = [
    {f:C.f12, t:'edited'},
    {f:C.f20, t:'curated'},
    {f:C.f35, t:'broad'},
    {f:C.teal, t:'deep'},
    {f:C.amber, t:'priority'}
  ];
  let lx = gridX - 12;
  s += `<text class="viz_itemPlan_fx" style="animation-delay:.95s" x="${lx}" y="${legY+1}" font-family="Inter,sans-serif" font-size="10" fill="${C.tick}">depth</text>`;
  lx += 36;
  for(let i=0;i<legItems.length;i++){
    const tip = legItems[i].t==='priority' ? 'priority &#183; expanded assortment' : legItems[i].t+' assortment &#183; depth '+(i+1)+' of 4';
    s += `<g class="viz_itemPlan_lg viz_itemPlan_fx" style="animation-delay:${(0.95+i*0.05).toFixed(2)}s"><title>${tip}</title>`
      + `<rect class="viz_itemPlan_lgs" x="${lx}" y="${legY-9}" width="12" height="12" rx="2" fill="${legItems[i].f}" stroke="${C.grid}" stroke-width="0.75"/>`
      + `<text x="${lx+17}" y="${legY+1}" font-family="Inter,sans-serif" font-size="10" fill="${C.muted}">${legItems[i].t}</text>`
      + `</g>`;
    lx += 17 + legItems[i].t.length*5.8 + 16;
  }

  // ---- tiny item-level forecast sparkline (corner: legend row, right side) ----
  const pts = [0.30,0.42,0.36,0.55,0.48,0.66,0.60,0.78,0.86];
  const spkW = 70, spkH = 18;
  const spkX = W - padL - 18 - spkW;
  const spkY = legY - 12;          // top of spark band
  const baseY = spkY + spkH;
  const stepx = spkW/(pts.length-1);
  let d = '';
  for(let p=0;p<pts.length;p++){
    const px = spkX + p*stepx;
    const py = baseY - pts[p]*spkH;
    d += (p===0?'M':'L') + r1(px) + ' ' + r1(py) + ' ';
  }
  const area = d + `L${r1(spkX+spkW)} ${r1(baseY)} L${r1(spkX)} ${r1(baseY)} Z`;
  const lastX = spkX+(pts.length-1)*stepx, lastY = baseY-pts[pts.length-1]*spkH;
  s += `<g class="viz_itemPlan_fx" style="animation-delay:.95s">`
    + `<title>item-level demand forecast &#183; trending up</title>`
    + `<text x="${spkX-8}" y="${legY+1}" text-anchor="end" font-family="Inter,sans-serif" font-size="10" fill="${C.tick}">item forecast</text>`
    + `<path d="${area}" fill="${C.f12}" stroke="none"/>`
    + `<path class="viz_itemPlan_spark" d="${d.trim()}" fill="none" stroke="${C.tealBright}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<circle class="viz_itemPlan_dot" cx="${r1(lastX)}" cy="${r1(lastY)}" r="2.4" fill="${C.tealBright}"/>`
    + `</g>`;

  // ---- footer note ----
  s += `<text class="viz_itemPlan_fx" style="animation-delay:1.05s" x="${padL+2}" y="${noteY}" font-family="Inter,sans-serif" font-size="10" fill="${C.tick}">forecast at store-item granularity &#183; assortment aligned to local demand</text>`;

  s += `</svg>`;
  return s;
}

/* ==== skillsMap ==== */
function viz_skillsMap(){
  const NS='viz_skillsMap';
  const W=760, H=620;

  // ---- helpers (self-contained) ----
  const PX=v=>Math.round(v*100)/100;
  const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const charW=6.18, padX=11, pillH=23;
  const pillW=t=>Math.round(t.length*charW+padX*2);

  // ---- category clusters (NON-quantified: no scores / numbers) ----
  const cats=[
    {name:'MODELING & ML', skills:['Causal Inference','Time Series Forecasting','Deep Learning','Reinforcement Learning','Unsupervised (t-SNE, LDA, K-means)','Ensemble Methods','Explainability','Predictive Maintenance']},
    {name:'NLP & SIGNAL', skills:['Topic Modeling','Intent Matching','Transliteration','FFT / Spectrograms','NLP Pipelines']},
    {name:'ENGINEERING & PLATFORMS', skills:['Python','R','SQL','Spark','GCP','AWS','Azure','Snowflake','MLFlow','Docker','Anaplan']},
    {name:'DOMAINS', skills:['Healthcare & Life Sciences','CPG & Retail','Energy & Utilities','Manufacturing','Financial Planning']}
  ];

  // ---- layout anchors: two balanced columns, hub centered above each pillset ----
  const LX=200, RX=560;          // hub centre x: left column / right column
  const HUB_TOP=96;              // top-row hub y
  const rowgap=31, pillStart=38; // vertical rhythm

  // vertical stack of centred pills below a hub
  const colCluster=(cx,hy,skills)=>{
    const out=[]; let y=hy+pillStart;
    for(const s of skills){ const w=pillW(s); out.push({t:s,x:cx-w/2,y:y,w:w}); y+=rowgap; }
    return {pills:out, bottom:y-rowgap+pillH};
  };
  // wrapped grid of centred rows below a hub (for many short pills)
  const gridCluster=(cx,hy,skills,rows)=>{
    const out=[]; let y=hy+pillStart, i=0; const colgap=10;
    for(const cnt of rows){
      const rs=skills.slice(i,i+cnt); i+=cnt;
      const ws=rs.map(pillW);
      let total=ws.reduce((a,b)=>a+b,0)+colgap*(rs.length-1);
      let x=cx-total/2;
      for(let k=0;k<rs.length;k++){ out.push({t:rs[k],x:x,y:y,w:ws[k]}); x+=ws[k]+colgap; }
      y+=rowgap;
    }
    return {pills:out, bottom:y-rowgap+pillH};
  };

  const mod=colCluster(LX,HUB_TOP,cats[0].skills);
  const nlp=colCluster(RX,HUB_TOP,cats[1].skills);
  const BOTHUB=Math.max(mod.bottom,nlp.bottom)+42;
  const eng=gridCluster(LX,BOTHUB,cats[2].skills,[3,3,3,2]); // 11 short pills, balanced rows
  const dom=colCluster(RX,BOTHUB,cats[3].skills);

  const regions=[
    {name:cats[0].name, hub:[LX,HUB_TOP], pills:mod.pills},
    {name:cats[1].name, hub:[RX,HUB_TOP], pills:nlp.pills},
    {name:cats[2].name, hub:[LX,BOTHUB], pills:eng.pills},
    {name:cats[3].name, hub:[RX,BOTHUB], pills:dom.pills}
  ];

  let svg='';
  svg+=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${W}px;height:auto;display:block" role="img" aria-label="Skillset map: a clustered network of four skill categories, Modeling and ML, NLP and Signal, Engineering and Platforms, and Domains, each a labelled hub connected to its skills as pill labels.">`;

  // prefixed styles: gentle resting-safe hub pulse + hover highlight on pills
  svg+=`<style>`;
  svg+=`@keyframes ${NS}-pulse{0%,100%{opacity:.55}50%{opacity:1}}`;
  svg+=`@media (prefers-reduced-motion: no-preference){.${NS}-ring{transform-box:fill-box;transform-origin:center;animation:${NS}-pulse 3.6s ease-in-out infinite}}`;
  svg+=`.${NS}-pill:hover .${NS}-pb{stroke:#14A8AD;stroke-width:1.5;fill:rgba(13,115,119,0.2)}`;
  svg+=`.${NS}-pill:hover .${NS}-pt{fill:#F0F0F0}`;
  svg+=`</style>`;

  // background
  svg+=`<rect x="0" y="0" width="${W}" height="${H}" fill="#1A1A1A"/>`;

  // faint vertical gutter divider between the two columns
  svg+=`<line x1="${W/2}" y1="84" x2="${W/2}" y2="${H-22}" stroke="#262626" stroke-width="1"/>`;

  // title block
  svg+=`<text x="24" y="32" font-family="Inter,sans-serif" font-size="13.5" font-weight="600" fill="#F0F0F0">Skillset map</text>`;
  svg+=`<text x="24" y="51" font-family="Inter,sans-serif" font-size="11" fill="#909090">Modeling &#183; Signal &#183; Engineering &#183; Domains</text>`;
  svg+=`<text x="${W-24}" y="44" text-anchor="end" font-family="Inter,sans-serif" font-size="10" fill="#707070">four clusters &#183; hover a skill to highlight</text>`;

  // ---- connectors first (under pills): hub bottom -> each pill top-centre ----
  for(const r of regions){
    const [hx,hy]=r.hub;
    for(const p of r.pills){
      const tx=p.x+p.w/2, ty=p.y;          // pill top-centre
      const my=(hy+ty)/2;                  // control midpoint
      svg+=`<path d="M${PX(hx)},${PX(hy+9)} C${PX(hx)},${PX(my)} ${PX(tx)},${PX(ty-12)} ${PX(tx)},${PX(ty)}" fill="none" stroke="rgba(13,115,119,0.35)" stroke-width="1"/>`;
    }
  }

  // ---- hubs (teal-bright dot + single amber accent ring) + category label ----
  for(const r of regions){
    const [hx,hy]=r.hub;
    svg+=`<g><title>${esc(r.name)}, ${r.pills.length} skills</title>`;
    svg+=`<circle class="${NS}-ring" cx="${hx}" cy="${hy}" r="9.5" fill="none" stroke="#E8A838" stroke-width="1.4"/>`;
    svg+=`<circle cx="${hx}" cy="${hy}" r="5" fill="#14A8AD"/>`;
    svg+=`<circle cx="${hx}" cy="${hy}" r="2" fill="#101010"/>`;
    svg+=`</g>`;
    // category label centred above the dot
    svg+=`<text x="${hx}" y="${hy-16}" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="600" letter-spacing="0.6" fill="#F0F0F0">${esc(r.name)}</text>`;
  }

  // ---- skill pills ----
  for(const r of regions){
    for(const p of r.pills){
      svg+=`<g class="${NS}-pill"><title>${esc(r.name)}: ${esc(p.t)}</title>`;
      svg+=`<rect class="${NS}-pb" x="${PX(p.x)}" y="${PX(p.y)}" width="${p.w}" height="${pillH}" rx="${pillH/2}" fill="#1A1A1A" stroke="#0D7377" stroke-width="1"/>`;
      svg+=`<text class="${NS}-pt" x="${PX(p.x+p.w/2)}" y="${PX(p.y+pillH/2+3.8)}" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" fill="#F0F0F0">${esc(p.t)}</text>`;
      svg+=`</g>`;
    }
  }

  svg+=`</svg>`;
  return svg;
}

/* ==== renderSkills, skills board (HTML) ==== */
function renderSkills(groups){
  var accents = [
    {dot:'#14A8AD', tintBg:'rgba(20,168,173,0.10)', tintBorder:'rgba(20,168,173,0.28)', tintText:'#7fd6da'},
    {dot:'#0D7377', tintBg:'rgba(13,115,119,0.12)', tintBorder:'rgba(13,115,119,0.30)', tintText:'#5db8bb'},
    {dot:'#2BB9A4', tintBg:'rgba(43,185,164,0.10)', tintBorder:'rgba(43,185,164,0.28)', tintText:'#8ad8cc'},
    {dot:'#E8A838', tintBg:'rgba(232,168,56,0.10)', tintBorder:'rgba(232,168,56,0.26)', tintText:'#e8c587'},
    {dot:'#1C8F9E', tintBg:'rgba(28,143,158,0.11)', tintBorder:'rgba(28,143,158,0.29)', tintText:'#74c2cd'},
    {dot:'#3FC9C2', tintBg:'rgba(63,201,194,0.10)', tintBorder:'rgba(63,201,194,0.27)', tintText:'#94ddd9'}
  ];
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  var css = ''
    + '.sk_board{font-family:inherit;color:#F0F0F0;box-sizing:border-box;}'
    + '.sk_board *{box-sizing:border-box;}'
    + '.sk_grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;width:100%;max-width:852px;margin:0 auto;}'
    + '.sk_card{position:relative;background:#1A1A1A;border:1px solid #262626;border-radius:14px;padding:18px 18px 16px 20px;overflow:hidden;}'
    + '.sk_card::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--sk_acc);}'
    + '.sk_head{display:flex;align-items:center;gap:9px;margin:0 0 14px;}'
    + '.sk_dot{width:9px;height:9px;border-radius:50%;background:var(--sk_acc);flex:0 0 auto;box-shadow:0 0 0 4px rgba(255,255,255,0.03);}'
    + '.sk_label{font-size:13px;font-weight:600;letter-spacing:.03em;text-transform:uppercase;color:#F0F0F0;line-height:1.3;}'
    + '.sk_chips{display:flex;flex-wrap:wrap;gap:7px;}'
    + '.sk_chip{font-size:12.5px;line-height:1.35;font-weight:500;color:var(--sk_ct);background:var(--sk_cbg);border:1px solid var(--sk_cbd);border-radius:7px;padding:5px 10px;white-space:normal;word-break:break-word;}'
    + '@media (prefers-reduced-motion: no-preference){'
    +   '.sk_card{opacity:0;transform:translateY(8px);animation:sk_rise .5s cubic-bezier(.2,.7,.3,1) forwards;}'
    +   '.sk_chip{transition:transform .18s ease,background .18s ease,border-color .18s ease;}'
    +   '.sk_chip:hover{transform:translateY(-2px);}'
    +   '@keyframes sk_rise{to{opacity:1;transform:translateY(0);}}'
    + '}'
    + '@media (max-width:680px){'
    +   '.sk_grid{grid-template-columns:1fr;gap:12px;}'
    +   '.sk_card{padding:16px 16px 14px 18px;}'
    +   '.sk_label{font-size:12px;}'
    +   '.sk_chip{font-size:12px;}'
    + '}';
  var html = '<div class="sk_board"><style>' + css + '</style><div class="sk_grid">';
  for(var g=0; g<groups.length; g++){
    var grp = groups[g];
    var a = accents[g % accents.length];
    var st = '--sk_acc:'+a.dot+';--sk_cbg:'+a.tintBg+';--sk_cbd:'+a.tintBorder+';--sk_ct:'+a.tintText+';';
    html += '<div class="sk_card" style="'+st+'animation-delay:'+(g*0.07)+'s;">';
    html += '<div class="sk_head"><span class="sk_dot"></span><span class="sk_label">'+esc(grp.label)+'</span></div>';
    html += '<div class="sk_chips">';
    var items = grp.items || [];
    for(var i=0; i<items.length; i++){
      html += '<span class="sk_chip">'+esc(items[i])+'</span>';
    }
    html += '</div></div>';
  }
  html += '</div></div>';
  return html;
}

/* ==== registry + wiring ==== */
var NAME2KEY = {"Firm Asset | Agentic Forecasting Pipeline":"agenticForecast","Global CPG Leader | P&L Forecasting POC":"pnlForecast","Global Technology Manufacturer | Supply Chain Trade Compliance AI":"tradeCompliance","Voice & Sensor Home Automation":"homeAuto","Library Book Recommendation System":"libraryRec","Major US Retailer | Item Plan & Demand Forecasting":"itemPlan","License Plate Recognition": "licensePlate", "RoboCar": "roboCar", "Music Mood Recommendation System": "musicMood", "Gujarati/Hindi → English Transliteration": "transliteration", "Natural Language → Python Platform": "nlToPython", "Plug & Predict: Treatment Pathway Predictor": "plugPredict", "Depression Detection via Social Media": "depression", "NYC Cab Demand Prediction + Dynamic Routing": "cabDemand", "Crypto Sentiment Analysis: Twitter → Bitcoin Price": "crypto", "PARTH: Predictive Analytics & Real-Time Heuristics": "parth", "Annual Sales Forecasting Revamp": "salesForecast", "Major US Energy Utility | Distribution Fault Prediction & Rerouting": "energyGrid", "Global Battery Manufacturer | Demand Forecasting": "battery", "Global Pharma Client | Patient Care Portfolio": "patientCare", "Global Pharma Client | Vaccine Smart Ordering": "vaccine", "CPG Manufacturer | Forecast Explainability": "forecastExplain"};
var VIZ = {agenticForecast:viz_agenticForecast,pnlForecast:viz_pnlForecast,tradeCompliance:viz_tradeCompliance,skillsMap:viz_skillsMap,homeAuto:viz_homeAuto,libraryRec:viz_libraryRec,itemPlan:viz_itemPlan,licensePlate:viz_licensePlate, musicMood:viz_musicMood, depression:viz_depression, parth:viz_parth, energyGrid:viz_energyGrid, causalML:viz_causalML, forecastExplain:viz_forecastExplain, salesForecast:viz_salesForecast, roboCar:viz_roboCar, crypto:viz_crypto, nlToPython:viz_nlToPython, transliteration:viz_transliteration, cabDemand:viz_cabDemand, battery:viz_battery, plugPredict:viz_plugPredict, vaccine:viz_vaccine, patientCare:viz_patientCare, impactDashboard:viz_impactDashboard, skillsRadar:viz_skillsRadar, domainDonut:viz_domainDonut};

(function(){
  function put(id, fn){
    var el=document.getElementById(id);
    if(el && typeof fn==='function'){ try{ el.innerHTML=fn(); }catch(e){ console.error('viz '+id+' failed', e); } }
  }
  function init(){
    // skills rendered as an HTML board (renderSkills) from index.html
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
