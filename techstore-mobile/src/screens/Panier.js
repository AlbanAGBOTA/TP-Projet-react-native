import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F6FA",
        padding: 15,
    },
    titre: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 5,
        color: "#222",
    },
    compteur: {
        color: "#777",
        marginBottom: 15,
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

    // Styles du modal
    modalFond: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    modalContenu: {
        width: "100%",
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 25,
        alignItems: "center",
    },
    modalTitre: {
        fontSize: 21,
        fontWeight: "bold",
        color: "#222",
        marginTop: 15,
        marginBottom: 10,
    },
    modalMessage: {
        fontSize: 15,
        color: "#666",
        textAlign: "center",
        lineHeight: 22,
        marginBottom: 25,
    },
    modalActions: {
        flexDirection: "row",
        gap: 12,
        width: "100%",
    },
    boutonAnnuler: {
        flex: 1,
        padding: 13,
        borderRadius: 8,
        backgroundColor: "#E5E7EB",
        alignItems: "center",
    },
    annulerTexte: {
        color: "#333",
        fontWeight: "bold",
    },
    boutonConfirmer: {
        flex: 1,
        padding: 13,
        borderRadius: 8,
        backgroundColor: "#DC2626",
        alignItems: "center",
    },
    boutonCompris: {
        width: "100%",
        padding: 13,
        borderRadius: 8,
        backgroundColor: "#2563EB",
        alignItems: "center",
    },
    confirmerTexte: {
        color: "#fff",
        fontWeight: "bold",
    },
});

export default styles;
