import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  FlatList,
  SafeAreaView,
} from 'react-native';
import React from 'react';
import PrimaryHeader from '../../../components/headers/PrimaryHeader';
import {hydrationOptions} from '../../../constants/hydrationOptions';
import {rFS, rMS, rW} from '../../../styles/responsive';
import Theme from '../../../constants/Theme';

const HydrationMenu = () => {
  const Card = ({options}) => {
    return (
      <View style={styles.cardContainer}>
        <Image source={options.img} style={styles.images} />
        <View>
          <Text style={styles.title}>{options.name}</Text>
          <Text style={styles.text}>{options.text}</Text>
        </View>
      </View>
    );
  };
  return (
    <SafeAreaView style={styles.container}>
      <PrimaryHeader text={'Hydration Tips'} />

      <FlatList
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 80}}
        data={hydrationOptions}
        renderItem={({item}) => <Card options={item} />}
      />
    </SafeAreaView>
  );
};

export default HydrationMenu;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.COLORS.LIGHTBLUEBG,
  },
  images: {
    width: rMS(120),
    height: rMS(120),
    borderRadius: 15,
  },
  cardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    marginHorizontal: 20,
    marginTop: 28,
  },
  title: {
    fontSize: rFS(2.3),
    color: Theme.COLORS.BLACK,
    fontWeight: '700',
  },
  text: {
    fontSize: rFS(1.8),
    color: Theme.COLORS.BLACK,
    fontWeight: '500',
    width: rW(50),
  },
});
