
import { User, Circle, UserStats, CircleMember, CircleMessage, Activity } from './types';

export const users: User[] = [
  { id: 'user123', name: 'Zayn Al-Din', email: 'zayn@example.com', avatarUrl: 'https://picsum.photos/seed/101/100/100', imageHint: 'man portrait' },
  { id: 'user456', name: 'Aaliyah Karim', email: 'aaliyah@example.com', avatarUrl: 'https://picsum.photos/seed/102/100/100', imageHint: 'woman portrait' },
  { id: 'user789', name: 'Yusuf Khan', email: 'yusuf@example.com', avatarUrl: 'https://picsum.photos/seed/103/100/100', imageHint: 'man smiling' },
  { id: 'userABC', name: 'Fatima Ahmed', email: 'fatima@example.com', avatarUrl: 'https://picsum.photos/seed/104/100/100', imageHint: 'woman smiling' },
  { id: 'userDEF', name: 'Omar Hassan', email: 'omar@example.com', avatarUrl: 'https://picsum.photos/seed/105/100/100', imageHint: 'man thinking' },
];

export const currentUser: User = users[0];

export const circles: Circle[] = [
  {
    id: 'circle789',
    name: 'Fajr Warriors',
    description: 'A group dedicated to encouraging each other to pray Fajr on time.',
    type: 'private',
    admin_id: 'user123',
    members: ['user123', 'user456', 'user789', 'userABC', 'userDEF'],
    settings: {
      visibility: 'named',
      max_members: 100,
      notifications_enabled: true,
    },
    imageUrl: 'https://picsum.photos/seed/201/600/400',
    imageHint: 'sunrise mosque'
  },
  {
    id: 'circleFamily',
    name: 'The Khan Family',
    description: 'Our family circle to track prayers together.',
    type: 'family',
    admin_id: 'user789',
    members: ['user789', 'userABC'],
    settings: {
      visibility: 'named',
      max_members: 10,
      notifications_enabled: true,
    },
    imageUrl: 'https://picsum.photos/seed/202/600/400',
    imageHint: 'family praying'
  },
  {
    id: 'circlePublic',
    name: 'Global Ummah',
    description: 'A public circle for Muslims around the world.',
    type: 'public',
    admin_id: 'user456',
    members: ['user456', 'user123'],
    settings: {
      visibility: 'anonymous',
      max_members: 100,
      notifications_enabled: false,
    },
    imageUrl: 'https://picsum.photos/seed/203/600/400',
    imageHint: 'earth mosque'
  },
];

export const userStats: { [userId: string]: UserStats } = {
  'user123': {
    daily_logs: {
      '2025-10-26': { Fajr: true, Dhuhr: true, Asr: true, Maghrib: true, Isha: true },
      '2025-10-25': { Fajr: true, Dhuhr: true, Asr: false, Maghrib: true, Isha: true },
       // last 7 days for chart
      [(new Date(Date.now() - 6 * 24 * 60 * 60 * 1000)).toISOString().split('T')[0]]: { Fajr: true, Dhuhr: true, Asr: true, Maghrib: false, Isha: true },
      [(new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)).toISOString().split('T')[0]]: { Fajr: true, Dhuhr: true, Asr: true, Maghrib: true, Isha: true },
      [(new Date(Date.now() - 4 * 24 * 60 * 60 * 1000)).toISOString().split('T')[0]]: { Fajr: true, Dhuhr: false, Asr: true, Maghrib: true, Isha: true },
      [(new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)).toISOString().split('T')[0]]: { Fajr: true, Dhuhr: true, Asr: true, Maghrib: true, Isha: false },
      [(new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)).toISOString().split('T')[0]]: { Fajr: true, Dhuhr: true, Asr: true, Maghrib: true, Isha: true },
      [(new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)).toISOString().split('T')[0]]: { Fajr: false, Dhuhr: true, Asr: true, Maghrib: true, Isha: true },
      [(new Date(Date.now())).toISOString().split('T')[0]]: { Fajr: true, Dhuhr: true, Asr: true, Maghrib: false, Isha: false },
    },
    monthly_summary: {
      'October_2025': { Fajr: 28, Dhuhr: 26, Asr: 27, Maghrib: 30, Isha: 25, completion_rate: 90.6 },
    },
    streak: { current: 14, best: 21 },
  }
};

export const circleMembers: { [circleId: string]: CircleMember[] } = {
    'circle789': [
        { userId: 'user123', name: 'Zayn Al-Din', avatarUrl: 'https://picsum.photos/seed/101/100/100', imageHint: 'man portrait', role: 'admin', streak: 21 },
        { userId: 'user456', name: 'Aaliyah Karim', avatarUrl: 'https://picsum.photos/seed/102/100/100', imageHint: 'woman portrait', role: 'co-owner', streak: 18 },
        { userId: 'user789', name: 'Yusuf Khan', avatarUrl: 'https://picsum.photos/seed/103/100/100', imageHint: 'man smiling', role: 'member', streak: 15 },
        { userId: 'userABC', name: 'Fatima Ahmed', avatarUrl: 'https://picsum.photos/seed/104/100/100', imageHint: 'woman smiling', role: 'member', streak: 12 },
        { userId: 'userDEF', name: 'Omar Hassan', avatarUrl: 'https://picsum.photos/seed/105/100/100', imageHint: 'man thinking', role: 'member', streak: 9 },
    ]
};

export const circleMessages: { [circleId: string]: CircleMessage[] } = {
    'circle789': [
        { id: 'msg1', userId: 'user456', userName: 'Aaliyah Karim', avatarUrl: 'https://picsum.photos/seed/102/100/100', imageHint: 'woman portrait', message: 'As-salamu alaykum everyone! Let’s keep our intentions pure for Fajr tomorrow.', timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), reactions: { '🙏🏼': 3, '❤️': 2 } },
        { id: 'msg2', userId: 'user123', userName: 'Zayn Al-Din', avatarUrl: 'https://picsum.photos/seed/101/100/100', imageHint: 'man portrait', message: 'Wa alaykumu s-salam! Great reminder. May Allah accept from us all.', timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), reactions: { '👍🏼': 1 } },
    ]
};

export const recentActivity: Activity[] = [
    { id: 'act4', userId: 'user456', text: 'Aaliyah Karim logged in.', timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString() },
    { id: 'act1', circleId: 'circle789', text: 'Aaliyah Karim just hit a 20-day streak in Fajr Warriors! Masha\'Allah!', timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString() },
    { id: 'act5', userId: 'user789', circleId: 'circleFamily', text: 'Yusuf Khan created a new circle: The Khan Family.', timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString() },
    { id: 'act2', circleId: 'circle789', text: '80% of the group prayed Isha yesterday in Fajr Warriors. Alhamdulillah!', timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString() },
    { id: 'act3', circleId: 'circleFamily', text: 'Yusuf logged all his prayers today in The Khan Family!', timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString() },
    { id: 'act6', userId: 'user123', text: 'Zayn Al-Din logged in.', timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString() },
];
