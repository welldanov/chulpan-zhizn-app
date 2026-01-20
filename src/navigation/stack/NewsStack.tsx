import React, { FC } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { SCREEN_OPTIONS } from '@/constants';

import { NewsScreen } from '@/screens/news/NewsScreen.tsx';
import { NewYearCongratulationsScreen } from '@/screens/news/NewYearCongratulationsScreen.tsx';
import { WorkScheduleNovemberScreen } from '@/screens/news/WorkScheduleNovemberScreen.tsx';
import { CompanyWorkingMode2021Screen } from '@/screens/news/CompanyWorkingMode2021Screen.tsx';
import { CompanyWorkingMode2020Screen } from '@/screens/news/CompanyWorkingMode2020Screen.tsx';
import { LicenseReissueScreen } from '@/screens/news/LicenseReissueScreen.tsx';
import { InsuranceProtectionScreen } from '@/screens/news/InsuranceProtectionScreen.tsx';
import { CapitalIncreaseScreen } from '@/screens/news/CapitalIncreaseScreen.tsx';
import { SiteMarkingScreen } from '@/screens/news/SiteMarkingScreen.tsx';
import { PensionTimeScreen } from '@/screens/news/PensionTimeScreen.tsx';
import { VehicleInsuranceNoticeScreen } from '@/screens/news/VehicleInsuranceNoticeScreen.tsx';
import { AnnualMeetingNoticeScreen } from '@/screens/news/AnnualMeetingNoticeScreen.tsx';
import { PortfolioTransferCompletionScreen } from '@/screens/news/PortfolioTransferCompletionScreen.tsx';

import { NewsStackParamList } from '@/navigation/types.tsx';

const screens: { name: keyof NewsStackParamList; component: FC }[] = [
  {
    name: 'NewsScreen',
    component: NewsScreen,
  },
  {
    name: 'NewYearCongratulationsScreen',
    component: NewYearCongratulationsScreen,
  },
  {
    name: 'WorkScheduleNovemberScreen',
    component: WorkScheduleNovemberScreen,
  },
  {
    name: 'CompanyWorkingMode2021Screen',
    component: CompanyWorkingMode2021Screen,
  },
  {
    name: 'CompanyWorkingMode2020Screen',
    component: CompanyWorkingMode2020Screen,
  },
  {
    name: 'LicenseReissueScreen',
    component: LicenseReissueScreen,
  },
  {
    name: 'InsuranceProtectionScreen',
    component: InsuranceProtectionScreen,
  },
  {
    name: 'CapitalIncreaseScreen',
    component: CapitalIncreaseScreen,
  },
  {
    name: 'SiteMarkingScreen',
    component: SiteMarkingScreen,
  },
  {
    name: 'PensionTimeScreen',
    component: PensionTimeScreen,
  },
  {
    name: 'VehicleInsuranceNoticeScreen',
    component: VehicleInsuranceNoticeScreen,
  },
  {
    name: 'AnnualMeetingNoticeScreen',
    component: AnnualMeetingNoticeScreen,
  },
  {
    name: 'PortfolioTransferCompletionScreen',
    component: PortfolioTransferCompletionScreen,
  },
];

const Stack = createNativeStackNavigator<NewsStackParamList>();

export const NewsStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="NewsScreen"
      screenOptions={{ headerShown: false }}
    >
      {screens.map((screen, index) => (
        <Stack.Screen
          key={index}
          name={screen.name}
          component={screen.component}
          options={SCREEN_OPTIONS}
        />
      ))}
    </Stack.Navigator>
  );
};
