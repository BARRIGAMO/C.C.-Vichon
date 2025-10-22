// =======================
// CONFIGURACIÓN DE CAPAS
// =======================

// === 1. CAPAS AGRUPADAS (visibles en el panel izquierdo)
const layerGroups = [
    {
        title: "Complementarios",
        layers: [
            { id: "area_vichon", name: "Área de la Microcuenca Vichon" },
            { id: "vias", name: "Red Vial Principal" },
            { id: "calles_vichon", name: "Calles de Vichón" },
            { id: "calles_santa_rita", name: "Calles de Santa Rita" },
            { id: "casas", name: "Viviendas" },            
            { id: "calles_tucllo", name: "Calles de Tucllo" }
        ]
    },
    {
        title: "Inventarios de Recursos Hidricos",
        layers: [
            { id: "unidad_hidrografica", name: "Unidad hidrográfica" }
        ]
    },
    
    {
        title: "Inventarios de Infraestructura Hidraulica",
        layers: [
            { id: "captacion_bocatomas", name: "Infraestructura Captación" },
            { id: "linea_riego", name: "Linea de Riego" },
            { id: "otros_infraestructura", name: "Otras obras de arte" }
        ]
    },

    {
        title: "Topografia",
        layers: [
            { id: "ortofoto", name: "Fotogrametria" },
            { id: "curvas_nivel_mayor", name: "Curvas de nivel mayor" },
            { id: "curvas_nivel_menor", name: "Curvas de nivel menor" }
        ]
    },
    {
        title: "Geologia",
        layers: [
            { id: "geologia_local", name: "Geología Local" },
            { id: "geomorfologia", name: "Geomorfología" },
            { id: "geodinamica", name: "Geodinámica externa" }
        ]
    },
    {
        title: "Ubicacion del Aforador",
        layers: [
            { id: "aforador", name: "Ubicación del aforador" }
        ]
    },
    {
        title: "Parcelas verdes - estiajes",
        layers: [
            { id: "parcelas_Vichon", name: "Parcelas Vichon" },
            { id: "parcelas_mayo", name: "Parcelas Mayo" },
            { id: "parcelas_junio", name: "Parcelas Junio" },
            { id: "parcelas_julio", name: "Parcelas Julio" },
            { id: "parcelas_agosto", name: "Parcelas Agosto" },
            { id: "parcelas_setiembre", name: "Parcelas Setiembre" },
            { id: "parcelas_octubre", name: "Parcelas Octubre" }
        ]
    },
    {
        title: "Socioeconómico",
        layers: [
             { id: "bloque_vichon", name: "Barrios de Vichon" },
            { id: "bloque_santarita", name: "Caserío Santa Rita" },
            { id: "bloque_tuclla", name: "Fundo Tuclla" },
            { id: "agua_potable_central", name: "Agua potable B. Plaza Central" },                                                
            { id: "agua_potable_cultural", name: "Agua potable B.Cultural" },
            { id: "agua_potable_habaspampa", name: "Agua potable B.Habaspampa" },
            { id: "agua_potable_huari", name: "Agua potable B.Huari" },
            { id: "agua_potable_quishuar", name: "Agua potable B.Quishuar" },
            { id: "agua_potable_santa_rita", name: "Agua potable Caserío Santa Rita" },
            { id: "agua_potable_utrilla", name: "Agua potable B.Utrilla" },
            { id: "parcelas_regantes_macchgu", name: "Riego por Captacion Macchgu" },
            { id: "parcelas_regantes_rayanragra", name: "Riego por Captacion Rayanragra" },
            { id: "parcelas_regantes_rucuracgra1", name: "Riego por Captacion Rucuracgra 1" },
            { id: "parcelas_regantes_lasoj_esquicush", name: "Riego por Captacion Lasoj y Esquicush" },
            { id: "parcelas_regantes_higosracgra", name: "Riego por Captacion Higosracgra" },
            { id: "parcelas_regantes_chaupimonte", name: "Riego por Captacion Chaupimonte" },
            { id: "parcelas_regantes_rucuracgra2", name: "Riego por Captacion Rucuracgra2" },
            { id: "parcelas_regantes_ticlliarapra", name: "Riego por Captacion Ticlliarapra" },
            { id: "parcelas_regantes_yanarumi", name: "Riego por Captacion Yanarumi" },
            { id: "parcelas_regantes_pacsha1", name: "Riego por Captacion Pacsha 1" },            
            { id: "parcelas_regantes_yuracpuquio1", name: "Riego por Captacion yuracpuquio 1" }        
        ]
    }
];




// === 2. CAPAS NACIONALES (mantienes las tuyas-panel derecho)
const nacionalLayersConfig = [
    { id: "anps", name: "ANP's", description: "Áreas Naturales Protegidas" },
    { id: "acr", name: "ACR", description: "Áreas de Conservación Regional" },
    { id: "acp", name: "ACP", description: "Áreas de Conservación Privada" }    
];

// === 3. CAPAS DE COMUNIDADES (mantienes las tuyas)
const comunidadesConfig = [
    { id: "comunidades", name: "Comunidades Campesinas", description: "Comunidades campesinas del Peru" }
];

// === 4. SHAPEFILES PARA EL PANEL IZQUIERDO ===
const shapefilesConfig = [
    
    { name: "unidad_hidrografica", description: "Unidad hidrográfica" },
    { name: "captacion_bocatomas", description: "Infraestructura Captación" },
    { name: "linea_riego", description: "Linea de riego" },
    { name: "otros_infraestructura", description: "Otras obras de arte" },
    { name: "curvas_nivel_mayor", description: "Curvas de nivel mayor" },
    { name: "curvas_nivel_menor", description: "Curvas de nivel menor" },
    { name: "geologia_local", description: "Geología Local" },
    { name: "geomorfologia", description: "Geomorfología" },
    { name: "geodinamica", description: "Geodinámica externa" },
    { name: "aforador", description: "Ubicación del aforador" },
    { name: "parcelas_mayo", description: "Parcelas registradas en mayo" },
    { name: "parcelas_junio", description: "Parcelas registradas en junio" },
    { name: "parcelas_julio", description: "Parcelas registradas en julio" },
    { name: "parcelas_agosto", description: "Parcelas registradas en agosto" },
    { name: "parcelas_setiembre", description: "Parcelas registradas en setiembre" },
    { name: "parcelas_octubre", description: "Parcelas registradas en octubre" },
    { name: "area_vichon", description: "Área de Vichon" },
    { name: "vias", description: "Red vial principal" },
    { name: "calles_vichon", description: "Calles de Vichón" },
    { name: "calles_santa_rita", description: "Calles de Santa Rita" },
    { name: "calles_tucllo", description: "Calles de Tucllo" },
    { name: "agua_potable_central", description: "Agua potable B. Plaza Central" },    
    { name: "agua_potable_cultural", description: "Agua potable B.Cultural" },
    { name: "agua_potable_habaspampa", description: "Agua potable B.Habaspampa" },
    { name: "agua_potable_huari", description: "Agua potable B.Huari" },
    { name: "agua_potable_quishuar", description: "Agua potable B.Quishuar" },
    { name: "agua_potable_santa_rita", description: "Agua potable Caserío Santa Rita" },
    { name: "agua_potable_utrilla", description: "Agua potable B.Utrilla" },
    { name: "parcelas_regantes_macchgu", description: "Riego por Captacion Macchgu" },
    { name: "parcelas_regantes_rayanragra", description: "Riego por Captacion Rayanragra" },
    { name: "parcelas_regantes_rucuracgra1", description: "Riego por Captacion Rucuracgra 1" },
    { name: "parcelas_regantes_lasoj_esquicush", description: "Riego por Captacion Lasoj y Esquicush" },
    { name: "parcelas_regantes_higosracgra", description: "Riego por Captacion Higosracgra" },
    { name: "parcelas_regantes_chaupimonte", description: "Riego por Captacion Chaupimonte" },
    { name: "parcelas_regantes_rucuracgra2", description: "Riego por Captacion Rucuracgra 2" },
    { name: "parcelas_regantes_ticlliarapra", description: "Riego por Captacion Ticlliarapra" },
    { name: "parcelas_regantes_yanarumi", description: "Riego por Captacion Yanarumi" },
    { name: "parcelas_regantes_pacsha1", description: "Riego por Captacion Pacsha 1" },    
    { name: "parcelas_regantes_yuracpuquio1", description: "Riego por Captacion Yuracpuquio 1" },
    { name: "bloque_vichon", description: "Barrios de Vichon" },
    { name: "bloque_santarita", description: "Caserío Santa Rita" },
    { name: "bloque_tuclla", description: "Fundo Tuclla" },   
    { name: "casas", description: "Viviendas" }, 
    // AGREGAR ESTOS AL FINAL:
    { name: "anps", description: "Áreas Naturales Protegidas" },
    { name: "acr", description: "Áreas de Conservación Regional" },
    { name: "acp", description: "Áreas de Conservación Privada" },
    { name: "comunidades", description: "Comunidades Campesinas" }

];
