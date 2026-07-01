import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import React from 'react';
import {rFS, rMS} from '../../styles/responsive';
import Theme from '../../constants/Theme';
import BackIcon from 'react-native-vector-icons/AntDesign';
import {useNavigation} from '@react-navigation/native';
import MenuIcon from 'react-native-vector-icons/Ionicons';
import {Images} from '../../constants';

const SimpleHeader = ({text}) => {
  const navigation = useNavigation();

  const openDrawer = () => {
    navigation.openDrawer();
  };

  return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.img} onPress={openDrawer}>
        <Image source={Images.Dp} style={styles.profileImg} />
      </TouchableOpacity>
      <Text style={styles.text}>{text}</Text>
      {/* <TouchableOpacity onPress={openDrawer}>
        <MenuIcon name="menu" size={30} color={Theme.COLORS.WHITE} />
      </TouchableOpacity> */}
    </View>
  );
};

export default SimpleHeader;
const styles = StyleSheet.create({
  header: {
    backgroundColor: Theme.COLORS.DARKGREEN,
    height: rMS(50),
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: rMS(15),
  },
  text: {
    marginLeft: rMS(15),
    color: Theme.COLORS.WHITE,
    fontWeight: '700',
    fontSize: rFS(3),
  },
  backIcon: {
    backgroundColor: Theme.COLORS.WHITE,
    width: rMS(25),
    height: rMS(25),
    borderRadius: rMS(20),
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileImg: {
    width: rMS(30),
    height: rMS(30),
    borderRadius: rMS(20),
  },
  img: {
    width: rMS(35),
    height: rMS(35),
    borderRadius: rMS(20),
    backgroundColor: Theme.COLORS.LIGHTGREEN,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
