import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ImageBackground,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import PrimaryHeader from '../../../components/headers/PrimaryHeader';
import {Images} from '../../../constants';
import SQLite from 'react-native-sqlite-storage';
import OverlayBlur from '../../../components/OverlayBlur';
import Theme from '../../../constants/Theme';
import {rFS, rMS} from '../../../styles/responsive';
import {useNavigation} from '@react-navigation/native';
import AddIcon from 'react-native-vector-icons/Ionicons';
import DelIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import EditIcon from 'react-native-vector-icons/AntDesign';
import moment from 'moment';
import {db, deleteTrip} from '../../../utils/tripDatabasefunctions';

// // Open or create the database
// const db = SQLite.openDatabase(
//   {name: 'tripArchive.db', location: 'default'},
//   () => {},
//   error => {
//     console.log('Database error: ', error);
//   },
// );

const TravelHistory = () => {
  const navigation = useNavigation();
  const [trips, setTrips] = useState([]);
  console.log('check trups', trips);

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = () => {
    db.transaction(tx => {
      // Create the table with the new columns
      tx.executeSql(
        'CREATE TABLE IF NOT EXISTS tripArchive (id INTEGER PRIMARY KEY AUTOINCREMENT, preExistingCondition TEXT, healthStatus TEXT, tripHighlights TEXT, startLocation TEXT, destination TEXT, startDate TEXT, endDate TEXT)',
        [],
        () => {
          // Fetch trips after the table is created
          tx.executeSql(
            'SELECT * FROM tripArchive',
            [],
            (tx, results) => {
              const fetchedTrips = [];
              for (let i = 0; i < results.rows.length; i++) {
                fetchedTrips.push(results.rows.item(i));
              }
              setTrips(fetchedTrips);
            },
            error => {
              console.log('Error fetching trips', error);
            },
          );
        },
        error => {
          console.log('Error creating table', error);
        },
      );
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <PrimaryHeader text={'Travel History'} />
      <ImageBackground source={Images.Traveler} style={{flex: 1}}>
        <OverlayBlur />
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginRight: rMS(15),
            marginVertical: rMS(10),
          }}>
          <View></View>
          <TouchableOpacity
            onPress={() => navigation.navigate('TravelDetails')}
            style={{flexDirection: 'row', alignItems: 'center', gap: rMS(5)}}>
            <AddIcon
              name="add-circle"
              size={28}
              color={Theme.COLORS.PLUSBLUE}
            />
            <Text style={styles.addText}>Add new trip</Text>
          </TouchableOpacity>
        </View>
        <>
          {trips?.length > 0 ? (
            <FlatList
              data={trips}
              keyExtractor={item => item.id.toString()}
              renderItem={({item}) => {
                // Parse the dates
                const startDate = moment(item.startDate, 'Do MMM YY'); // Expecting format like "12th Sep 24"
                const endDate = moment(item.endDate, 'Do MMM YY');
                // Calculate the duration in days
                const duration = endDate.diff(startDate, 'days');

                return (
                  <View
                    style={{
                      padding: 10,
                      // borderWidth: 0.1,
                      marginVertical: 5,
                      backgroundColor: 'rgba(250, 209, 158, 0.6)',
                      marginHorizontal: rMS(15),
                      borderRadius: rMS(8),
                    }}>
                    <Text style={styles.text}>
                      Start Location:{' '}
                      <Text style={styles.smallText}>{item.startLocation}</Text>
                    </Text>

                    <Text style={styles.text}>
                      Destination:{' '}
                      <Text style={styles.smallText}>{item.destination}</Text>
                    </Text>

                    <Text style={styles.text}>
                      Start Date:{' '}
                      <Text style={styles.smallText}>{item.startDate}</Text>
                    </Text>

                    <Text style={styles.text}>
                      End Date:{' '}
                      <Text style={styles.smallText}>{item.endDate}</Text>
                    </Text>
                    <Text style={styles.text}>
                      Duration:{' '}
                      <Text style={styles.smallText}>{duration} days</Text>
                    </Text>

                    <Text style={styles.text}>
                      Condition:{' '}
                      <Text style={styles.smallText}>
                        {item.preExistingCondition}
                      </Text>
                    </Text>
                    <Text style={styles.text}>
                      Status:{' '}
                      <Text style={styles.smallText}>{item.healthStatus}</Text>
                    </Text>
                    <Text style={styles.text}>
                      Highlights:{' '}
                      <Text style={styles.smallText}>
                        {item.tripHighlights}
                      </Text>
                    </Text>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                      }}>
                      <TouchableOpacity
                        // onPress={() => {
                        //   setShowForm(true);
                        //   startEditTrip(item);
                        // }}
                        style={{alignItems: 'center'}}>
                        <EditIcon name="edit" size={20} color="blue" />

                        <Text style={{color: 'blue'}}>Edit</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => {
                          deleteTrip(item.id);
                          fetchTrips(); // Refresh the trip history after deletion
                        }}
                        style={{alignItems: 'center'}}>
                        <DelIcon name="delete-forever" size={20} color="red" />

                        <Text style={{color: 'red'}}>Delete</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                );
              }}
              contentContainerStyle={styles.flatlist}
            />
          ) : (
            <View>
              <Text style={styles.title}>No Travel history available!</Text>
            </View>
          )}
        </>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default TravelHistory;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flatlist: {
    paddingBottom: rMS(20),
  },
  text: {
    fontSize: rFS(2),
    color: Theme.COLORS.BLACK,
    fontWeight: '700',
  },
  smallText: {
    fontSize: rFS(2),
    color: Theme.COLORS.BLACK,
    fontWeight: '500',
  },
  title: {
    fontSize: rFS(2.5),
    color: Theme.COLORS.BLACK,
    fontWeight: '700',
    marginLeft: rMS(20),
    marginTop: rMS(10),
  },
  addText: {
    fontSize: rFS(2.5),
    color: Theme.COLORS.BLACK,
    fontWeight: '700',
  },
});
