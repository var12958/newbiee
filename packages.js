document.addEventListener('DOMContentLoaded', () => {
  // Accordion functionality for package itineraries
  const accordionTriggers = document.querySelectorAll('.accordion-trigger');

  accordionTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const packageCard = trigger.closest('.package-card');
      const isOpen = packageCard.classList.contains('open');
      
      // Close all other accordions
      document.querySelectorAll('.package-card').forEach(card => {
        card.classList.remove('open');
        const btn = card.querySelector('.accordion-trigger');
        if (btn) {
          btn.textContent = 'View Itinerary ↓';
        }
      });
      
      // Toggle current accordion
      if (!isOpen) {
        packageCard.classList.add('open');
        trigger.textContent = 'Hide Itinerary ↑';
      } else {
        packageCard.classList.remove('open');
        trigger.textContent = 'View Itinerary ↓';
      }
    });
  });

  // Destination query parameter filtering (show ONLY the relevant package)
  const params = new URLSearchParams(window.location.search);
  const destination = (params.get('destination') || '').toLowerCase().trim();
  if (!destination) return; // no param: show all packages normally

  const labelMap = {
    bali: 'Bali',
    tokyo: 'Tokyo',
    japan: 'Japan',
    bangkok: 'Bangkok',
    santorini: 'Santorini',
    paris: 'Paris',
    rome: 'Rome',
    maldives: 'Maldives',
    sydney: 'Sydney',
    safari: 'Safari',
    newyork: 'New York',
    rio: 'Rio de Janeiro'
  };

  const label = labelMap[destination] || (destination.charAt(0).toUpperCase() + destination.slice(1));

  // Update hero title + subtitle
  const heroTitle = document.querySelector('.page-hero h1');
  if (heroTitle) heroTitle.textContent = `${label} Packages`;

  const heroSub = document.querySelector('.page-hero .hero-sub');
  if (heroSub) heroSub.textContent = `Showing packages for: ${label}`;

  const allCards = document.querySelectorAll('.package-card');
  let anyMatch = false;

  allCards.forEach(card => {
    const cardDests = (card.getAttribute('data-destination') || '').toLowerCase();
    if (cardDests.includes(destination)) {
      card.style.display = 'block';
      anyMatch = true;
    } else {
      card.style.display = 'none';
    }
  });

  const grid = document.querySelector('.packages-grid');

  // If no package exists for this destination, show a friendly message
  if (!anyMatch && grid) {
    grid.innerHTML = `
      <div class="no-package-msg" style="grid-column:1/-1; text-align:center; padding:80px 20px;">
        <h3 style="font-family:'Cormorant Garamond',serif; font-size:36px; color:var(--ocean); margin-bottom:16px;">
          No dedicated package yet for this destination
        </h3>
        <p style="font-family:'Outfit',sans-serif; font-size:16px; color:rgba(10,10,10,0.6); margin-bottom:32px;">
          We're crafting something special. In the meantime, explore our other curated packages.
        </p>
        <a href="packages.html" class="btn-primary">View All Packages →</a>
      </div>`;
    return;
  }

  // Add a "View All Packages" back button at the top of the grid
  if (grid && anyMatch) {
    const backBtn = document.createElement('div');
    backBtn.style.cssText = 'grid-column:1/-1; text-align:left; margin-bottom:8px;';
    backBtn.innerHTML = `<a href="packages.html" class="btn-outline-dark" style="font-size:14px;">← View All Packages</a>`;
    grid.prepend(backBtn);
  }

  // Initialize VR viewers for packages
  initializePackageVRViewers();
});

// VR Scene data for packages
const packageVRScenes = {
  bali: [
    { label: 'Tanah Lot Temple', url: 'vr/bali-tanah-lot.jpg' },
    { label: 'Tegallalang Rice Terraces', url: 'vr/bali-rice-terraces.jpg' },
    { label: 'Uluwatu Cliff', url: 'vr/bali-uluwatu.jpg' }
  ],
  tokyo: [
    { label: 'Shibuya Crossing', url: 'vr/tokyo-shibuya.jpg' },
    { label: 'Mount Fuji', url: 'vr/tokyo-fuji.jpg' },
    { label: 'Senso-ji Temple', url: 'vr/tokyo-sensoji.jpg' }
  ],
  santorini: [
    { label: 'Oia Village', url: 'vr/santorini-oia.jpg' },
    { label: 'Santorini Caldera', url: 'vr/santorini-caldera.jpg' },
    { label: 'Fira Cliffside', url: 'vr/santorini-fira.jpg' }
  ],
  safari: [
    { label: 'Maasai Mara Savanna', url: 'vr/safari-mara.jpg' },
    { label: 'Mount Kilimanjaro', url: 'vr/safari-kilimanjaro.jpg' },
    { label: 'Amboseli Wildlife', url: 'vr/safari-amboseli.jpg' }
  ],
  maldives: [
    { label: 'Crystal Lagoon', url: 'vr/maldives-lagoon.jpg' },
    { label: 'Underwater Reef', url: 'vr/maldives-reef.jpg' },
    { label: 'Overwater Bungalow View', url: 'vr/maldives-bungalow.jpg' }
  ],
  paris: [
    { label: 'Eiffel Tower', url: 'vr/paris-eiffel.jpg' },
    { label: 'Louvre Museum', url: 'vr/paris-louvre.jpg' },
    { label: 'Champs-Élysées', url: 'vr/paris-champs.jpg' }
  ]
};

// Store persistent VR viewers per container
const packageVRViewers = {};

/**
 * Initialize a persistent Pannellum viewer for a package card
 */
function initializePackageViewer(containerId) {
  if (!window.pannellum) {
    console.warn('Pannellum not loaded');
    return null;
  }

  if (packageVRViewers[containerId]) {
    return packageVRViewers[containerId];
  }

  try {
    const viewer = pannellum.viewer(containerId, {
      type: 'equirectangular',
      panorama: '',
      autoLoad: true,
      autoRotate: -2,
      showControls: true,
      mouseZoom: true,
      touchPan: true,
      hfov: 100,
      showFullscreenCtrl: true,
      orientationOnByDefault: false
    });

    packageVRViewers[containerId] = viewer;
    return viewer;
  } catch (e) {
    console.error(`Failed to initialize viewer for ${containerId}:`, e);
    return null;
  }
}

/**
 * Load a scene into a package VR viewer
 */
function loadPackageScene(containerId, panoramaUrl, buttonEl) {
  // Update active button
  const container = document.getElementById(containerId);
  if (!container) return;

  const switcher = container.parentElement.querySelector('.vr-scene-switcher');
  if (switcher) {
    const buttons = switcher.querySelectorAll('.vr-btn');
    buttons.forEach(b => b.classList.remove('active'));
    if (buttonEl) buttonEl.classList.add('active');
  }

  // Get or initialize viewer
  const viewer = initializePackageViewer(containerId);
  if (!viewer) return;

  // Test image load and use fallback if needed
  const imgTest = new Image();
  imgTest.onerror = () => {
    console.warn(`Package panorama not found: ${panoramaUrl}`);
    loadPanoramaIntoViewer(viewer, panoramaUrl);
  };
  imgTest.onload = () => {
    loadPanoramaIntoViewer(viewer, panoramaUrl);
  };
  imgTest.src = panoramaUrl;
}

/**
 * Actually load the panorama into the viewer
 */
function loadPanoramaIntoViewer(viewer, url) {
  if (!viewer) return;

  try {
    if (typeof viewer.setPanorama === 'function') {
      viewer.setPanorama(url);
    } else if (typeof viewer.loadScene === 'function') {
      viewer.loadScene(0, {
        type: 'equirectangular',
        panorama: url,
        autoRotate: -2,
        hfov: 100
      });
    }
  } catch (e) {
    console.error('Failed to load panorama into package viewer:', e);
  }
}

function initializePackageVRViewers() {
  const vrSwitchers = document.querySelectorAll('.vr-scene-switcher');

  vrSwitchers.forEach(switcher => {
    const destKey = switcher.getAttribute('data-destination');
    if (!destKey || !packageVRScenes[destKey]) {
      return;
    }

    const scenes = packageVRScenes[destKey];
    const containerId = `panorama-${destKey}`;

    // Clear existing buttons
    switcher.innerHTML = '';

    // Build scene selector buttons
    scenes.forEach((scene, i) => {
      const btn = document.createElement('button');
      btn.className = 'vr-btn' + (i === 0 ? ' active' : '');
      btn.textContent = scene.label;
      btn.setAttribute('data-scene-index', i);

      btn.addEventListener('click', (e) => {
        e.preventDefault();
        loadPackageScene(containerId, scene.url, btn);
      });

      switcher.appendChild(btn);
    });

    // Initialize viewer and load first scene
    const viewer = initializePackageViewer(containerId);
    if (viewer && scenes.length > 0) {
      loadPanoramaIntoViewer(viewer, scenes[0].url);
      // Mark first button as active
      const firstBtn = switcher.querySelector('[data-scene-index="0"]');
      if (firstBtn) firstBtn.classList.add('active');
    }
  });
}
