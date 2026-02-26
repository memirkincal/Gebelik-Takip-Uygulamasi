import type {
  ActivityRecord,
  BloodSugarRecord,
  FoodItem,
  GoalSection,
} from '../types';

export const initialBloodSugarRecords: BloodSugarRecord[] = [
  {
    id: 'sugar-1',
    date: '05-03-2023',
    time: '16:58',
    meal: 'Sabah',
    fastingStatus: 'Aclik',
    value: 60,
    insulinDose: '-',
  },
  {
    id: 'sugar-2',
    date: '04-03-2023',
    time: '21:10',
    meal: 'Aksam',
    fastingStatus: 'Tokluk',
    value: 122,
    insulinDose: '2 unit',
  },
];

export const initialActivities: ActivityRecord[] = [
  {
    id: 'act-1',
    type: 'Yuruyus',
    durationMin: 30,
    status: 'Yapildi',
    dateTime: '23-08-2022 08:25',
  },
  {
    id: 'act-2',
    type: 'Nefes Egzersizi',
    durationMin: 20,
    status: 'Yapildi',
    dateTime: '05-03-2023 14:17',
  },
];

export const foodCatalog: FoodItem[] = [
  {
    id: 'food-1',
    name: 'Ayran',
    caloriesPerUnit: 114,
    unit: '300 cc',
    note: '1.5 su bardagi',
  },
  {
    id: 'food-2',
    name: 'Yulaf',
    caloriesPerUnit: 155,
    unit: '1 porsiyon',
    note: '4 yemek kasigi',
  },
  {
    id: 'food-3',
    name: 'Elma',
    caloriesPerUnit: 52,
    unit: '1 adet',
    note: 'orta boy',
  },
  {
    id: 'food-4',
    name: 'Izgara Tavuk',
    caloriesPerUnit: 231,
    unit: '100 gr',
    note: 'protein agirlikli',
  },
];

export const pregnancyWeeks = [
  'Gebelik 24. Hafta',
  'Gebelik 28. Hafta',
  'Gebelik 32. Hafta',
  'Gebelik 36. Hafta',
];

export const dailyGoalSections: GoalSection[] = [
  {
    title: 'Kan Sekeri Hedefleri',
    body:
      'Aclik degeri 95 mg/dl altinda olmali. Tokluk degeri yemekten 1 saat sonra 140 mg/dl, 2 saat sonra 120 mg/dl altinda tutulmali.',
  },
  {
    title: 'Beslenme',
    body:
      'Gebelikte gunluk kalori ihtiyaci kisiden kisiye degisir. Onerilen su tuketimi gunde 2.5-3 litre araligindadir.',
  },
  {
    title: 'Egzersiz',
    body:
      'Doktor onayi ile haftada en az 3 gun 20-30 dakikalik hafif-orta siddette egzersiz onerilir. Yuruyus iyi bir baslangictir.',
  },
  {
    title: 'Aciklama',
    body:
      'Hedefler kisiseldir. Degerlerinizde sapma varsa diyetisyen ve diyabet egitmeni ile birlikte planinizi guncelleyin.',
  },
];
