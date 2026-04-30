import { Text, View } from '@/components/Themed';
import { useAuth } from '@/hooks/useAuth';
import { Button } from 'react-native';

export default function SignupScreen() {
  const { login } = useAuth(); // reuse for now

  const handleSignup = () => {
    login(); // simulate signup
  };

  return (
    <View>
      <Text>Signup Screen</Text>
      <Button title="Sign Up" onPress={handleSignup} />
    </View>
  );
}
