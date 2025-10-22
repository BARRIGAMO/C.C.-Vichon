// ===========================
// ARCHIVO: js/main.js
// ===========================

let map;

document.addEventListener('DOMContentLoaded', function() {

    // Crear el mapa base
    map = L.map('map').setView([-9.19, -75.015], 7);

    // Capas base
    const osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap' }).addTo(map);
    const esri = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { attribution: '© Esri' });

    // Selector de mapa base
    document.getElementById('base-map-selector').addEventListener('change', e => {
        map.eachLayer(l => map.removeLayer(l));
        (e.target.value === 'esri' ? esri : osm).addTo(map);
    });

    // Cargar paneles
    loadLayerGroups();
    loadNacionalLayers();
    loadComunidadesLayers();
    loadChart();
});

// ===========================
// FUNCIÓN PARA OBTENER COLOR DESDE CSS
// ===========================
function getLayerStyle(layerId) {
    // Obtener el color de las variables CSS
    const root = document.documentElement;
    const color = getComputedStyle(root).getPropertyValue(`--color-${layerId}`).trim() || '#0078D7';
    
    return {
        color: color,
        weight: 2,
        opacity: 0.8,
        fillColor: color,
        fillOpacity: 0.3,
        fill: true
    };
}

// ===========================
// 🔹 NUEVO SISTEMA AGRUPADO
// ===========================
function loadLayerGroups() {
    const container = document.getElementById('shapefile-list-container');
    container.innerHTML = "";

    if (!layerGroups || layerGroups.length === 0) {
        container.innerHTML = "<p>No hay grupos definidos.</p>";
        return;
    }

    layerGroups.forEach(group => {
        const groupDiv = document.createElement('div');
        groupDiv.className = 'layer-group';

        const title = document.createElement('div');
        title.className = 'layer-group-title';
        title.textContent = group.title;
        title.style.cursor = 'pointer';
        title.style.background = '#0078D7';
        title.style.color = 'white';
        title.style.padding = '6px 10px';
        title.style.borderRadius = '4px';
        title.style.marginTop = '8px';

        const content = document.createElement('div');
        content.className = 'layer-group-content';
        content.style.display = 'none';
        content.style.padding = '5px 10px';
        content.style.background = '#f4f8fc';
        content.style.border = '1px solid #cde';
        content.style.borderRadius = '4px';

        // Añadir las capas dentro del grupo
        group.layers.forEach(layer => {
            const div = document.createElement('div');
            div.className = 'layer-item';
            div.innerHTML = `
                <input type="checkbox" id="${layer.id}" />
                <label for="${layer.id}">${layer.name}</label>
            `;
            content.appendChild(div);

            // Evento: cargar shapefile al activar checkbox
            div.querySelector('input').addEventListener('change', function () {
                const shpPath = `data/${layer.id}.zip`;
                if (this.checked) {
                shp(shpPath).then(geojson => {
                const lyr = L.geoJSON(geojson, { 
                style: getLayerStyle(layer.id)  // ← ¡Aquí se aplican los colores!
                }).addTo(map);
                layer._layer = lyr;
                    }).catch(err => {
                        console.error("Error cargando:", shpPath, err);
                        alert(`No se pudo cargar: ${layer.name}`);
                    });
                } else if (layer._layer) {
                    map.removeLayer(layer._layer);
                }
            });
        });

        // Al hacer clic en el título se despliega el contenido
        title.addEventListener('click', () => {
            content.style.display = content.style.display === 'none' ? 'block' : 'none';
        });

        groupDiv.appendChild(title);
        groupDiv.appendChild(content);
        container.appendChild(groupDiv);
    });
}


// ===========================
// CAPAS NACIONALES
// ===========================
function loadNacionalLayers() {
    const container = document.getElementById('nacional-layers-container');
    container.innerHTML = "";
    nacionalLayersConfig.forEach(layer => {
        const div = document.createElement('div');
        div.className = 'layer-item';
        div.innerHTML = `<input type="checkbox" id="${layer.id}" checked><label for="${layer.id}">${layer.name}</label>`;
        div.querySelector('input').addEventListener('change', function() {
            const shpPath = `data/${layer.id}.zip`;
            if (this.checked) {
                shp(shpPath).then(geojson => {
                    const lyr = L.geoJSON(geojson, { 
                        style: getLayerStyle(layer.id)
                    }).addTo(map);
                    layer._layer = lyr;
                }).catch(err => {
                    console.error("Error cargando:", shpPath, err);
                    alert(`No se pudo cargar: ${layer.name}`);
                });
            } else if (layer._layer) {
                map.removeLayer(layer._layer);
            }
        });
        container.appendChild(div);
    });
}

// ===========================
// CAPAS DE COMUNIDADES
// ===========================
function loadComunidadesLayers() {
    const container = document.getElementById('comunidades-layers-container');
    container.innerHTML = "";
    comunidadesConfig.forEach(layer => {
        const div = document.createElement('div');
        div.className = 'layer-item';
        div.innerHTML = `<input type="checkbox" id="${layer.id}" checked><label for="${layer.id}">${layer.name}</label>`;
        div.querySelector('input').addEventListener('change', function() {
            const shpPath = `data/${layer.id}.zip`;
            if (this.checked) {
                shp(shpPath).then(geojson => {
                    const lyr = L.geoJSON(geojson, { 
                        style: getLayerStyle(layer.id)
                    }).addTo(map);
                    layer._layer = lyr;
                }).catch(err => {
                    console.error("Error cargando:", shpPath, err);
                    alert(`No se pudo cargar: ${layer.name}`);
                });
            } else if (layer._layer) {
                map.removeLayer(layer._layer);
            }
        });
        container.appendChild(div);
    });
}

// ===========================
// PEQUEÑO GRÁFICO
// ===========================
function loadChart() {
    const ctx = document.getElementById('stats-chart').getContext('2d');
    ctx.fillStyle = '#3498db';
    ctx.fillRect(10, 50, 40, 100);
    ctx.fillRect(60, 30, 40, 120);
    ctx.fillRect(110, 70, 40, 80);
    ctx.fillRect(160, 40, 40, 110);
    ctx.fillRect(210, 60, 40, 90);
    ctx.fillStyle = '#2c3e50';
    ctx.font = '10px Arial';
    ctx.fillText('Estadísticas', 90, 20);
}
 // 🔹 Aquí agregas tu GeoJSON
fetch('data/parcelas_agosto.geojson')
  .then(response => response.json())
  .then(data => {
      L.geoJSON(data).addTo(map);
  });
