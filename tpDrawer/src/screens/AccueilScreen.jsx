import {
    View,
    Text,
    ScrollView,
    TextInput,
    ActivityIndicator,
    Image,
    Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import styles from "./accueilStyle";
import { useEffect, useState } from "react";

export const AccueilScreen = () => {
    const [produits, setProduits] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState("");

    useEffect(() => {
        const chargerProduits = async () => {
            try {
                const reponse = await fetch(
                    "http://192.168.1.54:3000/api/produits",
                );
                if (!reponse.ok) {
                    throw new Error("Impossible de récupérer les produits.");
                }
                const donnees = await reponse.json();
                setProduits(donnees.slice(0, 4));
            } catch (err) {
                console.error("Erreur de chargement :", err);
                setErreur(err.message);
            } finally {
                setChargement(false);
            }
        };
        chargerProduits();
    }, []);

    return (
        <SafeAreaView style={styles.accueil}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 20 }}
            >
                {/* Barre de recherche */}
                <View style={styles.barreRecherche}>
                    <Ionicons name="search-outline" size={21} color="#64748B" />

                    <TextInput
                        style={styles.champRecherche}
                        placeholder="Rechercher un produit..."
                        placeholderTextColor="#94A3B8"
                    />
                </View>

                {/* Catégories */}
                <View style={styles.sectionCategories}>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.listeCategories}
                    >
                        <View
                            style={[styles.categorie, styles.categorieActive]}
                        >
                            <Text
                                style={[
                                    styles.texteCategorie,
                                    styles.texteCategorieActive,
                                ]}
                            >
                                Tout
                            </Text>
                        </View>
                        <View style={styles.categorie}>
                            <Text style={styles.texteCategorie}>
                                Ordinateurs
                            </Text>
                        </View>
                        <View style={styles.categorie}>
                            <Text style={styles.texteCategorie}>
                                Téléphones
                            </Text>
                        </View>
                        <View style={styles.categorie}>
                            <Text style={styles.texteCategorie}>
                                Accessoires
                            </Text>
                        </View>

                        <View style={styles.categorie}>
                            <Text style={styles.texteCategorie}>
                                Périphériques
                            </Text>
                        </View>
                    </ScrollView>
                </View>

                {/* Bannière principale */}

                {/* Bannière principale */}
                <View style={styles.hero}>
                    <View style={styles.heroContenu}>
                        <Text style={styles.surtitre}>
                            BIENVENUE CHEZ TECHSTORE
                        </Text>

                        <Text style={styles.titreHero}>
                            Toute la technologie{"\n"}
                            <Text style={styles.titreAccent}>
                                à portée de main.
                            </Text>
                        </Text>

                        <Text style={styles.descriptionHero}>
                            Découvrez nos produits informatiques et accessoires
                            technologiques.
                        </Text>

                        <Pressable style={styles.boutonCatalogue}>
                            <Text style={styles.texteBoutonCatalogue}>
                                Découvrir nos produits
                            </Text>
                        </Pressable>
                    </View>

                    {/* Illustration compacte */}
                    <View style={styles.heroVisuel}>
                        <View style={styles.cercle} />

                        <View style={styles.appareilPrincipal}>
                            <Text style={styles.iconePrincipale}>💻</Text>
                            <Text style={styles.texteAppareil}>
                                TECHNOLOGIE
                            </Text>
                        </View>

                        <View style={styles.appareilSecondaire}>
                            <Text style={styles.iconeSecondaire}>🎧</Text>
                        </View>

                        <View style={styles.appareilTertiaire}>
                            <Text style={styles.iconeSecondaire}>📱</Text>
                        </View>
                    </View>
                </View>

                {/* Section des produits */}
                <View style={styles.sectionProduits}>
                    {/* En-tête de section */}
                    <View style={styles.enteteProduits}>
                        <View>
                            <Text style={styles.surtitreProduits}>
                                NOTRE SÉLECTION
                            </Text>

                            <Text style={styles.titreProduits}>
                                Nos produits
                            </Text>

                            <Text style={styles.sousTitreProduits}>
                                Découvrez nos produits disponibles.
                            </Text>
                        </View>
                    </View>

                    {/* Gestion du chargement */}
                    {chargement && (
                        <ActivityIndicator size="large" color="#2563EB" />
                    )}

                    {/* Gestion des erreurs */}
                    {!!erreur && (
                        <Text style={{ color: "#DC2626" }}>{erreur}</Text>
                    )}

                    {/* Liste horizontale des produits */}
                    {!chargement && !erreur && (
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                        >
                            {produits.map((produit) => {
                                const imageValide =
                                    produit.image_url &&
                                    (produit.image_url.startsWith("/") ||
                                        produit.image_url.startsWith("http"));

                                return (
                                    <View
                                        key={produit.id}
                                        style={styles.carteProduit}
                                    >
                                        {/* Image du produit */}
                                        <View style={styles.imageProduit}>
                                            <Image
                                                source={
                                                    imageValide
                                                        ? {
                                                              uri: produit.image_url.startsWith(
                                                                  "/",
                                                              )
                                                                  ? `http://192.168.1.54:3000${produit.image_url}`
                                                                  : produit.image_url,
                                                          }
                                                        : require("../../assets/images/produit-par-defaut.png")
                                                }
                                                style={styles.photoProduit}
                                                resizeMode="contain"
                                            />
                                        </View>

                                        {/* Informations du produit */}
                                        <Text style={styles.categorieProduit}>
                                            {produit.categorie ||
                                                "Accessoire informatique"}
                                        </Text>

                                        <Text
                                            style={styles.nomProduit}
                                            numberOfLines={1}
                                        >
                                            {produit.nom}
                                        </Text>

                                        <Text style={styles.prixProduit}>
                                            {Number(
                                                produit.prix,
                                            ).toLocaleString("fr-FR", {
                                                style: "currency",
                                                currency: "EUR",
                                            })}
                                        </Text>

                                        <Text
                                            style={[
                                                styles.stockProduit,
                                                produit.stock > 0
                                                    ? styles.stockDisponible
                                                    : styles.stockIndisponible,
                                            ]}
                                        >
                                            {produit.stock > 0
                                                ? "En stock"
                                                : "Indisponible"}
                                        </Text>

                                        {/* Bouton découvrir */}
                                        <Pressable
                                            Pressable
                                            style={styles.boutonProduit}
                                        >
                                            <Text
                                                style={
                                                    styles.texteBoutonProduit
                                                }
                                            >
                                                Découvrir
                                            </Text>
                                        </Pressable>
                                    </View>
                                );
                            })}
                        </ScrollView>
                    )}

                    {!chargement && !erreur && produits.length === 0 && (
                        <Text style={{ color: "#64748B" }}>
                            Aucun produit disponible pour le moment.
                        </Text>
                    )}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};
export default AccueilScreen;
