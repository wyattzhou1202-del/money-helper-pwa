import { AppState } from "../types";
import { defaultState } from "../data/defaults";

const STORAGE_KEY = "money-helper-pwa-state";

export function loadAppState(): AppState {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return defaultState;
  }

  try {
    const parsed = JSON.parse(raw) as AppState;
    return {
      ...defaultState,
      ...parsed,
      records: Array.isArray(parsed.records) ? parsed.records : defaultState.records,
      investments: Array.isArray(parsed.investments) ? parsed.investments : defaultState.investments,
      savingsGoal: parsed.savingsGoal ?? defaultState.savingsGoal,
      accounts: Array.isArray(parsed.accounts) ? parsed.accounts : defaultState.accounts
    };
  } catch {
    return defaultState;
  }
}

export function saveAppState(state: AppState) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
