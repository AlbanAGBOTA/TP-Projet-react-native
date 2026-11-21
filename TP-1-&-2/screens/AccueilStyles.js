import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F8FAFC",
    },

    header: {
        paddingHorizontal: 20,
        paddingTop: 12,
        paddingBottom: 22,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },

    salutation: {
        fontSize: 14,
        color: "#64748B",
    },

    nomUtilisateur: {
        fontSize: 23,
        fontWeight: "700",
        color: "#172554",
        marginTop: 3,
    },

    notification: {
        width: 46,
        height: 46,
        borderRadius: 15,
        backgroundColor: "#FFFFFF",
        justifyContent: "center",
        alignItems: "center",
        elevation: 2,
    },

    notificationBadge: {
        position: "absolute",
        top: 10,
        right: 11,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: "#EF4444",
    },

    searchBar: {
        height: 52,
        marginHorizontal: 20,
        marginBottom: 24,
        paddingHorizontal: 15,
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        borderWidth: 1,
        borderColor: "#E2E8F0",
    },

    searchPlaceholder: {
        flex: 1,
        fontSize: 14,
        color: "#94A3B8",
    },

    banner: {
        marginHorizontal: 20,
        minHeight: 190,
        borderRadius: 20,
        backgroundColor: "#1D4ED8",
        padding: 20,
        overflow: "hidden",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    bannerContent: {
        flex: 1,
        zIndex: 1,
    },

    bannerLabel: {
        color: "#BFDBFE",
        fontSize: 11,
        fontWeight: "800",
        letterSpacing: 2,
        marginBottom: 9,
    },

    bannerTitle: {
        color: "#FFFFFF",
        fontSize: 23,
        fontWeight: "800",
        lineHeight: 29,
    },

    bannerDescription: {
        color: "#DBEAFE",
        fontSize: 11,
        lineHeight: 17,
        marginTop: 8,
        maxWidth: 210,
    },

    bannerButton: {
        marginTop: 15,
        backgroundColor: "#FFFFFF",
        borderRadius: 9,
        paddingHorizontal: 13,
        paddingVertical: 10,
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        gap: 8,
    },

    bannerButtonText: {
        color: "#172554",
        fontSize: 12,
        fontWeight: "700",
    },

    bannerIcon: {
        position: "absolute",
        right: 5,
        bottom: 20,
        opacity: 0.18,
        transform: [{ rotate: "-15deg" }],
    },

    sectionHeader: {
        marginHorizontal: 20,
        marginTop: 28,
        marginBottom: 16,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },

    sectionTitle: {
        color: "#172554",
        fontSize: 18,
        fontWeight: "700",
    },

    sectionSubtitle: {
        color: "#94A3B8",
        fontSize: 12,
        marginTop: 4,
    },

    seeAll: {
        color: "#2563EB",
        fontSize: 13,
        fontWeight: "600",
    },

    categories: {
        paddingHorizontal: 20,
        flexDirection: "row",
        justifyContent: "space-between",
    },

    categoryItem: {
        alignItems: "center",
        width: "23%",
    },

    categoryIcon: {
        width: 60,
        height: 60,
        borderRadius: 18,
        backgroundColor: "#EFF6FF",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 9,
    },

    categoryName: {
        fontSize: 11,
        color: "#475569",
        fontWeight: "600",
        textAlign: "center",
    },

    emptyProducts: {
        marginHorizontal: 20,
        padding: 22,
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#E2E8F0",
        alignItems: "center",
    },

    emptyProductsText: {
        color: "#64748B",
        fontSize: 13,
        lineHeight: 20,
        textAlign: "center",
        marginTop: 10,
    },

    productsButton: {
        marginTop: 15,
        backgroundColor: "#EFF6FF",
        paddingHorizontal: 18,
        paddingVertical: 11,
        borderRadius: 10,
    },

    productsButtonText: {
        color: "#2563EB",
        fontWeight: "700",
        fontSize: 12,
    },

    bottomSpace: {
        height: 25,
    },
});

export default styles;
