// Mapping of destination card names to destination keys for VR
const destinationMap = {
  'Bali': 'bali',
  'Tokyo': 'tokyo',
  'Bangkok': 'bangkok',
  'Santorini': 'santorini',
  'Paris': 'paris',
  'Rome': 'rome',
  'Maldives': 'maldives',
  'Sydney': 'sydney',
  'Safari': 'safari',
  'New York': 'newyork',
  'Rio de Janeiro': 'rio'
};

document.addEventListener('DOMContentLoaded', () => {
  // Initialize VR section on page load for the default destination
  const initialDest = document.body.getAttribute('data-destination');
  if (initialDest) {
    if (typeof buildVRSection === 'function') {
      console.log('Initializing VR for default destination:', initialDest);
      buildVRSection(initialDest);
    } else {
      console.error('buildVRSection function not found! VR will not initialize on load.');
    }
  }

  // Filter functionality for destinations page
  const filterButtons = document.querySelectorAll('.filter-btn');
  const destinationCards = document.querySelectorAll('.destination-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active class from all buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      
      // Add active class to clicked button
      button.classList.add('active');
      
      // Get filter value
      const filterValue = button.getAttribute('data-filter');
      
      // Filter cards
      destinationCards.forEach(card => {
        const cardRegion = card.getAttribute('data-region');
        
        if (filterValue === 'all' || cardRegion === filterValue) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Click handler to open VR viewer when destination card is clicked
  destinationCards.forEach(card => {
    card.addEventListener('click', function(e) {
      // Don't trigger if clicking the explore button link
      if (e.target.closest('.card-explore-btn')) {
        return;
      }

      // Extract destination name from card
      const cardName = this.querySelector('.card-name');
      if (!cardName) return;

      const destName = cardName.textContent.trim();
      const destKey = destinationMap[destName];

      if (!destKey) {
        console.warn('Destination not mapped:', destName);
        return;
      }

      console.log('VR Viewer Opening for:', destName, 'Key:', destKey);

      // Update body data-destination attribute
      document.body.setAttribute('data-destination', destKey);

      // Reinitialize VR section with new destination
      if (typeof buildVRSection === 'function') {
        console.log('Calling buildVRSection with:', destKey);
        buildVRSection(destKey);
      } else {
        console.error('buildVRSection function not found!');
      }

      // Scroll to VR section smoothly
      const vrSection = document.getElementById('vrSection');
      if (vrSection) {
        console.log('Scrolling to VR section');
        setTimeout(() => {
          vrSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      } else {
        console.error('vrSection element not found!');
      }
    });

    // Add cursor pointer to indicate clickability
    card.style.cursor = 'pointer';
  });

  console.log('Destinations.js initialized - click handlers attached');
});
