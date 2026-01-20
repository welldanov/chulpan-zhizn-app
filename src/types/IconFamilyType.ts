import React from 'react';
import Ionicons from '@react-native-vector-icons/ionicons';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';

type IoniconsName = React.ComponentProps<typeof Ionicons>['name'];

type MaterialDesignIconsName = React.ComponentProps<
  typeof MaterialDesignIcons
>['name'];

export type IconProps =
  | {
      iconFamily: 'ionicons';
      iconName: IoniconsName;
    }
  | {
      iconFamily: 'materialDesignIcons';
      iconName: MaterialDesignIconsName;
    };
