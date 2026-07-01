import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import {onboardingData} from '../../constants/onboardingData';
import LottieView from 'lottie-react-native';
import Theme from '../../constants/Theme';
import {rFS, rMS, rW} from '../../styles/responsive';

const {width, height} = Dimensions.get('window');

const Onboarding = ({navigation}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);

  const handleScroll = event => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentIndex(index);
  };

  const goToNextSlide = () => {
    if (currentIndex < onboardingData.length - 1) {
      flatListRef.current.scrollToIndex({index: currentIndex + 1});
    } else {
      // Final screen, navigate to next screen (e.g., login)
      navigation.replace('Login');
    }
  };

  const renderDots = () => {
    return (
      <View style={styles.dotsContainer}>
        {onboardingData.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, currentIndex === index && styles.activeDot]}
          />
        ))}
      </View>
    );
  };

  const renderItem = (item, index) => (
    <View style={[styles.slide, {backgroundColor: item.backgroundColor}]}>
      <LottieView source={item.animation} autoPlay loop style={styles.lottie} />
      <Text style={[styles.title, {color: item.textColor}]}>{item.title}</Text>
      <Text style={styles.description}>{item.desc}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar hidden={true} translucent={true} />
      <FlatList
        data={onboardingData}
        horizontal
        pagingEnabled
        ref={flatListRef}
        onScroll={handleScroll}
        showsHorizontalScrollIndicator={false}
        renderItem={({item, index}) => renderItem(item, index)}
        keyExtractor={item => item.id}
      />
      {renderDots()}

      <View style={styles.overlay}>
        <TouchableOpacity style={styles.nextButton} onPress={goToNextSlide}>
          <Text style={styles.nextButtonText}>
            {currentIndex === onboardingData.length - 1
              ? 'Get Started'
              : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  slide: {
    width,
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    marginRight: rMS(20),
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: rMS(15),
    position: 'absolute',
    bottom: 0,
    alignSelf: 'center',
    marginBottom: rMS(90),
  },
  nextButton: {
    backgroundColor: Theme.COLORS.GREYDOT,
    paddingVertical: rMS(10),
    paddingHorizontal: rMS(30),
    borderRadius: rMS(20),
    alignSelf: 'center',
  },
  image: {
    width: width * 0.8,
    height: height * 0.4,
    marginBottom: 20,
  },
  title: {
    fontSize: rFS(3.5),
    fontWeight: 'bold',
    color: Theme.COLORS.GREYDOT,
    textAlign: 'center',
  },
  description: {
    fontSize: rFS(2.2),
    textAlign: 'center',
    color: Theme.COLORS.BLACK,
    marginHorizontal: rMS(20),
    fontWeight: '700',
    lineHeight: rMS(25),
  },

  dot: {
    width: rMS(10),
    height: rMS(10),
    borderRadius: rMS(5),
    backgroundColor: Theme.COLORS.GREYDOT,
    marginHorizontal: rMS(5),
  },
  activeDot: {
    backgroundColor: Theme.COLORS.BLACKDOT,
  },
  nextButton: {
    backgroundColor: Theme.COLORS.BLACKDOT,
    paddingVertical: rMS(10),
    paddingHorizontal: rMS(30),
    borderRadius: rMS(20),
    alignSelf: 'center',
    marginBottom: rMS(30),
  },
  nextButtonText: {
    color: Theme.COLORS.WHITE,
    fontSize: rFS(2),
  },
  lottie: {
    width: rMS(300),
    height: rMS(300),
    alignSelf: 'center',
    // marginTop: rMS(30),
  },
});

export default Onboarding;
