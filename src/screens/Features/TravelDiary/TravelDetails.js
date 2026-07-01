import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  ScrollView,
  ImageBackground,
} from 'react-native';
import React, {useState} from 'react';
import PrimaryHeader from '../../../components/headers/PrimaryHeader';
import PrimaryBtn from '../../../components/buttons/PrimaryBtn';
import Theme from '../../../constants/Theme';
import {rFS, rMS, rW} from '../../../styles/responsive';
import GPSIcon from 'react-native-vector-icons/FontAwesome6';
import CalIcon from 'react-native-vector-icons/FontAwesome';
import TimeIcon from 'react-native-vector-icons/Ionicons';
import PlusIcon from 'react-native-vector-icons/AntDesign';
import {Images} from '../../../constants';
import MapScreen from '../../../utils/MapScreen';

const TravelDetails = () => {
  const [textPreCondition, setTextPreCondition] = useState('');
  const [textHealthStat, setTextHealthStat] = useState('');
  const [textHighlight, setTextHighlight] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <PrimaryHeader text={'Travel Details'} />
      <MapScreen />
    </SafeAreaView>
  );
};

export default TravelDetails;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.COLORS.LIGHTGREENBTN,
  },
  textInput: {
    height: rMS(150),
    borderColor: 'gray',
    borderWidth: 1,
    padding: 10,
    fontSize: 16,
    textAlignVertical: 'top',
    marginHorizontal: rMS(20),
    marginTop: rMS(10),
    borderRadius: rMS(10),
  },
  textInputRound: {
    height: rMS(50),
    borderColor: 'gray',
    borderWidth: 1,
    padding: 10,
    fontSize: 16,
    marginHorizontal: rMS(20),
    marginTop: rMS(10),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: rMS(10),
  },
  content: {
    marginTop: rMS(20),
  },
  contentContainerStyle: {
    paddingBottom: rMS(20),
  },
  inputBox: {
    height: rMS(50),
    backgroundColor: Theme.COLORS.WHITE,
    width: rW(60),
    borderRadius: rMS(12),
    paddingHorizontal: rMS(10),
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: rMS(10),
  },
});
