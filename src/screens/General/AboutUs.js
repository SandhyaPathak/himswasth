import {View, Text, StyleSheet, SafeAreaView} from 'react-native';
import React from 'react';
import PrimaryHeader from '../../components/headers/PrimaryHeader';

const AboutUs = () => {
  return (
    <SafeAreaView style={styles.container}>
      <PrimaryHeader text={'About Us'} />
    </SafeAreaView>
  );
};

export default AboutUs;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
