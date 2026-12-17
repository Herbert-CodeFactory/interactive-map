/**
 * Map Module - Initializes and configures the Leaflet map
 */

const MapManager = (() => {
    let map = null;
    let streetLayer = null;
    let satelliteLayer = null;
    let labelLayer = null;
    let currentBaseLayer = null;
    let onMapMove = null;

    function init(centerLat = 20, centerLng = 0, zoom = 3) {
        // Create tile layers
        streetLayer = L.tileLayer(
            'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
            {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
                maxZoom: 19
            }
        );

        satelliteLayer = L.tileLayer(
            'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
            {
                attribution: '&copy; Esri, Maxar, Earthstar Geographics',
                maxZoom: 19
            }
        );

        labelLayer = L.tileLayer(
            'https://{s}.basemaps.cartocdn.com/rastertiles/voyager_labels_only/{z}/{x}/{y}{r}.png',
            {
                subdomains: 'abcd',
                maxZoom: 19
            }
        );

        // Initialize map with street view
        map = L.map('map', {
            center: [centerLat, centerLng],
            zoom: zoom,
            layers: [streetLayer],
            zoomControl: true,
            attributionControl: true
        });

        // Track map movements
        map.on('moveend', updateMapInfo);
        map.on('zoomend', updateMapInfo);

        return map;
    }

    function updateMapInfo() {
        if (!map) return;

        const center = map.getCenter();
        const zoom = map.getZoom();

        if (onMapMove) {
            onMapMove({
                lat: center.lat,
                lng: center.lng,
                zoom: zoom
            });
        }
    }

    function setMoveCallback(callback) {
        onMapMove = callback;
    }

    function getMap() {
        return map;
    }

    function getCenter() {
        return map ? map.getCenter() : null;
    }

    function getZoom() {
        return map ? map.getZoom() : 0;
    }

    function setView(lat, lng, zoom = 13) {
        if (map) {
            map.flyTo([lat, lng], zoom, { duration: 1.5 });
        }
    }

    function toggleSatellite(enabled) {
        if (!map) return;

        if (enabled) {
            map.removeLayer(streetLayer);
            map.addLayer(satelliteLayer);
            currentBaseLayer = 'satellite';
        } else {
            map.removeLayer(satelliteLayer);
            map.addLayer(streetLayer);
            currentBaseLayer = 'street';
        }
    }

    function toggleLabels(enabled) {
        if (!map) return;

        if (enabled) {
            if (currentBaseLayer === 'satellite') {
                map.addLayer(labelLayer);
            }
        } else {
            map.removeLayer(labelLayer);
        }
    }

    function getCurrentBaseLayer() {
        return currentBaseLayer;
    }

    function zoomIn() {
        if (map) map.zoomIn();
    }

    function zoomOut() {
        if (map) map.zoomOut();
    }

    function locate() {
        if (!map) return;

        map.locate({ setView: true, maxZoom: 16 });
    }

    return {
        init,
        setMoveCallback,
        getMap,
        getCenter,
        getZoom,
        setView,
        toggleSatellite,
        toggleLabels,
        getCurrentBaseLayer,
        zoomIn,
        zoomOut,
        locate
    };
})();
