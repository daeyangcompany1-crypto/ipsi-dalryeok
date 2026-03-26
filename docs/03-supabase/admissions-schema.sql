-- =========================================
-- 입시달력 MVP 전용 스키마
-- auth.users 참조, public.users 불필요
-- =========================================

-- =========================================
-- 0. updated_at 자동 갱신 함수 (테이블보다 먼저 생성)
-- =========================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- =========================================
-- 1. 자녀 프로필 (child_profiles)
-- 온보딩 시 최초 등록, 이후 수정 가능
-- MVP에서는 자녀 1명만 지원
-- =========================================
CREATE TABLE IF NOT EXISTS public.child_profiles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,

  -- 학교급: middle(중학생), high(고등학생)
  school_type TEXT NOT NULL
    CHECK (school_type IN ('middle', 'high')),

  -- 학년: 1, 2, 3
  grade INTEGER NOT NULL
    CHECK (grade BETWEEN 1 AND 3),

  -- 지역
  region TEXT NOT NULL
    CHECK (region IN ('seoul', 'gyeonggi', 'busan', 'other')),

  -- 목표 (선택)
  goal TEXT
    CHECK (goal IS NULL OR goal IN ('general_high', 'special_high', 'sky', 'medical')),

  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- MVP: 사용자당 자녀 프로필 1개 제한
CREATE UNIQUE INDEX IF NOT EXISTS idx_child_profiles_user_id
  ON public.child_profiles(user_id);

ALTER TABLE public.child_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own child profile" ON public.child_profiles
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own child profile" ON public.child_profiles
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own child profile" ON public.child_profiles
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own child profile" ON public.child_profiles
  FOR DELETE USING (auth.uid() = user_id);

-- =========================================
-- 2. 입시 일정 (events)
-- 크롤링 + 관리자 수동 입력으로 채워지는 일정 데이터
-- =========================================
CREATE TABLE IF NOT EXISTS public.events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,

  -- 일정 기본 정보
  title TEXT NOT NULL,
  description TEXT,
  event_date DATE NOT NULL,
  end_date DATE,  -- 기간형 일정 (원서접수 등)

  -- 분류
  category TEXT NOT NULL
    CHECK (category IN (
      'suneung',        -- 수능
      'mock_exam',      -- 모의고사
      'susi',           -- 수시
      'jeongsi',        -- 정시
      'high_admission', -- 고입
      'essay_interview', -- 논술·면접
      'other'           -- 기타
    )),

  -- 대상 필터 (맞춤 일정용)
  target_school_type TEXT  -- NULL이면 전체 대상
    CHECK (target_school_type IS NULL OR target_school_type IN ('middle', 'high')),
  target_grade INTEGER     -- NULL이면 전학년
    CHECK (target_grade IS NULL OR target_grade BETWEEN 1 AND 3),
  target_region TEXT       -- NULL이면 전국
    CHECK (target_region IS NULL OR target_region IN ('seoul', 'gyeonggi', 'busan', 'other')),

  -- 원본 출처
  source_url TEXT,
  source_name TEXT,  -- 예: 'KICE', '어디가', '서울시교육청'

  -- 상태
  is_published BOOLEAN DEFAULT FALSE,
  is_premium BOOLEAN DEFAULT FALSE,  -- 유료 전용 일정 여부

  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;

-- 공개된 일정은 모든 인증 사용자가 조회 가능
CREATE POLICY "Published events are viewable" ON public.events
  FOR SELECT USING (is_published = TRUE);

-- 인덱스
CREATE INDEX IF NOT EXISTS idx_events_event_date ON public.events(event_date);
CREATE INDEX IF NOT EXISTS idx_events_category ON public.events(category);
CREATE INDEX IF NOT EXISTS idx_events_target ON public.events(target_school_type, target_grade, target_region);
CREATE INDEX IF NOT EXISTS idx_events_published ON public.events(is_published) WHERE is_published = TRUE;

-- =========================================
-- 3. 학년별 월간 체크리스트 (checklists)
-- 관리자가 매월 작성하는 큐레이션 콘텐츠
-- =========================================
CREATE TABLE IF NOT EXISTS public.checklists (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,

  -- 대상 학년
  school_type TEXT NOT NULL
    CHECK (school_type IN ('middle', 'high')),
  grade INTEGER NOT NULL
    CHECK (grade BETWEEN 1 AND 3),

  -- 시기
  year INTEGER NOT NULL,
  month INTEGER NOT NULL
    CHECK (month BETWEEN 1 AND 12),

  -- 콘텐츠
  title TEXT NOT NULL,        -- "이번 달 챙겨야 할 것"
  content TEXT NOT NULL,      -- 마크다운 본문
  sort_order INTEGER DEFAULT 0,

  -- 유료 여부
  is_premium BOOLEAN DEFAULT TRUE,
  is_published BOOLEAN DEFAULT FALSE,

  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.checklists ENABLE ROW LEVEL SECURITY;

-- 공개된 체크리스트는 인증 사용자가 조회 가능
CREATE POLICY "Published checklists are viewable" ON public.checklists
  FOR SELECT USING (is_published = TRUE);

-- 인덱스
CREATE INDEX IF NOT EXISTS idx_checklists_target
  ON public.checklists(school_type, grade, year, month);

-- =========================================
-- 4. 알림 설정 (notification_settings)
-- 사용자별 알림 수신 설정
-- =========================================
CREATE TABLE IF NOT EXISTS public.notification_settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,

  -- 알림 채널
  kakao_phone TEXT,  -- 카카오 알림톡 수신 번호

  -- 알림 타입별 ON/OFF
  notify_deadline BOOLEAN DEFAULT TRUE,     -- 마감 임박 알림
  notify_change BOOLEAN DEFAULT TRUE,       -- 일정 변경 알림
  notify_checklist BOOLEAN DEFAULT TRUE,    -- 월간 체크리스트 알림

  -- 마감 임박 알림 시점 (일 단위)
  deadline_days INTEGER[] DEFAULT '{7,3,1,0}',  -- D-7, D-3, D-1, D-day

  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 사용자당 1개 설정
CREATE UNIQUE INDEX IF NOT EXISTS idx_notification_settings_user_id
  ON public.notification_settings(user_id);

ALTER TABLE public.notification_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own notification settings" ON public.notification_settings
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own notification settings" ON public.notification_settings
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own notification settings" ON public.notification_settings
  FOR UPDATE USING (auth.uid() = user_id);

-- =========================================
-- 5. 알림 발송 로그 (notification_logs)
-- 발송된 알림 추적용
-- =========================================
CREATE TABLE IF NOT EXISTS public.notification_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  event_id UUID REFERENCES public.events(id) ON DELETE SET NULL,

  -- 알림 내용
  type TEXT NOT NULL
    CHECK (type IN ('deadline', 'change', 'checklist')),
  message TEXT NOT NULL,
  channel TEXT NOT NULL DEFAULT 'kakao'
    CHECK (channel IN ('kakao', 'email', 'push')),

  -- 발송 상태
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'sent', 'failed')),
  sent_at TIMESTAMPTZ,
  error_message TEXT,

  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.notification_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own notifications" ON public.notification_logs
  FOR SELECT USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_notification_logs_user_id ON public.notification_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_notification_logs_status ON public.notification_logs(status);

-- =========================================
-- 6. updated_at 트리거 적용
-- =========================================
DROP TRIGGER IF EXISTS update_child_profiles_updated_at ON public.child_profiles;
CREATE TRIGGER update_child_profiles_updated_at
  BEFORE UPDATE ON public.child_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_events_updated_at ON public.events;
CREATE TRIGGER update_events_updated_at
  BEFORE UPDATE ON public.events
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_checklists_updated_at ON public.checklists;
CREATE TRIGGER update_checklists_updated_at
  BEFORE UPDATE ON public.checklists
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_notification_settings_updated_at ON public.notification_settings;
CREATE TRIGGER update_notification_settings_updated_at
  BEFORE UPDATE ON public.notification_settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
