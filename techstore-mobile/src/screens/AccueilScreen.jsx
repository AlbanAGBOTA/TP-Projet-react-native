import { useContext } from "react";
import {
    View,
    Text,
    TextInput,
    Pressable,
    ScrollView,
    Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { UserContext } from "../context/UserContext";
import styles from "./AccueilStyles";

const categories = [
    { id: "1", nom: "Téléphones", icon: "phone-portrait-outline" },
    { id: "2", nom: "Ordinateurs", icon: "laptop-outline" },
    { id: "3", nom: "Accessoires", icon: "headset-outline" },
    { id: "4", nom: "Audio", icon: "headphones-outline" },
];

const AccueilScreen = ({ navigation }) => {
    const contexte = useContext(UserContext);
    const utilisateur = contexte?.utilisateur;

    return (
        <SafeAreaView style={styles.container} edges={["top"]}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* En-tête */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.salutation}>Bonjour,</Text>
                        <Text style={styles.nomUtilisateur}>
                            {utilisateur?.prenom || "Bienvenue"} 👋
                        </Text>
                    </View>

                    <Pressable style={styles.notification}>
                        <Ionicons
                            name="notifications-outline"
                            size={24}
                            color="#172554"
                        />
                        <View style={styles.notificationBadge} />
                    </Pressable>
                </View>

                {/* Recherche */}
                <Pressable
                    style={styles.searchBar}
                    onPress={() =>
                        navigation.navigate("TechStore", {
                            screen: "Catalogue",
                        })
                    }
                >
                    <Ionicons name="search-outline" size={21} color="#64748B" />
                    <Text style={styles.searchPlaceholder}>
                        Rechercher un produit...
                    </Text>
                    <Ionicons
                        name="options-outline"
                        size={21}
                        color="#64748B"
                    />
                </Pressable>

                {/* Bannière promotionnelle */}
                <View style={styles.banner}>
                    <View style={styles.bannerContent}>
                        <Text style={styles.bannerLabel}>TECHSTORE</Text>
                        <Text style={styles.bannerTitle}>
                            La technologie{"\n"}à portée de main.
                        </Text>
                        <Text style={styles.bannerDescription}>
                            Découvrez nos produits et équipez-vous au meilleur
                            prix.
                        </Text>

                        <Pressable
                            style={styles.bannerButton}
                            onPress={() =>
                                navigation.navigate("TechStore", {
                                    screen: "Catalogue",
                                })
                            }
                        >
                            <Text style={styles.bannerButtonText}>
                                Découvrir
                            </Text>
                            <Ionicons
                                name="arrow-forward"
                                size={16}
                                color="#172554"
                            />
                        </Pressable>
                    </View>

                    <Ionicons
                        name="phone-portrait"
                        size={105}
                        color="#FFFFFF"
                        style={styles.bannerIcon}
                    />
                </View>

                {/* Catégories */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Nos catégories</Text>
                    <Pressable
                        onPress={() =>
                            navigation.navigate("TechStore", {
                                screen: "Catalogue",
                            })
                        }
                    >
                        <Text style={styles.seeAll}>Voir tout</Text>
                    </Pressable>
                </View>

                <View style={styles.categories}>
                    {categories.map((categorie) => (
                        <Pressable
                            key={categorie.id}
                            style={styles.categoryItem}
                            onPress={() => navigation.navigate("Produits")}
                        >
                            <View style={styles.categoryIcon}>
                                <Ionicons
                                    name={categorie.icon}
                                    size={25}
                                    color="#2563EB"
                                />
                            </View>
                            <Text style={styles.categoryName}>
                                {categorie.nom}
                            </Text>
                        </Pressable>
                    ))}
                </View>

                {/* Produits populaires */}
                <View style={styles.sectionHeader}>
                    <View>
                        <Text style={styles.sectionTitle}>
                            Produits populaires
                        </Text>
                        <Text style={styles.sectionSubtitle}>
                            Découvrez notre sélection
                        </Text>
                    </View>

                    <Pressable
                        onPress={() =>
                            navigation.navigate("TechStore", {
                                screen: "Catalogue",
                            })
                        }
                    >
                        <Text style={styles.seeAll}>Voir tout</Text>
                    </Pressable>
                </View>

                <View style={styles.emptyProducts}>
                    <Ionicons
                        name="pricetag-outline"
                        size={30}
                        color="#94A3B8"
                    />
                    <Text style={styles.emptyProductsText}>
                        Retrouvez tous nos produits dans la rubrique Produits.
                    </Text>
                    <Pressable
                        style={styles.productsButton}
                        onPress={() =>
                            navigation.navigate("TechStore", {
                                screen: "Catalogue",
                            })
                        }
                    >
                        <Text style={styles.productsButtonText}>
                            Explorer les produits
                        </Text>
                    </Pressable>
                </View>

                <View style={styles.bottomSpace} />
            </ScrollView>
        </SafeAreaView>
    );
};
export default AccueilScreen;
