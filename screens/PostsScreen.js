import {useContext, useEffect, useMemo} from "react";
import {ActivityIndicator, Pressable, View, Text, FlatList, TextInput} from "react-native";
import {ApiContext} from "../contexts/ApiContext";
import {Posts} from "../styles/posts";
import {Global} from "../styles/global";

export default function PostsScreen({navigation}) {
    const {posts, loadingPosts, error, fetchPosts, postFilters, setPostFilters} = useContext(ApiContext);

    useEffect(() => {
        if(posts.length === 0){
            fetchPosts();
        }
    }, [])

    const filteredPosts = useMemo(() => {
        return posts.filter((post) => {
            const matchesTitle = post.title.toLowerCase().includes((postFilters.search || "").toLowerCase());
            const matchesLength = post.body.length >= postFilters.minlength;

            return matchesTitle && matchesLength;
        })
    }, [posts, postFilters])

    if(loadingPosts) {
        return <ActivityIndicator size="large"/>
    }

    if(error){
        return <Text>{error}</Text>
    }

    const renderItem = ({item}) => {
        return(
            <View style={Posts.card}>
                <Text style={Posts.title}>{item.title}</Text>
                <Text style={Posts.body}>{item.body}</Text>
                <Text style={Posts.num}>Post #{item.id}</Text>
                <Text style={Posts.num}>User #{item.userId}</Text>
                <Text style={Posts.length}>{item.body.length} characters</Text>
            </View>
        )
    }

    return (
        <View style={Posts.container}>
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

            <View style={Global.inputRow}>
                <TextInput placeholder="Search by title" value={postFilters.search}
                           onChangeText={(text) => setPostFilters((prev) => ({ ...prev, search: text }))}
                           style={Posts.input}
                />

                <TextInput placeholder="Min body length" value={String(postFilters.minlength)}
                           onChangeText={(text) => setPostFilters((prev) => ({ ...prev, minlength: text}))}
                           style={Posts.input}
                           keyboardType="numeric"
                />
            </View>

            <FlatList
                data={filteredPosts}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                numColumns={2}
            />
        </View>
    )
}