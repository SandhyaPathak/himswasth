import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  StyleSheet,
  ImageBackground,
  ScrollView,
  Image,
} from 'react-native';
import {useDispatch} from 'react-redux';
import {
  setCalIntake,
  setMacroNut,
} from '../../../redux/slices/globalStatesSlice';
import {CalculateMacroNuts} from '../../../utils/CalculateMacroNuts';
import PrimaryHeader from '../../../components/headers/PrimaryHeader';
import Theme from '../../../constants/Theme';
import {rFS, rMS} from '../../../styles/responsive';
import PrimaryBtn from '../../../components/buttons/PrimaryBtn';
import {Images} from '../../../constants';
import OverlayBlur from '../../../components/OverlayBlur';
import {useFocusEffect, useNavigation} from '@react-navigation/native';

const Nutrition = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const [formData, setFormData] = useState({
    gender: '',
    age: '',
    cm: '',
    weight: '',
    activityLevel: '',
    altitude: '',
  });
  const [tdee, setTdee] = useState(null);

  // Reset the state when screen is focused
  useFocusEffect(
    React.useCallback(() => {
      // Reset form data to initial values
      setFormData({
        gender: '',
        age: '',
        cm: '',
        weight: '',
        activityLevel: '',
        altitude: '',
      });
      setTdee(null);
      dispatch(setCalIntake(null));
      dispatch(setMacroNut({}));
    }, []),
  );

  const handleInputChange = (key, value) => {
    setFormData({...formData, [key]: value});
  };
  const handleSelectGender = gender => {
    setFormData(prevData => ({
      ...prevData,
      gender: gender, // Update only the gender field
    }));
  };
  const handleSubmit = () => {
    const {gender, age, cm, weight, activityLevel, altitude} = formData;

    if (!gender || !age || !cm || !weight || !activityLevel || !altitude) {
      Alert.alert('Error', 'Please fill out all the fields.');
      return;
    }

    // Calculate BMR based on gender
    let BMR;
    if (gender === 'Male') {
      BMR =
        88.362 +
        13.397 * Number(weight) +
        4.799 * Number(cm) -
        5.677 * Number(age);
    } else if (gender === 'Female') {
      BMR =
        447.593 +
        9.247 * Number(weight) +
        3.098 * Number(cm) -
        4.33 * Number(age);
    }

    // Calculate TDEE based on activity level
    let TDEE;
    switch (activityLevel) {
      case 'sedentary':
        TDEE = BMR * 1.2;
        break;
      case 'moderately_active':
        TDEE = BMR * 1.55;
        break;
      case 'active':
        TDEE = BMR * 1.725;
        break;
      case 'very_active':
        TDEE = BMR * 1.9;
        break;
      default:
        TDEE = BMR;
    }
    setTdee(TDEE);
    dispatch(setCalIntake(TDEE));

    // Calculate macronutrients based on altitude and TDEE
    const macronutrients = CalculateMacroNuts(altitude, TDEE, weight);
    // console.log('mac nut', macronutrients);

    dispatch(setMacroNut(macronutrients));
    navigation.navigate('AltitudeConsumption');
  };

  return (
    <SafeAreaView style={styles.container}>
      <PrimaryHeader text={'Nutrition'} />
      <ImageBackground source={Images.NutriBg} style={{flex: 1}}>
        <OverlayBlur />
        <ScrollView contentContainerStyle={styles.contentContainerStyle}>
          <Text style={styles.title}>
            Calculate your required minimum calorie intake
          </Text>

          {/* Gender Selection */}
          <Text style={styles.desc}>Select Gender:</Text>

          <View style={styles.radioGroup}>
            <View style={styles.radioInd}>
              <Image source={Images.Male} style={styles.maleIcon} />
              <TouchableOpacity
                style={[
                  styles.radioButton,
                  formData.gender === 'Male' && styles.selectedButton,
                ]}
                onPress={() => handleSelectGender('Male')}>
                <Text
                  style={[
                    styles.radioText,
                    formData.gender === 'Male' && styles.selectionText,
                  ]}>
                  Male
                </Text>
              </TouchableOpacity>
            </View>
            <View style={styles.radioInd}>
              <Image source={Images.Female} style={styles.maleIcon} />
              <TouchableOpacity
                style={[
                  styles.radioButton,
                  formData.gender === 'Female' && styles.selectedButton,
                ]}
                onPress={() => handleSelectGender('Female')}>
                <Text
                  style={[
                    styles.radioText,
                    formData.gender === 'Female' && styles.selectionText,
                  ]}>
                  Female
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <Text style={styles.desc}>How much do you weight (Kg)?</Text>

          <TextInput
            value={formData.weight}
            placeholder="Enter Your Weight in kg"
            keyboardType="numeric"
            onChangeText={value => handleInputChange('weight', value)}
            style={styles.textInput}
          />
          <Text style={styles.desc}>How tall are you (cm)?</Text>

          <TextInput
            value={formData.cm}
            placeholder="Enter Height (cm)"
            keyboardType="numeric"
            onChangeText={value => handleInputChange('cm', value)}
            style={styles.textInput}
          />
          <Text style={styles.desc}>How old are you (Years)?</Text>

          <TextInput
            value={formData.age}
            placeholder="Enter Age in Years"
            keyboardType="numeric"
            onChangeText={value => handleInputChange('age', value)}
            style={styles.textInput}
          />
          <Text style={styles.desc}>How active are you on daily basis?</Text>

          {/* Activity Level Selection */}
          <View style={styles.activeNess}>
            <View style={styles.activeNessInner}>
              <TouchableOpacity
                onPress={() => handleInputChange('activityLevel', 'sedentary')}
                style={styles.activeIndv}>
                <Image source={Images.Sedantary} style={styles.activeIcons} />
                <Text
                  style={[
                    styles.activityText,
                    formData.activityLevel === 'sedentary' &&
                      styles.selectedActivityText,
                  ]}>
                  Sedentary
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  handleInputChange('activityLevel', 'moderately_active')
                }
                style={styles.activeIndv}>
                <Image source={Images.ModActive} style={styles.activeIcons} />

                <Text
                  style={[
                    styles.activityText,
                    formData.activityLevel === 'moderately_active' &&
                      styles.selectedActivityText,
                  ]}>
                  Moderately Active
                </Text>
              </TouchableOpacity>
            </View>
            <View style={styles.activeNessInner}>
              <TouchableOpacity
                onPress={() => handleInputChange('activityLevel', 'active')}
                style={styles.activeIndv}>
                <Image source={Images.Active} style={styles.activeIcons} />

                <Text
                  style={[
                    styles.activityText,
                    formData.activityLevel === 'active' &&
                      styles.selectedActivityText,
                  ]}>
                  Active
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() =>
                  handleInputChange('activityLevel', 'very_active')
                }
                style={[styles.activeIndv, {marginRight: rMS(18)}]}>
                <Image source={Images.VeryActive} style={styles.activeIcons} />

                <Text
                  style={[
                    styles.activityText,
                    formData.activityLevel === 'very_active' &&
                      styles.selectedActivityText,
                  ]}>
                  Very Active
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <Text style={styles.desc}>Your current altitude (Range)?</Text>

          <TextInput
            value={formData.altitude}
            placeholder="Enter Altitude"
            keyboardType="numeric"
            onChangeText={value => handleInputChange('altitude', value)}
            style={styles.textInput}
          />

          <PrimaryBtn
            text={'Calculate your required minimum calorie intake'}
            onPress={handleSubmit}
            backgroundColor={Theme.COLORS.BTNPINK}
            marginTop={rMS(40)}
          />
        </ScrollView>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default Nutrition;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    color: Theme.COLORS.BLACK,
    fontWeight: '700',
    fontSize: rFS(2.2),
    textDecorationLine: 'underline',
    marginTop: rMS(10),
    paddingHorizontal: rMS(15),
  },
  desc: {
    color: Theme.COLORS.BLACK,
    fontWeight: '600',
    fontSize: rFS(2.2),
    marginTop: rMS(20),
    paddingHorizontal: rMS(15),
  },
  contentContainerStyle: {
    paddingBottom: rMS(20),
  },
  textInput: {
    backgroundColor: Theme.COLORS.WHITE,
    marginHorizontal: rMS(15),
    borderRadius: rMS(20),
    elevation: 4,
    paddingLeft: rMS(12),
    marginTop: rMS(10),
  },
  radioGroup: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: rMS(10),
  },
  radioButton: {
    width: 100,
    height: 50,
    borderWidth: 2,
    borderRadius: 25,
    borderColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  selectedButton: {
    backgroundColor: '#4CAF50',
  },
  radioText: {
    fontSize: rFS(2),
    color: Theme.COLORS.BLACKDOT,
  },
  selectionText: {
    fontSize: rFS(2),
    fontWeight: 'bold',
    color: Theme.COLORS.WHITE,
  },
  maleIcon: {
    width: rMS(50),
    height: rMS(50),
    resizeMode: 'contain',
  },
  radioInd: {
    alignItems: 'center',
    gap: rMS(5),
  },
  activeIcons: {
    width: rMS(80),
    height: rMS(80),
    resizeMode: 'contain',
  },
  activeNess: {
    backgroundColor: Theme.COLORS.LIGHTGREEN,
    marginHorizontal: rMS(15),
    marginTop: rMS(10),
    borderRadius: rMS(12),
    padding: rMS(20),
    alignItems: 'center',
    justifyContent: 'center',
    gap: rMS(25),
  },
  activeIndv: {
    alignItems: 'center',
    gap: rMS(10),
  },
  activeNessInner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
  },
  activityText: {
    fontSize: rFS(1.7),
    fontWeight: 'bold',
    color: Theme.COLORS.BLACK,
  },
  selectedActivityText: {
    fontSize: rFS(1.7),
    fontWeight: 'bold',
    backgroundColor: Theme.COLORS.ACTIVITYBLUE,
    color: Theme.COLORS.WHITE,
    paddingHorizontal: rMS(10),
    borderRadius: rMS(5),
    paddingVertical: rMS(2),
  },
});
