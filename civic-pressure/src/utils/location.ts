import officialsData from '../data/officials.json';
import { Official, StateInfo } from '../types';

export function getStateFromZip(zip: string): string | null {
  const prefix = zip.substring(0, 3);
  for (const [stateCode, stateInfo] of Object.entries(officialsData.states)) {
    if ((stateInfo as StateInfo).zipPrefixes.includes(prefix)) {
      return stateCode;
    }
  }
  return null;
}

export function getStateName(stateCode: string): string {
  const state = officialsData.states[stateCode as keyof typeof officialsData.states];
  return state ? state.name : stateCode;
}

export function getOfficialsByState(stateCode: string): Official[] {
  return (officialsData.officials as Official[]).filter(o => o.state === stateCode);
}

export function getAllStates(): Array<{ code: string; name: string }> {
  return Object.entries(officialsData.states)
    .map(([code, info]) => ({ code, name: (info as StateInfo).name }))
    .sort((a, b) => a.name.localeCompare(b.name));
}
