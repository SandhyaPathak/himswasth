import {View, Text, StyleSheet, Image} from 'react-native';
import React from 'react';
import {Images} from '../../constants';
import {rH, rMS} from '../../styles/responsive';
import LottieView from 'lottie-react-native';
import Theme from '../../constants/Theme';

const Splash = () => {
  return (
    <View style={styles.container}>
      <Image source={Images.LogoOutline} style={styles.img} />
      <LottieView
        source={Images.LoaderAnimate}
        autoPlay
        loop
        style={styles.animation}
      />
    </View>
  );
};

export default Splash;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Theme.COLORS.WHITE,
  },
  img: {
    width: '100%',
    height: rH(40),
  },
  animation: {
    width: 200,
    height: 200,
  },
});
