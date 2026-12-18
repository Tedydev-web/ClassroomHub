import type { Locale } from '$lib/i18n';

export interface HomepageFaqItem {
  question: string;
  answer: string;
  open?: boolean;
}

const FAQ_EN: HomepageFaqItem[] = [
  {
    question: 'What is ClassroomHub?',
    answer:
      'ClassroomHub is an AI-native learning platform built for customer academies, partner certification, and team training. Build structured courses, deliver them under your own domain, and track every learner.',
    open: true
  },
  {
    question: 'How does ClassroomHub pricing work?',
    answer:
      'Start on the free Basic plan to launch your first academy. Upgrade to Early Adopter or Enterprise for higher learner limits, custom domains with SSL, webhooks, REST API access, and enterprise SSO.'
  },
  {
    question: 'Can I use my own domain and branding?',
    answer:
      'Yes. Custom academy branding is included across plans, and custom domains with automatic SSL are supported on paid tiers.'
  },
  {
    question: 'Can ClassroomHub connect to our CRM and AI tools?',
    answer:
      'Yes. Connect with REST API, HMAC-signed webhooks, Zapier workflows, and MCP-compatible agents such as Claude, Cursor, and Codex to synchronize enrollments and completions.'
  },
  {
    question: 'Can I import existing SCORM courses?',
    answer:
      'Yes. ClassroomHub supports importing SCORM packages alongside native video lessons, quizzes, exams, and downloadable assignments.'
  },
  {
    question: 'Does ClassroomHub support both Vietnamese and English?',
    answer:
      'Yes. Both the marketing site, dashboard, learner portal, and multi-language course tools support Vietnamese and English out of the box.'
  }
];

const FAQ_VI: HomepageFaqItem[] = [
  {
    question: 'ClassroomHub là gì?',
    answer:
      'ClassroomHub là nền tảng đào tạo tích hợp AI giúp doanh nghiệp và đơn vị giáo dục xây dựng học viện khách hàng, đào tạo đối tác và huấn luyện nội bộ trên tên miền riêng với hệ thống bài giảng, bài thi và chứng chỉ đầy đủ.',
    open: true
  },
  {
    question: 'Bảng giá của ClassroomHub hoạt động như thế nào?',
    answer:
      'Anh chị có thể bắt đầu miễn phí với gói Cơ bản để xuất bản khóa học đầu tiên, sau đó nâng cấp lên gói Early Adopter hoặc Doanh nghiệp khi cần tăng giới hạn học viên, gắn tên miền riêng có SSL, dùng REST API, webhook và SSO.'
  },
  {
    question: 'Tôi có thể dùng tên miền và thương hiệu riêng không?',
    answer:
      'Có. Mọi học viện đều tùy chỉnh được logo, màu sắc và giao diện trang đích; tên miền riêng kèm SSL tự động được hỗ trợ trên các gói trả phí.'
  },
  {
    question: 'ClassroomHub kết nối được với CRM và công cụ AI nào?',
    answer:
      'Hệ thống cung cấp REST API công khai, webhook ký bảo mật HMAC, tích hợp Zapier và máy chủ MCP hỗ trợ trực tiếp Claude, Cursor, Codex để đồng bộ ghi danh, tiến độ và cấp chứng chỉ tự động.'
  },
  {
    question: 'Có thể chuyển khóa học có sẵn hoặc nhập SCORM không?',
    answer:
      'Có. ClassroomHub hỗ trợ nhập nội dung chuẩn SCORM song song với hệ thống bài học video, trắc nghiệm nhiều định dạng, bài tập nộp tệp và ngân hàng đề thi.'
  },
  {
    question: 'Nền tảng có hỗ trợ song ngữ Tiếng Việt và Tiếng Anh không?',
    answer:
      'Có. Giao diện quản trị, cổng học viên và nội dung khóa học đều hỗ trợ đầy đủ Tiếng Việt và Tiếng Anh, giúp phục vụ cả đội ngũ trong nước lẫn học viên quốc tế.'
  }
];

export function getFaqItems(locale: Locale | string): HomepageFaqItem[] {
  return locale === 'en' ? FAQ_EN : FAQ_VI;
}
