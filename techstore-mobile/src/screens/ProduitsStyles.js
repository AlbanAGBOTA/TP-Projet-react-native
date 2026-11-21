// Étape 2.1 : le fichier de styles
// Étape 3.1 : les nouveaux styles
import { StyleSheet } from "react-native";
export default StyleSheet.create({
    ecran: { flex: 1, backgroundColor: "#F3F4F6" },
    centre: { justifyContent: "center", alignItems: "center", padding: 24 },
    messageErreur: {
        color: "#B91C1C",
        fontSize: 16,
        textAlign: "center",
        marginBottom: 16,
    },
    bouton: {
        backgroundColor: "#2563EB",
        borderRadius: 10,
        paddingVertical: 12,
        paddingHorizontal: 24,
    },
    boutonPresse: { opacity: 0.7 },
    boutonTexte: { color: "#fff", fontSize: 16, fontWeight: "600" },
    liste: { paddingHorizontal: 16, paddingBottom: 24 },
    entete: { paddingVertical: 16 },
    titre: { fontSize: 24, fontWeight: "700" },
    sousTitre: { fontSize: 14, color: "#6B7280", marginTop: 4 },
    separateur: { height: 10 },
    vide: {
        textAlign: "center",
        color: "#6B7280",
        fontSize: 16,
        marginTop: 40,
    },
    carte: {
        backgroundColor: "#fff",
        borderRadius: 12,
        padding: 14,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    carteGauche: {
        flex: 1,
        paddingRight: 12,
    },
    nom: {
        fontSize: 16,
        fontWeight: "600",
    },
    categorie: {
        fontSize: 13,
        color: "#6B7280",
        marginTop: 2,
    },
    prix: {
        fontSize: 17,
        fontWeight: "700",
        color: "#2563EB",
    },
    stock: {
        fontSize: 12,
        color: "#047857",
        marginTop: 4,
        textAlign: "right",
    },
    rupture: { color: "#B91C1C" },
    // Étape 4.3 : un bouton pour ajouter un produit
    boutonAjout: {
        alignSelf: "flex-start",
        marginTop: 12,
        paddingVertical: 10,
    },
    // Étape 5.3 : la recherche et les boutons de catégorie
    fixe: {
        paddingHorizontal: 16,
        paddingTop: 16,
    },

    champRecherche: {
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#D1D5DB",
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 16,
        marginTop: 12,
    },

    // Étape 5.3 : la recherche et les boutons de catégorie
    listePuces: {
        flexGrow: 0,
    },
    puces: {
        paddingHorizontal: 16,
        paddingVertical: 14,
        alignItems: "center",
    },

    puce: {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#CBD5E1",
        borderRadius: 24,
        paddingVertical: 9,
        paddingHorizontal: 18,
        marginRight: 10,
        minHeight: 40,
        justifyContent: "center",
    },
    puceActive: {
        backgroundColor: "#2563EB",
        borderColor: "#2563EB",
    },
    puceTexte: {
        fontSize: 15,
        color: "#1F2937",
        fontWeight: "500",
    },

    puceTexteActive: {
        color: "#FFFFFF",
        fontWeight: "700",
    },

    // Étape 6.3 : charger la suite avec onEndReached
    pied: { paddingVertical: 16 },

    // Étape 7.1 : l'utilisateur et la déconnexion dans l'écran des produits
    ligneTitre: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
    },
    lienDeconnexion: {
        color: "#2563EB",
        fontSize: 14,
        fontWeight: "600",
        paddingTop: 8,
    },
    bonjour: { fontSize: 14, color: "#374151", marginTop: 4 },

    boutonPanier: {
        backgroundColor: "#2563EB",
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 6,
        marginTop: 8,
        alignItems: "center",
    },

    // Pour les produits indisponibles, si tu souhaites
    // personnaliser leur apparence :
    boutonPanierDesactive: {
        backgroundColor: "#9CA3AF",
    },
});
