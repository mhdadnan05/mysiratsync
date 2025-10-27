export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  imageHint: string;
};

export type Prayer = "Fajr" | "Dhuhr" | "Asr" | "Maghrib" | "Isha";

export type DailyLog = {
  [key in Prayer]?: boolean;
};

export type UserStats = {
  daily_logs: {
    [date: string]: DailyLog;
  };
  monthly_summary: {
    [month: string]: {
      [key in Prayer]?: number;
    } & {
      completion_rate: number;
    };
  };
  streak: {
    current: number;
    best: number;
  };
};

export type Circle = {
  id: string;
  name: string;
  description: string;
  type: "public" | "private" | "family";
  admin_id: string;
  members: string[]; // array of user ids
  settings: {
    visibility: "named" | "anonymous";
    max_members: number;
    notifications_enabled: boolean;
  };
  imageUrl: string;
  imageHint: string;
};

export type CircleMember = {
    userId: string;
    name: string;
    avatarUrl: string;
    imageHint: string;
    role: "admin" | "member" | "co-owner";
    streak: number;
};

export type CircleMessage = {
  id: string;
  userId: string;
  userName: string;
  avatarUrl: string;
  imageHint: string;
  message: string;
  timestamp: string; // ISO string
  reactions: { [emoji: string]: number };
};

export type Activity = {
  id: string;
  circleId: string;
  circleName: string;
  text: string;
  timestamp: string;
};
