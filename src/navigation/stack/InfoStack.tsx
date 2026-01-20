import React, { FC } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { SCREEN_OPTIONS } from '@/constants';

import { InfoScreen } from '@/screens/info/InfoScreen.tsx';
import { FinancialStatementsScreen } from '@/screens/info/FinancialStatementsScreen.tsx';
import { InfoClientsScreen } from '@/screens/info/InfoClientsScreen.tsx';
import { MsfoScreen } from '@/screens/info/MsfoScreen.tsx';
import { Msfo2024Screen } from '@/screens/info/msfos/Msfo2024Screen.tsx';
import { Msfo2023Screen } from '@/screens/info/msfos/Msfo2023Screen.tsx';
import { Msfo2022Screen } from '@/screens/info/msfos/Msfo2022Screen.tsx';
import { Msfo2021Screen } from '@/screens/info/msfos/Msfo2021Screen.tsx';
import { Msfo2020Screen } from '@/screens/info/msfos/Msfo2020Screen.tsx';
import { Msfo2019Screen } from '@/screens/info/msfos/Msfo2019Screen.tsx';
import { Msfo2018Screen } from '@/screens/info/msfos/Msfo2018Screen.tsx';
import { Msfo2017Screen } from '@/screens/info/msfos/Msfo2017Screen.tsx';
import { Msfo2016Screen } from '@/screens/info/msfos/Msfo2016Screen.tsx';
import { Msfo2015Screen } from '@/screens/info/msfos/Msfo2015Screen.tsx';
import { Msfo2014Screen } from '@/screens/info/msfos/Msfo2014Screen.tsx';
import { Msfo2013Screen } from '@/screens/info/msfos/Msfo2013Screen.tsx';
import { Msfo2012Screen } from '@/screens/info/msfos/Msfo2012Screen.tsx';
import { BasicStandardsScreen } from '@/screens/info/BasicStandardsScreen.tsx';
import { AgentsRegistryScreen } from '@/screens/info/AgentsRegistryScreen.tsx';
import { InactiveRulesReservePositionsScreen } from '@/screens/info/InactiveRulesReservePositionsScreen.tsx';
import { WorkingConditionsScreen } from '@/screens/info/WorkingConditionsScreen.tsx';
import { NewsStack } from '@/navigation/stack/NewsStack.tsx';

import { InfoStackParamList } from '@/navigation/types.tsx';

const screens: { name: keyof InfoStackParamList; component: FC }[] = [
  {
    name: 'InfoClientsScreen',
    component: InfoClientsScreen,
  },
  {
    name: 'FinancialStatementsScreen',
    component: FinancialStatementsScreen,
  },
  {
    name: 'MsfoScreen',
    component: MsfoScreen,
  },
  // MSFO SCREENS START
  {
    name: 'Msfo2024Screen',
    component: Msfo2024Screen,
  },
  {
    name: 'Msfo2023Screen',
    component: Msfo2023Screen,
  },
  {
    name: 'Msfo2022Screen',
    component: Msfo2022Screen,
  },
  {
    name: 'Msfo2021Screen',
    component: Msfo2021Screen,
  },
  {
    name: 'Msfo2020Screen',
    component: Msfo2020Screen,
  },
  {
    name: 'Msfo2019Screen',
    component: Msfo2019Screen,
  },
  {
    name: 'Msfo2018Screen',
    component: Msfo2018Screen,
  },
  {
    name: 'Msfo2017Screen',
    component: Msfo2017Screen,
  },
  {
    name: 'Msfo2016Screen',
    component: Msfo2016Screen,
  },
  {
    name: 'Msfo2015Screen',
    component: Msfo2015Screen,
  },
  {
    name: 'Msfo2014Screen',
    component: Msfo2014Screen,
  },
  {
    name: 'Msfo2013Screen',
    component: Msfo2013Screen,
  },
  {
    name: 'Msfo2012Screen',
    component: Msfo2012Screen,
  },
  // END
  {
    name: 'BasicStandardsScreen',
    component: BasicStandardsScreen,
  },
  {
    name: 'AgentsRegistryScreen',
    component: AgentsRegistryScreen,
  },
  {
    name: 'InactiveRulesReservePositionsScreen',
    component: InactiveRulesReservePositionsScreen,
  },
  {
    name: 'WorkingConditionsScreen',
    component: WorkingConditionsScreen,
  },
];

const Stack = createNativeStackNavigator<InfoStackParamList>();

export const InfoStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="InfoScreen"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="InfoScreen" component={InfoScreen} />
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
