import {createContext, useEffect, useState} from "react";
import axios from "axios";

export const ApiContext = createContext(null);

export const ApiProvider = ({children}) => {
    const usersUrl = "https://jsonplaceholder.typicode.com/users";
    const postsUrl = "https://jsonplaceholder.typicode.com/posts";
    const todosUrl = "https://jsonplaceholder.typicode.com/todos";

    const [users, setUsers] = useState([])
    const [posts, setPosts] = useState([])
    const [todos, setTodos] = useState([])

    const [loadingUsers, setLoadingUsers] = useState(true);
    const [loadingPosts, setLoadingPosts] = useState(true);
    const [loadingTodos, setLoadingTodos] = useState(true);

    const [selectedUser, setSelectedUser] = useState(null);
    const [userDetails, setUserDetails] = useState(null);
    const [detailsLoading, setDetailsLoading] = useState(false);
    const [error, setError] = useState(null);

    const [postFilters, setPostFilters] = useState({
        search: "",
        minlength: "",
    });

    const fetchUsers = async () => {
        try{
            setLoadingUsers(true);
            setError(null);

            const response = await axios.get(usersUrl);
            setUsers(response.data);
        } catch(error){
            console.log(error.message);
        } finally{
            setLoadingUsers(false);
        }
    };

    const fetchUserDetails = async (id) => {
        try{
            setDetailsLoading(true);
            setError(null);

            const response = await axios.get(`${usersUrl}/${id}`);
            setUserDetails(response.data);
        } catch(error){
            console.log(error.message);
        } finally{
            setDetailsLoading(false);
        }
    }

    const fetchPosts = async () => {
        try{
            setLoadingPosts(true);
            setError(null);

            const response = await axios.get(postsUrl);
            setPosts(response.data);
        } catch(error) {
            console.log(error.message);
        } finally{
            setLoadingPosts(false);
        }
    }

    const fetchTodos = async () => {
        try{
            setLoadingTodos(true);
            setError(null);

            const response = await axios.get(todosUrl);
            setTodos(response.data);
        } catch(error){
            console.log(error.message);
        } finally{
            setLoadingTodos(false);
        }
    }

    const toggleTodoState = async (item) => {
        const todo = todos.find(todo => todo.id === item.id);
        if(!todo) return;

        setTodos(prevTodos => prevTodos.map(todo => todo.id === item.id ? {...todo, completed: !todo.completed} : todo))
        try{
            await axios.patch(`${todosUrl}/${item.id}`, {completed: !todo.completed});
        } catch (error) {
            console.log(error.message);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    return (
        <ApiContext.Provider value={{users, posts, todos, postFilters, setPostFilters, selectedUser, setSelectedUser, userDetails, fetchTodos, fetchUserDetails, loadingUsers, loadingPosts, loadingTodos, detailsLoading, error, fetchUsers, fetchPosts, setTodos, toggleTodoState}}>
            {children}
        </ApiContext.Provider>
    )
}