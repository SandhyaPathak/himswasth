export function CalculateMacroNuts(altitude, totalCalories, weight) {
  let carbGrams, carbKcal, proteinGrams, proteinKcal, fatKcal, fatGrams;
  let carbPercentage, proteinPercentage, fatPercentage;

  if (altitude <= 9000) {
    const carbPerKg = 5;
    const proteinPerKg = 1.5;
    const fatPercentageOfTotalCalories = 0.27;

    carbGrams = weight * carbPerKg;
    carbKcal = carbGrams * 4;
    carbPercentage = (carbKcal / totalCalories) * 100;

    proteinGrams = weight * proteinPerKg;
    proteinKcal = proteinGrams * 4;
    proteinPercentage = (proteinKcal / totalCalories) * 100;

    fatKcal = totalCalories * fatPercentageOfTotalCalories;
    fatGrams = fatKcal / 9;
    fatPercentage = (fatKcal / totalCalories) * 100;
  } else if (altitude > 9000 && altitude <= 12000) {
    const carbPercentageOfTotalCalories = 0.61;
    const proteinPercentageOfTotalCalories = 0.117;
    const fatPercentageOfTotalCalories = 0.273;

    carbKcal = totalCalories * carbPercentageOfTotalCalories;
    carbGrams = carbKcal / 4;
    carbPercentage = (carbKcal / totalCalories) * 100;

    proteinKcal = totalCalories * proteinPercentageOfTotalCalories;
    proteinGrams = proteinKcal / 4;
    proteinPercentage = (proteinKcal / totalCalories) * 100;

    fatKcal = totalCalories * fatPercentageOfTotalCalories;
    fatGrams = fatKcal / 9;
    fatPercentage = (fatKcal / totalCalories) * 100;
  } else {
    return 'Altitude out of range for provided calculations';
  }

  return {
    carbohydrates: {
      grams: carbGrams,
      kcal: carbKcal,
      percentage: carbPercentage,
    },
    proteins: {
      grams: proteinGrams,
      kcal: proteinKcal,
      percentage: proteinPercentage,
    },
    fats: {
      grams: fatGrams,
      kcal: fatKcal,
      percentage: fatPercentage,
    },
  };
}
