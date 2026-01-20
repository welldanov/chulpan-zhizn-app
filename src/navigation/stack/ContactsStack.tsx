import React, { FC } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { SCREEN_OPTIONS } from '@/constants';

import { ContactsScreen } from '@/screens/contacts/ContactsScreen.tsx';
import { BoardOfDirectorsScreen } from '@/screens/contacts/BoardOfDirectorsScreen.tsx';
import { CentralOfficeScreen } from '@/screens/contacts/CentralOfficeScreen.tsx';
import { RegionalNetworkScreen } from '@/screens/contacts/RegionalNetworkScreen.tsx';
import { AznakayevoScreen } from '@/screens/contacts/organizations/AznakayevoScreen.tsx';
import { BavlyScreen } from '@/screens/contacts/organizations/BavlyScreen.tsx';
import { BugulmaScreen } from '@/screens/contacts/organizations/BugulmaScreen.tsx';
import { JalilScreen } from '@/screens/contacts/organizations/JalilScreen.tsx';
import { ElabugaScreen } from '@/screens/contacts/organizations/ElabugaScreen.tsx';
import { ZainskScreen } from '@/screens/contacts/organizations/ZainskScreen.tsx';
import { KazanScreen } from '@/screens/contacts/organizations/KazanScreen.tsx';
import { LeninogorskScreen } from '@/screens/contacts/organizations/LeninogorskScreen.tsx';
import { NaberezhnyeChelnyScreen } from '@/screens/contacts/organizations/NaberezhnyeChelnyScreen.tsx';
import { NizhnekamskScreen } from '@/screens/contacts/organizations/NizhnekamskScreen.tsx';
import { NurlatScreen } from '@/screens/contacts/organizations/NurlatScreen.tsx';
import { ChistopolScreen } from '@/screens/contacts/organizations/ChistopolScreen.tsx';
import { WriteUsScreen } from '@/screens/contacts/write-us-screen/WriteUsScreen.tsx';
import { CallUsScreen } from '@/screens/contacts/call-us-screen/CallUsScreen.tsx';
import { NewsStack } from '@/navigation/stack/NewsStack.tsx';

import { ContactsStackParamList } from '@/navigation/types.tsx';


const screens: { name: keyof ContactsStackParamList; component: FC }[] = [
  // Organizations
  {
    name: 'AznakayevoScreen',
    component: AznakayevoScreen,
  },
  {
    name: 'BavlyScreen',
    component: BavlyScreen,
  },
  {
    name: 'BugulmaScreen',
    component: BugulmaScreen,
  },
  {
    name: 'JalilScreen',
    component: JalilScreen,
  },
  {
    name: 'ElabugaScreen',
    component: ElabugaScreen,
  },
  {
    name: 'ZainskScreen',
    component: ZainskScreen,
  },
  {
    name: 'KazanScreen',
    component: KazanScreen,
  },
  {
    name: 'LeninogorskScreen',
    component: LeninogorskScreen,
  },
  {
    name: 'NaberezhnyeChelnyScreen',
    component: NaberezhnyeChelnyScreen,
  },
  {
    name: 'NizhnekamskScreen',
    component: NizhnekamskScreen,
  },
  {
    name: 'NurlatScreen',
    component: NurlatScreen,
  },
  {
    name: 'ChistopolScreen',
    component: ChistopolScreen,
  },
  // Organizations End
  {
    name: 'BoardOfDirectorsScreen',
    component: BoardOfDirectorsScreen,
  },
  {
    name: 'CentralOfficeScreen',
    component: CentralOfficeScreen,
  },
  {
    name: 'RegionalNetworkScreen',
    component: RegionalNetworkScreen,
  },
  {
    name: 'WriteUsScreen',
    component: WriteUsScreen,
  },
  {
    name: 'CallUsScreen',
    component: CallUsScreen,
  },
];

const Stack = createNativeStackNavigator<ContactsStackParamList>();

export const ContactsStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="ContactsScreen"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="ContactsScreen" component={ContactsScreen} />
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
