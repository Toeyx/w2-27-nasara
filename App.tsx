import React from "react";
import { StyleSheet, Text, View, FlatList, SafeAreaView } from "react-native";
import Post from "./components/Post";
import postData from "./Post-data.json";

export default function App() {
  return (
    <SafeAreaView style={{ paddingHorizontal: 20, gap: 10 }}>
      <FlatList
        data={postData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Post
            profileImageUrl={item.profileImageUrl}
            username={item.username}
            caption={item.caption}
            posImageUrl={item.postImageUrl}
          />
        )}
        contentContainerStyle={{ gap: 15 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}
