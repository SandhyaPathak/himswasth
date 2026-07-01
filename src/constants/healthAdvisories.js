export const healthAdvisories = [
  {
    disease: 'Cardiovascular Diseases',
    ranges: [
      {
        altitudeRange: 'Sea Level (0 - 500 m / 0 - 1,640 ft)',
        type: 'Optimum',
        advisory: [
          'Traveling at sea level is safe for most individuals with cardiovascular diseases. However, ensure that medications are readily available.',
        ],
        tips: [
          'Maintain a healthy lifestyle with regular monitoring of your blood pressure.',
          'Stay hydrated and take regular breaks during any physical activity.',
        ],
      },
      {
        altitudeRange: 'Low Altitude (500 - 2,000 m / 1,640 - 6,560 ft)',
        type: 'Optimum',
        advisory: [
          'You can travel safely up to low altitudes, but ensure gradual ascent for your heart and circulatory system to adapt.',
        ],
        tips: [
          'Regular monitoring of your blood pressure is essential. Carry necessary medications and take breaks often.',
        ],
      },
      {
        altitudeRange: 'Moderate Altitude (2,000 - 3,000 m / 6,560 - 9,840 ft)',
        type: 'Optimum',
        advisory: [
          'You can travel safely at moderate altitudes, but gradual ascent is important to allow adaptation.',
        ],
        tips: [
          'Carry medications like nifedipine to prevent high-altitude pulmonary edema (HAPE).',
        ],
      },
      {
        altitudeRange: 'High Altitude (3,000 - 5,500 m / 9,840 - 18,040 ft)',
        type: 'Exceeds',
        warning: [
          'Traveling to high altitudes is not recommended for individuals with cardiovascular diseases like hypertension or coronary artery disease.',
        ],
        risk: [
          'Increased risk of high-altitude pulmonary edema (HAPE), high-altitude cerebral edema (HACE), and cardiovascular strain.',
        ],
        action: [
          'Reconsider travel plans if you experience chest pain or shortness of breath. Immediate descent is necessary in case of emergency.',
        ],
      },
      {
        altitudeRange: 'Extreme High Altitude (> 5,500 m / > 18,040 ft)',
        type: 'Exceeds',
        warning: [
          'Traveling above 5,500 meters poses extreme risk for individuals with cardiovascular diseases.',
        ],
        risk: [
          'Severe risk of life-threatening conditions like HAPE and HACE.',
        ],
        action: [
          'Avoid extreme altitudes. If symptoms arise, immediate descent and medical attention are critical.',
        ],
      },
    ],
  },
  {
    disease: 'Diabetes',
    ranges: [
      {
        altitudeRange: 'Sea Level (0 - 500 m / 0 - 1,640 ft)',
        type: 'Optimum',
        advisory: [
          'Traveling at sea level is generally safe for individuals with diabetes. Regular blood glucose monitoring is essential.',
        ],
        tips: ['Maintain hydration and monitor blood sugar levels frequently.'],
      },
      {
        altitudeRange: 'Low Altitude (500 - 2,000 m / 1,640 - 6,560 ft)',
        type: 'Optimum',
        advisory: [
          'You can safely travel up to low altitudes, but altitude can affect insulin sensitivity, so frequent blood glucose checks are recommended.',
        ],
        tips: ['Carry fast-acting glucose and monitor your insulin doses.'],
      },
      {
        altitudeRange: 'Moderate Altitude (2,000 - 3,000 m / 6,560 - 9,840 ft)',
        type: 'Optimum',
        advisory: [
          'Moderate altitudes may affect insulin sensitivity, requiring frequent glucose monitoring and dose adjustments.',
        ],
        tips: [
          'Ensure you stay hydrated and adjust your insulin dose as necessary.',
        ],
      },
      {
        altitudeRange: 'High Altitude (3,000 - 5,500 m / 9,840 - 18,040 ft)',
        type: 'Exceeds',
        warning: [
          'Traveling above 3,000 meters can increase the risk of complications like diabetic ketoacidosis (DKA).',
        ],
        risk: [
          'Risk of hypoxia and fluctuating insulin sensitivity at high altitudes.',
        ],
        action: [
          'Consider descending if glucose levels become unstable or fatigue increases.',
        ],
      },
      {
        altitudeRange: 'Extreme High Altitude (> 5,500 m / > 18,040 ft)',
        type: 'Exceeds',
        warning: [
          'Extreme high altitudes pose severe risks for individuals with diabetes, especially in managing insulin levels.',
        ],
        risk: ['Significant risk of DKA and other serious conditions.'],
        action: [
          'Avoid extreme altitudes. Immediate descent is critical if symptoms worsen.',
        ],
      },
    ],
  },
  {
    disease: 'Respiratory Diseases (COPD, Asthma)',
    ranges: [
      {
        altitudeRange: 'Sea Level (0 - 500 m / 0 - 1,640 ft)',
        type: 'Optimum',
        advisory: [
          'Sea level is generally safe for individuals with mild asthma or COPD.',
        ],
        tips: [
          'Carry inhalers and avoid exposure to pollutants and allergens.',
        ],
      },
      {
        altitudeRange: 'Low Altitude (500 - 2,000 m / 1,640 - 6,560 ft)',
        type: 'Optimum',
        advisory: [
          'Low altitudes are manageable for individuals with mild to moderate respiratory diseases with appropriate precautions.',
        ],
        tips: [
          'Keep your inhalers handy and use oxygen concentrators if needed.',
        ],
      },
      {
        altitudeRange: 'Moderate Altitude (2,000 - 3,000 m / 6,560 - 9,840 ft)',
        type: 'Optimum',
        advisory: [
          'Traveling to moderate altitudes can be managed by patients with mild asthma or COPD with proper precautions.',
        ],
        tips: ['Carry inhalers and monitor respiratory symptoms closely.'],
      },
      {
        altitudeRange: 'High Altitude (3,000 - 5,500 m / 9,840 - 18,040 ft)',
        type: 'Exceeds',
        warning: [
          'Higher altitudes can exacerbate respiratory symptoms and are not safe for individuals with severe respiratory conditions.',
        ],
        risk: [
          'Increased risk of shortness of breath, wheezing, and exacerbation of symptoms.',
        ],
        action: [
          'Immediate descent is necessary if symptoms worsen. Ensure access to oxygen and medications.',
        ],
      },
      {
        altitudeRange: 'Extreme High Altitude (> 5,500 m / > 18,040 ft)',
        type: 'Exceeds',
        warning: [
          'Extreme altitudes pose severe risks for individuals with respiratory diseases like COPD or asthma.',
        ],
        risk: [
          'Severe hypoxia and life-threatening respiratory failure are possible.',
        ],
        action: [
          'Avoid extreme altitudes. Seek medical help immediately if respiratory distress occurs.',
        ],
      },
    ],
  },
  {
    disease: 'Tuberculosis',
    ranges: [
      {
        altitudeRange: 'Sea Level (0 - 500 m / 0 - 1,640 ft)',
        type: 'Optimum',
        advisory: [
          'Patients with tuberculosis can safely travel at sea level, but must continue their prescribed treatment.',
        ],
        tips: [
          'Ensure medication adherence and avoid crowded places to reduce infection risk.',
        ],
      },
      {
        altitudeRange: 'Low Altitude (500 - 2,000 m / 1,640 - 6,560 ft)',
        type: 'Optimum',
        advisory: [
          'Traveling to low altitudes is safe for individuals with tuberculosis, with regular medication and monitoring.',
        ],
        tips: [
          'Avoid cold or dry air that could irritate the lungs, and continue the treatment regimen.',
        ],
      },
      {
        altitudeRange: 'Moderate Altitude (2,000 - 3,000 m / 6,560 - 9,840 ft)',
        type: 'Optimum',
        advisory: [
          'Patients with tuberculosis can travel at moderate altitudes but should consult with a doctor beforehand.',
        ],
        tips: [
          'Monitor symptoms closely and adhere to prescribed medications.',
        ],
      },
      {
        altitudeRange: 'High Altitude (3,000 - 5,500 m / 9,840 - 18,040 ft)',
        type: 'Exceeds',
        warning: [
          'High altitudes can exacerbate breathing difficulties in individuals with tuberculosis.',
        ],
        risk: ['Increased risk of hypoxia and respiratory complications.'],
        action: [
          'Avoid high altitudes. Immediate descent is recommended if symptoms worsen.',
        ],
      },
      {
        altitudeRange: 'Extreme High Altitude (> 5,500 m / > 18,040 ft)',
        type: 'Exceeds',
        warning: [
          'Extreme altitudes pose severe risks to individuals with tuberculosis, including significant breathing issues.',
        ],
        risk: ['Severe risk of hypoxia and respiratory failure.'],
        action: [
          'Avoid extreme altitudes. Seek medical attention immediately if symptoms worsen.',
        ],
      },
    ],
  },
  {
    disease: 'Kidney Diseases',
    ranges: [
      {
        altitudeRange: 'Sea Level (0 - 500 m / 0 - 1,640 ft)',
        type: 'Optimum',
        advisory: [
          'Sea level is generally safe for individuals with kidney diseases, but hydration is crucial.',
        ],
        tips: ['Stay well-hydrated and avoid excessive salt intake.'],
      },
      {
        altitudeRange: 'Low Altitude (500 - 2,000 m / 1,640 - 6,560 ft)',
        type: 'Optimum',
        advisory: [
          'Low altitudes are safe for individuals with kidney diseases, but monitoring of fluid balance is important.',
        ],
        tips: [
          'Maintain regular hydration and avoid altitude-related dehydration.',
        ],
      },
      {
        altitudeRange: 'Moderate Altitude (2,000 - 3,000 m / 6,560 - 9,840 ft)',
        type: 'Optimum',
        advisory: [
          'Moderate altitudes are generally safe for individuals with mild kidney diseases, but hydration should be maintained.',
        ],
        tips: [
          'Continue regular monitoring of kidney function and fluid intake.',
        ],
      },
      {
        altitudeRange: 'High Altitude (3,000 - 5,500 m / 9,840 - 18,040 ft)',
        type: 'Exceeds',
        warning: [
          'Higher altitudes can lead to dehydration and strain the kidneys, particularly in individuals with compromised kidney function.',
        ],
        risk: [
          'Risk of acute kidney injury due to dehydration and reduced oxygen levels.',
        ],
        action: [
          'Avoid high altitudes or descend if symptoms of kidney strain, like decreased urine output, occur.',
        ],
      },
      {
        altitudeRange: 'Extreme High Altitude (> 5,500 m / > 18,040 ft)',
        type: 'Exceeds',
        warning: [
          'Extreme altitudes pose severe risks to individuals with kidney diseases, particularly due to dehydration.',
        ],
        risk: [
          'Significant risk of acute kidney failure and severe dehydration.',
        ],
        action: [
          'Avoid extreme altitudes. Immediate descent and medical attention are necessary if symptoms worsen.',
        ],
      },
    ],
  },

  // --------
  {
    disease: 'Neurological Disorders (Seizure Disorders, Stroke)',
    ranges: [
      {
        altitudeRange: 'Sea Level (0 - 500 m / 0 - 1,640 ft)',
        type: 'Optimum',
        advisory: [
          'This altitude is safe for individuals with seizure disorders and stroke survivors. Continue medication as prescribed and avoid overexertion.',
          'Monitor for any early signs of neurological distress and stay in areas with quick access to medical care.',
        ],
        tips: [
          'Stay calm and avoid situations that could trigger seizures.',
          'Ensure your medications are accessible.',
        ],
      },
      {
        altitudeRange: 'Low Altitude (500 - 2,000 m / 1,640 - 6,560 ft)',
        type: 'Optimum',
        advisory: [
          'This altitude is generally safe, but continue to monitor for symptoms.',
        ],
        tips: ['Stay hydrated and avoid overexertion.'],
      },
      {
        altitudeRange: 'Moderate Altitude (2,000 - 3,000 m / 6,560 - 9,840 ft)',
        type: 'Optimum',
        advisory: [
          'This altitude is safe for individuals with seizure disorders and stroke survivors. Continue medication as prescribed and avoid overexertion.',
        ],
        tips: ['Monitor for any early signs of neurological distress.'],
      },
      {
        altitudeRange: 'High Altitude (3,000 - 5,500 m / 9,840 - 18,040 ft)',
        type: 'Exceeds',
        warning: [
          'Individuals with seizure disorders and stroke history should avoid traveling above 3,000 meters due to the increased risk of hypoxia-related complications.',
        ],
        risk: [
          'Increased risk of seizures and neurological deterioration due to reduced oxygen levels.',
        ],
        action: [
          'If you feel dizziness, confusion, or experience seizures, descend immediately.',
          'Seek emergency care if symptoms persist.',
        ],
      },
      {
        altitudeRange: 'Extreme High Altitude (> 5,500 m / > 18,040 ft)',
        type: 'Exceeds',
        warning: [
          'Avoid this altitude as it poses serious risks for individuals with seizure disorders and stroke history.',
        ],
        risk: ['High risk of seizures and other neurological complications.'],
        action: [
          'Descend immediately if symptoms worsen and seek medical attention.',
        ],
      },
    ],
  },
  {
    disease: 'Obstructive Sleep Apnea (OSA)',
    ranges: [
      {
        altitudeRange: 'Sea Level (0 - 500 m / 0 - 1,640 ft)',
        type: 'Optimum',
        advisory: [
          'This altitude is safe for patients with OSA. Ensure CPAP device is functional.',
        ],
        tips: ['Avoid sleeping in extremely cold environments.'],
      },
      {
        altitudeRange: 'Low Altitude (500 - 2,000 m / 1,640 - 6,560 ft)',
        type: 'Optimum',
        advisory: [
          'Patients with mild to moderate OSA can safely travel to low altitudes. Ensure your CPAP device is functional, and consider using supplemental oxygen.',
        ],
        tips: [
          'Medications like acetazolamide can help reduce sleep apnea episodes at altitude.',
        ],
      },
      {
        altitudeRange: 'Moderate Altitude (2,000 - 3,000 m / 6,560 - 9,840 ft)',
        type: 'Optimum',
        advisory: [
          'Ensure your CPAP device is functional, and consider using supplemental oxygen if necessary.',
        ],
        tips: ['Stay hydrated and monitor for any sleep disturbances.'],
      },
      {
        altitudeRange: 'High Altitude (3,000 - 5,500 m / 9,840 - 18,040 ft)',
        type: 'Exceeds',
        warning: [
          'Severe OSA patients should avoid high altitudes, as reduced oxygen levels can worsen apnea episodes.',
        ],
        risk: [
          'Increased risk of sleep disturbances, oxygen deprivation, and related heart strain.',
        ],
        action: [
          'If your CPAP device malfunctions or symptoms worsen, descend immediately and consult a doctor for supplemental oxygen.',
        ],
      },
      {
        altitudeRange: 'Extreme High Altitude (> 5,500 m / > 18,040 ft)',
        type: 'Exceeds',
        warning: [
          'Patients with severe OSA should not travel to extreme high altitudes due to high risks.',
        ],
        risk: [
          'Severe risk of sleep disturbances and potential respiratory failure.',
        ],
        action: [
          'Descend immediately and seek medical help if symptoms arise.',
        ],
      },
    ],
  },
  {
    disease: 'Pregnancy',
    ranges: [
      {
        altitudeRange: 'Sea Level (0 - 500 m / 0 - 1,640 ft)',
        type: 'Optimum',
        advisory: [
          'Traveling at sea level is safe during pregnancy. Ensure regular breaks and stay hydrated.',
        ],
        tips: ['Monitor for any changes in well-being or fetal movement.'],
      },
      {
        altitudeRange: 'Low Altitude (500 - 2,000 m / 1,640 - 6,560 ft)',
        type: 'Optimum',
        advisory: [
          'It is generally safe to travel to low altitudes during pregnancy.',
        ],
        tips: [
          'Stay warm and rest frequently. Drink plenty of fluids and avoid unnecessary stress on the body.',
        ],
      },
      {
        altitudeRange: 'Moderate Altitude (2,000 - 3,000 m / 6,560 - 9,840 ft)',
        type: 'Optimum',
        advisory: [
          'It is generally safe to travel up to 3,000 meters during pregnancy.',
        ],
        tips: ['Ensure regular breaks and avoid overexertion.'],
      },
      {
        altitudeRange: 'High Altitude (3,000 - 5,500 m / 9,840 - 18,040 ft)',
        type: 'Exceeds',
        warning: [
          'Pregnant women, especially in the third trimester, should avoid traveling above 3,000 meters.',
        ],
        risk: [
          'There’s a risk of fetal hypoxia at high altitudes due to lower oxygen levels, which can impact fetal development.',
        ],
        action: [
          'If you experience shortness of breath, dizziness, or reduced fetal movements, descend immediately and consult a healthcare provider.',
        ],
      },
      {
        altitudeRange: 'Extreme High Altitude (> 5,500 m / > 18,040 ft)',
        type: 'Exceeds',
        warning: [
          'Avoid extreme high altitudes as they pose significant risks for pregnant women.',
        ],
        risk: [
          'High risk of complications and fetal distress due to extremely low oxygen levels.',
        ],
        action: [
          'Descend immediately and seek medical attention if symptoms occur.',
        ],
      },
    ],
  },
  {
    disease: 'Sickle Cell Disease',
    ranges: [
      {
        altitudeRange: 'Sea Level (0 - 500 m / 0 - 1,640 ft)',
        type: 'Optimum',
        advisory: [
          'Travel to sea level is safe for individuals with sickle cell disease. Ensure proper hydration and avoid extreme temperatures.',
        ],
        tips: [
          'Carry your medications and have access to medical care in case of a sickle cell crisis.',
        ],
      },
      {
        altitudeRange: 'Low Altitude (500 - 2,000 m / 1,640 - 6,560 ft)',
        type: 'Optimum',
        advisory: [
          'Travel to low altitudes is safe for individuals with sickle cell disease. Ensure proper hydration and avoid extreme temperatures.',
        ],
        tips: [
          'Stay warm and avoid exposure to cold, which can trigger a sickle cell crisis.',
        ],
      },
      {
        altitudeRange: 'Moderate Altitude (2,000 - 3,000 m / 6,560 - 9,840 ft)',
        type: 'Optimum',
        advisory: [
          'Moderate altitudes are generally safe for individuals with sickle cell disease but require caution.',
        ],
        tips: ['Ensure proper hydration and monitor for symptoms.'],
      },
      {
        altitudeRange: 'High Altitude (3,000 - 5,500 m / 9,840 - 18,040 ft)',
        type: 'Exceeds',
        warning: [
          'High altitudes above 3,000 meters are not recommended for individuals with sickle cell disease due to the increased risk of hypoxia.',
        ],
        risk: [
          'Increased risk of a sickle cell crisis, hypoxia, and related complications.',
        ],
        action: [
          'Descend to a lower altitude if you experience symptoms like pain, fatigue, or difficulty breathing. Seek medical help.',
        ],
      },
      {
        altitudeRange: 'Extreme High Altitude (> 5,500 m / > 18,040 ft)',
        type: 'Exceeds',
        warning: [
          'Extreme high altitudes pose serious risks for individuals with sickle cell disease.',
        ],
        risk: ['Severe risk of hypoxia and potential sickle cell crisis.'],
        action: [
          'Descend immediately and seek medical attention if symptoms arise.',
        ],
      },
    ],
  },
];
