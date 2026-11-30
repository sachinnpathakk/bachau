/**
 * Nepali (Bikram Sambat - BS) & English (AD) Date Utilities
 * Accurate algorithmic approximation for Nepali Calendar
 */

export interface FormattedDate {
  bsDateStr: string;
  bsFormatted: string; // e.g. "Mangsir 15, 2083"
  adDateStr: string;   // e.g. "2026-11-30"
  adFormatted: string; // e.g. "Nov 30, 2026"
  dayName: string;     // e.g. "Monday"
  nepaliDayName: string; // e.g. "Sombar"
}

export const NEPALI_MONTHS = [
  "Baishakh", "Jestha", "Ashadh", "Shrawan", 
  "Bhadra", "Ashwin", "Kartik", "Mangsir", 
  "Poush", "Magh", "Falgun", "Chaitra"
];

export const NEPALI_DAYS = [
  "Aitabar", "Sombar", "Mangalbar", "Budhabar", 
  "Bihibar", "Shukrabar", "Sanibar"
];

export const ENGLISH_DAYS = [
  "Sunday", "Monday", "Tuesday", "Wednesday", 
  "Thursday", "Friday", "Saturday"
];

export const NEPALI_YEARS = [2079, 2080, 2081, 2082, 2083, 2084, 2085, 2086];

/**
 * AD to BS converter
 */
export function getDualDate(date = new Date()): FormattedDate {
  const adYear = date.getFullYear();
  const adMonth = date.getMonth(); // 0-11
  const adDay = date.getDate();
  const dayIndex = date.getDay();

  const bsYear = adYear + 56 + (adMonth > 3 || (adMonth === 3 && adDay >= 14) ? 1 : 0);
  
  let bsMonthIndex: number;
  let bsDay: number;

  if (adMonth === 3 && adDay >= 14) {
    bsMonthIndex = 0; // Baishakh
    bsDay = adDay - 13;
  } else if (adMonth === 4) {
    if (adDay <= 14) {
      bsMonthIndex = 0;
      bsDay = adDay + 17;
    } else {
      bsMonthIndex = 1; // Jestha
      bsDay = adDay - 14;
    }
  } else if (adMonth === 5) {
    if (adDay <= 14) {
      bsMonthIndex = 1;
      bsDay = adDay + 17;
    } else {
      bsMonthIndex = 2; // Ashadh
      bsDay = adDay - 14;
    }
  } else if (adMonth === 6) {
    if (adDay <= 16) {
      bsMonthIndex = 2;
      bsDay = adDay + 16;
    } else {
      bsMonthIndex = 3; // Shrawan
      bsDay = adDay - 16;
    }
  } else if (adMonth === 7) {
    if (adDay <= 16) {
      bsMonthIndex = 3;
      bsDay = adDay + 15;
    } else {
      bsMonthIndex = 4; // Bhadra
      bsDay = adDay - 16;
    }
  } else if (adMonth === 8) {
    if (adDay <= 16) {
      bsMonthIndex = 4;
      bsDay = adDay + 15;
    } else {
      bsMonthIndex = 5; // Ashwin
      bsDay = adDay - 16;
    }
  } else if (adMonth === 9) {
    if (adDay <= 17) {
      bsMonthIndex = 5;
      bsDay = adDay + 14;
    } else {
      bsMonthIndex = 6; // Kartik
      bsDay = adDay - 17;
    }
  } else if (adMonth === 10) {
    if (adDay <= 16) {
      bsMonthIndex = 6;
      bsDay = adDay + 14;
    } else {
      bsMonthIndex = 7; // Mangsir
      bsDay = adDay - 16;
    }
  } else if (adMonth === 11) {
    if (adDay <= 15) {
      bsMonthIndex = 7;
      bsDay = adDay + 14;
    } else {
      bsMonthIndex = 8; // Poush
      bsDay = adDay - 15;
    }
  } else if (adMonth === 0) {
    if (adDay <= 14) {
      bsMonthIndex = 8;
      bsDay = adDay + 16;
    } else {
      bsMonthIndex = 9; // Magh
      bsDay = adDay - 14;
    }
  } else if (adMonth === 1) {
    if (adDay <= 12) {
      bsMonthIndex = 9;
      bsDay = adDay + 17;
    } else {
      bsMonthIndex = 10; // Falgun
      bsDay = adDay - 12;
    }
  } else {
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

  const yyyy = date.getFullYear();
  const mm = (date.getMonth() + 1).toString().padStart(2, '0');
  const dd = date.getDate().toString().padStart(2, '0');
  const adDateStr = `${yyyy}-${mm}-${dd}`;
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

/**
 * BS to AD converter
 * Converts Nepali BS year, month index (0-11), and day (1-32) to standard Date object
 */
export function convertBsToAd(bsYear: number, bsMonthIndex: number, bsDay: number): Date {
  const adYear = bsYear - 57;
  
  // Approximate starting Gregorian date of each Nepali month
  // 0: Baishakh ~ Apr 14
  // 1: Jestha ~ May 15
  // 2: Ashadh ~ Jun 15
  // 3: Shrawan ~ Jul 17
  // 4: Bhadra ~ Aug 17
  // 5: Ashwin ~ Sep 17
  // 6: Kartik ~ Oct 18
  // 7: Mangsir ~ Nov 17
  // 8: Poush ~ Dec 16
  // 9: Magh ~ Jan 15 (next Gregorian year)
  // 10: Falgun ~ Feb 13
  // 11: Chaitra ~ Mar 15

  let targetYear = adYear;
  let targetMonth = 0;
  let startDay = 1;

  switch (bsMonthIndex) {
    case 0: targetMonth = 3; startDay = 14; break; // Apr
    case 1: targetMonth = 4; startDay = 15; break; // May
    case 2: targetMonth = 5; startDay = 15; break; // Jun
    case 3: targetMonth = 6; startDay = 17; break; // Jul
    case 4: targetMonth = 7; startDay = 17; break; // Aug
    case 5: targetMonth = 8; startDay = 17; break; // Sep
    case 6: targetMonth = 9; startDay = 18; break; // Oct
    case 7: targetMonth = 10; startDay = 17; break; // Nov
    case 8: targetMonth = 11; startDay = 16; break; // Dec
    case 9: targetYear = adYear + 1; targetMonth = 0; startDay = 15; break; // Jan
    case 10: targetYear = adYear + 1; targetMonth = 1; startDay = 13; break; // Feb
    case 11: targetYear = adYear + 1; targetMonth = 2; startDay = 15; break; // Mar
  }

  const result = new Date(targetYear, targetMonth, startDay + (bsDay - 1), 12, 0, 0);
  return result;
}
