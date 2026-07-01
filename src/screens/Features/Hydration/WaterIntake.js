import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
  ImageBackground,
} from 'react-native';
import React, {useState} from 'react';
import PrimaryHeader from '../../../components/headers/PrimaryHeader';
import {rFS, rMS, rV, rW} from '../../../styles/responsive';
import Theme from '../../../constants/Theme';
import {Images} from '../../../constants';
import PrimaryBtn from '../../../components/buttons/PrimaryBtn';
import {useNavigation} from '@react-navigation/native';
import OverlayBlur from '../../../components/OverlayBlur';

const WaterIntake = () => {
  const navigation = useNavigation();

  const [weight, setWeight] = useState('');
  const [water, setWater] = useState('');
  const [showResult, setShowResult] = useState(false);

  const calcWater = () => {
    if (!weight) {
      Alert.alert(
        'Error',
        'Please fill in your weight to proceed!',
        [
          {
            text: 'Ok',
            // onPress: () => Alert.alert('Cancel Pressed'),
            style: 'cancel',
          },
        ],
        {
          cancelable: false,
        },
      );
    } else {
      const calc = Number(weight) * 0.03;

      setWater(calc.toFixed(2));
      setShowResult(true);
    }
  };
  const IntakeCard = () => {
    return (
      <>
        <View style={styles.innerContainer}>
          <View>
            <Text style={styles.mainText}>
              Your minimum required {'\n'}water intake is
            </Text>
            <Text style={styles.subText}>Add 1-1.15 L additional!</Text>
          </View>

          <View style={styles.outerCircle}>
            <View style={styles.innerCircle}>
              <Text style={styles.waterText}>{water} L</Text>
            </View>
          </View>
        </View>

        <Text style={styles.additionalText}>
          To better acclimatize to high altitude stress, we recommend increasing
          your water intake by an additional 1-1.5 liters on top of your
          calculated minimum water intake. Adequate hydration is crucial for
          your body to adjust to the challenges of high altitude environments.
          By providing your body with extra hydration, you can help alleviate
          symptoms of altitude sickness and support your overall well-being
          during your time at higher elevations. Stay hydrated!
        </Text>

        <PrimaryBtn
          text={'Browse Menu'}
          backgroundColor={Theme.COLORS.GREENBTN}
          marginTop={rMS(30)}
          onPress={() => navigation.navigate('HydrationMenu')}
        />
        <PrimaryBtn
          text={'Go Back'}
          backgroundColor={Theme.COLORS.BTNPINK}
          marginTop={rMS(30)}
          onPress={() => {
            setWater('');
            setWeight('');
            setShowResult(false);
          }}
        />
      </>
    );
  };
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: 'white'}}>
      <PrimaryHeader text={'Water Intake'} />

      {showResult ? (
        <ImageBackground source={Images.NutriBg} style={{flex: 1}}>
          <OverlayBlur />
          <IntakeCard />
        </ImageBackground>
      ) : (
        <View style={{flex: 1, backgroundColor: '#E1F5FE'}}>
          <ImageBackground source={Images.NutriBg} style={{flex: 1}}>
            <OverlayBlur />
            <Text style={styles.title}>
              Calculate your minimum water intake
            </Text>
            <Image
              source={Images.Weight}
              style={{
                width: rW(90),
                height: rMS(170),
                resizeMode: 'contain',
                alignSelf: 'center',
                marginTop: rMS(20),
              }}
            />
            <Text style={styles.desc}>How much do you weigh (Kg)?</Text>
            <TextInput
              placeholder="Enter Your Weight in kg"
              keyboardType="numeric"
              onChangeText={setWeight}
              style={styles.textInput}
            />
            <PrimaryBtn
              text={'next'}
              backgroundColor={Theme.COLORS.BTNPINK}
              marginTop={rMS(30)}
              onPress={calcWater}
            />
          </ImageBackground>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#E55E76', // bg-app13 color
    paddingHorizontal: 20, // px-5
    paddingBottom: 20, // pb-5
    borderRadius: 20, // rounded-2xl
    shadowColor: '#000', // shadow-2xl equivalent
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  innerContainer: {
    backgroundColor: Theme.COLORS.BTNPINK,
    height: 120,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: rMS(20),
    paddingHorizontal: 12, // px-3
    flexDirection: 'row',
    marginHorizontal: rMS(20),
  },
  mainText: {
    fontSize: rFS(2),
    fontWeight: 'bold',
    color: 'white',
  },
  subText: {
    fontSize: 14, // text-sm
    fontWeight: 'bold',
    color: '#FFA19E',
    marginTop: 8, // mt-2
    fontStyle: 'italic',
  },
  outerCircle: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E6E6FA', // light background for outer circle
    borderRadius: 50,
    width: 80,
    height: 80,
    marginLeft: 20,
  },
  innerCircle: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white', // white inner circle
    borderRadius: 50,
    width: 60,
    height: 60,
  },
  waterText: {
    fontWeight: 'bold',
    fontSize: rFS(2),
    color: Theme.COLORS.BLACK,
  },
  additionalText: {
    marginTop: rMS(16),
    fontStyle: 'italic',
    textAlign: 'justify',
    fontWeight: '500',
    marginHorizontal: rMS(20),
  },
  button: {
    backgroundColor: '#000', // bg-app2
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    width: '40%',
    marginTop: 12, // mt-3
  },
  buttonText: {
    fontSize: 14, // text-sm
    fontWeight: 'bold',
    color: 'white',
  },
  title: {
    fontSize: rFS(2.5),
    color: Theme.COLORS.BLACK,
    fontWeight: '700',
    marginTop: rMS(10),
    marginLeft: rMS(20),
  },
  desc: {
    color: Theme.COLORS.BLACK,
    fontWeight: '600',
    fontSize: rFS(2.2),
    marginTop: rMS(20),
    paddingHorizontal: rMS(15),
  },
  textInput: {
    backgroundColor: Theme.COLORS.WHITE,
    marginHorizontal: rMS(15),
    borderRadius: rMS(20),
    elevation: 4,
    paddingLeft: rMS(12),
    marginTop: rMS(10),
  },
});

export default WaterIntake;
