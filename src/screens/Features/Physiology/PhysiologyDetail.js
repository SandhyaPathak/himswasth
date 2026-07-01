import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  StatusBar,
  ScrollView,
} from 'react-native';
import React from 'react';
import {ImageBackground} from 'react-native';
import PrimaryHeader from '../../../components/headers/PrimaryHeader';
import {Images} from '../../../constants';
import {useSelector} from 'react-redux';
import {rFS, rH, rMS, rW} from '../../../styles/responsive';
const {width, height} = Dimensions.get('window');

const PhysiologyDetail = () => {
  const [index, setIndex] = React.useState(0);
  const altInfo = useSelector(state => state.globalStates.altInfo);
  const Card = ({title, value}) => {
    return (
      <View
        style={{
          backgroundColor: 'white',
          height: rMS(89),
          borderRadius: rMS(16),
          marginHorizontal: rMS(10),
          padding: rMS(10),
          marginTop: rMS(10),
          gap: rMS(5),
          elevation: 4,
        }}>
        <Text style={{fontWeight: '700', fontSize: rFS(3), color: 'black'}}>
          {title}
        </Text>
        <Text style={{fontSize: rFS(2), color: 'black'}}>{value}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <PrimaryHeader text={'Physiology'} />
      <ImageBackground source={Images.MountainRange} style={{flex: 1}}>
        <ScrollView
          style={styles.innerContainer}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: rMS(20),
            marginBottom: rMS(20),
          }}>
          <View>
            <View
              style={{
                flexDirection: 'row',
                marginTop: rMS(10),
                gap: rMS(5),
              }}>
              <Text
                style={{
                  color: 'black',
                  fontWeight: '700',
                  fontSize: rFS(3),
                  marginLeft: rMS(15),
                }}>
                Sea Level
              </Text>
              <Text
                style={{
                  color: '#ca389d',
                  fontWeight: '700',
                  fontSize: rFS(1.7),
                  marginLeft: rMS(5),
                  alignSelf: 'flex-end',
                  marginBottom: rMS(3),
                  width: rW(50),
                }}
                numberOfLines={2}>
                {altInfo?.level}
              </Text>
            </View>
            <Card title={'Heart Rate'} value={altInfo?.heartRate} />
            <Card title={'Respiratory Rate'} value={altInfo?.respiratoryRate} />
            <Card title={'Blood Pressure'} value={altInfo?.bloodPressure} />
            <Card title={'Oxygen Saturation'} value={altInfo?.spo2} />
            <Card
              title={'Hemoglobin Concentration'}
              value={altInfo?.hemoglobinConcentration}
            />
            <Card title={'Cardiac Output'} value={altInfo?.cardiacOutput} />
            <Card title={'Ventilation'} value={altInfo?.ventilation} />
          </View>
        </ScrollView>
        {/* <Tab
          value={index}
          onChange={e => setIndex(e)}
          indicatorStyle={{
            backgroundColor: '#1395ab',
            height: 2,
          }}
          variant="primary">
          <Tab.Item
            title="Physiology"
            titleStyle={{
              fontSize: rFS(2),
              color: '#d1359c',
              fontWeight: '700',
            }}
            containerStyle={{
              backgroundColor: '#f4d6ee',
            }}

            // icon={{
            //   name: "nutrition",
            //   type: "ionicon",
            //   color: "white",
            // }}
          />
          <Tab.Item
            title="Environmental"
            titleStyle={{
              fontSize: rFS(2),
              color: '#5b38b6',
              fontWeight: '700',
            }}
            containerStyle={{
              backgroundColor: '#e1d7f1',
            }}
            // icon={{ name: "water", type: "ionicon", color: "white" }}
          />
        </Tab>

        <TabView value={index} onChange={setIndex} animationType="spring">
          <TabView.Item style={{flex: 1}}>
            <TabOnePhys />
          </TabView.Item>
          <TabView.Item style={{flex: 1}}>
            <TabTwoPhys />
          </TabView.Item>
        </TabView> */}
      </ImageBackground>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  image: {
    width: '100%',
    height: height * 2,
  },
  colorOverlay: {
    position: 'absolute',
    width: '100%',
    height: height,
  },
  innerContainer: {
    // backgroundColor: "#f4d6ee",
    backgroundColor: 'rgba(244, 214, 238, 0.8)', // 50% opacity
    width: rW(90),
    alignSelf: 'center',
    borderRadius: rMS(16),
    marginTop: rMS(10),
    height: rH(80),
  },
});
export default PhysiologyDetail;
