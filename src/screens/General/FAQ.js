import {View, Text, StyleSheet, SafeAreaView} from 'react-native';
import React from 'react';
import PrimaryHeader from '../../components/headers/PrimaryHeader';

const FAQ = () => {
  return (
    <SafeAreaView style={styles.container}>
      <PrimaryHeader text={'FAQ'} />
    </SafeAreaView>
  );
};

export default FAQ;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
