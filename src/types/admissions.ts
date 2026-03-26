// 학교급
export type SchoolType = "middle" | "high";

// 학년
export type Grade = 1 | 2 | 3;

// 지역
export type Region = "seoul" | "gyeonggi" | "busan" | "other";

// 목표
export type Goal = "general_high" | "special_high" | "sky" | "medical";

// 일정 카테고리
export type EventCategory =
  | "suneung"
  | "mock_exam"
  | "susi"
  | "jeongsi"
  | "high_admission"
  | "essay_interview"
  | "other";

// 알림 타입
export type NotificationType = "deadline" | "change" | "checklist";

// 알림 채널
export type NotificationChannel = "kakao" | "email" | "push";

// ---------- DB Row 타입 ----------

export interface ChildProfile {
  id: string;
  user_id: string;
  school_type: SchoolType;
  grade: Grade;
  region: Region;
  goal: Goal | null;
  created_at: string;
  updated_at: string;
}

export interface AdmissionEvent {
  id: string;
  title: string;
  description: string | null;
  event_date: string; // DATE (YYYY-MM-DD)
  end_date: string | null;
  category: EventCategory;
  target_school_type: SchoolType | null;
  target_grade: number | null;
  target_region: Region | null;
  source_url: string | null;
  source_name: string | null;
  is_published: boolean;
  is_premium: boolean;
  created_at: string;
  updated_at: string;
}

export interface Checklist {
  id: string;
  school_type: SchoolType;
  grade: Grade;
  year: number;
  month: number;
  title: string;
  content: string;
  sort_order: number;
  is_premium: boolean;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface NotificationSetting {
  id: string;
  user_id: string;
  kakao_phone: string | null;
  notify_deadline: boolean;
  notify_change: boolean;
  notify_checklist: boolean;
  deadline_days: number[];
  created_at: string;
  updated_at: string;
}

export interface NotificationLog {
  id: string;
  user_id: string;
  event_id: string | null;
  type: NotificationType;
  message: string;
  channel: NotificationChannel;
  status: "pending" | "sent" | "failed";
  sent_at: string | null;
  error_message: string | null;
  created_at: string;
}

// ---------- UI 헬퍼 ----------

export const SCHOOL_TYPE_LABELS: Record<SchoolType, string> = {
  middle: "중학생",
  high: "고등학생",
};

export const GRADE_LABELS: Record<Grade, string> = {
  1: "1학년",
  2: "2학년",
  3: "3학년",
};

export const REGION_LABELS: Record<Region, string> = {
  seoul: "서울",
  gyeonggi: "경기",
  busan: "부산",
  other: "기타",
};

export const GOAL_LABELS: Record<Goal, string> = {
  general_high: "일반고",
  special_high: "특목고·자사고",
  sky: "SKY",
  medical: "의대",
};

export const EVENT_CATEGORY_LABELS: Record<EventCategory, string> = {
  suneung: "수능",
  mock_exam: "모의고사",
  susi: "수시",
  jeongsi: "정시",
  high_admission: "고입",
  essay_interview: "논술·면접",
  other: "기타",
};
