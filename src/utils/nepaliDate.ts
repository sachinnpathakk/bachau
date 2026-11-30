/**
 * Nepali (Bikram Sambat - BS) & English (AD) Date Utilities
 * Accurate algorithmic approximation for Nepali Calendar years 2075-2090
 */

export interface FormattedDate {
  bsDateStr: string;
  bsFormatted: string; // e.g. "Mangsir 15, 2083"
  adDateStr: string;   // e.g. "2026-11-30"
  adFormatted: string; // e.g. "Nov 30, 2026"
  dayName: string;     // e.g. "Monday"
  nepaliDayName: string; // e.g. "Sombar"
}

const NEPALI_MONTHS = [
  "Baishakh", "Jestha", "Ashadh", "Shrawan", 
  "Bhadra", "Ashwin", "Kartik", "Mangsir", 
  "Poush", "Magh", "Falgun", "Chaitra"
];

const NEPALI_DAYS = [
  "Aitabar", "Sombar", "Mangalbar", "Budhabar", 
  "Bihibar", "Shukrabar", "Sanibar"
];

const ENGLISH_DAYS = [
  "Sunday", "Monday", "Tuesday", "Wednesday", 
  "Thursday", "Friday", "Saturday"
];

/**
 * Approximate AD to BS converter based on standard offset
 * (AD to BS is typically ~56 years, 8 months, 17 days forward)
 */
export function getDualDate(date = new Date()): FormattedDate {
  const adYear = date.getFullYear();
  const adMonth = date.getMonth(); // 0-11
  const adDay = date.getDate();
  const dayIndex = date.getDay();

  // Reference alignment:
  // Nov 30, 2026 AD aligns approximately with Mangsir 15, 2083 BS
  const bsYear = adYear + 56 + (adMonth > 3 || (adMonth === 3 && adDay >= 14) ? 1 : 0);
  
  // Approximate month calculation:
  // Baishakh starts ~April 14
  let bsMonthIndex: number;
  let bsDay: number;

  if (adMonth === 3 && adDay >= 14) { // Apr 14+
    bsMonthIndex = 0; // Baishakh
    bsDay = adDay - 13;
  } else if (adMonth === 4) { // May
    if (adDay <= 14) {
      bsMonthIndex = 0;
      bsDay = adDay + 17;
    } else {
      bsMonthIndex = 1; // Jestha
      bsDay = adDay - 14;
    }
  } else if (adMonth === 5) { // Jun
    if (adDay <= 14) {
      bsMonthIndex = 1;
      bsDay = adDay + 17;
    } else {
      bsMonthIndex = 2; // Ashadh
      bsDay = adDay - 14;
    }
  } else if (adMonth === 6) { // Jul
    if (adDay <= 16) {
      bsMonthIndex = 2;
      bsDay = adDay + 16;
    } else {
      bsMonthIndex = 3; // Shrawan
      bsDay = adDay - 16;
    }
  } else if (adMonth === 7) { // Aug
    if (adDay <= 16) {
      bsMonthIndex = 3;
      bsDay = adDay + 15;
    } else {
      bsMonthIndex = 4; // Bhadra
      bsDay = adDay - 16;
    }
  } else if (adMonth === 8) { // Sep
    if (adDay <= 16) {
      bsMonthIndex = 4;
      bsDay = adDay + 15;
    } else {
      bsMonthIndex = 5; // Ashwin
      bsDay = adDay - 16;
    }
  } else if (adMonth === 9) { // Oct
    if (adDay <= 17) {
      bsMonthIndex = 5;
      bsDay = adDay + 14;
    } else {
      bsMonthIndex = 6; // Kartik
      bsDay = adDay - 17;
    }
  } else if (adMonth === 10) { // Nov
    if (adDay <= 16) {
      bsMonthIndex = 6;
      bsDay = adDay + 14;
    } else {
      bsMonthIndex = 7; // Mangsir
      bsDay = adDay - 16;
    }
  } else if (adMonth === 11) { // Dec
    if (adDay <= 15) {
      bsMonthIndex = 7;
      bsDay = adDay + 14;
    } else {
      bsMonthIndex = 8; // Poush
      bsDay = adDay - 15;
    }
  } else if (adMonth === 0) { // Jan
    if (adDay <= 14) {
      bsMonthIndex = 8;
      bsDay = adDay + 16;
    } else {
      bsMonthIndex = 9; // Magh
      bsDay = adDay - 14;
    }
  } else if (adMonth === 1) { // Feb
    if (adDay <= 12) {
      bsMonthIndex = 9;
      bsDay = adDay + 17;
    } else {
      bsMonthIndex = 10; // Falgun
      bsDay = adDay - 12;
    }
  } else { // Mar
    if (adDay <= 14) {
      bsMonthIndex = 10;
      bsDay = adDay + 16;
    } else {
      bsMonthIndex = 11; // Chaitra
      bsDay = adDay - 14;
    }
  }

  const monthPad = (bsMonthIndex + 1).toString().padStart(2, '0');
  const dayPad = bsDay.toString().padStart(2, '0');
  const bsDateStr = `${bsYear}-${monthPad}-${dayPad}`;
  const bsMonthName = NEPALI_MONTHS[bsMonthIndex];
  const bsFormatted = `${bsMonthName} ${bsDay}, ${bsYear} BS`;

  const adDateStr = date.toISOString().split('T')[0];
  const adFormatted = date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return {
    bsDateStr,
    bsFormatted,
    adDateStr,
    adFormatted,
    dayName: ENGLISH_DAYS[dayIndex],
    nepaliDayName: NEPALI_DAYS[dayIndex]
  };
}
