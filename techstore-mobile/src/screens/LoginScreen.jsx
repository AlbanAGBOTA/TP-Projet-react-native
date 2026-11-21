import { useState, useEffect, useCallback } from "react";
import {
    View,
    Text,
    TextInput,
    Pressable,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./InscriptionStyles";
import { validerFormulaireLogin } from "../utils/validation";
import { initDb, verifierConnexion } from "../database";

export const LoginScreen = ({ onConnecte }) => {
    // 1. useState : gestion des données du formulaire
    const [form, setForm] = useState({
        email: "",
        mdp: "",
    });

    // 2. useState : gestion des erreurs de validation
    const [erreurs, setErreurs] = useState({});

    // 3. useState : gestion des erreurs générales
    const [erreurGenerale, setErreurGenerale] = useState(null);

    // 4. useState : indique si la connexion est en cours
    const [chargement, setChargement] = useState(false);

    // 5. useEffect : initialisation de la base de données au montage
    useEffect(() => {
        initDb().catch((e) => {
            console.log("Erreur init base", e);
            setErreurGenerale("Impossible d'initialiser la base de données");
        });
    }, []);

    // 6. useCallback : mise à jour d'un champ du formulaire
    const maj = useCallback((champ, valeur) => {
        setForm((ancienForm) => ({
            ...ancienForm,
            [champ]: valeur,
        }));
        // Effacer l'erreur du champ lorsqu'on le modifie
        setErreurs((anciennesErreurs) => ({
            ...anciennesErreurs,
            [champ]: "",
        }));
    }, []);

    // 7. useCallback : gestion de la connexion
    const seConnecter = useCallback(async () => {
        // Éviter plusieurs clics pendant la connexion
        if (chargement) return;

        setErreurGenerale(null);

        // Vérification des champs
        const nouvellesErreurs = validerFormulaireLogin(form);
        setErreurs(nouvellesErreurs);

        if (Object.keys(nouvellesErreurs).length > 0) {
            return;
        }

        try {
            setChargement(true);
            const utilisateur = await verifierConnexion(form.email, form.mdp);
            if (!utilisateur) {
                setErreurGenerale("Email ou mot de passe incorrect");
                return;
            }
            onConnecte(utilisateur);
        } catch (err) {
            console.log("Erreur connexion :", err);
            setErreurGenerale("Connexion impossible, veuillez réessayer");
        } finally {
            setChargement(false);
        }
    }, [form, chargement, onConnecte]);

    return (
        <SafeAreaView style={styles.safe}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === "ios" ? "padding" : undefined}
            >
                <ScrollView
                    contentContainerStyle={styles.contenu}
                    keyboardShouldPersistTaps="handled"
                >
                    <Text style={styles.titre}>Connexion</Text>

                    {/* Champ Email */}
                    <View style={styles.groupe}>
                        <Text style={styles.label}>Email</Text>

                        <TextInput
                            style={[
                                styles.champ,
                                erreurs.email && styles.champErreur,
                            ]}
                            placeholder="marie@mail.com"
                            placeholderTextColor="#9CA3AF"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoCorrect={false}
                            value={form.email}
                            onChangeText={(t) => maj("email", t)}
                        />
                        {erreurs.email ? (
                            <Text style={styles.erreur}>{erreurs.email}</Text>
                        ) : null}
                    </View>

                    {/* Champ Mot de passe */}
                    <View style={styles.groupe}>
                        <Text style={styles.label}>Mot de passe</Text>
                        <TextInput
                            style={[
                                styles.champ,
                                erreurs.mdp && styles.champErreur,
                            ]}
                            placeholder="••••••"
                            placeholderTextColor="#9CA3AF"
                            secureTextEntry
                            value={form.mdp}
                            onChangeText={(t) => maj("mdp", t)}
                        />

                        {erreurs.mdp ? (
                            <Text style={styles.erreur}>{erreurs.mdp}</Text>
                        ) : null}
                    </View>

                    {/* Erreur générale */}
                    {erreurGenerale && (
                        <Text style={styles.erreur}>{erreurGenerale}</Text>
                    )}

                    {/* Bouton de connexion */}
                    <Pressable
                        onPress={seConnecter}
                        disabled={chargement}
                        style={({ pressed }) => [
                            styles.bouton,
                            pressed && styles.boutonPresse,
                            chargement && { opacity: 0.6 },
                        ]}
                    >
                        <Text style={styles.boutonTexte}>
                            {chargement
                                ? "Connexion en cours..."
                                : "Se connecter"}
                        </Text>
                    </Pressable>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};
