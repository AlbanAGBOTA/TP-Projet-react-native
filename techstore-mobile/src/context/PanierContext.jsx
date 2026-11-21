
import { createContext, useContext, useState } from "react";

const PanierContext = createContext();

export const PanierProvider = ({ children }) => {
    const [panier, setPanier] = useState([]);

    // Ajouter un produit au panier
    const ajouterAuPanier = (produit) => {
        setPanier((ancienPanier) => {
            const produitExiste = ancienPanier.find(
                (item) => item.id === produit.id
            );

            if (produitExiste) {
                return ancienPanier.map((item) =>
                    item.id === produit.id
                        ? { ...item, quantite: item.quantite + 1 }
                        : item
                );
            }

            return [...ancienPanier, { ...produit, quantite: 1 }];
        });
    };

    // Augmenter la quantité
    const augmenterQuantite = (id) => {
        setPanier((ancienPanier) =>
            ancienPanier.map((item) =>
                item.id === id
                    ? { ...item, quantite: item.quantite + 1 }
                    : item
            )
        );
    };

    // Diminuer la quantité
    const diminuerQuantite = (id) => {
        setPanier((ancienPanier) =>
            ancienPanier
                .map((item) =>
                    item.id === id
                        ? { ...item, quantite: item.quantite - 1 }
                        : item
                )
                .filter((item) => item.quantite > 0)
        );
    };

    // Supprimer un produit
    const supprimerDuPanier = (id) => {
        setPanier((ancienPanier) =>
            ancienPanier.filter((item) => item.id !== id)
        );
    };

    // Vider le panier
    const viderPanier = () => {
        setPanier([]);
    };

    // Calculer le montant total
    const total = panier.reduce(
        (somme, item) => somme + Number(item.prix) * item.quantite,
        0
    );

    // Calculer le nombre total d'articles
    const nombreArticles = panier.reduce(
        (somme, item) => somme + item.quantite,
        0
    );

    return (
        <PanierContext.Provider
            value={{
                panier,
                total,
                nombreArticles,
                ajouterAuPanier,
                augmenterQuantite,
                diminuerQuantite,
                supprimerDuPanier,
                viderPanier,
            }}
        >
            {children}
        </PanierContext.Provider>
    );
};

// Hook personnalisé
export const usePanier = () => useContext(PanierContext);
