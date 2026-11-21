import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    accueil: {
        flex: 1,
        paddingHorizontal: 15,
        paddingTop: 20,
        backgroundColor: "#F8FAFC",
    },

    // Barre de recherche
    barreRecherche: {
        flexDirection: "row",
        alignItems: "center",
        height: 52,
        paddingHorizontal: 15,
        marginBottom: 20,
        borderRadius: 14,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#E2E8F0",
    },

    champRecherche: {
        flex: 1,
        marginLeft: 10,
        color: "#1F2937",
        fontSize: 14,
    },

    // Catégories
    sectionCategories: {
        marginBottom: 20,
    },

    listeCategories: {
        flexDirection: "row",
        gap: 10,
        paddingRight: 15,
    },

    categorie: {
        paddingVertical: 10,
        paddingHorizontal: 18,
        borderRadius: 20,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#E2E8F0",
    },

    categorieActive: {
        backgroundColor: "#2563EB",
        borderColor: "#2563EB",
    },

    texteCategorie: {
        color: "#475569",
        fontSize: 13,
        fontWeight: "600",
    },

    texteCategorieActive: {
        color: "#FFFFFF",
    },

    // Bannière principale
    hero: {
        flexDirection: "row",
        alignItems: "center",
        padding: 18,
        borderRadius: 20,
        backgroundColor: "#1F3A5F",
        overflow: "hidden",
    },

    heroContenu: {
        flex: 1,
        zIndex: 2,
    },

    surtitre: {
        marginBottom: 10,
        color: "#93C5FD",
        fontSize: 9,
        fontWeight: "800",
        letterSpacing: 1.2,
    },

    titreHero: {
        marginBottom: 10,
        color: "#FFFFFF",
        fontSize: 20,
        lineHeight: 26,
        fontWeight: "800",
    },

    titreAccent: {
        color: "#93C5FD",
    },

    descriptionHero: {
        marginBottom: 14,
        color: "#DBEAFE",
        fontSize: 11,
        lineHeight: 17,
    },

    boutonCatalogue: {
        alignSelf: "flex-start",
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 9,
        backgroundColor: "#FFFFFF",
    },
    texteBoutonCatalogue: {
        color: "#1F3A5F",
        fontWeight: "700",
        fontSize: 11,
    },

    /* Illustration technologique */
    heroVisuel: {
        position: "relative",
        alignItems: "center",
        justifyContent: "center",
        width: 105,
        height: 150,
        marginLeft: 5,
    },

    cercle: {
        position: "absolute",
        width: 105,
        height: 105,
        borderWidth: 2,
        borderColor: "rgba(255,255,255,0.15)",
        borderRadius: 53,
        backgroundColor: "rgba(255,255,255,0.07)",
    },

    appareilPrincipal: {
        zIndex: 2,
        alignItems: "center",
        justifyContent: "center",
        width: 95,
        height: 85,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.3)",
        borderRadius: 13,
        backgroundColor: "rgba(255,255,255,0.15)",
    },
    iconePrincipale: {
        fontSize: 37,
    },

    texteAppareil: {
        marginTop: 4,
        color: "#FFFFFF",
        fontSize: 7,
        fontWeight: "600",
        letterSpacing: 1,
    },

    appareilSecondaire: {
        position: "absolute",
        zIndex: 3,
        top: 0,
        right: -3,
        alignItems: "center",
        justifyContent: "center",
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: "#FFFFFF",
    },

    appareilTertiaire: {
        position: "absolute",
        zIndex: 3,
        bottom: 0,
        left: -3,
        alignItems: "center",
        justifyContent: "center",
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: "#FFFFFF",
    },
    iconeSecondaire: {
        fontSize: 23,
    },

    // Section produits
    sectionProduits: {
        marginTop: 30,
        marginBottom: 20,
    },

    enteteProduits: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 16,
    },

    surtitreProduits: {
        color: "#2563EB",
        fontSize: 11,
        fontWeight: "800",
        letterSpacing: 1.5,
        marginBottom: 5,
    },

    titreProduits: {
        color: "#1F2937",
        fontSize: 23,
        fontWeight: "800",
    },

    sousTitreProduits: {
        color: "#64748B",
        fontSize: 13,
        marginTop: 5,
    },

    carteProduit: {
        width: 220,
        marginRight: 15,
        padding: 12,
        borderRadius: 16,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#E5E7EB",
    },

    imageProduit: {
        height: 145,
        borderRadius: 12,
        backgroundColor: "#F8FAFC",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 12,
    },

    photoProduit: {
        width: "100%",
        height: "100%",
    },

    categorieProduit: {
        color: "#64748B",
        fontSize: 11,
        marginBottom: 6,
    },

    nomProduit: {
        color: "#1F2937",
        fontSize: 15,
        fontWeight: "700",
        marginBottom: 8,
    },

    prixProduit: {
        color: "#15803D",
        fontSize: 18,
        fontWeight: "800",
        marginBottom: 8,
    },

    stockProduit: {
        fontSize: 12,
        marginBottom: 12,
    },

    boutonProduit: {
        backgroundColor: "#2563EB",
        paddingVertical: 11,
        borderRadius: 9,
        alignItems: "center",
    },

    texteBoutonProduit: {
        color: "#FFFFFF",
        fontSize: 13,
        fontWeight: "700",
    },

    stockDisponible: {
        color: "#15803D",
    },

    stockIndisponible: {
        color: "#DC2626",
    },
});
export default styles;
