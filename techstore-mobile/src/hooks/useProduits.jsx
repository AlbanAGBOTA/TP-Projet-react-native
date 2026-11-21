import { useState, useEffect, useRef } from "react";

import {
    initDb,
    listerProduits,
    listerCategories,
    insererProduit,
    compterProduits,
} from "../database";

const TAILLE_PAGE = 10;

const useProduits = () => {
    const [produits, setProduits] = useState([]);
    const [categories, setCategories] = useState([]);
    const [recherche, setRecherche] = useState("");
    const [categorie, setCategorie] = useState(null);
    const [version, setVersion] = useState(0);
    const [chargement, setChargement] = useState(true);
    const [rafraichissement, setRafraichissement] = useState(false);
    const [chargementPlus, setChargementPlus] = useState(false);
    const [erreur, setErreur] = useState(null);
    const [total, setTotal] = useState(0);

    const generation = useRef(0);

    // Charger les catégories
    useEffect(() => {
        initDb()
            .then(listerCategories)
            .then((liste) => setCategories([null, ...liste]))
            .catch(console.log);
    }, []);

    // Charger les produits
    useEffect(() => {
        let actuel = true;
        generation.current += 1;
        const lire = async () => {
            try {
                await initDb();
                const [lignes, nombre] = await Promise.all([
                    listerProduits({
                        recherche,
                        categorie,
                        limite: TAILLE_PAGE,
                        decalage: 0,
                    }),
                    compterProduits({ recherche, categorie }),
                ]);

                if (actuel) {
                    setProduits(lignes);
                    setTotal(nombre);
                    setErreur(null);
                }
            } catch (e) {
                console.log(e);
                if (actuel) {
                    setErreur("Impossible de charger les produits");
                }
            } finally {
                if (actuel) {
                    setChargement(false);
                    setRafraichissement(false);
                }
            }
        };
        lire();
        return () => {
            actuel = false;
        };
    }, [recherche, categorie, version]);

    // Recharger les produits
    const recharger = () => {
        setVersion((v) => v + 1);
    };

    // Réessayer après une erreur
    const reessayer = () => {
        setChargement(true);
        recharger();
    };

    // Actualiser la liste
    const rafraichir = () => {
        setRafraichissement(true);
        recharger();
    };

    // Ajouter un produit dans la base SQLite
    const ajouter = async () => {
        try {
            await insererProduit(
                `Nouveau produit ${Date.now() % 1000}`,
                "Maison",
                9.9,
                5,
            );
            recharger();
        } catch (e) {
            console.log(e);
            setErreur("Impossible d'ajouter le produit");
        }
    };

    // Charger la page suivante
    const chargerPlus = async () => {
        if (chargementPlus || produits.length >= total) return;
        const lecture = generation.current;
        setChargementPlus(true);
        try {
            const suite = await listerProduits({
                recherche,
                categorie,
                limite: TAILLE_PAGE,
                decalage: produits.length,
            });
            if (lecture !== generation.current) return;
            setProduits((actuels) => [...actuels, ...suite]);
        } catch (e) {
            console.log(e);
        } finally {
            setChargementPlus(false);
        }
    };

    const filtreActif = recherche.trim() !== "" || categorie !== null;

    return {
        produits,
        categories,
        recherche,
        setRecherche,
        categorie,
        setCategorie,
        chargement,
        rafraichissement,
        chargementPlus,
        erreur,
        total,
        filtreActif,
        reessayer,
        rafraichir,
        ajouter,
        chargerPlus,
    };
};
export default useProduits;
