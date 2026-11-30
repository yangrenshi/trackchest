"use client";

import React, { useState, useEffect } from "react";
import { getSeasonPhaseCopy, resolveEffectiveDate, type SeasonPhaseCopy } from "@/config/season";

interface SeasonCopyTextProps {
  field: keyof Pick<SeasonPhaseCopy, "seasonLiveText" | "chestTypesActiveText" | "chestTypesRunningText">;
}

export function SeasonCopyText({ field }: SeasonCopyTextProps) {
  const [text, setText] = useState<string>(() => getSeasonPhaseCopy(new Date())[field]);

  useEffect(() => {
    const update = () => {
      setText(getSeasonPhaseCopy(resolveEffectiveDate())[field]);
    };
    update();
    const timer = setInterval(update, 10000);
    return () => clearInterval(timer);
  }, [field]);

  return <>{text}</>;
}
