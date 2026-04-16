#  Webmap DECI – Analyse des points d’eau incendie et du bâti communal

---

##  Auteur

Ce projet a été réalisé dans un cadre professionnel pour **MENARD HYDRANTS**.

Les données et contenus associés restent la propriété de l’entreprise et ne peuvent être réutilisés sans autorisation.

---

##  Présentation du projet

Ce projet est une application de cartographie interactive développée avec **Leaflet.js**.  
Il permet de visualiser et analyser :

- les points d’eau incendie (DECI existante et potentielle)
- le bâti communal et ses usages
- les zones de couverture (200m / 400m)
- les parcelles cadastrales
- les contraintes et enjeux du territoire

L’objectif est d’aider à l’analyse de la couverture incendie et de l’exposition du bâti.

---

##  Technologies utilisées

- HTML / CSS / JavaScript
- Leaflet.js
- GeoJSON
- OpenStreetMap / IGN WMTS
- Plugins Leaflet (mesure, fullscreen, etc.)

---

##  Structure du projet

/images_ci → icônes et symboles
/data → fichiers GeoJSON (DECI, bâti, parcelles, etc.)
script_webmapp.js → logique principale de la carte
index.html → page principale
style.css → style de la carte et de la légende


---

##  Fonctionnalités principales

###  1. DECI (Défense Extérieure Contre l’Incendie)

- Affichage des points d’eau :
  - poteaux incendie
  - bouches incendie
  - points naturels / artificiels
- DECI existante et potentielle
- Popups avec caractéristiques techniques
- Tooltips permanents

---

###  2. Bâti communal

- Visualisation des bâtiments :
  - habitation
  - agricole
  - ERP
  - code du travail
- Analyse du risque incendie
- Analyse de la couverture des PEI
- Mise en évidence des bâtiments impactés

---

###  3. Zones de couverture

- Buffers 200m et 400m autour des points d’eau
- Comparaison DECI existante / potentielle
- Analyse de la protection du bâti

---

###  4. Parcelles cadastrales

- Affichage des parcelles avec :
  - numéro
  - section
  - référence cadastrale
- Filtrage interactif par numéro de parcelle

---

###  5. Interactions utilisateur

- Survol (highlight) des objets
- Zoom sur entité sélectionnée
- Popups informatifs
- Tooltips permanents

---

###  6. Contrôles personnalisés

- Affichage / masquage de couches :
  - légende
  - limites communales
  - analyse d’impact
- Filtre de parcelles via input utilisateur

---

###  7. Légende dynamique

La légende regroupe :

- symboles DECI
- classification des risques
- couverture du bâti
- limites 200m / 400m
- autres couches thématiques

---

##  Workflow de l’application

1. Chargement de la carte Leaflet
2. Ajout des fonds de carte (OSM / IGN)
3. Chargement des données GeoJSON :
   - DECI
   - bâti
   - parcelles
   - ICPE / PEN / lieux-dits
4. Création des couches thématiques
5. Ajout des interactions :
   - popup
   - tooltip
   - hover highlight
6. Ajout des contrôles utilisateurs
7. Affichage dynamique des analyses (buffers + impacts)

---

##  Objectif fonctionnel

L’application permet :

- d’identifier les zones mal couvertes en DECI
- d’analyser les risques incendie du bâti
- de croiser données cadastrales et hydrauliques
- de simuler l’impact de points d’eau potentiels

---

##  Améliorations possibles

- séparation du code en modules
- optimisation des performances (GeoJSON lourds)
- clustering des points
- base de données backend
- version mobile responsive


