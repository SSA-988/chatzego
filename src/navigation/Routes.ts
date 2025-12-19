export enum RootRoutes {
    AuthStack = 'AuthStack',
    MainTabs = 'MainTabs'
}

export enum AuthRoutes {
    Login = 'Login',
    SignUp = 'SignUp'
}

export enum MainRoutes {
    // Tab screens (bottom navigation)
    Home = 'Home',
    Search = 'Search',
    Calendar = 'Calendar',
    Profile = 'Profile',
    // Detail flow screens (stack navigation, pushed from tabs like Home/Search)
    ShopDetails = 'ShopDetails',
    Services = 'Services',
    SelectStylist = 'SelectStylist', // Renamed from "Choose barber screen" to be more general (stylist/barber/therapist)
    SelectTime = 'SelectTime',
    Review = 'Review',
    // Additional screens (e.g., for profile or confirmation)
    ProfileEdit = 'ProfileEdit',
    BookingConfirmation = 'BookingConfirmation' // Assuming a confirmation screen after review
}

export type RootStackParamList = {
    [RootRoutes.AuthStack]: undefined;
    [RootRoutes.MainTabs]: undefined;
}

export type AuthStackParamList = {
    [AuthRoutes.Login]: undefined;
    [AuthRoutes.SignUp]: undefined;
}

export type MainTabParamList = {
    [MainRoutes.Home]: undefined;
    [MainRoutes.Search]: undefined;
    [MainRoutes.Calendar]: undefined;
    [MainRoutes.Profile]: undefined;
}

export type MainStackParamList = {
    [MainRoutes.ShopDetails]: { shopId: string };
    [MainRoutes.Services]: { shopId: string };
    [MainRoutes.SelectStylist]: { shopId: string; serviceId?: string };
    [MainRoutes.SelectTime]: { 
        shopId: string; 
        serviceId: string; 
        stylistId?: string 
    };
    [MainRoutes.Review]: { 
        shopId: string; 
        serviceId: string; 
        stylistId: string; 
        selectedTime: string; // e.g., ISO date string for the slot
        // Optional: price, duration, etc., as needed
    };
    [MainRoutes.ProfileEdit]: undefined;
    [MainRoutes.BookingConfirmation]: { 
        bookingId: string; // Generated after review/submission
        shopId: string;
        serviceId: string;
        stylistId: string;
        selectedTime: string;
    };
}