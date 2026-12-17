/**
 * Marker Manager - Handles adding, removing, and managing map markers
 */

const MarkerManager = (() => {
    let markers = [];
    let nextId = 0;
    let onMarkerChange = null;

    const COLORS = [
        '#e94560', '#0f3460', '#533483', '#f5a623',
        '#50e3c2', '#b8e986', '#ff6b9d', '#c084fc'
    ];

    function createIcon(color = '#e94560') {
        return L.divIcon({
            className: 'custom-marker',
            html: `<div style="
                background: ${color};
                width: 24px;
                height: 24px;
                border-radius: 50% 50% 50% 0;
                transform: rotate(-45deg);
                border: 2px solid white;
                box-shadow: 0 2px 8px rgba(0,0,0,0.4);
            "></div>`,
            iconSize: [24, 24],
            iconAnchor: [12, 24],
            popupAnchor: [0, -24]
        });
    }

    function getColor() {
        return COLORS[nextId % COLORS.length];
    }

    function addMarker(lat, lng, name = null) {
        nextId++;
        const color = getColor();
        
        const marker = L.marker([lat, lng], {
            icon: createIcon(color),
            draggable: true
        });

        const displayName = name || `Marker #${nextId}`;
        const popupContent = `
            <div style="min-width: 150px;">
                <strong>${displayName}</strong><br/>
                <span style="color: #666; font-size: 0.85em;">
                    ${lat.toFixed(6)}, ${lng.toFixed(6)}
                </span>
            </div>
        `;

        marker.bindPopup(popupContent);

        marker.on('dragend', function(e) {
            const pos = e.target.getLatLng();
            const m = markers.find(m => m.marker === marker);
            if (m) {
                m.lat = pos.lat;
                m.lng = pos.lng;
                marker.setPopupContent(`
                    <div style="min-width: 150px;">
                        <strong>${displayName}</strong><br/>
                        <span style="color: #666; font-size: 0.85em;">
                            ${pos.lat.toFixed(6)}, ${pos.lng.toFixed(6)}
                        </span>
                    </div>
                `);
                if (onMarkerChange) onMarkerChange();
            }
        });

        const markerData = {
            id: nextId,
            lat: lat,
            lng: lng,
            marker: marker,
            color: color,
            name: displayName
        };

        markers.push(markerData);
        
        if (onMarkerChange) onMarkerChange();
        
        return markerData;
    }

    function removeMarker(id) {
        const idx = markers.findIndex(m => m.id === id);
        if (idx !== -1) {
            markers[idx].marker.remove();
            markers.splice(idx, 1);
            if (onMarkerChange) onMarkerChange();
        }
    }

    function clearMarkers() {
        markers.forEach(m => m.marker.remove());
        markers = [];
        if (onMarkerChange) onMarkerChange();
    }

    function getMarkers() {
        return [...markers];
    }

    function getMarkerById(id) {
        return markers.find(m => m.id === id);
    }

    function flyToMarker(id) {
        const m = getMarkerById(id);
        if (m) {
            return { lat: m.lat, lng: m.lng };
        }
        return null;
    }

    function setChangeCallback(callback) {
        onMarkerChange = callback;
    }

    return {
        addMarker,
        removeMarker,
        clearMarkers,
        getMarkers,
        getMarkerById,
        flyToMarker,
        setChangeCallback,
        createIcon
    };
})();
