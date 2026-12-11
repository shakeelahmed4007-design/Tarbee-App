// Mock report data (minutes of screen time). Replace via services/reportService.js
export const REPORTS = {
  week: {
    label: 'per day',
    bars: [
      { label: 'Mon', value: 70 },
      { label: 'Tue', value: 85 },
      { label: 'Wed', value: 55 },
      { label: 'Thu', value: 95 },
      { label: 'Fri', value: 75 },
      { label: 'Sat', value: 110 },
      { label: 'Sun', value: 70 },
    ],
    safePct: 94,
  },
  month: {
    label: 'per day',
    bars: [
      { label: 'W1', value: 85 },
      { label: 'W2', value: 80 },
      { label: 'W3', value: 75 },
      { label: 'W4', value: 80 },
    ],
    safePct: 91,
  },
};
