# Atelier - Web Services REST avec Spring Boot et Angular

## Description du projet

Ce projet consiste en la mise en place d'une application de gestion des stations-service et des prix des carburants, développée dans le cadre de l'atelier d'applications distribuées. L'application est composée de deux parties principales : un backend REST API avec Spring Boot et un frontend développé avec Angular.

## Objectifs

* Implémenter des web services REST basés sur Spring Boot
* Gérer les stations-service et les carburants (opérations CRUD)
* Gérer les prix journaliers des carburants par station
* Développer une interface utilisateur avec Angular pour consommer l'API REST
* Tester les web services avec Postman

## Architecture du projet

Le projet est divisé en deux parties principales :

### Backend (Spring Boot)

* **Framework** : Spring Boot
* **Type de service** : REST API (RestController)
* **Persistance** : JPA (Java Persistence API)
* **Fonctionnalités** :
  * CRUD des stations-service
  * CRUD des carburants
  * Gestion des prix journaliers des carburants par station

### Frontend (Angular)

* **Framework** : Angular
* **Rôle** : Interface utilisateur pour consommer l'API REST
* **Fonctionnalités** : Interface graphique reflétant les opérations métier du backend

## Technologies utilisées

* **IDE** : IntelliJ IDEA
* **Gestionnaire de dépendances** : Maven
* **Serveur d'application** : Tomcat (intégré dans Spring Boot)
* **Backend** : Spring Boot, JPA
* **Frontend** : Angular
* **Tests** : Postman

## Structure du projet
```
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   ├── entities/      # Entités JPA (Station, Carburant, Prix)
│   │   │   │   ├── repositories/  # Repositories JPA
│   │   │   │   └── controllers/   # RestControllers
│   │   │   └── resources/
│   │   │       └── application.properties
│   └── pom.xml
│
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── components/        # Composants Angular
    │   │   ├── services/          # Services Angular (appels API)
    │   │   └── models/            # Modèles de données
    └── package.json
```

## Modèle de données

Le diagramme de classes a été traduit en entités JPA comprenant :

* **Station** : Représente une station-service
* **Carburant** : Représente un type de carburant
* **Prix** : Représente les prix journaliers des carburants par station (relation entre Station et Carburant)

## Fonctionnalités implémentées

### Backend REST API

#### Gestion des Stations
* GET `/getstations` - Récupérer toutes les stations
* POST `/create` - Créer une nouvelle station
* PUT `/updateStations/{id}` - Mettre à jour une station
* DELETE `/deleteStation/{id}` - Supprimer une station

#### Gestion des Carburants
* GET `/getcarburants` - Récupérer tous les carburants
* POST `/create` - Créer un nouveau carburant
* PUT `/updateCarburant/{id}` - Mettre à jour un carburant
* DELETE `/deleteCarburants/{id}` - Supprimer un carburant


### Frontend Angular

* Interface pour afficher la liste des stations
* Interface pour afficher la liste des carburants
* Formulaires pour ajouter/modifier des stations et carburants
* Interface de gestion des prix journaliers par station
* Consommation de l'API REST via des services Angular

## Installation et exécution

### Backend
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

Le serveur démarre sur `http://localhost:8080`

### Frontend
```bash
cd frontend
npm install
ng serve
```

L'application Angular est accessible sur `http://localhost:4200`

## Tests

Les web services ont été testés avec **Postman** pour vérifier :

* La création, lecture, mise à jour et suppression des stations
* La création, lecture, mise à jour et suppression des carburants
* La gestion des prix journaliers
* Les réponses HTTP et le format JSON des données

## Auteur

Réalisé dans le cadre de l'atelier d'Applications Distribuées

**Université Abdelmalek Essaadi**  
Faculté des Sciences et Techniques de Tanger  
Département Génie Informatique  
Cycle Ingénieur : LSI

**Encadrant** : Pr. ELAACHAK LOTFI

## Conclusion

Cet atelier a permis de mettre en pratique :

* Le développement de web services REST avec Spring Boot
* L'utilisation de JPA pour la persistance des données
* La création d'une architecture client-serveur
* L'intégration entre un backend REST et un frontend Angular
* Les tests d'API avec Postman

Le projet démontre une compréhension complète du développement d'applications distribuées modernes.
