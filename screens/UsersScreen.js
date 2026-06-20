import {useContext} from "react";
import {ActivityIndicator, Pressable, View, Text, FlatList} from "react-native";
import {ApiContext} from "../contexts/ApiContext";
import {Global} from "../styles/global";

export default function UsersScreen({navigation}) {
    const {users, loadingUsers, error, setSelectedUser} = useContext(ApiContext);

    if(loadingUsers){
        return <ActivityIndicator size="large"/>
    }

    if(error){
        return <Text>{error}</Text>
    }

    const handlePress = async (user) => {
        setSelectedUser(user);
        navigation.navigate("UserDetails", {id: user.id});
    }

    const renderItem = ({item}) => {
        return(
            <Pressable onPress={() => handlePress(item)} style={Global.userPressable}>
                <View style={Global.user}>
                    <Text style={Global.name}>{item.name}</Text>
                    <Text style={Global.email}>{item.email}</Text>
                </View>
            </Pressable>
        )
    }

    return (
        <View style={Global.userPressable}>
            <View style={Global.navRow}>
                <Pressable onPress={() => navigation.navigate('Users')} style={Global.navButton}>
                    <Text style={Global.navButtonText}>To Users</Text>
                </Pressable>
                <Pressable onPress={() => navigation.navigate('Posts')} style={Global.navButton}>
                    <Text style={Global.navButtonText}>To Posts</Text>
                </Pressable>
                <Pressable onPress={() => navigation.navigate('Tasks')} style={Global.navButton}>
                    <Text style={Global.navButtonText}>To Tasks</Text>
                </Pressable>
            </View>

            <FlatList
                data={users}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                numColumns={2}
            />
        </View>
    )
}