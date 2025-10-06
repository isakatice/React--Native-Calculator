import { StatusBar, View } from 'react-native';
import { PaperProvider } from "react-native-paper";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { CalculatorScreen } from './screens';
import { styles } from './config/theme';
function App() {

  return (
      <PaperProvider>
        <SafeAreaProvider>
          <SafeAreaView style={styles.background}>
            <StatusBar barStyle= 'light-content' backgroundColor="white" />
            <CalculatorScreen/>
          </SafeAreaView>
        </SafeAreaProvider>
      </PaperProvider>
  );
}

export default App;
