import {StyleSheet} from 'react-native'

export const Posts = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5FCFF",
        paddingHorizontal: 12,
        paddingTop: 12,
    },
    card: {
        flex: 1,
        margin: 4,
        padding: 16,
        backgroundColor: "#000",
        borderRadius: 12,
        borderColor: "#FFF",
        borderWidth: 2,
        minHeight: 180,
        justifyContent: "space-between",
    },
    title: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#FFF",
        textAlign: "center",
        marginBottom: 8,
    },
    body: {
        fontSize: 14,
        color: "#FFF",
        textAlign: "center",
        marginBottom: 12,
    },
    num: {
        fontSize: 13,
        color: "#FFF",
        textAlign: "center",
    },
    length: {
        fontSize: 13,
        color: "#FFF",
        textAlign: "center",
        marginTop: 6,
        fontWeight: "600",
    },
    input: {
        backgroundColor: "#FFF",
        borderColor: "#000",
        borderWidth: 2,
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 10,
        marginBottom: 10,
        flex: 1,
    },
    inputRow: {
        flexDirection: "row",
        gap: 10,
        marginBottom: 12,
    },
})