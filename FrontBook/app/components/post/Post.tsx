import { Post } from "@/app/(tabs)";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

interface PostItemProps {
    post: Post
}

export default function PostItem({post} : PostItemProps) {
    return (
        <View style={styles.postContainer}>
            <View style={styles.postHeader}>
                <View style={styles.avatar}>
                    <Ionicons name="person-circle" size={20} color={"#666666"} />
                </View>
                <View style={styles.postInfo}>
                    <Text style={styles.userName}></Text>
                    <Text style={styles.timestamp}>{post.timestamp}</Text>
                </View>
            </View>
            <Text style={styles.postContent}>{post.content}</Text>
        </View>
    )
}
const styles = StyleSheet.create({
    postContainer: {
        backgroundColor: "#fff",
        marginBottom: 8,
        padding: 16,
    },
    postHeader: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 12
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#e0e0e0",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12
    },
    postInfo: {
        flex: 1,
    },
    userName: {
        fontWeight: "bold",
        fontSize: 16,
        color: "#333"
    },
    timestamp: {
        color: "#6666666",
        fontSize: 12,
        marginTop: 12
    },
    postContent: {
        fontSize: 16,
        color: "#333",
        marginBottom: 12
    }


})