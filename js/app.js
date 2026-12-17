/**
 * Main Application - Initializes all modules and handles core logic
 */

(() => {
    // Demo locations to preload
    const DEMO_LOCATIONS = [
        { lat: 57.7089, lng: 11.9746, name: 'Göteborg' },
        { lat: 51.505, lng: -0.09, name: 'London' },
        { lat: 40.7128, lng: -74.006, name: 'New York' },
        { lat: 35.6762, lng: 139.6503, name: 'Tokyo' },
        { lat: -33.8688, lng: 151.2093, name: 'Sydney' }
    ];

    // DOM elements
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const coordsDisplay = document.getElementById('coordsDisplay');

    /**
     * Initialize the application
     */
    function init() {
        // Initialize map
        MapManager.init(20, 0, 3);
        const map = MapManager.getMap();

        // Setup UI
        UI.init();

        // Setup callbacks
        setupMapCallbacks(map);
        setupSearchCallbacks();
        setupUICallbacks();

        // Setup mouse tracking
        map.on('mousemove', (e) => {
            if (coordsDisplay) {
                coordsDisplay.textContent = `${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)}`;
            }
        });

        // Setup click to add marker
        map.on('click', (e) => {
            const { lat, lng } = e.latlng;
            const result = MarkerManager.addMarker(lat, lng);
            map.flyTo([lat, lng], Math.max(map.getZoom(), 10), { duration: 1 });
            result.marker.openPopup();
        });

        // Add demo markers
        addDemoMarkers(map);

        console.log('Interactive OpenStreetMap initialized');
    }

    /**
     * Setup map event callbacks
     */
    function setupMapCallbacks(map) {
        MapManager.setMoveCallback((info) => {
            UI.updateMapInfo(info, info.zoom);
            // Persist last map position
            try {
                document.cookie = `map_center=${info.lat.toFixed(4)},${info.lng.toFixed(4)};expires=${new Date(Date.now() + 365*86400000).toUTCString()};path=/;SameSite=Lax`;
                document.cookie = `map_zoom=${info.zoom};expires=${new Date(Date.now() + 365*86400000).toUTCString()};path=/;SameSite=Lax`;
            } catch (e) { /* cookie write failed, ignore */ }
        });
    }

    /**
     * Setup search callbacks
     */
    function setupSearchCallbacks() {
        Search.setResultCallback((location) => {
            if (location) {
                MapManager.setView(location.lat, location.lng, 13);
                MarkerManager.addMarker(location.lat, location.lng, location.name);
                const map = MapManager.getMap();
                if (map) {
                    map.flyTo([location.lat, location.lng], 13, { duration: 1.5 });
                }
            }
        });
    }

    /**
     * Setup UI callbacks
     */
    function setupUICallbacks() {
        // Satellite toggle
        UI.setSatelliteCallback((enabled) => {
            MapManager.toggleSatellite(enabled);
            const labelsEnabled = document.getElementById('toggleLabels')?.checked;
            if (labelsEnabled) {
                MapManager.toggleLabels(true);
            }
        });

        // Labels toggle
        UI.setLabelsCallback((enabled) => {
            MapManager.toggleLabels(enabled);
        });

        // Marker list actions
        UI.setMarkerListCallback((action, id) => {
            if (action === 'delete') {
                MarkerManager.removeMarker(id);
                updateMarkerList();
            } else if (action === 'flyto') {
                const dest = MarkerManager.flyToMarker(id);
                if (dest) {
                    const marker = MarkerManager.getMarkerById(id);
                    if (marker) {
                        MapManager.setView(dest.lat, dest.lng, 15);
                        setTimeout(() => marker.marker.openPopup(), 1600);
                    }
                }
            }
        });

        // Update marker count callback
        MarkerManager.setChangeCallback(() => {
            updateMarkerList();
        });

        // Apply saved UI settings to the map
        applySavedSettings();
    }

    /**
     * Apply saved cookie settings to the map layers
     */
    function applySavedSettings() {
        const satellite = document.getElementById('toggleSatellite');
        const labels = document.getElementById('toggleLabels');

        // Restore map position
        try {
            const centerCookie = document.cookie.split(';').map(c => c.trim()).find(c => c.indexOf('map_center=') === 0);
            const zoomCookie = document.cookie.split(';').map(c => c.trim()).find(c => c.indexOf('map_zoom=') === 0);
            if (centerCookie) {
                const parts = centerCookie.substring('map_center='.length).split(',');
                const lat = parseFloat(parts[0]);
                const lng = parseFloat(parts[1]);
                const zoom = zoomCookie ? parseInt(zoomCookie.substring('map_zoom='.length)) : null;
                if (!isNaN(lat) && !isNaN(lng)) {
                    MapManager.setView(lat, lng, zoom || 3);
                }
            }
        } catch (e) { /* ignore */ }

        // Apply satellite view
        if (satellite && satellite.checked) {
            MapManager.toggleSatellite(true);
            // Apply labels if also saved
            if (labels && labels.checked) {
                MapManager.toggleLabels(true);
            }
        }
    }

    /**
     * Update the marker list in the overlay
     */
    function updateMarkerList() {
        const markers = MarkerManager.getMarkers();
        UI.updateMarkerCount(markers.length);
        UI.updateMarkerList(markers);
    }

    /**
     * Add demo markers
     */
    function addDemoMarkers(map) {
        DEMO_LOCATIONS.forEach((loc) => {
            const marker = MarkerManager.addMarker(loc.lat, loc.lng, loc.name);
            map.addLayer(marker.marker);
        });
        updateMarkerList();
    }

    /**
     * Handle search
     */
    async function handleSearch() {
        const query = searchInput?.value.trim();
        if (!query) return;

        UI.setLoading(true);
        await Search.search(query);
        UI.setLoading(false);
    }

    /**
     * Setup search event listeners
     */
    function setupSearchListeners() {
        if (searchBtn) {
            searchBtn.addEventListener('click', handleSearch);
        }

        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    handleSearch();
                }
            });

            searchInput.addEventListener('focus', () => {
                searchInput.parentElement.classList.add('search-box--focused');
            });

            searchInput.addEventListener('blur', () => {
                searchInput.parentElement.classList.remove('search-box--focused');
            });
        }
    }

    /**
     * Initialize search listeners after DOM is ready
     */
    function initSearchListeners() {
        setTimeout(setupSearchListeners, 100);
    }

    // Start the app
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            init();
            initSearchListeners();
        });
    } else {
        init();
        initSearchListeners();
    }
})();
