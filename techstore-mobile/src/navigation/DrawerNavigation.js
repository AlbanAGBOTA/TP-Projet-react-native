import { StyleSheet } from "react-native";

// Styles épurés pour le Drawer
const styles = StyleSheet.create({
    drawerContainer: {
        flex: 1,
        paddingTop: 0,
    },
    drawerHeader: {
        backgroundColor: "#1F3A5F",
        padding: 24,
        paddingTop: 48,
        alignItems: "flex-start",
        marginBottom: 12,
    },
    iconContainer: {
        width: 56,
        height: 56,
        borderRadius: 16,
        backgroundColor: "rgba(255, 255, 255, 0.15)",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 12,
    },
    drawerTitle: {
        color: "#FFFFFF",
        fontSize: 20,
        fontWeight: "700",
        letterSpacing: 0.5,
    },
    drawerSubtitle: {
        color: "#94A3B8",
        fontSize: 13,
        marginTop: 2,
    },
    drawerItemsGroup: {
        paddingHorizontal: 8,
    },
    drawerLabel: {
        fontSize: 15,
        fontWeight: "500",
        marginLeft: -10,
    },
});
