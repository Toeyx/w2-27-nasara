import { StyleSheet, Text, View,Image,TouchableOpacity } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import { useState } from 'react';

type PostProps = {
    profileImageUrl: string;
    username: string;
    posImageUrl: string;
    caption?: string;
};

export default function Post({ profileImageUrl, username, posImageUrl, caption }: PostProps) {
  const [like, setLike] = useState(0);

  return (
    <View style={{gap: 10, borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 8}}>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: 10}}>
            {
                profileImageUrl && <Image source={{ uri: profileImageUrl }} style={{ width: 50, height: 50, borderRadius:50}}/>
            }
            <Text style={{ fontWeight: "800"}}>{username}</Text>
        </View>
        <Text>{caption}</Text>
        {
            posImageUrl && <Image source={{ uri: posImageUrl }} style={{ width: "100%", height: 400, resizeMode: "cover" }} />
        }
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <TouchableOpacity onPress={() => setLike(like + 1)}>
              <FontAwesome6 name="heart" size={24} color="black" />
          </TouchableOpacity>
          <Text>{like}</Text>
          <FontAwesome6 name="comment" size={24} color="black" />
          <FontAwesome6 name="paper-plane" size={24} color="black" />
        </View>
    </View>
  );
}