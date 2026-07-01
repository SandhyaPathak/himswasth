import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import {setIsAuthenticated} from '../redux/slices/authSlice';
import Theme from '../constants/Theme';
import {Images} from '../constants';
import {rFS, rMS} from '../styles/responsive';
import DeviceInfo from 'react-native-device-info';
import LogoutIcon from 'react-native-vector-icons/MaterialIcons';
import HomeIcon from 'react-native-vector-icons/FontAwesome';
import NutritionIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import HydrationIcon from 'react-native-vector-icons/Entypo';
import YogaIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import GlobeIcon from 'react-native-vector-icons/Entypo';
import ScoreIcon from 'react-native-vector-icons/MaterialIcons';
import TravelIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import MedicalIcon from 'react-native-vector-icons/FontAwesome5';
import QuesIcon from 'react-native-vector-icons/AntDesign';
import AboutIcon from 'react-native-vector-icons/FontAwesome5';
import SupportIcon from 'react-native-vector-icons/FontAwesome';

const DrawerNavigator = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [version, setVersion] = useState('');

  useEffect(() => {
    // Get the app version
    const appVersion = DeviceInfo.getVersion();
    setVersion(appVersion);
  }, []);

  const handleLogout = () => {
    dispatch(setIsAuthenticated(false));
  };

  return (
    <View style={styles.container}>
      <View style={styles.profileCont}>
        <View style={styles.dpImgCont}>
          <Image source={Images.Dp} style={styles.dpImg} />
        </View>
        <Text style={styles.name}>Sandhya Pathak</Text>
      </View>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainerStyle}>
        <TouchableOpacity
          style={styles.optCont}
          onPress={() => navigation.navigate('Home')}>
          <HomeIcon name="home" size={20} color={Theme.COLORS.BLACK} />

          <Text style={styles.optionText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.optCont}
          onPress={() => navigation.navigate('Nutrition')}>
          <NutritionIcon
            name="fruit-grapes-outline"
            size={20}
            color={Theme.COLORS.BLACK}
          />

          <Text style={styles.optionText}>Nutrition</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.optCont}
          onPress={() => navigation.navigate('Hydration')}>
          <HydrationIcon name="drop" size={20} color={Theme.COLORS.BLACK} />

          <Text style={styles.optionText}>Hydration</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.optCont}
          onPress={() => navigation.navigate('HealthFitness')}>
          <YogaIcon name="yoga" size={20} color={Theme.COLORS.BLACK} />

          <Text style={styles.optionText}>Health & Fitness (Yoga)</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.optCont}
          onPress={() => navigation.navigate('Ams')}>
          <ScoreIcon name="sports-score" size={20} color={Theme.COLORS.BLACK} />

          <Text style={styles.optionText}>AMS Score</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.optCont}
          onPress={() => navigation.navigate('Physiology')}>
          <GlobeIcon name="globe" size={20} color={Theme.COLORS.BLACK} />

          <Text style={styles.optionText}>Physiology</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.optCont}
          onPress={() => navigation.navigate('TravelDiary')}>
          <TravelIcon
            name="wallet-travel"
            size={20}
            color={Theme.COLORS.BLACK}
          />

          <Text style={styles.optionText}>Travel Diary</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.optCont}
          onPress={() => navigation.navigate('CoMorbid')}>
          <MedicalIcon
            name="briefcase-medical"
            size={18}
            color={Theme.COLORS.BLACK}
          />

          <Text style={styles.optionText}>Co-Morbidity</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.optCont}
          onPress={() => navigation.navigate('FAQ')}>
          <QuesIcon
            name="questioncircle"
            size={18}
            color={Theme.COLORS.BLACK}
          />

          <Text style={styles.optionText}>FAQ</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.optCont}
          onPress={() => navigation.navigate('AboutUs')}>
          <AboutIcon name="user-alt" size={18} color={Theme.COLORS.BLACK} />

          <Text style={styles.optionText}>AboutUs</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.optCont}
          onPress={() => navigation.navigate('ContactUs')}>
          <SupportIcon name="support" size={18} color={Theme.COLORS.BLACK} />

          <Text style={styles.optionText}>ContactUs</Text>
        </TouchableOpacity>
      </ScrollView>
      <View style={styles.bottom}>
        <Image source={Images.Logo} style={styles.logo} />
        <Text style={styles.LogoDesc}>
          ( high-altitude information and measures for sustaining well-being,
          awareness, and safety through health )
        </Text>
        <View style={styles.logoutVer}>
          <TouchableOpacity onPress={handleLogout} style={styles.logoutCont}>
            <LogoutIcon name="logout" size={20} color={Theme.COLORS.BLACK} />
            <Text style={styles.logout}>Logout</Text>
          </TouchableOpacity>
          <Text>v {version}</Text>
        </View>
      </View>
    </View>
  );
};

export default DrawerNavigator;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.COLORS.LIGHTGREEN,
  },
  dpImgCont: {
    width: rMS(90),
    height: rMS(90),
    borderRadius: rMS(50),
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: rMS(30),
    backgroundColor: Theme.COLORS.LIGHTGREEN,
  },
  dpImg: {
    width: rMS(80),
    height: rMS(80),
    borderRadius: rMS(50),
    alignSelf: 'center',
  },
  name: {
    textTransform: 'uppercase',
    fontWeight: '900',
    color: Theme.COLORS.WHITE,
    fontSize: rFS(2.6),
    textAlign: 'center',
    marginTop: rMS(10),
  },
  profileCont: {
    backgroundColor: Theme.COLORS.DARKGREEN,
    paddingBottom: rMS(10),
  },
  optionText: {
    fontSize: rFS(2),
    fontWeight: '700',
  },
  optCont: {
    marginTop: rMS(20),
    flexDirection: 'row',
    gap: rMS(15),
    marginLeft: rMS(15),
  },
  bottom: {
    backgroundColor: Theme.COLORS.WHITE,
  },
  logoutVer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: rMS(10),
    marginBottom: rMS(20),
  },
  logo: {
    width: '100%',
    height: rMS(120),
    resizeMode: 'center',
  },
  LogoDesc: {
    textTransform: 'uppercase',
    textAlign: 'center',
    color: Theme.COLORS.BLACK,
    paddingHorizontal: rMS(5),
    fontSize: rFS(1.5),
    marginVertical: rMS(10),
  },
  logout: {
    fontSize: rFS(2),
  },
  logoutCont: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: rMS(5),
  },
  contentContainerStyle: {
    paddingBottom: rMS(20),
  },
});
