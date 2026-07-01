// Function to format the date
export const formatDate = date => {
  const day = date.getDate();
  const dayWithSuffix = `${day}${getDaySuffix(day)}`;
  const month = date.toLocaleString('default', {month: 'short'});
  const year = date.getFullYear().toString().slice(-2); // last two digits of the year
  return `${dayWithSuffix} ${month} ${year}`;
};

// Function to get the day suffix
const getDaySuffix = day => {
  if (day > 3 && day < 21) return 'th'; // for 11th to 20th
  switch (day % 10) {
    case 1:
      return 'st';
    case 2:
      return 'nd';
    case 3:
      return 'rd';
    default:
      return 'th';
  }
};
