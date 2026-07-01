import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  TextInput,
  Button,
  Dimensions,
  StyleSheet,
  Alert,
  Text,
  Image,
  TouchableOpacity,
} from 'react-native';
import MapboxGL from '@rnmapbox/maps';
import GPSIcon from 'react-native-vector-icons/FontAwesome6';
import CalIcon from 'react-native-vector-icons/FontAwesome';

import Theme from '../constants/Theme';
import {rH, rMS, rV, rW} from '../styles/responsive';
import PrimaryBtn from '../components/buttons/PrimaryBtn';
import DatePicker from 'react-native-date-picker';
import {MAPBOX_API} from '@env';
import {formatDate} from './formatDate';
import SQLite from 'react-native-sqlite-storage'; // Import SQLite
import {useNavigation} from '@react-navigation/native';

const mapboxApi = MAPBOX_API || '';

if (!mapboxApi) {
  console.warn('Mapbox API token is not configured');
}

MapboxGL.setAccessToken(mapboxApi);
const MAPBOX_ACCESS_TOKEN = mapboxApi;

const MapScreen = () => {
  const navigation = useNavigation();
  const [startLocation, setStartLocation] = useState('');
  const [destination, setDestination] = useState('');
  const [duration, setDuration] = useState('');
  const [startCoords, setStartCoords] = useState(null);
  const [endCoords, setEndCoords] = useState(null);
  const [route, setRoute] = useState(null);
  const [mapReady, setMapReady] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [openStartPicker, setOpenStartPicker] = useState(false);
  const [openEndPicker, setOpenEndPicker] = useState(false);
  const [date, setDate] = useState(new Date());

  const cameraRef = useRef(null);

  // Open or create the database
  const db = SQLite.openDatabase(
    {name: 'tripArchive.db', location: 'default'},
    () => {},
    error => {
      console.log('Database error: ', error);
    },
  );

  const handleGeocode = async () => {
    try {
      if (!startLocation || !destination) {
        Alert.alert(
          'Error',
          'Please enter both start and destination locations',
        );
        return;
      }

      if (!MAPBOX_ACCESS_TOKEN) {
        Alert.alert(
          'Configuration error',
          'Mapbox API token is not configured.',
        );
        return;
      }

      // Use Mapbox's geocoding service via fetch
      const startLocationResponse = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
          startLocation,
        )}.json?access_token=${MAPBOX_ACCESS_TOKEN}`,
      );
      const destinationResponse = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
          destination,
        )}.json?access_token=${MAPBOX_ACCESS_TOKEN}`,
      );

      const startData = await startLocationResponse.json();
      const destinationData = await destinationResponse.json();

      const startLatLng = startData.features[0].geometry.coordinates;
      const endLatLng = destinationData.features[0].geometry.coordinates;

      console.log('start lat', startLatLng);
      console.log('end lat', endLatLng);

      setStartCoords({lng: startLatLng[0], lat: startLatLng[1]});
      setEndCoords({lng: endLatLng[0], lat: endLatLng[1]});

      // Fetching route using Mapbox Directions API
      const routeResponse = await fetch(
        `https://api.mapbox.com/directions/v5/mapbox/driving/${startLatLng[0]},${startLatLng[1]};${endLatLng[0]},${endLatLng[1]}?geometries=geojson&access_token=${MAPBOX_ACCESS_TOKEN}`,
      );
      const routeData = await routeResponse.json();

      // Route coordinates for rendering
      const routeCoordinates = routeData.routes[0].geometry.coordinates;
      setRoute(routeCoordinates);

      // Fit the bounds of the map to show both start and end coordinates
      if (cameraRef.current && startCoords && endCoords) {
        cameraRef.current.fitBounds(
          [
            Math.min(startLatLng[0], endLatLng[0]),
            Math.min(startLatLng[1], endLatLng[1]),
          ], // SouthWest bound
          [
            Math.max(startLatLng[0], endLatLng[0]),
            Math.max(startLatLng[1], endLatLng[1]),
          ], // NorthEast bound
          100, // Padding (you can adjust)
          1000, // Animation duration
        );
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Could not fetch coordinates. Please try again.');
    }
  };

  const handleStartLocationChange = text => {
    setStartLocation(text);
    setRoute(null); // Reset route when start location changes
  };

  const handleDestinationChange = text => {
    setDestination(text);
    setRoute(null); // Reset route when destination changes
  };

  const handleNext = () => {
    if (
      startLocation === '' ||
      destination === '' ||
      startDate === '' ||
      endDate === ''
    ) {
      Alert.alert('Error', 'Please fill out all fields');
      return;
    }

    // Save trip details to SQLite
    db.transaction(tx => {
      tx.executeSql(
        'INSERT INTO tripArchive (preExistingCondition, healthStatus, tripHighlights, startLocation, destination, startDate, endDate) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [null, null, null, startLocation, destination, startDate, endDate], // Pass the new fields
        (tx, results) => {
          if (results.rowsAffected > 0) {
            // Navigate to TravelExperience screen
            navigation.navigate('TravelExperience', {tripId: results.insertId});
          }
        },
        error => {
          console.log('Error saving trip->', error);
        },
      );
    });
  };

  // useEffect to fit camera bounds when startCoords and endCoords are both available
  useEffect(() => {
    if (route) {
      // Fit bounds with padding and animation duration
      cameraRef.current.fitBounds(
        [
          Math.min(startCoords.lng, endCoords.lng),
          Math.min(startCoords.lat, endCoords.lat),
        ], // SouthWest bound
        [
          Math.max(startCoords.lng, endCoords.lng),
          Math.max(startCoords.lat, endCoords.lat),
        ], // NorthEast bound
        50, // Padding (adjust as needed)
        1000, // Animation duration
      );
    }
  }, [route]);

  // useEffect(() => {
  //   if (cameraRef.current && startCoords && endCoords && mapReady) {
  //     console.log('executed1');

  //     const timeout = setTimeout(() => {
  //       console.log('executed');

  //       // Fit bounds with padding and animation duration
  //       cameraRef.current.fitBounds(
  //         [
  //           Math.min(startCoords.lng, endCoords.lng),
  //           Math.min(startCoords.lat, endCoords.lat),
  //         ], // SouthWest bound
  //         [
  //           Math.max(startCoords.lng, endCoords.lng),
  //           Math.max(startCoords.lat, endCoords.lat),
  //         ], // NorthEast bound
  //         50, // Padding (adjust as needed)
  //         1000, // Animation duration
  //       );
  //     }, 1000); // 500ms delay, you can adjust this

  //     // Clear the timeout if the effect re-runs before completion
  //     return () => clearTimeout(timeout);
  //   }
  // }, [startCoords, endCoords, mapReady]);

  return (
    <View style={styles.container}>
      <View style={styles.input}>
        <TextInput
          style={{width: rW(80)}}
          placeholder="Enter start location"
          onChangeText={handleStartLocationChange}
          value={startLocation}
        />
        <GPSIcon name="location-dot" size={20} color={Theme.COLORS.GREENGPS} />
      </View>
      <View style={styles.input}>
        <TextInput
          placeholder="Enter destination"
          onChangeText={handleDestinationChange}
          value={destination}
        />
        <GPSIcon name="location-dot" size={20} color={Theme.COLORS.GSPRED} />
      </View>

      <View style={styles.datesField}>
        <TouchableOpacity
          style={styles.datesFieldInput}
          onPress={() => setOpenStartPicker(true)}>
          <TextInput
            editable={false}
            placeholder="Start Date"
            keyboardType="numeric"
            onChangeText={setStartDate}
            value={startDate}
            style={styles.datesColor}
          />
          <CalIcon name="calendar" size={16} color={Theme.COLORS.BLACK} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.datesFieldInput}
          onPress={() => setOpenEndPicker(true)}>
          <TextInput
            editable={false}
            placeholder="End Date"
            keyboardType="numeric"
            onChangeText={setEndDate}
            value={endDate}
            style={styles.datesColor}
          />
          <CalIcon name="calendar" size={16} color={Theme.COLORS.BLACK} />
        </TouchableOpacity>

        <DatePicker
          modal
          mode="date"
          open={openStartPicker}
          date={date}
          onConfirm={selectedDate => {
            setOpenStartPicker(false);
            setStartDate(formatDate(selectedDate)); // Set formatted start date
          }}
          onCancel={() => {
            setOpenStartPicker(false);
          }}
        />

        {/* Date Picker Modal for End Date */}
        <DatePicker
          modal
          mode="date"
          open={openEndPicker}
          date={date}
          onConfirm={selectedDate => {
            setOpenEndPicker(false);
            setEndDate(formatDate(selectedDate)); // Set formatted end date
          }}
          onCancel={() => {
            setOpenEndPicker(false);
          }}
        />
      </View>

      {route ? (
        <PrimaryBtn
          text={'Next'}
          onPress={handleNext}
          backgroundColor="#2970eb"
          marginBottom={rMS(10)}
        />
      ) : (
        <PrimaryBtn
          text={'Get Route'}
          onPress={handleGeocode}
          backgroundColor="#2970eb"
          marginBottom={rMS(10)}
        />
      )}
      {/* Map rendering */}
      <MapboxGL.MapView
        style={styles.map}
        onDidFinishRenderingMapFully={() => {
          // Map rendering has completed
          setMapReady(true);
        }}>
        <MapboxGL.Camera
          ref={cameraRef}
          zoomLevel={10}
          centerCoordinate={
            startCoords
              ? [startCoords.lng, startCoords.lat]
              : [-122.4194, 37.7749]
          } // Default: San Francisco
        />

        {/* Render Start Marker */}
        {startCoords && (
          <MapboxGL.PointAnnotation
            id="startPoint"
            coordinate={[startCoords.lng, startCoords.lat]}>
            <View style={styles.greenMarker} />
            <GPSIcon
              name="location-dot"
              size={28}
              color={Theme.COLORS.GREENGPS}
            />
          </MapboxGL.PointAnnotation>
        )}

        {/* Render End Marker */}
        {endCoords && (
          <MapboxGL.PointAnnotation
            id="endPoint"
            coordinate={[endCoords.lng, endCoords.lat]}>
            {/* <View style={styles.redMarker} /> */}
            <GPSIcon
              name="location-dot"
              size={28}
              color={Theme.COLORS.GSPRED}
            />
          </MapboxGL.PointAnnotation>
        )}

        {/* Draw route between start and destination */}
        {/* {startCoords && endCoords && (
          <MapboxGL.ShapeSource
            id="routeLine"
            shape={{
              type: 'Feature',
              geometry: {
                type: 'LineString',
                coordinates: [
                  [startCoords.lng, startCoords.lat],
                  [endCoords.lng, endCoords.lat],
                ],
              },
            }}>
            <MapboxGL.LineLayer
              id="routeLayer"
              style={{lineWidth: 4, lineColor: '#007aff'}}
            />
          </MapboxGL.ShapeSource>
        )} */}

        {/* Render the real-time route */}
        {route && (
          <MapboxGL.ShapeSource
            id="routeSource"
            shape={{
              type: 'Feature',
              geometry: {
                type: 'LineString',
                coordinates: route,
              },
            }}>
            <MapboxGL.LineLayer
              id="routeLayer"
              style={{lineWidth: 4, lineColor: '#007aff'}} // Customize the line color and width
            />
          </MapboxGL.ShapeSource>
        )}
      </MapboxGL.MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: rMS(10),
    marginVertical: 5,
    backgroundColor: Theme.COLORS.WHITE,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  map: {
    width: Dimensions.get('window').width,
    // height: Dimensions.get('window').height - 150,
    alignSelf: 'center',
    height: rH(60),
  },
  greenMarker: {
    height: 30,
    width: 30,
    backgroundColor: 'green',
    borderRadius: 15,
    borderColor: '#fff',
    borderWidth: 2,
  },
  redMarker: {
    height: 30,
    width: 30,
    backgroundColor: 'red',
    borderRadius: 15,
    borderColor: '#fff',
    borderWidth: 2,
  },
  datesField: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  datesFieldInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: rMS(10),
    marginVertical: 5,
    backgroundColor: Theme.COLORS.WHITE,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: rW(45),
  },
  datesColor: {
    color: Theme.COLORS.BLACK,
  },
});

export default MapScreen;
