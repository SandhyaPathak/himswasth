import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import React from 'react';
import Theme from '../../constants/Theme';
import {rFS, rMS, rW} from '../../styles/responsive';

const PrimaryBtn = ({
  text,
  onPress,
  marginTop = 0,
  marginBottom = 0,
  backgroundColor = Theme.COLORS.LIGHTGREENBTN,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.btn,
        {
          marginTop: marginTop,
          marginBottom: marginBottom,
          backgroundColor: backgroundColor,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.8}>
      <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  );
};

export default PrimaryBtn;
const styles = StyleSheet.create({
  btn: {
    backgroundColor: Theme.COLORS.LIGHTGREENBTN,
    height: rMS(50),
    width: rW(90),
    alignSelf: 'center',
    borderRadius: rMS(10),
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  text: {
    color: Theme.COLORS.WHITE,
    fontWeight: '700',
    fontSize: rFS(2.2),
    textTransform: 'uppercase',
  },
});
