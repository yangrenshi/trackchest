export interface TreasureWave {
  wave: number;
  dateStr: string; // e.g., "Saturday, Nov 14"
  shortDateStr: string; // e.g., "Sat, Nov 14"
  fullDateStr: string; // e.g., "Saturday, November 14, 2026"
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  nextInfo: string; // e.g., "Nov 21 (2x)"
  multiplier: number; // e.g., 1.5
  multiplierText: string; // e.g., "1.5x drops"
  oddsText: string; // e.g., "1 in 91,667"
  oddsPercentage: string; // e.g., "0.0010909%"
  confidenceThreshold50: string; // e.g., "63,538 chests"
  badge: string; // e.g., "1.5x Boost"
}

export interface SeasonConfig {
  chapter: string; // e.g., "Chapter 7"
  theme: string; // e.g., "Treasure Hunters"
  name: string; // e.g., "Chapter 7 Treasure Hunters"
  seasonLiveText: string; // e.g., "Season live Nov 1 – Dec 4, 2026"
  seasonEndedLiveText: string; // e.g., "Season ended Nov 1 – Dec 4, 2026"
  chestTypesRunningText: string; // e.g., "running Nov 1 – Dec 4, 2026"
  chestTypesEndedRunningText: string; // e.g., "ran Nov 1 – Dec 4, 2026"
  seasonEndedDate: string; // e.g., "2026-12-05"
  shortDateRange: string; // e.g., "Nov 1 – Dec 4, 2026"
  fullDateRange: string; // e.g., "November 1 to December 4–5, 2026"
  endDateShort: string; // e.g., "December 4"
  endDateCompact: string; // e.g., "Dec 4, 2026"
  endDateCompactShort: string; // e.g., "Dec 4"
  endDate: string; // e.g., "December 4, 2026"
  endMaintenanceDate: string; // e.g., "December 4–5, 2026"
  nextChapter: string; // e.g., "Fortnite Infinite Season 1"
  nextSeasonDate: string; // e.g., "Dec 5, 2026"
  lastUpdated: string; // e.g., "Nov 17, 2026"
  wave3ActiveBannerText: string; // e.g., "Wave 3 active — 2x Treasure Hours"
  postWave3BannerText: string; // e.g., "Wave 3 ended — Treasure Hours complete"
  postWave3BadgeText: string; // e.g., "Concluded"
  seasonEndedBannerText: string; // e.g., "Season ended — Chapter 7 complete"
  seasonEndedBadgeText: string; // e.g., "Season Ended"
  wave1ButtonLabel: string; // e.g., "Sat, Nov 14 Boost (1.5x)"
  waves2And3ButtonLabel: string; // e.g., "Sat, Nov 21 & 28 (2.0x)"
  waves: TreasureWave[];
}

export const SEASON_CONFIG: SeasonConfig = {
  chapter: "Chapter 7",
  theme: "Treasure Hunters",
  name: "Chapter 7 Treasure Hunters",
  seasonLiveText: "Season live Nov 1 – Dec 4, 2026",
  seasonEndedLiveText: "Season ended Nov 1 – Dec 4, 2026",
  chestTypesRunningText: "running Nov 1 – Dec 4, 2026",
  chestTypesEndedRunningText: "ran Nov 1 – Dec 4, 2026",
  seasonEndedDate: "2026-12-05",
  shortDateRange: "Nov 1 – Dec 4, 2026",
  fullDateRange: "November 1 to December 4, 2026",
  endDateShort: "December 4",
  endDateCompact: "Dec 4, 2026",
  endDateCompactShort: "Dec 4",
  endDate: "December 4, 2026",
  endMaintenanceDate: "December 4, 2026",
  nextChapter: "Fortnite Infinite Season 1",
  nextSeasonDate: "Dec 5, 2026",
  lastUpdated: "Nov 30, 2026",
  wave3ActiveBannerText: "Wave 3 active — 2x Treasure Hours",
  postWave3BannerText: "Wave 3 ended — Treasure Hours complete",
  postWave3BadgeText: "Concluded",
  seasonEndedBannerText: "Season ended — Chapter 7 complete",
  seasonEndedBadgeText: "Season Over",
  wave1ButtonLabel: "Sat, Nov 14 Boost (1.5x)",
  waves2And3ButtonLabel: "Sat, Nov 21 & 28 (2.0x)",
  waves: [
    {
      wave: 1,
      dateStr: "Saturday, Nov 14",
      shortDateStr: "Sat, Nov 14",
      fullDateStr: "Saturday, November 14, 2026",
      startDate: "2026-11-14",
      endDate: "2026-11-15",
      nextInfo: "Nov 21 (2x)",
      multiplier: 1.5,
      multiplierText: "1.5x drops",
      oddsText: "1 in 91,667",
      oddsPercentage: "0.0010909%",
      confidenceThreshold50: "63,538 chests",
      badge: "1.5x Boost",
    },
    {
      wave: 2,
      dateStr: "Saturday, Nov 21",
      shortDateStr: "Sat, Nov 21",
      fullDateStr: "Saturday, November 21, 2026",
      startDate: "2026-11-21",
      endDate: "2026-11-22",
      nextInfo: "Nov 28 (2x)",
      multiplier: 2.0,
      multiplierText: "2.0x drops",
      oddsText: "1 in 68,750",
      oddsPercentage: "0.0014545%",
      confidenceThreshold50: "47,655 chests",
      badge: "2.0x Boost",
    },
    {
      wave: 3,
      dateStr: "Saturday, Nov 28",
      shortDateStr: "Sat, Nov 28",
      fullDateStr: "Saturday, November 28, 2026",
      startDate: "2026-11-28",
      endDate: "2026-11-28",
      nextInfo: "Fortnite Infinite Season 1 (Dec 5, 2026)",
      multiplier: 2.0,
      multiplierText: "2.0x drops",
      oddsText: "1 in 68,750",
      oddsPercentage: "0.0014545%",
      confidenceThreshold50: "47,655 chests",
      badge: "2.0x Boost",
    },
  ],
};

/**
 * 获取指定时间在 America/New_York (US Eastern Time) 时区下的 YYYY-MM-DD 字符串。
 * 全站（横幅与正文时态）共用同一份美东日期判定逻辑。
 */
export function getEasternDateString(date: Date = new Date()): string {
  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
    const parts = formatter.formatToParts(date);
    const year = parts.find((p) => p.type === "year")?.value;
    const month = parts.find((p) => p.type === "month")?.value;
    const day = parts.find((p) => p.type === "day")?.value;
    if (year && month && day) {
      return `${year}-${month}-${day}`;
    }
  } catch {}

  const estTime = new Date(date.getTime() - 5 * 60 * 60 * 1000);
  const y = estTime.getUTCFullYear();
  const m = String(estTime.getUTCMonth() + 1).padStart(2, "0");
  const d = String(estTime.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * 解析当前生效时间（浏览器端支持 QA ?date=YYYY-MM-DD 参数）。
 */
export function resolveEffectiveDate(): Date {
  if (typeof window !== "undefined") {
    try {
      const params = new URLSearchParams(window.location.search);
      const mock = params.get("date") || params.get("mock_date") || params.get("now");
      if (mock) {
        return /^\d{4}-\d{2}-\d{2}$/.test(mock) ? new Date(`${mock}T12:00:00-05:00`) : new Date(mock);
      }
      const rawMock = (window as unknown as { __MOCK_TIME__?: string }).__MOCK_TIME__;
      if (rawMock) {
        return /^\d{4}-\d{2}-\d{2}$/.test(rawMock) ? new Date(`${rawMock}T12:00:00-05:00`) : new Date(rawMock);
      }
    } catch {}
  }
  return new Date();
}

export interface SeasonPhaseCopy {
  isEnded: boolean;
  seasonLiveText: string;
  chestTypesActiveText: string;
  chestTypesRunningText: string;
  chestTypesOgDescription: string;
  chestTypesSchemaDescription: string;
  oddsSubtitle: string;
  oddsSourceNote: string;
  oddsConcludesHeading: string;
  beforeSeasonEndsPhrase: string;
}

/**
 * 根据美东日期返回与赛季状态一致的时态文案（12/05 起自动切换为过去时）。
 */
export function getSeasonPhaseCopy(date: Date = new Date()): SeasonPhaseCopy {
  const isEnded = getEasternDateString(date) >= SEASON_CONFIG.seasonEndedDate;
  return {
    isEnded,
    seasonLiveText: isEnded
      ? `${SEASON_CONFIG.seasonEndedLiveText} · ${SEASON_CONFIG.nextChapter} starts ${SEASON_CONFIG.nextSeasonDate}`
      : SEASON_CONFIG.seasonLiveText,
    chestTypesActiveText: isEnded ? "featured" : "currently active",
    chestTypesRunningText: isEnded ? SEASON_CONFIG.chestTypesEndedRunningText : SEASON_CONFIG.chestTypesRunningText,
    chestTypesOgDescription: isEnded
      ? `Detailed tactical breakdown of all 6 container variants featured in Fortnite ${SEASON_CONFIG.chapter}.`
      : `Detailed tactical breakdown of all 6 container variants active in Fortnite ${SEASON_CONFIG.chapter}.`,
    chestTypesSchemaDescription: isEnded
      ? `Comprehensive guide to all container variants featured in Fortnite ${SEASON_CONFIG.name}.`
      : `Comprehensive guide to all active container variants in Fortnite ${SEASON_CONFIG.name}.`,
    oddsSubtitle: isEnded
      ? `Community-Tracked Odds • ${SEASON_CONFIG.name} (ended ${SEASON_CONFIG.endDateCompact})`
      : `Community-Tracked Odds • ${SEASON_CONFIG.name}`,
    oddsSourceNote: isEnded
      ? `* Source: Community-tracked drop data (updated ${SEASON_CONFIG.nextSeasonDate}). Season ran ${SEASON_CONFIG.shortDateRange}.`
      : `* Source: Community-tracked drop data (updated ${SEASON_CONFIG.lastUpdated}). Season active ${SEASON_CONFIG.shortDateRange}.`,
    oddsConcludesHeading: isEnded
      ? `What Happened to Pirate Tokens When ${SEASON_CONFIG.chapter} Concluded on ${SEASON_CONFIG.endDateShort}`
      : `What Happens to Pirate Tokens When ${SEASON_CONFIG.chapter} Concludes on ${SEASON_CONFIG.endDateShort}`,
    beforeSeasonEndsPhrase: isEnded
      ? `before the season ended on ${SEASON_CONFIG.endDateCompactShort}`
      : `before the season ends on ${SEASON_CONFIG.endDateCompactShort}`,
  };
}
