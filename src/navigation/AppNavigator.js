import {View, Text, StatusBar} from 'react-native';
import React, {useEffect, useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Home from '../screens/Home';
import CustomLoader from '../components/CustomLoader';
import Login from '../screens/Auth/Login';
import Theme from '../constants/Theme';
import {createDrawerNavigator} from '@react-navigation/drawer';
import DrawerNavigator from './DrawerNavigator';
import {useDispatch, useSelector} from 'react-redux';
import Onboarding from '../screens/Onboarding/Onboarding';
import Nutrition from '../screens/Features/Nutrition/Nutrition';
import Hydration from '../screens/Features/Hydration/Hydration';
import Ams from '../screens/Features/Ams';
import TravelDiary from '../screens/Features/TravelDiary/TravelDiary';
import HealthFitness from '../screens/Features/HealthFitness/HealthFitness';
import CoMorbid from '../screens/Features/CoMorbid';
import TravelDetails from '../screens/Features/TravelDiary/TravelDetails';
import TravelExperience from '../screens/Features/TravelDiary/TravelExperience';
import Physiology from '../screens/Features/Physiology/Physiology';
import SignUp from '../screens/Auth/SignUp';
import FAQ from '../screens/General/FAQ';
import AboutUs from '../screens/General/AboutUs';
import ContactUs from '../screens/General/ContactUs';
import Splash from '../screens/General/Splash';
import HealthFitnessDetail from '../screens/Features/HealthFitness/HealthFitnessDetail';
import PhysiologyDetail from '../screens/Features/Physiology/PhysiologyDetail';
import HydrationStatus from '../screens/Features/Hydration/HydrationStatus';
import WaterIntake from '../screens/Features/Hydration/WaterIntake';
import HydrationMenu from '../screens/Features/Hydration/HydrationMenu';
import AltitudeConsumption from '../screens/Features/Nutrition/AltitudeConsumption';
import {fetchIsLoginAllowed} from '../redux/slices/isAllowedSlice';
import {showToast} from '../utils/showToast';
import TravelHistory from '../screens/Features/TravelDiary/TravelHistory';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

const AppNavigator = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [isAllowed, setIsAllowed] = useState(false);

  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);
  const isNewUser = useSelector(state => state.auth.isNewUser);

  useEffect(() => {
    setLoading(true);

    dispatch(fetchIsLoginAllowed())
      .then(res => {
        setLoading(false);
        console.log('check response is allowed', res);
        if (res.payload) {
          setIsAllowed(true);
        } else {
          showToast('Something went Wrong!');
          setIsAllowed(false);
        }
      })
      .catch(err => {
        console.log(err);
        showToast('Something went Wrong! Please contact the developer');
        setLoading(false);
        setIsAllowed(false);
      });
  }, [dispatch]);

  console.log('is new ', isNewUser);

  const AppStack = () => {
    return (
      <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Nutrition" component={Nutrition} />
        <Stack.Screen name="Hydration" component={Hydration} />
        <Stack.Screen name="HealthFitness" component={HealthFitness} />
        <Stack.Screen name="Ams" component={Ams} />
        <Stack.Screen name="Physiology" component={Physiology} />
        <Stack.Screen name="TravelDiary" component={TravelDiary} />
        <Stack.Screen name="TravelDetails" component={TravelDetails} />
        <Stack.Screen name="TravelExperience" component={TravelExperience} />
        <Stack.Screen name="TravelHistory" component={TravelHistory} />
        <Stack.Screen name="AboutUs" component={AboutUs} />
        <Stack.Screen name="ContactUs" component={ContactUs} />
        <Stack.Screen name="FAQ" component={FAQ} />
        <Stack.Screen name="CoMorbid" component={CoMorbid} />
        <Stack.Screen name="Splash" component={Splash} />
        <Stack.Screen
          name="HealthFitnessDetail"
          component={HealthFitnessDetail}
        />
        <Stack.Screen name="PhysiologyDetail" component={PhysiologyDetail} />
        <Stack.Screen name="HydrationStatus" component={HydrationStatus} />
        <Stack.Screen name="WaterIntake" component={WaterIntake} />
        <Stack.Screen name="HydrationMenu" component={HydrationMenu} />
        <Stack.Screen
          name="AltitudeConsumption"
          component={AltitudeConsumption}
        />
      </Stack.Navigator>
    );
  };
  const DrawerStack = () => {
    return (
      <Drawer.Navigator
        screenOptions={{headerShown: false}}
        drawerContent={props => <DrawerNavigator {...props} />}>
        <Drawer.Screen name="AppStack" component={AppStack} />
      </Drawer.Navigator>
    );
  };
  if (loading) {
    return <CustomLoader loadingStatus={loading} />;
  }
  return (
    <NavigationContainer>
      <StatusBar
        barStyle="light-content"
        backgroundColor={Theme.COLORS.DARKGREEN}
      />
      {isAllowed ? (
        <Stack.Navigator screenOptions={{headerShown: false}}>
          {isAuthenticated ? (
            <Stack.Screen name="DrawerStack" component={DrawerStack} />
          ) : (
            <>
              {isNewUser ? (
                <>
                  <Stack.Screen name="Onboarding" component={Onboarding} />
                  <Stack.Screen name="Login" component={Login} />
                  <Stack.Screen name="SignUp" component={SignUp} />
                </>
              ) : (
                <>
                  <Stack.Screen name="Login" component={Login} />
                  <Stack.Screen name="SignUp" component={SignUp} />
                </>
              )}
            </>
          )}
        </Stack.Navigator>
      ) : (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <Text>Use prohibited, please contact your developer!</Text>
        </View>
      )}
      <CustomLoader loadingStatus={loading} />
    </NavigationContainer>
  );
};

export default AppNavigator;
