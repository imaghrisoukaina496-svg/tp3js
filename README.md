# 🚀 Application de gestion des utilisateurs

Une application web développée avec **Node.js, Express, PostgreSQL et EJS**.

---

## 📌 Fonctionnalités

* ➕ Ajouter un utilisateur
* ✏️ Modifier un utilisateur
* 🗑️ Supprimer un utilisateur
* 📋 Afficher la liste des utilisateurs

---

## 🛠️ Technologies

* Node.js
* Express.js
* PostgreSQL
* EJS
* CSS
* express-validator

---

## 📁 Structure du projet

```
mon-projet-express/
├── config/
│   └── db.js
├── public/
│   ├── css/style.css
│   └── js/main.js
├── routes/
│   └── index.js
├── views/
│   ├── partials/
│   └── pages/
├── .env
├── app.js
└── package.json
```

---

## ⚙️ Installation

### 1. Installer les dépendances

```
npm install
```

---

## 🗄️ Configuration PostgreSQL

### Créer la base

```sql
CREATE DATABASE ma_base;
```

### Créer la table

```sql
CREATE TABLE utilisateurs (
  id SERIAL PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  prenom VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL
);
```

---

## 🔐 Configuration `.env`

Créer un fichier `.env` :

```
DB_USER=postgres
DB_PASSWORD=********
DB_HOST=localhost
DB_PORT=5432
DB_DATABASE=ma_base
PORT=3000
```

---

## ▶️ Lancer le projet

```
npm run dev
```

Puis ouvrir :

```
http://localhost:3000
```

---

## 📸 Utilisation

https://github.com/user-attachments/assets/942284cc-d48e-4727-8b32-40f777ba53c3

---

## 🔒 Sécurité

* Requêtes SQL paramétrées
* Validation avec express-validator

---

## 👨‍💻 Auteur

Soukaina Imaghri
