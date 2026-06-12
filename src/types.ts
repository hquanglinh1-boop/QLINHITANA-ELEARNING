export interface QuizQuestion {
  id: string;
  timestamp: number; // in seconds
  question: string;
  type: 'multiple_choice' | 'true_false' | 'text';
  options?: string[]; // only for multiple_choice and true_false
  correctAnswer: string;
  hint?: string;
}

export interface InteractiveVideo {
  id: string;
  title: string;
  description: string;
  videoUrl: string; // can be a template URL or custom embed
  duration: number; // in seconds
  questions: QuizQuestion[];
  isPremium?: boolean;
}

export interface PageElement {
  id: string;
  type: 'text' | 'image' | 'video' | 'button' | 'audio' | 'math' | 'library' | 'game' | 'web_object';
  content: string; // text string, image url, math formula, button label etc.
  extraConfig?: {
    buttonAction?: 'start' | 'next' | 'prev' | 'go_to_page' | 'complete';
    buttonTargetPageId?: string;
    buttonStyle?: 'gradient' | 'solid' | 'outline' | '3d';
    buttonColor?: 'blue' | 'red' | 'orange' | 'purple' | 'green' | 'pink' | 'teal' | 'emerald' | 'amber' | 'sky';
    buttonIcon?: 'arrow' | 'play' | 'star' | 'check' | 'download' | 'cart' | 'none';
    videoDuration?: number;
    audioAutoplay?: boolean;
    gameType?: 'spin_wheel' | 'gameshow';
    gameIdRef?: string; // refereence to preset games
    webObjectTab?: 'web' | 'local';
    webObjectUrl?: string;
    webObjectLocalPath?: string;
  };
}

export interface HubPage {
  id: string;
  title: string;
  type: 'tag_cover' | 'tag_content' | 'tag_interactive' | 'tag_ending'; // Trang Bìa, Trang Nội dung, Trang Tương tác, Trang Kết thúc
  coverTitle?: string;
  coverSubtitle?: string;
  coverIllustration?: string;
  elements: PageElement[];
  questionConfig?: {
    questionText: string;
    options: string[];
    correctAnswer: string;
    scorePoints: number;
    explanation?: string;
  };
}

export interface Course {
  id: string;
  title: string;
  description: string;
  coverImage?: string;
  hubBgImage?: string; // background image of course hub central screen
  pages?: HubPage[]; // list of slides/lessons screen
  lessons: {
    id: string;
    videoRefId: string; // references InteractiveVideo.id
    order: number;
    title: string;
    unlocked: boolean;
    completed: boolean;
  }[];
  certificateTemplate?: {
    signatureName: string;
    signatureRole: string;
    organization: string;
  };
}

export interface GameQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  points: number;
  category?: string;
}

export interface GameConfig {
  id: string;
  title: string;
  description: string;
  type: 'spin_wheel' | 'gameshow';
  questions: GameQuestion[];
}

export interface StudentProgress {
  userId: string;
  name: string;
  completedVideos: Record<string, {
    score: number;
    maxScore: number;
    answers: Record<string, string>; // questionId -> answer
    completed: boolean;
  }>;
  courseHubProgress: Record<string, {
    lessonCompletes: string[]; // list of completed lessonIds
    certified: boolean;
    certifiedAt?: string;
    certificateId?: string;
  }>;
}
