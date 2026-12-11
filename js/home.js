// Interactive scanner filter preview & 8-screen showcase tabs
(() => {
  const filterBtns = document.querySelectorAll('[data-filter-preview]');
  const paperMock = document.getElementById('scanner-paper-mock');
  const filterLabel = document.getElementById('scanner-filter-label');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const mode = btn.getAttribute('data-filter-preview');
      if (paperMock) {
        paperMock.className = 'paper-mock';
        if (mode && mode !== 'original') {
          paperMock.classList.add(`filter-${mode}`);
        }
      }
      if (filterLabel) {
        filterLabel.textContent = btn.textContent.trim();
      }
    });
  });

  const screens = {
    home: {
      title: 'Home Dashboard',
      desc: 'Quick-scan hero studio, recoverable scan session banner, recent documents, favorites, and 1-tap PDF tools.',
      bullets: ['Studio Scan CTA', 'Recent & Favorites', 'Local Storage Summary'],
    },
    scanner: {
      title: 'Smart Scanner Camera',
      desc: 'Live viewfinder with Precision Teal corner brackets, grid toggle, flash control, and 7 capture modes.',
      bullets: ['Document, ID, Receipt, Book', 'Grid & Flash Controls', 'Batch Page Counter'],
    },
    crop: {
      title: 'Crop & Enhancement Studio',
      desc: 'Interactive 4-corner perspective crop handles paired with 8 non-destructive document filters and fine sliders.',
      bullets: ['4-Corner Perspective Crop', '8 Studio Filters', 'Brightness, Contrast, Sharpness'],
    },
    editor: {
      title: 'Multi-Page Editor',
      desc: 'Reorderable page strip, 90° rotation, Undo/Redo history, on-device OCR preview, and custom PDF export.',
      bullets: ['Drag Reorder Pages', 'Undo / Redo Stack', 'Searchable OCR Export'],
    },
    viewer: {
      title: 'PDF Viewer & Annotations',
      desc: 'Smooth pdfrx reader with Light/Dark/Sepia modes, page jump slider, bookmarks, text notes, and signature pad.',
      bullets: ['Light / Dark / Sepia', 'Bookmarks & Notes', 'Offline Signature Pad'],
    },
    toolkit: {
      title: 'PDF Toolkit & ID Studio',
      desc: 'Merge, split, compress, organize pages, watermark, PDF-to-images, 2-in-1 ID Card studio, and templates.',
      bullets: ['2-in-1 ID Card A4', 'Visual Page Organizer', 'Merge, Split, Compress'],
    },
    library: {
      title: 'Document Library & Vault',
      desc: 'Folders, tags, full-text OCR search, multi-select bulk actions, Trash recovery, and biometric Private Vault.',
      bullets: ['Search Titles & OCR Text', 'Biometric Private Vault', 'Folders, Tags & Trash'],
    },
    settings: {
      title: 'Settings & Local Backup',
      desc: 'Light/Dark theme, scanner/PDF/OCR defaults, 4-digit PIN & biometrics, and AES-256-GCM encrypted backups.',
      bullets: ['AES-256-GCM Backups', 'PIN & Biometric Lock', 'Cache & Storage Control'],
    },
  };

  const tabBtns = document.querySelectorAll('[data-screen-tab]');
  const titleEl = document.getElementById('showcase-title');
  const descEl = document.getElementById('showcase-desc');
  const bulletsEl = document.getElementById('showcase-bullets');
  const badgeEl = document.getElementById('showcase-badge');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const key = btn.getAttribute('data-screen-tab');
      const data = screens[key];
      if (!data) return;
      if (titleEl) titleEl.textContent = data.title;
      if (descEl) descEl.textContent = data.desc;
      if (badgeEl) badgeEl.textContent = data.title;
      if (bulletsEl) {
        bulletsEl.innerHTML = data.bullets
          .map((b) => `<li><span class="dot-mint"></span> ${b}</li>`)
          .join('');
      }
    });
  });
})();
