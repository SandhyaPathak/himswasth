import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ImageBackground,
  Alert,
} from 'react-native';
import React, {useState} from 'react';
import PrimaryHeader from '../../../components/headers/PrimaryHeader';
import Theme from '../../../constants/Theme';
import {rFS, rH, rMS} from '../../../styles/responsive';
import PrimaryBtn from '../../../components/buttons/PrimaryBtn';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {Images} from '../../../constants';

const TravelDiary = () => {
  const navigation = useNavigation();
  const [selectedOption, setSelectedOption] = useState('');

  const handleGetStarted = () => {
    if (selectedOption === 'details') {
      navigation.navigate('TravelDetails');
    } else if (selectedOption === 'experience') {
      navigation.navigate('TravelExperience');
    } else if (selectedOption === 'history') {
      navigation.navigate('TravelHistory');
    } else {
      Alert.alert('Please select an option to proceed!');
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      // Reset form data to initial values

      setSelectedOption('');
    }, []),
  );

  return (
    <SafeAreaView style={styles.container}>
      <PrimaryHeader text={'Welcome Traveller !'} />
      <ImageBackground source={Images.TravelMan} style={{flex: 1}}>
        <View style={styles.overlay} />
        <View style={styles.content}>
          <TouchableOpacity
            style={[
              styles.optBtn,
              selectedOption === 'details' && {
                backgroundColor: Theme.COLORS.LIGHTGREEN,
              },
            ]}
            onPress={() => setSelectedOption('details')}>
            <Text style={styles.text}>Your trip details!</Text>
          </TouchableOpacity>
          {/* <TouchableOpacity
            style={[
              styles.optBtn,
              selectedOption === 'experience' && {
                backgroundColor: Theme.COLORS.LIGHTGREEN,
              },
            ]}
            onPress={() => setSelectedOption('experience')}>
            <Text style={styles.text}>Your trip experience!</Text>
          </TouchableOpacity> */}

          <TouchableOpacity
            style={[
              styles.optBtn,
              selectedOption === 'history' && {
                backgroundColor: Theme.COLORS.LIGHTGREEN,
              },
            ]}
            onPress={() => setSelectedOption('history')}>
            <Text style={styles.text}>Your travel history</Text>
          </TouchableOpacity>

          <PrimaryBtn
            text={'Get Started'}
            backgroundColor={Theme.COLORS.BTNGREEN}
            marginTop={rMS(50)}
            onPress={handleGetStarted}
          />
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default TravelDiary;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  text: {
    color: Theme.COLORS.BLACK,
    fontSize: rFS(2.7),
    textAlign: 'center',
  },
  optBtn: {
    backgroundColor: Theme.COLORS.WHITE,
    borderRadius: rMS(20),
    height: rMS(50),
    marginTop: rMS(20),
    marginHorizontal: rMS(20),
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(234, 234, 234, 0.6)',
  },
  content: {
    marginTop: rH(20),
  },
});
