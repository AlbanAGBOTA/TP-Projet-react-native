import { usePanier } from "../context/PanierContext";

import {
    View,
    Text,
    FlatList,
    Image,
    Pressable,
    StyleSheet,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
const Panier = () => {
    const {
        panier,
        total,
        augmenterQuantite,
        diminuerQuantite,
        supprimerDuPanier,
        viderPanier,
    } = usePanier();

    const renderProduit = ({ item }) => (
        <View style={styles.produit}>
            {item.image_url ? (
                <Image source={{ uri: item.image_url }} style={styles.image} />
            ) : (
                <View style={styles.imagePlaceholder}>
                    <Ionicons name="image-outline" size={30} color="#999" />
                </View>
            )}

            <View style={styles.infos}>
                <Text style={styles.nom}>{item.nom}</Text>

                <Text style={styles.prix}>
                    {Number(item.prix).toFixed(2)} €
                </Text>

                <View style={styles.quantite}>
                    <Pressable
                        onPress={() => diminuerQuantite(item.id)}
                        style={styles.boutonQuantite}
                    >
                        <Ionicons name="remove" size={20} color="#fff" />
                    </Pressable>

                    <Text style={styles.nombre}>{item.quantite}</Text>

                    <Pressable
                        onPress={() => augmenterQuantite(item.id)}
                        style={styles.boutonQuantite}
                    >
                        <Ionicons name="add" size={20} color="#fff" />
                    </Pressable>
                </View>
            </View>

            <View style={styles.actions}>
                <Text style={styles.sousTotal}>
                    {(Number(item.prix) * item.quantite).toFixed(2)} €
                </Text>

                <Pressable onPress={() => supprimerDuPanier(item.id)}>
                    <Ionicons name="trash-outline" size={23} color="red" />
                </Pressable>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.titre}>Mon panier</Text>

            {panier.length === 0 ? (
                <View style={styles.vide}>
                    <Ionicons name="cart-outline" size={70} color="#999" />

                    <Text style={styles.messageVide}>
                        Votre panier est vide.
                    </Text>

                    <Text style={styles.description}>
                        Découvrez nos produits et ajoutez-les à votre panier.
                    </Text>
                </View>
            ) : (
                <>
                    <FlatList
                        data={panier}
                        renderItem={renderProduit}
                        keyExtractor={(item) => String(item.id)}
                        contentContainerStyle={styles.liste}
                    />

                    <View style={styles.footer}>
                        <Pressable onPress={viderPanier} style={styles.vider}>
                            <Text style={styles.viderTexte}>
                                Vider le panier
                            </Text>
                        </Pressable>

                        <View style={styles.total}>
                            <Text style={styles.totalLabel}>
                                Total à payer :
                            </Text>

                            <Text style={styles.totalPrix}>
                                {total.toFixed(2)} €
                            </Text>
                        </View>

                        <Pressable style={styles.commander}>
                            <Text style={styles.commanderTexte}>
                                Passer la commande
                            </Text>
                        </Pressable>
                    </View>
                </>
            )}
        </View>
    );
};

export default Panier;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F6FA",
        padding: 15,
    },
    titre: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
        color: "#222",
    },
    liste: {
        paddingBottom: 15,
    },
    produit: {
        flexDirection: "row",
        backgroundColor: "#fff",
        padding: 12,
        borderRadius: 12,
        marginBottom: 12,
        alignItems: "center",
    },
    image: {
        width: 75,
        height: 75,
        borderRadius: 8,
        resizeMode: "cover",
    },
    imagePlaceholder: {
        width: 75,
        height: 75,
        borderRadius: 8,
        backgroundColor: "#eee",
        alignItems: "center",
        justifyContent: "center",
    },
    infos: {
        flex: 1,
        marginLeft: 12,
    },
    nom: {
        fontSize: 15,
        fontWeight: "bold",
        color: "#222",
    },
    prix: {
        fontSize: 14,
        color: "#666",
        marginVertical: 5,
    },
    quantite: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    boutonQuantite: {
        backgroundColor: "#2563EB",
        padding: 5,
        borderRadius: 6,
    },
    nombre: {
        fontSize: 16,
        fontWeight: "bold",
    },
    actions: {
        alignItems: "center",
        justifyContent: "space-between",
        height: 65,
    },
    sousTotal: {
        fontWeight: "bold",
        color: "#222",
    },
    vide: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    messageVide: {
        fontSize: 19,
        fontWeight: "bold",
        marginTop: 15,
    },
    description: {
        color: "#777",
        textAlign: "center",
        marginTop: 8,
    },
    footer: {
        backgroundColor: "#fff",
        padding: 15,
        borderRadius: 12,
        marginBottom: 10,
    },
    vider: {
        alignSelf: "flex-end",
        marginBottom: 15,
    },
    viderTexte: {
        color: "red",
        fontWeight: "600",
    },
    total: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 15,
    },
    totalLabel: {
        fontSize: 17,
        fontWeight: "bold",
    },
    totalPrix: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#2563EB",
    },
    commander: {
        backgroundColor: "#2563EB",
        padding: 15,
        borderRadius: 8,
        alignItems: "center",
    },
    commanderTexte: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
});
