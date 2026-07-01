//helper showToast function

import {ToastAndroid} from 'react-native';

export const showToast = msg => {
  ToastAndroid.show(msg, ToastAndroid.SHORT, ToastAndroid.CENTER, 25, 50);
};
