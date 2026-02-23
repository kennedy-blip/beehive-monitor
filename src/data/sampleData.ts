// Sample beehive monitoring data

export const hiveData = {
  id: 'HIVE-001',
  name: 'Sunflower Meadow Hive',
  location: 'North Field, Section A',
  installedDate: '2023-03-15',
  currentWeight: 78.5, // kg
  targetWeight: 85, // kg
  temperature: 35.2, // °C (internal)
  humidity: 65, // %
  beePopulation: 45000,
};

export const queenStatus = {
  present: true,
  age: 18, // months
  health: 'Excellent',
  lastSpotted: '2024-01-10',
  layingRate: 1500, // eggs per day
  markedColor: 'Yellow', // 2022 marking color
};

export const honeyProduction = {
  currentMonth: 12.5, // kg
  lastMonth: 10.2, // kg
  yearToDate: 85.3, // kg
  target: 100, // kg yearly target
  quality: 'Premium',
};

// Weekly bee activity data (flights per hour, averaged)
export const beeActivityData = [
  { day: 'Mon', morning: 120, afternoon: 280, evening: 85 },
  { day: 'Tue', morning: 145, afternoon: 320, evening: 92 },
  { day: 'Wed', morning: 135, afternoon: 290, evening: 78 },
  { day: 'Thu', morning: 160, afternoon: 340, evening: 105 },
  { day: 'Fri', morning: 155, afternoon: 310, evening: 95 },
  { day: 'Sat', morning: 170, afternoon: 360, evening: 110 },
  { day: 'Sun', morning: 140, afternoon: 300, evening: 88 },
];

// Weight history over 30 days
export const weightHistory = [
  { date: 'Dec 15', weight: 72.1 },
  { date: 'Dec 18', weight: 72.8 },
  { date: 'Dec 21', weight: 73.5 },
  { date: 'Dec 24', weight: 74.2 },
  { date: 'Dec 27', weight: 74.9 },
  { date: 'Dec 30', weight: 75.6 },
  { date: 'Jan 02', weight: 76.3 },
  { date: 'Jan 05', weight: 77.1 },
  { date: 'Jan 08', weight: 77.8 },
  { date: 'Jan 11', weight: 78.5 },
];

// Seasonal patterns (monthly averages)
export const seasonalPatterns = [
  { month: 'Jan', activity: 20, production: 2, population: 15000 },
  { month: 'Feb', activity: 25, production: 3, population: 18000 },
  { month: 'Mar', activity: 45, production: 6, population: 25000 },
  { month: 'Apr', activity: 70, production: 10, population: 35000 },
  { month: 'May', activity: 85, production: 15, population: 45000 },
  { month: 'Jun', activity: 95, production: 18, population: 55000 },
  { month: 'Jul', activity: 100, production: 20, population: 60000 },
  { month: 'Aug', activity: 90, production: 16, population: 55000 },
  { month: 'Sep', activity: 70, production: 10, population: 45000 },
  { month: 'Oct', activity: 45, production: 5, population: 35000 },
  { month: 'Nov', activity: 30, production: 3, population: 25000 },
  { month: 'Dec', activity: 15, production: 2, population: 18000 },
];

// Recent alerts
export const recentAlerts = [
  { id: 1, type: 'info', message: 'Weight increased by 0.7kg in last 24h', time: '2 hours ago' },
  { id: 2, type: 'success', message: 'Queen spotted during inspection', time: '1 day ago' },
  { id: 3, type: 'warning', message: 'Temperature slightly elevated (36.5°C)', time: '2 days ago' },
  { id: 4, type: 'success', message: 'Honey super added successfully', time: '5 days ago' },
];

// Weather forecast affecting bees
export const weatherForecast = [
  { day: 'Today', temp: 22, condition: 'Sunny', suitable: true },
  { day: 'Tomorrow', temp: 20, condition: 'Partly Cloudy', suitable: true },
  { day: 'Wed', temp: 18, condition: 'Cloudy', suitable: true },
  { day: 'Thu', temp: 15, condition: 'Rain', suitable: false },
  { day: 'Fri', temp: 19, condition: 'Sunny', suitable: true },
];
