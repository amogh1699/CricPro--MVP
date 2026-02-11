
import React from 'react';

export const PLAYER_DATA = {
  name: "Abhishek Singh",
  role: "All-rounder" as const,
  origin: "Madhya Pradesh",
  team: "Bangalore Strikers",
  season: "Debut Season 2024",
  stats: {
    batting: { avg: 42.1, strikeRate: 151.4, highScore: 88, runs: 0 }, // 0 runs for debut season start
    bowling: { econ: 7.2, wickets: 0, avg: 19.5, best: "5/24 (Domestic)" }
  },
  aiAnalysis: {
    strengths: [
      "Natural swing with the new ball (MP Circuit style)",
      "High-reach power hitting vs spin",
      "Exceptional boundary-line fielding range"
    ],
    weaknesses: [
      "Tendency to over-commit to the drive early",
      "Death bowling execution under high crowd noise"
    ],
    focus: [
      "Adapting to Wankhede's true bounce",
      "Mental composure during the 'Big Stage' debut overs"
    ]
  }
};

export const UPCOMING_MATCH = {
  opponent: "Mumbai Titans",
  opponentColor: "#004BA0",
  venue: "Wankhede Stadium, Mumbai",
  date: "2024-05-15T19:30:00",
  battingInsights: "Wankhede pace can be intimidating for debutants. Trust your domestic form. Their express pace targets the ribs; stay balanced and look for the pull.",
  bowlingInsights: "Mumbai openers attack early. Use your MP-honed swing to probe the 5th stump. Don't go too short; the boundaries are small.",
  riskAreas: "High humidity may impact grip for the second spell. Use the sawdust frequently."
};

export const NOTICES = [
  {
    id: '1',
    title: 'Debut Cap Presentation',
    content: 'Abhishek, the cap presentation will happen at 18:45 on the field. The coach wants a short word with you beforehand.',
    timestamp: 'Today, 10:00 AM',
    isImportant: true
  },
  {
    id: '2',
    title: 'Analyst Video Session',
    content: 'Reviewing Mumbai top-order batting patterns. Room 402 at 16:00.',
    timestamp: 'Yesterday',
  }
];

export const NOTIFICATIONS = [
  {
    id: 'n1',
    type: 'practice' as const,
    title: 'Net Session: High Velocity',
    message: 'Facing 145km/h+ today to prep for Mumbai pace battery.',
    time: '15m ago',
    isRead: false
  },
  {
    id: 'n2',
    type: 'insight' as const,
    title: 'Debut Prep Alert',
    message: 'AI analyzed Mumbai\'s left-armer vs your backfoot punch. Watch video.',
    time: '2h ago',
    isRead: false
  }
];
