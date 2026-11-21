// Étape 1.1 : créer la table produit avec les données de départ

import { getDb } from "./connexion";
const PRODUITS_DE_DEPART = [
    ["iPhone 15", "Téléphone", 699, 8],
    ["Samsung Galaxy S24", "Téléphone", 649, 10],
    ["Xiaomi Redmi Note 13", "Téléphone", 229, 15],
    ["Google Pixel 8", "Téléphone", 599, 6],
    ["iPhone 14", "Téléphone", 579, 5],
    ["Samsung Galaxy A55", "Téléphone", 399, 12],
    ["Ordinateur portable HP", "Ordinateur", 799, 7],
    ["MacBook Air M2", "Ordinateur", 1099, 4],
    ["Lenovo IdeaPad 3", "Ordinateur", 549, 9],
    ["PC Gamer ASUS", "Ordinateur", 1299, 3],
    ["Écran 24 pouces", "Ordinateur", 149, 7],
    ["Clavier mécanique", "Ordinateur", 79.9, 12],
    ["Souris sans fil", "Accessoire", 24.5, 40],
    ["Coque iPhone", "Accessoire", 15.9, 25],
    ["Chargeur USB-C", "Accessoire", 19.9, 30],
    ["Support ordinateur", "Accessoire", 29.9, 18],
    ["Disque SSD 1 To", "Accessoire", 89, 22],
    ["Webcam HD", "Accessoire", 39.9, 10],
    ["Casque Bluetooth", "Audio", 59, 15],
    ["Écouteurs sans fil", "Audio", 49.9, 20],
    ["Enceinte Bluetooth", "Audio", 79.9, 12],
    ["Casque audio JBL", "Audio", 89, 8],
    ["Microphone USB", "Audio", 45, 14],
    ["Écouteurs filaires", "Audio", 14.9, 35],
];
export const initProduits = async () => {
    const db = await getDb();
    await db.execAsync(`
 CREATE TABLE IF NOT EXISTS produits (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 nom TEXT NOT NULL,
 categorie TEXT NOT NULL,
 prix REAL NOT NULL,
 stock INTEGER NOT NULL DEFAULT 0
 );
 `);
    // On ne remplit la table que si elle est vide
    const { n } = await db.getFirstAsync("SELECT COUNT(*) AS n FROM produits");
    if (n > 0) return;
    await db.withTransactionAsync(async () => {
        for (const [nom, categorie, prix, stock] of PRODUITS_DE_DEPART) {
            await db.runAsync(
                "INSERT INTO produits (nom, categorie, prix, stock) VALUES (?, ?, ?, ?)",
                nom,
                categorie,
                prix,
                stock,
            );
        }
    });
};

// Étape 6.1 : lire une page et compter le total
const FILTRE = "nom LIKE ? AND (? IS NULL OR categorie = ?)";
const parametresFiltre = (recherche, categorie) => [
    `%${recherche.trim()}%`,
    categorie,
    categorie,
];
export const listerProduits = async ({
    recherche = "",
    categorie = null,
    limite = -1,
    decalage = 0,
} = {}) => {
    const db = await getDb();
    return db.getAllAsync(
        `SELECT id, nom, categorie, prix, stock FROM produits
 WHERE ${FILTRE}
 ORDER BY nom, id
 LIMIT ? OFFSET ?`,
        ...parametresFiltre(recherche, categorie),
        limite,
        decalage,
    );
};

// Étape 6.1 : lire une page et compter le total
export const compterProduits = async ({
    recherche = "",
    categorie = null,
} = {}) => {
    const db = await getDb();
    const { n } = await db.getFirstAsync(
        `SELECT COUNT(*) AS n FROM produits WHERE ${FILTRE}`,
        ...parametresFiltre(recherche, categorie),
    );
    return n;
};

// Étape 5.1 : les requêtes filtrées
export const listerCategories = async () => {
    const db = await getDb();
    const lignes = await db.getAllAsync(
        "SELECT DISTINCT categorie FROM produits ORDER BY categorie",
    );
    return lignes.map((ligne) => ligne.categorie);
};

// Étape 4.1 : la fonction d'insertion
export const insererProduit = async (nom, categorie, prix, stock) => {
    const db = await getDb();
    const resultat = await db.runAsync(
        "INSERT INTO produits (nom, categorie, prix, stock) VALUES (?, ?, ?, ?)",
        nom,
        categorie,
        prix,
        stock,
    );
    return resultat.lastInsertRowId;
};
