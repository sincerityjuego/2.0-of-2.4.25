// ===================================
// GEOVISION - Main JavaScript
// ===================================

// Global state
let currentLocation = 'Camarines Norte';
let is3DMode = true;
let hazardsEnabled = true;
let chatHistory = [];

// ===================================
// Initialization
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🌍 GeoVision Platform Initialized');
    console.log('📍 Location:', currentLocation);
    console.log('🤖 AI Vision: Ready');
    
    // Show loading overlay
    showLoading();
    
    // Simulate data loading
    setTimeout(() => {
        hideLoading();
        
        // Show alert after 3 seconds
        setTimeout(() => {
            showAlert();
        }, 3000);
    }, 1500);
    
    // Initialize event listeners
    initializeEventListeners();
});

// ===================================
// Event Listeners
// ===================================

function initializeEventListeners() {
    // Search input
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', handleSearch);
        searchInput.addEventListener('input', handleSearchInput);
    }
    
    // Chat input
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    // Hazard toggle
    const hazardToggle = document.getElementById('hazardToggle');
    if (hazardToggle) {
        hazardToggle.addEventListener('change', function() {
            hazardsEnabled = this.checked;
            updateHazardDisplay();
        });
    }
}

// ===================================
// Search Functionality
// ===================================

function handleSearch(e) {
    if (e.key === 'Enter') {
        const query = e.target.value.trim();
        if (query) {
            performSearch(query);
        }
    }
}

function handleSearchInput(e) {
    const query = e.target.value.toLowerCase();
    
    // Simple autocomplete suggestions (can be expanded)
    if (query.length > 2) {
        // In a real app, this would show dropdown suggestions
        console.log('Searching for:', query);
    }
}

function performSearch(query) {
    console.log('🔍 Searching for:', query);
    showLoading();
    
    setTimeout(() => {
        hideLoading();
        
        // Update location based on search
        currentLocation = query;
        updateLocationPanel(query);
        
        // Show success message
        showNotification(`Location found: ${query}`, 'success');
    }, 1000);
}

// ===================================
// Map Controls
// ===================================

function toggle3D() {
    is3DMode = !is3DMode;
    const mapView = document.getElementById('mapView');
    const buildings = document.getElementById('buildings3D');
    
    if (is3DMode) {
        mapView.style.background = 'linear-gradient(180deg, #87ceeb 0%, #98d8c8 100%)';
        if (buildings) buildings.style.display = 'flex';
        showNotification('3D View Enabled', 'info');
    } else {
        mapView.style.background = '#e5e7eb';
        if (buildings) buildings.style.display = 'none';
        showNotification('2D View Enabled', 'info');
    }
}

function toggleHazards() {
    const checkbox = document.getElementById('hazardToggle');
    if (checkbox) {
        checkbox.checked = !checkbox.checked;
        hazardsEnabled = checkbox.checked;
        updateHazardDisplay();
    }
}

function updateHazardDisplay() {
    const markers = document.querySelectorAll('.hazard-marker');
    markers.forEach(marker => {
        marker.style.display = hazardsEnabled ? 'flex' : 'none';
    });
    
    const status = hazardsEnabled ? 'enabled' : 'disabled';
    showNotification(`Hazard overlays ${status}`, 'info');
}

function zoomIn() {
    console.log('🔍 Zooming in...');
    showNotification('Zoom In', 'info');
    // In a real app, this would zoom the map
}

function zoomOut() {
    console.log('🔍 Zooming out...');
    showNotification('Zoom Out', 'info');
    // In a real app, this would zoom the map
}

function centerMap() {
    console.log('🎯 Centering map...');
    showNotification('Map Centered', 'info');
    // In a re
