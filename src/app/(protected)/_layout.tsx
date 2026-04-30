import { AuthContext } from '@/utils/authContext';
import { Redirect, Stack } from 'expo-router';
import { useContext } from 'react';
import 'react-native-reanimated';

export default function RootLayout() {
  const authState = useContext(AuthContext);
  // console.log('Auth State in RootLayout:', authState); // Debugging log
  // if (!authState?.isAuthenticated) {
  //   return (
  //     <Stack screenOptions={{ headerShown: false }}>
  //       <Stack.Screen name="(auth)" options={{ headerShown: false }} />
  //     </Stack>
  //   );
  // }
  if (!authState?.isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(protected)" options={{ headerShown: false }} />
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      {/* <Stack.Screen name="(tabs)" options={{ headerShown: false }} /> */}
    </Stack>
  );
}
