import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ImageBackground,
} from 'react-native';
import React from 'react';
import PrimaryHeader from '../../../components/headers/PrimaryHeader';
import PrimaryBtn from '../../../components/buttons/PrimaryBtn';
import Theme from '../../../constants/Theme';
import {Images} from '../../../constants';
import {rMS, rV} from '../../../styles/responsive';
import {useNavigation} from '@react-navigation/native';

const Hydration = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <PrimaryHeader text={'Hydration'} />
      <ImageBackground source={Images.NutriBg} style={{flex: 1}}>
        <View
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            gap: rMS(30),
          }}>
          <PrimaryBtn
            text={'Calculate your minimum water intake'}
            backgroundColor={Theme.COLORS.BTNPINK}
            onPress={() => navigation.navigate('WaterIntake')}
          />
          <PrimaryBtn
            text={'Check your hydration status'}
            backgroundColor={Theme.COLORS.BTNPINK}
            onPress={() => navigation.navigate('HydrationStatus')}
          />
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default Hydration;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
