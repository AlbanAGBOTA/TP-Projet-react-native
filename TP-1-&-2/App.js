import { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { UserContext } from "./UserContext";
import { LoginScreen } from "./screens/LoginScreen";
import { InscriptionScreen } from "./screens/InscriptionScreen";
import DrawerNavigator from "./navigation/DrawerNavigator";
import styles from "./AppStyles";
import { PanierProvider } from "./context/PanierContext";

export default function App() {
  const [ecran, setEcran] = useState("login");
  const [utilisateur, setUtilisateur] = useState(null);

  const deconnecter = () => {
    setUtilisateur(null);
    setEcran("login");
  };

  // Utilisateur connecté
  if (utilisateur) {
    return (
      <PanierProvider>
        <SafeAreaProvider>
          <StatusBar style="dark" />

          <UserContext.Provider
            value={{
              utilisateur,
              onDeconnexion: deconnecter,
            }}
          >
            <NavigationContainer>
              <DrawerNavigator />
            </NavigationContainer>
          </UserContext.Provider>
        </SafeAreaProvider>
      </PanierProvider>
    );
  }
  // Utilisateur non connecté
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />

      <View style={styles.racine}>
        <View style={styles.ecran}>
          {ecran === "login" ? (
            <LoginScreen onConnecte={setUtilisateur} />
          ) : (
            <InscriptionScreen />
          )}
        </View>
        <SafeAreaView edges={["bottom"]} style={styles.zoneLien}>
          <Pressable
            onPress={() =>
              setEcran(ecran === "login" ? "inscription" : "login")
            }
          >
            <Text style={styles.lien}>
              {ecran === "login"
                ? "Pas encore de compte ? S'inscrire"
                : "Déjà inscrit ? Se connecter"}
            </Text>
          </Pressable>
        </SafeAreaView>
      </View>
    </SafeAreaProvider>
  );
}
