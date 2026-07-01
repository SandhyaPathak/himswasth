export const FormatPercentage = value => {
  // Use toFixed to get up to 2 decimal places, then parseFloat to remove trailing zeros
  return parseFloat(value.toFixed(2));
};
