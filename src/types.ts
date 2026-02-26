export type AsyncStatus = 'loading' | 'ready' | 'error';

export type MealType = 'Sabah' | 'Ogle' | 'Aksam' | 'Ara Ogun';
export type FastingStatus = 'Aclik' | 'Tokluk';

export type BloodSugarRecord = {
  id: string;
  date: string;
  time: string;
  meal: MealType;
  fastingStatus: FastingStatus;
  value: number;
  insulinDose: string;
};

export type ActivityRecord = {
  id: string;
  type: string;
  durationMin: number;
  status: 'Yapildi' | 'Planlandi';
  dateTime: string;
};

export type FoodItem = {
  id: string;
  name: string;
  caloriesPerUnit: number;
  unit: string;
  note: string;
};

export type NutritionEntry = {
  id: string;
  week: string;
  meal: MealType;
  foodName: string;
  amount: number;
  totalCalories: number;
  createdAt: string;
};

export type GoalSection = {
  title: string;
  body: string;
};
