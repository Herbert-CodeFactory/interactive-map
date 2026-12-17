/**
 * UI Module - Handles the overlay panel, marker list, and UI updates
 */

const UI = (() => {
    const overlay = document.getElementById('mapOverlay');
    const toggleBtn = document.getElementById('overlayToggle');
    const centerDisplay = document.getElementById('centerCoords');
    const zoomDisplay = document.getElementById('zoomLevel');
    const markerCountDisplay = document.getElementById('markerCount');
    const markerList = document.getElementById('markerList');
    const satelliteToggle = document.getElementById('toggleSatellite');
    const labelsToggle = document.getElementById('toggleLabels');

    let onSatelliteChange = null;
    let onLabelsChange = null;
    let onMarkerListUpdate = null;

    // Cookie helpers
    const Cookie = {
        set(key, value, days = 365) {
            const d = new Date();
            d.setTime(d.getTime() + days * 86400000);
            document.cookie = `${key}=${encodeURIComponent(value)};expires=${d.toUTCString()};path=/;SameSite=Lax`;
        },
        get(key) {
            const name = `${key}=`;
            const decoded = document.cookie.split(';').map(c => c.trim());
            for (const c of decoded) {
                if (c.indexOf(name) === 0) {
                    return decodeURIComponent(c.substring(name.length));
                }
            }
            return null;
        }
    };

    function init() {
        // Load saved settings
        loadSettings();

        // Overlay toggle
        if (toggleBtn) {
            toggleBtn.addEventListener('click', toggleOverlay);
        }

        // Satellite toggle
        if (satelliteToggle) {
            satelliteToggle.addEventListener('change', (e) => {
                if (onSatelliteChange) onSatelliteChange(e.target.checked);
                Cookie.set('map_satellite', e.target.checked ? '1' : '0');
            });
        }

        // Labels toggle
        if (labelsToggle) {
            labelsToggle.addEventListener('change', (e) => {
                if (onLabelsChange) onLabelsChange(e.target.checked);
                Cookie.set('map_labels', e.target.checked ? '1' : '0');
            });
        }

        // Overlay visibility toggle
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => {
                Cookie.set('map_overlay_visible', overlay.classList.contains('map-overlay--hidden') ? '0' : '1');
            });
        }
    }

    function loadSettings() {
        // Load satellite setting
        const satellite = Cookie.get('map_satellite');
        if (satelliteToggle && satellite === '1') {
            satelliteToggle.checked = true;
        }

        // Load labels setting
        const labels = Cookie.get('map_labels');
        if (labelsToggle && labels === '0') {
            labelsToggle.checked = false;
        }

        // Load overlay visibility
        const overlayVisible = Cookie.get('map_overlay_visible');
        if (overlay && overlayVisible === '0') {
            overlay.classList.add('map-overlay--hidden');
        }
    }

    function toggleOverlay() {
        if (!overlay) return;
        overlay.classList.toggle('map-overlay--hidden');
    }

    function showOverlay() {
        if (overlay) {
            overlay.classList.remove('map-overlay--hidden');
        }
    }

    function hideOverlay() {
        if (overlay) {
            overlay.classList.add('map-overlay--hidden');
        }
    }

    function isOverlayVisible() {
        return overlay && !overlay.classList.contains('map-overlay--hidden');
    }

    function updateMapInfo(center, zoom) {
        if (centerDisplay) {
            centerDisplay.textContent = `${center.lat.toFixed(4)}°, ${center.lng.toFixed(4)}°`;
        }
        if (zoomDisplay) {
            zoomDisplay.textContent = zoom;
        }
    }

    function updateMarkerCount(count) {
        if (markerCountDisplay) {
            markerCountDisplay.textContent = count;
        }
    }

    function updateMarkerList(markers) {
        if (!markerList) return;

        if (markers.length === 0) {
            markerList.innerHTML = '<div class="empty-state">Click anywhere on the map to add a marker</div>';
            return;
        }

        markerList.innerHTML = markers.map(m => `
            <div class="marker-item" data-marker-id="${m.id}">
                <span class="marker-item__name">
                    <span class="marker-item__color" style="background: ${m.color};"></span>
                    ${m.name || 'Marker #' + m.id}
                </span>
                <span class="marker-item__coords">${m.lat.toFixed(2)}, ${m.lng.toFixed(2)}</span>
                <button class="marker-item__delete" data-id="${m.id}" title="Remove marker">×</button>
            </div>
        `).join('');

        // Add click handlers
        markerList.querySelectorAll('.marker-item__delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = parseInt(btn.dataset.id);
                if (onMarkerListUpdate) onMarkerListUpdate('delete', id);
            });
        });

        // Add click-to-fly handler
        markerList.querySelectorAll('.marker-item').forEach(item => {
            item.style.cursor = 'pointer';
            item.addEventListener('click', () => {
                const id = parseInt(item.dataset.markerId);
                if (onMarkerListUpdate) onMarkerListUpdate('flyto', id);
            });
        });
    }

    function setSatelliteCallback(callback) {
        onSatelliteChange = callback;
    }

    function setLabelsCallback(callback) {
        onLabelsChange = callback;
    }

    function setMarkerListCallback(callback) {
        onMarkerListUpdate = callback;
    }

    function setLoading(loading) {
        const searchBtn = document.getElementById('searchBtn');
        const searchInput = document.getElementById('searchInput');
        
        if (searchBtn) {
            if (loading) {
                searchBtn.disabled = true;
                searchBtn.innerHTML = '<span class="loading-spinner"></span>';
            } else {
                searchBtn.disabled = false;
                searchBtn.textContent = 'Search';
            }
        }
        
        if (searchInput) {
            searchInput.disabled = loading;
        }
    }

    function showNotification(message, type = 'info') {
        // Simple alert for now - could be enhanced with a toast
        console.log(`[${type}] ${message}`);
    }

    return {
        init,
        toggleOverlay,
        showOverlay,
        hideOverlay,
        isOverlayVisible,
        updateMapInfo,
        updateMarkerCount,
        updateMarkerList,
        setSatelliteCallback,
        setLabelsCallback,
        setMarkerListCallback,
        setLoading,
        showNotification
    };
})();
