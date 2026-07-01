import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Alert,
  ScrollView,
  TouchableOpacity,
  TextInput,
  ImageBackground,
  Dimensions,
} from 'react-native';
import React, {useState} from 'react';
import PrimaryHeader from '../../components/headers/PrimaryHeader';
import Theme from '../../constants/Theme';
import {rFS, rMS, rW} from '../../styles/responsive';
import PrimaryBtn from '../../components/buttons/PrimaryBtn';
import {Picker} from '@react-native-picker/picker';
import {Images} from '../../constants';
import {defaultSOSMsg} from '../../constants/constants';
import Modal from 'react-native-modal';
import CheckBox from 'react-native-check-box';
import SendSMS from 'react-native-sms';

const {width} = Dimensions.get('window');

const Ams = () => {
  const [headache, setHeadache] = useState(0);
  const [gas, setGas] = useState(0);
  const [fatigue, setFatigue] = useState(0);
  const [dizziness, setDizziness] = useState(0);
  const [isVisibleModal, setIsVisibleModal] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [isChecked, setChecked] = useState(false);

  const [noHead, setNoHead] = useState(false);
  const [totalScore, setTotalScore] = useState(0);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');

  const handleCalculate = () => {
    if (headache === 0) setNoHead(true);
    setTotalScore(headache + gas + fatigue + dizziness);
    console.log(totalScore);
    setShowResult(true);
  };
  const toogleModal = () => {
    setIsVisibleModal(!isVisibleModal);
  };

  const handleCheckboxChange = () => {
    setChecked(!isChecked);
    if (isChecked === false) {
      setMessage(defaultSOSMsg);
    } else {
      setMessage('');
    }
  };

  const resetAMS = () => {
    setShowResult(false);
    setHeadache(0);
    setGas(0);
    setFatigue(0);
    setDizziness(0);
  };

  const sendMessage = () => {
    if (phoneNumber === '' || message === '') {
      Alert.alert('Error', 'Please enter both phone number and message');
      return;
    }

    SendSMS.send(
      {
        body: message,
        recipients: [phoneNumber],
        successTypes: ['sent', 'queued'],
        allowAndroidSendWithoutReadPermission: true,
      },
      (completed, cancelled, error) => {
        if (completed) {
          Alert.alert('Success', 'SMS sent successfully');
        } else if (cancelled) {
          Alert.alert('Error', 'SMS sending cancelled');
        } else {
          Alert.alert('Error', 'Failed to send SMS');
        }
      },
    );
  };
  return (
    <SafeAreaView style={styles.container}>
      <PrimaryHeader text={'AMS Score'} />
      <ImageBackground source={Images.MounIllus3} style={{flex: 1}}>
        {showResult ? (
          <ScrollView
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}>
            {totalScore === 0 || headache === 0 ? (
              <View>
                <Text style={styles.noAmsTxt}>No AMS</Text>
                <PrimaryBtn
                  text={'CALCULATE AMS SCORE'}
                  onPress={resetAMS}
                  marginTop={rMS(20)}
                  backgroundColor={Theme.COLORS.BTNPINK}
                />
              </View>
            ) : totalScore <= 3 ? (
              <>
                <View style={styles.lowRiskContainer}>
                  <Text style={styles.scoreText}>
                    Your Score is {totalScore}
                  </Text>
                  <Text style={styles.scoreText}>Low Risk</Text>
                  <Text style={styles.description}>
                    ⛰️ AMS risk score falls within the lower range
                  </Text>
                  <Text style={styles.description}>
                    ⛰️ Indicates a lower likelihood of experiencing severe
                    altitude sickness.
                  </Text>
                  <Text style={styles.description}>
                    ⛰️ Users are advised to continue acclimatizing and monitor
                    their health for any changes.
                  </Text>
                  <Text style={styles.tipsHeader}>
                    Low-Risk Acclimatization Tips:
                  </Text>
                  <Text style={styles.description}>
                    Drink plenty of fluids to stay hydrated. Gradually ascend to
                    higher altitudes. Maintain a slow and steady pace during
                    physical activities. Ensure adequate rest and sleep.
                  </Text>
                </View>
                <PrimaryBtn
                  text={'CALCULATE AMS SCORE'}
                  onPress={resetAMS}
                  marginTop={rMS(20)}
                  backgroundColor={Theme.COLORS.BTNPINK}
                />
              </>
            ) : totalScore > 3 && totalScore <= 6 ? (
              <>
                <View style={styles.moderateRiskContainer}>
                  <Text style={styles.scoreText}>
                    Your Score is {totalScore}
                  </Text>
                  <Text style={styles.scoreText}>Moderate Risk</Text>
                  <Text style={styles.description}>
                    AMS risk score falls within the moderate range.
                  </Text>
                  <Text style={styles.description}>
                    ⛰️ Indicates a moderate likelihood of experiencing altitude
                    sickness symptoms.
                  </Text>
                  <Text style={styles.description}>
                    ⛰️ Users are recommended to take precautionary measures and
                    follow acclimatization guidelines.
                  </Text>
                  <Text style={styles.tipsHeader}>
                    Moderate-Risk Acclimatization Tips:
                  </Text>
                  <Text style={styles.description}>
                    Take frequent breaks during ascent to rest and acclimatize.
                    Avoid alcohol and caffeine consumption. Monitor symptoms and
                    seek medical advice if they worsen. Consider staying at the
                    same altitude for an extra day to acclimatize.
                  </Text>
                </View>
                <PrimaryBtn
                  text={'CALCULATE AMS SCORE'}
                  onPress={resetAMS}
                  marginTop={rMS(20)}
                  backgroundColor={Theme.COLORS.BTNPINK}
                />
              </>
            ) : (
              <>
                <View style={styles.highRiskContainer}>
                  <Text style={styles.scoreText}>
                    Your Score is {totalScore}
                  </Text>
                  <Text style={styles.scoreText}>High Risk</Text>
                  <Text style={styles.description}>
                    ⛰️ AMS risk score falls within the higher range.
                  </Text>
                  <Text style={styles.description}>
                    ⛰️ Indicates a higher likelihood of experiencing severe
                    altitude sickness symptoms.
                  </Text>
                  <Text style={styles.description}>
                    ⛰️ Urges users to take immediate steps to acclimatize and
                    consider descending to lower altitudes if symptoms worsen.
                  </Text>
                  <Text style={styles.tipsHeader}>
                    High-Risk Acclimatization Tips:
                  </Text>
                  <Text style={styles.description}>
                    Descend to a lower altitude if symptoms worsen or persist.
                    Rest and hydrate adequately. Avoid further ascent until
                    symptoms improve significantly. Seek immediate medical
                    attention if symptoms become severe.
                  </Text>
                </View>

                <PrimaryBtn
                  text={'SOS'}
                  onPress={toogleModal}
                  backgroundColor={Theme.COLORS.GSPRED}
                  marginTop={rMS(20)}
                />
                <PrimaryBtn
                  text={'CALCULATE AMS SCORE'}
                  onPress={resetAMS}
                  marginTop={rMS(20)}
                />
              </>
            )}
          </ScrollView>
        ) : (
          <>
            <Text style={styles.title}>Rate your experience</Text>

            {/* ---------------Form------------- */}
            <View style={{marginTop: rMS(10)}}>
              <View>
                <Text style={styles.optionTxt}>Headache :</Text>

                <Picker
                  selectedValue={headache}
                  onValueChange={(itemValue, itemIndex) =>
                    setHeadache(itemValue)
                  }
                  selectionColor={'#8B4E4D'}
                  numberOfLines={2}
                  style={styles.picker}>
                  <Picker.Item label="0-None At All" value={0} />
                  <Picker.Item label="1-A Mild Headache" value={1} />
                  <Picker.Item label="2-Moderate Headache" value={2} />
                  <Picker.Item label="3-Severe Headache" value={3} />
                  {/* <Picker.Item label="4-Very High Headache" value={4} /> */}
                  {/* <Picker.Item label="5-Extreme Headache" value={5} /> */}
                </Picker>
              </View>
              <View>
                <Text style={styles.optionTxt}>
                  Gastrointestinal symptoms :
                </Text>

                <Picker
                  selectedValue={gas}
                  onValueChange={(itemValue, itemIndex) => setGas(itemValue)}
                  selectionColor={'#8B4E4D'}
                  style={styles.picker}>
                  <Picker.Item label="0-Good Appetite" value={0} />
                  <Picker.Item label="1-Poor Appetite/Nausea " value={1} />
                  <Picker.Item label="2-Moderate Nausea/Vomiting " value={2} />
                  <Picker.Item
                    label="3-Severe Nausea/Vomiting/Incapacitating "
                    value={3}
                  />
                  {/* <Picker.Item label="4-Very High " value={4} /> */}
                  {/* <Picker.Item label="5-Extreme " value={5} /> */}
                </Picker>
              </View>
              <View>
                <Text style={styles.optionTxt}>Fatigue/weakness :</Text>

                <Picker
                  selectedValue={fatigue}
                  onValueChange={(itemValue, itemIndex) =>
                    setFatigue(itemValue)
                  }
                  selectionColor={'#8B4E4D'}
                  style={styles.picker}>
                  <Picker.Item label="0-Not tired or weak" value={0} />
                  <Picker.Item label="1-Mild fatigue/weakness " value={1} />
                  <Picker.Item label="2-Moderate fatigue/weakness " value={2} />
                  <Picker.Item
                    label="3-Severe fatigue/weakness, incapacitating "
                    value={3}
                  />
                  {/* <Picker.Item
                      label="4-Severe fatigue/weakness, incapacitating "
                      value={4}
                    />
                    <Picker.Item label="5-Extreme " value={5} /> */}
                </Picker>
              </View>
              <View>
                <Text style={styles.optionTxt}>
                  Dizziness/light-headedness :
                </Text>

                <Picker
                  selectedValue={dizziness}
                  onValueChange={(itemValue, itemIndex) =>
                    setDizziness(itemValue)
                  }
                  selectionColor={'#8B4E4D'}
                  style={styles.picker}>
                  <Picker.Item
                    label="0-No Dizziness/light-headedness"
                    value={0}
                  />
                  <Picker.Item
                    label="1-No dizziness/light-headedness "
                    value={1}
                  />
                  <Picker.Item
                    label="2-Mild dizziness/light-headedness "
                    value={2}
                  />
                  <Picker.Item
                    label="3-Moderate dizziness/light-headedness "
                    value={3}
                  />
                  <Picker.Item
                    label="4-Severe dizziness/light-headedness, incapacitating "
                    value={4}
                  />
                  {/* <Picker.Item label="5-Extreme " value={5} /> */}
                </Picker>
              </View>
            </View>

            {/* ---------------- */}
            <PrimaryBtn
              onPress={handleCalculate}
              text={'Calculate your AMS'}
              backgroundColor={Theme.COLORS.BTNPINK}
              marginTop={rMS(20)}
            />
          </>
        )}
      </ImageBackground>
      <Modal isVisible={isVisibleModal} animationIn={'slideInUp'}>
        <View style={styles.modalCont}>
          <View style={styles.dialogBox}>
            <Text
              style={{
                color: 'black',
                fontWeight: '700',
                fontSize: 18,
                marginBottom: 10,
              }}>
              SOS
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Enter Phone Number"
              keyboardType="phone-pad"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
            />
            <TextInput
              style={styles.input}
              placeholder="Type your message"
              value={message}
              onChangeText={setMessage}
            />
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <CheckBox
                style={styles.checkbox}
                isChecked={isChecked}
                onClick={handleCheckboxChange}
                checkBoxColor={isChecked ? '#238CC5' : undefined}
              />
              <Text style={styles.predMsg}>Use Predefined SOS Message?</Text>
            </View>
            <View style={styles.buttonContainer}>
              <TouchableOpacity onPress={sendMessage} style={styles.boxBnt}>
                <Text style={styles.btntext}>Send Message</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={toogleModal} style={styles.boxBnt}>
                <Text style={styles.btntext}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default Ams;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  modalCont: {
    backgroundColor: '#E7D2A8',
    borderRadius: 15,
    flex: 1,
    position: 'absolute',
    width: rW(90),
    alignSelf: 'center',
    padding: 20,
    // width: "95%",
  },
  title: {
    color: Theme.COLORS.BLACK,
    fontWeight: '700',
    fontSize: rFS(3),
    marginTop: rMS(10),
    paddingHorizontal: rMS(15),
  },
  optionTxt: {
    color: Theme.COLORS.BLACK,
    fontWeight: '700',
    fontSize: rFS(2),
    paddingHorizontal: rMS(15),
    marginVertical: rMS(8),
  },
  picker: {
    color: '#222',
    backgroundColor: '#fff',
    borderRadius: 8,
    marginHorizontal: rMS(15),
  },
  input: {
    height: 40,
    borderColor: '#667085',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  checkbox: {
    margin: 2,
    width: 18,
    height: 18,
  },
  scrollView: {
    paddingBottom: rMS(20),
  },
  lowRiskContainer: {
    padding: 20,
    marginTop: 20,
    backgroundColor: '#E1F5FE',
    borderRadius: 20,
    marginHorizontal: rMS(15),
  },
  moderateRiskContainer: {
    padding: 20,
    marginTop: 20,
    backgroundColor: '#FFF9C4',
    borderRadius: 20,
    marginHorizontal: rMS(15),
  },
  highRiskContainer: {
    padding: 20,
    marginTop: 20,
    backgroundColor: '#e65e77',
    borderRadius: 20,
    marginHorizontal: rMS(15),
  },
  scoreText: {
    fontSize: rFS(3.5),
    fontWeight: 'bold',
    textAlign: 'center',
    color: Theme.COLORS.BLACK,
  },
  description: {
    marginTop: 10,
    fontSize: rFS(2),
    color: Theme.COLORS.BLACK,
  },
  tipsHeader: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: 'bold',
  },
  noAmsTxt: {
    color: Theme.COLORS.BLACK,
    fontWeight: '700',
    fontSize: rFS(3),
    marginTop: rMS(10),
    paddingHorizontal: rMS(15),
  },
  checkbox: {
    margin: 2,
    width: 18,
    height: 18,
  },
  predMsg: {
    color: '#000',
    fontSize: 14,
    marginLeft: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: rMS(20),
  },
  boxBnt: {
    backgroundColor: '#238CC5',
    borderRadius: 8,
    height: rMS(35),
    width: 130,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  btntext: {color: 'white', fontWeight: '700'},
});
