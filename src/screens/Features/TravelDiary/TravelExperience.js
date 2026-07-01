import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  ScrollView,
  ImageBackground,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import PrimaryHeader from '../../../components/headers/PrimaryHeader';
import PrimaryBtn from '../../../components/buttons/PrimaryBtn';
import Theme from '../../../constants/Theme';
import {rFS, rMS} from '../../../styles/responsive';
import {Images} from '../../../constants';
import SQLite from 'react-native-sqlite-storage';
import DelIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import EditIcon from 'react-native-vector-icons/AntDesign';
import AddIcon from 'react-native-vector-icons/Ionicons';
import {Picker} from '@react-native-picker/picker';
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  deleteTrip,
  deleteTripWitoutAlert,
} from '../../../utils/tripDatabasefunctions';

// Open or create the database
const db = SQLite.openDatabase(
  {name: 'tripArchive.db', location: 'default'},
  () => {},
  error => {
    console.log('Database error: ', error);
  },
);

const TravelExperience = () => {
  const route = useRoute();
  const navigation = useNavigation();
  const {tripId} = route?.params;
  const [preExistingCondition, setPreExistingCondition] = useState('');
  const [healthStatus, setHealthStatus] = useState('Healthy');
  const [tripHighlights, setTripHighlights] = useState('');
  const [trips, setTrips] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [healthStatusOptions, setHealthStatusOptions] = useState([
    'Healthy',
    'Sick',
    'Recovering',
    'Other', // option for user to specify other health status
  ]);
  const [selectedHealthStatus, setSelectedHealthStatus] = useState('Healthy');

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

  // const saveTripArchive = () => {
  //   if (
  //     preExistingCondition === '' ||
  //     healthStatus === '' ||
  //     tripHighlights === ''
  //   ) {
  //     Alert.alert('Error', 'Please fill out all fields');
  //     return;
  //   }

  //   // If editing an existing trip
  //   if (editingId) {
  //     db.transaction(tx => {
  //       tx.executeSql(
  //         'UPDATE tripArchive SET preExistingCondition = ?, healthStatus = ?, tripHighlights = ? WHERE id = ?',
  //         [preExistingCondition, healthStatus, tripHighlights, editingId],
  //         (tx, results) => {
  //           if (results.rowsAffected > 0) {
  //             Alert.alert('Success', 'Trip updated successfully');
  //             fetchTrips();
  //             resetFields();
  //             setShowForm(false);
  //           }
  //         },
  //         error => {
  //           console.log('Error updating trip', error);
  //         },
  //       );
  //     });
  //   } else {
  //     // Create the table only when saving the first entry
  //     db.transaction(tx => {
  //       tx.executeSql(
  //         'CREATE TABLE IF NOT EXISTS tripArchive (id INTEGER PRIMARY KEY AUTOINCREMENT, preExistingCondition TEXT, healthStatus TEXT, tripHighlights TEXT)',
  //         [],
  //         () => {
  //           // Now proceed to insert the data after the table is created
  //           tx.executeSql(
  //             'INSERT INTO tripArchive (preExistingCondition, healthStatus, tripHighlights) VALUES (?, ?, ?)',
  //             [preExistingCondition, healthStatus, tripHighlights],
  //             (tx, results) => {
  //               if (results.rowsAffected > 0) {
  //                 Alert.alert('Success', 'Trip saved successfully');
  //                 fetchTrips();
  //                 resetFields();
  //                 setShowForm(false);
  //               }
  //             },
  //             error => {
  //               console.log('Error saving trip', error);
  //             },
  //           );
  //         },
  //         error => {
  //           console.log('Error creating table', error);
  //         },
  //       );
  //     });
  //   }
  // };

  const saveTripArchive = () => {
    if (
      preExistingCondition === '' ||
      healthStatus === '' ||
      tripHighlights === ''
    ) {
      Alert.alert('Error', 'Please fill out all fields');
      return;
    }

    // If editing an existing trip
    if (editingId) {
      db.transaction(tx => {
        tx.executeSql(
          'UPDATE tripArchive SET preExistingCondition = ?, healthStatus = ?, tripHighlights = ? WHERE id = ?',
          [preExistingCondition, healthStatus, tripHighlights, editingId],
          (tx, results) => {
            if (results.rowsAffected > 0) {
              Alert.alert('Success', 'Trip updated successfully');
              fetchTrips();
              resetFields();
              setShowForm(false);
            }
          },
          error => {
            console.log('Error updating trip', error);
          },
        );
      });
    } else {
      // Save the trip details including the new fields
      db.transaction(tx => {
        tx.executeSql(
          'UPDATE tripArchive SET preExistingCondition = ?, healthStatus = ?, tripHighlights = ? WHERE id = ?',
          [preExistingCondition, healthStatus, tripHighlights, tripId], // Use tripId to update the correct record
          (tx, results) => {
            if (results.rowsAffected > 0) {
              Alert.alert('Success', 'Trip saved successfully');
              fetchTrips();
              resetFields();
              setShowForm(false);
              navigation.navigate('TravelDiary');
            }
          },
          error => {
            console.log('Error saving trip', error);
          },
        );
      });
    }
  };

  const startEditTrip = trip => {
    setPreExistingCondition(trip.preExistingCondition);
    setHealthStatus(trip.healthStatus);
    setTripHighlights(trip.tripHighlights);
    setEditingId(trip.id);
  };

  const resetFields = () => {
    setPreExistingCondition('');
    setHealthStatus('');
    setTripHighlights('');
    setEditingId(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <PrimaryHeader text={'Travel Experience'} />
      <ImageBackground source={Images.Traveler} style={{flex: 1}}>
        <View style={styles.overlay} />

        <ScrollView
          contentContainerStyle={styles.contentContainerStyle}
          style={{flex: 1}}>
          <View style={styles.content}>
            <Text style={styles.title}>Any pre-existing health condition</Text>
            <TextInput
              style={styles.textInputRound}
              value={preExistingCondition}
              onChangeText={setPreExistingCondition}
              placeholder="Type any pre-existing health condition here..."
              textAlignVertical="top"
            />
            <Text style={styles.title}>Your health status during the trip</Text>
            <Picker
              selectedValue={selectedHealthStatus}
              style={styles.picker} // Add styles to adjust the picker appearance if necessary
              onValueChange={itemValue => {
                setSelectedHealthStatus(itemValue);
                if (itemValue === 'Other') {
                  setHealthStatus(''); // Reset health status if "Other" is selected
                } else {
                  setHealthStatus(itemValue); // Set health status from dropdown
                }
              }}>
              {healthStatusOptions.map((option, index) => (
                <Picker.Item key={index} label={option} value={option} />
              ))}
            </Picker>
            {selectedHealthStatus === 'Other' && (
              <TextInput
                style={styles.textInputRound}
                value={healthStatus}
                onChangeText={setHealthStatus}
                placeholder="Type your health status..."
                textAlignVertical="top"
              />
            )}

            <Text style={styles.title}>Highlights of the trip</Text>
            <TextInput
              style={styles.textInput}
              multiline={true}
              numberOfLines={4}
              value={tripHighlights}
              onChangeText={setTripHighlights}
              placeholder="Type your traval experience here..."
              textAlignVertical="top"
            />
            <PrimaryBtn
              text={editingId ? 'Update Trip' : 'Save Trip'}
              backgroundColor={Theme.COLORS.BTNGREEN}
              marginTop={rMS(30)}
              onPress={saveTripArchive}
            />
            <PrimaryBtn
              text={'Go back'}
              backgroundColor={Theme.COLORS.BTNGREEN}
              marginTop={rMS(30)}
              onPress={() => {
                deleteTripWitoutAlert(tripId);
                navigation.goBack();
              }}
            />
          </View>
        </ScrollView>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default TravelExperience;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  textInput: {
    height: rMS(150),
    borderColor: 'gray',
    borderWidth: 1,
    padding: 10,
    fontSize: 16,
    textAlignVertical: 'top',
    marginHorizontal: rMS(20),
    marginTop: rMS(10),
    borderRadius: rMS(10),
    backgroundColor: Theme.COLORS.WHITE,
    elevation: 4,
  },
  textInputRound: {
    height: rMS(50),
    borderColor: 'gray',
    borderWidth: 1,
    padding: 10,
    fontSize: 16,
    marginHorizontal: rMS(20),
    marginTop: rMS(10),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: rMS(10),
    backgroundColor: Theme.COLORS.WHITE,
    elevation: 4,
  },
  title: {
    fontSize: rFS(2.5),
    color: Theme.COLORS.BLACK,
    fontWeight: '700',
    marginLeft: rMS(20),
    marginTop: rMS(10),
  },
  content: {
    marginTop: rMS(20),
  },
  contentContainerStyle: {
    paddingBottom: rMS(20),
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(234, 234, 234, 0.6)',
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
  addText: {
    fontSize: rFS(2.5),
    color: Theme.COLORS.BLACK,
    fontWeight: '700',
  },
  flatlist: {
    paddingBottom: rMS(20),
  },
  picker: {
    color: '#222',
    backgroundColor: '#fff',
    borderRadius: 8,
    marginHorizontal: rMS(20),
    marginTop: rMS(10),
  },
});
