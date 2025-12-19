import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { AuthRoutes } from '../Routes'
import LoginScreen from '../../screens/LoginScreen'
import SignUpScreen from '../../screens/SignUpScreen'


const AuthStackNavigator = () => {
    const Stack =createNativeStackNavigator()
  return (
     <Stack.Navigator initialRouteName={AuthRoutes.Login} screenOptions={{ headerShown: false }}>
      <Stack.Screen name={AuthRoutes.Login} component={LoginScreen} options={{ title: 'Login' }} />
      <Stack.Screen name={AuthRoutes.SignUp} component={SignUpScreen} options={{ title: 'Sign Up' }} />
    </Stack.Navigator>
  )
}

export default AuthStackNavigator

const styles = StyleSheet.create({})