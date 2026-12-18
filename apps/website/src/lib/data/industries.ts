import type { Locale } from '$lib/i18n';

export interface IndustryStat {
  value: string;
  label: string;
}

export interface IndustryRow {
  title: string;
  uses: string[];
  text: string;
  href: string;
}

export interface Industry {
  slug: string;
  title: string;
  metaTitle: string;
  meta: string;
  bg: { src: string; alt: string; objectPosition?: string };
  stats: IndustryStat[];
  note: string;
  heroLines: string[];
  side: string;
  ia: {
    leftImg: { src: string; alt: string };
    leftText: string;
    statement: string;
    rightLabel: string;
    rightImg: { src: string; alt: string };
  };
  inHead: string;
  rows: IndustryRow[];
}

export interface IndustryCard {
  title: string;
  text: string;
  href: string;
  cta: string;
  featured?: boolean;
  image?: string;
}

const INDUSTRY_CARDS_EN: IndustryCard[] = [
  {
    title: 'Analytics',
    text: 'See who enrolled, who finished and which exam items learners miss most often.',
    href: '/analytics',
    cta: 'View product',
    featured: true,
    image: 'https://images.unsplash.com/photo-1576731753569-3e93a228048c?auto=format&fit=crop&w=900&q=72'
  },
  {
    title: 'Integrations',
    text: 'Sync course events to your CRM with webhooks and Zapier, or connect MCP agents.',
    href: '/integrations',
    cta: 'Explore'
  },
  {
    title: 'Branded academies',
    text: 'Your custom domain, logo and colors on every page and notification email.',
    href: '/branded-academies',
    cta: 'See more'
  },
  {
    title: 'AI agents',
    text: 'An AI tutor in every course grounded in your own curriculum.',
    href: '/ai-agents',
    cta: 'Explore'
  },
  {
    title: 'Plugins & widgets',
    text: 'Embed your course catalog into your website or help portal.',
    href: '/plugins',
    cta: 'See more'
  }
];

const INDUSTRY_CARDS_VI: IndustryCard[] = [
  {
    title: 'Phân tích & Báo cáo',
    text: 'Theo dõi lượt ghi danh, tỷ lệ hoàn thành và câu hỏi học viên hay sai nhất.',
    href: '/analytics',
    cta: 'Xem chi tiết',
    featured: true,
    image: 'https://images.unsplash.com/photo-1576731753569-3e93a228048c?auto=format&fit=crop&w=900&q=72'
  },
  {
    title: 'Tích hợp hệ thống',
    text: 'Đồng bộ sự kiện về CRM qua Webhook, Zapier hoặc kết nối AI qua MCP.',
    href: '/integrations',
    cta: 'Khám phá'
  },
  {
    title: 'Học viện thương hiệu riêng',
    text: 'Tên miền riêng, logo và bảng màu đồng bộ trên từng trang học tập.',
    href: '/branded-academies',
    cta: 'Xem thêm'
  },
  {
    title: 'AI Agent & Gia sư',
    text: 'Gia sư AI ngay trong khóa học, trả lời dựa trên chính giáo trình của đơn vị.',
    href: '/ai-agents',
    cta: 'Khám phá'
  },
  {
    title: 'Tiện ích & Plugin',
    text: 'Nhúng danh mục khóa học vào website doanh nghiệp hoặc cổng trợ giúp.',
    href: '/plugins',
    cta: 'Xem thêm'
  }
];

export function getIndustryCards(locale: Locale | string): IndustryCard[] {
  return locale === 'en' ? INDUSTRY_CARDS_EN : INDUSTRY_CARDS_VI;
}

const INDUSTRIES_EN: Industry[] = [
  {
    slug: 'education',
    title: 'Education',
    metaTitle: 'LMS for schools and educators with your own academy',
    meta: 'An LMS for schools and educators. Run cohorts, set assignments, grade exams and issue certificates on your own academy site.',
    bg: {
      src: 'https://images.unsplash.com/photo-1758270703928-6a8597669abc?auto=format&fit=crop&w=2200&q=72',
      alt: 'Instructors and learners in a classroom'
    },
    stats: [
      { value: '14+', label: 'question types' },
      { value: 'VI / EN', label: 'bilingual UI' }
    ],
    note: 'Run cohorts, assignments, exams and certificates under your own school identity.',
    heroLines: ['Teach online', 'with your own', 'academy'],
    side: 'For schools, bootcamps and trainers',
    ia: {
      leftImg: { src: 'images/workshop.jpg', alt: 'Interactive training session' },
      leftText: 'Configure classes, exams and grading in one workflow.',
      statement:
        'Students experience your institution’s domain and branding. Manage live cohorts, auto-graded quizzes and manual grading together.',
      rightLabel: 'Schools, bootcamps and trainers',
      rightImg: {
        src: 'https://images.unsplash.com/photo-1776982298331-ca6e61e0da40?auto=format&fit=crop&w=700&q=72',
        alt: 'Campus courtyard'
      }
    },
    inHead: 'How educators use ClassroomHub',
    rows: [
      {
        title: 'Cohorts',
        uses: ['Cohorts', 'Goals', 'Live classes'],
        text: 'Group learners with courses and live sessions. Set milestones and send automatic progress reminders.',
        href: '/cohort-training'
      },
      {
        title: 'Exams & Assessment',
        uses: ['14+ question types', 'Auto-grading', 'Exam mode'],
        text: 'Combine auto-graded quizzes with essay, file upload and timed exam assessments.',
        href: '/certification-programs'
      },
      {
        title: 'Branded academy',
        uses: ['Custom domain', 'Branding', 'Paid courses'],
        text: 'Serve every course on your own domain with your school logo, colors and checkout links.',
        href: '/branded-academies'
      },
      {
        title: 'Class feed',
        uses: ['Newsfeed', 'Comments'],
        text: 'Pin class notices and keep student Q&A right alongside course content.',
        href: '/cohort-training'
      }
    ]
  },
  {
    slug: 'financial-services',
    title: 'Financial Services',
    metaTitle: 'Financial services compliance training with exportable records',
    meta: 'Financial services compliance training with required courses, due dates and exportable audit records.',
    bg: {
      src: 'https://images.unsplash.com/photo-1794295508973-5d4ebe66ce0b?auto=format&fit=crop&w=2200&q=72',
      alt: 'Corporate office tower at night'
    },
    stats: [
      { value: '12 mo', label: 'renewal cycle' },
      { value: '4', label: 'export formats' }
    ],
    note: 'Assign required courses with due dates and keep an exportable audit record.',
    heroLines: ['Compliance training', 'with records', 'you can export'],
    side: 'For banks, insurers and fintechs',
    ia: {
      leftImg: { src: 'images/analytics.jpg', alt: 'Compliance reporting metrics' },
      leftText: 'Enforce SSO, domain rules and scheduled annual renewals.',
      statement:
        'When auditors ask who finished mandatory regulatory training, export filtered CSV, Excel or PDF evidence in seconds.',
      rightLabel: 'Banks, insurers and fintechs',
      rightImg: {
        src: 'https://images.unsplash.com/photo-1643391448961-621e0b1bc5b1?auto=format&fit=crop&w=700&q=72',
        alt: 'Financial district glass building'
      }
    },
    inHead: 'How finance teams use ClassroomHub',
    rows: [
      {
        title: 'Required courses',
        uses: ['Due dates', 'Yearly renewal', 'Waivers'],
        text: 'Track compliant, expiring soon and non-compliant statuses with controlled exemptions.',
        href: '/compliance-training'
      },
      {
        title: 'Reporting',
        uses: ['Compliance report', 'CSV and Excel', 'PDF'],
        text: 'Filter completion ledgers by status and export clean audit evidence.',
        href: '/analytics'
      },
      {
        title: 'Access control',
        uses: ['Single sign-on', 'Private courses', 'Admin roles'],
        text: 'Enforce organizational SSO and keep sensitive courses restricted to internal staff.',
        href: '/integrations'
      },
      {
        title: 'AI policy tutor',
        uses: ['AI tutor'],
        text: 'Staff query approved internal policy courses with citations from your material.',
        href: '/ai-agents'
      }
    ]
  },
  {
    slug: 'healthcare',
    title: 'Healthcare',
    metaTitle: 'Healthcare staff training that fits around shifts',
    meta: 'Healthcare staff training in concise lessons with skill verification and renewal tracking.',
    bg: {
      src: 'https://images.unsplash.com/photo-1516841273335-e39b37888115?auto=format&fit=crop&w=2200&q=72',
      alt: 'Clinical team walking through a hospital'
    },
    stats: [
      { value: '12 mo', label: 'renewal cycle' },
      { value: '8', label: 'compliance statuses' }
    ],
    note: 'Concise clinical modules staff can complete between shifts with verified records.',
    heroLines: ['Clinical training', 'that fits', 'around shifts'],
    side: 'For hospitals and clinics',
    ia: {
      leftImg: { src: 'images/onboarding.jpg', alt: 'Structured mobile learning modules' },
      leftText: 'Short mobile lessons and practical skill verification.',
      statement:
        'Clinical teams learn on mobile between rounds. Keep modules focused, collect practical sign-offs and monitor unit readiness.',
      rightLabel: 'Hospitals and clinics',
      rightImg: {
        src: 'https://images.unsplash.com/photo-1764885517847-79d62138cc58?auto=format&fit=crop&w=700&q=72',
        alt: 'Modern medical facility'
      }
    },
    inHead: 'How healthcare teams use ClassroomHub',
    rows: [
      {
        title: 'Mandatory training',
        uses: ['Due dates', 'Yearly renewal', 'Compliance report'],
        text: 'Assign recurring annual modules with automatic expiry visibility.',
        href: '/compliance-training'
      },
      {
        title: 'Practical checks',
        uses: ['File upload', 'Feedback', 'Grading'],
        text: 'Review uploaded skill checklists and provide direct instructor feedback.',
        href: '/certification-programs'
      },
      {
        title: 'Certificates',
        uses: ['Certificates', 'Signatories'],
        text: 'Issue branded clinical certificates with official department signatories.',
        href: '/certification-programs'
      },
      {
        title: 'Protocol updates',
        uses: ['Cohort feed', 'Course analytics'],
        text: 'Distribute updated SOPs to ward cohorts and verify who completed the briefing.',
        href: '/analytics'
      }
    ]
  },
  {
    slug: 'it-services',
    title: 'IT and Tech Services',
    metaTitle: 'Client and engineer training for IT services in one academy',
    meta: 'Train client teams and certify engineers in one branded ClassroomHub academy.',
    bg: {
      src: 'https://images.unsplash.com/photo-1674483699209-25fb6d962119?auto=format&fit=crop&w=2200&q=72',
      alt: 'Systems engineer working across multiple monitors'
    },
    stats: [
      { value: '14+', label: 'question types' },
      { value: 'MCP', label: 'AI authoring' }
    ],
    note: 'Onboard client teams and certify engineers inside one unified platform.',
    heroLines: ['Train clients', 'and engineers', 'in one academy'],
    side: 'For MSPs and consultancies',
    ia: {
      leftImg: { src: 'images/plugin-pick.jpg', alt: 'Technical integration workflows' },
      leftText: 'Sync client training completions to your PSA or CRM.',
      statement:
        'Give each client engagement dedicated cohorts and live walkthroughs while certifying internal engineers in parallel.',
      rightLabel: 'MSPs and consultancies',
      rightImg: {
        src: 'https://images.unsplash.com/photo-1682559736721-c2e77ff4c650?auto=format&fit=crop&w=700&q=72',
        alt: 'Server rack infrastructure'
      }
    },
    inHead: 'How IT teams use ClassroomHub',
    rows: [
      {
        title: 'Client onboarding',
        uses: ['Cohorts', 'Live sessions', 'Attendance'],
        text: 'Dedicate a cohort to each client rollout and track session attendance.',
        href: '/cohort-training'
      },
      {
        title: 'Engineer certification',
        uses: ['Exams', 'Pass marks', 'Renewals'],
        text: 'Run timed technical certifications with annual renewal rules.',
        href: '/certification-programs'
      },
      {
        title: 'API automation',
        uses: ['Webhooks', 'REST API'],
        text: 'Stream completion events to ticketing or CRM workflows automatically.',
        href: '/automation'
      },
      {
        title: 'MCP course authoring',
        uses: ['MCP', 'Claude', 'Cursor'],
        text: 'Generate technical training modules directly from architecture docs via MCP.',
        href: '/ai-agents'
      }
    ]
  },
  {
    slug: 'manufacturing',
    title: 'Manufacturing',
    metaTitle: 'Manufacturing safety training that fits every shift',
    meta: 'Bilingual plant safety training with photo/video skill checks and compliance records.',
    bg: {
      src: 'https://images.unsplash.com/photo-1689752814484-5f46c5aafbb1?auto=format&fit=crop&w=2200&q=72',
      alt: 'Technician in modern factory floor'
    },
    stats: [
      { value: 'VI / EN', label: 'lesson languages' },
      { value: '12 mo', label: 'renewal cycle' }
    ],
    note: 'Five-minute shift safety lessons with clear compliance logs across plants.',
    heroLines: ['Safety training', 'that fits', 'every shift'],
    side: 'For plants, warehouses and field teams',
    ia: {
      leftImg: { src: 'images/plugin-publish.jpg', alt: 'Structured safety modules' },
      leftText: 'Distribute multilingual safety briefings across plant teams.',
      statement:
        'Give operators bite-sized mobile lessons, collect task verification media and monitor site compliance before every audit.',
      rightLabel: 'Plants and field teams',
      rightImg: {
        src: 'https://images.unsplash.com/photo-1717386255773-1e3037c81788?auto=format&fit=crop&w=700&q=72',
        alt: 'Clean industrial machinery'
      }
    },
    inHead: 'How plants use ClassroomHub',
    rows: [
      {
        title: 'Safety compliance',
        uses: ['Due dates', 'Yearly renewal', 'Compliance report'],
        text: 'Enforce annual safety certification with live status tracking across teams.',
        href: '/compliance-training'
      },
      {
        title: 'Skill verification',
        uses: ['Media uploads', 'Grading'],
        text: 'Supervisors verify uploaded equipment checks directly in the dashboard.',
        href: '/certification-programs'
      },
      {
        title: 'Multilingual content',
        uses: ['Vietnamese & English', 'Multi-language'],
        text: 'Deliver lessons in learners’ preferred languages cleanly.',
        href: '/customer-education'
      },
      {
        title: 'Shift notices',
        uses: ['Cohort feed', 'Announcements'],
        text: 'Keep day and night crews aligned with pinned safety updates.',
        href: '/cohort-training'
      }
    ]
  },
  {
    slug: 'public-sector',
    title: 'Public Sector',
    metaTitle: 'Public sector compliance training with records for every team',
    meta: 'Department-wide policy training with SSO and exportable completion records.',
    bg: {
      src: 'https://images.unsplash.com/photo-1791106702115-2047f1b42ab2?auto=format&fit=crop&w=2200&q=72',
      alt: 'Civic council hall'
    },
    stats: [
      { value: '8', label: 'compliance statuses' },
      { value: '4', label: 'export formats' }
    ],
    note: 'Roll out policy courses across departments without manual spreadsheet tracking.',
    heroLines: ['Required training', 'with records', 'for every team'],
    side: 'For agencies and institutions',
    ia: {
      leftImg: { src: 'images/hero-boardroom.jpg', alt: 'Department training review' },
      leftText: 'Organize departments into cohorts with clear deadlines.',
      statement:
        'Assign mandatory policy training, track department progress automatically and export compliant records on demand.',
      rightLabel: 'Agencies and institutions',
      rightImg: {
        src: 'https://images.unsplash.com/photo-1494476105528-620b211f568d?auto=format&fit=crop&w=700&q=72',
        alt: 'Bright civic building interior'
      }
    },
    inHead: 'How public teams use ClassroomHub',
    rows: [
      {
        title: 'Compliance tracking',
        uses: ['Compliance status', 'Waivers', 'Exports'],
        text: 'Filter department completions by status and export official logs.',
        href: '/compliance-training'
      },
      {
        title: 'Access & SSO',
        uses: ['Single sign-on', 'Internal access', 'Roles'],
        text: 'Integrate Okta or Google Workspace and restrict self-registration.',
        href: '/integrations'
      },
      {
        title: 'CSV rollout',
        uses: ['CSV import', 'Cohorts', 'Deadline reminders'],
        text: 'Bulk import staff lists into department cohorts with automatic due-date nudges.',
        href: '/cohort-training'
      },
      {
        title: 'Policy Q&A',
        uses: ['Cohort feed', 'Comments'],
        text: 'Centralize policy clarifications so every team sees the same answer.',
        href: '/cohort-training'
      }
    ]
  },
  {
    slug: 'retail',
    title: 'Retail',
    metaTitle: 'Retail staff training that gets new hires ready in week one',
    meta: 'Store and service training in concise mobile modules for frontline teams.',
    bg: {
      src: 'https://images.unsplash.com/photo-1584957109774-c9b6d1ba9d4b?auto=format&fit=crop&w=2200&q=72',
      alt: 'Retail associate organizing shelf inventory'
    },
    stats: [
      { value: 'Mobile', label: 'shift-friendly' },
      { value: '14+', label: 'question types' }
    ],
    note: 'Short POS, policy and product lessons staff can complete between shifts.',
    heroLines: ['Get new store', 'staff ready', 'in week one'],
    side: 'For stores, franchises and service teams',
    ia: {
      leftImg: { src: 'images/plugin-style.jpg', alt: 'Consistent branded store academies' },
      leftText: 'Give every store branch visibility into new-hire readiness.',
      statement:
        'Standardize onboarding across locations with short product walkthroughs, quick knowledge checks and branch cohorts.',
      rightLabel: 'Stores and franchises',
      rightImg: {
        src: 'https://images.unsplash.com/photo-1696208732970-5744331c9fdf?auto=format&fit=crop&w=700&q=72',
        alt: 'Modern retail atrium'
      }
    },
    inHead: 'How retail teams use ClassroomHub',
    rows: [
      {
        title: 'First-week onboarding',
        uses: ['Cohorts', 'Goals', 'Reminders'],
        text: 'Set week-one completion targets with clear branch progress visibility.',
        href: '/cohort-training'
      },
      {
        title: 'Product knowledge',
        uses: ['AI drafts', 'Video lessons', 'Quizzes'],
        text: 'Turn product spec sheets into interactive lessons and short quizzes rapidly.',
        href: '/ai-agents'
      },
      {
        title: 'Store certifications',
        uses: ['Certificates', 'Pass marks'],
        text: 'Recognize staff completions with custom branded certificates.',
        href: '/certification-programs'
      },
      {
        title: 'Seasonal launches',
        uses: ['Announcements', 'Cohort feed'],
        text: 'Brief every store team together ahead of seasonal promotions.',
        href: '/cohort-training'
      }
    ]
  },
  {
    slug: 'software',
    title: 'Software',
    metaTitle: 'SaaS customer training that helps users learn your product faster',
    meta: 'Customer education for software teams: onboarding courses, AI tutoring and certifications.',
    bg: {
      src: 'images/ind-software-building.jpg',
      alt: 'Modern glass technology office at dusk',
      objectPosition: '62% 50%'
    },
    stats: [
      { value: 'MCP', label: 'AI native' },
      { value: 'API', label: 'CRM synced' }
    ],
    note: 'Onboarding academies, product paths and user certifications on your own domain.',
    heroLines: ['Help customers', 'learn your', 'product faster'],
    side: 'For SaaS and product teams',
    ia: {
      leftImg: { src: 'images/onboarding.jpg', alt: 'Customer academy onboarding' },
      leftText: 'Sync course progress directly into your product and CRM.',
      statement:
        'Docs explain single settings; courses take new sign-ups from setup to real value while showing exactly where users get stuck.',
      rightLabel: 'SaaS and product teams',
      rightImg: {
        src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=72',
        alt: 'Software product team collaborating'
      }
    },
    inHead: 'How software teams use ClassroomHub',
    rows: [
      {
        title: 'Self-serve onboarding',
        uses: ['AI drafts', 'Quizzes', 'Templates'],
        text: 'Turn onboarding docs and slides into interactive courses with built-in checks.',
        href: '/customer-education'
      },
      {
        title: 'In-app SSO & branding',
        uses: ['Token sign-in', 'Custom domain', 'Branding'],
        text: 'Open the academy seamlessly from inside your SaaS app with matching branding.',
        href: '/branded-academies'
      },
      {
        title: 'User certification',
        uses: ['Exams', 'Certificates', 'Analytics'],
        text: 'Certify power users and partner admins with verifiable QR credentials.',
        href: '/certification-programs'
      },
      {
        title: 'MCP course sync',
        uses: ['MCP server', 'Webhooks', 'REST API'],
        text: 'Update training modules alongside product releases using MCP clients.',
        href: '/ai-agents'
      }
    ]
  }
];

const INDUSTRIES_VI: Industry[] = [
  {
    slug: 'education',
    title: 'Giáo dục & Đào tạo',
    metaTitle: 'Hệ thống LMS cho trường học và trung tâm đào tạo',
    meta: 'Vận hành lớp học cohort, giao bài tập, tổ chức thi trực tuyến và cấp chứng chỉ trên học viện mang thương hiệu riêng.',
    bg: {
      src: 'https://images.unsplash.com/photo-1758270703928-6a8597669abc?auto=format&fit=crop&w=2200&q=72',
      alt: 'Giảng viên hướng dẫn học viên trong lớp học'
    },
    stats: [
      { value: '14+', label: 'loại câu hỏi' },
      { value: 'VI / EN', label: 'song ngữ' }
    ],
    note: 'Tổ chức lớp học, bài tập, kỳ thi và chứng chỉ trên website học viện riêng.',
    heroLines: ['Giảng dạy trực tuyến', 'trên học viện', 'mang dấu ấn riêng'],
    side: 'Dành cho trường học, bootcamp và giảng viên',
    ia: {
      leftImg: { src: 'images/workshop.jpg', alt: 'Buổi học tương tác' },
      leftText: 'Quản lý lớp học, đề thi và chấm điểm trong cùng một quy trình.',
      statement:
        'Học viên truy cập trực tiếp tên miền của nhà trường. Tổ chức lớp cohort, trắc nghiệm chấm tự động và bài tập tự luận gọn gàng.',
      rightLabel: 'Trường học, bootcamp & giảng viên',
      rightImg: {
        src: 'https://images.unsplash.com/photo-1776982298331-ca6e61e0da40?auto=format&fit=crop&w=700&q=72',
        alt: 'Khuôn viên học viện'
      }
    },
    inHead: 'Cách đơn vị giáo dục dùng ClassroomHub',
    rows: [
      {
        title: 'Lớp Cohort & Live',
        uses: ['Cohort', 'Mục tiêu tuần', 'Điểm danh'],
        text: 'Tổ chức khóa theo đợt khai giảng kèm buổi học trực tuyến và nhắc lịch tự động.',
        href: '/cohort-training'
      },
      {
        title: 'Thi & Đánh giá',
        uses: ['14+ dạng câu hỏi', 'Chấm tự động', 'Chế độ thi'],
        text: 'Kết hợp trắc nghiệm chấm điểm ngay với bài nộp tệp và đề thi tính giờ.',
        href: '/certification-programs'
      },
      {
        title: 'Học viện riêng',
        uses: ['Tên miền riêng', 'Thương hiệu', 'Khóa học thu phí'],
        text: 'Gắn logo, bảng màu và tên miền của trường học trên toàn bộ trải nghiệm.',
        href: '/branded-academies'
      },
      {
        title: 'Bảng tin lớp học',
        uses: ['Thông báo', 'Thảo luận'],
        text: 'Ghim tài liệu và giải đáp thắc mắc của học viên ngay cạnh bài giảng.',
        href: '/cohort-training'
      }
    ]
  },
  {
    slug: 'financial-services',
    title: 'Tài chính & Ngân hàng',
    metaTitle: 'Đào tạo tuân thủ ngành tài chính kèm hồ sơ kiểm toán',
    meta: 'Đào tạo bắt buộc cho ngành tài chính ngân hàng với lịch gia hạn định kỳ và xuất báo cáo tức thì.',
    bg: {
      src: 'https://images.unsplash.com/photo-1794295508973-5d4ebe66ce0b?auto=format&fit=crop&w=2200&q=72',
      alt: 'Tòa nhà tài chính vào buổi tối'
    },
    stats: [
      { value: '12 tháng', label: 'chu kỳ gia hạn' },
      { value: '4', label: 'định dạng xuất file' }
    ],
    note: 'Giao khóa học bắt buộc theo hạn hoàn thành và lưu vết kiểm toán đầy đủ.',
    heroLines: ['Đào tạo tuân thủ', 'kèm hồ sơ báo cáo', 'sẵn sàng xuất file'],
    side: 'Dành cho ngân hàng, bảo hiểm và fintech',
    ia: {
      leftImg: { src: 'images/analytics.jpg', alt: 'Báo cáo tuân thủ tài chính' },
      leftText: 'Bắt buộc SSO theo tên miền và gia hạn chứng chỉ định kỳ.',
      statement:
        'Khi cần đối soát danh sách nhân sự đã hoàn tất đào tạo phòng chống rửa tiền hoặc an toàn dữ liệu, xuất ngay CSV, Excel hoặc PDF.',
      rightLabel: 'Ngân hàng, bảo hiểm & fintech',
      rightImg: {
        src: 'https://images.unsplash.com/photo-1643391448961-621e0b1bc5b1?auto=format&fit=crop&w=700&q=72',
        alt: 'Tòa nhà văn phòng hiện đại'
      }
    },
    inHead: 'Cách khối tài chính dùng ClassroomHub',
    rows: [
      {
        title: 'Khóa học bắt buộc',
        uses: ['Hạn hoàn thành', 'Gia hạn 12 tháng', 'Miễn trừ'],
        text: 'Theo dõi trạng thái đạt chuẩn, sắp hết hạn hoặc quá hạn cho từng nhân sự.',
        href: '/compliance-training'
      },
      {
        title: 'Báo cáo kiểm toán',
        uses: ['Báo cáo tuân thủ', 'CSV & Excel', 'PDF'],
        text: 'Lọc danh sách theo trạng thái và xuất báo cáo phục vụ thanh kiểm tra.',
        href: '/analytics'
      },
      {
        title: 'Kiểm soát truy cập',
        uses: ['Single sign-on', 'Khóa nội bộ', 'Phân quyền'],
        text: 'Đăng nhập SSO nội bộ và giới hạn khóa học nghiệp vụ chỉ dành cho nhân viên.',
        href: '/integrations'
      },
      {
        title: 'Gia sư AI nội bộ',
        uses: ['AI tutor'],
        text: 'Nhân viên tra cứu quy định từ chính tài liệu tuân thủ của doanh nghiệp.',
        href: '/ai-agents'
      }
    ]
  },
  {
    slug: 'healthcare',
    title: 'Y tế & Chăm sóc sức khỏe',
    metaTitle: 'Đào tạo nhân sự y tế linh hoạt giữa các ca trực',
    meta: 'Bài học ngắn gọn cho đội ngũ y tế cùng cơ chế kiểm tra kỹ năng và theo dõi chứng chỉ.',
    bg: {
      src: 'https://images.unsplash.com/photo-1516841273335-e39b37888115?auto=format&fit=crop&w=2200&q=72',
      alt: 'Đội ngũ y bác sĩ tại bệnh viện'
    },
    stats: [
      { value: '12 tháng', label: 'tái cấp chứng chỉ' },
      { value: '8', label: 'trạng thái tuân thủ' }
    ],
    note: 'Bài giảng ngắn gọn xem trên di động giữa ca trực kèm hồ sơ năng lực rõ ràng.',
    heroLines: ['Đào tạo lâm sàng', 'linh hoạt theo', 'ca trực bệnh viện'],
    side: 'Dành cho bệnh viện và phòng khám',
    ia: {
      leftImg: { src: 'images/onboarding.jpg', alt: 'Bài học gọn nhẹ trên thiết bị di động' },
      leftText: 'Học nhanh trên điện thoại và nộp minh chứng thực hành.',
      statement:
        'Điều dưỡng và bác sĩ có thể hoàn thành quy trình mới ngay trên điện thoại giữa giờ nghỉ, đồng thời khoa phòng theo dõi sát tiến độ.',
      rightLabel: 'Bệnh viện & phòng khám',
      rightImg: {
        src: 'https://images.unsplash.com/photo-1764885517847-79d62138cc58?auto=format&fit=crop&w=700&q=72',
        alt: 'Cơ sở y tế hiện đại'
      }
    },
    inHead: 'Cách đơn vị y tế dùng ClassroomHub',
    rows: [
      {
        title: 'Đào tạo định kỳ',
        uses: ['Hạn hoàn thành', 'Gia hạn hằng năm', 'Báo cáo'],
        text: 'Thiết lập khóa học an toàn người bệnh và kiểm soát nhiễm khuẩn định kỳ.',
        href: '/compliance-training'
      },
      {
        title: 'Kiểm tra kỹ năng',
        uses: ['Nộp tệp minh chứng', 'Nhận xét', 'Chấm điểm'],
        text: 'Học viên tải lên bảng kiểm thực hành để giảng viên đánh giá trực tiếp.',
        href: '/certification-programs'
      },
      {
        title: 'Chứng nhận khoa phòng',
        uses: ['Chứng chỉ', 'Chữ ký đại diện'],
        text: 'Cấp chứng nhận hoàn thành đào tạo chuyên môn theo mẫu của bệnh viện.',
        href: '/certification-programs'
      },
      {
        title: 'Cập nhật phác đồ mới',
        uses: ['Bảng tin khoa', 'Thống kê xem bài'],
        text: 'Phổ biến hướng dẫn chuyên môn mới và kiểm tra tỷ lệ đã đọc hiểu.',
        href: '/analytics'
      }
    ]
  },
  {
    slug: 'it-services',
    title: 'Dịch vụ CNTT & Tích hợp',
    metaTitle: 'Đào tạo khách hàng và chứng nhận kỹ sư cho doanh nghiệp IT',
    meta: 'Triển khai học viện dùng chung cho đào tạo khách hàng và sát hạch đội ngũ kỹ sư.',
    bg: {
      src: 'https://images.unsplash.com/photo-1674483699209-25fb6d962119?auto=format&fit=crop&w=2200&q=72',
      alt: 'Kỹ sư hệ thống làm việc trước nhiều màn hình'
    },
    stats: [
      { value: '14+', label: 'loại câu hỏi' },
      { value: 'MCP', label: 'tạo khóa học AI' }
    ],
    note: 'Hướng dẫn đội ngũ khách hàng và sát hạch kỹ sư nội bộ trên một nền tảng.',
    heroLines: ['Đào tạo khách hàng', 'và kỹ sư', 'trên một học viện'],
    side: 'Dành cho MSP và đơn vị tư vấn IT',
    ia: {
      leftImg: { src: 'images/plugin-pick.jpg', alt: 'Tích hợp hệ thống kỹ thuật' },
      leftText: 'Kết nối dữ liệu học tập về hệ thống quản lý dự án và CRM.',
      statement:
        'Mỗi dự án triển khai có cohort riêng cho khách hàng, song song với lộ trình thi chứng chỉ cho kỹ sư nội bộ.',
      rightLabel: 'MSP & Đơn vị tư vấn CNTT',
      rightImg: {
        src: 'https://images.unsplash.com/photo-1682559736721-c2e77ff4c650?auto=format&fit=crop&w=700&q=72',
        alt: 'Hạ tầng máy chủ mạng'
      }
    },
    inHead: 'Cách đội ngũ IT dùng ClassroomHub',
    rows: [
      {
        title: 'Bàn giao khách hàng',
        uses: ['Cohort riêng', 'Buổi live', 'Điểm danh'],
        text: 'Mỗi khách hàng doanh nghiệp có không gian đào tạo và báo cáo tiến độ riêng.',
        href: '/cohort-training'
      },
      {
        title: 'Sát hạch kỹ sư',
        uses: ['Đề thi', 'Điểm đạt', 'Gia hạn'],
        text: 'Đánh giá năng lực định kỳ và cấp chứng chỉ chuyên môn theo công nghệ.',
        href: '/certification-programs'
      },
      {
        title: 'Tự động hóa API',
        uses: ['Webhooks', 'REST API'],
        text: 'Đồng bộ kết quả hoàn thành vào hệ thống ticket hoặc CRM qua webhook.',
        href: '/automation'
      },
      {
        title: 'Biên soạn qua MCP',
        uses: ['MCP', 'Claude', 'Cursor'],
        text: 'Chuyển tài liệu kiến trúc thành khóa học hướng dẫn vận hành qua MCP.',
        href: '/ai-agents'
      }
    ]
  },
  {
    slug: 'manufacturing',
    title: 'Sản xuất & Nhà máy',
    metaTitle: 'Đào tạo an toàn lao động phù hợp từng ca sản xuất',
    meta: 'Bài học ngắn gọn song ngữ kèm kiểm tra thực hành và theo dõi tuân thủ toàn nhà máy.',
    bg: {
      src: 'https://images.unsplash.com/photo-1689752814484-5f46c5aafbb1?auto=format&fit=crop&w=2200&q=72',
      alt: 'Kỹ thuật viên trong nhà xưởng hiện đại'
    },
    stats: [
      { value: 'VI / EN', label: 'ngôn ngữ học tập' },
      { value: '12 tháng', label: 'gia hạn an toàn' }
    ],
    note: 'Bài học an toàn 5 phút giữa ca làm việc kèm sổ theo dõi tuân thủ theo phân xưởng.',
    heroLines: ['Huấn luyện an toàn', 'phù hợp', 'từng ca kíp'],
    side: 'Dành cho nhà máy, kho vận và đội hiện trường',
    ia: {
      leftImg: { src: 'images/plugin-publish.jpg', alt: 'Quy trình hướng dẫn an toàn' },
      leftText: 'Triển khai quy trình an toàn đồng nhất cho nhiều nhà xưởng.',
      statement:
        'Công nhân vận hành học nhanh trên điện thoại, tải lên ảnh hoặc video kiểm tra thao tác và quản lý nắm ngay trạng thái an toàn.',
      rightLabel: 'Nhà máy & Đội hiện trường',
      rightImg: {
        src: 'https://images.unsplash.com/photo-1717386255773-1e3037c81788?auto=format&fit=crop&w=700&q=72',
        alt: 'Dây chuyền thiết bị công nghiệp'
      }
    },
    inHead: 'Cách nhà máy dùng ClassroomHub',
    rows: [
      {
        title: 'An toàn bắt buộc',
        uses: ['Hạn hoàn thành', 'Gia hạn năm', 'Báo cáo'],
        text: 'Theo dõi sát chứng nhận an toàn lao động theo từng tổ sản xuất.',
        href: '/compliance-training'
      },
      {
        title: 'Minh chứng thực hành',
        uses: ['Tải ảnh & video', 'Chấm đạt'],
        text: 'Quản đốc kiểm tra hình ảnh thao tác thiết bị ngay trên hệ thống.',
        href: '/certification-programs'
      },
      {
        title: 'Nội dung song ngữ',
        uses: ['Tiếng Việt & Tiếng Anh', 'Đa ngôn ngữ'],
        text: 'Phục vụ đồng thời công nhân trong nước và chuyên gia nước ngoài.',
        href: '/customer-education'
      },
      {
        title: 'Thông báo đổi ca',
        uses: ['Bảng tin', 'Thông báo nhanh'],
        text: 'Cập nhật quy trình vận hành mới nhất cho cả ca ngày lẫn ca đêm.',
        href: '/cohort-training'
      }
    ]
  },
  {
    slug: 'public-sector',
    title: 'Khu vực Công & Cơ quan',
    metaTitle: 'Đào tạo quy định nội bộ minh bạch cho từng phòng ban',
    meta: 'Phổ biến quy chế trên quy mô lớn với đăng nhập SSO và báo cáo trích xuất rõ ràng.',
    bg: {
      src: 'https://images.unsplash.com/photo-1791106702115-2047f1b42ab2?auto=format&fit=crop&w=2200&q=72',
      alt: 'Hội trường cơ quan hành chính'
    },
    stats: [
      { value: '8', label: 'trạng thái theo dõi' },
      { value: '4', label: 'định dạng xuất' }
    ],
    note: 'Triển khai tập huấn toàn đơn vị, theo dõi theo phòng ban và xuất báo cáo nhanh.',
    heroLines: ['Tập huấn quy chế', 'minh bạch tiến độ', 'từng phòng ban'],
    side: 'Dành cho cơ quan và tổ chức hành chính',
    ia: {
      leftImg: { src: 'images/hero-boardroom.jpg', alt: 'Tổng hợp tiến độ phòng ban' },
      leftText: 'Phân nhóm theo đơn vị trực thuộc kèm mốc thời gian rõ ràng.',
      statement:
        'Loại bỏ việc thu thập file điểm danh thủ công: gán khóa tập huấn theo đơn vị và xuất báo cáo hoàn thành bất cứ lúc nào.',
      rightLabel: 'Cơ quan & Tổ chức công',
      rightImg: {
        src: 'https://images.unsplash.com/photo-1494476105528-620b211f568d?auto=format&fit=crop&w=700&q=72',
        alt: 'Không gian hội trường hành chính'
      }
    },
    inHead: 'Cách tổ chức công dùng ClassroomHub',
    rows: [
      {
        title: 'Theo dõi tuân thủ',
        uses: ['Trạng thái chi tiết', 'Miễn trừ', 'Xuất file'],
        text: 'Thống kê người đã hoàn thành, đang học hoặc chưa bắt đầu.',
        href: '/compliance-training'
      },
      {
        title: 'Đăng nhập & Phân quyền',
        uses: ['SSO', 'Khóa đăng ký ngoài', 'Vai trò'],
        text: 'Kết nối Okta, Google Workspace và khóa đăng ký tự do.',
        href: '/integrations'
      },
      {
        title: 'Nhập danh sách CSV',
        uses: ['Nhập CSV', 'Cohort phòng ban', 'Nhắc hạn'],
        text: 'Đưa danh sách cán bộ từ CSV vào từng lớp đơn vị chỉ trong một bước.',
        href: '/cohort-training'
      },
      {
        title: 'Giải đáp quy định',
        uses: ['Bảng tin', 'Bình luận'],
        text: 'Tập trung câu hỏi về quy trình mới tại một nơi để mọi người cùng xem.',
        href: '/cohort-training'
      }
    ]
  },
  {
    slug: 'retail',
    title: 'Bán lẻ & Chuỗi cửa hàng',
    metaTitle: 'Đào tạo nhân viên cửa hàng sẵn sàng ngay trong tuần đầu',
    meta: 'Bài học ngắn gọn về sản phẩm và dịch vụ cho nhân sự tại quầy và chuỗi chi nhánh.',
    bg: {
      src: 'https://images.unsplash.com/photo-1584957109774-c9b6d1ba9d4b?auto=format&fit=crop&w=2200&q=72',
      alt: 'Nhân viên bán lẻ kiểm tra hàng hóa'
    },
    stats: [
      { value: 'Mobile', label: 'học mọi lúc' },
      { value: '14+', label: 'loại câu hỏi' }
    ],
    note: 'Kiến thức sản phẩm và quy trình phục vụ chia nhỏ cho nhân viên cửa hàng.',
    heroLines: ['Nhân sự mới', 'sẵn sàng bán hàng', 'ngay tuần đầu'],
    side: 'Dành cho chuỗi cửa hàng và nhượng quyền',
    ia: {
      leftImg: { src: 'images/plugin-style.jpg', alt: 'Chuẩn hóa đào tạo chuỗi cửa hàng' },
      leftText: 'Quản lý cửa hàng nắm ngay nhân sự nào đã đạt chuẩn.',
      statement:
        'Đồng bộ tiêu chuẩn phục vụ và kiến thức bộ sưu tập mới tới từng chi nhánh mà không cần tập trung toàn bộ nhân viên.',
      rightLabel: 'Chuỗi cửa hàng & Nhượng quyền',
      rightImg: {
        src: 'https://images.unsplash.com/photo-1696208732970-5744331c9fdf?auto=format&fit=crop&w=700&q=72',
        alt: 'Trung tâm thương mại hiện đại'
      }
    },
    inHead: 'Cách chuỗi bán lẻ dùng ClassroomHub',
    rows: [
      {
        title: 'Onboarding tuần đầu',
        uses: ['Cohort cửa hàng', 'Mục tiêu 5 ngày', 'Nhắc lịch'],
        text: 'Giúp nhân viên mới nắm quy trình thu ngân, đổi trả và tư vấn trong tuần đầu.',
        href: '/cohort-training'
      },
      {
        title: 'Kiến thức sản phẩm',
        uses: ['Soạn thảo AI', 'Video ngắn', 'Trắc nghiệm'],
        text: 'Biến catalogue sản phẩm thành bài kiểm tra nhanh chỉ trong vài phút.',
        href: '/ai-agents'
      },
      {
        title: 'Chứng nhận nhân viên',
        uses: ['Chứng chỉ', 'Điểm chuẩn'],
        text: 'Ghi nhận hoàn thành khóa đào tạo trước khi trực ca độc lập.',
        href: '/certification-programs'
      },
      {
        title: 'Ra mắt bộ sưu tập mới',
        uses: ['Thông báo', 'Bảng tin chi nhánh'],
        text: 'Gửi video hướng dẫn bán hàng mới đồng loạt tới mọi cửa hàng.',
        href: '/cohort-training'
      }
    ]
  },
  {
    slug: 'software',
    title: 'Phần mềm & SaaS',
    metaTitle: 'Học viện đào tạo khách hàng cho công ty phần mềm SaaS',
    meta: 'Khóa học onboarding sản phẩm, gia sư AI và chứng chỉ người dùng trên tên miền riêng.',
    bg: {
      src: 'images/ind-software-building.jpg',
      alt: 'Văn phòng công ty công nghệ',
      objectPosition: '62% 50%'
    },
    stats: [
      { value: 'MCP', label: 'tích hợp AI' },
      { value: 'API', label: 'đồng bộ CRM' }
    ],
    note: 'Học viện onboarding, lộ trình chuyên sâu và chứng chỉ mang thương hiệu của bạn.',
    heroLines: ['Giúp khách hàng', 'làm chủ phần mềm', 'nhanh gấp đôi'],
    side: 'Dành cho đội ngũ sản phẩm & SaaS',
    ia: {
      leftImg: { src: 'images/onboarding.jpg', alt: 'Học viện đào tạo khách hàng SaaS' },
      leftText: 'Đồng bộ tiến độ khóa học về sản phẩm và CRM.',
      statement:
        'Tài liệu hướng dẫn chỉ giải thích từng nút bấm; khóa học dẫn dắt khách hàng mới đi trọn quy trình đến khi tạo ra giá trị thật.',
      rightLabel: 'Đội ngũ Phần mềm & SaaS',
      rightImg: {
        src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=72',
        alt: 'Nhóm phát triển phần mềm phối hợp làm việc'
      }
    },
    inHead: 'Cách công ty phần mềm dùng ClassroomHub',
    rows: [
      {
        title: 'Onboarding tự động',
        uses: ['Tạo khóa bằng AI', 'Trắc nghiệm', 'Mẫu khóa học'],
        text: 'Chuyển tài liệu cài đặt thành bài học tương tác để khách tự thiết lập.',
        href: '/customer-education'
      },
      {
        title: 'Đăng nhập từ trong app',
        uses: ['Token SSO', 'Tên miền riêng', 'Thương hiệu'],
        text: 'Mở thẳng học viện từ thanh menu ứng dụng mà không cần đăng nhập lại.',
        href: '/branded-academies'
      },
      {
        title: 'Chứng nhận người dùng',
        uses: ['Đề thi', 'Chứng chỉ QR', 'Thống kê'],
        text: 'Cấp chứng chỉ chuyên viên cho khách hàng và đối tác triển khai.',
        href: '/certification-programs'
      },
      {
        title: 'Cập nhật theo phiên bản',
        uses: ['MCP Server', 'Webhooks', 'REST API'],
        text: 'Dùng AI qua MCP để cập nhật giáo trình mỗi khi phát hành tính năng mới.',
        href: '/ai-agents'
      }
    ]
  }
];

export const INDUSTRY_SLUGS = INDUSTRIES_EN.map((item) => item.slug) as readonly string[];
export type IndustrySlug = (typeof INDUSTRY_SLUGS)[number];

export function getIndustry(slug: string, locale: Locale | string = 'vi'): Industry | undefined {
  const list = locale === 'en' ? INDUSTRIES_EN : INDUSTRIES_VI;
  return list.find((item) => item.slug === slug);
}
