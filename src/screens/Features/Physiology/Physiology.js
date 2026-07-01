import React, {useEffect, useRef, useState} from 'react';
import {
  Animated,
  Dimensions,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import CustomAnimatedScrollView from '../../../components/CustomAnimatedScrollView';
import PrimaryHeader from '../../../components/headers/PrimaryHeader';

const {width, height} = Dimensions.get('window');

const Physiology = () => {
  const scrollY = useRef(new Animated.Value(0)).current;
  const scrollViewRef = useRef(null);
  // Define the colors and the positions where they should appear
  const colors = ['#fc5052', '#fb8850', '#ffd880', '#fff080', '#2bee5f'];
  const numberOfColors = colors.length;
  const sectionHeight = height / (numberOfColors - 1);

  return (
    <SafeAreaView style={styles.container}>
      <PrimaryHeader text={'Altitude Tips'} />
      <ScrollView style={{flex: 1}}>
        <CustomAnimatedScrollView />
      </ScrollView>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  image: {
    width: '100%',
    height: height * 2,
  },
  colorOverlay: {
    position: 'absolute',
    width: '100%',
    height: height,
  },
});

export default Physiology;
