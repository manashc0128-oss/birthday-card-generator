/* ==========================================================================
   CelebrationCraft — Generator Application Logic
   100% Client-Side Form Handling, Canvas Image Compression, Base64 Audio
   Encoding, Live Iframe Preview Modal & Single-File index.html Exporter
   ========================================================================== */

(function () {
  'use strict';

  var MAX_PHOTOS = 10;
  var MAX_IMAGE_DIM = 1080;
  var JPEG_QUALITY = 0.82;
  var GITHUB_LIMIT_MB = 25;

  var templates = Array.isArray(window.CELEBRATION_TEMPLATES)
    ? window.CELEBRATION_TEMPLATES.slice().sort(function (a, b) {
        return a.number - b.number;
      })
    : [];

  var state = {
    selectedTemplateId: templates.length ? templates[0].id : '',
    photos: [], // [{ id, name, dataUrl, approxBytes }]
    audioDataUrl: '',
    audioName: '',
    audioBytes: 0
  };

  // DOM References
  var dom = {
    form: document.getElementById('generatorForm'),
    loadDemoBtn: document.getElementById('loadDemoBtn'),
    clearFormBtn: document.getElementById('clearFormBtn'),
    recipientName: document.getElementById('recipientName'),
    senderName: document.getElementById('senderName'),
    occasionTitle: document.getElementById('occasionTitle'),
    occasionPresets: document.getElementById('occasionPresets'),
    milestone: document.getElementById('milestone'),
    dob: document.getElementById('dob'),
    heartfeltLetter: document.getElementById('heartfeltLetter'),
    letterCharCount: document.getElementById('letterCharCount'),
    reasons: [
      document.getElementById('reason1'),
      document.getElementById('reason2'),
      document.getElementById('reason3'),
      document.getElementById('reason4'),
      document.getElementById('reason5')
    ],
    photoDropzone: document.getElementById('photoDropzone'),
    photoUpload: document.getElementById('photoUpload'),
    photoCountBadge: document.getElementById('photoCountBadge'),
    photoPreviewGrid: document.getElementById('photoPreviewGrid'),
    audioDropzone: document.getElementById('audioDropzone'),
    audioUpload: document.getElementById('audioUpload'),
    audioInfoBox: document.getElementById('audioInfoBox'),
    audioFileName: document.getElementById('audioFileName'),
    audioFileSize: document.getElementById('audioFileSize'),
    audioPreviewPlayer: document.getElementById('audioPreviewPlayer'),
    removeAudioBtn: document.getElementById('removeAudioBtn'),
    templateGrid: document.getElementById('templateGrid'),
    selectedTemplateLabel: document.getElementById('selectedTemplateLabel'),
    estimatedSizeBadge: document.getElementById('estimatedSizeBadge'),
    sizeWarningText: document.getElementById('sizeWarningText'),
    previewBtn: document.getElementById('previewBtn'),
    downloadBtn: document.getElementById('downloadBtn'),
    previewModal: document.getElementById('previewModal'),
    previewModalTitle: document.getElementById('previewModalTitle'),
    previewMobileBtn: document.getElementById('previewMobileBtn'),
    previewDesktopBtn: document.getElementById('previewDesktopBtn'),
    previewDownloadBtn: document.getElementById('previewDownloadBtn'),
    closePreviewBtn: document.getElementById('closePreviewBtn'),
    previewFrameWrapper: document.getElementById('previewFrameWrapper'),
    previewIframe: document.getElementById('previewIframe'),
    toastContainer: document.getElementById('toastContainer')
  };

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  function showToast(message, type) {
    if (!dom.toastContainer) return;
    var el = document.createElement('div');
    el.className = 'toast' + (type ? ' is-' + type : '');
    el.textContent = message;
    dom.toastContainer.appendChild(el);
    setTimeout(function () {
      el.style.opacity = '0';
      el.style.transform = 'translateY(-6px)';
      el.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 260);
    }, 3200);
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }

  function getSelectedTemplate() {
    for (var i = 0; i < templates.length; i++) {
      if (templates[i].id === state.selectedTemplateId) {
        return templates[i];
      }
    }
    return templates[0] || null;
  }

  function collectFormData() {
    return {
      recipientName: dom.recipientName.value.trim(),
      senderName: dom.senderName.value.trim(),
      occasionTitle: dom.occasionTitle.value.trim() || 'Happy Birthday',
      milestone: dom.milestone.value.trim(),
      dob: dom.dob.value,
      letter: dom.heartfeltLetter.value,
      reasons: dom.reasons.map(function (input) {
        return input ? input.value.trim() : '';
      }),
      photos: state.photos.map(function (p, idx) {
        return {
          dataUrl: p.dataUrl,
          caption: p.caption || ('Memory #' + (idx + 1))
        };
      }),
      audioDataUrl: state.audioDataUrl,
      audioName: state.audioName
    };
  }

  function updateEstimatedSize() {
    // Base template HTML/CSS/JS is roughly ~28 KB
    var baseBytes = 28 * 1024;
    var photoBytes = state.photos.reduce(function (sum, p) {
      return sum + (p.dataUrl ? p.dataUrl.length : 0);
    }, 0);
    var audioBytes = state.audioDataUrl ? state.audioDataUrl.length : 0;
    var textBytes = (dom.heartfeltLetter.value || '').length * 2 + 1024;
    var totalBytes = baseBytes + photoBytes + audioBytes + textBytes;
    var totalMB = totalBytes / (1024 * 1024);

    dom.estimatedSizeBadge.textContent = 'Est. Export: ~' + formatBytes(totalBytes);
    dom.estimatedSizeBadge.classList.remove('is-warn', 'is-danger');

    if (totalMB >= GITHUB_LIMIT_MB) {
      dom.estimatedSizeBadge.classList.add('is-danger');
      dom.sizeWarningText.textContent = 'Exceeds GitHub 25 MB web upload limit — use a smaller MP3 or fewer photos.';
      dom.sizeWarningText.classList.remove('is-hidden');
    } else if (totalMB >= 18) {
      dom.estimatedSizeBadge.classList.add('is-warn');
      dom.sizeWarningText.textContent = 'Approaching 25 MB GitHub limit — still safe to upload.';
      dom.sizeWarningText.classList.remove('is-hidden');
    } else {
      dom.sizeWarningText.textContent = '';
      dom.sizeWarningText.classList.add('is-hidden');
    }
  }

  function updateLetterCounter() {
    var len = dom.heartfeltLetter.value.length;
    dom.letterCharCount.textContent = len + (len === 1 ? ' character' : ' characters');
    updateEstimatedSize();
  }

  /* ------------------------------------------------------------------------
     Template Picker Grid Rendering
     ------------------------------------------------------------------------ */
  function renderTemplateGrid() {
    dom.templateGrid.innerHTML = '';

    templates.forEach(function (tpl) {
      var isSelected = tpl.id === state.selectedTemplateId;
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'template-card' + (isSelected ? ' is-selected' : '');
      card.setAttribute('role', 'radio');
      card.setAttribute('aria-checked', isSelected ? 'true' : 'false');
      card.setAttribute('data-template-id', tpl.id);

      var dotsHtml = (tpl.colors || [])
        .map(function (hex) {
          return '<span class="palette-dot" style="background:' + hex + '"></span>';
        })
        .join('');

      var tagsHtml = (tpl.vibes || [])
        .map(function (tag) {
          return '<span class="vibe-tag">' + tag + '</span>';
        })
        .join('');

      card.innerHTML =
        '<div class="template-swatch" style="background:' + tpl.gradient + '">' +
        '  <div class="swatch-top">' +
        '    <span class="template-num-badge">#' + (tpl.number < 10 ? '0' + tpl.number : tpl.number) + '</span>' +
        '    <span class="selected-check" aria-hidden="true">&#10003;</span>' +
        '  </div>' +
        '  <div class="palette-dots">' + dotsHtml + '</div>' +
        '  <span class="swatch-motif" aria-hidden="true">' + (tpl.motif || '&#10024;') + '</span>' +
        '</div>' +
        '<div class="template-body">' +
        '  <h3 class="template-title">' + tpl.name + '</h3>' +
        '  <p class="template-desc">' + tpl.description + '</p>' +
        '  <div class="vibe-tags">' + tagsHtml + '</div>' +
        '</div>';

      card.addEventListener('click', function () {
        selectTemplate(tpl.id);
      });

      dom.templateGrid.appendChild(card);
    });

    updateSelectedTemplateLabel();
  }

  function selectTemplate(templateId) {
    state.selectedTemplateId = templateId;
    var cards = dom.templateGrid.querySelectorAll('.template-card');
    for (var i = 0; i < cards.length; i++) {
      var match = cards[i].getAttribute('data-template-id') === templateId;
      cards[i].classList.toggle('is-selected', match);
      cards[i].setAttribute('aria-checked', match ? 'true' : 'false');
    }
    updateSelectedTemplateLabel();
  }

  function updateSelectedTemplateLabel() {
    var tpl = getSelectedTemplate();
    if (tpl && dom.selectedTemplateLabel) {
      dom.selectedTemplateLabel.textContent = tpl.number + '. ' + tpl.name;
    }
  }

  /* ------------------------------------------------------------------------
     Photo Upload & Automatic Canvas Compression (Max 1080px JPEG)
     ------------------------------------------------------------------------ */
  function compressImageFile(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onerror = function () {
        reject(new Error('Could not read ' + file.name));
      };
      reader.onload = function (ev) {
        var img = new Image();
        img.onerror = function () {
          reject(new Error('Invalid image file: ' + file.name));
        };
        img.onload = function () {
          var width = img.naturalWidth || img.width;
          var height = img.naturalHeight || img.height;

          if (width > MAX_IMAGE_DIM || height > MAX_IMAGE_DIM) {
            if (width >= height) {
              height = Math.round((height * MAX_IMAGE_DIM) / width);
              width = MAX_IMAGE_DIM;
            } else {
              width = Math.round((width * MAX_IMAGE_DIM) / height);
              height = MAX_IMAGE_DIM;
            }
          }

          var canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          var ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);

          var dataUrl = canvas.toDataURL('image/jpeg', JPEG_QUALITY);
          var cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ').trim();
          resolve({
            id: 'p_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
            name: file.name,
            caption: cleanName ? cleanName.slice(0, 42) : '',
            dataUrl: dataUrl,
            approxBytes: dataUrl.length
          });
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function handlePhotoFiles(fileList) {
    var files = Array.prototype.slice.call(fileList || []);
    if (!files.length) return;

    var remaining = MAX_PHOTOS - state.photos.length;
    if (remaining <= 0) {
      showToast('Maximum of ' + MAX_PHOTOS + ' photos reached. Remove one to add another.', 'error');
      return;
    }

    var imageFiles = files.filter(function (f) {
      return f.type && f.type.indexOf('image/') === 0;
    });

    if (!imageFiles.length) {
      showToast('Please select valid image files (JPG, PNG, WebP).', 'error');
      return;
    }

    if (imageFiles.length > remaining) {
      showToast('Only adding the first ' + remaining + ' photo(s) to stay within the 10-photo limit.', '');
      imageFiles = imageFiles.slice(0, remaining);
    }

    Promise.all(imageFiles.map(compressImageFile))
      .then(function (compressed) {
        state.photos = state.photos.concat(compressed);
        renderPhotoThumbnails();
        updateEstimatedSize();
        showToast('Added & optimized ' + compressed.length + ' photo(s) to HD JPEG.', 'success');
      })
      .catch(function (err) {
        showToast(err.message || 'Could not process one or more photos.', 'error');
      });
  }

  function renderPhotoThumbnails() {
    dom.photoCountBadge.textContent = state.photos.length + ' / ' + MAX_PHOTOS + ' photos';
    dom.photoPreviewGrid.innerHTML = '';

    state.photos.forEach(function (photo, idx) {
      var item = document.createElement('div');
      item.className = 'photo-thumb';
      item.title = photo.name + ' (~' + formatBytes(photo.approxBytes) + ')';

      var img = document.createElement('img');
      img.src = photo.dataUrl;
      img.alt = 'Uploaded photo ' + (idx + 1);

      var badge = document.createElement('span');
      badge.className = 'photo-thumb-index';
      badge.textContent = '#' + (idx + 1);

      var removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'photo-thumb-remove';
      removeBtn.innerHTML = '&times;';
      removeBtn.setAttribute('aria-label', 'Remove photo ' + (idx + 1));
      removeBtn.addEventListener('click', function () {
        state.photos = state.photos.filter(function (p) {
          return p.id !== photo.id;
        });
        renderPhotoThumbnails();
        updateEstimatedSize();
      });

      item.appendChild(img);
      item.appendChild(badge);
      item.appendChild(removeBtn);
      dom.photoPreviewGrid.appendChild(item);
    });
  }

  /* ------------------------------------------------------------------------
     Background Audio Upload & Base64 Data URI Encoding
     ------------------------------------------------------------------------ */
  function handleAudioFile(file) {
    if (!file) return;
    if (file.type && file.type.indexOf('audio/') !== 0 && !/\.(mp3|m4a|wav|ogg)$/i.test(file.name)) {
      showToast('Please select a valid audio file (MP3, M4A, WAV, or OGG).', 'error');
      return;
    }

    if (file.size > 17 * 1024 * 1024) {
      showToast('This audio file is quite large (~' + formatBytes(file.size) + '). Consider a shorter or 128kbps MP3 so the export stays under GitHub\'s 25 MB limit.', 'error');
    }

    var reader = new FileReader();
    reader.onerror = function () {
      showToast('Failed to read audio file.', 'error');
    };
    reader.onload = function (ev) {
      state.audioDataUrl = ev.target.result;
      state.audioName = file.name;
      state.audioBytes = file.size;

      dom.audioFileName.textContent = file.name;
      dom.audioFileSize.textContent = 'Original: ' + formatBytes(file.size) + ' • Embedded as Base64';
      dom.audioPreviewPlayer.src = state.audioDataUrl;
      dom.audioInfoBox.classList.remove('is-hidden');
      updateEstimatedSize();
      showToast('Background song embedded & ready for preview!', 'success');
    };
    reader.readAsDataURL(file);
  }

  function clearAudio() {
    state.audioDataUrl = '';
    state.audioName = '';
    state.audioBytes = 0;
    dom.audioUpload.value = '';
    dom.audioPreviewPlayer.pause();
    dom.audioPreviewPlayer.removeAttribute('src');
    dom.audioPreviewPlayer.load();
    dom.audioInfoBox.classList.add('is-hidden');
    updateEstimatedSize();
  }

  /* ------------------------------------------------------------------------
     Dropzone Wiring (Click, Keyboard & Drag-and-Drop)
     ------------------------------------------------------------------------ */
  function wireDropzone(dropzoneEl, inputEl, onFiles) {
    dropzoneEl.addEventListener('click', function () {
      inputEl.click();
    });

    dropzoneEl.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        inputEl.click();
      }
    });

    inputEl.addEventListener('change', function () {
      if (inputEl.files && inputEl.files.length) {
        onFiles(inputEl.files);
      }
      inputEl.value = '';
    });

    ['dragenter', 'dragover'].forEach(function (evtName) {
      dropzoneEl.addEventListener(evtName, function (e) {
        e.preventDefault();
        e.stopPropagation();
        dropzoneEl.classList.add('is-dragover');
      });
    });

    ['dragleave', 'drop'].forEach(function (evtName) {
      dropzoneEl.addEventListener(evtName, function (e) {
        e.preventDefault();
        e.stopPropagation();
        dropzoneEl.classList.remove('is-dragover');
      });
    });

    dropzoneEl.addEventListener('drop', function (e) {
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
        onFiles(e.dataTransfer.files);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Website Compilation, Live Preview Modal & Single-File Export
     ------------------------------------------------------------------------ */
  function buildGeneratedHtml() {
    var tpl = getSelectedTemplate();
    if (!tpl || typeof tpl.render !== 'function') {
      showToast('Template engine failed to load. Please refresh the page.', 'error');
      return '';
    }
    return tpl.render(collectFormData());
  }

  function openPreviewModal() {
    var html = buildGeneratedHtml();
    if (!html) return;
    var tpl = getSelectedTemplate();

    dom.previewModalTitle.textContent = 'Live Preview — ' + (tpl ? tpl.name : 'Celebration');
    dom.previewIframe.srcdoc = html;
    dom.previewModal.classList.remove('is-hidden');
    document.body.style.overflow = 'hidden';
  }

  function closePreviewModal() {
    dom.previewModal.classList.add('is-hidden');
    dom.previewIframe.srcdoc = '';
    document.body.style.overflow = '';
  }

  function setPreviewViewport(mode) {
    var isMobile = mode === 'mobile';
    dom.previewFrameWrapper.classList.toggle('is-mobile', isMobile);
    dom.previewFrameWrapper.classList.toggle('is-desktop', !isMobile);
    dom.previewMobileBtn.classList.toggle('is-active', isMobile);
    dom.previewDesktopBtn.classList.toggle('is-active', !isMobile);
    dom.previewMobileBtn.setAttribute('aria-pressed', isMobile ? 'true' : 'false');
    dom.previewDesktopBtn.setAttribute('aria-pressed', !isMobile ? 'true' : 'false');
  }

  function downloadSingleIndexHtml() {
    var html = buildGeneratedHtml();
    if (!html) return;

    var blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = 'index.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1500);

    showToast('Downloaded self-contained index.html (' + formatBytes(blob.size) + ')!', 'success');
  }

  /* ------------------------------------------------------------------------
     Demo Data & Reset
     ------------------------------------------------------------------------ */
  function loadDemoData() {
    dom.recipientName.value = 'Ananya';
    dom.senderName.value = 'Aarav';
    dom.occasionTitle.value = 'Happy Birthday';
    dom.milestone.value = '25th Birthday';
    dom.dob.value = '2001-08-14';
    dom.heartfeltLetter.value =
      'Dearest Ananya,\n\n' +
      'Turning 25 is such a luminous milestone, and watching you grow into the radiant, fearless, and endlessly kind person you are today has been the greatest gift.\n\n' +
      'From late-night laughter over chai to spontaneous road trips and quiet conversations that feel like home, you turn every ordinary day into a treasured memory.\n\n' +
      'May this brand-new chapter bring wild adventures, peaceful mornings, and every single dream you have quietly wished for. Here is to celebrating you today and always!';

    var demoReasons = [
      'Your laughter immediately turns any room into the happiest place on earth.',
      'You remember the smallest details that make people feel truly seen and loved.',
      'You face every challenge with quiet grace, courage, and unstoppable curiosity.',
      'Every coffee run and sunset walk with you becomes a core memory.',
      'Your generous heart inspires everyone around you to be kinder and braver.'
    ];
    dom.reasons.forEach(function (inp, i) {
      if (inp) inp.value = demoReasons[i] || '';
    });

    syncPresetHighlight('Happy Birthday');
    updateLetterCounter();
    showToast('Loaded sample celebration data — try Live Preview!', 'success');
  }

  function resetAllFields() {
    dom.form.reset();
    dom.occasionTitle.value = 'Happy Birthday';
    state.photos = [];
    renderPhotoThumbnails();
    clearAudio();
    syncPresetHighlight('Happy Birthday');
    updateLetterCounter();
    showToast('All fields cleared.', '');
  }

  function syncPresetHighlight(val) {
    var pills = dom.occasionPresets.querySelectorAll('.preset-pill');
    for (var i = 0; i < pills.length; i++) {
      var match = pills[i].getAttribute('data-occasion').toLowerCase() === String(val || '').trim().toLowerCase();
      pills[i].classList.toggle('is-active', match);
    }
  }

  /* ------------------------------------------------------------------------
     Initialize Event Listeners
     ------------------------------------------------------------------------ */
  function init() {
    renderTemplateGrid();
    updateLetterCounter();

    dom.occasionPresets.addEventListener('click', function (e) {
      var btn = e.target.closest('.preset-pill');
      if (!btn) return;
      var val = btn.getAttribute('data-occasion');
      dom.occasionTitle.value = val;
      syncPresetHighlight(val);
    });

    dom.occasionTitle.addEventListener('input', function () {
      syncPresetHighlight(dom.occasionTitle.value);
    });

    dom.heartfeltLetter.addEventListener('input', updateLetterCounter);

    wireDropzone(dom.photoDropzone, dom.photoUpload, handlePhotoFiles);
    wireDropzone(dom.audioDropzone, dom.audioUpload, function (files) {
      if (files && files[0]) handleAudioFile(files[0]);
    });

    dom.removeAudioBtn.addEventListener('click', function () {
      clearAudio();
      showToast('Background song removed.', '');
    });

    dom.loadDemoBtn.addEventListener('click', loadDemoData);
    dom.clearFormBtn.addEventListener('click', resetAllFields);

    dom.previewBtn.addEventListener('click', openPreviewModal);
    dom.downloadBtn.addEventListener('click', downloadSingleIndexHtml);
    dom.previewDownloadBtn.addEventListener('click', downloadSingleIndexHtml);
    dom.closePreviewBtn.addEventListener('click', closePreviewModal);

    dom.previewMobileBtn.addEventListener('click', function () {
      setPreviewViewport('mobile');
    });
    dom.previewDesktopBtn.addEventListener('click', function () {
      setPreviewViewport('desktop');
    });

    dom.previewModal.addEventListener('click', function (e) {
      if (e.target === dom.previewModal) {
        closePreviewModal();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !dom.previewModal.classList.contains('is-hidden')) {
        closePreviewModal();
      }
    });
  }

  init();
})();
