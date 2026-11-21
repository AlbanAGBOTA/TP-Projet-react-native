import { StyleSheet } from "react-native";
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F3F4F6",
    },
    contenu: {
        padding: 20,
        flexGrow: 1,
    },
    entete: {
        alignItems: "center",
        marginVertical: 25,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: "#DBEAFE",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 15,
    },
    nom: {
        fontSize: 23,
        fontWeight: "bold",
        color: "#111827",
    },
    sousTitre: {
        color: "#6B7280",
        marginTop: 5,
    },
    carte: {
        backgroundColor: "#FFFFFF",
        padding: 20,
        borderRadius: 12,
    },
    titreSection: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 20,
        color: "#111827",
    },
    ligne: {
        flexDirection: "row",
        alignItems: "center",
        gap: 15,
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: "#E5E7EB",
    },
    label: {
        fontSize: 13,
        color: "#6B7280",
    },
    valeur: {
        fontSize: 16,
        fontWeight: "500",
        color: "#111827",
        marginTop: 4,
    },
    boutonDeconnexion: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        backgroundColor: "#DC2626",
        padding: 15,
        borderRadius: 10,
        marginTop: 30,
        marginBottom: 20,
    },
    texteDeconnexion: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "bold",
    },
    boutonPresse: {
        opacity: 0.7,
    },
});
