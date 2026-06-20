import {createNativeStackNavigator} from "@react-navigation/native-stack";
import UsersScreen from "../screens/UsersScreen";
import UserDetails from "../screens/UserDetailsScreen";
import PostsScreen from "../screens/PostsScreen";
import TaskListScreen from "../screens/taskListScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator(){
    return (
        <Stack.Navigator>
            <Stack.Screen name="Users" component={UsersScreen}></Stack.Screen>
            <Stack.Screen name="UserDetails" component={UserDetails}></Stack.Screen>
            <Stack.Screen name="Posts" component={PostsScreen}></Stack.Screen>
            <Stack.Screen name="Tasks" component={TaskListScreen}></Stack.Screen>
        </Stack.Navigator>
    )
}