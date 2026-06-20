import {NavigationContainer} from "@react-navigation/native";
import {ApiProvider} from "./contexts/ApiContext";
import AppNavigator from "./navigators/MainStackNavigator";

export default function App() {
  return (
      <ApiProvider>
          <NavigationContainer>
              <AppNavigator/>
          </NavigationContainer>
      </ApiProvider>
  );
}