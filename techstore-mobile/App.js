import { useState, useEffect } from "react";
import { View, Text, Pressable } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { UserContext } from "./src/context/UserContext";
import { LoginScreen } from "./src/screens/LoginScreen";
import { InscriptionScreen } from "./src/screens/InscriptionScreen";
import DrawerNavigator from "./src/navigation/DrawerNavigator";
import styles from "./AppStyles";
import { PanierProvider } from "./src/context/PanierContext";
import { initDb } from "./src/database";

export default function App() {
  const [ecran, setEcran] = useState("login");
  const [utilisateur, setUtilisateur] = useState(null);

  const [dbPrete, setDbPrete] = useState(false);
  const [erreurDb, setErreurDb] = useState(null);

  useEffect(() => {
    const initialiser = async () => {
      try {
        await initDb();
        console.log("Base de données initialisée avec succès");
        setDbPrete(true);
      } catch (erreur) {
        console.log("Erreur init base", erreur);
        setErreurDb(erreur.message);
      }
    };

    initialiser();
  }, []);

  const deconnecter = () => {
    setUtilisateur(null);
    setEcran("login");
  };

  if (erreurDb) {
    return (
      <View style={styles.racine}>
        <Text>Erreur de connexion à la base : {erreurDb}</Text>
      </View>
    );
  }

  if (!dbPrete) {
    return (
      <View style={styles.racine}>
        <Text>Initialisation de la base de données...</Text>
      </View>
    );
  }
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
