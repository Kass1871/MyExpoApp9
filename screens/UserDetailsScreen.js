import {useContext, useEffect} from "react";
import {ApiContext} from "../contexts/ApiContext";
import {ActivityIndicator, View, Text, Pressable, Button} from "react-native";
import {Details} from "../styles/details";

export default function UserDetails({route, navigation}) {
    const {id} = route.params;
    const {selectedUser, userDetails, fetchUserDetails, detailsLoading, error} = useContext(ApiContext);

    useEffect(() => {
        fetchUserDetails(id);
    }, [id])

    const user = userDetails || selectedUser;

    if(detailsLoading && !error){
        return <ActivityIndicator size="large"/>
    }

    if(error){
        return <Text>{error}</Text>
    }

    if(!user){
        return <Text>No user with this Id.</Text>
    }

    return(
        <View style={Details.container}>
            <Button title="Back to list" onPress={() => navigation.goBack()}/>

            <Text style={Details.name}>Name: {user.name}</Text>
            <Text style={Details.email}>Email: {user.email}</Text>
            <Text style={Details.phone}>Phone: {user.phone}</Text>
            <Text style={Details.city}>Lives in: {user.address?.city} (zipcode: {user.address?.zipcode})</Text>
            <Text style={Details.email}>Website: {user.website? `${user.website}` : "-"}</Text>
            <Text style={Details.email}>Company: {user.company?`${user.company.name}` : "-"}</Text>
        </View>
    )
}