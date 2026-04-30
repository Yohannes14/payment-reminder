import { useAuth } from '@/hooks/useAuth';
import { Button, Text, View } from 'react-native';

export default function LoginScreen() {
  const { login } = useAuth();

  const handleLogin = () => {
    login(); // ✅ update auth state
  };

  return (
    <View>
      <Text>Login Screen</Text>
      <Button title="Login" onPress={handleLogin} />
    </View>
  );
}
