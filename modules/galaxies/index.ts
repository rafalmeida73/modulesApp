import { DataEventPayload } from "./src/Galaxies.types";
import GalaxiesModule from "./src/GalaxiesModule";
import GalaxiesView from "./src/GalaxiesView";

export function getDeviceInfo(): { deviceModel: string; appVersion: string } {
  return GalaxiesModule.getDeviceInfo();
}

export async function loadDummyUser() {
  return await GalaxiesModule.loadDummyUser();
}

export function addDataListener(
  listener: (event: DataEventPayload) => void,
): ReturnType<typeof GalaxiesModule.addListener> {
  return GalaxiesModule.addListener("gotData", listener);
}

export { GalaxiesView };

export function getApiKey(): string {
  return GalaxiesModule.getApiKey();
}
