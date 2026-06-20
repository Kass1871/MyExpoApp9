import {StyleSheet} from 'react-native'

export const Global = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5FCFF',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingTop: 12,
    },
    user:{
        width: '98%',
        padding: 16,
        margin: 4,
        backgroundColor: '#000',
        borderRadius: 12,
        borderColor: '#FFF',
        borderWidth: 2,
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
        color: "#FFF",
        textAlign: 'center',
    },
    email:{
        fontSize: 16,
        color: "#FFF",
        textAlign: 'center',
    },
    userPressable:{
        flex: 2,
    },
    navRow:{
        display: "flex",
        flexDirection: "row",
        width: "100%",
        marginTop: 10,
        marginBottom: 50,
        gap: 10,
        justifyContent: "space-between",
    },
    navButton:{
        backgroundColor: '#000',
        padding: 12,
        top: 0,
        flex: 1,
        zIndex: 999,
    },
    navButtonText:{
        textAlign: 'center',
        color: '#FFF',
        fontWeight: 'bold',
    },
    inputRow:{
        display: "flex",
        flexDirection: "row",
    }
})