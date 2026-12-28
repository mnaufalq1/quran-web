
const BASE_URL = "https://api.aladhan.com/v1";

export interface PrayerTimings {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
}

export interface PrayerApiResponse {
  code: number;
  status: string;
  data: {
    timings: PrayerTimings;
    date: {
      readable: string;
      hijri: {
        day: string;
        month: {
          en: string;
          ar: string;
        };
        year: string;
      };
    };
    meta: {
      timezone: string;
      method: {
        id: number;
        name: string;
      };
    };
  };
}

export interface PrayerLocation {
  latitude: number;
  longitude: number;
}

export async function getPrayerTimings(
  location: PrayerLocation
): Promise<PrayerApiResponse> {
  const now = new Date();

  const date = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(now).replace(/\//g, "-");

  const params = new URLSearchParams({
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    method: "20",
    school: "0",
    timezonestring: "Asia/Jakarta",
  });

  const response = await fetch(
    `${BASE_URL}/timings/${date}?${params.toString()}`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("Gagal mengambil jadwal sholat.");
  }

  const result: PrayerApiResponse = await response.json();

  if (result.code !== 200) {
    throw new Error("Data jadwal sholat tidak tersedia.");
  }

  return result;
}

export type CalendarType = "gregorian" | "hijri";

export interface MonthlyPrayerDay {
  timings: PrayerTimings;
  date: {
    readable: string;
    gregorian: {
      date: string;
      day: string;
      month: {
        number: number;
        en: string;
      };
      year: string;
    };
    hijri: {
      date: string;
      day: string;
      month: {
        number: number;
        en: string;
        ar: string;
      };
      year: string;
    };
  };
}

export interface MonthlyPrayerApiResponse {
  code: number;
  status: string;
  data: MonthlyPrayerDay[];
}

export async function getMonthlyPrayerTimings(
  location: PrayerLocation,
  options: {
    calendarType: CalendarType;
    year: number;
    month: number;
  }
): Promise<MonthlyPrayerApiResponse> {
  const endpoint =
    options.calendarType === "hijri" ? "hijriCalendar" : "calendar";

  const params = new URLSearchParams({
    latitude: String(location.latitude),
    longitude: String(location.longitude),
    method: "20",
    school: "0",
    timezonestring: "Asia/Jakarta",
  });

  const response = await fetch(
    `${BASE_URL}/${endpoint}/${options.year}/${options.month}?${params.toString()}`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("Gagal mengambil jadwal sholat bulanan.");
  }

  const result: MonthlyPrayerApiResponse = await response.json();

  if (result.code !== 200) {
    throw new Error("Data jadwal sholat bulanan tidak tersedia.");
  }

  return result;
}
