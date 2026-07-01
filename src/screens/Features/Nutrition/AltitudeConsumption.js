import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  Image,
  Dimensions,
  FlatList,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {PieChart} from 'react-native-gifted-charts';
import {ScrollView} from 'react-native';
import {useSelector} from 'react-redux';
import {Picker} from '@react-native-picker/picker';
import PrimaryHeader from '../../../components/headers/PrimaryHeader';
import {FormatPercentage} from '../../../utils/FormatPercentage';
import {antioxidantFood} from '../../../constants/antioxidantFood';
import {carbohydratesFood} from '../../../constants/carbohydratesFood';
import {proteinFood} from '../../../constants/proteinFood';
import {ironFood} from '../../../constants/ironFood';
import {rFS, rMS, rW} from '../../../styles/responsive';
import Theme from '../../../constants/Theme';
import PrimaryBtn from '../../../components/buttons/PrimaryBtn';

const {width} = Dimensions.get('window');
const AltitudeConsumption = () => {
  const [focusedSection, setFocusedSection] = useState(null);
  const [selectedValue, setSelectedValue] = useState('antioxidants');
  const [cardData, setCardData] = useState([]);

  const macroNut = useSelector(state => state.globalStates.macroNut);
  const calIntake = useSelector(state => state.globalStates.calIntake);

  const macronutrientData = [
    {name: 'Carbohydrate', value: macroNut?.carbohydrates?.percentage},
    {name: 'Protein', value: macroNut?.proteins?.percentage},
    {name: 'Fat', value: macroNut?.fats?.percentage},
  ];

  const largest = macronutrientData.reduce((prev, current) =>
    prev.value > current.value ? prev : current,
  );

  const pieData = [
    {
      value: FormatPercentage(macroNut?.carbohydrates?.percentage),
      color: '#5D4ED5',
      gradientCenterColor: '#006DFF',
      text: 'Carb',
    },
    {
      value: FormatPercentage(macroNut?.proteins?.percentage),
      color: '#CE2BB1',
      gradientCenterColor: '#962F8D',
      text: `Protein`,
    },
    {
      value: FormatPercentage(macroNut?.fats?.percentage),
      color: '#F49B50',
      gradientCenterColor: '#EFB19E',
      text: 'Fat',
    },
  ];
  const renderDot = color => {
    return (
      <View
        style={{
          height: 10,
          width: 10,
          borderRadius: 5,
          backgroundColor: color,
          marginRight: 10,
        }}
      />
    );
  };

  const Card = ({name, cal, img}) => {
    return (
      <View style={styles.cardContainer}>
        <View style={styles.cardContent}>
          <Image source={img} style={styles.altitudeImg} />
          <Text style={styles.cardText}>{name}</Text>
        </View>

        <View style={styles.calContainer}>
          <Text style={styles.calText}>{cal}</Text>
          <Text style={styles.calUnit}>CAL {'\n'}(100gm)</Text>
        </View>
      </View>
    );
  };

  const renderLegendComponent = () => {
    return (
      <>
        <View
          style={{
            justifyContent: 'center',
            marginBottom: 10,
            marginHorizontal: rMS(20),
            marginTop: rMS(20),
          }}>
          <View style={styles.legendRow}>
            {renderDot('#5D4ED5')}
            <Text style={{color: 'black'}}>
              <Text style={{fontWeight: '800'}}>Carbohydrate: </Text>
              {`\u2248 ${macroNut['carbohydrates'].kcal.toFixed(
                2,
              )} kcal  (${macroNut['carbohydrates'].grams.toFixed(2)} grams)`}
            </Text>
          </View>
          <View style={styles.legendRow}>
            {renderDot('#CE2BB1')}
            <Text style={{color: 'black'}}>
              <Text style={{fontWeight: '800'}}>Protein: </Text>
              {`\u2248 ${macroNut['proteins'].kcal.toFixed(
                2,
              )} kcal  (${macroNut['proteins'].grams.toFixed(2)} grams)`}
            </Text>
          </View>
          <View style={styles.legendRow}>
            {renderDot('#F49B50')}
            <Text style={{color: 'black'}}>
              <Text style={{fontWeight: '800'}}>Fat: </Text>
              {`\u2248 ${macroNut['fats'].kcal.toFixed(2)} kcal  (${macroNut[
                'fats'
              ].grams.toFixed(2)} grams)`}
            </Text>
          </View>
        </View>
      </>
    );
  };

  useEffect(() => {
    switch (selectedValue) {
      case 'antioxidants':
        setCardData(antioxidantFood);
        break;
      case 'ironRichFood':
        setCardData(ironFood);
        break;
      case 'carbohydrateRichFoodItems':
        setCardData(carbohydratesFood);
        break;
      case 'proteinRichFood':
        setCardData(proteinFood);
        break;
      default:
        setCardData([]);
        break;
    }
  }, [selectedValue]);

  return (
    <SafeAreaProvider style={styles.container}>
      <PrimaryHeader text={'Altitude tips'} />

      <ScrollView style={styles.scrollableContainer}>
        <View style={styles.innerContainer}>
          <View>
            <Text style={styles.mainText}>
              Your minimum required {'\n'}calorie intake is
            </Text>
          </View>

          <View style={styles.outerCircle}>
            <View style={styles.innerCircle}>
              <Text style={styles.calInt}>{calIntake.toFixed(2)}</Text>
              <Text style={styles.waterText}>kcal/day</Text>
            </View>
          </View>
        </View>
        <View style={styles.centerAlign}>
          <Text style={styles.sectionTitle}>Your Current Altitude is</Text>
          <Text style={styles.sectionSubtitle}>Moderate</Text>
        </View>

        <View style={styles.pieChartContainer}>
          <PieChart
            data={pieData}
            donut
            showGradient
            showText
            textColor="white"
            radius={120}
            innerRadius={50}
            innerCircleColor={'#232B5D'}
            focusOnPress
            onPress={(section, index) => setFocusedSection(section)}
            centerLabelComponent={() => {
              return (
                <View style={styles.centerLabel}>
                  <Text style={styles.centerLabelText}>
                    {focusedSection?.text}
                  </Text>
                  <Text style={styles.centerLabelSubText}>
                    {focusedSection?.text === 'Fat'
                      ? `${macroNut['fats']?.kcal.toFixed(2)} kcal`
                      : focusedSection?.text === 'Carb'
                      ? `${macroNut['carbohydrates']?.kcal.toFixed(2)} kcal`
                      : focusedSection?.text === 'Protein'
                      ? `${macroNut['proteins']?.kcal.toFixed(2)} kcal`
                      : ''}
                  </Text>
                  <Text style={styles.centerLabelSubText}>
                    {focusedSection?.text === 'Fat'
                      ? `${macroNut['fats']?.grams.toFixed(2)} grams`
                      : focusedSection?.text === 'Carb'
                      ? `${macroNut['carbohydrates']?.grams.toFixed(2)} grams`
                      : focusedSection?.text === 'Protein'
                      ? `${macroNut['proteins']?.grams.toFixed(2)} grams`
                      : ''}
                  </Text>
                </View>
              );
            }}
          />
        </View>

        {renderLegendComponent()}
        <Text style={styles.tipText}>
          Tip: Along with the above macronutrients, be sure to include
          antioxidant-rich foods and iron-rich foods in your diet for optimal
          health.
        </Text>

        <Text style={styles.suggestionText}>
          According to the altitude you are suggested to consume the following:
        </Text>
        <Picker
          selectedValue={selectedValue}
          style={styles.picker}
          onValueChange={(itemValue, itemIndex) => setSelectedValue(itemValue)}>
          <Picker.Item label="Antioxidants" value="antioxidants" />
          <Picker.Item label="Iron-Rich Food" value="ironRichFood" />
          <Picker.Item
            label="Carbohydrate-Rich Food Items"
            value="carbohydrateRichFoodItems"
          />
          <Picker.Item label="Protein-Rich Food" value="proteinRichFood" />
        </Picker>

        <View style={{marginTop: rMS(15)}}>
          {cardData.map(card => (
            <Card
              key={card.id}
              name={card.name}
              cal={card.cal}
              img={card.img}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaProvider>
  );
};

export default AltitudeConsumption;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#d9dbf9',
  },
  scrollableContainer: {
    flex: 1,
  },
  picker: {
    height: 50,
    borderColor: 'red',
    borderWidth: 1,
    marginHorizontal: 20,
    backgroundColor: '#d9dbf9',
    elevation: 5,
    marginTop: 5,
  },
  altitudeImg: {
    width: 50,
    height: 50,
  },
  cardContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    justifyContent: 'space-between',
    paddingHorizontal: rMS(15),
    paddingVertical: rMS(3),
  },
  calText: {
    fontSize: rFS(2),
    fontWeight: 'bold',
    color: '#d1476d',
  },
  calUnit: {
    fontSize: rFS(1.8),
    color: '#e68652',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  calContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerAlign: {
    alignItems: 'center',
  },
  centerLabel: {
    alignItems: 'center',
  },
  centerLabelText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  centerLabelSubText: {
    color: 'white',
    fontSize: 15,
  },
  pieChartContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardContent: {
    flexDirection: 'row',
    paddingVertical: rMS(10),
    gap: rMS(20),
    alignItems: 'center',
  },
  cardText: {
    fontSize: rFS(2),
    fontWeight: 'bold',
    color: 'black',
    width: rW(60),
  },
  tipText: {
    textAlign: 'center',
    fontSize: rFS(1.7),
    marginVertical: 20,
    fontWeight: '600',
    color: Theme.COLORS.BLACK,
    fontStyle: 'italic',
    marginHorizontal: rMS(20),
  },
  suggestionText: {
    fontSize: rFS(2),
    marginVertical: 10,
    fontWeight: '700',
    color: Theme.COLORS.BLACK,
    marginHorizontal: rMS(20),
  },
  sectionTitle: {
    fontSize: rFS(3),
    fontWeight: 'bold',
    marginTop: rMS(20),
    color: Theme.COLORS.BLACK,
  },
  sectionSubtitle: {
    fontSize: rFS(3),
    color: '#49962b',
    fontWeight: '700',
  },
  backButton: {
    marginLeft: 10,
    padding: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
  },
  innerContainer: {
    backgroundColor: Theme.COLORS.BTNPINK,
    height: 120,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: rMS(20),
    paddingHorizontal: 12, // px-3
    flexDirection: 'row',
    marginHorizontal: rMS(20),
  },
  mainText: {
    fontSize: rFS(2),
    fontWeight: 'bold',
    color: 'white',
  },
  subText: {
    fontSize: 14, // text-sm
    fontWeight: 'bold',
    color: '#FFA19E',
    marginTop: 8, // mt-2
    fontStyle: 'italic',
  },
  outerCircle: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E6E6FA', // light background for outer circle
    borderRadius: 50,
    width: 80,
    height: 80,
    marginLeft: 20,
  },
  innerCircle: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white', // white inner circle
    borderRadius: 50,
    width: 60,
    height: 60,
  },
  waterText: {
    fontWeight: '500',
    fontSize: rFS(1.4),
    color: Theme.COLORS.BLACK,
  },
  calInt: {
    fontWeight: '700',
    fontSize: rFS(1.4),
    color: Theme.COLORS.BLACK,
  },
});
