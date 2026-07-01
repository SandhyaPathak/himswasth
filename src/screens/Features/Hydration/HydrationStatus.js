import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ImageBackground,
  Image,
  TouchableOpacity,
  ToastAndroid,
} from 'react-native';
import React, {useState} from 'react';
import PrimaryHeader from '../../../components/headers/PrimaryHeader';
import PrimaryBtn from '../../../components/buttons/PrimaryBtn';
import Theme from '../../../constants/Theme';
import {Images} from '../../../constants';
import {rFS, rH, rMS, rV, rW} from '../../../styles/responsive';
import {showToast} from '../../../utils/showToast';
import OverlayBlur from '../../../components/OverlayBlur';

const HydrationStatus = ({isVisible, setIsVisible}) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const options = [
    {id: 1, label: '1) Light Yellow'},
    {id: 2, label: '2) Pale Yellow'},
    {id: 3, label: '3) Dark Yellow'},
    {id: 4, label: '4) Amber or Honey-Colored'},
    {id: 5, label: '5) Brown or Dark Yellow'},
  ];

  const handleSelectOption = id => {
    setSelectedOption(id);
  };

  const InitialOptions = () => {
    return (
      <View style={styles.container}>
        <Image source={Images.WaterDrink} style={styles.waterDrinkImg} />
        <Image source={Images.DropColors} style={styles.dropColorImg} />
        <View>
          <Text style={styles.description}>
            Staying hydrated is crucial for overall health and well-being.
            Monitoring your hydration status can be done easily by observing the
            color of your urine. Use the following guide to assess your
            hydration level.
          </Text>

          <Text style={[styles.headerText, {marginTop: rV(80)}]}>
            Instructions for Use:
          </Text>

          <Text style={styles.instructionsDetail}>
            To check your hydration status, observe the color of your urine.
            Compare it to the colors on the guide. Then, select the closest
            match from the following options:
          </Text>

          <View style={styles.instructionOptions}>
            {options.map(option => (
              <TouchableOpacity
                key={option.id}
                onPress={() => handleSelectOption(option.id)}>
                <Text
                  style={[
                    styles.optionText,
                    selectedOption === option.id && styles.selectedText,
                  ]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <PrimaryBtn
          backgroundColor={Theme.COLORS.GREENBTN}
          text={'Next'}
          onPress={() => {
            if (selectedOption) {
              setShowResult(true);
            } else {
              showToast('Please make a selection in order to proceed!');
            }
          }}
        />
      </View>
    );
  };

  const LightYellowOption = () => {
    return (
      <View style={styles.container}>
        <View>
          <Text style={styles.resultTitle}>Interpretation:</Text>

          <Text style={styles.resultHeader}>Light Yellow:</Text>

          <Text style={styles.resultText}>
            You are well-hydrated. Keep up the good work!
          </Text>
        </View>
        <Image source={Images.GirlBottle} style={styles.imgLightYellow} />
      </View>
    );
  };

  const DarkYellowOption = () => {
    return (
      <View style={styles.container}>
        <View>
          <Text style={styles.resultTitle}>Interpretation:</Text>

          <Text style={styles.resultHeader}>Dark Yellow:</Text>

          <Text style={styles.resultText}>
            You may be mildly dehydrated! Increase your water intake to ensure
            proper hydration.
          </Text>
        </View>
        <Image source={Images.BottleSplash} style={styles.imgLightYellow} />
      </View>
    );
  };

  const AmberYellowOption = () => {
    return (
      <View style={styles.container}>
        <View>
          <Text style={styles.resultTitle}>Interpretation:</Text>

          <Text style={styles.resultHeader}>Amber or Honey-Colored:</Text>

          <Text style={styles.resultText}>
            You are moderately dehydrated! It's essential to drink more water
            immediately to rehydrate.
          </Text>
        </View>
        <Image source={Images.BottleSplash} style={styles.imgLightYellow} />
      </View>
    );
  };

  const BrownYellowOption = () => {
    return (
      <View style={styles.container}>
        <View>
          <Text style={styles.resultTitle}>Interpretation:</Text>

          <Text style={styles.resultHeader}>Brown or Dark Yellow:</Text>

          <Text style={styles.resultText}>
            You are severely dehydrated! Seek medical attention promptly and
            prioritize rehydration.
          </Text>
        </View>
        <Image source={Images.DrinkMore} style={styles.imgLightYellow} />
      </View>
    );
  };

  const PaleYellowOption = () => {
    return (
      <View style={styles.container}>
        <View>
          <Text style={styles.resultTitle}>Interpretation:</Text>

          <Text style={styles.resultHeader}>Pale Yellow:</Text>

          <Text style={styles.resultText}>
            You are adequately hydrated! Continue your hydration routine.
          </Text>
        </View>
        <Image source={Images.GirlBottle} style={styles.imgLightYellow} />
      </View>
    );
  };

  const renderOptionComponent = () => {
    switch (selectedOption) {
      case 1:
        return <LightYellowOption />;
      case 2:
        return <PaleYellowOption />;
      case 3:
        return <DarkYellowOption />;
      case 4:
        return <AmberYellowOption />;
      case 5:
        return <BrownYellowOption />;
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.fullScreenContainer}>
      <PrimaryHeader text={'Hydration Status'} />
      <ImageBackground source={Images.NutriBg} style={{flex: 1}}>
        <OverlayBlur />

        <View style={{flex: 1, marginHorizontal: rMS(20)}}>
          <Text style={styles.headerText}>Check your hydration status</Text>
          {showResult ? renderOptionComponent() : <InitialOptions />}
          {showResult && (
            <PrimaryBtn
              text={'Go back'}
              marginBottom={rMS(20)}
              backgroundColor={Theme.COLORS.BTNPINK}
              onPress={() => {
                // setIsVisible(false);
                setSelectedOption(null);
                setShowResult(false);
              }}
            />
          )}
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  fullScreenContainer: {
    flex: 1,
    backgroundColor: Theme.COLORS.WHITE,
  },
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingBottom: 20,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  headerText: {
    fontSize: rFS(2.5),
    color: Theme.COLORS.BLACK,
    fontWeight: '700',
    marginTop: rMS(10),
    textDecorationLine: 'underline',
  },
  description: {
    marginVertical: 10,
    fontWeight: 'bold',
    fontSize: rFS(2),
    color: Theme.COLORS.BLACK,
  },
  instructions: {
    textDecorationLine: 'underline',
    marginTop: 5,
    fontWeight: 'bold',
    fontSize: 16,
    backgroundColor: '#E55E76',
    paddingHorizontal: 10,
    alignSelf: 'flex-start',
  },
  instructionsDetail: {
    marginVertical: 10,
    fontWeight: 'bold',
    fontSize: rFS(2),
    color: Theme.COLORS.BLACK,
  },
  optionText: {
    marginTop: rMS(5),
    fontWeight: 'bold',
    color: 'black',
    fontSize: rFS(2),
  },
  selectedText: {
    color: 'white',
    backgroundColor: '#E55E76',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
    alignSelf: 'flex-start',
  },
  nextButton: {
    backgroundColor: '#2A9D8F',
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultTitle: {
    marginVertical: 10,
    fontWeight: 'bold',
    fontSize: rFS(2.5),
    color: Theme.COLORS.BLACK,
  },
  resultHeader: {
    textDecorationLine: 'underline',
    marginTop: 5,
    fontWeight: 'bold',
    fontSize: rFS(3),
    // backgroundColor: '#E55E76',
    // paddingHorizontal: 10,
    alignSelf: 'flex-start',
    color: Theme.COLORS.BLACK,
  },
  resultText: {
    fontWeight: '800',
    textAlign: 'center',
    marginTop: rMS(10),
    fontSize: rFS(3),
  },
  imgLightYellow: {
    width: rW(80),
    height: rMS(250),
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: rMS(20),
  },
  waterDrinkImg: {
    width: 160,
    resizeMode: 'contain',
    position: 'absolute',
    right: 0,
    top: 15,
    opacity: 0.3,
  },
  dropColorImg: {
    width: rMS(90),
    resizeMode: 'contain',
    position: 'absolute',
    right: rMS(20),
    top: rH(35),
  },
  instructionOptions: {
    marginTop: rMS(20),
  },
});

export default HydrationStatus;
