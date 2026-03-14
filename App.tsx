import { Text, View } from 'react-native';

// Comment out the CSS import for a moment
// import "./global.css"; 

export default function App() {
  return (
    <View style={{ flex: 1, backgroundColor: 'blue', alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: 'white', fontSize: 20 }}>
        If you see this, the environment is OK.
      </Text>
    </View>
  );
}