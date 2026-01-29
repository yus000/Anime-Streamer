export type MockUser = {
  name: string;
  email: string;
  plan: "Free" | "Premium";
  avatarSeed: string;
};

const STORAGE_KEY = "aniflix_mock_user";

export function getMockUser(): MockUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as MockUser;
  } catch {
    return null;
  }
}

export function setMockUser(user: MockUser) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

export function clearMockUser() {
  localStorage.removeItem(STORAGE_KEY);
}
