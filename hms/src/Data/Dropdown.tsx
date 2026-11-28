const bloodGroup=["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const doctorSpeclization=["General Physician","Cardiologist","Dermatologist","Pediatrician","Gynecologist","Orthopedic Surgeon","Neurologist","Psychiatrist","Ophthalmologist","Dentist","General Surgeon","Nephrologist","Radiologist"]

const doctorDepartment=["General Medicine","Cardiology","Dermatology","Pediatrics","Gynecology","Obstetrics","Orthopedics","Neurology","Psychiatry","Ophthalmology","ENT","Dentistry","Urology","Gastroenterology","Pulmonology","Endocrinology","Oncology","General Surgery","Nephrology","Radiology","Anesthesiology"]

const symptoms=[
  "Fever",
  "Heart Rate",
  "Blood Pressure",
  "Oxygen Saturation",
  "Respiratory Rate",
  "Blood Sugar",
  "Weight",
  "Headache",
  "Cough",
  "Cold",
  "Chest Pain",
  "Nausea",
  "Vomiting",
  "Dizziness",
  "Fatigue",
  "Abdominal Pain",
  "Shortness of Breath",
  "Sore Throat",
  "Body Pain",
  "Loss of Appetite"
]
const Tests = [
  "Complete Blood Count (CBC)",
  "Blood Glucose Test",
  "HbA1c",
  "Lipid Profile",
  "Liver Function Test (LFT)",
  "Kidney Function Test (KFT)",
  "Thyroid Function Test (TFT)",
  "Urinalysis",
  "Urine Culture",
  "Stool Test",
  "Blood Pressure Test",
  "Electrocardiogram (ECG)",
  "Echocardiogram",
  "Chest X-Ray",
  "Ultrasound",
  "CT Scan",
  "MRI Scan",
  "Vitamin D Test",
  "Vitamin B12 Test",
  "Iron Studies",
  "Ferritin Test",
  "C-Reactive Protein (CRP)",
  "Erythrocyte Sedimentation Rate (ESR)",
  "Thyroid-Stimulating Hormone (TSH)",
  "Free T3",
  "Free T4",
  "Pregnancy Test",
  "HIV Test",
  "Hepatitis B Test",
  "Hepatitis C Test",
  "Dengue Test",
  "Malaria Test",
  "COVID-19 Test",
  "Allergy Test",
  "Hormone Test",
  "Testosterone Test",
  "Estrogen Test",
  "Progesterone Test",
  "PSA Test",
  "Pap Smear",
  "Mammogram",
  "Bone Density Scan (DEXA)",
  "Colonoscopy",
  "Endoscopy"
];

const medicationFrequency = [
  "0-0-1",
  "0-1-0",
  "0-1-1",
  "1-0-0",
  "1-0-1",
  "1-1-0",
  "1-1-1",
  "1-0-0.5",
  "1-0-0 (SOS)",
  "1-0-1 (Alternate Day)",
];

const freqMap: Record<string, number>={
  "0-0-1": 1,
  "0-1-0": 1,
  "0-1-1": 2,
  "1-0-0": 1,
  "1-0-1": 2,
  "1-1-0": 2,
  "1-1-1": 3,
  "1-0-0.5": 1.5,
  "1-0-0 (SOS)": 0.5,
  "1-0-1 (Alternate Day)": 1,
}

const medicineCategory=[
  { "label": "Antibiotic", "value": "ANTIBIOTIC" },
  { "label": "Analgesic", "value": "ANALGESIC" },
  { "label": "Antihistamine", "value": "ANTIHISTAMINE" },
  { "label": "Antiseptic", "value": "ANTISEPTIC" },
  { "label": "Vitamin", "value": "VITAMIN" },
  { "label": "Mineral", "value": "MINERAL" },
  { "label": "Herbal", "value": "HERBAL" },
  { "label": "Homeopathic", "value": "HOMEOPATHIC" },
  { "label": "Other", "value": "OTHER" }
]

const medicineType=[
  { "label": "Syrup", "value": "SYRUP" },
  { "label": "Tablet", "value": "TABLET" },
  { "label": "Capsule", "value": "CAPSULE" },
  { "label": "Injection", "value": "INJECTION" },
  { "label": "Ointment", "value": "OINTMENT" },
  { "label": "Liquid", "value": "LIQUID" },
  { "label": "Powder", "value": "POWDER" },
  { "label": "Cream", "value": "CREAM" },
  { "label": "Spray", "value": "SPRAY" },
  { "label": "Drops", "value": "DROPS" }
]
export {bloodGroup, doctorSpeclization, doctorDepartment, symptoms, Tests, medicationFrequency, medicineCategory, medicineType,freqMap};