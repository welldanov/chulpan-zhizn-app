import React, { FC } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { SCREEN_OPTIONS } from '@/constants';

import { ProductsScreen } from '@/screens/products/ProductsScreen.tsx';
import { VoluntaryMixedInsuranceScreen } from '@/screens/products/VoluntaryMixedInsuranceScreen.tsx';
import { MixedInsuranceScreen } from '@/screens/products/MixedInsuranceScreen.tsx';
import { AccidentsScreen } from '@/screens/products/AccidentsScreen.tsx';
import { GroupInsuranceScreen } from '@/screens/products/GroupInsuranceScreen.tsx';
import { PensionInsuranceScreen } from '@/screens/products/PensionInsuranceScreen.tsx';
import { AccidentsIllnessesScreen } from '@/screens/products/AccidentsIllnessesScreen.tsx';
import { NewsStack } from '@/navigation/stack/NewsStack.tsx';

import { ProductsStackParamList } from '@/navigation/types.tsx';

const screens: { name: keyof ProductsStackParamList; component: FC }[] = [
  {
    name: 'VoluntaryMixedInsuranceScreen',
    component: VoluntaryMixedInsuranceScreen,
  },
  {
    name: 'MixedInsuranceScreen',
    component: MixedInsuranceScreen,
  },
  {
    name: 'AccidentsScreen',
    component: AccidentsScreen,
  },
  {
    name: 'GroupInsuranceScreen',
    component: GroupInsuranceScreen,
  },
  {
    name: 'PensionInsuranceScreen',
    component: PensionInsuranceScreen,
  },
  {
    name: 'AccidentsIllnessesScreen',
    component: AccidentsIllnessesScreen,
  },
];

const Stack = createNativeStackNavigator<ProductsStackParamList>();

export const ProductsStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="ProductsScreen"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="ProductsScreen" component={ProductsScreen} />
      {screens.map((screen, index) => (
        <Stack.Screen
          key={index}
          name={screen.name}
          component={screen.component}
          options={SCREEN_OPTIONS}
        />
      ))}
      {/*News Stack*/}
      <Stack.Screen
        name="NewsStack"
        component={NewsStack}
        options={SCREEN_OPTIONS}
      />
    </Stack.Navigator>
  );
};
