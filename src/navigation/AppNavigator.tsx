import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityScreen } from '../screens/ActivityScreen';
import { BloodSugarScreen } from '../screens/BloodSugarScreen';
import { DailyGoalsScreen } from '../screens/DailyGoalsScreen';
import { FormsScreen } from '../screens/FormsScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { NutritionScreen } from '../screens/NutritionScreen';
import { PlaceholderScreen } from '../screens/PlaceholderScreen';
import { colors } from '../theme';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.background,
  },
};

export function AppNavigator() {
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.white,
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Anasayfa' }} />
        <Stack.Screen name="Forms" component={FormsScreen} options={{ title: 'Formlar' }} />
        <Stack.Screen
          name="BloodSugar"
          component={BloodSugarScreen}
          options={{ title: 'Kan Sekeri Izlemlerim' }}
        />
        <Stack.Screen
          name="Activities"
          component={ActivityScreen}
          options={{ title: 'Fiziksel Aktivitelerim' }}
        />
        <Stack.Screen
          name="Nutrition"
          component={NutritionScreen}
          options={{ title: 'Beslenme Ekleme Formu' }}
        />
        <Stack.Screen
          name="DailyGoals"
          component={DailyGoalsScreen}
          options={{ title: 'Gunluk Hedefler' }}
        />
        <Stack.Screen
          name="Placeholder"
          component={PlaceholderScreen}
          options={({ route }) => ({ title: route.params.title })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
