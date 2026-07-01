//responsive helper functions for styling so the app UI appears same on every screen sizes
import {scale, moderateScale, verticalScale} from 'react-native-size-matters';
import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {Dimensions} from 'react-native';

// Get the device's screen height
const {height: standardScreenHeight} = Dimensions.get('window');

export const rS = size => scale(size);

export const rV = size => verticalScale(size);

export const rMS = (size, factor = 1) => moderateScale(size, factor);

export const rH = size => responsiveHeight(size);

export const rW = size => responsiveWidth(size);

export const rFS = size => responsiveFontSize(size);

export const rFFS = figmaFontSize => {
  // Convert the Figma font size to a percentage of the screen height
  const percentageValue = (figmaFontSize / standardScreenHeight) * 100;

  // Return the responsive font size
  return responsiveFontSize(percentageValue);
};
