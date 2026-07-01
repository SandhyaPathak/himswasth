import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import React from 'react';
import {rFS, rMS} from '../../styles/responsive';
import Theme from '../../constants/Theme';
import BackIcon from 'react-native-vector-icons/AntDesign';
import {useNavigation} from '@react-navigation/native';
import MenuIcon from 'react-native-vector-icons/Ionicons';

const PrimaryHeader = ({text}) => {
  const navigation = useNavigation();

  const openDrawer = () => {
    navigation.openDrawer();
  };

  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={navigation.goBack} style={styles.backIcon}>
        <BackIcon name="back" size={20} color={Theme.COLORS.DARKGREEN} />
      </TouchableOpacity>
      <Text style={styles.text}>{text}</Text>
      <TouchableOpacity onPress={openDrawer}>
        <MenuIcon name="menu" size={30} color={Theme.COLORS.WHITE} />
      </TouchableOpacity>
    </View>
  );
};

export default PrimaryHeader;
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
});
