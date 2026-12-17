import type { Locale } from '$lib/i18n';

export interface HighlightSegment {
  text: string;
  highlight?: boolean;
}

export interface ProductHighlight {
  id: string;
  name: string;
  role: string;
  initials: string;
  segments: HighlightSegment[];
}

const HIGHLIGHTS_EN: ProductHighlight[] = [
  {
    id: 'product-academy',
    name: 'Product Onboarding',
    role: 'SaaS Customer Education',
    initials: 'PO',
    segments: [
      { text: 'Launch a branded academy under your own domain so customers learn workflows step by step, ' },
      { text: 'turning trial sign-ups into active users', highlight: true },
      { text: ' with embedded quizzes and guided paths.' }
    ]
  },
  {
    id: 'partner-enablement',
    name: 'Partner Certification',
    role: 'Channel & Agency Enablement',
    initials: 'PC',
    segments: [
      { text: 'Separate partner academies share one dashboard while keeping ' },
      { text: 'exams, pass marks, and verifiable certificates', highlight: true },
      { text: ' organized by partner tier or region.' }
    ]
  },
  {
    id: 'mcp-authoring',
    name: 'MCP Agent Authoring',
    role: 'Claude, Cursor & Codex Ready',
    initials: 'AI',
    segments: [
      { text: 'Connect AI agents over OAuth and MCP to ' },
      { text: 'draft lessons from documentation and publish structured courses', highlight: true },
      { text: ' without copy-pasting between tabs.' }
    ]
  },
  {
    id: 'compliance-audit',
    name: 'Compliance Tracking',
    role: 'Operations & Security Teams',
    initials: 'CT',
    segments: [
      { text: 'Track required training across deadlines, grace windows, and yearly renewals, ' },
      { text: 'exporting audit-ready completion reports', highlight: true },
      { text: ' whenever stakeholders need proof.' }
    ]
  },
  {
    id: 'crm-webhooks',
    name: 'CRM & Workflow Sync',
    role: 'REST API, Webhooks & Zapier',
    initials: 'API',
    segments: [
      { text: 'Trigger enrollment on deal close and ' },
      { text: 'stream completion or certificate events back to HubSpot, Slack, or your app', highlight: true },
      { text: ' using signed HMAC webhooks.' }
    ]
  },
  {
    id: 'cohort-delivery',
    name: 'Live & Async Cohorts',
    role: 'Bootcamps & Corporate Training',
    initials: 'LC',
    segments: [
      { text: 'Combine weekly milestones, live attendance, and Q&A feeds in one space so ' },
      { text: 'cohorts stay on schedule from kickoff to graduation', highlight: true },
      { text: '.' }
    ]
  }
];

const HIGHLIGHTS_VI: ProductHighlight[] = [
  {
    id: 'product-academy',
    name: 'Onboarding Sản phẩm',
    role: 'Đào tạo Khách hàng SaaS',
    initials: 'OB',
    segments: [
      { text: 'Triển khai học viện mang tên miền và thương hiệu riêng để khách hàng học từng bước, ' },
      { text: 'chuyển đổi tài khoản dùng thử thành người dùng thành thạo', highlight: true },
      { text: ' qua lộ trình có bài kiểm tra.' }
    ]
  },
  {
    id: 'partner-enablement',
    name: 'Chứng nhận Đối tác',
    role: 'Đào tạo Đại lý & Triển khai',
    initials: 'ĐT',
    segments: [
      { text: 'Mở học viện đối tác tách biệt trên cùng hệ thống quản trị với ' },
      { text: 'bài thi có điểm đạt và chứng chỉ xác thực QR', highlight: true },
      { text: ' theo từng cấp độ đại lý.' }
    ]
  },
  {
    id: 'mcp-authoring',
    name: 'Soạn khóa học qua MCP',
    role: 'Hỗ trợ Claude, Cursor & Codex',
    initials: 'AI',
    segments: [
      { text: 'Kết nối AI agent qua OAuth và MCP để ' },
      { text: 'biên soạn giáo trình từ tài liệu kỹ thuật và xuất bản khóa học', highlight: true },
      { text: ' trong vài phút thay vì nhập tay.' }
    ]
  },
  {
    id: 'compliance-audit',
    name: 'Đào tạo Tuân thủ',
    role: 'Vận hành & An toàn Thông tin',
    initials: 'TT',
    segments: [
      { text: 'Theo dõi khóa bắt buộc theo hạn hoàn thành, gia hạn định kỳ và ' },
      { text: 'xuất báo cáo chứng minh tuân thủ tức thì', highlight: true },
      { text: ' mỗi khi cần rà soát nội bộ.' }
    ]
  },
  {
    id: 'crm-webhooks',
    name: 'Đồng bộ CRM & API',
    role: 'REST API, Webhooks & Zapier',
    initials: 'API',
    segments: [
      { text: 'Tự động ghi danh khi chốt hợp đồng và ' },
      { text: 'đẩy sự kiện hoàn thành, cấp chứng chỉ về CRM hoặc hệ thống nội bộ', highlight: true },
      { text: ' qua webhook ký HMAC.' }
    ]
  },
  {
    id: 'cohort-delivery',
    name: 'Đào tạo theo Lớp Cohort',
    role: 'Bootcamp & Doanh nghiệp',
    initials: 'LP',
    segments: [
      { text: 'Kết hợp buổi học trực tiếp, điểm danh, mục tiêu tuần và diễn đàn lớp để ' },
      { text: 'học viên đi đúng tiến độ từ khai giảng đến tốt nghiệp', highlight: true },
      { text: '.' }
    ]
  }
];

export function getProductHighlights(locale: Locale | string): ProductHighlight[] {
  return locale === 'en' ? HIGHLIGHTS_EN : HIGHLIGHTS_VI;
}
