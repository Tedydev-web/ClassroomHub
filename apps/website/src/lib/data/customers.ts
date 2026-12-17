import type { Locale } from '$lib/i18n';

export interface CustomerGridCard {
  company: string;
  tag: string;
  title: string;
  quote: string;
  image: string;
  person: string;
  role: string;
  href: string;
}

const STORIES_EN: CustomerGridCard[] = [
  {
    company: 'SaaS Customer Academy',
    tag: 'Customer education',
    title: 'Turn product onboarding into guided self-serve academies',
    quote:
      'Replace static PDFs with interactive product paths, searchable lessons, and an AI tutor grounded in your documentation.',
    image: '/home/images/onboarding.jpg',
    person: 'Customer Education',
    role: 'Product Adoption & Support Deflection',
    href: '/customer-education'
  },
  {
    company: 'Partner Enablement Hub',
    tag: 'Partner training',
    title: 'Certify resellers and agency teams before they go live',
    quote:
      'Run separate branded portals for channel partners with required courses, role tracks, and CRM completion sync.',
    image: '/home/images/workshop.jpg',
    person: 'Partner Training',
    role: 'Reseller & Integrator Readiness',
    href: '/partner-training'
  },
  {
    company: 'Compliance & Audit Readiness',
    tag: 'Compliance training',
    title: 'Keep required training current with automatic renewal cycles',
    quote:
      'Assign courses with deadlines and grace windows, waive exceptions explicitly, and export verification logs in seconds.',
    image: '/home/images/analytics.jpg',
    person: 'Compliance Operations',
    role: 'Policy & Security Renewals',
    href: '/compliance-training'
  },
  {
    company: 'Cohort Delivery Workspace',
    tag: 'Cohort training',
    title: 'Run structured cohorts combining live sessions and async milestones',
    quote: 'Manage attendance, weekly learning goals, and cohort discussion feeds from one instructor console.',
    image: '/home/images/hero-boardroom.jpg',
    person: 'Cohort Programs',
    role: 'Live + Self-Paced Delivery',
    href: '/cohort-training'
  },
  {
    company: 'Verifiable Credential Programs',
    tag: 'Certification',
    title: 'Issue timed exams and QR-verifiable certificates',
    quote:
      'Configure passing thresholds, question randomization, custom signatories, and annual recertification reminders.',
    image: '/home/images/plugin-publish.jpg',
    person: 'Certification Engine',
    role: 'Exams & Public Verification',
    href: '/certification-programs'
  }
];

const STORIES_VI: CustomerGridCard[] = [
  {
    company: 'Học viện Khách hàng SaaS',
    tag: 'Đào tạo khách hàng',
    title: 'Chuyển tài liệu hướng dẫn thành lộ trình onboarding tự động',
    quote:
      'Thay thế tài liệu PDF tĩnh bằng khóa học tương tác, bài kiểm tra thực hành và gia sư AI trả lời theo đúng giáo trình của anh chị.',
    image: '/home/images/onboarding.jpg',
    person: 'Customer Education',
    role: 'Tăng tỷ lệ sử dụng sản phẩm',
    href: '/customer-education'
  },
  {
    company: 'Cổng Đào tạo Đối tác',
    tag: 'Đào tạo đối tác',
    title: 'Chuẩn hóa năng lực đại lý và đội triển khai trước khi bán hàng',
    quote:
      'Tách riêng không gian thương hiệu cho từng nhóm đối tác, theo dõi tỷ lệ hoàn thành và đồng bộ trạng thái chứng nhận về CRM.',
    image: '/home/images/workshop.jpg',
    person: 'Partner Training',
    role: 'Đánh giá & cấp chứng chỉ đại lý',
    href: '/partner-training'
  },
  {
    company: 'Hệ thống Tuân thủ & Kiểm toán',
    tag: 'Đào tạo tuân thủ',
    title: 'Quản lý khóa học bắt buộc, hạn chót và gia hạn định kỳ',
    quote:
      'Thiết lập hạn hoàn thành, thời gian gia hạn, miễn trừ có lý do và xuất bảng đối soát tuân thủ bất cứ lúc nào.',
    image: '/home/images/analytics.jpg',
    person: 'Compliance Operations',
    role: 'Hồ sơ tuân thủ & tái kiểm định',
    href: '/compliance-training'
  },
  {
    company: 'Không gian Lớp Cohort',
    tag: 'Đào tạo theo lớp',
    title: 'Kết hợp lớp học trực tuyến và mục tiêu tự học hằng tuần',
    quote:
      'Điểm danh buổi học, giao mục tiêu theo mốc thời gian và trao đổi trực tiếp trong bảng tin riêng của từng khóa.',
    image: '/home/images/hero-boardroom.jpg',
    person: 'Cohort Programs',
    role: 'Học tập trung kết hợp tự học',
    href: '/cohort-training'
  },
  {
    company: 'Chương trình Thi & Chứng chỉ',
    tag: 'Chứng nhận năng lực',
    title: 'Tổ chức kỳ thi lấy chứng chỉ có mã QR xác thực công khai',
    quote:
      'Cấu hình điểm đạt, xáo trộn ngân hàng câu hỏi, chữ ký điện tử và nhắc gia hạn chứng chỉ trước khi hết hiệu lực.',
    image: '/home/images/plugin-publish.jpg',
    person: 'Certification Engine',
    role: 'Thi trực tuyến & xác minh chứng chỉ',
    href: '/certification-programs'
  }
];

export function getCustomerStories(locale: Locale | string): CustomerGridCard[] {
  return locale === 'en' ? STORIES_EN : STORIES_VI;
}
