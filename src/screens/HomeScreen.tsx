// src/screens/HomeScreen.tsx
import React, { useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  ActivityIndicator,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useUserStore } from '../store/useUserStore';
import { useAuthStore } from '../store/useAuthStore';
import { useNavigation } from '@react-navigation/native';
import { useZegoStore } from '../store/useZegoStore';

const HomeScreen = () => {
  const { user } = useAuthStore();
  const { users, loading, error, fetchUsers } = useUserStore();
  const navigation = useNavigation();

  useEffect(() => {
    fetchUsers();
  }, []);
  const { isReady } = useZegoStore();

  const renderItem = ({ item }: { item: any }) => (
    <Pressable
      disabled={!isReady}
  onPress={() => {
    if (isReady) {
      navigation.navigate('Chat', {
        conversationID: item._id ?? '',
        conversationType: 0,
        conversationName: item.username ?? 'User',
        appBarActions: [
          {
            icon: 'goBack',
            onPressed: () => navigation.goBack(),
          },
        ],
      });
    }
  }}
      className="flex-row items-center px-6 py-4 bg-white border-b border-gray-100"
    
    >
      <View className="w-12 h-12 rounded-full bg-cyan-100 items-center justify-center mr-4">
        <Text className="text-xl font-bold text-cyan-600">
          {item.username[0].toUpperCase()}
        </Text>
      </View>

      <View className="flex-1">
        <Text className="text-lg font-semibold text-black">
          {item.username}
        </Text>
        <Text className="text-sm text-gray-500">{item.email}</Text>
      </View>

      <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
    </Pressable>
  );

  return (
    <SafeAreaView className="flex-1 bg-black">
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      {/* Header */}
      <View className="px-6 py-5 border-b border-zinc-800">
        <Text className="text-3xl font-extrabold text-white">ChatZego</Text>
        <Text className="text-gray-400 mt-1">
          Welcome back, {user?.username || 'User'} 👋
        </Text>
      </View>

      {/* Users List */}
      <View className="flex-1 bg-zinc-950">
        {loading ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator size="large" color="#7ceaf2" />
            <Text className="text-gray-400 mt-4">Loading people...</Text>
          </View>
        ) : error ? (
          <View className="flex-1 items-center justify-center px-8">
            <Text className="text-red-500 text-center mb-4">{error}</Text>
            <Pressable
              onPress={fetchUsers}
              className="bg-cyan-400 px-6 py-3 rounded-xl"
            >
              <Text className="text-black font-bold">Retry</Text>
            </Pressable>
          </View>
        ) : users.length === 0 ? (
          <View className="flex-1 items-center justify-center">
            <Text className="text-gray-500">No other users yet.</Text>
          </View>
        ) : (
          <FlatList
            data={users}
            keyExtractor={(item) => item._id}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;