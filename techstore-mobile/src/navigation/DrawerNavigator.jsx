import { createDrawerNavigator } from "@react-navigation/drawer";
import { DrawerContentScrollView, DrawerItem } from "@react-navigation/drawer";
import { Ionicons } from "@expo/vector-icons";
import { View, Text, StyleSheet } from "react-native";
import TabNavigator from "./TabNavigator";
import styles from "./DrawerNavigation"

const Drawer = createDrawerNavigator();

function ContenuDrawer(props) {
    const { navigation } = props;

    const allerVers = (ecran) => {
        navigation.navigate("TechStore", {
            screen: ecran,
        });
        navigation.closeDrawer();
    };

    return (
        <DrawerContentScrollView
            {...props}
            contentContainerStyle={styles.drawerContainer}
        >
            {/* En-tête du menu latéral (Avatar / Nom de l'app) */}
            <View style={styles.drawerHeader}>
                <View style={styles.iconContainer}>
                    <Ionicons name="storefront" size={32} color="#FFFFFF" />
                </View>
                <Text style={styles.drawerTitle}>TechStore</Text>
                <Text style={styles.drawerSubtitle}>Espace client</Text>
            </View>

            {/* Liste des liens du menu */}
            <View style={styles.drawerItemsGroup}>
                <DrawerItem
                    label="Accueil"
                    icon={({ color, size }) => (
                        <Ionicons
                            name="home-outline"
                            size={size}
                            color={color}
                        />
                    )}
                    labelStyle={styles.drawerLabel}
                    onPress={() => allerVers("Accueil")}
                    activeTintColor="#1F3A5F"
                    inactiveTintColor="#334155"
                />
                <DrawerItem
                    label="Mon profil"
                    icon={({ color, size }) => (
                        <Ionicons
                            name="person-outline"
                            size={size}
                            color={color}
                        />
                    )}
                    labelStyle={styles.drawerLabel}
                    onPress={() => allerVers("Profil")}
                    activeTintColor="#1F3A5F"
                    inactiveTintColor="#334155"
                />
            </View>
        </DrawerContentScrollView>
    );
}

export default function DrawerNavigator() {
    return (
        <Drawer.Navigator
            initialRouteName="TechStore"
            drawerContent={(props) => <ContenuDrawer {...props} />}
            screenOptions={{
                headerShown: true,
                headerTitle: "TechStore",
                headerStyle: {
                    backgroundColor: "#1F3A5F",
                },
                headerTintColor: "#FFFFFF",
                headerTitleStyle: {
                    fontWeight: "700",
                    fontSize: 18,
                },
                drawerActiveTintColor: "#1F3A5F",
                drawerInactiveTintColor: "#334155",
                drawerType: "front",
                drawerStyle: {
                    backgroundColor: "#F8FAFC",
                    width: 280,
                },
            }}
        >
            <Drawer.Screen
                name="TechStore"
                component={TabNavigator}
                options={{
                    title: "TechStore",
                    drawerLabel: "Accueil principal",
                    drawerIcon: ({ color, size }) => (
                        <Ionicons
                            name="home-outline"
                            size={size}
                            color={color}
                        />
                    ),
                }}
            />
        </Drawer.Navigator>
    );
}
