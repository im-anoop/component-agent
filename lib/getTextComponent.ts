import { stack } from "./contentstack";
import type { TextComponentEntry } from "@/types/textComponent";

export async function getTextComponent(): Promise<TextComponentEntry | null> {
  try {
    const result = await stack
      .contentType("text_component")
      .entry()
      .find();

    return (result.entries?.[0] as TextComponentEntry) ?? null;

  } catch (error) {
    console.error("TextComponent fetch error:", error);
    throw error;
  }
}