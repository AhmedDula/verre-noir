"use server";

import { families, scents, type ScentRoom, type ScentWeight } from "../data/scents";
import { pickScent } from "../data/consult";

export type ConsultResult = {
  success: boolean;
  message: string;
  slug?: string;
  name?: string;
};

const WEIGHTS: ScentWeight[] = ["light", "balanced", "deep"];
const ROOMS: ScentRoom[] = ["cold", "warm"];

export async function consult(formData: FormData): Promise<ConsultResult> {
  const family = String(formData.get("family") ?? "");
  const weight = String(formData.get("weight") ?? "");
  const room = String(formData.get("room") ?? "");

  const validFamily = families.find((candidate) => candidate === family);
  const validWeight = WEIGHTS.find((candidate) => candidate === weight);
  const validRoom = ROOMS.find((candidate) => candidate === room);

  if (!validFamily || !validWeight || !validRoom) {
    return { success: false, message: "Answer all three questions and I will find the closest room." };
  }

  const match = pickScent(scents, { family: validFamily, weight: validWeight, room: validRoom });

  return {
    success: true,
    message: `${match.name} sits closest to what you described: ${match.line.toLowerCase()} Start there, and read the base before you decide.`,
    slug: match.slug,
    name: match.name,
  };
}
