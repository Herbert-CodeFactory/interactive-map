# 🗺️ Interactive OpenStreetMap

A fully functional interactive map application built with [OpenStreetMap](https://www.openstreetmap.org) and [Leaflet.js](https://leafletjs.com).

## Features

- **Interactive Map** — Pan, zoom, and explore the world
- **Location Search** — Find any place using the Nominatim geocoding API
- **Click-to-Add Markers** — Pin markers anywhere on the map
- **Draggable Markers** — Move markers by dragging them
- **Marker Management** — View, click to fly-to, and delete markers from the sidebar
- **Satellite View** — Toggle between street map and satellite imagery
- **Map Labels** — Toggle city/country labels on satellite view
- **Live Coordinates** — Real-time mouse position and map center tracking
- **Responsive Design** — Works on desktop and mobile devices
- **Dark Theme** — Modern dark UI with accent colors

## Tech Stack

- **Frontend:** Vanilla HTML, CSS, JavaScript
- **Map Library:** [Leaflet.js](https://leafletjs.com) v1.9.4
- **Map Data:** [OpenStreetMap](https://www.openstreetmap.org) tiles
- **Satellite Tiles:** [Esri World Imagery](https://www.esri.com)
- **Label Tiles:** [CartoDB Voyager Labels](https://carto.com)
- **Geocoding:** [Nominatim API](https://nominatim.openstreetmap.org)
- **CI/CD:** GitHub Actions → GitHub Pages

## Project Structure

```
interactive-map/
├── index.html              # Main application entry point
├── css/
│   └── style.css           # All styles (BEM methodology)
├── js/
│   ├── app.js              # Main application logic
│   ├── map.js              # Map initialization & controls
│   ├── markers.js          # Marker management
│   ├── search.js           # Location search (Nominatim)
│   └── ui.js               # UI panel & overlay management
├── .github/
│   └── workflows/
│       └── deploy.yml      # GitHub Actions CI/CD
├── README.md
└── .gitignore
```

## Getting Started

### Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/Herbert-CodeFactory/interactive-map.git
   cd interactive-map
   ```

2. Open `index.html` in a browser, or serve locally:
   ```bash
   # Python 3
   python3 -m http.server 8080
   
   # Node.js
   npx serve .
   ```

3. Navigate to `http://localhost:8080`

### Deployment

This project auto-deploys to GitHub Pages on every push to `main`.

View the live demo: [GitHub Pages](https://herbert-codefactory.github.io/interactive-map/)

## Usage

1. **Search** — Type a location in the search bar and press Enter
2. **Add Marker** — Click anywhere on the map
3. **Move Marker** — Drag a marker to a new position
4. **Toggle Layers** — Use the checkboxes in the right panel
5. **Manage Markers** — Click markers in the list to fly to them, or × to delete

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

## License

MIT License — feel free to use, modify, and distribute.

## Credits

- [OpenStreetMap](https://www.openstreetmap.org/copyright) — Map data (ODbL)
- [Leaflet.js](https://leafletjs.com) — Map library (BSD-2)
- [Esri](https://www.esri.com) — Satellite imagery
- [CartoDB](https://carto.com) — Map labels
