// --------------------------------------------------------------------------------------
//  Étape 2.2 : l'écran des produits
// ------------------------------------------------------------------------------------

import { useState, useEffect, useRef } from "react";
import {
    View,
    Text,
    TextInput,
    FlatList,
    Pressable,
    ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./ProduitsStyles";
import {
    initDb,
    listerProduits,
    listerCategories,
    insererProduit,
    compterProduits,
} from "../database";
const formaterPrix = (prix) => prix.toFixed(2).replace(".", ",") + " €";
import { useContext } from "react";
import { UserContext } from "../UserContext";
import { usePanier } from "../context/PanierContext";

// Étape 3.3 : la carte produit
const CarteProduit = ({ produit }) => (
    <View style={styles.carte}>
        <View style={styles.carteGauche}>
            <Text style={styles.nom}>{produit.nom}</Text>
            <Text style={styles.categorie}>{produit.categorie}</Text>
        </View>
        <View>
            <Text style={styles.prix}>{formaterPrix(produit.prix)}</Text>
            <Text style={[styles.stock, produit.stock === 0 && styles.rupture]}>
                {produit.stock === 0
                    ? "En rupture"
                    : `Stock : ${produit.stock}`}
            </Text>
            <Pressable
                onPress={() => ajouterAuPanier(produit)}
                style={styles.boutonPanier}
            >
                <Text style={styles.boutonTexte}>Ajouter au panier</Text>
            </Pressable>
        </View>
    </View>
);
const TAILLE_PAGE = 10;
const Separateur = () => <View style={styles.separateur} />;
export const ProduitsScreen = () => {
    const { utilisateur, onDeconnexion } = useContext(UserContext);

    const [produits, setProduits] = useState([]);
    const [categories, setCategories] = useState([]);
    const [recherche, setRecherche] = useState("");
    const [categorie, setCategorie] = useState(null);
    const [version, setVersion] = useState(0);
    const [chargement, setChargement] = useState(true);
    const [rafraichissement, setRafraichissement] = useState(false);
    const [erreur, setErreur] = useState(null);
    const [total, setTotal] = useState(0);
    const [chargementPlus, setChargementPlus] = useState(false);
    const generation = useRef(0);

    const { ajouterAuPanier } = usePanier();

    // Étape 5.2 : un seul endroit où l'on lit la base
    // Les catégories : lues une seule fois
    useEffect(() => {
        initDb()
            .then(listerCategories)
            .then((liste) => setCategories([null, ...liste]))
            .catch(console.log);
    }, []);

    // Les produits : relus dès qu'une dépendance change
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
                if (actuel) setErreur("Impossible de charger les produits");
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

    const recharger = () => setVersion((v) => v + 1);

    // Étape 5.2 : un seul endroit où l'on lit la base
    // étape 3.2 : charger avec trois états
    const reessayer = () => {
        setChargement(true);
        recharger();
    };

    // Étape 5.2 : un seul endroit où l'on lit la base
    // Étape 4.2 : tirer pour rafraîchir
    const rafraichir = () => {
        setRafraichissement(true);
        recharger();
    };

    // Étape 5.2 : un seul endroit où l'on lit la base
    // Étape 4.3 : un bouton pour ajouter un produit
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
    if (chargement) {
        return (
            <SafeAreaView style={[styles.ecran, styles.centre]}>
                <ActivityIndicator size="large" color="#2563EB" />
            </SafeAreaView>
        );
    }
    if (erreur) {
        return (
            <SafeAreaView style={[styles.ecran, styles.centre]}>
                <Text style={styles.messageErreur}>{erreur}</Text>
                <Pressable
                    onPress={reessayer}
                    style={({ pressed }) => [
                        styles.bouton,
                        pressed && styles.boutonPresse,
                    ]}
                >
                    <Text style={styles.boutonTexte}>Réessayer</Text>
                </Pressable>
            </SafeAreaView>
        );
    }
    // Étape 5.4 : le message de liste vide adapté
    const filtreActif = recherche.trim() !== "" || categorie !== null;

    // Étape 6.3 : charger la suite avec onEndReached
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
            // Un rechargement a eu lieu pendant la lecture : cette page est périmée
            if (lecture !== generation.current) return;
            setProduits((actuels) => [...actuels, ...suite]);
        } catch (e) {
            console.log(e);
        } finally {
            setChargementPlus(false);
        }
    };

    return (
        <SafeAreaView style={styles.ecran}>
            <View style={styles.fixe}>
                <View style={styles.ligneTitre}>
                    <View>
                        <Text style={styles.titre}>Produits</Text>
                        <Text style={styles.sousTitre}>
                            {produits.length} / {total} produit(s)
                        </Text>
                    </View>
                    <Pressable onPress={onDeconnexion}>
                        <Text style={styles.lienDeconnexion}>
                            Se déconnecter
                        </Text>
                    </Pressable>
                </View>
                {/* <Text style={styles.bonjour}>
                    Connecté : {utilisateur.prenom} {utilisateur.nom}
                </Text> */}
                <Text style={styles.bonjour}>
                    Connecté : {utilisateur?.prenom ?? ""}{" "}
                    {utilisateur?.nom ?? ""}
                </Text>
                <TextInput
                    style={styles.champRecherche}
                    placeholder="Rechercher un produit"
                    placeholderTextColor="#9CA3AF"
                    autoCorrect={false}
                    value={recherche}
                    onChangeText={setRecherche}
                />
            </View>
            <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={categories}
                extraData={categorie}
                keyExtractor={(c) => c ?? "toutes"}
                style={styles.listePuces}
                contentContainerStyle={styles.puces}
                keyboardShouldPersistTaps="handled"
                renderItem={({ item: c }) => (
                    <Pressable
                        onPress={() => setCategorie(c)}
                        style={[
                            styles.puce,
                            categorie === c && styles.puceActive,
                        ]}
                    >
                        <Text
                            style={[
                                styles.puceTexte,
                                categorie === c && styles.puceTexteActive,
                            ]}
                        >
                            {c ?? "Toutes"}
                        </Text>
                    </Pressable>
                )}
            />
            <FlatList
                data={produits}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => (
                    <CarteProduit
                        produit={item}
                        ajouterAuPanier={ajouterAuPanier}
                    />
                )}
                onEndReached={chargerPlus}
                onEndReachedThreshold={0.5}
                ListFooterComponent={
                    chargementPlus ? (
                        <ActivityIndicator
                            style={styles.pied}
                            color="#2563EB"
                        />
                    ) : null
                }

                ItemSeparatorComponent={Separateur}
                ListHeaderComponent={
                    <View style={styles.entete}>
                        <Text style={styles.titre}>Produits</Text>
                        {/* Étape 6.3 : charger la suite avec onEndReached */}
                        <Text style={styles.sousTitre}>
                            {produits.length} / {total} produit(s)
                        </Text>
                        <Pressable
                            onPress={ajouter}
                            style={({ pressed }) => [
                                styles.bouton,
                                styles.boutonAjout,
                                pressed && styles.boutonPresse,
                            ]}
                        >
                            <Text style={styles.boutonTexte}>
                                + Ajouter un produit
                            </Text>
                        </Pressable>
                    </View>
                }

                // Étape 5.4 : le message de liste vide adapté
                ListEmptyComponent={
                    <Text style={styles.vide}>
                        {filtreActif
                            ? "Aucun produit ne correspond"
                            : "Aucun produit à afficher"}
                    </Text>
                }
                refreshing={rafraichissement}
                onRefresh={rafraichir}
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={styles.liste}
            />
        </SafeAreaView>
    );
};
