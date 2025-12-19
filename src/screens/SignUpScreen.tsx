import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AuthRoutes } from '../navigation/Routes';
import { useAuthStore } from '../store/useAuthStore';

const SignUpScreen = () => {
  const navigation = useNavigation<any>();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { signup, isLoading, error, clearError } = useAuthStore();

  const handleSignup = () => {
    if (!username || !email || !password) {
      useAuthStore.setState({ error: 'Please fill in all fields' });
      return;
    }
    signup(username, email, password);
  };

  React.useEffect(() => {
    clearError();
  }, [username, email, password]);

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-black"
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View className="flex-1 px-6 justify-center">
        {/* App Name */}
        <View className="items-center mb-10">
          <Text className="text-4xl font-extrabold text-white">
            ChatZego
          </Text>
          <Text className="text-gray-400 mt-2">
            Create your account
          </Text>
        </View>

        {/* Username */}
        <View className="mb-4">
          <Text className="text-gray-400 mb-2">Username</Text>
          <TextInput
            placeholder="Enter your username"
            placeholderTextColor="#6b7280"
            className="bg-zinc-900 text-white px-4 py-4 rounded-xl"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />
        </View>

        {/* Email */}
        <View className="mb-4">
          <Text className="text-gray-400 mb-2">Email</Text>
          <TextInput
            placeholder="Enter your email"
            placeholderTextColor="#6b7280"
            className="bg-zinc-900 text-white px-4 py-4 rounded-xl"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
        </View>

        {/* Password */}
        <View className="mb-6">
          <Text className="text-gray-400 mb-2">Password</Text>
          <TextInput
            placeholder="Create a password"
            placeholderTextColor="#6b7280"
            secureTextEntry
            className="bg-zinc-900 text-white px-4 py-4 rounded-xl"
            value={password}
            onChangeText={setPassword}
          />
        </View>

        {/* Error Message */}
        {error && (
          <Text className="text-red-500 text-center mb-4">{error}</Text>
        )}

        {/* Sign Up Button */}
        <Pressable
          onPress={handleSignup}
          disabled={isLoading}
          className={`bg-cyan-400 py-4 rounded-xl mb-6 ${
            isLoading ? 'opacity-50' : ''
          }`}
        >
          <Text className="text-black text-center font-bold text-base">
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </Text>
        </Pressable>

        {/* Footer */}
        <View className="flex-row justify-center">
          <Text className="text-gray-400">
            Already have an account?
          </Text>
          <Pressable
            onPress={() => navigation.navigate(AuthRoutes.Login)}
          >
            <Text className="text-cyan-400 ml-1 font-semibold">
              Login
            </Text>
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default SignUpScreen;