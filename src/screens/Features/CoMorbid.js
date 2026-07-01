import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ImageBackground,
  TouchableOpacity,
  FlatList,
  Alert,
  Image,
  ScrollView,
} from 'react-native';
import React, {useState} from 'react';
import PrimaryHeader from '../../components/headers/PrimaryHeader';
import PrimaryBtn from '../../components/buttons/PrimaryBtn';
import {rFS, rMS} from '../../styles/responsive';
import {Images} from '../../constants';
import Theme from '../../constants/Theme';
import {healthAdvisories} from '../../constants/healthAdvisories';
import {Picker} from '@react-native-picker/picker';

const CoMorbid = () => {
  const [selectedDisease, setSelectedDisease] = useState(null);
  const [hasSelectedDisease, setHasSelectedDisease] = useState(false); // Initial state: false
  const [selectedAltitude, setSelectedAltitude] = useState(null);
  const [hasSelectedAltitude, setHasSelectedAltitude] = useState(false); // Initial state: false
  const [showOptions, setShowOptions] = useState(true);
  const [healthTips, setHealthTips] = useState(null);

  const handleReset = () => {
    setSelectedDisease(null);
    setSelectedAltitude(null);
    setHasSelectedDisease(false);
    setHasSelectedAltitude(false);
    setHealthTips(null); // Reset health tips to clear previous advisory
    setShowOptions(true); // Optionally, reset the display state if needed
  };

  const handleAltitudeChange = altitude => {
    setSelectedAltitude(altitude);
    setHasSelectedAltitude(true);
    const advisory = selectedDisease?.ranges?.find(
      range => range.altitudeRange === altitude,
    );
    //  Check if advisory is found and update healthTips accordingly
    if (advisory) {
      if (advisory.type === 'Optimum') {
        setHealthTips({
          advisory: advisory.advisory, // Set advisory tips
          tips: advisory.tips,
        });
      } else if (advisory.type === 'Exceeds') {
        setHealthTips({
          warning: advisory.warning,
          risk: advisory.risk,
          action: advisory.action,
        });
      }
    } else {
      // Reset healthTips if no advisory is found
      setHealthTips(null);
    }
  };

  const handleSubmit = () => {
    if (selectedDisease && selectedAltitude) {
      setShowOptions(false);
    } else {
      Alert.alert('Alert', 'Please select both disease and altitude range.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <PrimaryHeader text={'Co-Morbidity'} />
      <ImageBackground source={Images.RoughMoun} style={{flex: 1}}>
        <View style={styles.overlay} />

        {showOptions ? (
          <>
            <Text style={styles.desc}>Pre-Existing Condition</Text>

            {/* //place date picker here */}
            <View style={styles.diseaseSelectorCont}>
              <Picker
                style={styles.picker}
                selectedValue={selectedDisease}
                onValueChange={itemValue => {
                  setSelectedDisease(itemValue);
                  setHasSelectedDisease(true);
                  setSelectedAltitude(null); // Reset altitude selection when disease changes
                }}>
                <Picker.Item label="Select Disease" value={null} />
                {healthAdvisories.map((disease, index) => (
                  <Picker.Item
                    key={index}
                    label={disease.disease} // Assuming `name` is the property that holds disease names
                    value={disease}
                  />
                ))}
              </Picker>
            </View>

            <Text style={styles.desc}>Select Altitude Range</Text>
            {/* //place date picker here */}
            <View style={styles.altitudeSelectorCont}>
              <Picker
                style={styles.picker}
                selectedValue={selectedAltitude}
                onValueChange={itemValue => {
                  handleAltitudeChange(itemValue);
                }}
                enabled={hasSelectedDisease} // Enable only if a disease is selected
                multiline={true}
                numberOfLines={2}>
                <Picker.Item label="Select Altitude Range" value={null} />
                {selectedDisease?.ranges &&
                  selectedDisease.ranges.map((range, index) => (
                    <Picker.Item
                      key={index}
                      label={range.altitudeRange} // Assuming `range` has a property called `range` for display
                      value={range.altitudeRange}
                    />
                  ))}
              </Picker>
            </View>
          </>
        ) : (
          <ScrollView contentContainerStyle={styles.contentContainerStyle}>
            <Text style={styles.desc}>Selected Advisory Details</Text>
            {healthTips && healthTips.advisory && (
              <>
                <Text style={styles.desc}>Advisory</Text>
                <View style={styles.whiteBg}>
                  <Text style={styles.text}>{healthTips.advisory}</Text>
                </View>
                <Text style={styles.desc}>Tips</Text>
                <View style={styles.whiteBg}>
                  <Text style={styles.text}>{healthTips.tips}</Text>
                </View>
              </>
            )}
            {healthTips && healthTips.warning && (
              <>
                <Text style={styles.desc}>Warning</Text>
                <View style={styles.pinkBg}>
                  <Image source={Images.Alert} style={styles.alert} />
                  <Text style={styles.text}>{healthTips.warning}</Text>
                </View>
                <Text style={styles.desc}>Risk</Text>
                <View style={styles.whiteBg}>
                  <Text style={styles.text}>{healthTips.risk}</Text>
                </View>
                <Text style={styles.desc}>Action</Text>
                <View style={styles.whiteBg}>
                  <Text style={styles.text}>{healthTips.action}</Text>
                </View>
              </>
            )}
          </ScrollView>
        )}
        <PrimaryBtn
          text={showOptions ? 'NEXT' : 'GO BACK'}
          marginTop={rMS(50)}
          marginBottom={rMS(20)}
          backgroundColor={Theme.COLORS.BTNPINK}
          onPress={showOptions ? handleSubmit : handleReset}
        />
      </ImageBackground>
    </SafeAreaView>
  );
};

export default CoMorbid;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(234, 234, 234, 0.6)',
  },
  desc: {
    color: Theme.COLORS.BLACK,
    fontWeight: '600',
    fontSize: rFS(2.2),
    marginTop: rMS(20),
    paddingHorizontal: rMS(15),
  },
  diseaseSelectorCont: {
    marginTop: rMS(10),
  },
  button: {
    padding: 15,
    backgroundColor: '#4CAF50',
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  droplistCont: {
    backgroundColor: '#fff',
    borderRadius: 5,
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 5,
  },
  dropdownList: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  dropDownText: {
    fontSize: 16,
    color: '#333',
  },
  altitudeSelectorCont: {
    marginTop: rMS(10),
  },
  pinkBg: {
    backgroundColor: 'pink',
    marginHorizontal: rMS(15),
    marginTop: rMS(10),
    padding: rMS(10),
    elevation: 4,
  },
  whiteBg: {
    backgroundColor: Theme.COLORS.WHITE,
    marginHorizontal: rMS(15),
    marginTop: rMS(10),
    padding: rMS(10),
    elevation: 4,
  },
  text: {
    color: Theme.COLORS.BLACK,
    fontWeight: '600',
    fontSize: rFS(2),
    elevation: 4,
  },
  alert: {
    width: rMS(40),
    height: rMS(40),
    alignSelf: 'center',
  },
  alertCont: {
    width: rMS(55),
    height: rMS(55),
    borderColor: 'red',
    borderWidth: 2,
    borderRadius: rMS(50),
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentContainerStyle: {
    paddingBottom: rMS(20),
  },
  picker: {
    color: '#222',
    backgroundColor: '#fff',
    borderRadius: 8,
    marginHorizontal: rMS(15),
  },
});
