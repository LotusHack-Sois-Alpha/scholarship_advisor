const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

class ApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...init?.headers },
    ...init,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new ApiError(res.status, text || res.statusText);
  }

  return res.json() as Promise<T>;
}

// ─── Scholarships ─────────────────────────────────────────────────────────────
export const scholarshipsApi = {
  list: () => apiFetch<Scholarship[]>("/scholarships"),
  get: (id: string) => apiFetch<Scholarship>(`/scholarships/${id}`),
};

// ─── Profile ──────────────────────────────────────────────────────────────────
export const profileApi = {
  get: (studentId: string) => apiFetch<StudentProfile>(`/profile/${studentId}`),
  update: (studentId: string, data: Partial<StudentProfile>) =>
    apiFetch<StudentProfile>(`/profile/${studentId}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
};

// ─── Teams ────────────────────────────────────────────────────────────────────
export const teamsApi = {
  list: () => apiFetch<Team[]>("/teams"),
  join: (teamId: string) =>
    apiFetch<void>(`/teams/${teamId}/join`, { method: "POST" }),
};

// ─── Types ────────────────────────────────────────────────────────────────────
export interface Scholarship {
  id: string;
  name: string;
  organization: string;
  amount: number;
  deadline: string;
  matchScore: number;
  requirements: string[];
}

export interface StudentProfile {
  id: string;
  name: string;
  gpa: number;
  gradeLevel: string;
  fieldsOfInterest: string[];
  activities: string[];
  targetSchools: string[];
}

export interface Team {
  id: string;
  name: string;
  memberCount: number;
  focus: string;
  fitScore: number;
}
