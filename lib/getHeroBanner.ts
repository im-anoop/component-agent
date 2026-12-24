import { stack } from "./contentstack";
import type { HeroBannerEntry } from "@/types/contentstack";

export async function getHeroBanner(): Promise<HeroBannerEntry | null> {
  try {
    const result = await stack
      .contentType("hero_banner")
      .entry()
      .find();

    return (result.entries?.[0] as HeroBannerEntry) ?? null;

  } catch (error) {
    console.error("HeroBanner fetch error:", error);
    throw error;
  }
}