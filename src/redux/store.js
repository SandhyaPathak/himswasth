import {combineReducers, configureStore} from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {persistReducer, persistStore} from 'redux-persist';
import authReducer from './slices/authSlice';
import globalStatesReducer from './slices/globalStatesSlice';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whiteList: ['auth'],
};
const authConfig = {
  key: 'auth',
  storage: AsyncStorage,
};

const rootReducer = combineReducers({
  auth: persistReducer(authConfig, authReducer),
  globalStates: globalStatesReducer,
});

const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
      immutableCheck: false, // Disable ImmutableStateInvariantMiddleware
    }),
});

export const persistor = persistStore(store);
export default store;
