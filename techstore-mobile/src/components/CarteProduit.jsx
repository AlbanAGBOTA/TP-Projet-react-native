import { View, Text, Pressable } from "react-native";
import styles from "../screens/ProduitsStyles";
const formaterPrix = (prix) => Number(prix).toFixed(2).replace(".", ",") + " €";

const CarteProduit = ({ produit, ajouterAuPanier }) => {
    return (
        <View style={styles.carte}>
            <View style={styles.carteGauche}>
                <Text style={styles.nom}>{produit.nom}</Text>
                <Text style={styles.categorie}>{produit.categorie}</Text>
            </View>

            <View>
                <Text style={styles.prix}>{formaterPrix(produit.prix)}</Text>
                <Text
                    style={[
                        styles.stock,
                        produit.stock === 0 && styles.rupture,
                    ]}
                >
                    {produit.stock === 0
                        ? "En rupture"
                        : `Stock : ${produit.stock}`}
                </Text>

                {/* Ajouter le produit au panier */}
                <Pressable
                    onPress={() => ajouterAuPanier(produit)}
                    style={styles.boutonPanier}
                    disabled={produit.stock === 0}
                >
                    <Text style={styles.boutonTexte}>
                        {produit.stock === 0
                            ? "Indisponible"
                            : "Ajouter au panier"}
                    </Text>
                </Pressable>
            </View>
        </View>
    );
};
export default CarteProduit;
