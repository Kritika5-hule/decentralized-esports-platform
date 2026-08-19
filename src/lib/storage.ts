export type UserType = {
  username: string;
  email: string;
};

export type Match = {
  id?: number;
  _id?: string;
  player1: string;
  player2: string;
  winner: string;
  draw: boolean;
  date: string;
  txHash?: string;
  game?: string;
};

const CURRENT_USER_KEY = "nexarena_current_user";
const MATCHES_KEY = "nexarena_matches";

// USER STORAGE
export const setUser = (user: UserType) => {
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
};

export const getUser = (): UserType | null => {
  try {
    const user = localStorage.getItem(CURRENT_USER_KEY);
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error("Error reading user from localStorage:", error);
    return null;
  }
};

export const isLoggedIn = () => {
  return !!localStorage.getItem(CURRENT_USER_KEY);
};

export const logoutUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

// MATCH STORAGE
export const getMatches = (): Match[] => {
  try {
    const matches = localStorage.getItem(MATCHES_KEY);
    return matches ? JSON.parse(matches) : [];
  } catch (error) {
    console.error("Error reading matches from localStorage:", error);
    return [];
  }
};

export const saveMatches = (matches: Match[]) => {
  localStorage.setItem(MATCHES_KEY, JSON.stringify(matches));
};

export const addMatch = (match: Match) => {
  const matches = getMatches();

  const newMatch = {
    ...match,
    id: match.id || Date.now(),
  };

  matches.push(newMatch);
  saveMatches(matches);
};