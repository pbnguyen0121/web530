import { View, ActivityIndicator } from 'react-native';

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFAF5' }}>
      <ActivityIndicator size="large" color="#FF6B35" />
    </View>
  );
}
