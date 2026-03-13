// VR exploration for VOYAGEUR destinations using Pannellum 360°
// Panorama files are stored in /vr folder relative to the website root

// Ensure GSAP ScrollTrigger is available if GSAP is loaded
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
}

// Global VR viewer instance
let globalVRViewer = null;

// Fallback for missing panoramas (for testing)
const VR_FALLBACK_URL = 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Camponotus_flavomarginatus_ant.jpg/320px-Camponotus_flavomarginatus_ant.jpg';

// All 11 destinations with 3 scenes each - panorama URLs mapped to /vr folder
const vrScenes = {
  bali: [
    { label: 'Tanah Lot Temple', url: 'vr/bali-tanah-lot.jpg', externalUrl: 'https://www.360cities.net/en/image/sunset-tanah-lot-temple#0.00,0.00,70.0' },
    { label: 'Tegallalang Rice Terraces', url: 'vr/bali-rice-terraces.jpg' },
    { label: 'Uluwatu Cliff', url: 'vr/bali-uluwatu.jpg' }
  ],
  tokyo: [
    { label: 'Shibuya Crossing', url: 'vr/tokyo-shibuya.jpg' },
    { label: 'Mount Fuji', url: 'vr/tokyo-fuji.jpg' },
    { label: 'Senso-ji Temple', url: 'vr/tokyo-sensoji.jpg' }
  ],
  bangkok: [
    { label: 'Wat Phra Kaew', url: 'vr/bangkok-wat-phra.jpg' },
    { label: 'Phi Phi Islands', url: 'vr/bangkok-phi-phi.jpg' },
    { label: 'Chao Phraya River', url: 'vr/bangkok-chao-phraya.jpg' }
  ],
  santorini: [
    { label: 'Oia Village', url: 'vr/santorini-oia.jpg' },
    { label: 'Santorini Caldera', url: 'vr/santorini-caldera.jpg' },
    { label: 'Fira Cliffside', url: 'vr/santorini-fira.jpg' }
  ],
  paris: [
    { label: 'Eiffel Tower', url: 'vr/paris-eiffel.jpg' },
    { label: 'Louvre Museum', url: 'vr/paris-louvre.jpg' },
    { label: 'Champs-Élysées', url: 'vr/paris-champs.jpg' }
  ],
  rome: [
    { label: 'Colosseum', url: 'vr/rome-colosseum.jpg' },
    { label: 'Vatican City', url: 'vr/rome-vatican.jpg' },
    { label: 'Trevi Fountain', url: 'vr/rome-trevi.jpg' }
  ],
  maldives: [
    { label: 'Crystal Lagoon', url: 'vr/maldives-lagoon.jpg' },
    { label: 'Underwater Reef', url: 'vr/maldives-reef.jpg' },
    { label: 'Overwater Bungalow View', url: 'vr/maldives-bungalow.jpg' }
  ],
  sydney: [
    { label: 'Sydney Opera House', url: 'vr/sydney-opera.jpg' },
    { label: 'Bondi Beach', url: 'vr/sydney-bondi.jpg' },
    { label: 'Harbour Bridge', url: 'vr/sydney-bridge.jpg' }
  ],
  safari: [
    { label: 'Maasai Mara Savanna', url: 'vr/safari-mara.jpg' },
    { label: 'Mount Kilimanjaro', url: 'vr/safari-kilimanjaro.jpg' },
    { label: 'Amboseli Wildlife', url: 'vr/safari-amboseli.jpg' }
  ],
  newyork: [
    { label: 'Times Square', url: 'vr/newyork-times-square.jpg' },
    { label: 'Central Park', url: 'vr/newyork-central-park.jpg' },
    { label: 'Brooklyn Bridge', url: 'vr/newyork-brooklyn-bridge.jpg' }
  ],
  rio: [
    { label: 'Christ the Redeemer', url: 'vr/rio-christ.jpg' },
    { label: 'Copacabana Beach', url: 'vr/rio-copacabana.jpg' },
    { label: 'Sugarloaf Mountain', url: 'vr/rio-sugarloaf.jpg' }
  ]
};

/**
 * Initialize the global VR viewer once with proper error handling
 */
function initializeVRViewer() {
  if (!window.pannellum || globalVRViewer) {
    return globalVRViewer;
  }

  try {
    globalVRViewer = pannellum.viewer('panorama', {
      type: 'equirectangular',
      panorama: '', // Will be set by loadScene
      autoLoad: true,
      autoRotate: -2,
      showControls: true,
      mouseZoom: true,
      touchPan: true,
      hfov: 100,
      showFullscreenCtrl: true,
      orientationOnByDefault: false
    });
  } catch (e) {
    console.error('Failed to initialize Pannellum viewer:', e);
    return null;
  }

  return globalVRViewer;
}

/**
 * Load a specific panorama scene into the existing viewer
 * @param {string} panoramaUrl - URL to the panorama image
 * @param {HTMLElement} buttonEl - Button element to mark as active
 */
function loadScene(panoramaUrl, buttonEl) {
  // Update active button styling
  const buttons = document.querySelectorAll('.vr-btn');
  buttons.forEach(b => b.classList.remove('active'));
  if (buttonEl) {
    buttonEl.classList.add('active');
  }

  if (!globalVRViewer) {
    console.warn('VR viewer not initialized');
    return;
  }

  // Construct full URL if relative path provided
  let fullUrl = panoramaUrl;
  if (!panoramaUrl.startsWith('http') && !panoramaUrl.startsWith('data:')) {
    fullUrl = panoramaUrl;
  }

  // Use fallback if image fails to load
  const imgTest = new Image();
  imgTest.onerror = () => {
    console.warn(`Panorama not found: ${fullUrl}, using fallback`);
    loadPanoramaWithFallback(VR_FALLBACK_URL);
  };
  imgTest.onload = () => {
    loadPanoramaWithFallback(fullUrl);
  };
  imgTest.src = fullUrl;
}

/**
 * Actually load the panorama into the viewer
 */
function loadPanoramaWithFallback(url) {
  if (!globalVRViewer) return;

  try {
    // Use the viewer's loadScene method if available, otherwise set panorama directly
    if (typeof globalVRViewer.loadScene === 'function') {
      globalVRViewer.loadScene(0, {
        type: 'equirectangular',
        panorama: url,
        autoRotate: -2,
        hfov: 100
      });
    } else {
      // Fallback: reload panorama directly
      globalVRViewer.setPanorama(url);
    }
  } catch (e) {
    console.error('Failed to load scene:', e);
    // Try direct panorama setting
    try {
      if (typeof globalVRViewer.setPanorama === 'function') {
        globalVRViewer.setPanorama(url);
      }
    } catch (err) {
      console.error('Failed to set panorama:', err);
    }
  }
}

/**
 * Build the VR section with scene buttons and initialize viewer
 */
function buildVRSection(destKey) {
  const scenes = vrScenes[destKey];
  if (!scenes || scenes.length === 0) {
    console.warn(`No VR scenes found for destination: ${destKey}`);
    return;
  }

  const switcher = document.querySelector('.vr-scene-switcher');
  if (!switcher) {
    console.warn('VR scene switcher element not found');
    return;
  }

  // Clear existing buttons
  switcher.innerHTML = '';

  // Create buttons for each scene
  scenes.forEach((scene, i) => {
    const btn = document.createElement('button');
    btn.className = 'vr-btn' + (i === 0 ? ' active' : '');
    btn.textContent = scene.label;
    btn.setAttribute('data-scene-index', i);
    
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      // Check if this scene has an external URL
      if (scene.externalUrl) {
        // Open external VR experience in new tab
        window.open(scene.externalUrl, '_blank');
      } else {
        // Load local panorama
        loadScene(scene.url, btn);
      }
    });

    switcher.appendChild(btn);
  });

  // Initialize viewer and load first scene
  initializeVRViewer();
  if (scenes.length > 0) {
    loadScene(scenes[0].url, switcher.querySelector('[data-scene-index="0"]'));
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Derive destination key from body data-attribute or URL param
  let dest = (document.body.getAttribute('data-destination') || '').toLowerCase().trim();
  if (!dest) {
    const params = new URLSearchParams(window.location.search);
    dest = (params.get('destination') || '').toLowerCase().trim();
  }
  if (!dest || !vrScenes[dest]) {
    // default to Bali if nothing specified / invalid
    dest = 'bali';
  }
  document.body.setAttribute('data-destination', dest);

  // Build and initialize VR section
  buildVRSection(dest);

  // GSAP scroll animations (if GSAP is present) - keep existing animations
  if (window.gsap && window.ScrollTrigger) {
    // Fade in VR section
    gsap.from('#vrSection', {
      scrollTrigger: {
        trigger: '#vrSection',
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      y: 60,
      duration: 1,
      ease: 'power3.out'
    });

    // Staggered fade for buttons
    gsap.from('.vr-btn', {
      scrollTrigger: {
        trigger: '.vr-scene-switcher',
        start: 'top 85%'
      },
      opacity: 0,
      y: 20,
      stagger: 0.1,
      duration: 0.6,
      ease: 'power2.out'
    });
  }
});


