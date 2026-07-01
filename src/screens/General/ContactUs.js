import {View, Text, StyleSheet, SafeAreaView} from 'react-native';
import React from 'react';
import PrimaryHeader from '../../components/headers/PrimaryHeader';

const ContactUs = () => {
  return (
    <SafeAreaView style={styles.container}>
      <PrimaryHeader text={'Contact Us'} />
    </SafeAreaView>
  );
};

export default ContactUs;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
