// import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
// import { Ionicons } from "@expo/vector-icons";
// import { ProduitsScreen } from "../screens/ProduitsScreen";
// import { ParametresScreen } from "../screens/ParametresScreen";
// import AccueilScreen from "../screens/AccueilScreen";
// import Panier from "../screens/PanierScreen";
// import ProfilScreen from "../screens/ProfilScreen";
// import { usePanier } from "../context/PanierContext";
// const Tab = createBottomTabNavigator();

// export default function TabNavigator() {
//     const { nombreArticles } = usePanier();
//     return (
//         <Tab.Navigator
//             initialRouteName="Accueil"
//             screenOptions={({ route }) => ({
//                 headerShown: false,
//                 tabBarActiveTintColor: "#1F3A5F",
//                 tabBarInactiveTintColor: "#94A3B8",
//                 tabBarStyle: {
//                     height: 65,
//                     paddingBottom: 8,
//                     paddingTop: 8,
//                     backgroundColor: "#FFFFFF",
//                     borderTopColor: "#E2E8F0",
//                     borderTopWidth: 1,
//                     elevation: 10,
//                     shadowColor: "#000",
//                     shadowOffset: { width: 0, height: -3 },
//                     shadowOpacity: 0.05,
//                     shadowRadius: 4,
//                 },
//                 tabBarLabelStyle: {
//                     fontSize: 12,
//                     fontWeight: "600",
//                     marginBottom: 2,
//                 },
//                 tabBarIcon: ({ color, size, focused }) => {
//                     let iconName;

//                     if (route.name === "Accueil") {
//                         iconName = focused ? "home" : "home-outline";
//                     } else if (route.name === "Catalogue") {
//                         iconName = focused ? "grid" : "grid-outline";
//                     } else if (route.name === "Panier") {
//                         iconName = focused ? "cart" : "cart-outline";
//                     } else if (route.name === "Paramètres") {
//                         iconName = focused ? "settings" : "settings-outline";
//                     }

//                     if (!iconName) return null;

//                     return (
//                         <Ionicons
//                             name={iconName}
//                             size={focused ? size + 2 : size}
//                             color={color}
//                         />
//                     );
//                 },
//             })}
//         >
//             <Tab.Screen name="Accueil" component={AccueilScreen} />
//             <Tab.Screen name="Catalogue" component={ProduitsScreen} />
// <Tab.Screen
//     name="Panier"
//     component={Panier}
//     options={{
//         tabBarBadge: nombreArticles > 0 ? nombreArticles : undefined,
//         tabBarBadgeStyle: {
//             backgroundColor: "#E53935",
//             color: "#FFFFFF",
//             fontSize: 11,
//             fontWeight: "bold",
//         },
//     }}
// />            <Tab.Screen name="Paramètres" component={ParametresScreen} />
//             <Tab.Screen
//                 name="Profil"
//                 component={ProfilScreen}
//                 options={{
//                     tabBarButton: () => null, // Masqué de la barre du bas mais accessible via le Drawer
//                 }}
//             />
//         </Tab.Navigator>
//     );
// }






import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import { ProduitsScreen } from "../screens/ProduitsScreen";
import { ParametresScreen } from "../screens/ParametresScreen";
import AccueilScreen from "../screens/AccueilScreen";
import Panier from "../screens/PanierScreen";
import ProfilScreen from "../screens/ProfilScreen";

import { usePanier } from "../context/PanierContext";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
    // Récupération du nombre d'articles dans le panier
    const { nombreArticles } = usePanier();

    return (
        <Tab.Navigator
            initialRouteName="Accueil"
            screenOptions={({ route }) => ({
                headerShown: false,

                tabBarActiveTintColor: "#1F3A5F",
                tabBarInactiveTintColor: "#94A3B8",

                tabBarStyle: {
                    height: 65,
                    paddingBottom: 8,
                    paddingTop: 8,
                    backgroundColor: "#FFFFFF",
                    borderTopColor: "#E2E8F0",
                    borderTopWidth: 1,
                    elevation: 10,
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: -3 },
                    shadowOpacity: 0.05,
                    shadowRadius: 4,
                },

                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: "600",
                    marginBottom: 2,
                },

                tabBarIcon: ({ color, size, focused }) => {
                    let iconName;

                    if (route.name === "Accueil") {
                        iconName = focused ? "home" : "home-outline";
                    } else if (route.name === "Catalogue") {
                        iconName = focused ? "grid" : "grid-outline";
                    } else if (route.name === "Panier") {
                        iconName = focused ? "cart" : "cart-outline";
                    } else if (route.name === "Paramètres") {
                        iconName = focused
                            ? "settings"
                            : "settings-outline";
                    }

                    if (!iconName) return null;

                    return (
                        <Ionicons
                            name={iconName}
                            size={focused ? size + 2 : size}
                            color={color}
                        />
                    );
                },
            })}
        >
            <Tab.Screen
                name="Accueil"
                component={AccueilScreen}
            />

            <Tab.Screen
                name="Catalogue"
                component={ProduitsScreen}
            />

            <Tab.Screen
                name="Panier"
                component={Panier}
                options={{
                    tabBarBadge:
                        nombreArticles > 0 ? nombreArticles : undefined,

                    tabBarBadgeStyle: {
                        backgroundColor: "#E53935",
                        color: "#FFFFFF",
                        fontSize: 11,
                        fontWeight: "bold",
                    },
                }}
            />

            <Tab.Screen
                name="Paramètres"
                component={ParametresScreen}
            />

            <Tab.Screen
                name="Profil"
                component={ProfilScreen}
                options={{
                    tabBarButton: () => null,
                }}
            />
        </Tab.Navigator>
    );
}
