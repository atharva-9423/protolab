// Tab functionality for video lectures page
let currentActiveTab = 'autonomy-videos';

const tabs = document.querySelectorAll('.tabs .tab');
const tabsContainer = document.querySelector('.tabs');

function updateSliderPosition() {
  const activeTab = document.querySelector('.tabs .tab.active');
  if (!activeTab || !tabsContainer) return;
  
  let tabIndex = 0;
  tabs.forEach((tab, index) => {
    if (tab.classList.contains('active')) {
      tabIndex = index;
    }
  });
  
  const padding = 4;
  const gap = 4;
  const tabWidth = activeTab.offsetWidth;
  
  let posLeft = padding + (tabIndex * (tabWidth + gap));
  
  tabsContainer.style.setProperty('--slider-left', posLeft + 'px');
  tabsContainer.style.setProperty('--slider-width', tabWidth + 'px');
}

tabs.forEach(tab => {
  tab.addEventListener('click', (e) => {
    e.preventDefault();
    const tabName = tab.getAttribute('data-tab');
    
    if (tabName === currentActiveTab) {
      return;
    }
    
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    
    updateSliderPosition();
    
    document.querySelectorAll('.tab-content').forEach(content => {
      content.classList.remove('active');
    });
    document.getElementById(tabName).classList.add('active');
    
    currentActiveTab = tabName;
  });
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  updateSliderPosition();
  
  window.addEventListener('resize', updateSliderPosition);
});

// Heart button functionality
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

document.addEventListener('DOMContentLoaded', () => {
  setupHeartButtons();
  hideLoader();
});

setupHeartButtons();

// Hide loader after page loads
function hideLoader() {
  const loader = document.getElementById('page-loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 500);
  }
}

// Bottom navigation functionality
document.querySelectorAll('.bottom-nav .nav-item').forEach(item => {
  item.addEventListener('click', () => {
    const navName = item.getAttribute('data-nav');
    
    if (navName === 'home') {
      window.location.href = '/';
    }
    
    document.querySelectorAll('.bottom-nav .nav-item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
  });
});

console.log('Video Lectures page loaded');
