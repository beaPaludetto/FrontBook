
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import PostItem from "../components/post/Post";
import { api } from "@/lib/axios";


export interface Post {
    id: Number,
    author: String,
    content: String,
    timestamp: String
}

async function fetchPosts(){
    try {
        const res = await api.get("/posts");
        return res.data
    } catch (error) {
        console.log(error)
    }
}

async function createPost(author: string, content: string){
    try {
        const res = await api.post("/posts", {
            author,
            content,
            likes: 0,
            createdDate: new Date().toISOString()
        })
        return res.data
    } catch(error){
        console.log(error)
    }
    
}

export default function Timeline (){
    const [post, setPosts] = useState<Post[]>([])
    const[newPost, setNewPost] = useState("")

    async function handleCreatePost(){
        const newPosts = await createPost("bea", newPost)
        setPosts((prev) => [newPosts, ...prev])
    }

    function handleTextCahnge(text: string){
        setNewPost(text)
    }

    useEffect(() => {
       async function loadPosts(){
        const apiPost = await fetchPosts()
        setPosts(apiPost)
       }

       loadPosts()
    }, []) //Chamado apenas quando a pagina carrega
    return(
        <View style={styles.container}>
            <View style={styles.newPostContainer}>
                <TextInput onChangeText={handleTextCahnge} style={styles.newPostInput} placeholder="o que está acontecendo?" />
                <TouchableOpacity style={styles.postButton} onPress={handleCreatePost}>
                    <Text style={styles.postButtonText}>Postar</Text>
                </TouchableOpacity>
            </View>

            <ScrollView>
            {/* {
                posts.map((post) => (
                    <PostItem post={post} />
                ))
            } */}
            </ScrollView>

        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'#f5f5f5'
    },
    newPostContainer: {
        backgroundColor: "#fff",
        padding: 16,
        borderWidth: 1,
        borderColor: "#e0e0e0"
    },
    newPostInput: {
        borderRadius: 8,
        padding: 12,
        minHeight: 80,
        borderWidth: 1,
        borderColor: "#e0e0e0",
        fontSize: 16,
        textAlignVertical: "top",
        marginBottom: 12
    },
    postButton: {
        backgroundColor: "#2196f3",
        paddingHorizontal: 24,
        paddingVertical: 8,
        borderRadius: 20,
        alignSelf: "flex-end",
    },
    postButtonText: {
        color: "#fff",
        fontWeight: "bold",
        fontSize: 14,
    }
})