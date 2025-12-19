import React from 'react';
import { Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@react-native-vector-icons/ionicons';

import AuthStackNavigator from './AuthStackNavigator';
import HomeScreen from '../../screens/HomeScreen';
import ProfileScreen from '../../screens/ProfileScreen';
import { useAuthStore } from '../../store/useAuthStore';
import { ZIMKit } from '@zegocloud/zimkit-rn';

import { MessageListPage } from '@zegocloud/zimkit-rn';
import ZIMInitializer from '../../components/ZIMInitializer'; // Create this file as shown below
import { useNavigation } from '@react-navigation/native';
import { useEffect } from 'react';
import { useZegoStore } from '../../store/useZegoStore';
import { ZEGO_APP_ID, ZEGO_APP_SIGN } from '../../../zegoConfig';


/* ---------------- Routes ---------------- */
export const RootRoutes = {
  MainTabs: 'MainTabs',
  AuthStack: 'AuthStack',
};

export const MainRoutes = {
  Tabs: 'Tabs',
  Home: 'Home',
  Profile: 'Profile',
};


type MainStackParamList = {
  [MainRoutes.Tabs]: undefined;
  Chat: {
    conversationID: string;
    conversationType: 0 | 1 | 2; // 0 = 1:1
    conversationName: string;
    appBarActions?: Array<{ icon: string; onPressed: () => void }>; // Optional for safety
  };
  ZIMInit: undefined;
};
/* ---------------- Navigators ---------------- */
const RootStack = createNativeStackNavigator();
const MainStack = createNativeStackNavigator<MainStackParamList>();
const Tab = createBottomTabNavigator();

/* ---------------- Tabs ---------------- */
const MainTabs = () => (
  <Tab.Navigator
    initialRouteName={MainRoutes.Home}
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: '#7ceaf2',
      tabBarInactiveTintColor: '#999',
      tabBarStyle: {
        height: Platform.OS === 'ios' ? 78 : 60,
        paddingBottom: Platform.OS === 'ios' ? 25 : 8,
        paddingTop: 6,
        borderTopWidth: 0,
      },
      tabBarLabelStyle: {
        fontSize: 12,
        fontWeight: '600',
      },
      tabBarIcon: ({ focused, color, size = 24 }) => {
        let iconName = 'home-outline';

        if (route.name === MainRoutes.Home) {
          iconName = focused ? 'home' : 'home-outline';
        }

        if (route.name === MainRoutes.Profile) {
          iconName = focused ? 'person' : 'person-outline';
        }

        return <Ionicons name={iconName} size={size} color={color} />;
      },
    })}
  >
    <Tab.Screen
      name={MainRoutes.Home}
      component={HomeScreen}
      options={{ tabBarLabel: 'Home' }}
    />
    <Tab.Screen
      name={MainRoutes.Profile}
      component={ProfileScreen}
      options={{ tabBarLabel: 'Profile' }}
    />
  </Tab.Navigator>
);

/* ---------------- Main Stack ---------------- */
/* ---------------- Main Stack ---------------- */
const MainStackScreen = () => {
  const { user } = useAuthStore();
  const { setReady } = useZegoStore(); // From your new store

  useEffect(() => {
    if (user) {
      console.log('Initializing Zego for user:', user._id);
      ZIMKit.init(ZEGO_APP_ID, ZEGO_APP_SIGN);

      ZIMKit.connectUser({
        userID: user._id,
        userName: user.username || user.email,
      })
        .then(() => {
          console.log('Zego connected & ready');
          setReady(true);
        })
        .catch((err) => {
          console.error('Zego connect failed:', err);
          setReady(false);
        });
    }

    // Cleanup on logout/reload
    return () => {
      console.log('Disconnecting Zego');
      ZIMKit.disconnectUser();
      setReady(false);
    };
  }, [user]);

  return (
    <MainStack.Navigator screenOptions={{ headerShown: false }}>
      <MainStack.Screen name={MainRoutes.Tabs} component={MainTabs} />

      {/* Prebuilt Zego 1:1 Chat Screen */}
      <MainStack.Screen name="Chat" component={MessageListPage} />
      
      {/* 🔥 NO MORE ZIMInit screen or group */}
    </MainStack.Navigator>
  );
};

/* ---------------- Root Navigation ---------------- */
const AppNavigation = () => {
  // Later replace with real auth state
 const { user } = useAuthStore();
  const isAuthenticated = !!user;

  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          <RootStack.Screen
            name={RootRoutes.MainTabs}
            component={MainStackScreen}
          />
        ) : (
          <RootStack.Screen
            name={RootRoutes.AuthStack}
            component={AuthStackNavigator}
          />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigation;
