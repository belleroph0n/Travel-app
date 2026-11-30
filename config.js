// Paste the Apps Script "Web app" URL here (it ends in /exec).
export const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby_3lRBWPYJdjnlQi6wh16kCqF87Eer0V0v5bY6GN_JG_uafu3XMkgEA7dV57-WpXKm/exec';

// Shown at the top of the app.
export const TRIP_NAME = 'Europe & Japan';

// The traveller who gets surprises (signs in with ALEX_PASSCODE). Used in labels like "Preview Alex's view".
export const SURPRISE_NAME = 'Alex';

// Shown in Dan's menu as "Preview 阿爸阿媽's view". Signs in with PARENTS_PASSCODE; sees the app in Cantonese.
export const PARENTS_NAME = '阿爸阿媽';
// Trip name shown in the Cantonese view.
export const TRIP_NAME_YUE = '歐洲同日本之旅';

// Weather uses the city name for each day. If one shows the wrong place, pin it here, e.g.
// 'Newark': { lat: 40.7357, lon: -74.1724, label: 'Newark, United States' },
export const PLACE_OVERRIDES = {
  'Wellington': { lat: -41.2866, lon: 174.7756, label: 'Wellington, New Zealand' },
  'Newark': { lat: 40.7357, lon: -74.1724, label: 'Newark, United States' },
  'New York': { lat: 40.7128, lon: -74.0060, label: 'New York, United States' },
  'London': { lat: 51.5074, lon: -0.1278, label: 'London, United Kingdom' },
  'Prague': { lat: 50.0755, lon: 14.4378, label: 'Prague, Czechia' },
  'Cesky Krumlov': { lat: 48.8127, lon: 14.3175, label: 'Český Krumlov, Czechia' },
  'Munich': { lat: 48.1351, lon: 11.5820, label: 'Munich, Germany' },
  'Rothenburg ob der Tauber': { lat: 49.3772, lon: 10.1867, label: 'Rothenburg ob der Tauber, Germany' },
  'Tallinn': { lat: 59.4370, lon: 24.7536, label: 'Tallinn, Estonia' },
  'Helsinki': { lat: 60.1699, lon: 24.9384, label: 'Helsinki, Finland' },
  'Bruges': { lat: 51.2093, lon: 3.2247, label: 'Bruges, Belgium' },
  'Ghent': { lat: 51.0543, lon: 3.7174, label: 'Ghent, Belgium' },
  'Tokyo': { lat: 35.6762, lon: 139.6503, label: 'Tokyo, Japan' },
  'Osaka': { lat: 34.6937, lon: 135.5023, label: 'Osaka, Japan' },
  'Kyoto': { lat: 35.0116, lon: 135.7681, label: 'Kyoto, Japan' }
};
