import { useContext } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { UserContext } from "../context/UserContext";

const ProfilScreen = () => {
    const { utilisateur, onDeconnexion } = useContext(UserContext);

    if (!utilisateur) {
        return (
            <SafeAreaView style={styles.container}>
                <Text>Aucun utilisateur connecté.</Text>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.contenu}>
                {/* En-tête du profil */}
                <View style={styles.entete}>
                    <View style={styles.avatar}>
                        <Ionicons name="person" size={50} color="#2563EB" />
                    </View>

                    <Text style={styles.nom}>
                        {utilisateur.prenom} {utilisateur.nom}
                    </Text>

                    <Text style={styles.sousTitre}>Mon profil</Text>
                </View>

                {/* Informations personnelles */}
                <View style={styles.carte}>
                    <Text style={styles.titreSection}>
                        Informations personnelles
                    </Text>

                    <View style={styles.ligne}>
                        <Ionicons
                            name="person-outline"
                            size={22}
                            color="#2563EB"
                        />
                        <View>
                            <Text style={styles.label}>Prénom</Text>
                            <Text style={styles.valeur}>
                                {utilisateur.prenom || "Non renseigné"}
                            </Text>
                        </View>
                    </View>

                    <View style={styles.ligne}>
                        <Ionicons
                            name="person-outline"
                            size={22}
                            color="#2563EB"
                        />
                        <View>
                            <Text style={styles.label}>Nom</Text>
                            <Text style={styles.valeur}>
                                {utilisateur.nom || "Non renseigné"}
                            </Text>
                        </View>
                    </View>

                    <View style={styles.ligne}>
                        <Ionicons
                            name="mail-outline"
                            size={22}
                            color="#2563EB"
                        />
                        <View>
                            <Text style={styles.label}>Adresse e-mail</Text>
                            <Text style={styles.valeur}>
                                {utilisateur.email || "Non renseigné"}
                            </Text>
                        </View>
                    </View>

                    <View style={styles.ligne}>
                        <Ionicons
                            name="call-outline"
                            size={22}
                            color="#2563EB"
                        />
                        <View>
                            <Text style={styles.label}>Téléphone</Text>
                            <Text style={styles.valeur}>
                                {utilisateur.telephone || "Non renseigné"}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Bouton de déconnexion */}
                <Pressable
                    onPress={onDeconnexion}
                    style={({ pressed }) => [
                        styles.boutonDeconnexion,
                        pressed && styles.boutonPresse,
                    ]}
                >
                    <Ionicons
                        name="log-out-outline"
                        size={22}
                        color="#FFFFFF"
                    />
                    <Text style={styles.texteDeconnexion}>Se déconnecter</Text>
                </Pressable>
            </ScrollView>
        </SafeAreaView>
    );
};
export default ProfilScreen;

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
