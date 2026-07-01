import {Alert} from 'react-native';
import SQLite from 'react-native-sqlite-storage';

// Open or create the database
export const db = SQLite.openDatabase(
  {name: 'tripArchive.db', location: 'default'},
  () => {},
  error => {
    console.log('Database error: ', error);
  },
);

export const deleteTrip = id => {
  db.transaction(tx => {
    tx.executeSql(
      'DELETE FROM tripArchive WHERE id = ?',
      [id],
      () => {
        Alert.alert('Success', 'Trip deleted successfully');
        fetchTrips();
      },
      error => {
        console.log('Error deleting trip', error);
      },
    );
  });
};

// delete trip without alert
export const deleteTripWitoutAlert = id => {
  db.transaction(tx => {
    tx.executeSql(
      'DELETE FROM tripArchive WHERE id = ?',
      [id],
      () => {
        console.log('Success', 'Trip deleted successfully');
        fetchTrips();
      },
      error => {
        console.log('Error deleting trip', error);
      },
    );
  });
};
