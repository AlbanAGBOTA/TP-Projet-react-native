import { useContext, useCallback, useMemo } from "react";
import {
    View,
    Text,
    TextInput,
    FlatList,
    Pressable,
    ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { UserContext } from "../context/UserContext";
import { usePanier } from "../context/PanierContext";
import useProduits from "../hooks/useProduits";
import CarteProduit from "../components/CarteProduit";
import styles from "./ProduitsStyles";

const Separateur = () => <View style={styles.separateur} />;

export const ProduitsScreen = () => {
    // 1. Hooks de contexte
    const { utilisateur } = useContext(UserContext);
    const { ajouterAuPanier } = usePanier();

    // 2. Hook personnalisé pour la gestion des produits
    const {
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
    } = useProduits();

    // 3. useCallback : mémoriser les fonctions de gestion
    const gererRecherche = useCallback(
        (texte) => {
            setRecherche(texte);
        },
        [setRecherche],
    );

    const gererCategorie = useCallback(
        (cat) => {
            setCategorie(cat);
        },
        [setCategorie],
    );

    const gererAjoutPanier = useCallback(
        (produit) => {
            ajouterAuPanier(produit);
        },
        [ajouterAuPanier],
    );

    // 4. useMemo : mémoriser les informations calculées
    const compteurProduits = useMemo(() => {
        return `${produits.length} sur ${total} produit(s)`;
    }, [produits.length, total]);

    // 5. useMemo : mémoriser les propriétés de la liste
    // Correspondance entre les anciennes catégories et les nouveaux labels
    const correspondanceCategories = {
        Informatique: "Ordinateur",
        Livres: "Téléphone",
        Maison: "Accessoire",
        Sport: "Audio",
    };

    // Transformation des catégories pour l'affichage
    const listeCategories = useMemo(() => {
        return [null, ...categories.filter((c) => c !== null)];
    }, [categories]);
    // 6. Gestion du chargement initial
    if (chargement) {
        return (
            <SafeAreaView style={[styles.ecran, styles.centre]}>
                <ActivityIndicator size="large" color="#2563EB" />
            </SafeAreaView>
        );
    }

    // 7. Gestion des erreurs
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

    return (
        <SafeAreaView style={styles.ecran} edges={["top"]}>
            {/* 1. En-tête fixe */}
            <View style={styles.fixe}>
                <View style={styles.ligneTitre}>
                    <View>
                        <Text style={styles.titre}>Catalogue</Text>
                        <Text style={styles.bonjour}>
                            Bonjour,{" "}
                            <Text style={styles.nomUtilisateur}>
                                {utilisateur?.prenom ?? "Client"}
                            </Text>
                        </Text>
                    </View>
                </View>

                {/* Barre de recherche */}
                <TextInput
                    style={styles.champRecherche}
                    placeholder="Rechercher un produit..."
                    placeholderTextColor="#9CA3AF"
                    autoCorrect={false}
                    value={recherche}
                    onChangeText={gererRecherche}
                />
            </View>

            {/* 2. Filtres par catégorie */}
            <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={listeCategories}
                extraData={categorie}
                keyExtractor={(c) => c ?? "toutes"}
                style={styles.listePuces}
                contentContainerStyle={styles.puces}
                keyboardShouldPersistTaps="handled"
                renderItem={({ item: c }) => (
                    <Pressable
                        onPress={() => gererCategorie(c)}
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
                            {c === null
                                ? "Toutes"
                                : (correspondanceCategories[c] ?? c)}
                        </Text>
                    </Pressable>
                )}
            />

            {/* 3. Liste principale des produits */}
            <FlatList
                data={produits}
                keyExtractor={(item) => String(item.id)}
                renderItem={({ item }) => (
                    <CarteProduit
                        produit={item}
                        ajouterAuPanier={gererAjoutPanier}
                    />
                )}
                ItemSeparatorComponent={Separateur}
                onEndReached={chargerPlus}
                onEndReachedThreshold={0.5}
                ListHeaderComponent={
                    <View style={styles.entete}>
                        <View style={styles.infoCompteur}>
                            <Text style={styles.sousTitre}>
                                Affichage de{" "}
                                <Text style={styles.bold}>
                                    {compteurProduits}
                                </Text>
                            </Text>
                        </View>

                        {/* Ajout d'un produit */}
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

                ListEmptyComponent={
                    <View style={styles.centreVide}>
                        <Text style={styles.vide}>
                            {filtreActif
                                ? "Aucun produit ne correspond à votre recherche."
                                : "Aucun produit à afficher pour le moment."}
                        </Text>
                    </View>
                }

                ListFooterComponent={
                    chargementPlus ? (
                        <ActivityIndicator
                            style={styles.pied}
                            color="#2563EB"
                        />
                    ) : null
                }
                refreshing={rafraichissement}
                onRefresh={rafraichir}
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={styles.liste}
            />
        </SafeAreaView>
    );
};
export default ProduitsScreen;
