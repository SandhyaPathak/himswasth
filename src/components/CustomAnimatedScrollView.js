import React, {useRef, useState, useEffect} from 'react';
import {
  Animated,
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {useDispatch} from 'react-redux';

import {rFS, rMS, rW} from '../styles/responsive';
import {setAltInfo} from '../redux/slices/globalStatesSlice';
import {useNavigation} from '@react-navigation/native';
import {Images} from '../constants';
import Theme from '../constants/Theme';
import ArrowIcon from 'react-native-vector-icons/FontAwesome';
import LocationIcon from 'react-native-vector-icons/FontAwesome6';
import {altitudeInfo} from '../constants/altitudeInfo';
import OverlayBlur from './OverlayBlur';

const {width} = Dimensions.get('window');

// const itemSize = 40;
const itemSize = 100;
const itemMargin = 14;
const moveOffset = 30;
const totalItems = 25; // Total space for 25 items
const visibleItems = 195; // Only 5 circles should be rendered

export default function CustomAnimatedScrollView() {
  const navigation = useNavigation();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const dispatch = useDispatch();
  const [scrollHeight, setHeight] = useState(100);
  const scrollY = useRef(new Animated.Value(0)).current;
  const scrollViewRef = useRef(null); // Add ref for ScrollView

  const inputRange = [0, scrollHeight];
  const outputRange = [0, -scrollHeight / 4];
  const translateY = scrollY.interpolate({inputRange, outputRange});

  // ---------------
  // for animated info
  const [animation, setAnimation] = useState({
    visible: false,
    type: '',
    data: null,
  });

  const animate = (type, data) => {
    setAnimation({visible: false, type, data});
    setTimeout(() => {
      setAnimation({visible: true, type, data});
    }, 250);
  };

  const onHide = type => {
    setAnimation({visible: true, type, data: null});
    setTimeout(() => {
      setAnimation({visible: false, type, data: null});
    }, 250);
  };

  const prop = animation.visible ? {animation: animation.type} : {};
  // --------------

  // Calculate the spacing between visible items
  const spacing =
    ((totalItems - 1) * (itemSize + itemMargin)) / (visibleItems - 1);

  useEffect(() => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({animated: false});
    }
  }, [scrollHeight]);

  return (
    <View style={styles.flex}>
      <Animated.Image
        source={require('../assets/images/mountainRange.jpg')}
        // source={Images.MountainSeaRange}
        style={[
          styles.image,
          {height: scrollHeight, transform: [{translateY}]},
        ]}
        // resizeMode="cover"
        resizeMode="stretch"
      />
      <OverlayBlur />

      <ScrollView
        ref={scrollViewRef} // Attach ref to ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContainer,
          {height: (itemSize + itemMargin) * totalItems},
        ]}
        onScroll={Animated.event(
          [{nativeEvent: {contentOffset: {y: scrollY}}}],
          {
            useNativeDriver: false,
          },
        )}
        onContentSizeChange={(contentWidth, contentHeight) =>
          setHeight(contentHeight)
        }
        onLayout={() => {
          if (scrollViewRef.current) {
            scrollViewRef.current.scrollToEnd({animated: false});
          }
        }}
        showsVerticalScrollIndicator={false}>
        {Array.from({length: visibleItems}).map((_, i) => {
          const marginTop = i * spacing;
          return (
            <>
              <TouchableOpacity
                key={i}
                style={[
                  styles.card,
                  {
                    marginTop: i === 0 ? 20 : marginTop,
                    // backgroundColor: altitudeInfo[i]?.color,
                    backgroundColor: Theme.COLORS.WHITE,
                    elevation: 4,
                  },
                ]}
                onPress={() => {
                  dispatch(setAltInfo(altitudeInfo[i % altitudeInfo.length]));
                  navigation.navigate('PhysiologyDetail');
                }}>
                <Text
                  style={[
                    styles.txt,
                    {
                      color: altitudeInfo[i]?.color,
                      fontWeight: '700',
                    },
                  ]}>
                  {altitudeInfo[i]?.level}
                </Text>
              </TouchableOpacity>

              {altitudeInfo[i]?.places?.map((place, index) => (
                <TouchableOpacity
                  key={index}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginLeft: rMS(15),
                    marginTop: rMS(10),
                    marginRight: rMS(15),
                  }}
                  onPress={() => {
                    dispatch(setAltInfo(altitudeInfo[i % altitudeInfo.length]));
                    navigation.navigate('PhysiologyDetail');
                  }}>
                  <ArrowIcon
                    name="long-arrow-up"
                    size={20}
                    color={altitudeInfo[i]?.color}
                  />
                  <View
                    style={{
                      flexDirection: 'row',
                      marginLeft: rMS(20),
                      alignItems: 'center',
                    }}>
                    <LocationIcon name="location-dot" size={20} color="red" />
                    <Text
                      style={[
                        styles.places,
                        {
                          color: altitudeInfo[i]?.color,
                          textShadowColor: '#585858',
                          textShadowOffset: {width: 1, height: 1},
                          textShadowRadius: 1,
                        },
                      ]}>
                      {place}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {flex: 1, justifyContent: 'center'},
  center: {flex: 1, alignItems: 'center', justifyContent: 'center'},
  scroll: {
    flexGrow: 0,
    overflow: 'hidden',
  },
  scrollContainer: {alignItems: 'flex-start'},
  card: {
    // height: itemSize,
    height: rMS(35),
    elevation: 4,
    width: rW(100),
    paddingHorizontal: 10,
    justifyContent: 'center',
  },
  txt: {color: '#fff', fontSize: 16},
  image: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
  },
  dialogBox: {
    flex: 1,
  },
  view: {
    position: 'absolute',
    height: '30%',
    width: '80%',
    borderRadius: 10,
    alignSelf: 'center',
    marginVertical: 20,
    backgroundColor: '#E7D2A8',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },

  type: {
    color: '#000',
    fontSize: 20,
    marginTop: 10,
    fontWeight: '700',
  },
  boxBnt: {
    backgroundColor: '#238CC5',
    borderRadius: 8,
    height: 30,
    width: 80,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  btnText: {
    color: '#fff',
    fontSize: 17,
  },
  infoOuter: {
    paddingVertical: 20,
    gap: 5,
  },
  infoInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '95%',
  },
  infoTitle: {
    fontWeight: '700',
    fontSize: 15,
  },
  infoTxt: {
    fontWeight: '500',
    fontSize: 15,
  },
  modalCont: {
    backgroundColor: '#E7D2A8',
    borderRadius: 25,
    flex: 1,
    position: 'absolute',
    width: width - 40,
    alignSelf: 'center',
  },
  places: {
    color: Theme.COLORS.BLACK,
    fontWeight: '400',
    fontSize: rFS(1.6),
    paddingLeft: rMS(15),
    width: rW(70),
  },
});
