// =====================================================
// 1. INITIALISATION DE LA CARTE
// =====================================================

var map = L.map('map', {
	fullscreenControl : true,

	fullscreenControl: {
		pseudoFullscreen: false
	}
}).setView([49.082238, -0.398875], 14.5);

// =====================================================
// 2. CONFIGURATION OUTIL MESURE
// =====================================================

L.Measure = { 
    linearMeasurement: "Mesure de distance",
    areaMeasurement: "Mesure de surface",
    start: "Start",
	meterDecimals: 1,
    meter: "m",
    kilometer: "km",
	kilometerDecimals: 1,
    squareMeter: "m²",
	squareMeterDecimals: 1,
    squareKilometers: "km²",
	squareKilometersDecimals: 1
};

var measure = L.control.measure({position: 'topleft'}).addTo(map);

// =====================================================
// 3. ICÔNES ET STYLE (IMPORTANT : avant utilisation)
// =====================================================

const carreE = L.divIcon({ html: "<div class='squareE'></div>", className: 'carreE'}),
		cercleE = L.divIcon({ html: "<div class='circleE'></div>", className: 'cercleE'}),
		triangleE = L.divIcon({ html: "<div class='triangelE'></div>", className: 'triangleE'}),
		
		carreEnv = L.divIcon({ html: "<div class='squareEnv'></div>", className: 'carreEnv'}),
		cercleEnv = L.divIcon({ html: "<div class='circleEnv'></div>", className: 'cercleEnv'}),
		triangleEnv = L.divIcon({ html: "<div class='triangelEnv'></div>", className: 'triangleEnv'}),
		
		carreP = L.divIcon({ html: "<div class='squareP'></div>", className: 'carreP'}),
		cercleP = L.divIcon({ html: "<div class='circleP'></div>", className: 'cercleP'}),
		triangleP = L.divIcon({ html: "<div class='triangelP'></div>", className: 'triangleP'}),
		
		carreEbis = L.divIcon({ html: "<div class='squareEbis'></div>", className: 'carreEbis'}),
		carrePbis = L.divIcon({ html: "<div class='squarePbis'></div>", className: 'carrePbis'}),
		
		triangleICPE = L.icon({ iconUrl: 'images_ci/triangle_jaune_bordures.png', iconSize: [30, 30], className: 'triangleICPE'}),
		
		hexagonePEN = L.icon({ iconUrl: 'images_ci/hexagone_bleue.png', iconSize: [30, 30], className: 'hexagonePEN'}),

		styleAgricoleNatureBati = L.icon({iconUrl: 'images_ci/triangle.png', iconSize: [20,15]}),
		styleErpNatureBati = L.icon({iconUrl: 'images_ci/etoile.png', iconSize: [20,20]}),
		styleTravailNatureBati = L.icon({iconUrl: 'images_ci/carre.png', iconSize: [20,15]});

// =====================================================
// 4. FONDS DE CARTE
// =====================================================

var osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
	minZoom: 12,
	maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

var topoosm = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
	minZoom: 12,
	maxZoom: 19,
	attribution: '<a href="https://openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>-Mitwirkende, SRTM | Kartendarstellung: © <a href="http://opentopomap.org/" target="_blank">OpenTopoMap</a>'
});

var ign = L.tileLayer('https://wxs.ign.fr/{ignApiKey}/geoportail/wmts?'+
            '&REQUEST=GetTile&SERVICE=WMTS&VERSION=1.0.0&TILEMATRIXSET=PM'+
            '&LAYER={ignLayer}&STYLE={style}&FORMAT={format}'+
            '&TILECOL={x}&TILEROW={y}&TILEMATRIX={z}', {
	minZoom: 12,
	maxZoom: 19,
	ignApiKey: 'decouverte',
	ignLayer: 'GEOGRAPHICALGRIDSYSTEMS.PLANIGNV2',
	style: 'normal',
	format: 'image/png',
	service: 'WMTS',
	attribution: '© IGN : Plan cadastral - Géoportail'
});

var satelitte = L.tileLayer('https://wxs.ign.fr/{ignApiKey}/geoportail/wmts?'+
            '&REQUEST=GetTile&SERVICE=WMTS&VERSION=1.0.0&TILEMATRIXSET=PM'+
            '&LAYER={ignLayer}&STYLE={style}&FORMAT={format}'+
            '&TILECOL={x}&TILEROW={y}&TILEMATRIX={z}', {
	minZoom: 12,
	maxZoom: 19,
	ignApiKey: 'decouverte',
	ignLayer: 'ORTHOIMAGERY.ORTHOPHOTOS',
	style: 'normal',
	format: 'image/jpeg',
	service: 'WMTS',
	attribution: '© IGN : ORTHOPHOTOS - Géoportail'
});

// =====================================================
// 5. OUTIL MESURE
// =====================================================

L.control.scale(map).addTo(map);

// =====================================================
// 6. FONCTIONS UTILITAIRES
// =====================================================

function DebitVolume(q) {
	return	q == "PI" ? ' m³/h' :
			q == "BI" ? ' m³/h' :
			' m³';
}

// =====================================================
// 7. POPUPS / TOOLTIP DECI EXISTANTE
// =====================================================

function TooltipDeciExistante (feature, marker) {
	var messageEtiquetteDECIe = feature.properties.quantite + DebitVolume(feature.properties.categorie);
	marker.bindTooltip(messageEtiquetteDECIe, {direction: 'top', permanent: true, opacity: 0.9, offset: [0,-3], 
	className: 'tooltipDeciExistante'});
}

function PopupDeciExistante (feature, marker) {
	var messagePDE = '<h4> Informations du PEI : </h4>' + 
"Catégorie : " + feature.properties.categorie + "<br/ > " +
"Diamètre : " + feature.properties.diametre + "<br/ > " +
"Débit:Volume : " + feature.properties.quantite + DebitVolume(feature.properties.categorie) + "<br/ > " +
"Adresse : " +  feature.properties.loc;
	marker.bindPopup(messagePDE);
}

// =====================================================
// 8. COUCHES DECI EXISTANTE
// =====================================================

var etiquetteDeciExistante = L.geoJson(pei_existants, {
	pointToLayer: function (feature, latlng) {
	return L.marker(latlng, {icon: carreE})},
	onEachFeature: TooltipDeciExistante
});

var deci_existantePI = L.geoJson(pei_existants, {
        filter: function(feature, layer) {
		if (feature.properties.categorie == "PI") return true
		else return false
		},
		onEachFeature: PopupDeciExistante,
		pointToLayer: function (feature, latlng) {
		return L.marker(latlng, {icon: cercleE});
    }
});

var deci_existanteBI = L.geoJson(pei_existants, {
        filter: function(feature, layer) {
		if (feature.properties.categorie == "BI") return true
		else return false
		},
		onEachFeature: PopupDeciExistante,
		pointToLayer: function (feature, latlng) {
		return L.marker(latlng, {icon: carreE});
    }
});

var deci_existantePA = L.geoJson(pei_existants, {
        filter: function(feature, layer) {
		if (feature.properties.categorie == "PENA") return true
		else return false
		},
		onEachFeature: PopupDeciExistante,
		pointToLayer: function (feature, latlng) {
		return L.marker(latlng, {icon: triangleE});
    }
});

var deci_existante = L.layerGroup([etiquetteDeciExistante, deci_existantePI, deci_existanteBI, deci_existantePA]).addTo(map);

// =====================================================
// 9. DECI POTENTIELLE (POPUPS + TOOLTIP)
// =====================================================

function PopupDeciPotentielle (feature, marker) {
	var messagePDP = '<h4> Informations du PEI : </h4>' + 
"N° de PEI : " + feature.properties.num_pei + "<br/ >" +
"Localisation : " + feature.properties.loc + "<br/ >" +
"Nature : " + feature.properties.nature2 + "<br/ >" +
"Type : " + feature.properties.type1 + "<br/ >" +
"Potentiel hydraulique : " + feature.properties.quantite + DebitVolume(feature.properties.categorie1) + "<br/ >" +
"Ordre de priorité : " + feature.properties.priorite + "<br/ >" +
"Remarques : " + feature.properties.remarque_2;
	marker.bindPopup(messagePDP);
}

function tooltipDeciPotentielle (feature, marker) {
	var messageEtiquetteDECIp = feature.properties.etiquette;
	marker.bindTooltip(messageEtiquetteDECIp, {direction: 'top', permanent: true, opacity: 0.9, offset: [0,-3], 
	className: 'tooltipDeciPotentielle'});
}

var etiquetteDeciPotentielle = L.geoJson(pei_potentiels, {
	pointToLayer: function (feature, latlng) {
	return L.marker(latlng, {icon: carrePbis})},
	onEachFeature: tooltipDeciPotentielle
});

var deci_potentiellePI = L.geoJson(pei_potentiels, {
        filter: function(feature, layer) {
		if (feature.properties.categorie1 == "PI") return true
		else return false
		},
		onEachFeature: PopupDeciPotentielle,
		pointToLayer: function (feature, latlng) {
		return L.marker(latlng, {icon: cercleP});
    }
});

var deci_potentielleBI = L.geoJson(pei_potentiels, {
        filter: function(feature, layer) {
		if (feature.properties.categorie1 == "BI") return true
		else return false
		},
		onEachFeature: PopupDeciPotentielle,
		pointToLayer: function (feature, latlng) {
		return L.marker(latlng, {icon: carreP});
    }
});

var deci_potentielleRI = L.geoJson(pei_potentiels, {
        filter: function(feature, layer) {
		if (feature.properties.categorie1 == "PENA" && feature.properties.categorie2 == "S") return true
		else if (feature.properties.categorie1 == "PENA" && feature.properties.categorie2 == "E") return true
		else if (feature.properties.categorie1 == "PENA" && feature.properties.categorie2 == "PEN") return true
		else return false
		},
		onEachFeature: PopupDeciPotentielle,
		pointToLayer: function (feature, latlng) {
		return L.marker(latlng, {icon: triangleP});
    }
});

var deci_potentielle = L.layerGroup([etiquetteDeciPotentielle, deci_potentiellePI, deci_potentielleBI, deci_potentielleRI]);

// =====================================================
// 10. BÂTI COMMUNAL
// =====================================================

function PopupBatiCommunal (feature, marker) {    
	var messagePBC = '<h4> Informations du Bâti : </h4>' +
"Nature : " + feature.properties.typefin2 + "<br/ >" +
"Nom : " + feature.properties.nom + "<br/ >" +
"Niveaux : " + feature.properties.niveaux + "<br/ >" +
"Potentiel hydraulique : " + feature.properties.volume + "<br/ >" +
"Courant de risque : " + feature.properties.courisks + "<br/ >" +
"Surface au sol : " + feature.properties.surf_sol + " m²" + "<br/ >" +
"Surface au sol + étages : " + feature.properties.surf_cumul + " m²" + "<br/ >" + 
"Surface total (cumul des bâtis non isolés) : " + feature.properties.surf_total + " m²" + "<br/ >" +
"Bâti isolé ? : " + feature.properties.isole2;
	marker.bindPopup(messagePBC);
}

function styleHabitatNatureBati (feature) {        
	return {fillColor: 'transparent', weight: 2, opacity: 1, color: 'brown', dashArray: '3', fillOpacity: 1};
}

var HabitatNatureBati = L.geoJson(bati_communal, {
        filter: function(feature, layer) {
	if (feature.properties.typefin == "H") return true
	else return false},
		onEachFeature: PopupBatiCommunal,
		style : styleHabitatNatureBati
});

var AgricoleNatureBati = L.geoJson(bati_communal_points, {
        filter: function(feature, layer) {
	if (feature.properties.typefin == "A") return true
	else return false},
		onEachFeature: PopupBatiCommunal,
		pointToLayer: function (feature, latlng) {
	return L.marker(latlng, {icon: styleAgricoleNatureBati});}
});

var ErpNatureBati = L.geoJson(bati_communal_points, {
        filter: function(feature, layer) {
	if (feature.properties.typefin == "P") return true
	else return false},
		onEachFeature: PopupBatiCommunal,
		pointToLayer: function (feature, latlng) {
	return L.marker(latlng, {icon: styleErpNatureBati});}
});

var TravailNatureBati = L.geoJson(bati_communal_points, {
        filter: function(feature, layer) {
		if (feature.properties.typefin == "I") return true
		else return false
		},
		onEachFeature: PopupBatiCommunal,
		pointToLayer: function (feature, latlng) {
	return L.marker(latlng, {icon: styleTravailNatureBati});}
});

var natureBati = L.layerGroup([AgricoleNatureBati, ErpNatureBati, TravailNatureBati]).addLayer(HabitatNatureBati);

// =====================================================
// 11. RISQUES ET CIBLES
// =====================================================

function getColorCR(cr){        
	return	cr == "Courant faible" ? '#FFF000' : 
			cr == "Courant ordinaire" ? '#FF7800' :
			cr == "Courant important" ? '#FF0000' :
			cr == "Courant particulier" ? '#000000' :
								'#CACACA';
}

function styleClassificationRisque(feature) {
	return {fillColor: getColorCR(feature.properties.courisks), weight: 1, opacity: 1, color: 'transparent',
	dashArray: '0', fillOpacity: 1};
}

var risquesBati = L.geoJson(bati_communal, {
        onEachFeature: PopupBatiCommunal,
		style: styleClassificationRisque
});

function getColorCC(cc){
	return	cc == 1 ? '#00FF0C' : 
			cc == 2 ? '#FF7800' :
			cc == 3 ? '#FF0000' :									
			'#CACACA';
}

function styleClassificationCibles(feature) {
	return {fillColor: getColorCC(feature.properties.couverture), weight: 1, opacity: 1, color: 'transparent',
    dashArray: '0', fillOpacity: 1};
}

var defenseBati = L.geoJson(bati_communal, {
        onEachFeature: PopupBatiCommunal,
		style: styleClassificationCibles
}).addTo(map);

function resetHighlight(e) {

    cerclesCreation.resetStyle(e.target);

    if (limites400m) map.removeLayer(limites400m);
    if (limites200m) map.removeLayer(limites200m);
    if (batiCouverture) map.removeLayer(batiCouverture);
}

// =====================================================
// 12. LIMITES
// =====================================================

var deci_400m_existante = L.geoJson(limites_400m_deci_existante, {color : '#009eff'});
var deci_200m_existante = L.geoJson(limites_200m_deci_existante, {color : '#8856a7'});
var limitesDeciExistant = L.layerGroup([deci_400m_existante, deci_200m_existante]).addTo(map);

var deci_400m_potentielle = L.geoJson(limites_400m_deci_potentielle, {color : '#ff74b7'});
var deci_200m_potentielle = L.geoJson(limites_200m_deci_potentielle, {color : '#ff238d'});
var limitesDeciPotentielle = L.layerGroup([deci_400m_potentielle, deci_200m_potentielle]);

// =====================================================
// 13. PARCELLES + CATASTRE
// =====================================================

function TooltipPCn (feature,marker) {
	var messageParcelleCn = feature.properties.numero;
	marker.bindTooltip(messageParcelleCn, {direction: 'top', permanent: false, opacity: 0.9, offset: [0,-3], 
	className: 'messageParcelleCn'});
}

function PopupPCr (feature,marker) {
	var messageParcelleCr = '<h4> Référence de parcelle </h4>' +
	feature.properties.commune + ' ' + feature.properties.prefixe + ' ' + feature.properties.section + ' ' + feature.properties.numero;
	marker.bindPopup(messageParcelleCr)
}

function styleParcelles (feature) {
	return {fillColor: "transparent", color: "black", weight: 1, opacity: 0.7, fillOpacity: 0.1};
}

function sectionsParcelles (feature, marker) {
	var messageEtiquetteSection = feature.properties.section;
	marker.bindTooltip(messageEtiquetteSection, {direction: 'center', permanent: true, opacity: 0.9, offset: [0,-3], 
	className: 'messageEtiquetteSection'});
}

var parcellesCadastreN = L.geoJson(Parcelles_Cadastralles, {
	style: styleParcelles, onEachFeature: TooltipPCn
});

var parcellesCadastreR = L.geoJson(Parcelles_Cadastralles, {
	style: styleParcelles, onEachFeature: PopupPCr
});

var parcellesSection = L.geoJSON(Parcelles_Sections , {
	style: {color: 'orange', fillColor: 'transparent'},
	onEachFeature: sectionsParcelles
});

var pen_commune = L.geoJSON(PointEauNaturels, {    
	onEachFeature: function (feature, marker) {
		var messageEtiquettePEN = feature.properties.text;
		marker.bindTooltip(messageEtiquettePEN, {direction: 'top', permanent: true, opacity: 0.9, offset: [0,-3], className: 'messageEtiquettePEN'});
	},
	pointToLayer: function (feature, latlng) {
		return L.marker(latlng, {icon: hexagonePEN});
	}
});

var icpe_commune = L.geoJSON(icpe, {
	pointToLayer: function (feature, latlng) {
    return L.marker(latlng, {icon: triangleICPE});
	},
	onEachFeature: function (feature, marker) {
	var messageICPE = '<h4> Informations de l\'ICPE </h4>' +
	"NOM : " + feature.properties.nom_ets + "<br/>" +
	"Numéro de siret : " + feature.properties.num_siret + "<br/>" + "<br/>" + 
	"⚠ " + "Le potentiel hydraulique affiché des ICPE, n'est qu'une estimation. Seule la DREAL, est abilitée à statuer pour les ICPE.";
	marker.bindPopup(messageICPE)},
});

var parcellesUrbanisablesCommune = L.geoJSON(ParcellesUrbanisables, {
	style: {color: 'red', opacity: 0.2}
});

// =====================================================
// 14. INTERACTIONS
// =====================================================

function style1(feature) {
	return {
		radius: 50,
		fillColor: "transparent",
		color: "#717171",
		weight: 2,
		opacity: 1,
		fillOpacity: 0.8,
		dashArray: 10,
    };
}

function highlightFeature(e) {
    var pointeurDECI = e.target;

    pointeurDECI.setStyle({
        weight: 2,
        color: '#666',
        dashArray: '',
        fillOpacity: 0.7
    });

    limites400m = L.geoJson(limites_400m_deci_potentielle, {
        style: {color: 'yellow'},
        filter: function (feature,layer) {
            if (feature.properties.code == pointeurDECI.feature.properties.code) return true 
            else return false
        },
    }).addTo(map);

    limites200m = L.geoJson(limites_200m_deci_potentielle, {
        style: {color: 'orange'},
        filter: function (feature,layer) {
            if (feature.properties.code == pointeurDECI.feature.properties.code) return true 
            else return false
        },
    }).addTo(map);

    batiCouverture = L.geoJson(bati_communal_impact, {
        style: { 
        fillColor: "yellow",
        color: "red",
        weight: 3,
        opacity: 1,
        fillOpacity: 1},
        filter: function (feature,layer) {
            if (feature.properties.code == pointeurDECI.feature.properties.code) return true 
            else return false
        },
    }).addTo(map);

    deci_potentielle.bringToFront();
}

function s(e) {
    batiCouverture.remove(map);
    limites400m.remove(map);
    limites200m.remove(map);
    cerclesCreation.resetStyle(e.target);
}

function zoomToFeature(e) {
    map.fitBounds(e.target.getBounds());
}

function onEachFeature1(feature, layer) {
    layer.on({
        mouseover: highlightFeature,
        mouseout: resetHighlight,
        click: zoomToFeature
    });
}

// =====================================================
// 15. COUCHES INTERACTIVES
// =====================================================

var legendeCreation = {},
	lalegende =  "disparition";

var limitesCommuneCreation = L.geoJson(LimitesCommunales).addTo(map),
	lalimite = "creation";
limitesCommuneCreation.bringToBack();

var OptionsCerclesCreation = {
    radius: 50,
    fillColor: "transparent",
    color: "#5d6d7e",
    weight: 1,
    opacity: 1,
    fillOpacity: 0.8
};

var cerclesCreation = L.geoJSON(pei_potentiels, {
    style: style1,
    onEachFeature: onEachFeature1,
	pointToLayer: function (feature, latlng) {
        return L.circleMarker(latlng, OptionsCerclesCreation);
	}
});

var lescercles = "creation";

var limitesCreation200 = L.geoJSON(limites_200m_deci_potentielle, {});

// =====================================================
// 16. CONTRÔLES UTILISATEUR
// =====================================================

let MyControlClass2 =  L.Control.extend({

  options: { position: 'topright' },

  onAdd: function(map) {

    this.map = map;

    let div3 = L.DomUtil.create('div3', 'leaflet-bar my-controlBIS');

	let title = L.DomUtil.create('h3', '', div3);
    title.innerHTML = "Sélection de(s) parcelle(s) : ";

    let div3Numero = L.DomUtil.create('div3', '', div3);
    let labelNumero = L.DomUtil.create('label', '', div3Numero);
    labelNumero.innerHTML = "Numéro : ";
    let inputNumero = L.DomUtil.create('input', 'input-numberBIS', div3Numero);
    inputNumero.type = "number";
    inputNumero.value = 50;

	var buttonFilter = L.DomUtil.create('button', 'button-classBIS', div3);
    buttonFilter.innerHTML = "Filtre";

    L.DomEvent.on(buttonFilter, 'click', function() { this.filtre(parseInt(inputNumero.value)); }, this);

    var buttonFilter2 = L.DomUtil.create('button', 'button-classBIS', div3);
    buttonFilter2.innerHTML = "Effacer";

	L.DomEvent.on(buttonFilter2, 'click', function() { this.erase(); }, this);

	return div3;
  },

  filtre(numNumero) {

    parcellesCadastreN.remove(map);
    parcellesCadastreR.remove(map);

    creationParcellesCadastrales = L.geoJSON(Parcelles_Cadastralles, {
        style: {color: 'blue'},
        onEachFeature : function (feature,marker) {
            var message3 = '<h4> Numéro de parcelle </h4>' +
            feature.properties.commune + ' ' + feature.properties.prefixe + ' ' + feature.properties.section + ' ' + feature.properties.numero;
            marker.bindPopup(message3)    
        }, 
        filter: function (feature) {
            if (feature.properties.numero != numNumero) {
                return false;
            }
            return true;
        }
    }).addTo(map);
  },

  erase() {
    creationParcellesCadastrales.remove(map);
  },

  onRemove: function(map) {}
});

let myControl2 = new MyControlClass2().addTo(map);

// =====================================================
// 17. LIEUX-DITS
// =====================================================

var ld_points = L.geoJSON(Lieux_Dits, {
	style: {color: 'transparent', fillColor: 'transparent'},
	onEachFeature: function (feature, marker) {
		var messageLDpoints = feature.properties.num_ld_2; 
		marker.bindTooltip(messageLDpoints, {direction: 'top', permanent: true, opacity: 0.9, offset: [0, -3], className: 'messageLD'});
	}
});
	
var ld = L.geoJSON(Lieux_Dits, {
	style: {color: 'red', fillColor: 'transparent'},
	onEachFeature: function (feature, marker) {
		var messageLD = feature.properties.loc;
		marker.bindTooltip(messageLD, {direction: 'center', permanent: false, opacity: 0.9, offset: [0, -3], className: 'messageLD'});
	}
});

var LieuxDitsCommune = L.layerGroup([ld_points, ld]);

// =====================================================
// 18. CONTRÔLE LEGEND + BOUTONS
// =====================================================

let MyControlClass = L.Control.extend({  
  options: { position: 'topleft' },
  
  onAdd: function(map) {
    var createControle = L.DomUtil.create('createControle', 'leaflet-bar my-control');

    var myButton1 = L.DomUtil.create('button', 'my-button-class', createControle);
    let myImage1 = L.DomUtil.create('img', '', myButton1);
    myImage1.src = "images_ci/liste_a_puces.png";

    L.DomEvent.on(myButton1, 'click', function() { this.afficheLegende(); }, this);

    var myButton2 = L.DomUtil.create('button', 'my-button-class', createControle);
    let myImage2 = L.DomUtil.create('img', '', myButton2);
    myImage2.src = "images_ci/banner.png";

    L.DomEvent.on(myButton2, 'click', function() { this.afficheLimitesCommunales(); }, this);

    var myButton3 = L.DomUtil.create('button', 'my-button-class', createControle);
    let myImage3 = L.DomUtil.create('img', '', myButton3);
    myImage3.src = "images_ci/cartes.png";

    L.DomEvent.on(myButton3, 'click', function() { this.afficheFonctionImpact(); }, this);

    return createControle;
  },

  afficheLegende() {
    if (lalegende == "disparition") {
        lalegende = "creation";
        legend.addTo(map);
    } else {
        lalegende = "disparition";
        legend.remove(map);
    }
  },

  afficheLimitesCommunales() {
    if (lalimite == "creation") {
        lalimite = "disparition";
        limitesCommuneCreation.remove(map);
    } else {
        lalimite = "creation";
        limitesCommuneCreation.addTo(map);
    }
  },

  afficheFonctionImpact() {
    if (lescercles == "creation") {
        lescercles = "disparition";
        cerclesCreation.addTo(map);
        deci_potentielle.addTo(map);
        limitesDeciPotentielle.addTo(map);
        defenseBati.addTo(map);
    } else {
        lescercles = "creation";
        cerclesCreation.remove(map);
        deci_potentielle.remove(map);
        limitesDeciPotentielle.remove(map);
        defenseBati.remove(map);
    }
  },

  onRemove: function(map) {}
});

let myControl = new MyControlClass().addTo(map);

// =====================================================
// 19. LÉGENDE
// =====================================================

var legend = L.control({ position: "bottomright" });

legend.onAdd = function(map) {
  var divert = L.DomUtil.create('divert', 'legend');  
  divert.innerHTML += "<h4>► Points d' Eau Incendies</h4>";
  divert.innerHTML += "<h5>DECI existante valide</h5>";
  divert.innerHTML += '<div class="circleE"></div><span>Poteau incendie valide</span><br>';
  divert.innerHTML += '<div class="squareE"></div><span>Bouche incendie valide</span><br>';
  divert.innerHTML += '<div class="triangelE"></div><span>Point d\'eau naturel <br> ou artificiel valide</span><br>';
  
  return divert;
};

// =====================================================
// 20. LAYER CONTROL
// =====================================================

var layerControl = L.control.layers().addTo(map);

layerControl.addBaseLayer(osm, "Fond OSM");
layerControl.addBaseLayer(topoosm, "Topo OSM");
layerControl.addBaseLayer(ign, "IGN plan");
layerControl.addBaseLayer(satelitte, "IGN satellite");

layerControl.addOverlay(deci_existante, "DECI existante");
layerControl.addOverlay(deci_potentielle, "DECI potentielle");
layerControl.addOverlay(limitesDeciExistant, "Limites existantes");
layerControl.addOverlay(limitesDeciPotentielle, "Limites potentielles");
layerControl.addOverlay(natureBati, "Bâti nature");
layerControl.addOverlay(risquesBati, "Risques bâti");
layerControl.addOverlay(defenseBati, "Cibles bâti");
layerControl.addOverlay(pen_commune, "Points eau naturels");
layerControl.addOverlay(icpe_commune, "ICPE");
layerControl.addOverlay(parcellesUrbanisablesCommune, "Urbanisable");
layerControl.addOverlay(parcellesCadastreN, "Parcelles numéros");
layerControl.addOverlay(parcellesCadastreR, "Parcelles références");
layerControl.addOverlay(parcellesSection, "Sections");
layerControl.addOverlay(LieuxDitsCommune, "Lieux-dits");