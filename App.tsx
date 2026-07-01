import {View, Text} from 'react-native';
import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import {persistStore} from 'redux-persist';
import CustomLoader from './src/components/CustomLoader';
import store from './src/redux/store';
import Splash from './src/screens/General/Splash';

const persistor = persistStore(store);

const App = () => {
  return (
    <>
      <Provider store={store}>
        <PersistGate
          // loading={<CustomLoader loadingStatus={true} />}
          loading={<Splash />}
          persistor={persistor}>
          <AppNavigator />
        </PersistGate>
      </Provider>
    </>
  );
};

export default App;
