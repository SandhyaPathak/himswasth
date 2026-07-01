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

const Login = () => {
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

  const handleLogin = data => {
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
                Him Swasth is here to make your high-altitude adventures
                memorable and secure. Whether you're a trekker, traveler, or
                thrill-seeker, our app ensures that you're prepared for every
                ascent.
              </Text>
              <Text style={styles.description}>
                Get ready to assess your AMS risk, and conquer new altitudes
                with confidence. Let's make every step of your journey an
                amazing experience.
              </Text>
            </>
          )}
        </View>
        <View
          style={[
            styles.inputContainer,
            {marginTop: keyboardVisible ? rH(6) : rH(6)},
          ]}>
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
                  placeholder="Email"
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
                    placeholder="Password"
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
            text={'Login'}
            marginTop={rMS(25)}
            onPress={handleSubmit(handleLogin)}
          />
          <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
            <Text style={styles.newAcc}>Create a new account!</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>

      <CustomLoader loadingStatus={loading} />
    </SafeAreaView>
  );
};

export default Login;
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
    marginTop: rMS(70),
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
