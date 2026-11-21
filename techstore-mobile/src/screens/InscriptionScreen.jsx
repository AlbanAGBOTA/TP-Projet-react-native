import { useEffect, useState, useCallback } from "react";
import {
    View,
    Text,
    TextInput,
    Switch,
    Pressable,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Alert,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./InscriptionStyles";
import { validerFormulaire } from "../utils/validation";
import { initDb, insererUtilisateur, listerUtilisateurs } from "../database";

// Valeurs initiales du formulaire
const FORMULAIRE_VIDE = {
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    mdp: "",
    confirmation: "",
};

export const InscriptionScreen = () => {
    // 1. useState : données du formulaire
    const [form, setForm] = useState(FORMULAIRE_VIDE);

    // 2. useState : erreurs de validation
    const [erreurs, setErreurs] = useState({});

    // 3. useState : choix de la newsletter
    const [newsletter, setNewsletter] = useState(false);

    // 4. useState : acceptation des CGU
    const [cgu, setCgu] = useState(false);

    // 5. useState : état de chargement
    const [chargement, setChargement] = useState(false);

    // 6. useEffect : initialisation de la base de données
    useEffect(() => {
        initDb().catch((e) => {
            console.log("Erreur init base", e);
            Alert.alert(
                "Erreur",
                "Impossible d'initialiser la base de données",
            );
        });
    }, []);

    // 7. useCallback : mise à jour d'un champ
    const maj = useCallback((champ, valeur) => {
        setForm((ancienForm) => ({
            ...ancienForm,
            [champ]: valeur,
        }));

        // Effacer l'erreur du champ lorsqu'il est modifié
        setErreurs((anciennesErreurs) => ({
            ...anciennesErreurs,
            [champ]: "",
        }));
    }, []);

    // 8. useCallback : validation du formulaire
    const valider = useCallback(() => {
        const nouvellesErreurs = validerFormulaire(form, cgu);
        setErreurs(nouvellesErreurs);
        return Object.keys(nouvellesErreurs).length === 0;
    }, [form, cgu]);

    // 9. useCallback : enregistrement de l'utilisateur
    const envoyer = useCallback(async () => {
        // Éviter plusieurs soumissions
        if (chargement) return;

        // Vérifier les champs
        if (!valider()) return;

        try {
            setChargement(true);
            // Enregistrement dans SQLite
            await insererUtilisateur({
                ...form,
                newsletter,
                cgu,
            });
            Alert.alert(
                "Inscription réussie",
                `Bienvenue ${form.prenom} ${form.nom} !`,
            );

            // Vérification des utilisateurs dans le terminal
            console.log(await listerUtilisateurs());

            // Réinitialisation du formulaire
            setForm(FORMULAIRE_VIDE);
            setNewsletter(false);
            setCgu(false);
            setErreurs({});
        } catch (e) {
            console.log("Erreur inscription :", e);
            if (String(e.message).includes("UNIQUE")) {
                setErreurs({
                    email: "Cet email est déjà utilisé",
                });
            } else {
                Alert.alert("Erreur", "Impossible d'enregistrer l'utilisateur");
            }
        } finally {
            setChargement(false);
        }
    }, [form, newsletter, cgu, chargement, valider]);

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
                    <Text style={styles.titre}>Créer un compte</Text>

                    <View style={styles.groupe}>
                        {/* Nom */}
                        <Text style={styles.label}>Nom</Text>
                        <TextInput
                            style={[
                                styles.champ,
                                erreurs.nom && styles.champErreur,
                            ]}
                            placeholder="Dupont"
                            placeholderTextColor="#9CA3AF"
                            autoCapitalize="words"
                            value={form.nom}
                            onChangeText={(t) => maj("nom", t)}
                        />
                        {erreurs.nom ? (
                            <Text style={styles.erreur}>{erreurs.nom}</Text>
                        ) : null}

                        {/* Prénom */}
                        <Text style={styles.label}>Prénom</Text>
                        <TextInput
                            style={[
                                styles.champ,
                                erreurs.prenom && styles.champErreur,
                            ]}
                            placeholder="Marie"
                            placeholderTextColor="#9CA3AF"
                            autoCapitalize="words"
                            value={form.prenom}
                            onChangeText={(t) => maj("prenom", t)}
                        />
                        {erreurs.prenom ? (
                            <Text style={styles.erreur}>{erreurs.prenom}</Text>
                        ) : null}

                        {/* Email */}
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

                        {/* Téléphone */}
                        <Text style={styles.label}>Téléphone</Text>
                        <TextInput
                            style={[
                                styles.champ,
                                erreurs.telephone && styles.champErreur,
                            ]}
                            placeholder="06 12 34 56 78"
                            placeholderTextColor="#9CA3AF"
                            keyboardType="phone-pad"
                            value={form.telephone}
                            onChangeText={(t) => maj("telephone", t)}
                        />
                        {erreurs.telephone ? (
                            <Text style={styles.erreur}>
                                {erreurs.telephone}
                            </Text>
                        ) : null}

                        {/* Mot de passe */}
                        <Text style={styles.label}>Mot de passe</Text>
                        <TextInput
                            style={[
                                styles.champ,
                                erreurs.mdp && styles.champErreur,
                            ]}
                            placeholder="Mot de passe"
                            placeholderTextColor="#9CA3AF"
                            secureTextEntry
                            value={form.mdp}
                            onChangeText={(t) => maj("mdp", t)}
                        />
                        {erreurs.mdp ? (
                            <Text style={styles.erreur}>{erreurs.mdp}</Text>
                        ) : null}

                        {/* Confirmation du mot de passe */}
                        <Text style={styles.label}>
                            Confirmer le mot de passe
                        </Text>
                        <TextInput
                            style={[
                                styles.champ,
                                erreurs.confirmation && styles.champErreur,
                            ]}
                            placeholder="Confirmer le mot de passe"
                            placeholderTextColor="#9CA3AF"
                            secureTextEntry
                            value={form.confirmation}
                            onChangeText={(t) => maj("confirmation", t)}
                        />
                        {erreurs.confirmation ? (
                            <Text style={styles.erreur}>
                                {erreurs.confirmation}
                            </Text>
                        ) : null}
                    </View>

                    {/* Newsletter */}
                    <View style={styles.ligneSwitch}>
                        <Text style={styles.libelle}>
                            Recevoir la newsletter
                        </Text>
                        <Switch
                            value={newsletter}
                            onValueChange={setNewsletter}
                        />
                    </View>

                    {/* CGU */}
                    <View style={styles.ligneSwitch}>
                        <Text style={styles.libelle}>J'accepte les CGU</Text>
                        <Switch value={cgu} onValueChange={setCgu} />
                    </View>

                    {erreurs.cgu ? (
                        <Text style={styles.erreur}>{erreurs.cgu}</Text>
                    ) : null}

                    {/* Bouton d'inscription */}
                    <Pressable
                        onPress={envoyer}
                        disabled={chargement}
                        style={({ pressed }) => [
                            styles.bouton,
                            pressed && styles.boutonPresse,
                            chargement && { opacity: 0.6 },
                        ]}
                    >
                        <Text style={styles.boutonTexte}>
                            {chargement
                                ? "Inscription en cours..."
                                : "S'inscrire"}
                        </Text>
                    </Pressable>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};
