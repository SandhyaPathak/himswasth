import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ImageBackground,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import PrimaryHeader from '../../../components/headers/PrimaryHeader';
import {Images} from '../../../constants';
import OverlayBlur from '../../../components/OverlayBlur';
import Theme from '../../../constants/Theme';
import {rFS, rMS, rW} from '../../../styles/responsive';
import {yogaData} from '../../../constants/yogaData';
import {setYoga} from '../../../redux/slices/globalStatesSlice';
import {useNavigation} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import SpeechBtns from '../../../components/buttons/SpeechBtns';

const HealthFitness = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const Card = ({content}) => {
    return (
      <TouchableOpacity
        style={{
          backgroundColor: '#fff3ed',
          borderRadius: rMS(10),
          height: rMS(70),
          elevation: 4,
          marginTop: rMS(20),
          marginHorizontal: rMS(2),
          flexDirection: 'row',
          alignItems: 'center',
          marginHorizontal: rMS(15),
        }}
        onPress={() => {
          dispatch(setYoga(content));
          navigation.navigate('HealthFitnessDetail', {
            content: content,
          });
        }}>
        <View
          style={{
            width: rMS(60),
            height: rMS(60),
            borderWidth: 1,
            borderColor: '#544741',
            borderRadius: rMS(10),
            alignItems: 'center',
            justifyContent: 'center',
            marginLeft: rMS(10),
          }}>
          <Image
            source={content?.icon}
            style={{width: rMS(56), height: rMS(56), borderRadius: rMS(10)}}
            resizeMode="cover"
          />
        </View>

        <Text
          style={{
            fontWeight: '700',
            fontSize: rFS(2),
            color: 'black',
            marginLeft: rMS(10),
            width: rW(60),
          }}>
          {content?.name}
        </Text>
      </TouchableOpacity>
    );
  };
  return (
    <SafeAreaView style={styles.container}>
      <PrimaryHeader text={'Health & Fitness'} />
      <ImageBackground source={Images.RoughMoun3} style={{flex: 1}}>
        <OverlayBlur />
        <ScrollView contentContainerStyle={styles.contentContainerStyle}>
          <Text style={styles.title}>Yoga Asanas:</Text>

          {yogaData?.map(item => (
            <Card key={item.id} content={item} />
          ))}
          <Text style={[styles.title, {marginTop: rMS(30)}]}>
            Understanding the need of Health and Fitness
          </Text>
          <Text style={styles.desc}>
            Fitness at high altitudes is crucial for individuals to adapt and
            thrive in environments with reduced oxygen levels. A tailored
            fitness regimen, combining yoga and specific exercises, helps
            enhance respiratory capacity, endurance, and overall well-being,
            crucial for acclimatization and performance in such environments.
          </Text>
          <SpeechBtns
            marginVertical={rMS(20)}
            text={
              'Fitness at high altitudes is crucial for individuals to adapt and thrive in environments with reduced oxygen levels. A tailored fitness regimen, combining yoga and specific exercises, helps enhance respiratory capacity, endurance, and overall well-being, crucial for acclimatization and performance in such environments.'
            }
          />
          <Text style={styles.title}>Importance and Benefits:</Text>

          <Text style={styles.desc3}>
            <Text>◾️Enhanced Respiratory Efficiency: </Text>
            Yoga and exercises aid in strengthening respiratory muscles,
            improving lung capacity, and maximising oxygen uptake, essential at
            higher elevations with decreased oxygen levels.
          </Text>
          {/* ---- */}
          <Text style={styles.desc3}>
            <Text style={styles.desc2}>◾️Improved Physical Endurance: </Text>
            Regular practice improves cardiovascular endurance, reducing fatigue
            and enhancing stamina to cope with the physical demands of
            high-altitude activities.
          </Text>
          {/* ---- */}
          <Text style={styles.desc3}>
            <Text style={styles.desc2}>◾️Facilitates Acclimatization: </Text>
            Proper fitness routines aid in the body's adaptation to
            altitude-induced stress, reducing the risk of altitude-related
            illnesses and promoting a smoother adjustment process.
          </Text>
          {/* ---- */}
          <Text style={styles.desc3}>
            <Text style={styles.desc2}>◾️Mental Wellness: </Text>
            Yoga promotes mental calmness, reducing stress and anxiety often
            experienced at high altitudes, thereby enhancing focus and cognitive
            function.
          </Text>
          {/* ---- */}
          <Text style={styles.desc3}>
            Research suggests specific yoga asanas and breathing exercises that
            aid in coping with high-altitude stress
          </Text>
          <SpeechBtns
            marginVertical={rMS(20)}
            text={`Enhanced Respiratory Efficiency: Yoga and exercises aid in strengthening respiratory muscles,
              improving lung capacity, and maximising oxygen uptake,
              essential at higher elevations with decreased oxygen levels.
                        
                        Improved Physical Endurance:Regular practice improves cardiovascular endurance, reducing
              fatigue and enhancing stamina to cope with the physical
              demands of high-altitude activities. 
                        
                        Facilitates Acclimatization:Proper fitness routines aid in the body's adaptation to
              altitude-induced stress, reducing the risk of
              altitude-related illnesses and promoting a smoother
              adjustment process.
                        
                        Mental Wellness:Yoga promotes mental calmness, reducing stress and anxiety
              often experienced at high altitudes, thereby enhancing focus
              and cognitive function.
                        
                        Research suggests specific yoga asanas and breathing
              exercises that aid in coping with high-altitude stress`}
          />
        </ScrollView>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default HealthFitness;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    color: Theme.COLORS.BLACK,
    fontWeight: '700',
    fontSize: rFS(3),
    marginTop: rMS(10),
    paddingHorizontal: rMS(15),
  },
  desc: {
    color: Theme.COLORS.BLACK,
    // fontWeight: '600',
    fontSize: rFS(2.2),
    marginTop: rMS(20),
    paddingHorizontal: rMS(15),
  },
  desc2: {
    color: Theme.COLORS.BLACK,
    fontWeight: '600',
    fontSize: rFS(2.2),
  },
  desc3: {
    color: Theme.COLORS.BLACK,
    fontSize: rFS(2.2),
    marginTop: rMS(12),
    paddingHorizontal: rMS(15),
  },
  contentContainerStyle: {
    paddingBottom: rMS(30),
  },
});
