import { SEASON_CONFIG, getEasternDateString, type TreasureWave } from "./season";

export type TreasureWaveConfig = TreasureWave;

export const TREASURE_WAVES: TreasureWaveConfig[] = SEASON_CONFIG.waves;

export interface TreasureBannerState {
  status: "upcoming" | "live" | "ended";
  mainText: string;
  badgeText: string;
}

export { getEasternDateString };

export function getTreasureBannerState(date: Date = new Date()): TreasureBannerState {
  const easternDateStr = getEasternDateString(date);

  // 档位 4: 12/05 起 (赛季彻底结束，Chapter 7 完结)
  // 来源：Chapter 7 赛季于 12/4 维护停机，12/5 00:00 EST 起全面收尾
  if (easternDateStr >= SEASON_CONFIG.seasonEndedDate) {
    return {
      status: "ended",
      mainText: SEASON_CONFIG.seasonEndedBannerText,
      badgeText: SEASON_CONFIG.seasonEndedBadgeText,
    };
  }

  // 档位 3: 11/29 至 12/04 (Wave 3 结束，Treasure Hours 全部收官)
  if (easternDateStr >= "2026-11-29") {
    return {
      status: "ended",
      mainText: SEASON_CONFIG.postWave3BannerText,
      badgeText: SEASON_CONFIG.postWave3BadgeText,
    };
  }

  // 档位 2: 11/28 当天 (Wave 3 激活进行中)
  // 来源：Wave 3 双倍活动窗口为 2026-11-28 00:00:00 至 23:59:59 EST (America/New_York)
  if (easternDateStr === "2026-11-28") {
    return {
      status: "live",
      mainText: SEASON_CONFIG.wave3ActiveBannerText,
      badgeText: "Wave 3 Active",
    };
  }

  // 档位 1: 今天至 11/27 (Wave 2 ended — next: Nov 28 (2x))
  return {
    status: "ended",
    mainText: `Wave ${TREASURE_WAVES[1].wave} ended — next: ${TREASURE_WAVES[1].nextInfo}`,
    badgeText: `Wave ${TREASURE_WAVES[1].wave} Ended`,
  };
}
