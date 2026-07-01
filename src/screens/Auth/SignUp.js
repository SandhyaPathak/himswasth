import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  ImageBackground,
  TouchableOpacity,
  Keyboard,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useForm, Controller} from 'react-hook-form';
import {useNavigation} from '@react-navigation/native';
import CustomLoader from '../../components/CustomLoader';
import Theme from '../../constants/Theme';
import {Images} from '../../constants';
import {rFS, rH, rMS, rV, rW} from '../../styles/responsive';
import PrimaryBtn from '../../components/buttons/PrimaryBtn';
import EyeOpenIcon from 'react-native-vector-icons/Entypo';
import EyeCloseIcon from 'react-native-vector-icons/Entypo';
import {useDispatch} from 'react-redux';
import {setIsAuthenticated, setIsNewUser} from '../../redux/slices/authSlice';
import LockIcon from 'react-native-vector-icons/Feather';
import EmailIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import ExclaimIcon from 'react-native-vector-icons/AntDesign';
import {email_dummy, password_dummy} from '../../constants/env';
import {showToast} from '../../utils/showToast';

const SignUp = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  const {
    control,
    setValue,
    handleSubmit,
    formState: {errors},
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const toggleShowPass = () => {
    setShowPass(!showPass);
  };

  const handleSignUp = data => {
    if (data.email === email_dummy && data.password === password_dummy) {
      showToast('Successfully logged in!');
      dispatch(setIsAuthenticated(true));
      dispatch(setIsNewUser(false));
    } else {
      showToast('Invalid email or password!');
    }
  };

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true);
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false);
      },
    );

    // Cleanup the listeners on unmount
    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);
  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground source={Images.LoginBg} style={{flex: 1}}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Him Swasth</Text>
          {!keyboardVisible && (
            <>
              <Text style={styles.description}>
                Your High-Altitude Companion Awaits!
              </Text>
              <Text style={styles.description}>
                Welcome to HIM SWASTH, your trusted partner for assessing your
                readiness to conquer new heights. No matter your destination,
                we're here to ensure your journey is safe, informed, and
                unforgettable.
              </Text>
            </>
          )}
        </View>
        <View
          style={[
            styles.inputContainer,
            {marginTop: keyboardVisible ? rH(6) : rH(1)},
          ]}>
          {!keyboardVisible && (
            <Text style={styles.description}>
              Sign up now and let's begin your altitude journey!
            </Text>
          )}
          <View style={styles.passwordContainer}>
            <EmailIcon
              name="email-outline"
              size={20}
              color={Theme.COLORS.BLACK}
            />
            <View style={styles.verticalLine}></View>
            <Controller
              control={control}
              rules={{
                required: true,
              }}
              render={({field: {onChange, onBlur, value}}) => (
                <TextInput
                  selectionColor={Theme.COLORS.TEXTGRAY}
                  style={styles.textInput}
                  onBlur={onBlur}
                  value={value}
                  placeholder="Enter your email address..."
                  onChangeText={onChange}
                />
              )}
              name="email"
            />
          </View>
          {errors.email && (
            <View style={styles.errContainer}>
              <ExclaimIcon
                name="exclamationcircleo"
                size={15}
                color={Theme.COLORS.ERRORRED}
              />
              <Text style={styles.validationError}>Please enter email!</Text>
            </View>
          )}
          <View
            style={[
              styles.passwordContainer,
              {justifyContent: 'space-between'},
            ]}>
            <View style={styles.passInnerCont}>
              <LockIcon name="lock" size={20} color={Theme.COLORS.BLACK} />
              <View style={styles.verticalLine}></View>

              <Controller
                control={control}
                rules={{
                  required: true,
                }}
                render={({field: {onChange, onBlur, value}}) => (
                  <TextInput
                    selectionColor={Theme.COLORS.TEXTGRAY}
                    style={styles.textInput}
                    onBlur={onBlur}
                    value={value}
                    placeholder="Enter a strong password..."
                    onChangeText={onChange}
                    secureTextEntry={!showPass}
                  />
                )}
                name="password"
              />
            </View>

            <TouchableOpacity style={styles.eyeBtn} onPress={toggleShowPass}>
              {showPass ? (
                <EyeOpenIcon name="eye" size={24} color={Theme.COLORS.BLACK} />
              ) : (
                <EyeCloseIcon
                  name="eye-with-line"
                  size={24}
                  color={Theme.COLORS.BLACK}
                />
              )}
            </TouchableOpacity>
          </View>
          {errors.password && (
            <View style={styles.errContainer}>
              <ExclaimIcon
                name="exclamationcircleo"
                size={15}
                color={Theme.COLORS.ERRORRED}
              />
              <Text style={styles.validationError}>Please enter password!</Text>
            </View>
          )}

          {/* //confirm password */}
          <View
            style={[
              styles.passwordContainer,
              {justifyContent: 'space-between'},
            ]}>
            <View style={styles.passInnerCont}>
              <LockIcon name="lock" size={20} color={Theme.COLORS.BLACK} />
              <View style={styles.verticalLine}></View>

              <Controller
                control={control}
                rules={{
                  required: true,
                }}
                render={({field: {onChange, onBlur, value}}) => (
                  <TextInput
                    selectionColor={Theme.COLORS.TEXTGRAY}
                    style={styles.textInput}
                    onBlur={onBlur}
                    value={value}
                    placeholder="Confirm your password..."
                    onChangeText={onChange}
                    secureTextEntry={!showPass}
                  />
                )}
                name="password"
              />
            </View>

            <TouchableOpacity style={styles.eyeBtn} onPress={toggleShowPass}>
              {showPass ? (
                <EyeOpenIcon name="eye" size={24} color={Theme.COLORS.BLACK} />
              ) : (
                <EyeCloseIcon
                  name="eye-with-line"
                  size={24}
                  color={Theme.COLORS.BLACK}
                />
              )}
            </TouchableOpacity>
          </View>
          {errors.password && (
            <View style={styles.errContainer}>
              <ExclaimIcon
                name="exclamationcircleo"
                size={15}
                color={Theme.COLORS.ERRORRED}
              />
              <Text style={styles.validationError}>Please enter password!</Text>
            </View>
          )}
          <PrimaryBtn
            text={'SIGN UP'}
            marginTop={rMS(25)}
            onPress={handleSubmit(handleSignUp)}
          />
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.newAcc}>Already have an account!</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>

      <CustomLoader loadingStatus={loading} />
    </SafeAreaView>
  );
};

export default SignUp;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.COLORS.WHITE,
  },
  title: {
    color: Theme.COLORS.WHITE,
    fontSize: rFS(4),
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  description: {
    color: Theme.COLORS.WHITE,
    fontSize: rFS(2.2),
    textAlign: 'center',
    fontWeight: '600',
    marginHorizontal: rMS(20),
    marginTop: rMS(20),
  },
  titleContainer: {
    marginTop: rMS(30),
  },
  input: {
    backgroundColor: Theme.COLORS.WHITE,
    height: rMS(50),
    borderRadius: rMS(40),
    elevation: 4,
    marginTop: rMS(15),
    justifyContent: 'center',
  },
  inputContainer: {
    marginTop: rH(18),
  },
  passwordContainer: {
    backgroundColor: Theme.COLORS.WHITE,
    height: rMS(50),
    marginHorizontal: rMS(20),
    borderRadius: rMS(40),
    paddingLeft: rMS(20),
    elevation: 4,
    marginTop: rMS(15),
    flexDirection: 'row',
    alignItems: 'center',
  },
  eyeBtn: {
    marginRight: rMS(20),
  },
  errContainer: {
    backgroundColor: Theme.COLORS.WHITE,
    marginTop: rMS(5),
    borderRadius: rMS(5),
    paddingVertical: rMS(1),
    marginHorizontal: rMS(20),
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: rMS(10),
  },
  validationError: {
    color: Theme.COLORS.ERRORRED,
    paddingLeft: rMS(10),
  },
  passInnerCont: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textInput: {
    paddingLeft: rMS(10),
    fontSize: rFS(2),
    width: rW(60),
  },
  verticalLine: {
    width: rMS(1),
    height: rMS(30),
    backgroundColor: Theme.COLORS.TEXTGRAY,
    marginLeft: rMS(8),
  },
  newAcc: {
    color: Theme.COLORS.WHITE,
    fontSize: rFS(2.2),
    textAlign: 'center',
    fontWeight: '600',
    marginHorizontal: rMS(20),
    marginTop: rMS(20),
    textDecorationLine: 'underline',
  },
});
