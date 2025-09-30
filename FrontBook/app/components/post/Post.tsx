import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";

export default function PostItem() {
    return (
        <View>
            <View>
                <View>
                    <Ionicons name="person" size={20} color="#666666"></Ionicons>
                </View>

                <View>
                    <Text>maria_dev</Text>
                    <Text>2h atrás</Text>
                </View>
                <Text>hwllo World</Text>
            </View>
        </View>
    )
}

