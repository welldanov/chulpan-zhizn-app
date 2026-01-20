import React, { useEffect, useState } from 'react';
import { View, Pressable, StyleSheet, Platform, Keyboard } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import Ionicons from '@react-native-vector-icons/ionicons';

import { COLORS } from '@/constants/colors.ts';
import { TAB_BAR_HEIGHT } from '@/constants';

const TabBarIcon = ({
  focused,
  routeName,
}: {
  focused: boolean;
  routeName: string;
}) => {
  let iconName: React.ComponentProps<typeof Ionicons>['name'];

  switch (routeName) {
    case 'HomeTab':
      iconName = focused ? 'home' : 'home-outline';
      break;
    case 'ProductsTab':
      iconName = focused ? 'cube' : 'cube-outline';
      break;
    case 'InfoTab':
      iconName = focused ? 'book' : 'book-outline';
      break;
    case 'ContactsTab':
      iconName = focused ? 'call' : 'call-outline';
      break;
    default:
      iconName = 'help-outline';
  }

  return (
    <Ionicons
      name={iconName}
      size={24}
      color={focused ? COLORS.blue : COLORS.blackT75}
    />
  );
};

const TabBarBackground = ({ children }: { children: React.ReactNode }) => {
  return (
    <View
      style={[
        styles.tabBarContainer,
        {
          height: TAB_BAR_HEIGHT,
        },
      ]}
    >
      {children}
    </View>
  );
};

const TabItem = (props: any) => {
  const { onPress, onLongPress, isFocused, options, route } = props;

  return (
    <Pressable
      style={styles.tabItem}
      onPress={onPress}
      onLongPress={onLongPress}
      accessibilityRole="button"
      accessibilityState={isFocused ? { selected: true } : {}}
      accessibilityLabel={options.tabBarAccessibilityLabel}
      testID={options.tabBarTestID}
    >
      <TabBarIcon focused={isFocused} routeName={route.name} />

      {/*<Text*/}
      {/*  style={{*/}
      {/*    fontSize: 10,*/}
      {/*    marginTop: 2,*/}
      {/*    color: isFocused ? Colors.blue : Colors.blackT75,*/}
      {/*    fontWeight: isFocused ? '600' : '400',*/}
      {/*  }}*/}
      {/*>*/}
      {/*  {options.title || route.name}*/}
      {/*</Text>*/}
    </Pressable>
  );
};

export const BottomTabBar = ({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const showEvent =
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent =
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const showSub = Keyboard.addListener(showEvent, () => setVisible(false));
    const hideSub = Keyboard.addListener(hideEvent, () => setVisible(true));

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  return (
    visible && (
      <TabBarBackground>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          return (
            <TabItem
              key={route.key}
              onPress={onPress}
              onLongPress={onLongPress}
              isFocused={isFocused}
              options={options}
              route={route}
            />
          );
        })}
      </TabBarBackground>
    )
  );
};

const styles = StyleSheet.create({
  tabBarContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 15,
  },
  tabItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
