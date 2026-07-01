import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
  Image,
  ImageBackground,
} from 'react-native';
import React from 'react';
import {useSelector} from 'react-redux';
import {rFS, rH, rMS, rW} from '../../../styles/responsive';
import PrimaryHeader from '../../../components/headers/PrimaryHeader';
import SpeechBtns from '../../../components/buttons/SpeechBtns';
import LottieView from 'lottie-react-native';
import {Images} from '../../../constants';

const HealthFitnessDetail = ({route}) => {
  const {content} = route.params;
  const yoga = useSelector(state => state.globalStates.yoga);
  const points = Array.isArray(yoga?.points) ? yoga.points : [];

  return (
    <SafeAreaView style={styles.container}>
      <PrimaryHeader text={content?.short} />

      {/* <ImageBackground
        source={content?.icon}
        style={{flex: 1 / 2.5}}
        resizeMode="contain"></ImageBackground> */}
      <LottieView
        source={content?.animation}
        autoPlay
        loop
        style={{
          flex: 1 / 2.5,
          width: rW(120),
          height: rMS(300),
          alignSelf: 'center',
        }}
      />

      <View
        style={{
          backgroundColor: 'white',
          borderTopLeftRadius: rMS(20),
          borderTopRightRadius: rMS(20),
          position: 'absolute',
          bottom: 0,
          width: rW(100),
          height: rH(58),
          elevation: 4,
        }}>
        <Text
          style={{
            color: 'black',
            fontWeight: '700',
            fontSize: rFS(2.5),
            paddingHorizontal: rMS(20),
            marginTop: rMS(10),
            marginBottom: rMS(25),
          }}>
          {content?.name}
        </Text>

        {points.length > 0 ? (
          points.map(point => (
            <View
              style={{
                flexDirection: 'row',
                gap: rMS(7),
                marginTop: rMS(5),
                marginHorizontal: rMS(10),
              }}
              key={point.id}>
              <Text>◾️</Text>
              <Text style={styles.text}>{point.text}</Text>
            </View>
          ))
        ) : (
          <Text>No points available</Text>
        )}
        <View
          style={{
            position: 'absolute',
            alignSelf: 'center',
            bottom: 0,
            marginBottom: rMS(20),
          }}>
          <SpeechBtns text={content?.speech} />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default HealthFitnessDetail;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#544741',
  },
  text: {
    fontWeight: '600',
    color: 'black',
    fontSize: rFS(2),
    width: rW(85),
  },
});
