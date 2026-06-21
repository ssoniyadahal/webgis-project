// ============================================================
// DESTINATIONS DATA — images map to /static/images/ folder
// ============================================================
const destinationsData = [
    {
        name: "Phewa Lake",
        cat: "lake",
        lat: 28.2096,
        lng: 83.9556,
        province: "Gandaki",
        desc: "A serene freshwater lake in Pokhara, famous for its reflection of Machhapuchhre (Fishtail Mountain). Boating and lakeside walks are popular activities.",
        image: "/static/images/phewa_lake.jpg",
        booking_text: "Hotels near Phewa Lake, Pokhara:",
        hotels: [
            { name: "Book on Booking.com – Pokhara Lakeside", url: "https://www.booking.com/searchresults.html?ss=Phewa+Lake+Pokhara" },
            { name: "Book on Agoda – Pokhara", url: "https://www.agoda.com/city/pokhara-np.html" },
            { name: "Book on Airbnb – Pokhara", url: "https://www.airbnb.com/s/Pokhara--Nepal/homes" },
            { name: "Book on Hotels.com – Pokhara", url: "https://www.hotels.com/search.do?q-destination=Pokhara+Nepal" }
        ]
    },
    {
        name: "Rara Lake",
        cat: "lake",
        lat: 29.5264,
        lng: 82.0855,
        province: "Karnali",
        desc: "Nepal's largest lake, nestled in Rara National Park at 2,990m altitude. Crystal-clear waters surrounded by pine and juniper forests.",
        image: "/static/images/rara_lake.jpeg",
        booking_text: "Accommodation near Rara Lake:",
        hotels: [
            { name: "Book on Booking.com – Mugu District", url: "https://www.booking.com/searchresults.html?ss=Rara+Lake+Nepal" },
            { name: "Book on Agoda – Karnali Region", url: "https://www.agoda.com/city/jumla-np.html" },
            { name: "Book on Airbnb – Mugu", url: "https://www.airbnb.com/s/Mugu--Nepal/homes" },
            { name: "Book on TripAdvisor – Rara Lake", url: "https://www.tripadvisor.com/Hotels-g293889-Nepal-Hotels.html" }
        ]
    },
    {
        name: "Phoksundo Lake",
        cat: "lake",
        lat: 29.1333,
        lng: 82.9667,
        province: "Karnali",
        desc: "A stunning turquoise lake in Shey Phoksundo National Park, Dolpo. One of the deepest lakes in Nepal with dramatic cliffs.",
        image: "/static/images/phoksundo_lake.jpeg",
        booking_text: "Stay near Phoksundo Lake:",
        hotels: [
            { name: "Book on Booking.com – Dolpo", url: "https://www.booking.com/searchresults.html?ss=Phoksundo+Lake+Nepal" },
            { name: "Book on Agoda – Dolpa", url: "https://www.agoda.com/city/dolpa-np.html" },
            { name: "Book on Airbnb – Dolpo Region", url: "https://www.airbnb.com/s/Dolpa--Nepal/homes" },
            { name: "Book on TripAdvisor – Shey Phoksundo", url: "https://www.tripadvisor.com/Attraction_Review-g293889-d1493491-Reviews-Shey_Phoksundo_National_Park-Nepal.html" }
        ]
    },
    {
        name: "Kathmandu Durbar Square",
        cat: "heritage",
        lat: 27.7045,
        lng: 85.3067,
        province: "Bagmati",
        desc: "A UNESCO World Heritage Site at the heart of Kathmandu, featuring ancient palaces, temples, and courtyards of the former Newar kingdoms.",
        image: "/static/images/kathmandu_durbar_square.jpeg",
        booking_text: "Hotels near Kathmandu Durbar Square:",
        hotels: [
            { name: "Book on Booking.com – Thamel", url: "https://www.booking.com/searchresults.html?ss=Thamel+Kathmandu" },
            { name: "Book on Agoda – Kathmandu", url: "https://www.agoda.com/city/kathmandu-np.html" },
            { name: "Book on Airbnb – Kathmandu", url: "https://www.airbnb.com/s/Kathmandu--Nepal/homes" },
            { name: "Book on Hotels.com – Kathmandu", url: "https://www.hotels.com/search.do?q-destination=Kathmandu+Nepal" }
        ]
    },
    {
        name: "Bhaktapur Durbar Square",
        cat: "heritage",
        lat: 27.6722,
        lng: 85.4278,
        province: "Bagmati",
        desc: "A remarkably preserved medieval city with spectacular art and architecture. Famous for its 55-Window Palace and Nyatapola Temple.",
        image: "/static/images/bhaktapur_durbar_square.jpeg",
        booking_text: "Hotels near Bhaktapur:",
        hotels: [
            { name: "Book on Booking.com – Bhaktapur", url: "https://www.booking.com/searchresults.html?ss=Bhaktapur+Nepal" },
            { name: "Book on Agoda – Bhaktapur", url: "https://www.agoda.com/city/bhaktapur-np.html" },
            { name: "Book on Airbnb – Bhaktapur", url: "https://www.airbnb.com/s/Bhaktapur--Nepal/homes" },
            { name: "Book on Hotels.com – Bhaktapur", url: "https://www.hotels.com/search.do?q-destination=Bhaktapur+Nepal" }
        ]
    },
    {
        name: "Lumbini",
        cat: "heritage",
        lat: 27.4833,
        lng: 83.2761,
        province: "Lumbini",
        desc: "The birthplace of Lord Buddha and a UNESCO World Heritage Site. A sacred pilgrimage destination with monasteries, the Maya Devi Temple, and the sacred garden.",
        image: "/static/images/lumbini.jpg",
        booking_text: "Hotels near Lumbini:",
        hotels: [
            { name: "Book on Booking.com – Lumbini", url: "https://www.booking.com/searchresults.html?ss=Lumbini+Nepal" },
            { name: "Book on Agoda – Lumbini", url: "https://www.agoda.com/city/lumbini-np.html" },
            { name: "Book on Airbnb – Lumbini", url: "https://www.airbnb.com/s/Lumbini--Nepal/homes" },
            { name: "Book on Hotels.com – Lumbini", url: "https://www.hotels.com/search.do?q-destination=Lumbini+Nepal" }
        ]
    },
    {
        name: "Pashupatinath Temple",
        cat: "temple",
        lat: 27.7105,
        lng: 85.3487,
        province: "Bagmati",
        desc: "One of the most sacred Hindu temples in the world, dedicated to Lord Shiva. Located on the banks of the Bagmati River, it is a UNESCO World Heritage Site.",
        image: "/static/images/pashupatinath.jpeg",
        booking_text: "Hotels near Pashupatinath:",
        hotels: [
            { name: "Book on Booking.com – Kathmandu East", url: "https://www.booking.com/searchresults.html?ss=Pashupatinath+Kathmandu" },
            { name: "Book on Agoda – Kathmandu", url: "https://www.agoda.com/city/kathmandu-np.html" },
            { name: "Book on Airbnb – Kathmandu", url: "https://www.airbnb.com/s/Kathmandu--Nepal/homes" },
            { name: "Book on TripAdvisor – Kathmandu Hotels", url: "https://www.tripadvisor.com/Hotels-g293890-Kathmandu-Hotels.html" }
        ]
    },
    {
        name: "Boudhanath",
        cat: "temple",
        lat: 27.7215,
        lng: 85.3620,
        province: "Bagmati",
        desc: "One of the largest spherical stupas in Nepal and the world. A major pilgrimage site for Tibetan Buddhists with a vibrant monastery district surrounding it.",
        image: "/static/images/boudhanath.jpeg",
        booking_text: "Hotels near Boudhanath Stupa:",
        hotels: [
            { name: "Book on Booking.com – Boudha", url: "https://www.booking.com/searchresults.html?ss=Boudhanath+Kathmandu" },
            { name: "Book on Agoda – Kathmandu", url: "https://www.agoda.com/city/kathmandu-np.html" },
            { name: "Book on Airbnb – Boudha Area", url: "https://www.airbnb.com/s/Boudhanath--Nepal/homes" },
            { name: "Book on Hotels.com – Kathmandu", url: "https://www.hotels.com/search.do?q-destination=Boudhanath+Nepal" }
        ]
    },
    {
        name: "Muktinath Temple",
        cat: "temple",
        lat: 28.8167,
        lng: 83.8667,
        province: "Gandaki",
        desc: "A sacred temple at 3,710m in the Mustang district, revered by both Hindus and Buddhists. Famous for its eternal flame fed by natural gas.",
        image: "/static/images/muktinath.jpeg",
        booking_text: "Stay near Muktinath:",
        hotels: [
            { name: "Book on Booking.com – Jomsom/Mustang", url: "https://www.booking.com/searchresults.html?ss=Muktinath+Nepal" },
            { name: "Book on Agoda – Mustang", url: "https://www.agoda.com/city/mustang-np.html" },
            { name: "Book on Airbnb – Jomsom", url: "https://www.airbnb.com/s/Jomsom--Nepal/homes" },
            { name: "Book on TripAdvisor – Mustang", url: "https://www.tripadvisor.com/Hotels-g293889-Nepal-Hotels.html" }
        ]
    },
    {
        name: "Everest Base Camp",
        cat: "trekking",
        lat: 28.0026,
        lng: 86.8528,
        province: "Koshi",
        desc: "The legendary trek to the foot of the world's highest mountain at 5,364m. Passes through Sherpa villages, monasteries, and breathtaking Himalayan scenery.",
        image: "/static/images/everest_base_camp.jpeg",
        booking_text: "Lodges & Hotels for EBC Trek:",
        hotels: [
            { name: "Book on Booking.com – Namche Bazaar", url: "https://www.booking.com/searchresults.html?ss=Namche+Bazaar+Nepal" },
            { name: "Book on Agoda – Lukla Area", url: "https://www.agoda.com/city/solukhumbu-np.html" },
            { name: "Book on Airbnb – Solukhumbu", url: "https://www.airbnb.com/s/Solukhumbu--Nepal/homes" },
            { name: "Book on TripAdvisor – EBC Trek Hotels", url: "https://www.tripadvisor.com/Hotels-g317154-Namche_Bazaar_Solukhumbu_District_Sagarmatha_Zone_Koshi_Province-Hotels.html" }
        ]
    },
    {
        name: "Pokhara",
        cat: "trekking",
        lat: 28.2096,
        lng: 83.9856,
        province: "Gandaki",
        desc: "The gateway to the Annapurna region, offering treks, paragliding, and stunning Himalayan views. A vibrant tourist city with lakes and a lively lakeside district.",
        image: "/static/images/pokhara.jpeg",
        booking_text: "Hotels in Pokhara:",
        hotels: [
            { name: "Book on Booking.com – Pokhara", url: "https://www.booking.com/searchresults.html?ss=Pokhara+Nepal" },
            { name: "Book on Agoda – Pokhara", url: "https://www.agoda.com/city/pokhara-np.html" },
            { name: "Book on Airbnb – Pokhara", url: "https://www.airbnb.com/s/Pokhara--Nepal/homes" },
            { name: "Book on Hotels.com – Pokhara", url: "https://www.hotels.com/search.do?q-destination=Pokhara+Nepal" }
        ]
    },
    {
        name: "Chitwan National Park",
        cat: "wildlife",
        lat: 27.5291,
        lng: 84.2972,
        province: "Bagmati",
        desc: "Nepal's first national park and a UNESCO World Heritage Site. Home to one-horned rhinos, Bengal tigers, gharial crocodiles, and over 500 bird species.",
        image: "/static/images/chitwan.jpeg",
        booking_text: "Jungle Resorts & Hotels near Chitwan:",
        hotels: [
            { name: "Book on Booking.com – Chitwan", url: "https://www.booking.com/searchresults.html?ss=Chitwan+National+Park+Nepal" },
            { name: "Book on Agoda – Sauraha", url: "https://www.agoda.com/city/sauraha-np.html" },
            { name: "Book on Airbnb – Sauraha", url: "https://www.airbnb.com/s/Sauraha--Nepal/homes" },
            { name: "Book on Hotels.com – Chitwan", url: "https://www.hotels.com/search.do?q-destination=Chitwan+Nepal" }
        ]
    },
    {
        name: "Bardia National Park",
        cat: "wildlife",
        lat: 28.3833,
        lng: 81.5000,
        province: "Lumbini",
        desc: "Nepal's largest national park in the Terai, offering raw wilderness. Famous for Bengal tigers, elephants, rhinos and the Karnali River ecosystem.",
        image: "/static/images/bardia.jpeg",
        booking_text: "Lodges near Bardia National Park:",
        hotels: [
            { name: "Book on Booking.com – Bardia", url: "https://www.booking.com/searchresults.html?ss=Bardia+National+Park+Nepal" },
            { name: "Book on Agoda – Bardiya District", url: "https://www.agoda.com/city/bardiya-np.html" },
            { name: "Book on Airbnb – Thakurdwara", url: "https://www.airbnb.com/s/Thakurdwara--Nepal/homes" },
            { name: "Book on TripAdvisor – Bardia Hotels", url: "https://www.tripadvisor.com/Hotels-g293889-Nepal-Hotels.html" }
        ]
    }
];

// ============================================================
// Initialize Map
// ============================================================
const map = L.map('map', {
    center: [28.3949, 84.1240],
    zoom: 7,
    zoomControl: false
});
L.control.zoom({ position: 'bottomright' }).addTo(map);

// 1. Base Maps
const baseMaps = {
    osm: L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }),
    satellite: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles &copy; Esri'
    }),
    topo: L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
        attribution: 'Map data: &copy; OpenStreetMap contributors, SRTM | Map style: &copy; OpenTopoMap'
    })
};

baseMaps.osm.addTo(map);

document.querySelectorAll('input[name="basemap"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
        Object.values(baseMaps).forEach(layer => map.removeLayer(layer));
        baseMaps[e.target.value].addTo(map);
    });
});

// 2. Overlays
const layers = {
    province: L.geoJSON(null, { style: { color: '#fca311', weight: 2, fillOpacity: 0.1 } }),
    district: L.geoJSON(null, { style: { color: '#66fcf1', weight: 1, fillOpacity: 0.05, dashArray: '5, 5' } }),
    local: L.geoJSON(null, { style: { color: '#ffffff', weight: 0.5, fillOpacity: 0.01 } }),
    destinations: L.layerGroup()
};

// ============================================================
// Load Data — tries backend API first, falls back to local data
// ============================================================
let allDestinations = [];
let destMarkers = [];

async function loadData() {
    try {
        const [provRes, distRes, localRes, destRes] = await Promise.all([
            fetch('/api/provinces').then(r => r.json()).catch(() => null),
            fetch('/api/districts').then(r => r.json()).catch(() => null),
            fetch('/api/municipalities').then(r => r.json()).catch(() => null),
            fetch('/api/destinations').then(r => r.json()).catch(() => null)
        ]);

        if (provRes) layers.province.addData(provRes);
        if (distRes) layers.district.addData(distRes);
        if (localRes) layers.local.addData(localRes);

        if (destRes && destRes.length > 0) {
            allDestinations = destRes;
        } else {
            allDestinations = destinationsData;
        }

        renderDestinations(allDestinations);

    } catch (e) {
        console.warn("Backend unavailable, using local destination data:", e);
        allDestinations = destinationsData;
        renderDestinations(allDestinations);
    }
}
loadData();

// Overlay Checkboxes
document.getElementById('layer-province').addEventListener('change', function () {
    this.checked ? map.addLayer(layers.province) : map.removeLayer(layers.province);
});
document.getElementById('layer-district').addEventListener('change', function () {
    this.checked ? map.addLayer(layers.district) : map.removeLayer(layers.district);
});
document.getElementById('layer-local').addEventListener('change', function () {
    this.checked ? map.addLayer(layers.local) : map.removeLayer(layers.local);
});

// ============================================================
// 3. Destinations & Markers
// ============================================================
const catConfig = {
    lake:     { color: '#38bdf8', icon: '🌊' },
    heritage: { color: '#f59e0b', icon: '🏛️' },
    temple:   { color: '#f472b6', icon: '🛕' },
    trekking: { color: '#4ade80', icon: '🥾' },
    wildlife: { color: '#fb923c', icon: '🐘' }
};

function renderDestinations(data) {
    layers.destinations.clearLayers();
    destMarkers = [];

    data.forEach(d => {
        const cfg = catConfig[d.cat] || { color: '#ffffff', icon: '📍' };

        const customIcon = L.divIcon({
            className: 'custom-div-icon',
            html: `<div style="background-color:${cfg.color}; width:28px; height:28px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:2px solid #fff; box-shadow:0 0 10px rgba(0,0,0,0.5); cursor:pointer; font-size:14px;">${cfg.icon}</div>`,
            iconSize: [28, 28],
            iconAnchor: [14, 14]
        });

        const marker = L.marker([d.lat, d.lng], { icon: customIcon, feature: d });
        marker.on('click', () => showInfoPanel(d));

        destMarkers.push(marker);
        layers.destinations.addLayer(marker);
    });

    if (!map.hasLayer(layers.destinations)) {
        map.addLayer(layers.destinations);
    }
}

// ============================================================
// Info Panel — UPDATED: now includes image with .jpg/.jpeg fallback
// ============================================================
function showInfoPanel(d) {
    const panel = document.getElementById('info-panel');
    panel.style.display = 'block';

    // Basic info
    document.getElementById('info-title').innerText = d.name;
    document.getElementById('info-cat').innerText = d.cat.charAt(0).toUpperCase() + d.cat.slice(1);
    document.getElementById('info-desc').innerText = d.desc;
    document.getElementById('info-province').innerText = `📍 ${d.province} Province`;

    // ── IMAGE ──────────────────────────────────────────────────
    // Remove old image if it exists so we always start fresh
    const oldImg = document.getElementById('info-image');
    if (oldImg) oldImg.remove();

    if (d.image) {
        const img = document.createElement('img');
        img.id = 'info-image';
        img.alt = d.name;
        img.style.cssText = 'width:100%; border-radius:10px; margin-top:10px; max-height:180px; object-fit:cover; display:none;';

        // Try .jpg first; if it fails and src ends with .jpg, retry with .jpeg, and vice versa
        img.onerror = function () {
            const src = this.src;
            if (src.endsWith('.jpg') && !this._retriedJpeg) {
                this._retriedJpeg = true;
                this.src = src.replace(/\.jpg$/, '.jpeg');
            } else if (src.endsWith('.jpeg') && !this._retriedJpg) {
                this._retriedJpg = true;
                this.src = src.replace(/\.jpeg$/, '.jpg');
            } else {
                // Both failed — hide image silently
                this.style.display = 'none';
            }
        };
        img.onload = function () {
            this.style.display = 'block';
        };
        img.src = d.image;

        // Insert image right after the province line
        const provinceEl = document.getElementById('info-province');
        provinceEl.insertAdjacentElement('afterend', img);
    }

    // ── QUICK SEARCH LINKS ─────────────────────────────────────
    let linkBox = document.getElementById('info-links');
    if (!linkBox) {
        linkBox = document.createElement('div');
        linkBox.id = 'info-links';
        linkBox.style.cssText = 'margin-top:10px; font-size:13px;';
        panel.appendChild(linkBox);
    }
    linkBox.innerHTML = `
        <a href="https://www.google.com/search?q=${encodeURIComponent(d.name + ' Nepal')}" target="_blank" 
           style="display:inline-block; margin-right:8px; color:#66fcf1;">🔎 Google</a>
        <a href="https://www.tripadvisor.com/Search?q=${encodeURIComponent(d.name + ' Nepal')}" target="_blank"
           style="display:inline-block; color:#fca311;">⭐ TripAdvisor</a>
        <a href="https://en.wikipedia.org/wiki/${encodeURIComponent(d.name)}" target="_blank"
           style="display:inline-block; margin-left:8px; color:#a5b4fc;">📖 Wikipedia</a>
    `;

    // ── HOTEL BOOKING LINKS ────────────────────────────────────
    let hotelBox = document.getElementById('info-hotels');
    if (!hotelBox) {
        hotelBox = document.createElement('div');
        hotelBox.id = 'info-hotels';
        hotelBox.style.cssText = 'margin-top:12px; font-size:13px;';
        panel.appendChild(hotelBox);
    }

    if (d.hotels && d.hotels.length > 0) {
        const hotelLinks = d.hotels.map(h => `
            <a href="${h.url}" target="_blank" style="
                display:block;
                padding:6px 10px;
                margin:4px 0;
                background:rgba(255,255,255,0.07);
                border-radius:6px;
                color:#e2e8f0;
                text-decoration:none;
                transition:background 0.2s;
                border-left:3px solid #fca311;
            " onmouseover="this.style.background='rgba(252,163,17,0.15)'"
               onmouseout="this.style.background='rgba(255,255,255,0.07)'">
                🏨 ${h.name}
            </a>
        `).join('');

        hotelBox.innerHTML = `
            <div style="font-weight:600; color:#fca311; margin-bottom:6px;">
                🏨 ${d.booking_text || 'Book Hotels Nearby:'}
            </div>
            ${hotelLinks}
        `;
    } else {
        hotelBox.innerHTML = `
            <a href="https://www.booking.com/searchresults.html?ss=${encodeURIComponent(d.name + ' Nepal')}" 
               target="_blank" style="display:block; padding:6px 10px; margin:4px 0; background:rgba(255,255,255,0.07); border-radius:6px; color:#e2e8f0; text-decoration:none; border-left:3px solid #fca311;">
                🏨 Search Hotels on Booking.com
            </a>
            <a href="https://www.agoda.com/search?q=${encodeURIComponent(d.name + ' Nepal')}" 
               target="_blank" style="display:block; padding:6px 10px; margin:4px 0; background:rgba(255,255,255,0.07); border-radius:6px; color:#e2e8f0; text-decoration:none; border-left:3px solid #fca311;">
                🏨 Search Hotels on Agoda
            </a>
        `;
    }

    // ── CLOSE BUTTON (add if missing) ──────────────────────────
    if (!document.getElementById('info-close')) {
        const closeBtn = document.createElement('button');
        closeBtn.id = 'info-close';
        closeBtn.innerText = '✕ Close';
        closeBtn.style.cssText = 'margin-top:12px; width:100%; padding:6px; background:rgba(255,255,255,0.1); color:#fff; border:none; border-radius:6px; cursor:pointer; font-size:13px;';
        closeBtn.onclick = () => { panel.style.display = 'none'; };
        panel.appendChild(closeBtn);
    }
}

// ============================================================
// Filter & Search
// ============================================================
document.getElementById('category-filter').addEventListener('change', (e) => {
    const val = e.target.value;
    const filtered = val === 'all' ? allDestinations : allDestinations.filter(d => d.cat === val);
    renderDestinations(filtered);
});

document.getElementById('search-input').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allDestinations.filter(d => d.name.toLowerCase().includes(term));
    renderDestinations(filtered);
});

// ============================================================
// 4. Spatial Functions (Turf.js)
// ============================================================
let currentTool = null;
let analysisLayer = L.layerGroup().addTo(map);
let clicks = [];

const outPanel = document.getElementById('tool-output');

function setOutput(msg) {
    outPanel.style.display = 'block';
    outPanel.innerHTML = msg;
}

function clearAnalysis() {
    analysisLayer.clearLayers();
    clicks = [];
    currentTool = null;
    outPanel.style.display = 'none';
    document.querySelectorAll('.btn').forEach(b => b.classList.remove('active'));
    map.off('click', handleMapClick);
    map.getContainer().style.cursor = '';
}

document.getElementById('tool-clear').addEventListener('click', clearAnalysis);

function activateTool(toolId, btn) {
    clearAnalysis();
    currentTool = toolId;
    btn.classList.add('active');
    map.on('click', handleMapClick);
    map.getContainer().style.cursor = 'crosshair';
    if (toolId === 'buffer')   setOutput('Click anywhere on the map to create a 50km buffer.');
    if (toolId === 'distance') setOutput('Click your first point...');
    if (toolId === 'nearest')  setOutput('Click anywhere to find the nearest tourist destination.');
}

document.getElementById('tool-buffer').addEventListener('click',   function () { activateTool('buffer', this); });
document.getElementById('tool-distance').addEventListener('click', function () { activateTool('distance', this); });
document.getElementById('tool-nearest').addEventListener('click',  function () { activateTool('nearest', this); });

function handleMapClick(e) {
    const pt = turf.point([e.latlng.lng, e.latlng.lat]);

    if (currentTool === 'buffer') {
        analysisLayer.clearLayers();
        const buffered = turf.buffer(pt, 50, { units: 'kilometers' });
        L.geoJSON(buffered, { style: { color: '#fca311', fillOpacity: 0.2 } }).addTo(analysisLayer);
        L.marker(e.latlng).addTo(analysisLayer);
        setOutput('50km buffer created.');
    }
    else if (currentTool === 'distance') {
        clicks.push(e.latlng);
        L.circleMarker(e.latlng, { radius: 5, color: '#66fcf1' }).addTo(analysisLayer);

        if (clicks.length === 1) {
            setOutput('Point 1 selected. Click the second point.');
        } else if (clicks.length === 2) {
            const pt1 = turf.point([clicks[0].lng, clicks[0].lat]);
            const pt2 = turf.point([clicks[1].lng, clicks[1].lat]);
            const distance = turf.distance(pt1, pt2, { units: 'kilometers' });
            L.polyline([clicks[0], clicks[1]], { color: '#66fcf1', dashArray: '5,5' }).addTo(analysisLayer);
            setOutput(`Distance: <strong>${distance.toFixed(2)} km</strong>`);
            clicks = [];
        }
    }
    else if (currentTool === 'nearest') {
        analysisLayer.clearLayers();
        const features = allDestinations.map(d => turf.point([d.lng, d.lat], d));
        const collection = turf.featureCollection(features);
        const nearest = turf.nearestPoint(pt, collection);
        const nd = nearest.properties;

        L.polyline([e.latlng, [nd.lat, nd.lng]], { color: '#fca311', weight: 2 }).addTo(analysisLayer);
        L.circleMarker(e.latlng, { radius: 5, color: '#fff' }).addTo(analysisLayer);

        setOutput(`Nearest Destination: <strong>${nd.name}</strong><br>Category: ${nd.cat}`);
        showInfoPanel(nd);
    }
}