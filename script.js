// Tab functionality - simplified and reliable
let currentActiveTab = 'favorite';

const tabs = document.querySelectorAll('.tabs .tab');
const tabsContainer = document.querySelector('.tabs');

function updateSliderPosition() {
  const activeTab = document.querySelector('.tabs .tab.active');
  if (!activeTab || !tabsContainer) return;
  
  // Simple calculation: find which tab is active and position accordingly
  let tabIndex = 0;
  tabs.forEach((tab, index) => {
    if (tab.classList.contains('active')) {
      tabIndex = index;
    }
  });
  
  // Calculate position: account for padding and gaps
  const padding = 4;
  const gap = 4;
  const tabWidth = activeTab.offsetWidth;
  
  // Position is based on index
  let posLeft = padding + (tabIndex * (tabWidth + gap));
  
  tabsContainer.style.setProperty('--slider-left', posLeft + 'px');
  tabsContainer.style.setProperty('--slider-width', tabWidth + 'px');
}

tabs.forEach(tab => {
  tab.addEventListener('click', (e) => {
    e.preventDefault();
    const tabName = tab.getAttribute('data-tab');
    
    // Skip if already active
    if (tabName === currentActiveTab) {
      return;
    }
    
    // Track if switching TO SPPU
    const switchingToSPPU = tabName === 'top-tutors';
    
    // Update active tab styling
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    
    // Update slider position immediately
    updateSliderPosition();
    
    // Update content
    document.querySelectorAll('.tab-content').forEach(content => {
      content.classList.remove('active');
    });
    document.getElementById(tabName).classList.add('active');
    
    // Update current tab
    currentActiveTab = tabName;
  });
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  updateSliderPosition();
  
  // Recalculate on resize
  window.addEventListener('resize', updateSliderPosition);
});



// Heart button functionality - handles all heart buttons dynamically
function setupHeartButtons() {
  document.querySelectorAll('.heart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      btn.classList.toggle('liked');
      const svg = btn.querySelector('svg');
      if (btn.classList.contains('liked')) {
        svg.setAttribute('fill', 'currentColor');
      } else {
        svg.setAttribute('fill', 'none');
      }
    });
  });
}

// Initialize heart buttons
document.addEventListener('DOMContentLoaded', () => {
  setupHeartButtons();
});

// Also setup for dynamically added buttons
setupHeartButtons();

// Filter tab functionality
document.querySelectorAll('.filter-tabs .filter-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const filterName = tab.getAttribute('data-filter');
    
    // Remove active class from all filter tabs
    document.querySelectorAll('.filter-tabs .filter-tab').forEach(t => t.classList.remove('active'));
    // Add active class to clicked filter tab
    tab.classList.add('active');
    
    // Here you could add filtering logic for tutors
    console.log('Filtering by:', filterName);
  });
});

// Bottom navigation functionality
document.querySelectorAll('.bottom-nav .nav-item').forEach(item => {
  item.addEventListener('click', () => {
    const navName = item.getAttribute('data-nav');
    
    // Remove active class from all nav items
    document.querySelectorAll('.bottom-nav .nav-item').forEach(i => i.classList.remove('active'));
    // Add active class to clicked nav item
    item.classList.add('active');
    
    console.log('Navigating to:', navName);
  });
});

// Make cards interactive
document.querySelectorAll('.tutor-card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.cursor = 'pointer';
  });
});

// Navigation handler for all resource cards
const cardNavigations = {
  'video-card-compact': '/video-lectures.html',
  '.resource-card:nth-child(2)': '/study-notes.html',
  '.resource-card:nth-child(3)': '/ask-doubts.html',
  '.resource-card:nth-child(4)': '/homework-help.html',
  '.resource-card:nth-child(5)': '/mock-tests.html',
  '.resource-card:nth-child(6)': '/live-sessions.html'
};

// Get all resource cards in the main grid
const resourceCards = document.querySelectorAll('.resources-grid .resource-card');

// Add click handlers to each card
resourceCards.forEach((card, index) => {
  const pages = [
    '/video-lectures.html',
    '/study-notes.html',
    '/ask-doubts.html',
    '/homework-help.html',
    '/mock-tests.html',
    '/live-sessions.html'
  ];
  
  card.addEventListener('click', function(e) {
    // Don't navigate if clicking heart or arrow buttons
    if (e.target.closest('.heart-btn') || e.target.closest('.arrow-btn')) {
      return;
    }
    
    // Show loader before navigation
    const loader = document.createElement('div');
    loader.className = 'page-loader';
    loader.innerHTML = `
      <div class="loader-spinner">
        <div class="spinner"></div>
        <p>Loading...</p>
      </div>
    `;
    document.body.appendChild(loader);
    
    // Navigate after a brief delay
    setTimeout(() => {
      window.location.href = pages[index];
    }, 300);
  });
  
  // Make cards appear clickable
  card.style.cursor = 'pointer';
});

// Smooth scroll for container
const container = document.querySelector('.container');
if (container) {
  container.addEventListener('scroll', () => {
    // You can add scroll-based animations here if needed
  });
}

console.log('Education Dashboard loaded successfully');
