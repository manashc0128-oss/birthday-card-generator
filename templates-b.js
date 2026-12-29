/* ==========================================================================
   CelebrationCraft — Templates 6–10
   Depends on window.CelebrationKit & window.CELEBRATION_TEMPLATES (templates-a.js)
   ========================================================================== */

window.CELEBRATION_TEMPLATES = window.CELEBRATION_TEMPLATES || [];

/* ==========================================================================
   TEMPLATE 6: SAKURA BLOSSOM GARDEN
   Drifting Cherry Blossom Petals + 5 Interactive Blooming Sakura Flowers
   ========================================================================== */
window.CELEBRATION_TEMPLATES.push({
  id: 'sakura-garden',
  number: 6,
  name: 'Sakura Blossom Garden',
  description: 'Soft blush washi-paper aesthetic with drifting cherry blossom petals and 5 interactive SVG sakura buds that bloom on tap.',
  vibes: ['Poetic', 'Spring Petals', 'Soft Romance'],
  colors: ['#fff5f7', '#f472b6', '#4a1936'],
  gradient: 'linear-gradient(135deg, #ffe4ec 0%, #f472b6 55%, #6b2148 100%)',
  motif: '&#127800;',
  render: function (rawData) {
    var K = window.CelebrationKit;
    var d = K.normalizeData(rawData, ['#be185d', '#f472b6', '#fb7185']);
    var audio = K.buildAudioPillAndScript(d, {
      bg: 'rgba(255, 245, 248, 0.9)',
      border: 'rgba(219, 39, 119, 0.35)',
      text: '#4a1936',
      accent: '#db2777'
    });
    var gal = K.buildGalleryModule(d.photos, {
      frameClass: 'gal-sakura',
      accent: '#db2777',
      surface: 'rgba(255,255,255,0.9)',
      text: '#4a1936'
    });

    var bloomsHtml = d.reasons
      .map(function (r, idx) {
        return (
          '<button type="button" class="bloom-card" data-bloomed="false">' +
          '<div class="bloom-top">' +
          '<svg class="sakura-flower" viewBox="0 0 64 64" aria-hidden="true">' +
          '<g transform="translate(32,32)">' +
          '<path d="M0,-4 C-8,-14 -6,-26 0,-28 C6,-26 8,-14 0,-4 Z" fill="#f9a8d4" stroke="#db2777" stroke-width="1"/>' +
          '<path d="M0,-4 C-8,-14 -6,-26 0,-28 C6,-26 8,-14 0,-4 Z" transform="rotate(72)" fill="#fbcfe8" stroke="#db2777" stroke-width="1"/>' +
          '<path d="M0,-4 C-8,-14 -6,-26 0,-28 C6,-26 8,-14 0,-4 Z" transform="rotate(144)" fill="#f9a8d4" stroke="#db2777" stroke-width="1"/>' +
          '<path d="M0,-4 C-8,-14 -6,-26 0,-28 C6,-26 8,-14 0,-4 Z" transform="rotate(216)" fill="#fbcfe8" stroke="#db2777" stroke-width="1"/>' +
          '<path d="M0,-4 C-8,-14 -6,-26 0,-28 C6,-26 8,-14 0,-4 Z" transform="rotate(288)" fill="#f9a8d4" stroke="#db2777" stroke-width="1"/>' +
          '<circle r="5" fill="#f59e0b"/>' +
          '</g></svg>' +
          '<div><span class="bloom-kicker">Blossom 0' + (idx + 1) + '</span><span class="bloom-cta">Tap to bloom</span></div>' +
          '</div>' +
          '<p class="bloom-note">' + K.escapeHtml(r) + '</p>' +
          '</button>'
        );
      })
      .join('');

    return '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/>' +
      '<meta name="viewport" content="width=device-width,initial-scale=1.0,viewport-fit=cover"/>' +
      '<title>' + K.escapeHtml(d.occasionTitle) + ' — ' + K.escapeHtml(d.recipientName) + '</title>' +
      '<link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>' +
      '<link href="https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@600;700;800&family=Quicksand:wght@500;600;700&display=swap" rel="stylesheet"/>' +
      '<style>' +
      '*{box-sizing:border-box}html,body{margin:0;padding:0;min-height:100dvh;background:#fff5f7;color:#4a1936;font-family:"Quicksand",sans-serif;overflow-x:hidden}' +
      '.sakura-bg{position:fixed;inset:0;z-index:0;background:radial-gradient(circle at 12% 10%,rgba(249,168,212,.45),transparent 46%),radial-gradient(circle at 88% 82%,rgba(253,186,116,.28),transparent 46%),linear-gradient(180deg,#fff7f9 0%,#ffeaf1 55%,#fff4f7 100%)}' +
      '#fxCanvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:3}' +
      '.branch-art{position:fixed;top:0;left:0;width:min(240px,54vw);opacity:.85;pointer-events:none;z-index:2}' +
      '.gate{position:fixed;inset:0;z-index:990;min-height:100dvh;overflow-y:auto;display:flex;align-items:center;justify-content:center;padding:24px;background:radial-gradient(circle at 50% 35%,#ffe4ee 0%,#ffd0e0 100%);transition:opacity .7s ease}' +
      '.gate.is-open{opacity:0;pointer-events:none}' +
      '.gate-card{max-width:410px;width:100%;text-align:center;padding:34px 24px;border-radius:30px;background:rgba(255,255,255,.82);border:1.5px solid rgba(219,39,119,.28);backdrop-filter:blur(16px);box-shadow:0 24px 54px rgba(157,23,77,.16)}' +
      '.gate-card h2{font-family:"Shippori Mincho",serif;font-size:clamp(30px,8vw,42px);margin:10px 0;color:#4a1936}' +
      '.gate-card p{color:#7c3a5c;font-size:15px;line-height:1.6;margin:0 0 24px}' +
      '.btn-sakura{appearance:none;border:none;border-radius:999px;padding:14px 28px;font-family:inherit;font-size:15px;font-weight:700;color:#fff;background:linear-gradient(135deg,#ec4899,#be185d);box-shadow:0 12px 26px rgba(219,39,119,.32);cursor:pointer;touch-action:manipulation}' +
      'main{position:relative;z-index:6;max-width:820px;margin:0 auto;padding:calc(84px + env(safe-area-inset-top)) 18px max(56px,env(safe-area-inset-bottom))}' +
      '.hero{text-align:center;margin-bottom:30px}' +
      '.stamp-red{display:inline-flex;align-items:center;gap:8px;padding:6px 16px;border-radius:999px;background:rgba(219,39,119,.1);border:1px solid rgba(219,39,119,.38);color:#9d174d;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;margin-bottom:12px}' +
      '.hero h1{font-family:"Shippori Mincho",serif;font-size:clamp(34px,8.5vw,56px);margin:0;line-height:1.1;color:#4a1936}' +
      '.hero-name{font-family:"Shippori Mincho",serif;font-size:clamp(24px,6vw,36px);color:#be185d;margin:8px 0 6px}' +
      '.hero-dob{font-size:13.5px;color:#834263;font-weight:700}' +
      '.washi-panel{background:rgba(255,255,255,.78);border:1.5px solid rgba(244,114,182,.35);border-radius:26px;padding:24px 18px;margin-bottom:24px;backdrop-filter:blur(12px);box-shadow:0 16px 40px rgba(157,23,77,.09)}' +
      '.w-kicker{text-align:center;font-size:11.5px;letter-spacing:.2em;text-transform:uppercase;color:#be185d;font-weight:700;margin:0 0 5px}' +
      '.w-title{text-align:center;font-family:"Shippori Mincho",serif;font-size:clamp(23px,5.6vw,32px);margin:0 0 18px;color:#4a1936}' +
      '.bloom-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px}' +
      '.bloom-card{appearance:none;text-align:left;width:100%;border-radius:18px;padding:15px;background:rgba(255,245,248,.92);border:1.5px solid rgba(244,114,182,.32);color:#4a1936;font-family:inherit;cursor:pointer;touch-action:manipulation;transition:all .3s ease}' +
      '.bloom-top{display:flex;align-items:center;gap:12px}' +
      '.sakura-flower{width:42px;height:42px;flex-shrink:0;transform:scale(.62) rotate(-25deg);opacity:.72;transition:transform .55s cubic-bezier(.34,1.56,.64,1),opacity .35s ease}' +
      '.bloom-card[data-bloomed="true"]{background:#ffffff;border-color:#ec4899;box-shadow:0 12px 26px rgba(236,72,153,.16)}' +
      '.bloom-card[data-bloomed="true"] .sakura-flower{transform:scale(1.06) rotate(18deg);opacity:1}' +
      '.bloom-kicker{display:block;font-family:"Shippori Mincho",serif;font-size:15px;font-weight:700;color:#9d174d}' +
      '.bloom-cta{display:block;font-size:12px;color:#9e607f;font-weight:600}' +
      '.bloom-note{margin:10px 0 0;font-size:14.5px;line-height:1.55;color:#4a1936;font-weight:600;display:none}' +
      '.bloom-card[data-bloomed="true"] .bloom-note{display:block;animation:bloomIn .38s ease}' +
      '@keyframes bloomIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}' +
      '.washi-letter{background:#fffdfd;border:1.5px solid rgba(219,39,119,.24);border-radius:18px;padding:26px 20px;position:relative}' +
      '.washi-letter p{margin:0 0 14px;font-size:15.5px;line-height:1.82;color:#4a1936;font-weight:600}' +
      '.washi-letter p:last-of-type{margin-bottom:0}' +
      '.hanko-row{margin-top:22px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px}' +
      '.hanko{padding:6px 12px;border:2px solid #be185d;border-radius:8px;color:#be185d;font-family:"Shippori Mincho",serif;font-size:12px;font-weight:800;letter-spacing:.08em}' +
      '.washi-sig{font-family:"Shippori Mincho",serif;font-size:23px;font-weight:700;color:#9d174d}' +
      '.gal-nav{background:rgba(157,23,77,.82)!important;color:#fff!important}' +
      audio.css + gal.css +
      '</style></head><body>' +
      '<div class="sakura-bg"></div><canvas id="fxCanvas"></canvas>' +
      '<svg class="branch-art" viewBox="0 0 260 150" aria-hidden="true">' +
      '<path d="M-10,18 Q70,38 145,28 Q195,22 238,52" fill="none" stroke="#6d3b47" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M78,34 Q112,68 158,76" fill="none" stroke="#6d3b47" stroke-width="3.2" stroke-linecap="round"/>' +
      '<circle cx="96" cy="30" r="12" fill="#f9a8d4"/><circle cx="152" cy="28" r="14" fill="#fbcfe8"/><circle cx="212" cy="44" r="11" fill="#f472b6"/><circle cx="148" cy="74" r="13" fill="#f9a8d4"/>' +
      '</svg>' + audio.html +
      '<div class="gate" id="sakuraGate"><div class="gate-card">' +
      '<div class="stamp-red">&#127800; Spring Keepsake</div>' +
      '<h2>' + K.escapeHtml(d.occasionTitle) + ', ' + K.escapeHtml(d.recipientName) + '</h2>' +
      '<p>Step through the cherry blossom gate into a garden crafted with love by ' + K.escapeHtml(d.senderName) + '.</p>' +
      '<button type="button" class="btn-sakura" id="openGardenBtn">Open the Blossom Gate &#127800;</button>' +
      '</div></div>' +
      '<main><header class="hero">' +
      (d.milestone ? '<div class="stamp-red">' + K.escapeHtml(d.milestone) + '</div>' : '') +
      '<h1>' + K.escapeHtml(d.occasionTitle) + '</h1>' +
      '<div class="hero-name">' + K.escapeHtml(d.recipientName) + '</div>' +
      (d.dobFormatted ? '<div class="hero-dob">' + K.escapeHtml(d.dobFormatted) + '</div>' : '') +
      '</header>' +
      '<section class="washi-panel"><p class="w-kicker">Tap To Bloom</p><h2 class="w-title">Five Petals of Appreciation</h2><div class="bloom-grid">' + bloomsHtml + '</div></section>' +
      '<section class="washi-panel"><p class="w-kicker">Blossom Album</p><h2 class="w-title">Cherished Snapshots</h2>' + gal.html + '</section>' +
      '<section class="washi-panel"><p class="w-kicker">Washi Stationery</p><h2 class="w-title">A Poetic Note For You</h2>' +
      '<div class="washi-letter">' + d.letterHtml +
      '<div class="hanko-row"><span class="hanko">' + K.escapeHtml(d.dobFormatted || d.milestone || 'KEEPSAKE') + '</span><span class="washi-sig">With warmth, ' + K.escapeHtml(d.senderName) + '</span></div></div></section></main>' +
      '<script>' + audio.script + gal.script +
      '(function(){' +
      'var c=document.getElementById("fxCanvas");var ctx=c.getContext("2d");var W=0,H=0,petals=[];' +
      'function rs(){var dpr=Math.min(window.devicePixelRatio||1,2);W=window.innerWidth;H=window.innerHeight;c.width=W*dpr;c.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}' +
      'rs();window.addEventListener("resize",rs);' +
      'function addPetal(x,y){petals.push({x:x!=null?x:Math.random()*W,y:y!=null?y:-15,vx:.45+Math.random()*.8,vy:.7+Math.random()*1.1,r:4+Math.random()*5,rot:Math.random()*6.28,vr:(Math.random()-.5)*.05,c:Math.random()>.5?"#f9a8d4":"#fbcfe8"});}' +
      'for(var i=0;i<26;i++)addPetal(Math.random()*W,Math.random()*H);' +
      'function loop(){ctx.clearRect(0,0,W,H);for(var i=petals.length-1;i>=0;i--){var p=petals[i];p.x+=p.vx+Math.sin(p.y*.018)*.45;p.y+=p.vy;p.rot+=p.vr;if(p.y>H+20||p.x>W+30){if(petals.length>30){petals.splice(i,1);continue;}p.y=-15;p.x=Math.random()*W;}ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.fillStyle=p.c;ctx.beginPath();ctx.ellipse(0,0,p.r,p.r*.58,0,0,Math.PI*2);ctx.fill();ctx.restore();}requestAnimationFrame(loop);}' +
      'loop();' +
      'document.getElementById("openGardenBtn").addEventListener("click",function(){document.getElementById("sakuraGate").classList.add("is-open");window.__celebrationAudio.start();for(var k=0;k<18;k++)addPetal(Math.random()*W,Math.random()*H*.4);});' +
      'var bs=document.querySelectorAll(".bloom-card");for(var b=0;b<bs.length;b++){bs[b].addEventListener("click",function(){var open=this.getAttribute("data-bloomed")==="true";this.setAttribute("data-bloomed",open?"false":"true");this.querySelector(".bloom-cta").textContent=open?"Tap to bloom":"In full bloom";if(!open){var r=this.getBoundingClientRect();for(var k=0;k<8;k++)addPetal(r.left+Math.random()*r.width,r.top);}});}' +
      '})();</script></body></html>';
  }
});

/* ==========================================================================
   TEMPLATE 7: RETRO VINYL & POLAROID MIXTAPE
   Interactive SVG Turntable & Spinning Vinyl Record Synced to Audio State
   ========================================================================== */
window.CELEBRATION_TEMPLATES.push({
  id: 'vinyl-mixtape',
  number: 7,
  name: 'Retro Vinyl & Polaroid Mixtape',
  description: 'Indie vinyl turntable you drop the needle on to spin the record with music, liner-note tracklist cards, and instant Polaroids.',
  vibes: ['Nostalgic', 'Interactive Vinyl', 'Indie Mixtape'],
  colors: ['#161211', '#e07a5f', '#f2cc8f'],
  gradient: 'linear-gradient(135deg, #161211 0%, #4b241d 55%, #b85d43 100%)',
  motif: '&#128191;',
  render: function (rawData) {
    var K = window.CelebrationKit;
    var d = K.normalizeData(rawData, ['#241917', '#7f3524', '#d9984a']);
    var audio = K.buildAudioPillAndScript(d, {
      bg: 'rgba(26, 20, 18, 0.88)',
      border: 'rgba(242, 204, 143, 0.5)',
      text: '#f4f1de',
      accent: '#e07a5f'
    });
    var gal = K.buildGalleryModule(d.photos, {
      frameClass: 'gal-polaroid',
      accent: '#e07a5f',
      surface: '#f4f1de',
      text: '#231917'
    });

    var tracksHtml = d.reasons
      .map(function (r, idx) {
        return (
          '<button type="button" class="track-row" data-active="false">' +
          '<span class="track-num">A' + (idx + 1) + '</span>' +
          '<div class="track-main">' +
          '<span class="track-title">Track 0' + (idx + 1) + ' &mdash; Tap to read liner note</span>' +
          '<p class="track-lyric">' + K.escapeHtml(r) + '</p>' +
          '</div>' +
          '<span class="track-dur">0' + (idx + 2) + ':1' + (idx + 4) + '</span>' +
          '</button>'
        );
      })
      .join('');

    return '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/>' +
      '<meta name="viewport" content="width=device-width,initial-scale=1.0,viewport-fit=cover"/>' +
      '<title>' + K.escapeHtml(d.occasionTitle) + ' — ' + K.escapeHtml(d.recipientName) + '</title>' +
      '<link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>' +
      '<link href="https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet"/>' +
      '<style>' +
      '*{box-sizing:border-box}html,body{margin:0;padding:0;min-height:100dvh;background:#161211;color:#f4f1de;font-family:"Space Grotesk",sans-serif;overflow-x:hidden}' +
      '.grain-bg{position:fixed;inset:0;z-index:0;background:radial-gradient(circle at 18% 14%,rgba(224,122,95,.24),transparent 46%),radial-gradient(circle at 82% 84%,rgba(242,204,143,.16),transparent 46%),linear-gradient(180deg,#161211 0%,#231917 60%,#120e0d 100%)}' +
      '#fxCanvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}' +
      'main{position:relative;z-index:5;max-width:820px;margin:0 auto;padding:calc(82px + env(safe-area-inset-top)) 18px max(56px,env(safe-area-inset-bottom))}' +
      '.hero{text-align:center;margin-bottom:28px}' +
      '.edition-tag{display:inline-block;padding:5px 14px;border:1.5px solid #f2cc8f;border-radius:6px;color:#f2cc8f;font-size:11.5px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;margin-bottom:12px}' +
      '.hero h1{font-family:"Abril Fatface",serif;font-size:clamp(36px,9vw,60px);letter-spacing:.01em;margin:0;line-height:1.06;color:#f4f1de}' +
      '.hero-sub{font-size:clamp(18px,4.5vw,24px);color:#e07a5f;font-weight:700;margin:8px 0 4px}' +
      '.hero-dob{font-size:13px;color:#c7b9a6}' +
      '.deck-card{background:rgba(36,26,23,.86);border:1.5px solid rgba(242,204,143,.28);border-radius:26px;padding:24px 18px;margin-bottom:24px;box-shadow:0 22px 50px rgba(0,0,0,.45)}' +
      '.kicker{text-align:center;font-size:11.5px;letter-spacing:.2em;text-transform:uppercase;color:#f2cc8f;font-weight:700;margin:0 0 6px}' +
      '.title{text-align:center;font-family:"Abril Fatface",serif;font-size:clamp(24px,6vw,34px);margin:0 0 18px;color:#f4f1de}' +
      '.turntable{display:flex;flex-direction:column;align-items:center;gap:16px}' +
      '.tt-svg{width:min(310px,86vw);height:auto;cursor:pointer;touch-action:manipulation;filter:drop-shadow(0 18px 34px rgba(0,0,0,.55))}' +
      '.vinyl-disc{transform-origin:140px 140px;animation:spinVinyl 5.2s linear infinite;animation-play-state:paused}' +
      '.turntable.is-spinning .vinyl-disc{animation-play-state:running}' +
      '.tonearm{transform-origin:255px 52px;transition:transform .55s cubic-bezier(.22,1,.36,1);transform:rotate(-26deg)}' +
      '.turntable.is-spinning .tonearm{transform:rotate(0deg)}' +
      '@keyframes spinVinyl{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}' +
      '.btn-vinyl{appearance:none;border:none;border-radius:999px;padding:13px 26px;font-family:inherit;font-size:14.5px;font-weight:700;color:#1b1210;background:linear-gradient(135deg,#f2cc8f,#e07a5f);box-shadow:0 10px 26px rgba(224,122,95,.36);cursor:pointer;touch-action:manipulation}' +
      '.track-list{display:flex;flex-direction:column;gap:10px}' +
      '.track-row{appearance:none;width:100%;text-align:left;border:1px solid rgba(242,204,143,.24);border-radius:14px;padding:14px 15px;background:rgba(20,14,13,.66);color:#f4f1de;font-family:inherit;display:flex;align-items:flex-start;gap:12px;cursor:pointer;touch-action:manipulation;transition:all .24s ease}' +
      '.track-row[data-active="true"]{border-color:#e07a5f;background:rgba(224,122,95,.16)}' +
      '.track-num{font-weight:700;font-size:13px;color:#f2cc8f;background:rgba(242,204,143,.14);padding:4px 8px;border-radius:6px;flex-shrink:0}' +
      '.track-main{flex:1;min-width:0}' +
      '.track-title{display:block;font-size:13.5px;font-weight:700;color:#e7d9c6}' +
      '.track-lyric{display:none;margin:8px 0 0;font-size:14.5px;line-height:1.55;color:#fff}' +
      '.track-row[data-active="true"] .track-lyric{display:block}' +
      '.track-dur{font-size:12px;color:#a99987;flex-shrink:0}' +
      '.booklet{background:#f4f1de;color:#231917;border-radius:16px;padding:26px 20px;border:2px solid #e07a5f}' +
      '.booklet p{margin:0 0 14px;font-size:15.5px;line-height:1.78}' +
      '.booklet p:last-of-type{margin-bottom:0}' +
      '.booklet-sig{margin-top:20px;padding-top:14px;border-top:1.5px dashed rgba(35,25,23,.28);font-family:"Abril Fatface",serif;font-size:22px;color:#9c3e26;text-align:right}' +
      audio.css + gal.css +
      '</style></head><body>' +
      '<div class="grain-bg"></div><canvas id="fxCanvas"></canvas>' + audio.html +
      '<main><header class="hero">' +
      '<div class="edition-tag">LP EDITION &bull; ' + K.escapeHtml(d.milestone || 'LIMITED PRESS') + '</div>' +
      '<h1>' + K.escapeHtml(d.occasionTitle) + '</h1>' +
      '<div class="hero-sub">Featuring ' + K.escapeHtml(d.recipientName) + '</div>' +
      (d.dobFormatted ? '<div class="hero-dob">Pressed ' + K.escapeHtml(d.dobFormatted) + '</div>' : '') +
      '</header>' +
      '<section class="deck-card"><p class="kicker">Interactive Turntable</p><h2 class="title">Drop the Needle to Start the Celebration</h2>' +
      '<div class="turntable" id="turntableWrap">' +
      '<svg class="tt-svg" id="vinylSvg" viewBox="0 0 300 265" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="10" y="14" width="280" height="238" rx="22" fill="#2c211e" stroke="#f2cc8f" stroke-width="2"/>' +
      '<circle cx="140" cy="140" r="102" fill="#0d0b0a" stroke="#3a2f2c" stroke-width="3"/>' +
      '<g class="vinyl-disc">' +
      '<circle cx="140" cy="140" r="96" fill="#141110"/>' +
      '<circle cx="140" cy="140" r="84" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="1"/>' +
      '<circle cx="140" cy="140" r="70" fill="none" stroke="rgba(255,255,255,.09)" stroke-width="1"/>' +
      '<circle cx="140" cy="140" r="56" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="1"/>' +
      '<circle cx="140" cy="140" r="40" fill="#e07a5f" stroke="#f2cc8f" stroke-width="2.5"/>' +
      '<text x="140" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="#1a1210">' + K.escapeHtml(d.recipientName.slice(0, 11).toUpperCase()) + '</text>' +
      '<text x="140" y="156" text-anchor="middle" font-size="9" font-weight="700" fill="#fff4df">' + K.escapeHtml((d.milestone || 'SIDE A').slice(0, 10)) + '</text>' +
      '<circle cx="140" cy="140" r="6" fill="#161211"/>' +
      '</g>' +
      '<circle cx="255" cy="52" r="16" fill="#463834" stroke="#f2cc8f" stroke-width="2"/>' +
      '<g class="tonearm">' +
      '<path d="M255 52 L250 156 L218 192" fill="none" stroke="#e8d8c3" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<rect x="206" y="186" width="18" height="10" rx="3" transform="rotate(-42 215 191)" fill="#e07a5f"/>' +
      '</g>' +
      '</svg>' +
      '<button type="button" class="btn-vinyl" id="needleBtn">Drop the Needle &amp; Play &#127925;</button>' +
      '</div></section>' +
      '<section class="deck-card"><p class="kicker">Side A Tracklist</p><h2 class="title">5 Greatest Hits About You</h2><div class="track-list">' + tracksHtml + '</div></section>' +
      '<section class="deck-card"><p class="kicker">Instant Film</p><h2 class="title">Polaroid Snapshot Stack</h2>' + gal.html + '</section>' +
      '<section class="deck-card"><p class="kicker">Liner Notes</p><h2 class="title">A Note From the Producer</h2><div class="booklet">' + d.letterHtml + '<div class="booklet-sig">Produced with love by ' + K.escapeHtml(d.senderName) + '</div></div></section></main>' +
      '<script>' + audio.script + gal.script +
      '(function(){' +
      'var tt=document.getElementById("turntableWrap");var btn=document.getElementById("needleBtn");var svg=document.getElementById("vinylSvg");' +
      'function syncVinyl(isPlaying){tt.classList.toggle("is-spinning",isPlaying);btn.textContent=isPlaying?"Lift Needle (Pause)":"Drop the Needle & Play";}' +
      'window.__celebrationAudio.onStateChange(syncVinyl);' +
      'function toggleSpin(){window.__celebrationAudio.toggle();}' +
      'btn.addEventListener("click",toggleSpin);svg.addEventListener("click",toggleSpin);' +
      'var rows=document.querySelectorAll(".track-row");for(var i=0;i<rows.length;i++){rows[i].addEventListener("click",function(){var a=this.getAttribute("data-active")==="true";this.setAttribute("data-active",a?"false":"true");});}' +
      'var c=document.getElementById("fxCanvas");var ctx=c.getContext("2d");var W=0,H=0,notes=[];' +
      'function rs(){var dpr=Math.min(window.devicePixelRatio||1,2);W=window.innerWidth;H=window.innerHeight;c.width=W*dpr;c.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}' +
      'rs();window.addEventListener("resize",rs);for(var n=0;n<20;n++){notes.push({x:Math.random()*W,y:Math.random()*H,vy:-.28-Math.random()*.35,r:2+Math.random()*2.5,c:n%2?"#f2cc8f":"#e07a5f"});}' +
      'function loop(){ctx.clearRect(0,0,W,H);var sp=window.__celebrationAudio.isPlaying()?1.8:.5;for(var j=0;j<notes.length;j++){var p=notes[j];p.y+=p.vy*sp;if(p.y<-10){p.y=H+10;p.x=Math.random()*W;}ctx.globalAlpha=.35;ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;requestAnimationFrame(loop);}loop();' +
      '})();</script></body></html>';
  }
});

/* ==========================================================================
   TEMPLATE 8: CELESTIAL CONSTELLATION MAP
   Interactive SVG Star Constellation + Shooting Stars & Birth-Chart Keepsake
   ========================================================================== */
window.CELEBRATION_TEMPLATES.push({
  id: 'celestial-constellation',
  number: 8,
  name: 'Celestial Constellation Map',
  description: 'Cosmic star chart with shooting stars and an interactive 5-star SVG constellation you ignite to reveal your notes.',
  vibes: ['Cosmic', 'Star Chart', 'Mystical'],
  colors: ['#050714', '#fde68a', '#60a5fa'],
  gradient: 'linear-gradient(135deg, #050714 0%, #172554 55%, #3b2d6d 100%)',
  motif: '&#10024;',
  render: function (rawData) {
    var K = window.CelebrationKit;
    var d = K.normalizeData(rawData, ['#070b24', '#1e3a8a', '#6d28d9']);
    var audio = K.buildAudioPillAndScript(d, {
      bg: 'rgba(8, 12, 34, 0.84)',
      border: 'rgba(253, 230, 138, 0.45)',
      text: '#fef9e7',
      accent: '#fde68a'
    });
    var gal = K.buildGalleryModule(d.photos, {
      frameClass: 'gal-frame-default',
      accent: '#fde68a',
      surface: 'rgba(13, 20, 52, 0.72)',
      text: '#f8fafc'
    });

    var pts = [
      { x: 54, y: 122 },
      { x: 118, y: 54 },
      { x: 186, y: 108 },
      { x: 254, y: 48 },
      { x: 306, y: 136 }
    ];
    var starsSvg = pts
      .map(function (pt, idx) {
        return (
          '<g class="star-node" data-star="' + idx + '" tabindex="0" role="button" aria-label="Star ' + (idx + 1) + '">' +
          '<circle cx="' + pt.x + '" cy="' + pt.y + '" r="22" fill="transparent"/>' +
          '<circle class="star-halo" cx="' + pt.x + '" cy="' + pt.y + '" r="15" fill="rgba(253,230,138,.18)"/>' +
          '<path class="star-core" d="M' + pt.x + ' ' + (pt.y - 11) + ' L' + (pt.x + 3) + ' ' + (pt.y - 3) + ' L' + (pt.x + 11) + ' ' + pt.y + ' L' + (pt.x + 3) + ' ' + (pt.y + 3) + ' L' + pt.x + ' ' + (pt.y + 11) + ' L' + (pt.x - 3) + ' ' + (pt.y + 3) + ' L' + (pt.x - 11) + ' ' + pt.y + ' L' + (pt.x - 3) + ' ' + (pt.y - 3) + ' Z" fill="#fde68a"/>' +
          '<text x="' + pt.x + '" y="' + (pt.y + 27) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#bfdbfe">0' + (idx + 1) + '</text>' +
          '</g>'
        );
      })
      .join('');

    return '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/>' +
      '<meta name="viewport" content="width=device-width,initial-scale=1.0,viewport-fit=cover"/>' +
      '<title>' + K.escapeHtml(d.occasionTitle) + ' — ' + K.escapeHtml(d.recipientName) + '</title>' +
      '<link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>' +
      '<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet"/>' +
      '<style>' +
      '*{box-sizing:border-box}html,body{margin:0;padding:0;min-height:100dvh;background:#050714;color:#f1f5ff;font-family:"Plus Jakarta Sans",sans-serif;overflow-x:hidden}' +
      '.nebula{position:fixed;inset:0;z-index:0;background:radial-gradient(circle at 22% 20%,rgba(96,165,250,.22),transparent 46%),radial-gradient(circle at 80% 75%,rgba(168,85,247,.2),transparent 48%),#050714}' +
      '#fxCanvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}' +
      '.astro-gate{position:fixed;inset:0;z-index:990;min-height:100dvh;overflow-y:auto;display:flex;align-items:center;justify-content:center;padding:24px;background:radial-gradient(circle at 50% 42%,#11193d 0%,#040611 76%);transition:opacity .7s ease}' +
      '.astro-gate.is-open{opacity:0;pointer-events:none}' +
      '.astro-box{max-width:410px;width:100%;text-align:center;padding:34px 24px;border-radius:28px;background:rgba(12,18,44,.75);border:1px solid rgba(253,230,138,.4);backdrop-filter:blur(16px)}' +
      '.astro-box h2{font-family:"Cinzel",serif;font-size:clamp(26px,7vw,38px);margin:12px 0;color:#fef3c7}' +
      '.astro-box p{font-size:14.5px;color:#cbd5e1;line-height:1.6;margin:0 0 24px}' +
      '.btn-star{appearance:none;border:none;border-radius:999px;padding:14px 28px;font-family:"Cinzel",serif;font-size:14px;font-weight:700;letter-spacing:.08em;color:#0b1026;background:linear-gradient(135deg,#fef08a,#f59e0b);box-shadow:0 10px 28px rgba(253,230,138,.36);cursor:pointer;touch-action:manipulation}' +
      'main{position:relative;z-index:5;max-width:820px;margin:0 auto;padding:calc(82px + env(safe-area-inset-top)) 18px max(56px,env(safe-area-inset-bottom))}' +
      '.hero{text-align:center;margin-bottom:30px}' +
      '.cel-badge{display:inline-block;padding:6px 16px;border-radius:999px;border:1px solid rgba(253,230,138,.45);background:rgba(253,230,138,.1);color:#fde68a;font-family:"Cinzel",serif;font-size:11.5px;letter-spacing:.16em;margin-bottom:12px}' +
      '.hero h1{font-family:"Cinzel",serif;font-size:clamp(30px,8vw,52px);margin:0;line-height:1.12;color:#fef9e7;text-shadow:0 0 26px rgba(253,230,138,.3)}' +
      '.hero-name{font-family:"Cinzel",serif;font-size:clamp(22px,5.5vw,34px);color:#93c5fd;margin:8px 0 6px}' +
      '.hero-dob{font-size:13px;color:#cbd5e1;letter-spacing:.1em}' +
      '.cos-card{background:rgba(10,16,42,.66);border:1px solid rgba(253,230,138,.25);border-radius:26px;padding:24px 18px;margin-bottom:24px;backdrop-filter:blur(14px)}' +
      '.c-kicker{text-align:center;font-family:"Cinzel",serif;font-size:11.5px;letter-spacing:.22em;color:#fde68a;margin:0 0 6px}' +
      '.c-title{text-align:center;font-family:"Cinzel",serif;font-size:clamp(21px,5.2vw,30px);margin:0 0 14px;color:#fff}' +
      '.const-svg{width:100%;max-width:440px;display:block;margin:0 auto 14px;overflow:visible}' +
      '.const-line{stroke:rgba(147,197,253,.32);stroke-width:1.6;stroke-dasharray:4 4;transition:all .4s ease}' +
      '.const-line.is-lit{stroke:#fde68a;stroke-width:2.5;stroke-dasharray:none;filter:drop-shadow(0 0 6px #fde68a)}' +
      '.star-node{cursor:pointer;touch-action:manipulation}' +
      '.star-node.is-lit .star-halo{fill:rgba(253,230,138,.42);r:19}' +
      '.star-drawer{padding:16px 18px;border-radius:16px;background:rgba(253,230,138,.1);border:1px solid rgba(253,230,138,.36);text-align:center;min-height:74px;display:flex;flex-direction:column;justify-content:center;gap:4px}' +
      '.drawer-tag{font-family:"Cinzel",serif;font-size:11.5px;letter-spacing:.16em;color:#fde68a}' +
      '.drawer-text{margin:0;font-size:15px;line-height:1.55;color:#fff;font-weight:600}' +
      '.chart-letter{padding:24px 20px;border-radius:18px;background:rgba(5,9,26,.65);border:1px solid rgba(147,197,253,.28)}' +
      '.chart-letter p{margin:0 0 14px;font-size:15.5px;line-height:1.8;color:#e2e8f0}' +
      '.chart-letter p:last-of-type{margin-bottom:0}' +
      '.chart-sig{margin-top:20px;font-family:"Cinzel",serif;font-size:20px;color:#fde68a;text-align:right}' +
      audio.css + gal.css +
      '</style></head><body>' +
      '<div class="nebula"></div><canvas id="fxCanvas"></canvas>' + audio.html +
      '<div class="astro-gate" id="astroGate"><div class="astro-box">' +
      '<div class="cel-badge">WRITTEN IN THE STARS</div>' +
      '<h2>' + K.escapeHtml(d.occasionTitle) + ', ' + K.escapeHtml(d.recipientName) + '</h2>' +
      '<p>Tap to align the night sky and open a celestial tribute created by ' + K.escapeHtml(d.senderName) + '.</p>' +
      '<button type="button" class="btn-star" id="alignBtn">ALIGN THE STARS &#10022;</button>' +
      '</div></div>' +
      '<main><header class="hero">' +
      (d.milestone ? '<div class="cel-badge">ORBIT ' + K.escapeHtml(d.milestone) + '</div>' : '') +
      '<h1>' + K.escapeHtml(d.occasionTitle) + '</h1>' +
      '<div class="hero-name">' + K.escapeHtml(d.recipientName) + '</div>' +
      (d.dobFormatted ? '<div class="hero-dob">STAR DATE: ' + K.escapeHtml(d.dobFormatted.toUpperCase()) + '</div>' : '') +
      '</header>' +
      '<section class="cos-card"><p class="c-kicker">TAP EACH STAR</p><h2 class="c-title">Your 5-Star Constellation</h2>' +
      '<svg class="const-svg" viewBox="0 0 360 185" xmlns="http://www.w3.org/2000/svg">' +
      '<line class="const-line" id="cl0" x1="54" y1="122" x2="118" y2="54"/>' +
      '<line class="const-line" id="cl1" x1="118" y1="54" x2="186" y2="108"/>' +
      '<line class="const-line" id="cl2" x1="186" y1="108" x2="254" y2="48"/>' +
      '<line class="const-line" id="cl3" x1="254" y1="48" x2="306" y2="136"/>' +
      starsSvg + '</svg>' +
      '<div class="star-drawer"><span class="drawer-tag" id="starTag">STAR MAP READY</span><p class="drawer-text" id="starText">Tap any glowing star above to ignite the constellation and read your note.</p></div></section>' +
      '<section class="cos-card"><p class="c-kicker">ORBITAL GALLERY</p><h2 class="c-title">Luminous Memories</h2>' + gal.html + '</section>' +
      '<section class="cos-card"><p class="c-kicker">ASTRAL LETTER</p><h2 class="c-title">Across Every Galaxy</h2>' +
      '<div class="chart-letter">' + d.letterHtml + '<div class="chart-sig">&mdash; ' + K.escapeHtml(d.senderName) + '</div></div></section></main>' +
      '<script>' + audio.script + gal.script +
      '(function(){' +
      'var reasons=' + K.safeJson(d.reasons) + ';' +
      'var c=document.getElementById("fxCanvas");var ctx=c.getContext("2d");var W=0,H=0,stars=[],meteors=[];' +
      'function rs(){var dpr=Math.min(window.devicePixelRatio||1,2);W=window.innerWidth;H=window.innerHeight;c.width=W*dpr;c.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}' +
      'rs();window.addEventListener("resize",rs);' +
      'for(var i=0;i<110;i++)stars.push({x:Math.random()*W,y:Math.random()*H,r:.6+Math.random()*1.7,p:Math.random()*6.28});' +
      'function shoot(){meteors.push({x:Math.random()*W*.7,y:Math.random()*H*.35,vx:8+Math.random()*5,vy:3.5+Math.random()*3,life:34});}' +
      'var t=0;function draw(){t+=.025;ctx.clearRect(0,0,W,H);for(var i=0;i<stars.length;i++){var s=stars[i];ctx.globalAlpha=.3+.65*Math.sin(t+s.p);ctx.fillStyle="#fef9e7";ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;' +
      'for(var m=meteors.length-1;m>=0;m--){var mt=meteors[m];mt.x+=mt.vx;mt.y+=mt.vy;mt.life--;if(mt.life<=0){meteors.splice(m,1);continue;}ctx.strokeStyle="rgba(253,230,138,"+(mt.life/34)+")";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(mt.x,mt.y);ctx.lineTo(mt.x-mt.vx*3,mt.y-mt.vy*3);ctx.stroke();}requestAnimationFrame(draw);}' +
      'draw();setInterval(shoot,3400);' +
      'document.getElementById("alignBtn").addEventListener("click",function(){document.getElementById("astroGate").classList.add("is-open");window.__celebrationAudio.start();shoot();setTimeout(shoot,260);});' +
      'var nodes=document.querySelectorAll(".star-node");var tagEl=document.getElementById("starTag");var txtEl=document.getElementById("starText");' +
      'for(var n=0;n<nodes.length;n++){nodes[n].addEventListener("click",function(){var idx=parseInt(this.getAttribute("data-star"),10);this.classList.add("is-lit");if(idx>0){var l=document.getElementById("cl"+(idx-1));if(l)l.classList.add("is-lit");}if(idx<4){var l2=document.getElementById("cl"+idx);if(l2)l2.classList.add("is-lit");}tagEl.textContent="STAR 0"+(idx+1)+" ILLUMINATED";txtEl.textContent=reasons[idx];shoot();});}' +
      '})();</script></body></html>';
  }
});

/* ==========================================================================
   TEMPLATE 9: BOTANICAL GOLDEN HOUR
   Sunlit Sage & Gold Editorial Aesthetic with Arch-Framed Gallery & Leaf Notes
   ========================================================================== */
window.CELEBRATION_TEMPLATES.push({
  id: 'botanical-golden',
  number: 9,
  name: 'Botanical Golden Hour',
  description: 'Organic luxury sage-and-gold garden with drifting sun-motes, gilded botanical leaf medallions, and arch-framed photos.',
  vibes: ['Organic Luxury', 'Golden Hour', 'Arch Editorial'],
  colors: ['#14241c', '#e9c46a', '#faf6ee'],
  gradient: 'linear-gradient(135deg, #14241c 0%, #244032 54%, #a8833e 100%)',
  motif: '&#127807;',
  render: function (rawData) {
    var K = window.CelebrationKit;
    var d = K.normalizeData(rawData, ['#172b21', '#2d523f', '#c79b44']);
    var audio = K.buildAudioPillAndScript(d, {
      bg: 'rgba(20, 36, 28, 0.88)',
      border: 'rgba(233, 196, 106, 0.5)',
      text: '#faf6ee',
      accent: '#e9c46a'
    });
    var gal = K.buildGalleryModule(d.photos, {
      frameClass: 'gal-arch',
      accent: '#e9c46a',
      surface: '#faf6ee',
      text: '#1b2e24'
    });

    var leavesHtml = d.reasons
      .map(function (r, idx) {
        return (
          '<button type="button" class="leaf-tile" data-open="false">' +
          '<div class="leaf-head">' +
          '<span class="leaf-seal">&#10047; 0' + (idx + 1) + '</span>' +
          '<span class="leaf-hint">Tap to unfurl</span>' +
          '</div>' +
          '<p class="leaf-copy">' + K.escapeHtml(r) + '</p>' +
          '</button>'
        );
      })
      .join('');

    return '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/>' +
      '<meta name="viewport" content="width=device-width,initial-scale=1.0,viewport-fit=cover"/>' +
      '<title>' + K.escapeHtml(d.occasionTitle) + ' — ' + K.escapeHtml(d.recipientName) + '</title>' +
      '<link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>' +
      '<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet"/>' +
      '<style>' +
      '*{box-sizing:border-box}html,body{margin:0;padding:0;min-height:100dvh;background:#14241c;color:#faf6ee;font-family:"Outfit",sans-serif;overflow-x:hidden}' +
      '.sunlit-bg{position:fixed;inset:0;z-index:0;background:radial-gradient(circle at 82% 10%,rgba(233,196,106,.28),transparent 44%),radial-gradient(circle at 14% 84%,rgba(212,122,87,.18),transparent 45%),linear-gradient(180deg,#14241c 0%,#1d3428 56%,#111f18 100%)}' +
      '#fxCanvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}' +
      '.garden-gate{position:fixed;inset:0;z-index:990;min-height:100dvh;overflow-y:auto;display:flex;align-items:center;justify-content:center;padding:24px;background:radial-gradient(circle at 50% 35%,#254233 0%,#101d16 76%);transition:opacity .7s ease}' +
      '.garden-gate.is-open{opacity:0;pointer-events:none}' +
      '.garden-box{max-width:410px;width:100%;text-align:center;padding:34px 24px;border-radius:210px 210px 28px 28px;background:rgba(250,246,238,.08);border:1.5px solid rgba(233,196,106,.45);backdrop-filter:blur(16px)}' +
      '.garden-box h2{font-family:"Cormorant Garamond",serif;font-size:clamp(32px,8vw,44px);margin:12px 0;color:#faf6ee}' +
      '.garden-box p{font-size:15px;color:#d6e2da;line-height:1.6;margin:0 0 24px}' +
      '.btn-gilt{appearance:none;border:none;border-radius:999px;padding:14px 28px;font-family:inherit;font-size:14.5px;font-weight:700;color:#14241c;background:linear-gradient(135deg,#f6dda0,#e9c46a,#d4a34f);box-shadow:0 12px 28px rgba(233,196,106,.32);cursor:pointer;touch-action:manipulation}' +
      'main{position:relative;z-index:5;max-width:820px;margin:0 auto;padding:calc(82px + env(safe-area-inset-top)) 18px max(56px,env(safe-area-inset-bottom))}' +
      '.hero{text-align:center;margin-bottom:32px}' +
      '.wreath-pill{display:inline-block;padding:6px 16px;border-radius:999px;border:1px solid rgba(233,196,106,.5);background:rgba(233,196,106,.12);color:#f3d88e;font-size:12px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;margin-bottom:12px}' +
      '.hero h1{font-family:"Cormorant Garamond",serif;font-size:clamp(38px,9vw,62px);margin:0;line-height:1.05;color:#faf6ee}' +
      '.hero-name{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:clamp(26px,6.5vw,38px);color:#e9c46a;margin:6px 0}' +
      '.hero-dob{font-size:13px;color:#c3d3c8;letter-spacing:.08em}' +
      '.bot-panel{background:rgba(250,246,238,.06);border:1px solid rgba(233,196,106,.26);border-radius:26px;padding:24px 18px;margin-bottom:24px;backdrop-filter:blur(12px)}' +
      '.b-kicker{text-align:center;font-size:11.5px;letter-spacing:.2em;text-transform:uppercase;color:#e9c46a;font-weight:600;margin:0 0 5px}' +
      '.b-title{text-align:center;font-family:"Cormorant Garamond",serif;font-size:clamp(26px,6vw,36px);margin:0 0 18px;color:#faf6ee}' +
      '.leaf-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}' +
      '.leaf-tile{appearance:none;text-align:left;width:100%;border-radius:18px;padding:16px;background:rgba(17,31,24,.75);border:1px solid rgba(233,196,106,.3);color:#faf6ee;font-family:inherit;cursor:pointer;touch-action:manipulation;transition:all .28s ease}' +
      '.leaf-tile[data-open="true"]{background:rgba(250,246,238,.95);color:#182b21;border-color:#e9c46a}' +
      '.leaf-head{display:flex;justify-content:space-between;align-items:center;gap:8px}' +
      '.leaf-seal{font-family:"Cormorant Garamond",serif;font-size:18px;font-weight:700;color:#e9c46a}' +
      '.leaf-tile[data-open="true"] .leaf-seal{color:#9c6f20}' +
      '.leaf-hint{font-size:12px;opacity:.75}' +
      '.leaf-copy{display:none;margin:10px 0 0;font-size:14.5px;line-height:1.58;font-weight:500}' +
      '.leaf-tile[data-open="true"] .leaf-copy{display:block}' +
      '.parchment{background:#faf6ee;color:#1b2e24;border-radius:20px;padding:28px 22px;border:2px solid #e9c46a;box-shadow:0 20px 44px rgba(0,0,0,.38)}' +
      '.parchment p{margin:0 0 14px;font-size:15.5px;line-height:1.82}' +
      '.parchment p:last-of-type{margin-bottom:0}' +
      '.parchment-sig{margin-top:20px;font-family:"Cormorant Garamond",serif;font-style:italic;font-size:28px;color:#8c5e18;text-align:right;font-weight:700}' +
      audio.css + gal.css +
      '</style></head><body>' +
      '<div class="sunlit-bg"></div><canvas id="fxCanvas"></canvas>' + audio.html +
      '<div class="garden-gate" id="gardenGate"><div class="garden-box">' +
      '<div class="wreath-pill">Golden Hour Keepsake</div>' +
      '<h2>' + K.escapeHtml(d.occasionTitle) + ', ' + K.escapeHtml(d.recipientName) + '</h2>' +
      '<p>Step into a sunlit botanical sanctuary gathered with love by ' + K.escapeHtml(d.senderName) + '.</p>' +
      '<button type="button" class="btn-gilt" id="enterGardenBtn">Step Into the Garden &#10022;</button>' +
      '</div></div>' +
      '<main><header class="hero">' +
      (d.milestone ? '<div class="wreath-pill">&#127807; ' + K.escapeHtml(d.milestone) + '</div>' : '') +
      '<h1>' + K.escapeHtml(d.occasionTitle) + '</h1>' +
      '<div class="hero-name">' + K.escapeHtml(d.recipientName) + '</div>' +
      (d.dobFormatted ? '<div class="hero-dob">' + K.escapeHtml(d.dobFormatted) + '</div>' : '') +
      '</header>' +
      '<section class="bot-panel"><p class="b-kicker">Gilded Foliage</p><h2 class="b-title">Five Sunlit Notes</h2><div class="leaf-grid">' + leavesHtml + '</div></section>' +
      '<section class="bot-panel"><p class="b-kicker">Sunlit Arches</p><h2 class="b-title">Editorial Memory Gallery</h2>' + gal.html + '</section>' +
      '<section class="bot-panel"><p class="b-kicker">Botanical Parchment</p><h2 class="b-title">From My Heart To Yours</h2>' +
      '<div class="parchment">' + d.letterHtml + '<div class="parchment-sig">Warmly always, ' + K.escapeHtml(d.senderName) + '</div></div></section></main>' +
      '<script>' + audio.script + gal.script +
      '(function(){' +
      'document.getElementById("enterGardenBtn").addEventListener("click",function(){document.getElementById("gardenGate").classList.add("is-open");window.__celebrationAudio.start();});' +
      'var tiles=document.querySelectorAll(".leaf-tile");for(var i=0;i<tiles.length;i++){tiles[i].addEventListener("click",function(){var o=this.getAttribute("data-open")==="true";this.setAttribute("data-open",o?"false":"true");this.querySelector(".leaf-hint").textContent=o?"Tap to unfurl":"Opened";});}' +
      'var c=document.getElementById("fxCanvas");var ctx=c.getContext("2d");var W=0,H=0,motes=[];' +
      'function rs(){var dpr=Math.min(window.devicePixelRatio||1,2);W=window.innerWidth;H=window.innerHeight;c.width=W*dpr;c.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}' +
      'rs();window.addEventListener("resize",rs);for(var m=0;m<38;m++)motes.push({x:Math.random()*W,y:Math.random()*H,r:1.2+Math.random()*2.6,vx:(Math.random()-.5)*.25,vy:-.15-Math.random()*.32,p:Math.random()*6.28});' +
      'function loop(){ctx.clearRect(0,0,W,H);for(var j=0;j<motes.length;j++){var p=motes[j];p.x+=p.vx;p.y+=p.vy;p.p+=.02;if(p.y<-10){p.y=H+10;p.x=Math.random()*W;}ctx.globalAlpha=.25+.35*Math.sin(p.p);ctx.fillStyle="#f3d88e";ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;requestAnimationFrame(loop);}loop();' +
      '})();</script></body></html>';
  }
});

/* ==========================================================================
   TEMPLATE 10: NEON CYBER PARTY ARCADE
   Synthwave Perspective Grid + 5 Interactive Glowing Neon Mystery Gift Boxes
   ========================================================================== */
window.CELEBRATION_TEMPLATES.push({
  id: 'neon-arcade',
  number: 10,
  name: 'Neon Cyber Party Arcade',
  description: 'Electric synthwave party with laser confetti, glowing neon grid, and 5 interactive mystery gift boxes that pop open on tap.',
  vibes: ['Electric', 'Mystery Gifts', 'Synthwave'],
  colors: ['#090418', '#00f5d4', '#ff007f'],
  gradient: 'linear-gradient(135deg, #090418 0%, #3b0764 50%, #ff007f 100%)',
  motif: '&#127873;',
  render: function (rawData) {
    var K = window.CelebrationKit;
    var d = K.normalizeData(rawData, ['#0e0628', '#7e22ce', '#db2777']);
    var audio = K.buildAudioPillAndScript(d, {
      bg: 'rgba(12, 5, 32, 0.88)',
      border: 'rgba(0, 245, 212, 0.65)',
      text: '#00f5d4',
      accent: '#ff007f'
    });
    var gal = K.buildGalleryModule(d.photos, {
      frameClass: 'gal-neon',
      accent: '#00f5d4',
      surface: 'rgba(13, 6, 32, 0.88)',
      text: '#f8fafc'
    });

    var giftsHtml = d.reasons
      .map(function (r, idx) {
        var boxCols = ['#00f5d4', '#ff007f', '#fee440', '#a855f7', '#38bdf8'];
        var col = boxCols[idx % boxCols.length];
        return (
          '<div class="gift-slot" data-opened="false">' +
          '<button type="button" class="gift-btn" aria-label="Open gift box ' + (idx + 1) + '">' +
          '<svg class="gift-svg" viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg">' +
          '<rect x="16" y="40" width="64" height="44" rx="8" fill="#170b33" stroke="' + col + '" stroke-width="2.5"/>' +
          '<rect x="43" y="40" width="10" height="44" fill="' + col + '" opacity=".85"/>' +
          '<g class="gift-lid">' +
          '<rect x="12" y="24" width="72" height="16" rx="5" fill="#23104d" stroke="' + col + '" stroke-width="2.5"/>' +
          '<path d="M48 24 C36 8 22 14 34 24 M48 24 C60 8 74 14 62 24" fill="none" stroke="' + col + '" stroke-width="3" stroke-linecap="round"/>' +
          '</g>' +
          '<text x="48" y="69" text-anchor="middle" font-family="Orbitron,sans-serif" font-size="15" font-weight="700" fill="#ffffff">#' + (idx + 1) + '</text>' +
          '</svg>' +
          '<span class="gift-label">TAP TO UNBOX</span>' +
          '</button>' +
          '<div class="ach-card" style="border-color:' + col + '">' +
          '<span class="ach-kicker" style="color:' + col + '">&#9733; UNLOCKED 0' + (idx + 1) + '</span>' +
          '<p>' + K.escapeHtml(r) + '</p>' +
          '</div>' +
          '</div>'
        );
      })
      .join('');

    return '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/>' +
      '<meta name="viewport" content="width=device-width,initial-scale=1.0,viewport-fit=cover"/>' +
      '<title>' + K.escapeHtml(d.occasionTitle) + ' — ' + K.escapeHtml(d.recipientName) + '</title>' +
      '<link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>' +
      '<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet"/>' +
      '<style>' +
      '*{box-sizing:border-box}html,body{margin:0;padding:0;min-height:100dvh;background:#090418;color:#f8fafc;font-family:"Space Grotesk",sans-serif;overflow-x:hidden}' +
      '.cyber-bg{position:fixed;inset:0;z-index:0;background:radial-gradient(circle at 50% 12%,rgba(255,0,127,.24),transparent 46%),radial-gradient(circle at 80% 80%,rgba(0,245,212,.18),transparent 44%),#090418}' +
      '#fxCanvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}' +
      '.arcade-gate{position:fixed;inset:0;z-index:990;min-height:100dvh;overflow-y:auto;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(7,3,20,.95);transition:opacity .6s ease}' +
      '.arcade-gate.is-go{opacity:0;pointer-events:none}' +
      '.arcade-box{max-width:410px;width:100%;text-align:center;padding:34px 22px;border-radius:26px;background:rgba(19,9,45,.86);border:2px solid #00f5d4;box-shadow:0 0 40px rgba(0,245,212,.28)}' +
      '.arcade-box h2{font-family:"Orbitron",sans-serif;font-size:clamp(24px,7vw,36px);margin:12px 0;color:#fff;text-shadow:0 0 18px rgba(255,0,127,.65)}' +
      '.arcade-box p{font-size:14.5px;color:#cbd5e1;margin:0 0 24px}' +
      '.btn-neon{appearance:none;border:none;border-radius:12px;padding:15px 28px;font-family:"Orbitron",sans-serif;font-size:14px;font-weight:800;letter-spacing:.08em;color:#090418;background:linear-gradient(120deg,#00f5d4,#fee440);box-shadow:0 0 26px rgba(0,245,212,.5);cursor:pointer;touch-action:manipulation}' +
      'main{position:relative;z-index:5;max-width:850px;margin:0 auto;padding:calc(82px + env(safe-area-inset-top)) 16px max(56px,env(safe-area-inset-bottom))}' +
      '.hero{text-align:center;margin-bottom:28px}' +
      '.lvl-pill{display:inline-block;padding:6px 16px;border-radius:8px;border:1.5px solid #fee440;background:rgba(254,228,64,.14);color:#fee440;font-family:"Orbitron",sans-serif;font-size:12px;font-weight:700;letter-spacing:.12em;margin-bottom:12px}' +
      '.hero h1{font-family:"Orbitron",sans-serif;font-size:clamp(28px,8vw,50px);margin:0;line-height:1.08;background:linear-gradient(120deg,#00f5d4,#ff007f 58%,#fee440);-webkit-background-clip:text;background-clip:text;color:transparent}' +
      '.hero-name{font-family:"Orbitron",sans-serif;font-size:clamp(22px,5.8vw,34px);color:#ffffff;margin:10px 0 6px;text-shadow:0 0 18px rgba(0,245,212,.45)}' +
      '.hero-dob{font-size:13px;color:#94a3b8;letter-spacing:.1em}' +
      '.cyber-card{background:rgba(15,8,38,.78);border:1.5px solid rgba(0,245,212,.32);border-radius:24px;padding:24px 16px;margin-bottom:24px;backdrop-filter:blur(12px);box-shadow:0 0 32px rgba(255,0,127,.12)}' +
      '.cy-kicker{text-align:center;font-family:"Orbitron",sans-serif;font-size:11px;letter-spacing:.2em;color:#ff007f;margin:0 0 6px}' +
      '.cy-title{text-align:center;font-family:"Orbitron",sans-serif;font-size:clamp(20px,5vw,28px);margin:0 0 18px;color:#00f5d4}' +
      '.gift-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px}' +
      '.gift-slot{min-height:146px;display:flex;align-items:center;justify-content:center}' +
      '.gift-btn{appearance:none;border:none;background:transparent;color:#e2e8f0;font-family:"Orbitron",sans-serif;font-size:10.5px;letter-spacing:.08em;display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer;touch-action:manipulation}' +
      '.gift-svg{width:88px;height:88px;filter:drop-shadow(0 0 14px rgba(0,245,212,.35));animation:hoverBox 2.2s ease-in-out infinite alternate}' +
      '@keyframes hoverBox{from{transform:translateY(0)}to{transform:translateY(-6px)}}' +
      '.ach-card{display:none;width:100%;height:100%;padding:14px;border-radius:16px;background:rgba(9,4,24,.92);border:1.5px solid #00f5d4;flex-direction:column;justify-content:center;gap:6px;animation:achPop .35s ease}' +
      '.ach-kicker{font-family:"Orbitron",sans-serif;font-size:10.5px;font-weight:800;letter-spacing:.1em}' +
      '.ach-card p{margin:0;font-size:13.5px;line-height:1.45;color:#fff;font-weight:600}' +
      '.gift-slot[data-opened="true"] .gift-btn{display:none}' +
      '.gift-slot[data-opened="true"] .ach-card{display:flex}' +
      '@keyframes achPop{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:scale(1)}}' +
      '.terminal{background:rgba(7,3,20,.88);border:1.5px solid rgba(255,0,127,.45);border-radius:18px;padding:24px 18px}' +
      '.terminal p{margin:0 0 14px;font-size:15.5px;line-height:1.78;color:#e2e8f0}' +
      '.terminal p:last-of-type{margin-bottom:0}' +
      '.term-sig{margin-top:20px;font-family:"Orbitron",sans-serif;font-size:16px;color:#fee440;text-align:right}' +
      audio.css + gal.css +
      '</style></head><body>' +
      '<div class="cyber-bg"></div><canvas id="fxCanvas"></canvas>' + audio.html +
      '<div class="arcade-gate" id="arcadeGate"><div class="arcade-box">' +
      '<div class="lvl-pill">PLAYER 1 READY</div>' +
      '<h2>' + K.escapeHtml(d.occasionTitle) + ', ' + K.escapeHtml(d.recipientName) + '</h2>' +
      '<p>Mission loaded by ' + K.escapeHtml(d.senderName) + '. Tap below to launch neon celebration mode.</p>' +
      '<button type="button" class="btn-neon" id="pressStartBtn">PRESS START &#9654;</button>' +
      '</div></div>' +
      '<main><header class="hero">' +
      '<div class="lvl-pill">' + K.escapeHtml(d.milestone ? ('LEVEL UP: ' + d.milestone) : 'HIGH SCORE CELEBRATION') + '</div>' +
      '<h1>' + K.escapeHtml(d.occasionTitle) + '</h1>' +
      '<div class="hero-name">' + K.escapeHtml(d.recipientName) + '</div>' +
      (d.dobFormatted ? '<div class="hero-dob">SPAWN DATE // ' + K.escapeHtml(d.dobFormatted) + '</div>' : '') +
      '</header>' +
      '<section class="cyber-card"><p class="cy-kicker">MYSTERY LOOT</p><h2 class="cy-title">Unbox 5 Neon Gifts</h2><div class="gift-grid">' + giftsHtml + '</div></section>' +
      '<section class="cyber-card"><p class="cy-kicker">HOLOGRAM FEED</p><h2 class="cy-title">Memory Gallery</h2>' + gal.html + '</section>' +
      '<section class="cyber-card"><p class="cy-kicker">INCOMING TRANSMISSION</p><h2 class="cy-title">Message From ' + K.escapeHtml(d.senderName) + '</h2>' +
      '<div class="terminal">' + d.letterHtml + '<div class="term-sig">// END TRANSMISSION &mdash; ' + K.escapeHtml(d.senderName) + '</div></div></section></main>' +
      '<script>' + audio.script + gal.script +
      '(function(){' +
      'var c=document.getElementById("fxCanvas");var ctx=c.getContext("2d");var W=0,H=0,sparks=[],offset=0;' +
      'function rs(){var dpr=Math.min(window.devicePixelRatio||1,2);W=window.innerWidth;H=window.innerHeight;c.width=W*dpr;c.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}' +
      'rs();window.addEventListener("resize",rs);' +
      'var cols=["#00f5d4","#ff007f","#fee440","#a855f7"];' +
      'function zap(x,y,n){for(var i=0;i<n;i++){var a=Math.random()*Math.PI*2;var sp=2.5+Math.random()*7;sparks.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,c:cols[i%cols.length],life:48+Math.random()*24});}}' +
      'function draw(){ctx.clearRect(0,0,W,H);offset=(offset+.6)%36;' +
      'ctx.strokeStyle="rgba(0,245,212,.09)";ctx.lineWidth=1;' +
      'var horizon=H*.68;for(var y=horizon;y<H;y+=24){ctx.beginPath();ctx.moveTo(0,y+offset*.4);ctx.lineTo(W,y+offset*.4);ctx.stroke();}' +
      'for(var x=-W;x<=W*2;x+=90){ctx.beginPath();ctx.moveTo(W/2,horizon);ctx.lineTo(x,H);ctx.stroke();}' +
      'for(var i=sparks.length-1;i>=0;i--){var s=sparks[i];s.x+=s.vx;s.y+=s.vy;s.vy+=.12;s.life--;if(s.life<=0){sparks.splice(i,1);continue;}ctx.globalAlpha=s.life/50;ctx.fillStyle=s.c;ctx.fillRect(s.x,s.y,4,4);}ctx.globalAlpha=1;requestAnimationFrame(draw);}' +
      'draw();' +
      'document.getElementById("pressStartBtn").addEventListener("click",function(){document.getElementById("arcadeGate").classList.add("is-go");window.__celebrationAudio.start();zap(W/2,H*.4,65);});' +
      'var slots=document.querySelectorAll(".gift-slot");for(var i=0;i<slots.length;i++){(function(sl){sl.querySelector(".gift-btn").addEventListener("click",function(){var r=sl.getBoundingClientRect();sl.setAttribute("data-opened","true");zap(r.left+r.width/2,r.top+r.height/2,38);});})(slots[i]);}' +
      '})();</script></body></html>';
  }
});
