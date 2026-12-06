/** Reserved for a future authenticated Alerti service. No network requests are made in preview. */
export async function sendCrewMessage(): Promise<never> {
  throw new Error("Crew backend is not connected in preview mode.");
}
