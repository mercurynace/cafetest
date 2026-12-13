(function () {
  var currentLang = 'nl';
  var selectedGalleryIndex = null;

  var GALLERY_DATA = [
    {
      image: 'images/centre-table.png',
      title: {
        nl: 'Interieur met groene hanglampen',
        en: 'Interior with green pendant lamps'
      },
      description: {
        nl: 'De warme houten wanden en typische groene café-lampen boven de centrale tafel.',
        en: 'Warm wood paneling and classic emerald green pub lamps hanging over the central table.'
      },
      alt: {
        nl: 'Interieur van Café Marina met groene hanglampen en houten lambrisering',
        en: 'Interior of Café Marina featuring green pendant lamps and dark oak paneling'
      }
    },
    {
      image: 'images/centre-table.png',
      title: {
        nl: 'De grote centrale tafel',
        en: 'The large central table'
      },
      description: {
        nl: 'Samen een pintje drinken of een kaartje leggen aan de centrale houten tafel.',
        en: 'Sharing a fresh beer or playing a round of cards around the sturdy oak table.'
      },
      alt: {
        nl: 'Gasten rond de grote centrale tafel met Belgische bieren en speelkaarten',
        en: 'Guests gathered around the central wooden table with Belgian beers and playing cards'
      }
    },
    {
      image: 'images/people-dining.png',
      title: {
        nl: 'Gasten aan de toog',
        en: 'Regulars at the bar'
      },
      description: {
        nl: 'Gezellige babbels met buurtbewoners aan de authentieke houten toog.',
        en: 'Warm conversations with neighbors and regulars along the mahogany bar counter.'
      },
      alt: {
        nl: 'Gezellige toog met koperen tapkranen en buurtbewoners',
        en: 'Authentic wooden pub bar counter with brass beer taps and regulars chatting'
      }
    },
    {
      image: 'images/menu.png',
      title: {
        nl: 'Bierkaart & fris pintje',
        en: 'Drinks menu & chilled pilsner'
      },
      description: {
        nl: 'De papieren drankenkaart met een fris getapt pintje op het bierviltje.',
        en: 'The printed drinks menu paired with a freshly poured Belgian pilsner on a coaster.'
      },
      alt: {
        nl: 'Fris pintje op een bierviltje naast de papieren drankenkaart',
        en: 'Chilled Belgian pilsner beer glass beside the paper drinks menu on an oak table'
      }
    },
    {
      image: 'images/facade.jpg',
      title: {
        nl: 'De roodstenen gevel',
        en: 'The red-brick facade'
      },
      description: {
        nl: 'Het karaktervolle trapgevel-gebouw van Café Marina in de Nedermolenstraat te Aalst.',
        en: 'The characteristic Belgian red-brick stepped gable building on Nedermolenstraat in Aalst.'
      },
      alt: {
        nl: 'Roodstenen trapgevel buitenzicht van Café Marina in Aalst',
        en: 'Traditional Belgian red-brick stepped gable exterior of Café Marina in Aalst'
      }
    },
    {
      image: 'images/bikers.png',
      title: {
        nl: 'Fietsen voor de deur',
        en: 'Bicycles out front'
      },
      description: {
        nl: 'Een geliefde stopplaats voor wielertoeristen en fietsers in de Faluintjesstreek.',
        en: 'A beloved pit stop for road cyclists and touring riders exploring Aalst.'
      },
      alt: {
        nl: 'Fietsen geparkeerd voor de gevel van Café Marina',
        en: 'Road and touring bicycles parked outside the brick facade of the café'
      }
    }
  ];

  var TRANSLATIONS = {
    nl: {
      navHome: 'Home',
      navMenu: 'Menu',
      navSfeer: 'Sfeer',
      navHours: 'Openingsuren',
      navContact: 'Contact',
      callUs: 'Bel ons',
      callUsFull: 'Bel ons (+32 52 35 79 44)',
      heroTitle: 'Welkom in Café Marina',
      heroSubtitle: 'Een echt Aalsters café. Koud bier, gezellige sfeer.',
      heroCtaMenu: 'Bekijk onze kaart',
      heroCtaFind: 'Hoe vind je ons?',
      badgeDog: 'Hondvriendelijk',
      badgeCozy: 'Gezellig',
      badgeTrad: 'Traditioneel café',
      heroPhotoCaption: 'Houten lambrisering, groene hanglampen & grote centrale tafel',
      aboutTitle: 'Over Café Marina',
      aboutText: 'In Café Marina stap je binnen in een écht Vlaams bruin café waar buurtbewoners en voorbijgangers elkaar treffen aan de toog of rond de grote tafel. Onder het warme licht van de groene lampen proef je de nostalgie van vroeger, met een mooie keuze aan Belgische bieren en een fris getapt pintje. Iedereen is welkom voor een goed gesprek, een spelletje of gewoon om rustig van het leven te genieten.',
      featDog: 'Hondvriendelijk',
      featCozy: 'Gezellig interieur',
      featBeer: 'Belgische bieren',
      menuTitle: 'Drankenkaart',
      menuSubtitle: 'Fris uit de frigo of warm geschonken',
      tabBottled: 'Op fles',
      tabSpecial: '33cl of 37cl bieren',
      tabSoft: 'Frisdranken',
      tabWines: 'Wijnen',
      tabHot: 'Warme dranken',
      itemHoegaardenRose: 'Hoegaarden rosé',
      itemWater: 'Plat en bruiswater',
      itemPort: 'Porto wit/rood',
      itemMartini: 'Martini wit',
      itemWhiteWine: 'Witte wijn',
      itemCoffee: 'Koffie / Deca',
      itemTea: 'Thee',
      itemChoco: 'Warme choco',
      menuFootnote: 'Alle prijzen inclusief BTW · Geserveerd met zorg aan de toog.',
      menuCashNote: 'Enkel cash betaling (te bevestigen aan de toog)',
      galleryTitle: 'Sfeer',
      galleryCaption: 'Zo gezellig is het bij ons',
      galleryHint: 'Klik op een foto om te vergroten',
      galLabel1: 'Groene hanglampen',
      galLabel2: 'De grote centrale tafel',
      galLabel3: 'Gasten aan de toog',
      galLabel4: 'Drankenkaart & Jupiler',
      galLabel5: 'Roodstenen trapgevel',
      galLabel6: 'Fietsen voor de deur',
      hoursTitle: 'Openingsuren',
      hoursLive: 'Vandaag open tot 00:00',
      hoursLiveWeekend: 'Vandaag open tot 00:30',
      hoursClosedToday: 'Vandaag gesloten',
      hoursTodayTag: '· Vandaag',
      dayMon: 'Maandag',
      dayTue: 'Dinsdag',
      dayWed: 'Woensdag',
      dayThu: 'Donderdag',
      dayFri: 'Vrijdag',
      daySat: 'Zaterdag',
      daySun: 'Zondag',
      timeWeekday: '10:00 – 00:00',
      timeClosed: 'Gesloten',
      timeSat: '10:00 – 00:30',
      timeSun: '09:30 – 00:30',
      hoursDog: 'Hond welkom',
      hoursFootnote: 'Vragen? Bel gerust op +32 52 35 79 44.',
      contactTitle: 'Locatie & Contact',
      contactAddress: 'Nedermolenstraat 7, 9310 Aalst, België',
      contactBike: 'Gemakkelijk te bereiken met de fiets',
      contactRoute: 'Route plannen',
      contactCallBtn: 'Bel +32 52 35 79 44',
      footerDemo: 'Demo-website. Niet de officiële site.',
      footerCopy: '© 2026 Café Marina Aalst',
      stickyCall: 'Bel ons',
      stickyRoute: 'Route',
      lightboxPrev: 'Vorige foto',
      lightboxNext: 'Volgende foto',
      lightboxClose: 'Sluit foto',
      heroAlt: 'Interieur van Café Marina met houten lambrisering en groene hanglampen',
      galAlt1: 'Interieur van Café Marina met groene hanglampen en houten lambrisering',
      galAlt2: 'Gasten rond de grote centrale tafel met Belgische bieren en speelkaarten',
      galAlt3: 'Gezellige toog met koperen tapkranen en buurtbewoners',
      galAlt4: 'Fris pintje op een bierviltje naast de papieren drankenkaart',
      galAlt5: 'Roodstenen trapgevel buitenzicht van Café Marina in Aalst',
      galAlt6: 'Fietsen geparkeerd voor de gevel van Café Marina',
      streetViewTitle: 'Google Street View van Café Marina, Nedermolenstraat 7, Aalst',
      mapsTitle: 'Café Marina op Google Maps',
      openMenuLabel: 'Open menu',
      closeMenuLabel: 'Sluit menu'
    },
    en: {
      navHome: 'Home',
      navMenu: 'Menu',
      navSfeer: 'Atmosphere',
      navHours: 'Hours',
      navContact: 'Contact',
      callUs: 'Call us',
      callUsFull: 'Call us (+32 52 35 79 44)',
      heroTitle: 'Welcome to Café Marina',
      heroSubtitle: 'A true Aalst brown pub. Cold beer, warm atmosphere.',
      heroCtaMenu: 'View our menu',
      heroCtaFind: 'How to find us',
      badgeDog: 'Dog-friendly',
      badgeCozy: 'Cozy',
      badgeTrad: 'Traditional pub',
      heroPhotoCaption: 'Wood paneling, green pendant lamps & large central table',
      aboutTitle: 'About Café Marina',
      aboutText: 'Step inside Café Marina and discover an authentic Flemish brown pub where locals and passersby gather at the bar or around the large central table. Under the warm glow of classic green lamps, you taste the charm of bygone days with a curated selection of Belgian beers and freshly poured draft pilsner. Everyone is welcome for a good conversation, a card game, or simply unwinding at an unhurried pace.',
      featDog: 'Dog-friendly',
      featCozy: 'Cozy interior',
      featBeer: 'Belgian beers',
      menuTitle: 'Drinks Menu',
      menuSubtitle: 'Cold from the fridge or served warm',
      tabBottled: 'Bottled Beers',
      tabSpecial: '33cl or 37cl Beers',
      tabSoft: 'Soft Drinks',
      tabWines: 'Wines',
      tabHot: 'Hot Drinks',
      itemHoegaardenRose: 'Hoegaarden Rosé',
      itemWater: 'Still & Sparkling Water',
      itemPort: 'White / Red Port',
      itemMartini: 'Martini Bianco',
      itemWhiteWine: 'White Wine',
      itemCoffee: 'Coffee / Decaf',
      itemTea: 'Tea',
      itemChoco: 'Hot Chocolate',
      menuFootnote: 'All prices include VAT · Served with care at the bar.',
      menuCashNote: 'Cash payment preferred (confirm at the bar)',
      galleryTitle: 'Atmosphere',
      galleryCaption: 'Cozy moments at our place',
      galleryHint: 'Click any photo to enlarge',
      galLabel1: 'Green pendant lamps',
      galLabel2: 'The large central table',
      galLabel3: 'Regulars at the bar',
      galLabel4: 'Drinks menu & pilsner',
      galLabel5: 'Red-brick stepped gable',
      galLabel6: 'Bicycles out front',
      hoursTitle: 'Opening Hours',
      hoursLive: 'Open today until 12:00 AM',
      hoursLiveWeekend: 'Open today until 12:30 AM',
      hoursClosedToday: 'Closed today',
      hoursTodayTag: '· Today',
      dayMon: 'Monday',
      dayTue: 'Tuesday',
      dayWed: 'Wednesday',
      dayThu: 'Thursday',
      dayFri: 'Friday',
      daySat: 'Saturday',
      daySun: 'Sunday',
      timeWeekday: '10:00 AM – 12:00 AM',
      timeClosed: 'Closed',
      timeSat: '10:00 AM – 12:30 AM',
      timeSun: '9:30 AM – 12:30 AM',
      hoursDog: 'Dogs welcome',
      hoursFootnote: 'Questions? Feel free to call +32 52 35 79 44.',
      contactTitle: 'Location & Contact',
      contactAddress: 'Nedermolenstraat 7, 9310 Aalst, Belgium',
      contactBike: 'Easily accessible by bicycle',
      contactRoute: 'Get directions',
      contactCallBtn: 'Call +32 52 35 79 44',
      footerDemo: 'Demo website. Not the official site.',
      footerCopy: '© 2026 Café Marina Aalst',
      stickyCall: 'Call us',
      stickyRoute: 'Directions',
      lightboxPrev: 'Previous photo',
      lightboxNext: 'Next photo',
      lightboxClose: 'Close photo',
      heroAlt: 'Interior of Café Marina with wood paneling and green pendant lamps',
      galAlt1: 'Interior of Café Marina featuring green pendant lamps and dark oak paneling',
      galAlt2: 'Guests gathered around the central wooden table with Belgian beers and playing cards',
      galAlt3: 'Authentic wooden pub bar counter with brass beer taps and regulars chatting',
      galAlt4: 'Chilled Belgian pilsner beer glass beside the paper drinks menu on an oak table',
      galAlt5: 'Traditional Belgian red-brick stepped gable exterior of Café Marina in Aalst',
      galAlt6: 'Road and touring bicycles parked outside the brick facade of the café',
      streetViewTitle: 'Google Street View of Café Marina, Nedermolenstraat 7, Aalst',
      mapsTitle: 'Café Marina on Google Maps',
      openMenuLabel: 'Open menu',
      closeMenuLabel: 'Close menu'
    }
  };

  function updateOpeningHoursStatus() {
    var todayIndex = new Date().getDay();
    var isClosedToday = todayIndex === 2 || todayIndex === 3;
    var isWeekendHours = todayIndex === 6 || todayIndex === 0;
    var dict = TRANSLATIONS[currentLang];

    var liveBadge = document.getElementById('hours-live-badge');
    var liveText = document.getElementById('hours-live-text');
    if (liveBadge && liveText) {
      liveBadge.classList.toggle('is-closed', isClosedToday);
      liveText.textContent = isClosedToday
        ? dict.hoursClosedToday
        : isWeekendHours
          ? dict.hoursLiveWeekend
          : dict.hoursLive;
    }

    var rows = document.querySelectorAll('.hours-row');
    rows.forEach(function (row) {
      var dayAttr = row.getAttribute('data-day');
      var isToday = dayAttr !== null && Number(dayAttr) === todayIndex;
      row.classList.toggle('is-today', isToday);
    });
  }

  function updateIframeLocale(lang) {
    var svFrame = document.getElementById('streetview-frame');
    var mapsFrame = document.getElementById('maps-frame');
    var dict = TRANSLATIONS[lang];

    if (svFrame) {
      svFrame.setAttribute('title', dict.streetViewTitle);
      var desiredSvSrc =
        'https://maps.google.com/maps?layer=c&cbll=50.93445,4.12624&cbp=12,0,,0,0&hl=' +
        lang +
        '&output=svembed';
      if (svFrame.getAttribute('src') !== desiredSvSrc) {
        svFrame.setAttribute('src', desiredSvSrc);
      }
    }

    if (mapsFrame) {
      mapsFrame.setAttribute('title', dict.mapsTitle);
      var desiredMapsSrc =
        'https://www.google.com/maps?q=Caf%C3%A9+Marina,+Nedermolenstraat+7,+9310+Aalst&z=17&hl=' +
        lang +
        '&output=embed';
      if (mapsFrame.getAttribute('src') !== desiredMapsSrc) {
        mapsFrame.setAttribute('src', desiredMapsSrc);
      }
    }
  }

  function renderLightbox() {
    if (selectedGalleryIndex === null) return;
    var item = GALLERY_DATA[selectedGalleryIndex];
    if (!item) return;

    var titleEl = document.getElementById('lightbox-title');
    var counterEl = document.getElementById('lightbox-counter');
    var imgEl = document.getElementById('lightbox-img');
    var descEl = document.getElementById('lightbox-desc');
    var fallbackEl = document.getElementById('lightbox-fallback');
    var fallbackTitleEl = document.getElementById('lightbox-fallback-title');

    if (titleEl) titleEl.textContent = item.title[currentLang];
    if (counterEl) counterEl.textContent = selectedGalleryIndex + 1 + ' / ' + GALLERY_DATA.length;
    if (descEl) descEl.textContent = item.description[currentLang];
    if (fallbackTitleEl) fallbackTitleEl.textContent = item.title[currentLang];

    if (imgEl) {
      imgEl.hidden = false;
      if (fallbackEl) fallbackEl.classList.remove('is-visible');
      imgEl.setAttribute('src', item.image);
      imgEl.setAttribute('alt', item.alt[currentLang]);
    }
  }

  function setLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'nl';
    document.documentElement.lang = currentLang;

    var nlBtn = document.getElementById('lang-nl');
    var enBtn = document.getElementById('lang-en');
    if (nlBtn) {
      nlBtn.classList.toggle('is-active', currentLang === 'nl');
      nlBtn.setAttribute('aria-pressed', currentLang === 'nl' ? 'true' : 'false');
    }
    if (enBtn) {
      enBtn.classList.toggle('is-active', currentLang === 'en');
      enBtn.setAttribute('aria-pressed', currentLang === 'en' ? 'true' : 'false');
    }

    var dict = TRANSLATIONS[currentLang];

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-alt');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('alt', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    var mainNav = document.getElementById('desktop-nav');
    if (mainNav) {
      mainNav.setAttribute('aria-label', currentLang === 'nl' ? 'Hoofdnavigatie' : 'Main navigation');
    }

    var mobileNav = document.getElementById('mobile-nav-drawer');
    if (mobileNav) {
      mobileNav.setAttribute('aria-label', currentLang === 'nl' ? 'Mobiele navigatie' : 'Mobile navigation');
    }

    var langGroup = document.getElementById('lang-toggle-group');
    if (langGroup) {
      langGroup.setAttribute('aria-label', currentLang === 'nl' ? 'Taalkeuze' : 'Language selector');
    }

    var menuTabs = document.getElementById('menu-tablist');
    if (menuTabs) {
      menuTabs.setAttribute('aria-label', currentLang === 'nl' ? 'Drankenkaart categorieën' : 'Drinks menu categories');
    }

    var menuBtn = document.getElementById('mobile-menu-btn');
    if (menuBtn) {
      var isOpen = menuBtn.classList.contains('is-open');
      menuBtn.setAttribute('aria-label', isOpen ? dict.closeMenuLabel : dict.openMenuLabel);
    }

    updateOpeningHoursStatus();
    updateIframeLocale(currentLang);
    renderLightbox();
  }

  function setupMobileMenu() {
    var menuBtn = document.getElementById('mobile-menu-btn');
    var drawer = document.getElementById('mobile-nav-drawer');
    if (!menuBtn || !drawer) return;

    function closeDrawer() {
      drawer.classList.remove('is-open');
      menuBtn.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-label', TRANSLATIONS[currentLang].openMenuLabel);
    }

    menuBtn.addEventListener('click', function () {
      var willOpen = !drawer.classList.contains('is-open');
      drawer.classList.toggle('is-open', willOpen);
      menuBtn.classList.toggle('is-open', willOpen);
      menuBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      menuBtn.setAttribute(
        'aria-label',
        willOpen ? TRANSLATIONS[currentLang].closeMenuLabel : TRANSLATIONS[currentLang].openMenuLabel
      );
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeDrawer);
    });
  }

  function setupMenuTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.menu-tab-btn'));
    var panels = document.querySelectorAll('.menu-panel');

    function activateTab(catId) {
      panels.forEach(function (panel) {
        panel.hidden = panel.id !== 'panel-' + catId;
      });
      tabs.forEach(function (tab) {
        var selected = tab.getAttribute('data-cat') === catId;
        tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        var catId = tab.getAttribute('data-cat');
        if (catId) activateTab(catId);
      });

      tab.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          var nextTab = tabs[(index + 1) % tabs.length];
          nextTab.focus();
          nextTab.click();
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          var prevTab = tabs[(index - 1 + tabs.length) % tabs.length];
          prevTab.focus();
          prevTab.click();
        }
      });
    });
  }

  function setupGalleryLightbox() {
    var modal = document.getElementById('lightbox-modal');
    var dialog = document.getElementById('lightbox-dialog');
    var closeBtn = document.getElementById('lightbox-close');
    var prevBtn = document.getElementById('lightbox-prev');
    var nextBtn = document.getElementById('lightbox-next');

    function openModal(idx) {
      selectedGalleryIndex = idx;
      renderLightbox();
      if (modal) modal.hidden = false;
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      selectedGalleryIndex = null;
      if (modal) modal.hidden = true;
    }

    function showPrev() {
      if (selectedGalleryIndex === null) return;
      selectedGalleryIndex =
        (selectedGalleryIndex - 1 + GALLERY_DATA.length) % GALLERY_DATA.length;
      renderLightbox();
    }

    function showNext() {
      if (selectedGalleryIndex === null) return;
      selectedGalleryIndex = (selectedGalleryIndex + 1) % GALLERY_DATA.length;
      renderLightbox();
    }

    document.querySelectorAll('.gallery-card').forEach(function (card) {
      card.addEventListener('click', function () {
        var idxAttr = card.getAttribute('data-gallery-index');
        if (idxAttr !== null) {
          openModal(Number(idxAttr));
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (prevBtn) prevBtn.addEventListener('click', showPrev);
    if (nextBtn) nextBtn.addEventListener('click', showNext);

    if (modal) {
      modal.addEventListener('click', function () {
        closeModal();
      });
    }

    if (dialog) {
      dialog.addEventListener('click', function (event) {
        event.stopPropagation();
      });
    }

    window.addEventListener('keydown', function (event) {
      if (selectedGalleryIndex === null) return;
      if (event.key === 'Escape') {
        closeModal();
      } else if (event.key === 'ArrowRight') {
        showNext();
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      }
    });
  }

  function setupImageFallbacks() {
    document.querySelectorAll('img[data-has-fallback]').forEach(function (img) {
      img.addEventListener('error', function () {
        img.hidden = true;
        var parent = img.parentElement;
        if (parent) {
          var fallback = parent.querySelector('.img-fallback');
          if (fallback) fallback.classList.add('is-visible');
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var nlBtn = document.getElementById('lang-nl');
    var enBtn = document.getElementById('lang-en');

    if (nlBtn) {
      nlBtn.addEventListener('click', function () {
        setLanguage('nl');
      });
    }
    if (enBtn) {
      enBtn.addEventListener('click', function () {
        setLanguage('en');
      });
    }

    setupMobileMenu();
    setupMenuTabs();
    setupGalleryLightbox();
    setupImageFallbacks();
    updateOpeningHoursStatus();
  });
})();
