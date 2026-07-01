//custom loader
import {View, Text, StyleSheet, ActivityIndicator} from 'react-native';
import React from 'react';
import Theme from '../constants/Theme';
import {rMS, rW} from '../styles/responsive';

const CustomLoader = ({loadingStatus}) => {
  return (
    <>
      {loadingStatus && (
        <View style={styles.overlay}>
          <View style={styles.background}>
            <ActivityIndicator size="large" color={Theme.COLORS.PRIMARY} />
            <Text>Please Wait...</Text>
          </View>
        </View>
      )}
    </>
  );
};
const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  background: {
    backgroundColor: Theme.COLORS.WHITE,
    flexDirection: 'row',
    alignItems: 'center',
    gap: rMS(20),
    height: rMS(85),
    width: rW(90),
    paddingLeft: rMS(20),
  },
});
export default CustomLoader;
