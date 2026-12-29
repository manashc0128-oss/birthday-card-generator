/* ==========================================================================
   CelebrationCraft — Shared Export Toolkit & Templates 1–5
   ========================================================================== */

window.CELEBRATION_TEMPLATES = window.CELEBRATION_TEMPLATES || [];

window.CelebrationKit = (function () {
  'use strict';

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeJson(obj) {
    return JSON.stringify(obj)
      .replace(/</g, '\\u003c')
      .replace(/>/g, '\\u003e')
      .replace(/&/g, '\\u0026')
      .replace(/\u2028/g, '\\u2028')
      .replace(/\u2029/g, '\\u2029');
  }

  function formatDob(dobStr) {
    if (!dobStr) return '';
    var parts = String(dobStr).split('-');
    if (parts.length !== 3) return escapeHtml(dobStr);
    var year = parseInt(parts[0], 10);
    var month = parseInt(parts[1], 10) - 1;
    var day = parseInt(parts[2], 10);
    var months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    if (isNaN(year) || isNaN(day) || month < 0 || month > 11) {
      return escapeHtml(dobStr);
    }
    return months[month] + ' ' + day + ', ' + year;
  }

  function formatParagraphs(text) {
    var clean = String(text || '').trim();
    if (!clean) {
      clean = 'Wishing you a day overflowing with warmth, unforgettable laughter, and every joy your heart deserves.';
    }
    var blocks = clean.split(/\n{2,}/);
    return blocks
      .map(function (b) {
        return '<p>' + escapeHtml(b.trim()).replace(/\n/g, '<br>') + '</p>';
      })
      .join('');
  }

  function buildPlaceholderSvg(title, subtitle, c1, c2, c3, emblem) {
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">' +
      '<defs>' +
      '<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="' + c1 + '"/>' +
      '<stop offset="55%" stop-color="' + c2 + '"/>' +
      '<stop offset="100%" stop-color="' + c3 + '"/>' +
      '</linearGradient>' +
      '<radialGradient id="glow" cx="50%" cy="42%" r="48%">' +
      '<stop offset="0%" stop-color="#ffffff" stop-opacity="0.34"/>' +
      '<stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>' +
      '</radialGradient>' +
      '</defs>' +
      '<rect width="800" height="600" fill="url(#bg)"/>' +
      '<rect width="800" height="600" fill="url(#glow)"/>' +
      '<rect x="34" y="34" width="732" height="532" rx="28" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="2"/>' +
      '<circle cx="400" cy="235" r="78" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.35)" stroke-width="2"/>' +
      '<text x="400" y="255" text-anchor="middle" font-size="68" fill="#ffffff">' + emblem + '</text>' +
      '<text x="400" y="378" text-anchor="middle" font-family="Georgia,serif" font-size="38" font-weight="700" fill="#ffffff">' + escapeHtml(title) + '</text>' +
      '<text x="400" y="425" text-anchor="middle" font-family="sans-serif" font-size="22" fill="rgba(255,255,255,0.86)">' + escapeHtml(subtitle) + '</text>' +
      '</svg>';
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function normalizeData(raw, fallbackPalette) {
    var d = raw || {};
    var recipient = String(d.recipientName || '').trim() || 'Someone Special';
    var sender = String(d.senderName || '').trim() || 'With All My Love';
    var occasion = String(d.occasionTitle || '').trim() || 'Happy Birthday';
    var milestone = String(d.milestone || '').trim();
    var dob = String(d.dob || '').trim();
    var dobFormatted = formatDob(dob);
    var letter = String(d.letter || '').trim() ||
      'May this milestone bring endless joy, luminous adventures, and moments that make your heart smile.\n\nThank you for being such an extraordinary light in the lives of everyone fortunate enough to know you.';

    var defaultReasons = [
      'Your radiant smile makes every single room brighter.',
      'You turn ordinary moments into unforgettable memories.',
      'Your kindness and warmth inspire everyone around you.',
      'Your courage and spirit make every dream feel possible.',
      'Life is infinitely sweeter with you in it.'
    ];
    var reasons = [];
    for (var i = 0; i < 5; i++) {
      var r = d.reasons && d.reasons[i] ? String(d.reasons[i]).trim() : '';
      reasons.push(r || defaultReasons[i]);
    }

    var pal = fallbackPalette || ['#1f1638', '#4c1d95', '#be185d'];
    var photos = Array.isArray(d.photos) && d.photos.length > 0
      ? d.photos.map(function (p, idx) {
          return {
            dataUrl: p.dataUrl,
            caption: p.caption || ('Memory #' + (idx + 1))
          };
        })
      : [
          {
            dataUrl: buildPlaceholderSvg(occasion, 'Celebrating ' + recipient, pal[0], pal[1], pal[2], '&#10022;'),
            caption: occasion + ', ' + recipient
          },
          {
            dataUrl: buildPlaceholderSvg(milestone ? ('Milestone: ' + milestone) : 'Cherished Moments', dobFormatted || 'A Day to Remember', pal[1], pal[2], pal[0], '&#9829;'),
            caption: milestone ? ('Cheers to ' + milestone) : 'Timeless Memories'
          },
          {
            dataUrl: buildPlaceholderSvg('With Love', 'From ' + sender, pal[2], pal[0], pal[1], '&#9733;'),
            caption: 'Always cheering for you'
          }
        ];

    return {
      recipientName: recipient,
      senderName: sender,
      occasionTitle: occasion,
      milestone: milestone,
      dob: dob,
      dobFormatted: dobFormatted,
      letter: letter,
      letterHtml: formatParagraphs(letter),
      reasons: reasons,
      photos: photos,
      hasUploadedPhotos: Array.isArray(d.photos) && d.photos.length > 0,
      audioDataUrl: String(d.audioDataUrl || ''),
      audioName: String(d.audioName || '')
    };
  }

  function buildAudioPillAndScript(data, pillCssVars) {
    var v = pillCssVars || {};
    var bg = v.bg || 'rgba(15, 18, 32, 0.78)';
    var border = v.border || 'rgba(255, 255, 255, 0.24)';
    var text = v.text || '#ffffff';
    var accent = v.accent || '#f5b942';
    var hasAudio = Boolean(data.audioDataUrl);

    var css =
      '.music-pill{' +
      'position:fixed;top:max(14px,env(safe-area-inset-top));right:14px;z-index:960;' +
      'display:inline-flex;align-items:center;gap:9px;padding:9px 14px;border-radius:999px;' +
      'background:' + bg + ';border:1px solid ' + border + ';color:' + text + ';' +
      'backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);' +
      'font-family:inherit;font-size:13px;font-weight:700;letter-spacing:.01em;' +
      'cursor:pointer;touch-action:manipulation;box-shadow:0 8px 24px rgba(0,0,0,.28);' +
      'transition:transform .18s ease,opacity .2s ease;}' +
      '.music-pill:active{transform:scale(.95);}' +
      '.music-bars{display:inline-flex;align-items:flex-end;gap:2.5px;height:13px;width:15px;}' +
      '.music-bars span{display:block;width:3px;height:4px;border-radius:2px;background:' + accent + ';transition:height .2s ease;}' +
      '.music-pill.is-playing .music-bars span:nth-child(1){animation:eqBar .72s ease-in-out infinite alternate;}' +
      '.music-pill.is-playing .music-bars span:nth-child(2){animation:eqBar .54s ease-in-out .15s infinite alternate;}' +
      '.music-pill.is-playing .music-bars span:nth-child(3){animation:eqBar .68s ease-in-out .3s infinite alternate;}' +
      '@keyframes eqBar{0%{height:4px;}100%{height:13px;}}';

    var html =
      (hasAudio
        ? '<audio id="bgMusicEl" loop playsinline preload="auto" src="' + data.audioDataUrl + '"></audio>'
        : '') +
      '<button type="button" id="musicPillBtn" class="music-pill" aria-label="Toggle celebration music">' +
      '<span class="music-bars" aria-hidden="true"><span></span><span></span><span></span></span>' +
      '<span id="musicPillLabel">' + (hasAudio ? 'Play Song' : 'Music Box') + '</span>' +
      '</button>';

    var script =
      '(function(){' +
      'var hasAudio=' + (hasAudio ? 'true' : 'false') + ';' +
      'var audioEl=document.getElementById("bgMusicEl");' +
      'var btn=document.getElementById("musicPillBtn");' +
      'var label=document.getElementById("musicPillLabel");' +
      'var playing=false;' +
      'var listeners=[];' +
      'var ctx=null;var chimeTimer=null;var noteIdx=0;' +
      'var notes=[523.25,587.33,659.25,783.99,659.25,880.00,783.99,659.25,587.33,659.25,523.25,392.00];' +
      'function notify(){' +
      'btn.classList.toggle("is-playing",playing);' +
      'label.textContent=playing?(hasAudio?"Pause Song":"Pause Chime"):(hasAudio?"Play Song":"Music Box");' +
      'for(var i=0;i<listeners.length;i++){try{listeners[i](playing);}catch(e){}}' +
      '}' +
      'function playChimeNote(){' +
      'if(!ctx||!playing)return;' +
      'var now=ctx.currentTime;' +
      'var osc=ctx.createOscillator();' +
      'var gain=ctx.createGain();' +
      'osc.type="sine";' +
      'osc.frequency.setValueAtTime(notes[noteIdx%notes.length],now);' +
      'noteIdx++;' +
      'gain.gain.setValueAtTime(0.001,now);' +
      'gain.gain.exponentialRampToValueAtTime(0.06,now+0.04);' +
      'gain.gain.exponentialRampToValueAtTime(0.0008,now+0.78);' +
      'osc.connect(gain);gain.connect(ctx.destination);' +
      'osc.start(now);osc.stop(now+0.8);' +
      '}' +
      'function startChime(){' +
      'var AC=window.AudioContext||window.webkitAudioContext;' +
      'if(!AC)return;' +
      'if(!ctx)ctx=new AC();' +
      'if(ctx.state==="suspended")ctx.resume();' +
      'playing=true;notify();' +
      'playChimeNote();' +
      'if(chimeTimer)clearInterval(chimeTimer);' +
      'chimeTimer=setInterval(playChimeNote,620);' +
      '}' +
      'function stopChime(){' +
      'playing=false;if(chimeTimer){clearInterval(chimeTimer);chimeTimer=null;}' +
      'notify();' +
      '}' +
      'function startAudio(){' +
      'if(hasAudio&&audioEl){' +
      'var p=audioEl.play();' +
      'if(p&&typeof p.then==="function"){' +
      'p.then(function(){playing=true;notify();}).catch(function(){playing=false;notify();});' +
      '}else{playing=true;notify();}' +
      '}else{startChime();}' +
      '}' +
      'function pauseAudio(){' +
      'if(hasAudio&&audioEl){audioEl.pause();playing=false;notify();}else{stopChime();}' +
      '}' +
      'function toggleAudio(){if(playing){pauseAudio();}else{startAudio();}}' +
      'btn.addEventListener("click",function(e){e.stopPropagation();toggleAudio();});' +
      'window.__celebrationAudio={start:startAudio,pause:pauseAudio,toggle:toggleAudio,isPlaying:function(){return playing;},onStateChange:function(fn){listeners.push(fn);}};' +
      '})();';

    return { css: css, html: html, script: script };
  }

  function buildGalleryModule(photos, opts) {
    var o = opts || {};
    var frameClass = o.frameClass || 'gal-frame-default';
    var accent = o.accent || '#f5b942';
    var surface = o.surface || 'rgba(255,255,255,0.08)';
    var text = o.text || '#ffffff';

    var slidesHtml = photos
      .map(function (p, i) {
        return (
          '<div class="gal-slide" data-index="' + i + '">' +
          '<div class="gal-card ' + frameClass + '">' +
          '<div class="gal-img-wrap">' +
          '<img src="' + p.dataUrl + '" alt="' + escapeHtml(p.caption) + '" loading="lazy" />' +
          '</div>' +
          '<div class="gal-cap">' +
          '<span>' + escapeHtml(p.caption) + '</span>' +
          '<span class="gal-num">' + (i + 1) + ' / ' + photos.length + '</span>' +
          '</div>' +
          '</div>' +
          '</div>'
        );
      })
      .join('');

    var dotsHtml = photos
      .map(function (_, i) {
        return '<button type="button" class="gal-dot' + (i === 0 ? ' is-active' : '') + '" data-goto="' + i + '" aria-label="Photo ' + (i + 1) + '"></button>';
      })
      .join('');

    var css =
      '.gal-shell{position:relative;width:100%;max-width:560px;margin:0 auto;}' +
      '.gal-viewport{overflow:hidden;border-radius:20px;touch-action:pan-y;cursor:grab;}' +
      '.gal-track{display:flex;transition:transform .42s cubic-bezier(.22,1,.36,1);will-change:transform;}' +
      '.gal-slide{min-width:100%;padding:6px;box-sizing:border-box;}' +
      '.gal-card{border-radius:18px;overflow:hidden;background:' + surface + ';border:1px solid rgba(255,255,255,.16);box-shadow:0 18px 40px rgba(0,0,0,.32);}' +
      '.gal-card.gal-polaroid{background:#fffdf8;color:#27201c;padding:12px 12px 18px;border-radius:8px;border:none;box-shadow:0 20px 44px rgba(0,0,0,.45);}' +
      '.gal-card.gal-polaroid .gal-img-wrap{border-radius:4px;}' +
      '.gal-card.gal-polaroid .gal-cap{color:#3c312b;padding:12px 4px 0;font-weight:700;}' +
      '.gal-card.gal-arch{border-radius:240px 240px 20px 20px;padding:10px;background:rgba(250,246,238,.94);color:#1b2e24;border:2px solid #e9c46a;}' +
      '.gal-card.gal-arch .gal-img-wrap{border-radius:230px 230px 12px 12px;aspect-ratio:4/4.3;}' +
      '.gal-card.gal-arch .gal-cap{color:#1b2e24;padding:12px 8px 4px;}' +
      '.gal-card.gal-neon{background:rgba(13,6,32,.88);border:1.5px solid #00f5d4;box-shadow:0 0 24px rgba(0,245,212,.25),inset 0 0 18px rgba(255,0,127,.14);}' +
      '.gal-card.gal-sakura{background:rgba(255,255,255,.88);color:#4a1936;padding:10px;border:1.5px solid rgba(244,114,182,.45);}' +
      '.gal-card.gal-sakura .gal-cap{color:#5e2246;}' +
      '.gal-img-wrap{position:relative;width:100%;aspect-ratio:4/3.2;overflow:hidden;border-radius:12px;background:rgba(0,0,0,.22);}' +
      '.gal-img-wrap img{width:100%;height:100%;object-fit:cover;display:block;user-select:none;-webkit-user-drag:none;}' +
      '.gal-cap{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 14px;font-size:13px;font-weight:600;color:' + text + ';}' +
      '.gal-num{opacity:.72;font-size:12px;flex-shrink:0;}' +
      '.gal-controls{display:flex;align-items:center;justify-content:center;gap:14px;margin-top:14px;}' +
      '.gal-nav{width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.22);background:rgba(0,0,0,.35);color:#fff;font-size:20px;line-height:1;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;touch-action:manipulation;backdrop-filter:blur(8px);transition:transform .16s ease,background .2s ease;}' +
      '.gal-nav:active{transform:scale(.92);}' +
      '.gal-dots{display:flex;align-items:center;gap:7px;flex-wrap:wrap;justify-content:center;}' +
      '.gal-dot{width:8px;height:8px;border-radius:999px;border:none;padding:0;background:rgba(148,163,184,.45);cursor:pointer;touch-action:manipulation;transition:all .24s ease;}' +
      '.gal-dot.is-active{width:22px;background:' + accent + ';}' +
      '.gal-hint{text-align:center;font-size:12px;opacity:.7;margin-top:8px;}' +
      '.gal-lightbox{position:fixed;inset:0;z-index:1100;background:rgba(4,6,14,.94);display:none;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(10px);}' +
      '.gal-lightbox.is-open{display:flex;}' +
      '.gal-lightbox img{max-width:94vw;max-height:84dvh;border-radius:14px;box-shadow:0 24px 60px rgba(0,0,0,.6);object-fit:contain;}' +
      '.gal-lb-close{position:fixed;top:max(16px,env(safe-area-inset-top));right:16px;width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.12);color:#fff;font-size:24px;cursor:pointer;touch-action:manipulation;}';

    var html =
      '<div class="gal-shell" id="memoryGallery">' +
      '<div class="gal-viewport" id="galViewport">' +
      '<div class="gal-track" id="galTrack">' + slidesHtml + '</div>' +
      '</div>' +
      (photos.length > 1
        ? '<div class="gal-controls">' +
          '<button type="button" class="gal-nav" id="galPrev" aria-label="Previous photo">&#8249;</button>' +
          '<div class="gal-dots" id="galDots">' + dotsHtml + '</div>' +
          '<button type="button" class="gal-nav" id="galNext" aria-label="Next photo">&#8250;</button>' +
          '</div>' +
          '<div class="gal-hint">Swipe photos or tap any memory to zoom</div>'
        : '<div class="gal-hint">Tap photo to view fullscreen</div>') +
      '</div>' +
      '<div class="gal-lightbox" id="galLightbox" role="dialog" aria-modal="true">' +
      '<button type="button" class="gal-lb-close" id="galLbClose" aria-label="Close zoom">&times;</button>' +
      '<img id="galLbImg" src="" alt="Enlarged memory" />' +
      '</div>';

    var script =
      '(function(){' +
      'var track=document.getElementById("galTrack");' +
      'var vp=document.getElementById("galViewport");' +
      'var prev=document.getElementById("galPrev");' +
      'var next=document.getElementById("galNext");' +
      'var dotsWrap=document.getElementById("galDots");' +
      'var lb=document.getElementById("galLightbox");' +
      'var lbImg=document.getElementById("galLbImg");' +
      'var lbClose=document.getElementById("galLbClose");' +
      'if(!track||!vp)return;' +
      'var total=track.children.length;var idx=0;' +
      'function render(){' +
      'track.style.transform="translate3d("+(-idx*100)+"%,0,0)";' +
      'if(dotsWrap){var ds=dotsWrap.querySelectorAll(".gal-dot");for(var i=0;i<ds.length;i++){ds[i].classList.toggle("is-active",i===idx);}}' +
      '}' +
      'function go(n){idx=(n+total)%total;render();}' +
      'if(prev)prev.addEventListener("click",function(){go(idx-1);});' +
      'if(next)next.addEventListener("click",function(){go(idx+1);});' +
      'if(dotsWrap)dotsWrap.addEventListener("click",function(e){var t=e.target.closest("[data-goto]");if(t)go(parseInt(t.getAttribute("data-goto"),10));});' +
      'var sx=0,sy=0,dragging=false;' +
      'vp.addEventListener("touchstart",function(e){if(e.touches.length!==1)return;sx=e.touches[0].clientX;sy=e.touches[0].clientY;dragging=true;},{passive:true});' +
      'vp.addEventListener("touchend",function(e){if(!dragging)return;dragging=false;var dx=e.changedTouches[0].clientX-sx;var dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.2){if(dx<0)go(idx+1);else go(idx-1);}},{passive:true});' +
      'track.addEventListener("click",function(e){var img=e.target.closest("img");if(img&&lb&&lbImg){lbImg.src=img.src;lb.classList.add("is-open");}});' +
      'if(lbClose)lbClose.addEventListener("click",function(){lb.classList.remove("is-open");});' +
      'if(lb)lb.addEventListener("click",function(e){if(e.target===lb)lb.classList.remove("is-open");});' +
      '})();';

    return { css: css, html: html, script: script };
  }

  return {
    escapeHtml: escapeHtml,
    safeJson: safeJson,
    formatDob: formatDob,
    formatParagraphs: formatParagraphs,
    normalizeData: normalizeData,
    buildAudioPillAndScript: buildAudioPillAndScript,
    buildGalleryModule: buildGalleryModule
  };
})();

/* ==========================================================================
   TEMPLATE 1: MIDNIGHT CANDLELIGHT WISH
   Interactive Luxury SVG Birthday Cake with Blow-Out Candles & Golden Sparks
   ========================================================================== */
window.CELEBRATION_TEMPLATES.push({
  id: 'midnight-candlelight',
  number: 1,
  name: 'Midnight Candlelight Wish',
  description: 'Interactive tiered cake with flickering SVG candles you can blow out, golden wax-seal wish cards, and Polaroid memories.',
  vibes: ['Warm Glow', 'Interactive Cake', 'Romantic'],
  colors: ['#0d0a14', '#f5b942', '#ff6b8b'],
  gradient: 'linear-gradient(135deg, #0d0a14 0%, #2a183b 52%, #6d2846 100%)',
  motif: '&#127874;',
  render: function (rawData) {
    var K = window.CelebrationKit;
    var d = K.normalizeData(rawData, ['#161026', '#4a1d3e', '#b45309']);
    var audio = K.buildAudioPillAndScript(d, {
      bg: 'rgba(18, 12, 28, 0.82)',
      border: 'rgba(245, 185, 66, 0.45)',
      text: '#fff8e7',
      accent: '#f5b942'
    });
    var gal = K.buildGalleryModule(d.photos, {
      frameClass: 'gal-polaroid',
      accent: '#f5b942',
      surface: '#fffdf8',
      text: '#27201c'
    });

    var reasonsHtml = d.reasons
      .map(function (r, idx) {
        return (
          '<button type="button" class="wish-card" data-flipped="false">' +
          '<div class="wish-inner">' +
          '<div class="wish-front">' +
          '<span class="wax-seal">' + (idx + 1) + '</span>' +
          '<span class="wish-prompt">Tap to unseal note #' + (idx + 1) + '</span>' +
          '</div>' +
          '<div class="wish-back">' +
          '<span class="wish-num">Reason #' + (idx + 1) + '</span>' +
          '<p>' + K.escapeHtml(r) + '</p>' +
          '</div>' +
          '</div>' +
          '</button>'
        );
      })
      .join('');

    return '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/>' +
      '<meta name="viewport" content="width=device-width,initial-scale=1.0,viewport-fit=cover"/>' +
      '<title>' + K.escapeHtml(d.occasionTitle) + ' — ' + K.escapeHtml(d.recipientName) + '</title>' +
      '<link rel="preconnect" href="https://fonts.googleapis.com"/>' +
      '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>' +
      '<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet"/>' +
      '<style>' +
      '*{box-sizing:border-box}html,body{margin:0;padding:0;min-height:100dvh;background:#0d0a14;color:#fdf6e9;font-family:"Plus Jakarta Sans",sans-serif;overflow-x:hidden}' +
      '#fxCanvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}' +
      '.ambient-halo{position:fixed;inset:0;z-index:0;pointer-events:none;background:radial-gradient(circle at 50% 18%,rgba(245,185,66,.2),transparent 52%),radial-gradient(circle at 82% 76%,rgba(255,107,139,.15),transparent 50%),linear-gradient(180deg,#0d0a14 0%,#191127 55%,#120b1a 100%)}' +
      '.curtain{position:fixed;inset:0;z-index:990;min-height:100dvh;overflow-y:auto;display:flex;align-items:center;justify-content:center;padding:28px 20px;background:radial-gradient(circle at 50% 35%,#2b1938 0%,#0b0812 75%);transition:opacity .75s ease,transform .75s ease}' +
      '.curtain.is-open{opacity:0;transform:scale(1.04);pointer-events:none}' +
      '.curtain-card{max-width:420px;width:100%;text-align:center;padding:34px 24px;border-radius:28px;background:rgba(255,248,231,.05);border:1px solid rgba(245,185,66,.35);backdrop-filter:blur(18px);box-shadow:0 28px 70px rgba(0,0,0,.6)}' +
      '.curtain-eyebrow{font-size:12px;letter-spacing:.22em;text-transform:uppercase;color:#f5b942;font-weight:700;margin-bottom:10px}' +
      '.curtain-title{font-family:"Playfair Display",serif;font-size:clamp(30px,8vw,46px);margin:0 0 12px;line-height:1.12;color:#fff9ec}' +
      '.curtain-sub{font-size:15px;color:#d6c8dc;margin:0 0 26px;line-height:1.6}' +
      '.btn-gold{appearance:none;border:none;border-radius:999px;padding:15px 30px;font-family:inherit;font-size:15px;font-weight:700;color:#1b1108;background:linear-gradient(135deg,#ffe29f 0%,#f5b942 55%,#e08e26 100%);box-shadow:0 12px 30px rgba(245,185,66,.38);cursor:pointer;touch-action:manipulation;transition:transform .2s ease}' +
      '.btn-gold:active{transform:scale(.96)}' +
      'main{position:relative;z-index:5;max-width:820px;margin:0 auto;padding:calc(78px + env(safe-area-inset-top)) 18px max(56px,env(safe-area-inset-bottom))}' +
      '.hero{text-align:center;margin-bottom:34px}' +
      '.milestone-pill{display:inline-flex;align-items:center;gap:8px;padding:6px 16px;border-radius:999px;background:rgba(245,185,66,.14);border:1px solid rgba(245,185,66,.42);color:#ffd984;font-size:12.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin-bottom:14px}' +
      '.hero h1{font-family:"Playfair Display",serif;font-size:clamp(34px,8.5vw,58px);margin:0;line-height:1.08;background:linear-gradient(120deg,#fff6db,#f5b942 55%,#ff8ba7);-webkit-background-clip:text;background-clip:text;color:transparent}' +
      '.hero-name{font-family:"Playfair Display",serif;font-style:italic;font-size:clamp(26px,6.5vw,40px);color:#fff8eb;margin:8px 0 8px}' +
      '.hero-dob{font-size:13px;color:#cbbbd4;letter-spacing:.06em}' +
      '.panel{background:rgba(255,250,240,.05);border:1px solid rgba(245,185,66,.22);border-radius:26px;padding:24px 18px;margin-bottom:26px;backdrop-filter:blur(14px);box-shadow:0 20px 50px rgba(0,0,0,.38)}' +
      '.sec-label{text-align:center;font-size:11.5px;letter-spacing:.22em;text-transform:uppercase;color:#f5b942;font-weight:700;margin:0 0 6px}' +
      '.sec-title{text-align:center;font-family:"Playfair Display",serif;font-size:clamp(23px,5.6vw,32px);margin:0 0 18px;color:#fff8eb}' +
      '.cake-stage{display:flex;flex-direction:column;align-items:center;gap:16px}' +
      '.cake-svg{width:min(320px,88vw);height:auto;overflow:visible;filter:drop-shadow(0 16px 34px rgba(0,0,0,.5))}' +
      '.candle-hit{cursor:pointer;touch-action:manipulation}' +
      '.flame-group{transform-origin:center bottom;animation:flicker 1.2s ease-in-out infinite alternate}' +
      '.candle-hit.is-out .flame-group{opacity:0;transform:scale(.1);transition:all .45s ease;animation:none}' +
      '.smoke-puff{opacity:0;transition:opacity .4s ease}' +
      '.candle-hit.is-out .smoke-puff{animation:smokeRise 1.6s ease-out forwards}' +
      '@keyframes flicker{0%{transform:scale(1) rotate(-2deg)}50%{transform:scale(1.08,1.14) rotate(2deg)}100%{transform:scale(.96,1.05) rotate(-1deg)}}' +
      '@keyframes smokeRise{0%{opacity:.85;transform:translateY(0) scale(.7)}100%{opacity:0;transform:translateY(-28px) scale(1.6)}}' +
      '.wish-status{font-size:14px;color:#ffe6b3;text-align:center;min-height:22px;font-weight:600}' +
      '.cake-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}' +
      '.btn-outline{appearance:none;border:1px solid rgba(245,185,66,.45);background:rgba(245,185,66,.1);color:#ffe4a3;border-radius:999px;padding:10px 20px;font-family:inherit;font-size:13.5px;font-weight:700;cursor:pointer;touch-action:manipulation}' +
      '.wish-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}' +
      '.wish-card{appearance:none;border:none;background:transparent;padding:0;perspective:1000px;min-height:138px;cursor:pointer;touch-action:manipulation;text-align:center;font-family:inherit}' +
      '.wish-inner{position:relative;width:100%;height:100%;min-height:138px;transition:transform .62s cubic-bezier(.22,1,.36,1);transform-style:preserve-3d}' +
      '.wish-card[data-flipped="true"] .wish-inner{transform:rotateY(180deg)}' +
      '.wish-front,.wish-back{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:18px;padding:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}' +
      '.wish-front{background:linear-gradient(145deg,rgba(45,25,62,.92),rgba(23,14,34,.95));border:1px solid rgba(245,185,66,.35)}' +
      '.wax-seal{width:46px;height:46px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-family:"Playfair Display",serif;font-size:20px;font-weight:700;color:#2b0d14;background:radial-gradient(circle at 32% 30%,#ffe7a8,#d99326 70%,#9a5b11);box-shadow:0 6px 18px rgba(245,185,66,.35)}' +
      '.wish-prompt{font-size:13px;color:#dfd0e8;font-weight:600}' +
      '.wish-back{transform:rotateY(180deg);background:linear-gradient(145deg,#fff9ee,#f6e6c8);color:#2a1b14;border:1.5px solid #e0a944}' +
      '.wish-num{font-size:11px;text-transform:uppercase;letter-spacing:.15em;color:#9e5f14;font-weight:800}' +
      '.wish-back p{margin:0;font-size:14px;line-height:1.45;font-weight:600}' +
      '.letter-paper{background:linear-gradient(180deg,#fffaf0 0%,#f7ebd4 100%);color:#2c1d18;border-radius:20px;padding:28px 22px;border:2px solid #d9a34a;box-shadow:0 20px 44px rgba(0,0,0,.45);position:relative}' +
      '.letter-paper p{margin:0 0 14px;font-size:15.5px;line-height:1.78}' +
      '.letter-paper p:last-of-type{margin-bottom:0}' +
      '.letter-sig{margin-top:22px;padding-top:16px;border-top:1px dashed rgba(154,104,35,.38);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px}' +
      '.sig-name{font-family:"Playfair Display",serif;font-style:italic;font-size:24px;color:#7a3b12;font-weight:700}' +
      '.sig-date{font-size:12.5px;color:#7a5c47;font-weight:600}' +
      audio.css + gal.css +
      '</style></head><body>' +
      '<div class="ambient-halo"></div><canvas id="fxCanvas"></canvas>' +
      audio.html +
      '<div class="curtain" id="openingCurtain">' +
      '<div class="curtain-card">' +
      '<div class="curtain-eyebrow">A Candlelight Surprise</div>' +
      '<h2 class="curtain-title">' + K.escapeHtml(d.occasionTitle) + ', ' + K.escapeHtml(d.recipientName) + '</h2>' +
      '<p class="curtain-sub">A special keepsake crafted with love by ' + K.escapeHtml(d.senderName) + '. Tap below to light the evening and start the music.</p>' +
      '<button type="button" class="btn-gold" id="enterBtn">Light the Candles &amp; Begin &#10024;</button>' +
      '</div></div>' +
      '<main>' +
      '<header class="hero">' +
      (d.milestone ? '<div class="milestone-pill">&#10022; Celebrating ' + K.escapeHtml(d.milestone) + ' &#10022;</div>' : '') +
      '<h1>' + K.escapeHtml(d.occasionTitle) + '</h1>' +
      '<div class="hero-name">' + K.escapeHtml(d.recipientName) + '</div>' +
      (d.dobFormatted ? '<div class="hero-dob">&#9733; ' + K.escapeHtml(d.dobFormatted) + ' &#9733;</div>' : '') +
      '</header>' +
      '<section class="panel">' +
      '<p class="sec-label">Interactive Ritual</p><h2 class="sec-title">Make a Wish &amp; Blow Out the Candles</h2>' +
      '<div class="cake-stage">' +
      '<svg class="cake-svg" viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg">' +
      '<defs>' +
      '<radialGradient id="flameGlow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fff4b8" stop-opacity=".95"/><stop offset="50%" stop-color="#ff9f1c" stop-opacity=".45"/><stop offset="100%" stop-color="#ff9f1c" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="tierTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffe5ec"/><stop offset="100%" stop-color="#f7b2c4"/></linearGradient>' +
      '<linearGradient id="tierBot" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#43234f"/><stop offset="100%" stop-color="#271230"/></linearGradient>' +
      '<linearGradient id="goldPlate" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#b47b26"/><stop offset="50%" stop-color="#ffe39f"/><stop offset="100%" stop-color="#b47b26"/></linearGradient>' +
      '</defs>' +
      '<ellipse cx="160" cy="232" rx="134" ry="18" fill="url(#goldPlate)"/>' +
      '<rect x="52" y="156" width="216" height="74" rx="16" fill="url(#tierBot)" stroke="#f5b942" stroke-width="2"/>' +
      '<path d="M52 174 Q79 192 106 174 T160 174 T214 174 T268 174 L268 164 Q268 156 260 156 L60 156 Q52 156 52 164 Z" fill="#f5b942" opacity=".88"/>' +
      '<rect x="86" y="102" width="148" height="58" rx="14" fill="url(#tierTop)" stroke="#fff0f5" stroke-width="2"/>' +
      '<path d="M86 116 Q105 134 123 116 T160 116 T197 116 T234 116 L234 108 Q234 102 226 102 L94 102 Q86 102 86 108 Z" fill="#ffffff"/>' +
      '<text x="160" y="206" text-anchor="middle" font-family="Playfair Display,serif" font-size="20" font-weight="700" fill="#ffe6a3">' + K.escapeHtml(d.milestone || d.recipientName.slice(0, 12)) + '</text>' +
      [108, 134, 160, 186, 212].map(function (cx, idx) {
        var colors = ['#ff6b8b', '#f5b942', '#a78bfa', '#38bdf8', '#fb7185'];
        return '<g class="candle-hit" data-candle="' + idx + '">' +
          '<rect x="' + (cx - 12) + '" y="30" width="24" height="76" fill="transparent"/>' +
          '<rect x="' + (cx - 5) + '" y="62" width="10" height="42" rx="4" fill="' + colors[idx] + '" stroke="rgba(255,255,255,.55)" stroke-width="1"/>' +
          '<line x1="' + cx + '" y1="56" x2="' + cx + '" y2="62" stroke="#2d1f18" stroke-width="2"/>' +
          '<g class="flame-group">' +
          '<circle cx="' + cx + '" cy="44" r="20" fill="url(#flameGlow)"/>' +
          '<path d="M' + cx + ' 28 C' + (cx + 8) + ' 40 ' + (cx + 7) + ' 53 ' + cx + ' 56 C' + (cx - 7) + ' 53 ' + (cx - 8) + ' 40 ' + cx + ' 28 Z" fill="#ff9f1c"/>' +
          '<path d="M' + cx + ' 36 C' + (cx + 4) + ' 44 ' + (cx + 3) + ' 52 ' + cx + ' 54 C' + (cx - 3) + ' 52 ' + (cx - 4) + ' 44 ' + cx + ' 36 Z" fill="#fff7cc"/>' +
          '</g>' +
          '<circle class="smoke-puff" cx="' + cx + '" cy="46" r="6" fill="rgba(235,230,245,.55)"/>' +
          '</g>';
      }).join('') +
      '</svg>' +
      '<div class="wish-status" id="wishStatus">Tap each candle flame or press the button below to make a wish!</div>' +
      '<div class="cake-actions">' +
      '<button type="button" class="btn-gold" id="blowAllBtn">Blow Out All Candles &#127788;</button>' +
      '<button type="button" class="btn-outline" id="relightBtn">Relight Candles</button>' +
      '</div></div></section>' +
      '<section class="panel"><p class="sec-label">Sealed Keepsakes</p><h2 class="sec-title">5 Reasons You Are Celebrated</h2><div class="wish-grid">' + reasonsHtml + '</div></section>' +
      '<section class="panel"><p class="sec-label">Captured Moments</p><h2 class="sec-title">Memory Polaroids</h2>' + gal.html + '</section>' +
      '<section class="panel"><p class="sec-label">From The Heart</p><h2 class="sec-title">A Letter For ' + K.escapeHtml(d.recipientName) + '</h2>' +
      '<div class="letter-paper">' + d.letterHtml +
      '<div class="letter-sig"><span class="sig-name">&mdash; ' + K.escapeHtml(d.senderName) + '</span>' +
      (d.dobFormatted ? '<span class="sig-date">' + K.escapeHtml(d.dobFormatted) + '</span>' : '') +
      '</div></div></section></main>' +
      '<script>' + audio.script + gal.script +
      '(function(){' +
      'var curtain=document.getElementById("openingCurtain");' +
      'var enterBtn=document.getElementById("enterBtn");' +
      'var canvas=document.getElementById("fxCanvas");' +
      'var ctx=canvas.getContext("2d");' +
      'var W=0,H=0,particles=[];' +
      'function resize(){var dpr=Math.min(window.devicePixelRatio||1,2);W=window.innerWidth;H=window.innerHeight;canvas.width=W*dpr;canvas.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}' +
      'resize();window.addEventListener("resize",resize);' +
      'for(var i=0;i<36;i++){particles.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:-.25-Math.random()*.45,r:1.5+Math.random()*2.4,c:i%2?"#f5b942":"#ff8ba7",life:999,ambient:true});}' +
      'function burst(x,y,n){var cols=["#f5b942","#ffe699","#ff6b8b","#ffffff","#c084fc"];for(var i=0;i<n;i++){var a=Math.random()*Math.PI*2;var sp=2+Math.random()*6;particles.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-2.2,r:2.5+Math.random()*3.5,c:cols[i%cols.length],life:85+Math.random()*35,ambient:false});}}' +
      'function tick(){ctx.clearRect(0,0,W,H);for(var i=particles.length-1;i>=0;i--){var p=particles[i];p.x+=p.vx;p.y+=p.vy;if(!p.ambient){p.vy+=.12;p.life--;}else{if(p.y<-10){p.y=H+10;p.x=Math.random()*W;}}if(p.life<=0){particles.splice(i,1);continue;}ctx.globalAlpha=p.ambient?.55:Math.min(1,p.life/40);ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;requestAnimationFrame(tick);}' +
      'tick();' +
      'enterBtn.addEventListener("click",function(){curtain.classList.add("is-open");window.__celebrationAudio.start();burst(W/2,H*.42,55);});' +
      'var candles=document.querySelectorAll(".candle-hit");var statusEl=document.getElementById("wishStatus");' +
      'function updateCakeStatus(){var out=0;for(var i=0;i<candles.length;i++){if(candles[i].classList.contains("is-out"))out++;}if(out===candles.length){statusEl.textContent="All candles blown out! May every single wish come true!";burst(W/2,H*.36,85);}else if(out>0){statusEl.textContent=(candles.length-out)+" candle"+(candles.length-out===1?"":"s")+" still glowing — keep wishing!";}else{statusEl.textContent="Tap each candle flame or press the button below to make a wish!";}}' +
      'for(var c=0;c<candles.length;c++){candles[c].addEventListener("click",function(){this.classList.toggle("is-out");updateCakeStatus();});}' +
      'document.getElementById("blowAllBtn").addEventListener("click",function(){for(var i=0;i<candles.length;i++)candles[i].classList.add("is-out");updateCakeStatus();});' +
      'document.getElementById("relightBtn").addEventListener("click",function(){for(var i=0;i<candles.length;i++)candles[i].classList.remove("is-out");updateCakeStatus();});' +
      'var cards=document.querySelectorAll(".wish-card");for(var w=0;w<cards.length;w++){cards[w].addEventListener("click",function(){var f=this.getAttribute("data-flipped")==="true";this.setAttribute("data-flipped",f?"false":"true");});}' +
      '})();</script></body></html>';
  }
});

/* ==========================================================================
   TEMPLATE 2: STARLIT SKY LANTERNS
   Interactive Tethered Glowing Lanterns that Soar Upward to Reveal Notes
   ========================================================================== */
window.CELEBRATION_TEMPLATES.push({
  id: 'starlit-lanterns',
  number: 2,
  name: 'Starlit Sky Lanterns',
  description: 'Dreamy indigo night sky with twinkling stars, crescent moon, and 5 glowing SVG lanterns you release into the sky.',
  vibes: ['Ethereal', 'Sky Lanterns', 'Dreamy'],
  colors: ['#070b1e', '#ff9f43', '#e2e8ff'],
  gradient: 'linear-gradient(135deg, #070b1e 0%, #162252 58%, #6c3f28 100%)',
  motif: '&#127982;',
  render: function (rawData) {
    var K = window.CelebrationKit;
    var d = K.normalizeData(rawData, ['#09102b', '#1d3461', '#c26d27']);
    var audio = K.buildAudioPillAndScript(d, {
      bg: 'rgba(10, 17, 42, 0.8)',
      border: 'rgba(255, 179, 92, 0.45)',
      text: '#f8f4e8',
      accent: '#ffb35c'
    });
    var gal = K.buildGalleryModule(d.photos, {
      frameClass: 'gal-frame-default',
      accent: '#ffb35c',
      surface: 'rgba(15, 25, 60, 0.65)',
      text: '#f1f5ff'
    });

    var lanternsHtml = d.reasons
      .map(function (r, idx) {
        return (
          '<button type="button" class="lantern-btn" data-idx="' + idx + '" data-released="false">' +
          '<svg class="lantern-svg" viewBox="0 0 80 110" xmlns="http://www.w3.org/2000/svg">' +
          '<defs><radialGradient id="lg' + idx + '" cx="50%" cy="62%" r="55%"><stop offset="0%" stop-color="#fff9d6"/><stop offset="55%" stop-color="#ff9f43"/><stop offset="100%" stop-color="#b5441c"/></radialGradient></defs>' +
          '<path d="M20 18 Q40 4 60 18 L66 64 Q40 78 14 64 Z" fill="url(#lg' + idx + ')" stroke="#ffd799" stroke-width="1.5"/>' +
          '<ellipse cx="40" cy="68" rx="14" ry="4" fill="#fff2be"/>' +
          '<line x1="40" y1="72" x2="40" y2="104" stroke="rgba(255,215,153,.55)" stroke-dasharray="3 3" stroke-width="1.5"/>' +
          '<text x="40" y="47" text-anchor="middle" font-size="18" font-weight="700" fill="#4a1807">' + (idx + 1) + '</text>' +
          '</svg>' +
          '<span class="lantern-cap">Release #' + (idx + 1) + '</span>' +
          '</button>'
        );
      })
      .join('');

    return '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/>' +
      '<meta name="viewport" content="width=device-width,initial-scale=1.0,viewport-fit=cover"/>' +
      '<title>' + K.escapeHtml(d.occasionTitle) + ' — ' + K.escapeHtml(d.recipientName) + '</title>' +
      '<link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>' +
      '<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=DM+Sans:wght@400;500;700&display=swap" rel="stylesheet"/>' +
      '<style>' +
      '*{box-sizing:border-box}html,body{margin:0;padding:0;min-height:100dvh;background:#070b1e;color:#eef3ff;font-family:"DM Sans",sans-serif;overflow-x:hidden}' +
      '#fxCanvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}' +
      '.sky-grad{position:fixed;inset:0;z-index:0;background:radial-gradient(circle at 80% 12%,rgba(255,221,148,.16),transparent 36%),linear-gradient(180deg,#050816 0%,#0f1a3d 55%,#211b36 100%)}' +
      '.moon-wrap{position:fixed;top:calc(54px + env(safe-area-inset-top));left:20px;width:62px;height:62px;opacity:.85;z-index:2;pointer-events:none;filter:drop-shadow(0 0 22px rgba(255,235,175,.55))}' +
      '.gate{position:fixed;inset:0;z-index:990;min-height:100dvh;overflow-y:auto;display:flex;align-items:center;justify-content:center;padding:24px;background:radial-gradient(circle at 50% 45%,#1a2858 0%,#060917 75%);transition:opacity .7s ease}' +
      '.gate.is-open{opacity:0;pointer-events:none}' +
      '.gate-box{max-width:410px;width:100%;text-align:center;padding:34px 24px;border-radius:28px;background:rgba(14,22,52,.72);border:1px solid rgba(255,193,115,.35);backdrop-filter:blur(16px);box-shadow:0 24px 64px rgba(0,0,0,.6)}' +
      '.gate-box h2{font-family:"Cormorant Garamond",serif;font-size:clamp(32px,8vw,46px);margin:10px 0;color:#fff6e2}' +
      '.gate-box p{color:#c9d6f4;font-size:15px;line-height:1.6;margin:0 0 24px}' +
      '.btn-amber{appearance:none;border:none;border-radius:999px;padding:14px 28px;font-family:inherit;font-size:15px;font-weight:700;color:#261204;background:linear-gradient(135deg,#ffe4a1,#ff9f43);box-shadow:0 10px 30px rgba(255,159,67,.42);cursor:pointer;touch-action:manipulation}' +
      'main{position:relative;z-index:4;max-width:820px;margin:0 auto;padding:calc(82px + env(safe-area-inset-top)) 18px max(56px,env(safe-area-inset-bottom))}' +
      '.hero{text-align:center;margin-bottom:32px}' +
      '.badge{display:inline-block;padding:6px 15px;border-radius:999px;background:rgba(255,179,92,.14);border:1px solid rgba(255,179,92,.4);color:#ffd599;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;margin-bottom:12px}' +
      '.hero h1{font-family:"Cormorant Garamond",serif;font-size:clamp(38px,9.5vw,64px);line-height:1.05;margin:0;color:#fff7e6;text-shadow:0 0 26px rgba(255,180,90,.28)}' +
      '.hero-sub{font-family:"Cormorant Garamond",serif;font-style:italic;font-size:clamp(24px,6vw,36px);color:#ffc57c;margin:6px 0}' +
      '.hero-date{font-size:13px;color:#b8c7ea;letter-spacing:.08em}' +
      '.glass-sec{background:rgba(12,20,48,.58);border:1px solid rgba(255,213,153,.2);border-radius:26px;padding:24px 18px;margin-bottom:24px;backdrop-filter:blur(14px);box-shadow:0 20px 50px rgba(0,0,0,.35)}' +
      '.kicker{text-align:center;font-size:11.5px;letter-spacing:.2em;text-transform:uppercase;color:#ffb35c;font-weight:700;margin:0 0 5px}' +
      '.heading{text-align:center;font-family:"Cormorant Garamond",serif;font-size:clamp(26px,6vw,36px);margin:0 0 16px;color:#fff7e6}' +
      '.lantern-row{display:flex;justify-content:center;flex-wrap:wrap;gap:12px;margin-bottom:16px}' +
      '.lantern-btn{appearance:none;border:none;background:transparent;padding:6px;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;touch-action:manipulation;color:#ffdca8;font-family:inherit;font-size:12px;font-weight:700;transition:transform .6s cubic-bezier(.22,1,.36,1),opacity .5s ease}' +
      '.lantern-svg{width:62px;height:86px;filter:drop-shadow(0 0 14px rgba(255,159,67,.6));animation:sway 3.2s ease-in-out infinite alternate}' +
      '.lantern-btn:nth-child(even) .lantern-svg{animation-delay:.7s}' +
      '.lantern-btn[data-released="true"]{transform:translateY(-22px) scale(.88);opacity:.55}' +
      '@keyframes sway{from{transform:rotate(-3deg) translateY(0)}to{transform:rotate(3deg) translateY(-6px)}}' +
      '.revealed-list{display:flex;flex-direction:column;gap:10px;margin-top:12px}' +
      '.revealed-item{padding:13px 16px;border-radius:14px;background:rgba(255,193,115,.11);border:1px solid rgba(255,193,115,.32);color:#fff5e0;font-size:14.5px;line-height:1.5;display:flex;align-items:flex-start;gap:10px;animation:fadeRise .4s ease}' +
      '.revealed-idx{font-weight:800;color:#ffb35c;flex-shrink:0}' +
      '@keyframes fadeRise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}' +
      '.center-btn{text-align:center;margin-top:16px}' +
      '.btn-soft{appearance:none;border:1px solid rgba(255,193,115,.45);background:rgba(255,179,92,.14);color:#ffe4b8;border-radius:999px;padding:10px 20px;font-family:inherit;font-size:13.5px;font-weight:700;cursor:pointer;touch-action:manipulation}' +
      '.scroll-card{padding:26px 20px;border-radius:20px;background:linear-gradient(180deg,rgba(255,248,232,.09),rgba(255,248,232,.03));border:1px solid rgba(255,215,153,.28)}' +
      '.scroll-card p{margin:0 0 14px;font-size:15.5px;line-height:1.8;color:#eef2ff}' +
      '.scroll-card p:last-of-type{margin-bottom:0}' +
      '.scroll-sig{margin-top:20px;font-family:"Cormorant Garamond",serif;font-style:italic;font-size:26px;color:#ffd28c;text-align:right}' +
      audio.css + gal.css +
      '</style></head><body>' +
      '<div class="sky-grad"></div><canvas id="fxCanvas"></canvas>' +
      '<svg class="moon-wrap" viewBox="0 0 64 64" aria-hidden="true"><path d="M41 8A24 24 0 1 0 56 45A19 19 0 1 1 41 8Z" fill="#fff1c4"/></svg>' +
      audio.html +
      '<div class="gate" id="skyGate"><div class="gate-box">' +
      '<div class="badge">Under a Thousand Lanterns</div>' +
      '<h2>' + K.escapeHtml(d.occasionTitle) + ', ' + K.escapeHtml(d.recipientName) + '</h2>' +
      '<p>Tap to release the first glowing sky lantern and open this night crafted by ' + K.escapeHtml(d.senderName) + '.</p>' +
      '<button type="button" class="btn-amber" id="openSkyBtn">Release First Lantern &#10022;</button>' +
      '</div></div>' +
      '<main><header class="hero">' +
      (d.milestone ? '<div class="badge">' + K.escapeHtml(d.milestone) + '</div>' : '') +
      '<h1>' + K.escapeHtml(d.occasionTitle) + '</h1>' +
      '<div class="hero-sub">Dearest ' + K.escapeHtml(d.recipientName) + '</div>' +
      (d.dobFormatted ? '<div class="hero-date">' + K.escapeHtml(d.dobFormatted) + '</div>' : '') +
      '</header>' +
      '<section class="glass-sec"><p class="kicker">Tap Each Lantern</p><h2 class="heading">Send 5 Wishes Into the Night</h2>' +
      '<div class="lantern-row">' + lanternsHtml + '</div>' +
      '<div class="revealed-list" id="revealedList"></div>' +
      '<div class="center-btn"><button type="button" class="btn-soft" id="spawnLanternBtn">+ Release Extra Wish Lantern</button></div></section>' +
      '<section class="glass-sec"><p class="kicker">Starlit Keepsakes</p><h2 class="heading">Our Favorite Moments</h2>' + gal.html + '</section>' +
      '<section class="glass-sec"><p class="kicker">Written Under The Stars</p><h2 class="heading">A Heartfelt Note</h2>' +
      '<div class="scroll-card">' + d.letterHtml + '<div class="scroll-sig">Forever wishing you light, ' + K.escapeHtml(d.senderName) + '</div></div></section></main>' +
      '<script>' + audio.script + gal.script +
      '(function(){' +
      'var reasons=' + K.safeJson(d.reasons) + ';' +
      'var canvas=document.getElementById("fxCanvas");var ctx=canvas.getContext("2d");' +
      'var W=0,H=0,stars=[],skyLanterns=[];' +
      'function resize(){var dpr=Math.min(window.devicePixelRatio||1,2);W=window.innerWidth;H=window.innerHeight;canvas.width=W*dpr;canvas.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}' +
      'resize();window.addEventListener("resize",resize);' +
      'for(var s=0;s<90;s++){stars.push({x:Math.random()*W,y:Math.random()*H*.78,r:.6+Math.random()*1.6,p:Math.random()*6.28});}' +
      'function spawnLantern(x){skyLanterns.push({x:x!=null?x:Math.random()*W,y:H+30,vy:.45+Math.random()*.75,sway:Math.random()*6.28,sz:12+Math.random()*14});}' +
      'for(var l=0;l<10;l++){skyLanterns.push({x:Math.random()*W,y:Math.random()*H,vy:.35+Math.random()*.45,sway:Math.random()*6.28,sz:10+Math.random()*12});}' +
      'var t=0;function draw(){t+=.02;ctx.clearRect(0,0,W,H);for(var i=0;i<stars.length;i++){var st=stars[i];ctx.globalAlpha=.35+.55*Math.sin(t+st.p);ctx.fillStyle="#eef4ff";ctx.beginPath();ctx.arc(st.x,st.y,st.r,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;' +
      'for(var j=skyLanterns.length-1;j>=0;j--){var la=skyLanterns[j];la.y-=la.vy;la.x+=Math.sin(t+la.sway)*.35;if(la.y<-60){if(skyLanterns.length>14){skyLanterns.splice(j,1);continue;}la.y=H+40;la.x=Math.random()*W;}' +
      'var g=ctx.createRadialGradient(la.x,la.y,2,la.x,la.y,la.sz*2.2);g.addColorStop(0,"rgba(255,232,163,.85)");g.addColorStop(.5,"rgba(255,147,54,.28)");g.addColorStop(1,"rgba(255,147,54,0)");ctx.fillStyle=g;ctx.beginPath();ctx.arc(la.x,la.y,la.sz*2.2,0,Math.PI*2);ctx.fill();' +
      'ctx.fillStyle="#ffb154";ctx.beginPath();ctx.moveTo(la.x-la.sz*.45,la.y-la.sz*.72);ctx.quadraticCurveTo(la.x,la.y-la.sz*.95,la.x+la.sz*.45,la.y-la.sz*.72);ctx.lineTo(la.x+la.sz*.55,la.y+la.sz*.58);ctx.quadraticCurveTo(la.x,la.y+la.sz*.78,la.x-la.sz*.55,la.y+la.sz*.58);ctx.closePath();ctx.fill();ctx.fillStyle="#fff5cc";ctx.beginPath();ctx.arc(la.x,la.y+la.sz*.2,la.sz*.26,0,Math.PI*2);ctx.fill();}requestAnimationFrame(draw);}' +
      'draw();' +
      'document.getElementById("openSkyBtn").addEventListener("click",function(){document.getElementById("skyGate").classList.add("is-open");window.__celebrationAudio.start();for(var k=0;k<6;k++)spawnLantern(W*.15+Math.random()*W*.7);});' +
      'document.getElementById("spawnLanternBtn").addEventListener("click",function(){for(var k=0;k<3;k++)spawnLantern();});' +
      'var revealed={};var listEl=document.getElementById("revealedList");var btns=document.querySelectorAll(".lantern-btn");' +
      'for(var b=0;b<btns.length;b++){btns[b].addEventListener("click",function(){var idx=parseInt(this.getAttribute("data-idx"),10);this.setAttribute("data-released","true");spawnLantern(W*(.2+idx*.15));if(!revealed[idx]){revealed[idx]=true;var row=document.createElement("div");row.className="revealed-item";var num=document.createElement("span");num.className="revealed-idx";num.textContent="#"+(idx+1);var txt=document.createElement("span");txt.textContent=reasons[idx];row.appendChild(num);row.appendChild(txt);listEl.appendChild(row);}});}' +
      '})();</script></body></html>';
  }
});

/* ==========================================================================
   TEMPLATE 3: VELVET WAX-SEAL LOVE LETTER
   Interactive Layered SVG Envelope Opening with Gold Wax Seal & Keepsake Tabs
   ========================================================================== */
window.CELEBRATION_TEMPLATES.push({
  id: 'velvet-envelope',
  number: 3,
  name: 'Velvet Wax-Seal Love Letter',
  description: 'Tap the embossed gold wax seal to open an animated burgundy velvet envelope, revealing heirloom stationery and ribbon notes.',
  vibes: ['Luxury Editorial', 'Wax Seal', 'Keepsake'],
  colors: ['#2a0d16', '#fbf4e9', '#d4a359'],
  gradient: 'linear-gradient(135deg, #2a0d16 0%, #5c192d 55%, #996d38 100%)',
  motif: '&#128140;',
  render: function (rawData) {
    var K = window.CelebrationKit;
    var d = K.normalizeData(rawData, ['#38101d', '#6b1d33', '#b3833e']);
    var audio = K.buildAudioPillAndScript(d, {
      bg: 'rgba(42, 13, 22, 0.86)',
      border: 'rgba(212, 163, 89, 0.55)',
      text: '#fbf4e9',
      accent: '#e6bd77'
    });
    var gal = K.buildGalleryModule(d.photos, {
      frameClass: 'gal-polaroid',
      accent: '#d4a359',
      surface: '#fbf4e9',
      text: '#2e161d'
    });

    var tabsHtml = d.reasons
      .map(function (r, idx) {
        return (
          '<div class="ribbon-item">' +
          '<button type="button" class="ribbon-head" aria-expanded="' + (idx === 0 ? 'true' : 'false') + '">' +
          '<span><em class="roman">0' + (idx + 1) + '</em> Unfold Keepsake Note</span>' +
          '<span class="ribbon-plus">' + (idx === 0 ? '&minus;' : '+') + '</span>' +
          '</button>' +
          '<div class="ribbon-body' + (idx === 0 ? ' is-open' : '') + '"><p>' + K.escapeHtml(r) + '</p></div>' +
          '</div>'
        );
      })
      .join('');

    return '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/>' +
      '<meta name="viewport" content="width=device-width,initial-scale=1.0,viewport-fit=cover"/>' +
      '<title>' + K.escapeHtml(d.occasionTitle) + ' — ' + K.escapeHtml(d.recipientName) + '</title>' +
      '<link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>' +
      '<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,600;0,9..144,700;1,9..144,500&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet"/>' +
      '<style>' +
      '*{box-sizing:border-box}html,body{margin:0;padding:0;min-height:100dvh;background:#240a12;color:#fbf4e9;font-family:"Inter",sans-serif;overflow-x:hidden}' +
      '#fxCanvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2}' +
      '.velvet-bg{position:fixed;inset:0;z-index:0;background:radial-gradient(circle at 50% 0%,#521628 0%,#240a12 65%,#16050a 100%)}' +
      '.env-overlay{position:fixed;inset:0;z-index:990;min-height:100dvh;overflow-y:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px 18px;background:radial-gradient(circle at 50% 40%,#4c1525 0%,#1d070e 76%);transition:opacity .7s ease}' +
      '.env-overlay.is-hidden{opacity:0;pointer-events:none}' +
      '.env-kicker{font-size:12px;letter-spacing:.26em;text-transform:uppercase;color:#e6be7c;margin-bottom:14px;font-weight:700}' +
      '.env-stage{position:relative;width:min(330px,88vw);height:224px;cursor:pointer;touch-action:manipulation;perspective:900px}' +
      '.env-back{position:absolute;inset:0;border-radius:14px;background:linear-gradient(155deg,#6f1d34,#430e1e);border:1.5px solid rgba(226,184,114,.5);box-shadow:0 26px 60px rgba(0,0,0,.62)}' +
      '.env-letter-slip{position:absolute;left:16px;right:16px;top:18px;bottom:18px;border-radius:10px;background:#fbf4e9;color:#3b1320;padding:18px 14px;text-align:center;transition:transform .7s cubic-bezier(.22,1,.36,1);box-shadow:0 8px 20px rgba(0,0,0,.22)}' +
      '.env-letter-slip h3{font-family:"Fraunces",serif;margin:8px 0 4px;font-size:20px}' +
      '.env-letter-slip p{margin:0;font-size:12.5px;color:#7a4552}' +
      '.env-pocket{position:absolute;inset:0;border-radius:14px;background:linear-gradient(180deg,transparent 40%,#581529 40%);clip-path:polygon(0 38%,50% 66%,100% 38%,100% 100%,0 100%);pointer-events:none}' +
      '.env-flap{position:absolute;left:0;right:0;top:0;height:126px;background:linear-gradient(180deg,#7c213b,#541326);clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top center;transition:transform .65s cubic-bezier(.22,1,.36,1);border-top-left-radius:14px;border-top-right-radius:14px}' +
      '.env-seal{position:absolute;left:50%;top:114px;transform:translate(-50%,-50%);width:62px;height:62px;border-radius:50%;border:2px solid #f7dfb0;background:radial-gradient(circle at 35% 30%,#fae1a8,#cfa050 62%,#8e6122);color:#3a121e;font-family:"Fraunces",serif;font-weight:700;font-size:22px;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 24px rgba(0,0,0,.5);transition:transform .35s ease,opacity .35s ease;z-index:4}' +
      '.env-stage.is-opening .env-flap{transform:rotateX(180deg)}' +
      '.env-stage.is-opening .env-seal{transform:translate(-50%,-50%) scale(.5);opacity:0}' +
      '.env-stage.is-opening .env-letter-slip{transform:translateY(-64px)}' +
      '.env-hint{margin-top:22px;font-size:14px;color:#ebd9c6;text-align:center}' +
      'main{position:relative;z-index:5;max-width:780px;margin:0 auto;padding:calc(82px + env(safe-area-inset-top)) 18px max(56px,env(safe-area-inset-bottom))}' +
      '.masthead{text-align:center;margin-bottom:30px;padding-bottom:22px;border-bottom:1px solid rgba(212,163,89,.3)}' +
      '.stamp{display:inline-block;padding:5px 14px;border:1px solid rgba(212,163,89,.6);border-radius:999px;font-size:11.5px;letter-spacing:.18em;text-transform:uppercase;color:#edd09d;margin-bottom:12px}' +
      '.masthead h1{font-family:"Fraunces",serif;font-size:clamp(34px,8.5vw,56px);margin:0;line-height:1.08;color:#fff8ee}' +
      '.masthead-to{font-family:"Fraunces",serif;font-style:italic;font-size:clamp(22px,5.5vw,32px);color:#e6bc78;margin-top:8px}' +
      '.stationery{background:#fbf4e9;color:#2c141b;border-radius:22px;padding:30px 22px;margin-bottom:26px;border:2px solid #d4a359;box-shadow:0 24px 54px rgba(0,0,0,.48)}' +
      '.stationery-head{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding-bottom:14px;margin-bottom:18px;border-bottom:1px solid rgba(154,108,52,.28);font-size:12px;text-transform:uppercase;letter-spacing:.14em;color:#8c5d28;font-weight:700}' +
      '.stationery-body p{margin:0 0 15px;font-size:15.5px;line-height:1.82}' +
      '.stationery-body p:first-child::first-letter{font-family:"Fraunces",serif;float:left;font-size:50px;line-height:.86;padding-right:10px;color:#7a1c34;font-weight:700}' +
      '.stationery-sig{margin-top:24px;text-align:right;font-family:"Fraunces",serif;font-style:italic;font-size:26px;color:#6c192f}' +
      '.velvet-panel{background:rgba(66,18,32,.62);border:1px solid rgba(212,163,89,.32);border-radius:24px;padding:24px 18px;margin-bottom:26px;backdrop-filter:blur(12px)}' +
      '.p-kicker{text-align:center;font-size:11.5px;letter-spacing:.2em;text-transform:uppercase;color:#e6bc78;font-weight:700;margin:0 0 5px}' +
      '.p-title{text-align:center;font-family:"Fraunces",serif;font-size:clamp(24px,5.8vw,34px);margin:0 0 18px;color:#fff7ec}' +
      '.ribbon-item{border:1px solid rgba(212,163,89,.28);border-radius:14px;overflow:hidden;margin-bottom:10px;background:rgba(36,10,18,.55)}' +
      '.ribbon-head{width:100%;appearance:none;border:none;background:transparent;color:#fbf4e9;padding:14px 16px;font-family:inherit;font-size:14.5px;font-weight:600;display:flex;align-items:center;justify-content:space-between;cursor:pointer;touch-action:manipulation;text-align:left}' +
      '.roman{font-family:"Fraunces",serif;font-style:normal;color:#e6bc78;margin-right:10px;font-weight:700}' +
      '.ribbon-plus{font-size:20px;color:#e6bc78;font-weight:400}' +
      '.ribbon-body{display:none;padding:0 16px 16px;color:#f5e6d2;font-size:14.5px;line-height:1.65;border-top:1px solid rgba(212,163,89,.15)}' +
      '.ribbon-body.is-open{display:block;padding-top:12px}' +
      '.ribbon-body p{margin:0}' +
      audio.css + gal.css +
      '</style></head><body>' +
      '<div class="velvet-bg"></div><canvas id="fxCanvas"></canvas>' + audio.html +
      '<div class="env-overlay" id="envOverlay">' +
      '<div class="env-kicker">Sealed Especially For ' + K.escapeHtml(d.recipientName) + '</div>' +
      '<div class="env-stage" id="envStage" role="button" tabindex="0" aria-label="Open wax sealed envelope">' +
      '<div class="env-back"></div>' +
      '<div class="env-letter-slip"><h3>' + K.escapeHtml(d.occasionTitle) + '</h3><p>From ' + K.escapeHtml(d.senderName) + '</p></div>' +
      '<div class="env-pocket"></div><div class="env-flap"></div>' +
      '<div class="env-seal">' + K.escapeHtml(d.recipientName.charAt(0).toUpperCase()) + '</div>' +
      '</div><div class="env-hint">Tap the gold wax seal to open your letter</div></div>' +
      '<main><header class="masthead">' +
      '<div class="stamp">' + K.escapeHtml(d.milestone ? ('Commemorating ' + d.milestone) : 'A Private Keepsake') + '</div>' +
      '<h1>' + K.escapeHtml(d.occasionTitle) + '</h1>' +
      '<div class="masthead-to">For ' + K.escapeHtml(d.recipientName) + '</div>' +
      '</header>' +
      '<article class="stationery"><div class="stationery-head"><span>To: ' + K.escapeHtml(d.recipientName) + '</span><span>' + K.escapeHtml(d.dobFormatted || 'Special Edition') + '</span></div>' +
      '<div class="stationery-body">' + d.letterHtml + '</div>' +
      '<div class="stationery-sig">Always yours, ' + K.escapeHtml(d.senderName) + '</div></article>' +
      '<section class="velvet-panel"><p class="p-kicker">Five Ribbon Notes</p><h2 class="p-title">Reasons You Mean So Much</h2>' + tabsHtml + '</section>' +
      '<section class="velvet-panel"><p class="p-kicker">Editorial Album</p><h2 class="p-title">Framed Memories</h2>' + gal.html + '</section></main>' +
      '<script>' + audio.script + gal.script +
      '(function(){' +
      'var stage=document.getElementById("envStage");var ov=document.getElementById("envOverlay");var opened=false;' +
      'function openEnv(){if(opened)return;opened=true;window.__celebrationAudio.start();stage.classList.add("is-opening");setTimeout(function(){ov.classList.add("is-hidden");},950);}' +
      'stage.addEventListener("click",openEnv);stage.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" ")openEnv();});' +
      'var heads=document.querySelectorAll(".ribbon-head");for(var i=0;i<heads.length;i++){heads[i].addEventListener("click",function(){var body=this.nextElementSibling;var open=body.classList.toggle("is-open");this.setAttribute("aria-expanded",open?"true":"false");this.querySelector(".ribbon-plus").innerHTML=open?"&minus;":"+";});}' +
      'var c=document.getElementById("fxCanvas");var ctx=c.getContext("2d");var W=0,H=0,motes=[];' +
      'function rs(){var dpr=Math.min(window.devicePixelRatio||1,2);W=window.innerWidth;H=window.innerHeight;c.width=W*dpr;c.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}' +
      'rs();window.addEventListener("resize",rs);for(var m=0;m<34;m++){motes.push({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*2.2,vy:-.18-Math.random()*.3,a:Math.random()*6.28});}' +
      'function loop(){ctx.clearRect(0,0,W,H);for(var j=0;j<motes.length;j++){var p=motes[j];p.y+=p.vy;p.a+=.02;if(p.y<-8){p.y=H+8;p.x=Math.random()*W;}ctx.globalAlpha=.28+.32*Math.sin(p.a);ctx.fillStyle="#f1d092";ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;requestAnimationFrame(loop);}loop();' +
      '})();</script></body></html>';
  }
});

/* ==========================================================================
   TEMPLATE 4: CONFETTI CARNIVAL & BALLOON POP
   5 Glossy Layered SVG Helium Balloons You Pop With Confetti Physics
   ========================================================================== */
window.CELEBRATION_TEMPLATES.push({
  id: 'confetti-carnival',
  number: 4,
  name: 'Confetti Carnival & Balloon Pop',
  description: 'Vibrant party celebration with physics confetti cannons, festive bunting, and 5 glossy SVG balloons you pop to reveal notes.',
  vibes: ['Joyful', 'Balloon Pop', 'Confetti Physics'],
  colors: ['#1a103c', '#ff5e7e', '#ffd166'],
  gradient: 'linear-gradient(135deg, #1a103c 0%, #6d28d9 48%, #ff5e7e 100%)',
  motif: '&#127880;',
  render: function (rawData) {
    var K = window.CelebrationKit;
    var d = K.normalizeData(rawData, ['#281359', '#db2777', '#f59e0b']);
    var audio = K.buildAudioPillAndScript(d, {
      bg: 'rgba(26, 16, 60, 0.85)',
      border: 'rgba(255, 209, 102, 0.5)',
      text: '#ffffff',
      accent: '#ffd166'
    });
    var gal = K.buildGalleryModule(d.photos, {
      frameClass: 'gal-frame-default',
      accent: '#ffd166',
      surface: 'rgba(255,255,255,0.1)',
      text: '#ffffff'
    });

    var bColors = [
      ['#ff8fab', '#ff4d79', '#b81d4c'],
      ['#ffe58f', '#ffc43d', '#c97d06'],
      ['#72efdd', '#2ec4b6', '#107870'],
      ['#c77dff', '#9d4edd', '#5a189a'],
      ['#ff9f68', '#ff6b35', '#b83b12']
    ];
    var balloonsHtml = d.reasons
      .map(function (r, idx) {
        var col = bColors[idx % bColors.length];
        return (
          '<div class="balloon-slot" data-idx="' + idx + '">' +
          '<button type="button" class="balloon-btn" aria-label="Pop balloon ' + (idx + 1) + '">' +
          '<svg class="balloon-svg" viewBox="0 0 90 128" xmlns="http://www.w3.org/2000/svg">' +
          '<defs><radialGradient id="bg' + idx + '" cx="34%" cy="28%" r="68%"><stop offset="0%" stop-color="' + col[0] + '"/><stop offset="55%" stop-color="' + col[1] + '"/><stop offset="100%" stop-color="' + col[2] + '"/></radialGradient></defs>' +
          '<ellipse cx="45" cy="46" rx="34" ry="41" fill="url(#bg' + idx + ')"/>' +
          '<ellipse cx="32" cy="30" rx="8" ry="13" transform="rotate(-24 32 30)" fill="rgba(255,255,255,.42)"/>' +
          '<polygon points="45,86 39,95 51,95" fill="' + col[2] + '"/>' +
          '<path d="M45 95 Q52 108 42 124" fill="none" stroke="rgba(255,255,255,.65)" stroke-width="2"/>' +
          '<text x="45" y="54" text-anchor="middle" font-size="22" font-weight="800" fill="#ffffff">' + (idx + 1) + '</text>' +
          '</svg>' +
          '</button>' +
          '<div class="pop-note"><span class="pop-badge">POP #' + (idx + 1) + '</span><p>' + K.escapeHtml(r) + '</p></div>' +
          '</div>'
        );
      })
      .join('');

    return '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/>' +
      '<meta name="viewport" content="width=device-width,initial-scale=1.0,viewport-fit=cover"/>' +
      '<title>' + K.escapeHtml(d.occasionTitle) + ' — ' + K.escapeHtml(d.recipientName) + '</title>' +
      '<link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>' +
      '<link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@500;600;700;800&display=swap" rel="stylesheet"/>' +
      '<style>' +
      '*{box-sizing:border-box}html,body{margin:0;padding:0;min-height:100dvh;background:#1a103c;color:#ffffff;font-family:"Nunito",sans-serif;overflow-x:hidden}' +
      '#fxCanvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:12}' +
      '.party-bg{position:fixed;inset:0;z-index:0;background:radial-gradient(circle at 20% 18%,rgba(255,94,126,.28),transparent 42%),radial-gradient(circle at 82% 24%,rgba(56,239,125,.18),transparent 40%),linear-gradient(180deg,#1a103c 0%,#29155c 52%,#140b30 100%)}' +
      '.starter{position:fixed;inset:0;z-index:990;min-height:100dvh;overflow-y:auto;display:flex;align-items:center;justify-content:center;padding:24px;background:radial-gradient(circle at 50% 40%,#4c1d95 0%,#150c31 76%);transition:opacity .6s ease}' +
      '.starter.is-gone{opacity:0;pointer-events:none}' +
      '.starter-card{max-width:410px;width:100%;text-align:center;padding:34px 22px;border-radius:30px;background:rgba(255,255,255,.08);border:2px solid rgba(255,209,102,.45);backdrop-filter:blur(16px)}' +
      '.starter-card h2{font-family:"Fredoka",sans-serif;font-size:clamp(30px,8vw,44px);margin:10px 0;color:#fff}' +
      '.starter-card p{color:#e6dcff;font-size:15px;margin:0 0 24px}' +
      '.btn-pop{appearance:none;border:none;border-radius:999px;padding:15px 30px;font-family:"Fredoka",sans-serif;font-size:17px;font-weight:700;color:#1a103c;background:linear-gradient(135deg,#ffd166,#ff5e7e);box-shadow:0 12px 30px rgba(255,94,126,.45);cursor:pointer;touch-action:manipulation}' +
      'main{position:relative;z-index:5;max-width:860px;margin:0 auto;padding:calc(72px + env(safe-area-inset-top)) 16px max(56px,env(safe-area-inset-bottom))}' +
      '.bunting{width:100%;max-width:760px;margin:0 auto 12px;display:block}' +
      '.hero{text-align:center;margin-bottom:28px}' +
      '.trophy{display:inline-flex;align-items:center;gap:8px;padding:7px 16px;border-radius:999px;background:linear-gradient(135deg,rgba(255,209,102,.25),rgba(255,94,126,.25));border:1.5px solid #ffd166;color:#ffe699;font-size:13px;font-weight:800;margin-bottom:12px}' +
      '.hero h1{font-family:"Fredoka",sans-serif;font-size:clamp(36px,9vw,60px);margin:0;line-height:1.06;background:linear-gradient(120deg,#ffd166,#ff7aa2 55%,#72efdd);-webkit-background-clip:text;background-clip:text;color:transparent}' +
      '.hero-name{font-family:"Fredoka",sans-serif;font-size:clamp(26px,6.5vw,40px);margin:8px 0 6px;color:#fff}' +
      '.hero-dob{font-size:13.5px;color:#d6c8ff;font-weight:700}' +
      '.party-card{background:rgba(255,255,255,.07);border:1.5px solid rgba(255,255,255,.15);border-radius:26px;padding:24px 16px;margin-bottom:24px;backdrop-filter:blur(12px)}' +
      '.sec-h{text-align:center;font-family:"Fredoka",sans-serif;font-size:clamp(24px,6vw,34px);margin:0 0 6px;color:#ffd166}' +
      '.sec-p{text-align:center;font-size:14px;color:#dcd1ff;margin:0 0 20px}' +
      '.balloon-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:14px;align-items:stretch}' +
      '.balloon-slot{position:relative;min-height:152px;display:flex;align-items:center;justify-content:center}' +
      '.balloon-btn{appearance:none;border:none;background:transparent;cursor:pointer;touch-action:manipulation;padding:4px;transition:transform .2s ease}' +
      '.balloon-svg{width:88px;height:124px;filter:drop-shadow(0 12px 18px rgba(0,0,0,.35));animation:bob 2.6s ease-in-out infinite alternate}' +
      '.balloon-slot:nth-child(even) .balloon-svg{animation-delay:.5s}' +
      '@keyframes bob{from{transform:translateY(0) rotate(-3deg)}to{transform:translateY(-9px) rotate(3deg)}}' +
      '.pop-note{display:none;width:100%;height:100%;padding:14px;border-radius:18px;background:linear-gradient(145deg,rgba(255,209,102,.2),rgba(255,94,126,.22));border:1.5px solid rgba(255,209,102,.55);text-align:center;flex-direction:column;justify-content:center;gap:6px;animation:popIn .35s cubic-bezier(.34,1.56,.64,1)}' +
      '.pop-badge{font-size:11px;font-weight:800;letter-spacing:.12em;color:#ffd166}' +
      '.pop-note p{margin:0;font-size:13.5px;line-height:1.45;font-weight:700;color:#fff}' +
      '.balloon-slot.is-popped .balloon-btn{display:none}' +
      '.balloon-slot.is-popped .pop-note{display:flex}' +
      '@keyframes popIn{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:scale(1)}}' +
      '.party-actions{text-align:center;margin-top:18px;display:flex;justify-content:center;flex-wrap:wrap;gap:10px}' +
      '.btn-mini{appearance:none;border:1.5px solid rgba(255,209,102,.55);background:rgba(255,209,102,.15);color:#ffe7a6;border-radius:999px;padding:9px 18px;font-family:"Fredoka",sans-serif;font-size:14px;font-weight:600;cursor:pointer;touch-action:manipulation}' +
      '.letter-box{background:rgba(16,9,40,.65);border:1.5px solid rgba(114,239,221,.35);border-radius:20px;padding:24px 20px}' +
      '.letter-box p{margin:0 0 14px;font-size:15.5px;line-height:1.76;color:#f5f2ff}' +
      '.letter-box p:last-of-type{margin-bottom:0}' +
      '.letter-from{margin-top:18px;font-family:"Fredoka",sans-serif;font-size:22px;color:#ffd166;text-align:right}' +
      audio.css + gal.css +
      '</style></head><body>' +
      '<div class="party-bg"></div><canvas id="fxCanvas"></canvas>' + audio.html +
      '<div class="starter" id="partyStarter"><div class="starter-card">' +
      '<div class="trophy">&#127881; Party Time!</div>' +
      '<h2>' + K.escapeHtml(d.occasionTitle) + ', ' + K.escapeHtml(d.recipientName) + '!</h2>' +
      '<p>' + K.escapeHtml(d.senderName) + ' threw an interactive celebration just for you.</p>' +
      '<button type="button" class="btn-pop" id="startPartyBtn">Pop the Confetti &amp; Enter! &#127880;</button>' +
      '</div></div>' +
      '<main>' +
      '<svg class="bunting" viewBox="0 0 600 56" aria-hidden="true">' +
      '<path d="M0 8 Q300 32 600 8" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="2"/>' +
      '<polygon points="28,11 72,15 48,48" fill="#ff5e7e"/><polygon points="94,16 140,19 116,51" fill="#ffd166"/><polygon points="162,20 208,22 185,53" fill="#72efdd"/>' +
      '<polygon points="230,22 276,23 253,54" fill="#c77dff"/><polygon points="324,23 370,22 347,54" fill="#ff9f68"/><polygon points="392,22 438,20 415,53" fill="#ff5e7e"/>' +
      '<polygon points="460,19 506,16 484,51" fill="#ffd166"/><polygon points="528,15 572,11 552,48" fill="#72efdd"/>' +
      '</svg>' +
      '<header class="hero">' +
      (d.milestone ? '<div class="trophy">&#127942; Celebrating ' + K.escapeHtml(d.milestone) + '</div>' : '') +
      '<h1>' + K.escapeHtml(d.occasionTitle) + '</h1>' +
      '<div class="hero-name">' + K.escapeHtml(d.recipientName) + '!</div>' +
      (d.dobFormatted ? '<div class="hero-dob">' + K.escapeHtml(d.dobFormatted) + '</div>' : '') +
      '</header>' +
      '<section class="party-card"><h2 class="sec-h">Pop All 5 Balloons!</h2><p class="sec-p">Every balloon hides a special reason we adore you.</p>' +
      '<div class="balloon-grid" id="balloonGrid">' + balloonsHtml + '</div>' +
      '<div class="party-actions"><button type="button" class="btn-mini" id="cannonBtn">Launch Confetti Cannon &#127881;</button><button type="button" class="btn-mini" id="refillBtn">Refill Balloons</button></div></section>' +
      '<section class="party-card"><h2 class="sec-h">Party Photo Booth</h2><p class="sec-p">Swipe through our favorite snapshots together.</p>' + gal.html + '</section>' +
      '<section class="party-card"><h2 class="sec-h">A Big Celebration Note</h2><div class="letter-box">' + d.letterHtml + '<div class="letter-from">Cheers always, ' + K.escapeHtml(d.senderName) + '</div></div></section></main>' +
      '<script>' + audio.script + gal.script +
      '(function(){' +
      'var c=document.getElementById("fxCanvas");var ctx=c.getContext("2d");var W=0,H=0,bits=[];' +
      'function rs(){var dpr=Math.min(window.devicePixelRatio||1,2);W=window.innerWidth;H=window.innerHeight;c.width=W*dpr;c.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}' +
      'rs();window.addEventListener("resize",rs);' +
      'var palette=["#ff5e7e","#ffd166","#72efdd","#c77dff","#ff9f68","#ffffff"];' +
      'function boom(x,y,count){for(var i=0;i<count;i++){var a=Math.random()*Math.PI*2;var sp=3+Math.random()*8;bits.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-3.5,w:5+Math.random()*6,h:4+Math.random()*4,rot:Math.random()*6.28,vr:(Math.random()-.5)*.28,c:palette[i%palette.length],life:95+Math.random()*45});}}' +
      'function frame(){ctx.clearRect(0,0,W,H);for(var i=bits.length-1;i>=0;i--){var b=bits[i];b.x+=b.vx;b.y+=b.vy;b.vy+=.16;b.vx*=.99;b.rot+=b.vr;b.life--;if(b.life<=0||b.y>H+20){bits.splice(i,1);continue;}ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.rot);ctx.globalAlpha=Math.min(1,b.life/28);ctx.fillStyle=b.c;ctx.fillRect(-b.w/2,-b.h/2,b.w,b.h);ctx.restore();}requestAnimationFrame(frame);}' +
      'frame();' +
      'document.getElementById("startPartyBtn").addEventListener("click",function(){document.getElementById("partyStarter").classList.add("is-gone");window.__celebrationAudio.start();boom(W*.2,H*.5,55);boom(W*.8,H*.5,55);});' +
      'document.getElementById("cannonBtn").addEventListener("click",function(){boom(W*.25,H*.6,60);boom(W*.75,H*.6,60);});' +
      'var slots=document.querySelectorAll(".balloon-slot");' +
      'for(var s=0;s<slots.length;s++){(function(slot){var btn=slot.querySelector(".balloon-btn");btn.addEventListener("click",function(){var r=slot.getBoundingClientRect();slot.classList.add("is-popped");boom(r.left+r.width/2,r.top+r.height/2,45);});})(slots[s]);}' +
      'document.getElementById("refillBtn").addEventListener("click",function(){for(var i=0;i<slots.length;i++)slots[i].classList.remove("is-popped");});' +
      '})();</script></body></html>';
  }
});

/* ==========================================================================
   TEMPLATE 5: AURORA GLASSMORPHISM GALA
   Interactive Multi-Ring Fireworks Canvas + Iridescent Glass Prism Cards
   ========================================================================== */
window.CELEBRATION_TEMPLATES.push({
  id: 'aurora-gala',
  number: 5,
  name: 'Aurora Glassmorphism Gala',
  description: 'Iridescent northern lights backdrop with tap-anywhere high-DPI fireworks and luminous glass prism reveals.',
  vibes: ['Modern Luxury', 'Fireworks', 'Glassmorphism'],
  colors: ['#060918', '#2dd4bf', '#c084fc'],
  gradient: 'linear-gradient(135deg, #060918 0%, #134e4a 45%, #7e22ce 100%)',
  motif: '&#127878;',
  render: function (rawData) {
    var K = window.CelebrationKit;
    var d = K.normalizeData(rawData, ['#071326', '#0f766e', '#7e22ce']);
    var audio = K.buildAudioPillAndScript(d, {
      bg: 'rgba(10, 16, 36, 0.78)',
      border: 'rgba(45, 212, 191, 0.48)',
      text: '#f0fdfa',
      accent: '#2dd4bf'
    });
    var gal = K.buildGalleryModule(d.photos, {
      frameClass: 'gal-frame-default',
      accent: '#2dd4bf',
      surface: 'rgba(255,255,255,0.08)',
      text: '#f8fafc'
    });

    var prismsHtml = d.reasons
      .map(function (r, idx) {
        return (
          '<button type="button" class="prism-card" data-open="false">' +
          '<div class="prism-top"><span class="prism-tag">PRISM 0' + (idx + 1) + '</span><span class="prism-state">Tap to illuminate</span></div>' +
          '<p class="prism-text">' + K.escapeHtml(r) + '</p>' +
          '</button>'
        );
      })
      .join('');

    return '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/>' +
      '<meta name="viewport" content="width=device-width,initial-scale=1.0,viewport-fit=cover"/>' +
      '<title>' + K.escapeHtml(d.occasionTitle) + ' — ' + K.escapeHtml(d.recipientName) + '</title>' +
      '<link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>' +
      '<link href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet"/>' +
      '<style>' +
      '*{box-sizing:border-box}html,body{margin:0;padding:0;min-height:100dvh;background:#060918;color:#f8fafc;font-family:"Plus Jakarta Sans",sans-serif;overflow-x:hidden}' +
      '.aurora{position:fixed;inset:0;z-index:0;background:radial-gradient(ellipse at 18% 12%,rgba(45,212,191,.28),transparent 48%),radial-gradient(ellipse at 85% 22%,rgba(192,132,252,.28),transparent 48%),radial-gradient(ellipse at 50% 85%,rgba(251,113,133,.2),transparent 48%),#060918}' +
      '#fxCanvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:3}' +
      '.portal{position:fixed;inset:0;z-index:990;min-height:100dvh;overflow-y:auto;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(4,7,18,.92);backdrop-filter:blur(18px);transition:opacity .7s ease}' +
      '.portal.is-done{opacity:0;pointer-events:none}' +
      '.portal-card{max-width:420px;width:100%;text-align:center;padding:36px 24px;border-radius:30px;background:linear-gradient(155deg,rgba(45,212,191,.12),rgba(192,132,252,.12));border:1px solid rgba(255,255,255,.22);box-shadow:0 26px 70px rgba(0,0,0,.6)}' +
      '.portal-card h2{font-family:"Syne",sans-serif;font-size:clamp(28px,7.5vw,42px);margin:10px 0;line-height:1.1}' +
      '.portal-card p{color:#cbd5e1;font-size:15px;margin:0 0 24px}' +
      '.btn-aurora{appearance:none;border:none;border-radius:999px;padding:15px 30px;font-family:"Syne",sans-serif;font-size:15px;font-weight:700;color:#04111a;background:linear-gradient(120deg,#2dd4bf,#c084fc,#fb7185);box-shadow:0 12px 32px rgba(45,212,191,.38);cursor:pointer;touch-action:manipulation}' +
      'main{position:relative;z-index:6;max-width:840px;margin:0 auto;padding:calc(82px + env(safe-area-inset-top)) 18px max(56px,env(safe-area-inset-bottom))}' +
      '.hero{text-align:center;margin-bottom:30px}' +
      '.pill-glass{display:inline-flex;align-items:center;gap:8px;padding:6px 16px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(45,212,191,.45);color:#99f6e4;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;margin-bottom:14px}' +
      '.hero h1{font-family:"Syne",sans-serif;font-size:clamp(34px,8.5vw,58px);margin:0;line-height:1.05;background:linear-gradient(120deg,#ffffff,#99f6e4 46%,#e879f9 85%);-webkit-background-clip:text;background-clip:text;color:transparent}' +
      '.hero-name{font-family:"Syne",sans-serif;font-size:clamp(24px,6vw,38px);margin:10px 0 6px;color:#fff}' +
      '.hero-sub{font-size:13.5px;color:#94a3b8}' +
      '.fw-bar{margin-top:16px;display:flex;justify-content:center}' +
      '.glass-card{background:rgba(255,255,255,.055);border:1px solid rgba(255,255,255,.15);border-radius:26px;padding:24px 18px;margin-bottom:24px;backdrop-filter:blur(16px);box-shadow:0 20px 48px rgba(0,0,0,.38)}' +
      '.g-kicker{text-align:center;font-size:11.5px;letter-spacing:.22em;text-transform:uppercase;color:#2dd4bf;font-weight:700;margin:0 0 6px}' +
      '.g-title{text-align:center;font-family:"Syne",sans-serif;font-size:clamp(22px,5.5vw,32px);margin:0 0 18px}' +
      '.prism-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px}' +
      '.prism-card{appearance:none;text-align:left;width:100%;border-radius:18px;padding:16px;background:rgba(15,23,42,.58);border:1px solid rgba(255,255,255,.16);color:#f8fafc;font-family:inherit;cursor:pointer;touch-action:manipulation;transition:all .28s ease}' +
      '.prism-card[data-open="true"]{background:linear-gradient(135deg,rgba(45,212,191,.18),rgba(192,132,252,.2));border-color:rgba(45,212,191,.7);box-shadow:0 12px 28px rgba(45,212,191,.16)}' +
      '.prism-top{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px}' +
      '.prism-tag{font-family:"Syne",sans-serif;font-size:11.5px;font-weight:800;color:#5eead4;letter-spacing:.1em}' +
      '.prism-state{font-size:11px;color:#94a3b8}' +
      '.prism-text{margin:0;font-size:14.5px;line-height:1.55;filter:blur(7px);opacity:.45;transition:all .35s ease}' +
      '.prism-card[data-open="true"] .prism-text{filter:blur(0);opacity:1}' +
      '.prism-card[data-open="true"] .prism-state{color:#f0abfc}' +
      '.letter-glass{padding:24px 20px;border-radius:20px;background:linear-gradient(160deg,rgba(255,255,255,.08),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.14)}' +
      '.letter-glass p{margin:0 0 14px;font-size:15.5px;line-height:1.8;color:#e2e8f0}' +
      '.letter-glass p:last-of-type{margin-bottom:0}' +
      '.letter-sig{margin-top:20px;font-family:"Syne",sans-serif;font-size:20px;font-weight:700;color:#5eead4;text-align:right}' +
      audio.css + gal.css +
      '</style></head><body>' +
      '<div class="aurora"></div><canvas id="fxCanvas"></canvas>' + audio.html +
      '<div class="portal" id="auroraPortal"><div class="portal-card">' +
      '<div class="pill-glass">&#10022; Aurora Gala Edition</div>' +
      '<h2>' + K.escapeHtml(d.occasionTitle) + ', ' + K.escapeHtml(d.recipientName) + '</h2>' +
      '<p>Step into a night of northern lights &amp; celebration fireworks prepared by ' + K.escapeHtml(d.senderName) + '.</p>' +
      '<button type="button" class="btn-aurora" id="enterGalaBtn">Enter &amp; Launch Fireworks &#10024;</button>' +
      '</div></div>' +
      '<main><header class="hero">' +
      (d.milestone ? '<div class="pill-glass">' + K.escapeHtml(d.milestone) + '</div>' : '') +
      '<h1>' + K.escapeHtml(d.occasionTitle) + '</h1>' +
      '<div class="hero-name">' + K.escapeHtml(d.recipientName) + '</div>' +
      '<div class="hero-sub">' + K.escapeHtml(d.dobFormatted ? (d.dobFormatted + ' • Tap anywhere for fireworks') : 'Tap anywhere on the sky for fireworks') + '</div>' +
      '<div class="fw-bar"><button type="button" class="btn-aurora" id="salvoBtn">Launch Fireworks Salvo &#127878;</button></div>' +
      '</header>' +
      '<section class="glass-card"><p class="g-kicker">Interactive Prisms</p><h2 class="g-title">5 Reasons You Shine</h2><div class="prism-grid">' + prismsHtml + '</div></section>' +
      '<section class="glass-card"><p class="g-kicker">Luminescent Gallery</p><h2 class="g-title">Captured Highlights</h2>' + gal.html + '</section>' +
      '<section class="glass-card"><p class="g-kicker">Personal Transmission</p><h2 class="g-title">A Letter For You</h2><div class="letter-glass">' + d.letterHtml + '<div class="letter-sig">&mdash; ' + K.escapeHtml(d.senderName) + '</div></div></section></main>' +
      '<script>' + audio.script + gal.script +
      '(function(){' +
      'var c=document.getElementById("fxCanvas");var ctx=c.getContext("2d");var W=0,H=0,sparks=[];' +
      'function rs(){var dpr=Math.min(window.devicePixelRatio||1,2);W=window.innerWidth;H=window.innerHeight;c.width=W*dpr;c.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}' +
      'rs();window.addEventListener("resize",rs);' +
      'var cols=["#2dd4bf","#c084fc","#fb7185","#fde047","#60a5fa","#ffffff"];' +
      'function firework(x,y){var col=cols[Math.floor(Math.random()*cols.length)];var col2=cols[Math.floor(Math.random()*cols.length)];for(var i=0;i<56;i++){var a=(i/56)*Math.PI*2;var sp=(i%2?2.6:4.8)+Math.random()*1.6;sparks.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,c:i%2?col:col2,life:58+Math.random()*28,r:2+Math.random()*1.8});}}' +
      'function loop(){ctx.clearRect(0,0,W,H);for(var i=sparks.length-1;i>=0;i--){var s=sparks[i];s.x+=s.vx;s.y+=s.vy;s.vx*=.97;s.vy=s.vy*.97+.065;s.life--;if(s.life<=0){sparks.splice(i,1);continue;}ctx.globalAlpha=Math.min(1,s.life/28);ctx.fillStyle=s.c;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;requestAnimationFrame(loop);}' +
      'loop();' +
      'function salvo(){firework(W*.25,H*.28);setTimeout(function(){firework(W*.75,H*.25);},220);setTimeout(function(){firework(W*.5,H*.2);},440);}' +
      'document.getElementById("enterGalaBtn").addEventListener("click",function(){document.getElementById("auroraPortal").classList.add("is-done");window.__celebrationAudio.start();salvo();});' +
      'document.getElementById("salvoBtn").addEventListener("click",function(e){e.stopPropagation();salvo();});' +
      'document.addEventListener("click",function(e){if(e.target.closest("button,a,.gal-shell"))return;firework(e.clientX,e.clientY);});' +
      'var ps=document.querySelectorAll(".prism-card");for(var p=0;p<ps.length;p++){ps[p].addEventListener("click",function(e){e.stopPropagation();var open=this.getAttribute("data-open")==="true";this.setAttribute("data-open",open?"false":"true");this.querySelector(".prism-state").textContent=open?"Tap to illuminate":"Illuminated";if(!open){var r=this.getBoundingClientRect();firework(r.left+r.width/2,r.top+20);}});}' +
      '})();</script></body></html>';
  }
});
