import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Alert,
  BackHandler,
  TouchableOpacity,
  ImageBackground,
  Image,
  Dimensions,
  ScrollView,
} from 'react-native';
import React, {useRef, useState} from 'react';
import {
  useFocusEffect,
  useIsFocused,
  useNavigation,
} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import MenuIcon from 'react-native-vector-icons/Ionicons';
import Theme from '../constants/Theme';
import {rFS, rH, rMS} from '../styles/responsive';
import PrimaryHeader from '../components/headers/PrimaryHeader';
import SimpleHeader from '../components/buttons/SimpleHeader';
import {Images} from '../constants';
const screenWidth = Dimensions.get('window').width;

const Slide1 = () => {
  return (
    <ScrollView>
      <Text style={styles.title}>
        Acclimatization Protocol for High Altitude
      </Text>
      <Text style={styles.desc}>
        - All visitors must acclimatize for at least 48 hours before traveling
        to higher altitudes. This period is essential for adapting to reduced
        oxygen levels.
      </Text>
      <Image source={Images.MounIllus2} style={styles.mounIllus} />
      <Text style={styles.title}>Road Travel and Altitude Effects</Text>
      <Text style={styles.desc}>
        - Road travel does not aid in acclimatization. Instead, it can
        progressively increase altitude effects, raising the risk of altitude
        sickness.
      </Text>
      <Image source={Images.Mountaineer} style={styles.tourImg} />
    </ScrollView>
  );
};

const Slide2 = () => {
  return (
    <ScrollView>
      <Text style={styles.title}>Gradual Ascent Guidelines</Text>
      <Text style={styles.desc}>
        - Avoid ascending directly from low elevation to over 9,000 ft (2,750 m)
        in one day.
      </Text>
      <Text style={styles.desc}>
        - Once above 9,000 ft, increase sleeping elevation by no more than 1,600
        ft (500 m) per day.
      </Text>
      <Text style={styles.desc}>
        - Plan an extra day for acclimatization every 3,300 ft (1,000 m) gained.
      </Text>
      <Image source={Images.GradualMoun} style={styles.gradualMoun} />
    </ScrollView>
  );
};

const Slide3 = () => {
  return (
    <ScrollView>
      <Text style={styles.title}>Diamox (Acetazolamide) Recommendations</Text>
      <Text style={styles.desc}>
        - Begin taking Diamox 250 mg twice daily, after breakfast and after
        dinner, starting at least two days before your journey to high altitude.
      </Text>
      <Text style={styles.desc}>
        - Continue this regimen for two additional days upon arrival in high
        altitude.
      </Text>
      <Image source={Images.Diamox} style={styles.diamox} />

      <Text style={styles.title}>Physical Activity Restrictions</Text>
      <Text style={styles.desc}>
        - Avoid strenuous physical activity during the first two days at high
        altitude.
      </Text>
      <Text style={styles.desc}>
        - Focus on allowing your body to adjust without added stress.
      </Text>
      <Image source={Images.PhysAct} style={styles.mounIllus} />
    </ScrollView>
  );
};

const Slide4 = () => {
  return (
    <ScrollView>
      <Text style={styles.title}>Hydration, Alcohol, and Caffeine</Text>
      <Text style={styles.desc}>
        - Drink 2-3 liters of water daily to maintain hydration.
      </Text>
      <Text style={styles.desc}>
        - Avoid alcohol for the first 48 hours at elevation, as it can impede
        acclimatization.
      </Text>
      <Text style={styles.desc}>
        - Continue regular caffeine use if you're accustomed to it to prevent
        withdrawal headaches.
      </Text>
      <Image source={Images.Coffee} style={styles.coffee} />

      <Text style={styles.title}>Nutrition and Diet</Text>
      <Text style={styles.desc}>
        - Consume a light meal on the first day to prevent indigestion.
      </Text>
      <Text style={styles.desc}>
        - Emphasize a balanced diet, particularly rich in carbohydrates, to fuel
        physical activities.
      </Text>
      <Image source={Images.FoodItem} style={styles.foodItem} />
    </ScrollView>
  );
};

const Slide5 = () => {
  return (
    <ScrollView>
      <Text style={styles.title}>Altitude Sickness Awareness</Text>
      <Text style={styles.desc}>
        - Be vigilant for symptoms of HAPE and HACE: headache, nausea, coughing,
        lassitude, and breathlessness.
      </Text>
      <Text style={styles.desc}>
        - Seek immediate medical attention if symptoms worsen or persist.
      </Text>
      <Image source={Images.AltitudeSick1} style={styles.AltitSick1} />

      <Text style={styles.title}>Pre-Trip High-Elevation Exposure</Text>
      <Text style={styles.desc}>
        - If possible, spend 2 or more nights at over 9,000 ft (2,750 m) within
        30 days before your trip. Closer to departure is more beneficial.
      </Text>
      <Image source={Images.AltitudeSick2} style={styles.AltitSick2} />
    </ScrollView>
  );
};

const Slide6 = () => {
  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1 / 2,
        justifyContent: 'space-evenly',
      }}>
      <View style={styles.doDontTitle}>
        <Image source={Images.DoIcon} style={styles.doDontIcon} />

        <Text
          style={[
            styles.title,
            {
              marginTop: rMS(0),
            },
          ]}>
          Do’s
        </Text>
      </View>

      <Text style={styles.desc}>- Gradually ascend to higher elevations.</Text>
      <Text style={styles.desc}>
        - Maintain adequate hydration by drinking 2-3 liters of water daily.
      </Text>

      <Text style={styles.desc}>
        - Adhere to Diamox (Acetazolamide) guidelines.
      </Text>
      <Text style={styles.desc}>
        - Consume a light meal upon arrival to prevent indigestion.
      </Text>
      <Text style={styles.desc}>
        - Engage in mild exercise during the first 48 hours at high altitude.
      </Text>
      <Text style={styles.desc}>
        - Be observant of altitude sickness symptoms and seek medical advice if
        necessary.
      </Text>
      <Text style={styles.desc}>
        - Spend 2 or more nights at high elevation prior to your trip, if
        possible.
      </Text>
    </ScrollView>
  );
};

const Slide7 = () => {
  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1 / 2,
        justifyContent: 'space-evenly',
      }}>
      <View style={styles.doDontTitle}>
        <Image source={Images.DontIcon} style={styles.doDontIcon} />

        <Text
          style={[
            styles.title,
            {
              marginTop: rMS(0),
            },
          ]}>
          Don’ts
        </Text>
      </View>
      <Text style={styles.desc}>
        - Don’t ignore symptoms of altitude sickness.
      </Text>
      <Text style={styles.desc}>
        - Don’t ascend from low elevation to over 9,000 ft (2,750 m) in one day.
      </Text>

      <Text style={styles.desc}>- Don’t delay descent if symptoms worsen.</Text>
      <Text style={styles.desc}>
        - Don’t engage in strenuous physical activity during the initial
        acclimatization period.
      </Text>
      <Text style={styles.desc}>
        - Don’t consume alcohol or tobacco during the first 48 hours at
        elevation.
      </Text>
      <Text style={styles.desc}>
        - Don’t overlook the need for adequate hydration and nutrition.
      </Text>
    </ScrollView>
  );
};

const Home = () => {
  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const dispatch = useDispatch();
  const slides = [Slide1, Slide2, Slide3, Slide4, Slide5, Slide6, Slide7];
  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        if (isFocused) {
          Alert.alert('Close App?', 'Are you sure you want to exit the app?', [
            {
              text: 'Cancel',
              onPress: () => null,
              style: 'cancel',
            },
            {text: 'YES', onPress: () => BackHandler.exitApp()},
          ]);
          //return true;
        } else {
          navigation.goBack();
          //return false;
        }
        return true;
      };
      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );
      return () => subscription.remove();
    }, [isFocused]),
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef(null);

  const handleScroll = event => {
    const index = Math.round(event.nativeEvent.contentOffset.x / screenWidth);
    setCurrentIndex(index);
  };

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      scrollViewRef.current.scrollTo({x: (currentIndex + 1) * screenWidth});
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      scrollViewRef.current.scrollTo({x: (currentIndex - 1) * screenWidth});
      setCurrentIndex(currentIndex - 1);
    }
  };

  const renderDots = () => (
    <View style={styles.dotsContainer}>
      {slides.map((_, index) => (
        <View
          key={index}
          style={[
            styles.dot,
            {backgroundColor: currentIndex === index ? 'white' : 'gray'},
          ]}
        />
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <SimpleHeader />
      <View style={styles.content}>
        <ImageBackground source={Images.MounBg} style={styles.bgImg}>
          {/* Gray Opaque Overlay */}
          <View style={styles.overlay} />
          <ScrollView
            ref={scrollViewRef}
            horizontal
            pagingEnabled
            onScroll={handleScroll}
            showsHorizontalScrollIndicator={false}
            scrollEventThrottle={16}>
            {slides.map((Slide, index) => (
              <View key={index} style={styles.slide}>
                <Slide />
              </View>
            ))}
          </ScrollView>

          {/* Left and Right Navigation Buttons */}
          <TouchableOpacity
            style={[styles.navButton, {left: 20}]}
            onPress={handlePrev}
            disabled={currentIndex === 0}>
            <Text style={styles.navButtonText}>{'<'}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.navButton, {right: 20}]}
            onPress={handleNext}
            disabled={currentIndex === slides.length - 1}>
            <Text style={styles.navButtonText}>{'>'}</Text>
          </TouchableOpacity>

          {/* Dots */}
          {renderDots()}
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default Home;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {flex: 1},
  bgImg: {flex: 1},
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(234, 234, 234, 0.6)',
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
    marginTop: rMS(5),
    paddingHorizontal: rMS(15),
  },
  mounIllus: {
    alignSelf: 'center',
    width: rMS(250),
    height: rMS(250),
    resizeMode: 'contain',
    marginTop: rMS(-30),
    marginBottom: rMS(-30),
  },
  tourImg: {
    width: '100%',
    height: rMS(190),
    marginTop: rMS(5),
  },
  gradualMoun: {
    width: '100%',
    height: rH(72),
    marginTop: rMS(10),
    resizeMode: 'contain',
  },
  diamox: {
    alignSelf: 'center',
    width: rMS(150),
    height: rMS(150),
    resizeMode: 'contain',
    marginBottom: rMS(-30),
  },
  coffee: {
    alignSelf: 'center',
    width: rMS(150),
    height: rMS(150),
    resizeMode: 'contain',
    marginTop: rMS(-20),
    marginBottom: rMS(-30),
  },
  foodItem: {
    alignSelf: 'center',
    width: rMS(150),
    height: rMS(150),
    resizeMode: 'contain',
    marginTop: rMS(10),
    marginBottom: rMS(-30),
  },
  AltitSick1: {
    alignSelf: 'center',
    width: rMS(220),
    height: rMS(220),
    resizeMode: 'contain',
    marginTop: rMS(-25),
    marginBottom: rMS(-40),
  },
  AltitSick2: {
    alignSelf: 'center',
    width: rMS(250),
    height: rMS(250),
    resizeMode: 'contain',
    marginTop: rMS(-20),
  },
  slide: {
    width: screenWidth,
    // justifyContent: 'center',
    // alignItems: 'center',
  },
  dotsContainer: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 10,
    alignSelf: 'center',
  },
  dot: {
    height: 10,
    width: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
  navButton: {
    position: 'absolute',
    // top: '50%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    width: 40,
    height: 40,
    borderRadius: 20,
    bottom: 0,
    marginBottom: rMS(30),
  },
  navButtonText: {
    color: 'white',
    fontSize: 24,
  },
  doDontIcon: {
    width: rMS(20),
    height: rMS(20),
  },
  doDontTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: rMS(15),
  },
});
