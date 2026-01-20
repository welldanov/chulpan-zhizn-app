import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { NavigatorScreenParams } from '@react-navigation/native';
import { WriteUsScreen } from '@/screens/contacts/write-us-screen/WriteUsScreen.tsx';
import { CallUsScreen } from '@/screens/contacts/call-us-screen/CallUsScreen.tsx';

// Root
export type RootStackParamList = {
  AppTabs: undefined;
};

// News
export type NewsStackParamList = {
  NewsScreen: undefined;
  NewYearCongratulationsScreen: undefined;
  WorkScheduleNovemberScreen: undefined;
  CompanyWorkingMode2021Screen: undefined;
  CompanyWorkingMode2020Screen: undefined;
  LicenseReissueScreen: undefined;
  InsuranceProtectionScreen: undefined;
  CapitalIncreaseScreen: undefined;
  SiteMarkingScreen: undefined;
  PensionTimeScreen: undefined;
  VehicleInsuranceNoticeScreen: undefined;
  AnnualMeetingNoticeScreen: undefined;
  PortfolioTransferCompletionScreen: undefined;
};

// Home
export type HomeStackParamList = {
  HomeScreen: undefined;
  AboutCompanyScreen: undefined;
  LicensesScreen: undefined;
  NewsStack: NavigatorScreenParams<NewsStackParamList>;
};

// Products
export type ProductsStackParamList = {
  NewsStack: NavigatorScreenParams<NewsStackParamList>;

  ProductsScreen: undefined;
  VoluntaryMixedInsuranceScreen: undefined;
  MixedInsuranceScreen: undefined;
  AccidentsScreen: undefined;
  GroupInsuranceScreen: undefined;
  PensionInsuranceScreen: undefined;
  AccidentsIllnessesScreen: undefined;
};

// Info
export type InfoStackParamList = {
  NewsStack: NavigatorScreenParams<NewsStackParamList>;

  InfoScreen: undefined;
  InfoClientsScreen: undefined;
  FinancialStatementsScreen: undefined;
  MsfoScreen: undefined;
  // MSFO SCREENS START
  Msfo2024Screen: undefined;
  Msfo2023Screen: undefined;
  Msfo2022Screen: undefined;
  Msfo2021Screen: undefined;
  Msfo2020Screen: undefined;
  Msfo2019Screen: undefined;
  Msfo2018Screen: undefined;
  Msfo2017Screen: undefined;
  Msfo2016Screen: undefined;
  Msfo2015Screen: undefined;
  Msfo2014Screen: undefined;
  Msfo2013Screen: undefined;
  Msfo2012Screen: undefined;
  // END
  BasicStandardsScreen: undefined;
  AgentsRegistryScreen: undefined;
  InactiveRulesReservePositionsScreen: undefined;
  WorkingConditionsScreen: undefined;
};

// Contacts
export type ContactsStackParamList = {
  NewsStack: NavigatorScreenParams<NewsStackParamList>;
  // ORGANIZATIONS SCREENS START
  AznakayevoScreen: undefined;
  BavlyScreen: undefined;
  BugulmaScreen: undefined;
  JalilScreen: undefined;
  ElabugaScreen: undefined;
  ZainskScreen: undefined;
  KazanScreen: undefined;
  LeninogorskScreen: undefined;
  NaberezhnyeChelnyScreen: undefined;
  NizhnekamskScreen: undefined;
  NurlatScreen: undefined;
  ChistopolScreen: undefined;
  // END

  ContactsScreen: undefined;
  BoardOfDirectorsScreen: undefined;
  CentralOfficeScreen: undefined;
  RegionalNetworkScreen: undefined;
  WriteUsScreen: undefined;
  CallUsScreen: undefined;
};

// Navigations
export type RootStackNavigation = NativeStackNavigationProp<RootStackParamList>;

export type NewsScreenNavigation =
  NativeStackNavigationProp<NewsStackParamList>;

export type HomeScreenNavigation =
  NativeStackNavigationProp<HomeStackParamList>;

export type ProductsScreenNavigation =
  NativeStackNavigationProp<ProductsStackParamList>;

export type InfoScreenNavigation =
  NativeStackNavigationProp<InfoStackParamList>;

export type ContactsScreenNavigation =
  NativeStackNavigationProp<ContactsStackParamList>;
