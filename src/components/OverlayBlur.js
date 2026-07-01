import {View, Text, StyleSheet} from 'react-native';
import React from 'react';

const OverlayBlur = () => {
  return <View style={styles.overlay} />;
};

export default OverlayBlur;
const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(234, 234, 234, 0.6)',
  },
});
