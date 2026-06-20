import {StyleSheet} from 'react-native'

export const Details = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5FCFF',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 20,
    },
    name: {
        fontSize: 30,
        fontWeight: 'bold',
        color: "#000",
        textAlign: 'center',
        borderBottomWidth: 1,
    },
    email:{
        fontSize: 25,
        color: "#3a3a3a",
        textAlign: 'center',
        borderBottomWidth: 1,
    },
    phone: {
        fontSize: 30,
        fontWeight: 'bold',
        color: "#000",
        textAlign: 'center',
        borderBottomWidth: 1,
    },
    city:{
        fontSize: 25,
        color: "#3a3a3a",
        textAlign: 'center',
        borderBottomWidth: 1,
    }
})