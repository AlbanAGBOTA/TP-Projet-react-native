import { useState, useCallback, useMemo } from "react";
import styles from "./Panier";
import {
    View,
    Text,
    FlatList,
    Image,
    Pressable,
    StyleSheet,
    Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { usePanier } from "../context/PanierContext";

const Panier = () => {
    // 1. usePanier : récupération des données et fonctions du contexte
    const {
        panier,
        total,
        augmenterQuantite,
        diminuerQuantite,
        supprimerDuPanier,
        viderPanier,
    } = usePanier();

    // 2. useState : contrôle de l'affichage du modal
    // null = modal fermé
    // "vider" = confirmation de suppression
    // "commande" = information sur la commande
    const [typeModal, setTypeModal] = useState(null);

    // 3. useMemo : calcul du nombre total d'articles
    const nombreArticles = useMemo(() => {
        return panier.reduce((somme, item) => somme + item.quantite, 0);
    }, [panier]);

    // 4. useMemo : formatage du montant total
    const totalFormate = useMemo(() => {
        return total.toFixed(2);
    }, [total]);

    // 5. useCallback : ouverture du modal
    const ouvrirModal = useCallback((type) => {
        setTypeModal(type);
    }, []);

    // 6. useCallback : fermeture du modal
    const fermerModal = useCallback(() => {
        setTypeModal(null);
    }, []);

    // 7. useCallback : confirmation de l'action
    const confirmerAction = useCallback(() => {
        if (typeModal === "vider") {
            viderPanier();
        }

        setTypeModal(null);
    }, [typeModal, viderPanier]);

    // 8. useCallback : affichage d'un produit
    const renderProduit = useCallback(
        ({ item }) => (
            <View style={styles.produit}>
                {/* Image du produit */}
                {item.image_url ? (
                    <Image
                        source={{ uri: item.image_url }}
                        style={styles.image}
                    />
                ) : (
                    <View style={styles.imagePlaceholder}>
                        <Ionicons name="image-outline" size={30} color="#999" />
                    </View>
                )}

                {/* Informations du produit */}
                <View style={styles.infos}>
                    <Text style={styles.nom}>{item.nom}</Text>

                    <Text style={styles.prix}>
                        {Number(item.prix).toFixed(2)} €
                    </Text>

                    {/* Gestion de la quantité */}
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

                {/* Actions sur le produit */}
                <View style={styles.actions}>
                    <Text style={styles.sousTotal}>
                        {(Number(item.prix) * item.quantite).toFixed(2)} €
                    </Text>

                    <Pressable onPress={() => supprimerDuPanier(item.id)}>
                        <Ionicons name="trash-outline" size={23} color="red" />
                    </Pressable>
                </View>
            </View>
        ),
        [diminuerQuantite, augmenterQuantite, supprimerDuPanier],
    );

    return (
        <View style={styles.container}>
            <Text style={styles.titre}>Mon panier</Text>

            {/* Nombre d'articles */}
            <Text style={styles.compteur}>{nombreArticles} article(s)</Text>

            {panier.length === 0 ? (
                // Panier vide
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
                    {/* Liste des produits */}
                    <FlatList
                        data={panier}
                        renderItem={renderProduit}
                        keyExtractor={(item) => String(item.id)}
                        contentContainerStyle={styles.liste}
                    />

                    {/* Pied du panier */}
                    <View style={styles.footer}>
                        <Pressable
                            onPress={() => ouvrirModal("vider")}
                            style={styles.vider}
                        >
                            <Text style={styles.viderTexte}>
                                Vider le panier
                            </Text>
                        </Pressable>
                        <View style={styles.total}>
                            <Text style={styles.totalLabel}>
                                Total à payer :
                            </Text>
                            <Text style={styles.totalPrix}>
                                {totalFormate} €
                            </Text>
                        </View>

                        <Pressable
                            onPress={() => ouvrirModal("commande")}
                            style={styles.commander}
                        >
                            <Text style={styles.commanderTexte}>
                                Passer la commande
                            </Text>
                        </Pressable>
                    </View>
                </>
            )}

            {/* Modal */}
            <Modal
                visible={typeModal !== null}
                transparent={true}
                animationType="fade"
                onRequestClose={fermerModal}
            >
                <View style={styles.modalFond}>
                    <View style={styles.modalContenu}>
                        {/* Icône du modal */}
                        <Ionicons
                            name={
                                typeModal === "vider"
                                    ? "warning-outline"
                                    : "information-circle-outline"
                            }
                            size={55}
                            color={
                                typeModal === "vider" ? "#DC2626" : "#2563EB"
                            }
                        />

                        {/* Titre */}
                        <Text style={styles.modalTitre}>
                            {typeModal === "vider"
                                ? "Vider le panier ?"
                                : "Passer la commande"}
                        </Text>
                        {/* Message */}
                        <Text style={styles.modalMessage}>
                            {typeModal === "vider"
                                ? "Voulez-vous vraiment supprimer tous les produits de votre panier ? Cette action est irréversible."
                                : "La fonctionnalité de commande n'est pas encore disponible. Elle sera ajoutée prochainement."}
                        </Text>

                        {/* Boutons */}
                        {typeModal === "vider" ? (
                            <View style={styles.modalActions}>
                                <Pressable
                                    onPress={fermerModal}
                                    style={styles.boutonAnnuler}
                                >
                                    <Text style={styles.annulerTexte}>
                                        Annuler
                                    </Text>
                                </Pressable>

                                <Pressable
                                    onPress={confirmerAction}
                                    style={styles.boutonConfirmer}
                                >
                                    <Text style={styles.confirmerTexte}>
                                        Confirmer
                                    </Text>
                                </Pressable>
                            </View>
                        ) : (
                            <Pressable
                                onPress={fermerModal}
                                style={styles.boutonCompris}
                            >
                                <Text style={styles.confirmerTexte}>
                                    Compris
                                </Text>
                            </Pressable>
                        )}
                    </View>
                </View>
            </Modal>
        </View>
    );
};
export default Panier;
