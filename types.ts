
export type PlayerRole = 'All-rounder' | 'Batsman' | 'Bowler' | 'Wicket-keeper';

export interface PlayerStats {
  batting: {
    avg: number;
    strikeRate: number;
    highScore: number;
    runs: number;
  };
  bowling: {
    econ: number;
    wickets: number;
    avg: number;
    best: string;
  };
}

export interface PracticeSession {
  id: string;
  type: 'Batting' | 'Bowling' | 'Fitness';
  duration: number;
  notes: string;
  confidence: number;
  date: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  timestamp: string;
  isImportant?: boolean;
}

export interface NotificationItem {
  id: string;
  type: 'practice' | 'match' | 'fitness' | 'insight';
  title: string;
  message: string;
  time: string;
  isRead: boolean;
}
