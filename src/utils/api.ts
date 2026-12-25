import { AppState, ChildHero, HabitRule, RewardItem, HeroArchetype, HeroAvatarConfig } from '../types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3006';

// Helper to make API requests with timeout
async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE}${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 6000);

  try {
    const res = await fetch(url, {
      ...options,
      headers,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP ${res.status}: ${res.statusText}`);
    }

    return await res.json();
  } catch (err: any) {
    clearTimeout(timeoutId);
    throw err;
  }
}

// Check health
export async function checkBackendHealth(): Promise<boolean> {
  try {
    const res = await request<{ status: string }>('/health');
    return res.status === 'online';
  } catch {
    return false;
  }
}

// Fetch complete app state from PostgreSQL
export async function fetchAppState(): Promise<AppState | null> {
  try {
    return await request<AppState>('/api/state');
  } catch (err) {
    console.warn('⚠️ No se pudo conectar con el backend en http://localhost:3006. Usando almacenamiento local.', err);
    return null;
  }
}

// Reset database to factory demo
export async function apiResetDatabase(): Promise<void> {
  await request('/api/state/reset', { method: 'POST' });
}

// Clear demo data (wipe heroes and history to start fresh)
export async function apiClearDemoData(options?: { wipeHabits?: boolean; wipeRewards?: boolean }): Promise<void> {
  await request('/api/state/clear-demo', {
    method: 'POST',
    body: JSON.stringify(options || {}),
  });
}

// HEROES
export async function apiCreateHero(data: {
  name: string;
  title: string;
  archetype: HeroArchetype;
  avatar: HeroAvatarConfig;
}): Promise<ChildHero> {
  return await request<ChildHero>('/api/heroes', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function apiUpdateHero(
  id: string,
  data: {
    name?: string;
    title?: string;
    archetype?: HeroArchetype;
    avatar?: HeroAvatarConfig;
  }
): Promise<ChildHero> {
  return await request<ChildHero>(`/api/heroes/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function apiDeleteHero(id: string): Promise<void> {
  await request(`/api/heroes/${id}`, { method: 'DELETE' });
}

export async function apiClaimPerfectDay(heroId: string): Promise<any> {
  return await request(`/api/heroes/${heroId}/claim-perfect-day`, {
    method: 'POST',
  });
}

// HABITS
export async function apiCompleteHabit(habitId: string, childId: string, note?: string, timestamp?: string): Promise<any> {
  return await request(`/api/habits/${habitId}/complete`, {
    method: 'POST',
    body: JSON.stringify({ childId, note, timestamp }),
  });
}

export async function apiClaimHabit(habitId: string, childId: string, note?: string): Promise<any> {
  return await request(`/api/habits/${habitId}/claim`, {
    method: 'POST',
    body: JSON.stringify({ childId, note }),
  });
}

export async function apiLogSlip(habitId: string, childId: string, note?: string, timestamp?: string): Promise<any> {
  return await request(`/api/habits/${habitId}/slip`, {
    method: 'POST',
    body: JSON.stringify({ childId, note, timestamp }),
  });
}

export async function apiCreateHabit(data: Omit<HabitRule, 'id'>): Promise<HabitRule> {
  return await request<HabitRule>('/api/habits', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function apiUpdateHabit(id: string, data: Partial<HabitRule>): Promise<HabitRule> {
  return await request<HabitRule>(`/api/habits/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function apiDeleteHabit(id: string): Promise<void> {
  await request(`/api/habits/${id}`, { method: 'DELETE' });
}

// REWARDS
export async function apiRedeemReward(rewardId: string, childId: string): Promise<any> {
  return await request(`/api/rewards/${rewardId}/redeem`, {
    method: 'POST',
    body: JSON.stringify({ childId }),
  });
}

export async function apiCreateReward(data: Omit<RewardItem, 'id'>): Promise<RewardItem> {
  return await request<RewardItem>('/api/rewards', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function apiUpdateReward(id: string, data: Partial<RewardItem>): Promise<RewardItem> {
  return await request<RewardItem>(`/api/rewards/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function apiDeleteReward(id: string): Promise<void> {
  await request(`/api/rewards/${id}`, { method: 'DELETE' });
}

// REDEMPTIONS
export async function apiApproveRedemption(redemptionId: string): Promise<any> {
  return await request(`/api/redemptions/${redemptionId}/approve`, {
    method: 'POST',
  });
}

export async function apiRejectRedemption(redemptionId: string): Promise<any> {
  return await request(`/api/redemptions/${redemptionId}/reject`, {
    method: 'POST',
  });
}

// CUSTOM LOGS
export async function apiLogCustom(payload: {
  childId: string;
  title: string;
  xpDelta: number;
  coinDelta: number;
  heartDelta: number;
  note?: string;
}): Promise<any> {
  return await request('/api/logs/custom', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function apiApproveHabitLog(logId: string): Promise<any> {
  return await request(`/api/logs/${logId}/approve`, {
    method: 'POST',
  });
}

export async function apiRejectHabitLog(logId: string): Promise<any> {
  return await request(`/api/logs/${logId}/reject`, {
    method: 'POST',
  });
}

export async function apiDeleteLog(logId: string): Promise<any> {
  return await request(`/api/logs/${logId}`, {
    method: 'DELETE',
  });
}

// BOSS
export async function apiAttackBoss(damage: number = 10): Promise<any> {
  return await request('/api/boss/attack', {
    method: 'POST',
    body: JSON.stringify({ damage }),
  });
}

export async function apiResetBoss(options?: { maxHp?: number; difficultyMult?: number }): Promise<any> {
  return await request('/api/boss/reset', {
    method: 'POST',
    body: JSON.stringify(options || {}),
  });
}

export async function apiRecalibrateBoss(): Promise<any> {
  return await request('/api/boss/recalibrate', {
    method: 'POST',
  });
}

export async function apiSetBossHp(data: { currentHp?: number; maxHp?: number }): Promise<any> {
  return await request('/api/boss/set-hp', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}
