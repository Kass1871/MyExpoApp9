import {useContext, useEffect, useState} from "react";
import {ApiContext} from "../contexts/ApiContext";
import {ActivityIndicator, FlatList, Pressable, Text, TextInput, View} from "react-native";
import {Posts} from "../styles/posts";
import {Global} from "../styles/global";
import {Todos} from "../styles/todos";


export default function TaskListScreen({ navigation }) {
    const {todos, loadingTodos, error, fetchTodos, toggleTodoState } = useContext(ApiContext)

    useEffect(() => {
        if(todos.length === 0){
            fetchTodos();
        }
    }, [])

    if(loadingTodos) {
        return <ActivityIndicator size="large"/>
    }

    if(error){
        return <Text>{error}</Text>
    }

    const renderItem = ({item}) => {
        return(
            <View style={Todos.card}>
                <Text style={Todos.title}>{item.title}</Text>
                <Text style={Todos.num}>Task #{item.id}</Text>
                <Text style={Todos.num}>User #{item.userId}</Text>
                <Pressable style={[Todos.completedDefault, {backgroundColor: item.completed ? "#afffbc" : "#ffafaf"}]} onPress={() => toggleTodoState(item)}>
                    <Text>{item.completed? "Completed" : "Not completed"}</Text>
                </Pressable>
            </View>
        )
    }

    return (
        <View style={Todos.container}>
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
                data={todos}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                numColumns={4}
            />
        </View>
    )
}