import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import React from 'react';
import Theme from '../../constants/Theme';
import {rFS, rMS} from '../../styles/responsive';
import {speakText, stopSpeaking} from '../../utils/speakText';

const SpeechBtns = ({text, marginVertical = 0}) => {
  return (
    <View style={[styles.btnCont, {marginVertical: marginVertical}]}>
      <TouchableOpacity style={styles.btnGreen} onPress={() => speakText(text)}>
        <Text style={styles.text}>SPEAK</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.btnRed} onPress={stopSpeaking}>
        <Text style={styles.text}>STOP</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SpeechBtns;
const styles = StyleSheet.create({
  btnCont: {
    flexDirection: 'row',
    alignSelf: 'center',
    gap: rMS(50),
  },
  btnGreen: {
    backgroundColor: Theme.COLORS.SPEECHGREEN,
    height: rMS(40),
    paddingHorizontal: rMS(20),
    borderRadius: rMS(20),
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnRed: {
    backgroundColor: Theme.COLORS.SPEECHRED,
    height: rMS(40),
    paddingHorizontal: rMS(20),
    borderRadius: rMS(20),
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: Theme.COLORS.WHITE,
    fontSize: rFS(2),
    fontWeight: '700',
  },
});
