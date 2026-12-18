import type { Locale } from '$lib/i18n';

export interface UseCaseCard {
  title: string;
  desc: string;
  ill: string;
}

export interface UseCase {
  slug: string;
  tab: string;
  heroTitle: string;
  heroEm: string;
  heroSub: string;
  bg: string;
  kgHead: string;
  kgSub: string;
  kgCards: UseCaseCard[];
  fcCards: Array<{ title: string; desc: string; pill: string; image: string; features: string[] }>;
}

function avatarDataUri(initials: string, bg: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="20" fill="${bg}"/><text x="20" y="24" text-anchor="middle" font-family="Geist,system-ui,sans-serif" font-size="14" font-weight="600" fill="#fff">${initials}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const AV_1 = avatarDataUri('MA', '#0542cc');
const AV_2 = avatarDataUri('HH', '#0f8a5f');
const AV_3 = avatarDataUri('TL', '#6d28d9');
const AV_4 = avatarDataUri('KN', '#d97706');

const USE_CASES_EN: UseCase[] = [
  {
    slug: 'customer-education',
    tab: 'Customer education',
    heroTitle: 'Help customers get more',
    heroEm: 'from your product',
    heroSub:
      'Self-serve courses, guides and certifications on your own domain. Customers find answers in your courses, or ask the AI tutor.',
    bg: 'https://images.unsplash.com/photo-1758685848208-e108b6af94cc?auto=format&fit=crop&w=1600&q=72',
    kgHead: 'Run your customer academy',
    kgSub: 'Your own site for customer courses, with the tools to see who visits, enrolls and finishes.',
    kgCards: [
      {
        title: 'Your domain and brand',
        desc: 'Run the academy on your own web address, with your logo, colors and sign-in page.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-brand"><div class="url"><svg viewBox="0 0 16 16"><rect x="3" y="7" width="10" height="7" rx="1.6"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>learn.acme.vn</div><div class="page"><div><i></i>Acme Academy</div><span></span><span></span><em>Start learning</em></div><div class="g-swatch" data-swatch=".kg-ill"><div class="sw"><button type="button" data-c="#0542cc" style="--c:#0542cc" aria-label="Color #0542cc"></button><button type="button" data-c="#0f8a5f" style="--c:#0f8a5f" aria-label="Color #0f8a5f"></button><button type="button" data-c="#e0561b" style="--c:#e0561b" aria-label="Color #e0561b"></button><button type="button" data-c="#7c3aed" style="--c:#7c3aed" aria-label="Color #7c3aed"></button></div></div></div></div>`
      },
      {
        title: 'Courses inside your help center',
        desc: 'Embed the catalog on your site or share a hosted link in Notion or Confluence.',
        ill: `<div class="kg-ill il-rings" aria-hidden="true"><div class="il-apps"><span class="il-app"><img src="/home/images/tools/notion.svg" alt=""></span><span class="il-app brand"><img src="/logo.svg" alt=""></span><span class="il-app"><img src="/home/images/tools/confluence.svg" alt=""></span></div></div>`
      },
      {
        title: 'Help while they learn',
        desc: 'The AI tutor answers from your lessons and guides learners when they get stuck.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-chat"><div class="q"><img src="${AV_2}" alt="">How do I export my report?</div><div class="a">Open Reports and click Export. Lesson 3 walks through every column.</div><div class="in-box">Ask a question…<i>↑</i></div></div></div>`
      },
      {
        title: 'Multiple branded academies',
        desc: 'Run dedicated portals for each audience, brand or region from one account.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-pricing il-academy"><div class="pp-stack"><div class="pp on"><b>Acme Academy</b><small>learn.acme.vn</small><ul><li>Getting started</li><li>Admin basics</li><li>Reporting 101</li></ul></div><div class="pp"><b>Acme Partners</b><small>partners.acme.vn</small><ul><li>Sales certification</li><li>Implementation track</li><li>Co-selling basics</li></ul></div><div class="pp"><b>Acme Internal</b><small>team.acme.vn</small><ul><li>New hire onboarding</li><li>Product updates</li><li>Support playbooks</li></ul></div></div><div class="il-chips" data-cycle="1700"><span class="on">Customers</span><span>Partners</span><span>Teams</span></div></div></div>`
      },
      {
        title: 'See where learners come from',
        desc: 'Marketing analytics tracks landing views, enrollments and top regions.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-bars"><b>Landing views<span>Last 90 days</span></b><div><i style="--h:30;--i:0" class=""></i><i style="--h:38;--i:1" class=""></i><i style="--h:34;--i:2" class=""></i><i style="--h:50;--i:3" class=""></i><i style="--h:46;--i:4" class=""></i><i style="--h:58;--i:5" class=""></i><i style="--h:54;--i:6" class=""></i><i style="--h:82;--i:7" class="hi"></i></div></div></div>`
      },
      {
        title: 'Bilingual & multi-language',
        desc: 'Deliver Vietnamese and international lessons from the same structure.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-lang" data-cycle="900"><span class="on">Tiếng Việt</span><span class="">English</span><span class="">Français</span><span class="">Español</span><span class="">Deutsch</span><span class="">Italiano</span></div></div>`
      }
    ],
    fcCards: [
      {
        title: 'Let customers learn on their own time.',
        desc: 'Publish self-paced courses with lessons, videos and quizzes. Open self-enrollment or keep selected courses invite-only.',
        pill: 'Self-serve',
        image: 'https://images.unsplash.com/photo-1515378960530-7c0da6231fb1?auto=format&fit=crop&w=1400&q=72',
        features: ['Self-paced', 'Self-enrollment', 'Invite links', 'Private courses']
      },
      {
        title: 'Give customers a place to help each other.',
        desc: 'Built-in community discussions let learners ask questions and get answers alongside lessons.',
        pill: 'Community',
        image: 'https://images.unsplash.com/photo-1609270460854-e8ea8c0b591f?auto=format&fit=crop&w=1400&q=72',
        features: ['Community Q&A', 'Course announcements', 'Cohort feeds']
      }
    ]
  },
  {
    slug: 'partner-training',
    tab: 'Partner training',
    heroTitle: 'Certify partners',
    heroEm: 'before they sell',
    heroSub:
      'Give resellers and implementation partners structured training and verified credentials before they represent your product.',
    bg: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=72',
    kgHead: 'Partner training in ClassroomHub',
    kgSub: 'Track who is certified and who needs follow-up inside your own branded academy.',
    kgCards: [
      {
        title: 'Partner cohorts',
        desc: 'Group partners by region or tier and set milestones for each cohort.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-cohort"><div class="row" style="--i:0"><img src="${AV_1}" alt=""><span>North Partner Tier</span><i class="bar" style="--w:100"></i></div><div class="row" style="--i:1"><img src="${AV_2}" alt=""><span>Central Resellers</span><i class="bar" style="--w:64"></i></div><div class="row" style="--i:2"><img src="${AV_3}" alt=""><span>South Integrators</span><i class="bar" style="--w:88"></i></div><div class="row" style="--i:3"><img src="${AV_4}" alt=""><span>New Agencies</span><i class="bar" style="--w:24"></i></div></div></div>`
      },
      {
        title: 'Certification paths',
        desc: 'Sequence prerequisite modules, graded exams and verifiable credentials.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-quiz"><b>Which plan includes single sign-on?</b><span class="">Basic</span><span class="">Early Adopter</span><span class="on">Enterprise</span></div><span class="il-score">Passed · 88%</span></div>`
      },
      {
        title: 'Sales readiness',
        desc: 'Verify completion and certification validity before authorizing partner deals.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-cert"><small>Certificate</small><b>Certified Implementer</b><p>Valid until 31 Dec 2027</p><i></i></div></div>`
      },
      {
        title: 'Bulk CSV onboarding',
        desc: 'Import partner teams from CSV, assign tracks and monitor group progress.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-pricing il-academy"><div class="pp-stack"><div class="pp on"><b>partners.csv</b><small>Import partner contacts</small><ul><li>Minh Anh · anh@partner.vn</li><li>Huy Hoàng · hoang@bright.vn</li><li>Thu Hà · ha@northgate.io</li></ul></div><div class="pp"><b>Assign tracks</b><small>Bulk course assignment</small><ul><li>12 learners selected</li><li>Partner onboarding</li><li>Solution certification</li></ul></div><div class="pp"><b>Cohort Q1</b><small>Learn together</small><ul><li>Milestones and deadlines</li><li>Cohort announcements</li><li>Shared progress report</li></ul></div></div><div class="il-chips" data-cycle="1700"><span class="on">CSV import</span><span>Assign</span><span>Cohort</span></div></div></div>`
      },
      {
        title: 'SSO & portal access',
        desc: 'Let partners sign in cleanly using Google Workspace, Okta or custom tokens.',
        ill: `<div class="kg-ill il-rings" aria-hidden="true"><div class="il-signin"><b>Partner Academy</b><div data-cycle="1500"><span class="on"><img src="/logo.svg" alt="">Open from partner portal</span><span class=""><img src="/home/images/tools/google.svg" alt="">Continue with Google</span><span class=""><img src="/home/images/tools/okta.svg" alt="">Continue with Okta</span></div></div></div>`
      },
      {
        title: 'API and webhooks',
        desc: 'Send certification completions back to your CRM or PRM automatically.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-bars"><b>Partners certified<span>This quarter</span></b><div><i style="--h:30;--i:0" class=""></i><i style="--h:42;--i:1" class=""></i><i style="--h:38;--i:2" class=""></i><i style="--h:55;--i:3" class=""></i><i style="--h:61;--i:4" class=""></i><i style="--h:58;--i:5" class=""></i><i style="--h:70;--i:6" class=""></i><i style="--h:74;--i:7" class="hi"></i></div></div></div>`
      }
    ],
    fcCards: [
      {
        title: 'Get a new partner up to speed in days.',
        desc: 'Deliver product essentials, technical setup and demo checklists in one clean path.',
        pill: 'Onboarding',
        image: 'https://images.unsplash.com/photo-1752159400890-d906038f1b35?auto=format&fit=crop&w=1400&q=72',
        features: ['Onboarding path', 'Technical exam', 'Partner cohorts']
      },
      {
        title: 'See issued certificates and overdue teams.',
        desc: 'Filter partner readiness at a glance and nudge incomplete accounts before renewal.',
        pill: 'Certified',
        image: 'https://images.unsplash.com/photo-1603201667230-bd139210db18?auto=format&fit=crop&w=1400&q=72',
        features: ['Certificate log', 'Renewal alerts', 'Cohort reports']
      }
    ]
  },
  {
    slug: 'cohort-training',
    tab: 'Cohort training',
    heroTitle: 'Teach a group',
    heroEm: 'on a schedule',
    heroSub:
      'Start a cohort together, set weekly goals and run live sessions. Follow every learner in a branded academy.',
    bg: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=72',
    kgHead: 'Run classes as a cohort',
    kgSub: 'Keep groups aligned on dates, attendance and outcomes.',
    kgCards: [
      {
        title: 'Cohorts with goals',
        desc: 'Set start dates, weekly milestones and reminders for each cohort.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-cohort"><div class="row" style="--i:0"><img src="${AV_1}" alt=""><span>Group A</span><i class="bar" style="--w:88"></i></div><div class="row" style="--i:1"><img src="${AV_2}" alt=""><span>Group B</span><i class="bar" style="--w:61"></i></div><div class="row" style="--i:2"><img src="${AV_3}" alt=""><span>Group C</span><i class="bar" style="--w:42"></i></div><div class="row" style="--i:3"><img src="${AV_4}" alt=""><span>Group D</span><i class="bar" style="--w:15"></i></div></div></div>`
      },
      {
        title: 'Live sessions',
        desc: 'Schedule live classes and record attendance in the same workspace.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-goal"><div class="card"><b>Finish Week 2</b><small>Due Friday</small><div class="track"></div></div><div class="rem" data-cycle="1400"><span class="on">7 days before</span><span class="">3 days before</span><span class="">1 day before</span></div></div></div>`
      },
      {
        title: 'Automated reminders',
        desc: 'Notify learners automatically before deadlines so completion rates stay high.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-mail" style="position:absolute;inset:0"><i style="--x:18%"></i><i style="--x:38%"></i><i style="--x:62%"></i><i style="--x:82%"></i><span style="--x:18%;--y:0px;--t:7s;--dl:0s"><svg viewBox="0 0 24 24"><path d="M3 9l9-6 9 6v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zm2 .9V18h14V9.9l-7 4.7z"/></svg></span><span style="--x:38%;--y:0px;--t:8s;--dl:-3s"><svg viewBox="0 0 24 24"><path d="M3 9l9-6 9 6v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zm2 .9V18h14V9.9l-7 4.7z"/></svg></span><span style="--x:62%;--y:0px;--t:6.5s;--dl:-1.5s"><svg viewBox="0 0 24 24"><path d="M3 9l9-6 9 6v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zm2 .9V18h14V9.9l-7 4.7z"/></svg></span></div></div>`
      },
      {
        title: 'Progress by cohort',
        desc: 'Spot who is on pace, who needs help and who has completed every module.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-chat"><div class="q"><img src="${AV_2}" alt="">When is the next live class?</div><div class="a">Thursday at 20:00 ICT. Join directly from Lesson 4.</div><div class="in-box">Ask a question…<i>↑</i></div></div></div>`
      },
      {
        title: 'Certificates for cohorts',
        desc: 'Issue branded graduation certificates automatically on completion.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-bars"><b>Average progress<span>Cohort Q4</span></b><div><i style="--h:20;--i:0" class=""></i><i style="--h:32;--i:1" class=""></i><i style="--h:41;--i:2" class=""></i><i style="--h:48;--i:3" class=""></i><i style="--h:55;--i:4" class=""></i><i style="--h:60;--i:5" class=""></i><i style="--h:66;--i:6" class=""></i><i style="--h:72;--i:7" class="hi"></i></div></div></div>`
      },
      {
        title: 'Re-run cohorts',
        desc: 'Create a new cohort in seconds and link existing or cloned courses with updated dates.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-lang" data-cycle="900"><span class="on">Tiếng Việt</span><span class="">English</span><span class="">Français</span><span class="">Español</span><span class="">Deutsch</span></div></div>`
      }
    ],
    fcCards: [
      {
        title: 'Mix live classes with self-paced lessons.',
        desc: 'Combine live sessions with recorded catch-up lessons so learners never fall behind.',
        pill: 'Live + self-paced',
        image: 'https://images.unsplash.com/photo-1588873281272-14886ba1f737?auto=format&fit=crop&w=1400&q=72',
        features: ['Live sessions', 'Attendance logs', 'Self-paced catch-up']
      },
      {
        title: 'Give each cohort a place to discuss.',
        desc: 'Keep class announcements, homework threads and peer answers organized per group.',
        pill: 'Cohort feed',
        image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=72',
        features: ['Announcements', 'Q&A', 'Peer discussion']
      }
    ]
  },
  {
    slug: 'certification-programs',
    tab: 'Certification programs',
    heroTitle: 'Turn training',
    heroEm: 'into a credential',
    heroSub:
      'Run timed exams with randomized question order and issue verifiable certificates with expiry dates and renewals.',
    bg: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1600&q=72',
    kgHead: 'Certification in ClassroomHub',
    kgSub: 'Build rigorous exams, set pass marks and publish verifiable credentials.',
    kgCards: [
      {
        title: 'Exams with pass marks',
        desc: 'Configure passing percentages, timers and question randomization per attempt.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-quiz"><b>Where do you configure a pass mark?</b><span class="">Billing</span><span class="on">Exam settings</span><span class="">Reports</span></div><span class="il-score">Passed · 92%</span></div>`
      },
      {
        title: 'Verifiable certificates',
        desc: 'Every issued certificate includes a unique ID, QR lookup and expiry status.',
        ill: `<div class="kg-ill il-rings" aria-hidden="true"><div class="il-cert"><small>Certification</small><b>Product Specialist</b><p>Acme Academy · 2026</p><i></i></div></div>`
      },
      {
        title: 'Scheduled renewals',
        desc: 'Trigger renewal notifications before credentials expire each year.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-goal"><div class="card"><b>Renew certification</b><small>Due 30 June</small><div class="track"></div></div><div class="rem" data-cycle="1400"><span class="on">7 days before</span><span class="">3 days before</span><span class="">1 day before</span></div></div></div>`
      },
      {
        title: 'Instructor grading review',
        desc: 'Combine auto-graded items with manual review for practical or essay answers.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-cohort"><div class="row" style="--i:0"><img src="${AV_1}" alt=""><span>Minh Anh</span><i class="bar" style="--w:100"></i></div><div class="row" style="--i:1"><img src="${AV_2}" alt=""><span>Huy Hoàng</span><i class="bar" style="--w:72"></i></div><div class="row" style="--i:2"><img src="${AV_3}" alt=""><span>Thu Hà</span><i class="bar" style="--w:90"></i></div><div class="row" style="--i:3"><img src="${AV_4}" alt=""><span>Khánh Nam</span><i class="bar" style="--w:35"></i></div></div></div>`
      },
      {
        title: 'Question analytics',
        desc: 'Inspect pass rates, retake attempts and hardest questions across cohorts.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-bars"><b>Pass rate<span>Last 6 months</span></b><div><i style="--h:58;--i:0" class=""></i><i style="--h:62;--i:1" class=""></i><i style="--h:60;--i:2" class=""></i><i style="--h:68;--i:3" class=""></i><i style="--h:71;--i:4" class=""></i><i style="--h:70;--i:5" class=""></i><i style="--h:73;--i:6" class=""></i><i style="--h:74;--i:7" class="hi"></i></div></div></div>`
      },
      {
        title: 'Shareable credentials',
        desc: 'Learners download print-ready PDFs or share verification links directly.',
        ill: `<div class="kg-ill il-rings" aria-hidden="true"><div class="il-cert"><small>Verified certificate</small><b>Product Specialist</b><p>Awarded to Minh Anh · Acme Academy</p><i></i></div></div>`
      }
    ],
    fcCards: [
      {
        title: 'From the final exam to a verifiable credential.',
        desc: 'Combine timed exam rules, passing scores and branded certificates with custom signatories.',
        pill: 'Exam + certificate',
        image: 'https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&w=1400&q=72',
        features: ['Pass marks', 'Certificate designer', 'QR verification']
      },
      {
        title: 'Pinpoint where candidates get stuck.',
        desc: 'Review item difficulty, cohort pass rates and pending retake queues in real time.',
        pill: 'Results',
        image: 'https://images.unsplash.com/photo-1758873268695-1b55590e507a?auto=format&fit=crop&w=1400&q=72',
        features: ['Pass rate', 'Question analytics', 'Retake tracking']
      },
      {
        title: 'Manage annual recertification cleanly.',
        desc: 'Set expiration intervals, automated reminders and versioned renewal assessments.',
        pill: 'Renewal',
        image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1400&q=72',
        features: ['Expiry dates', 'Renewal reminders', 'Audit ledger']
      }
    ]
  }
];

const USE_CASES_VI: UseCase[] = [
  {
    slug: 'customer-education',
    tab: 'Đào tạo khách hàng',
    heroTitle: 'Giúp khách hàng khai thác tối đa',
    heroEm: 'giá trị sản phẩm',
    heroSub:
      'Khóa học tự học, hướng dẫn thực hành và chứng chỉ trên tên miền riêng. Khách hàng tìm đúng câu trả lời trong bài giảng hoặc hỏi gia sư AI.',
    bg: 'https://images.unsplash.com/photo-1758685848208-e108b6af94cc?auto=format&fit=crop&w=1600&q=72',
    kgHead: 'Vận hành học viện khách hàng',
    kgSub: 'Website học viện mang thương hiệu riêng, đo lường từ lượt truy cập đến tỷ lệ hoàn thành.',
    kgCards: [
      {
        title: 'Tên miền và thương hiệu riêng',
        desc: 'Chạy học viện trên địa chỉ web của doanh nghiệp cùng logo, bảng màu và trang đăng nhập riêng.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-brand"><div class="url"><svg viewBox="0 0 16 16"><rect x="3" y="7" width="10" height="7" rx="1.6"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>learn.acme.vn</div><div class="page"><div><i></i>Học viện Acme</div><span></span><span></span><em>Bắt đầu học</em></div><div class="g-swatch" data-swatch=".kg-ill"><div class="sw"><button type="button" data-c="#0542cc" style="--c:#0542cc" aria-label="Color #0542cc"></button><button type="button" data-c="#0f8a5f" style="--c:#0f8a5f" aria-label="Color #0f8a5f"></button><button type="button" data-c="#e0561b" style="--c:#e0561b" aria-label="Color #e0561b"></button><button type="button" data-c="#7c3aed" style="--c:#7c3aed" aria-label="Color #7c3aed"></button></div></div></div></div>`
      },
      {
        title: 'Gắn khóa học vào trung tâm trợ giúp',
        desc: 'Nhúng danh mục khóa học lên website hoặc chia sẻ trực tiếp trong Notion, Confluence.',
        ill: `<div class="kg-ill il-rings" aria-hidden="true"><div class="il-apps"><span class="il-app"><img src="/home/images/tools/notion.svg" alt=""></span><span class="il-app brand"><img src="/logo.svg" alt=""></span><span class="il-app"><img src="/home/images/tools/confluence.svg" alt=""></span></div></div>`
      },
      {
        title: 'Gia sư AI hỗ trợ ngay trong bài học',
        desc: 'AI trả lời bám sát nội dung bài giảng và định hướng học viên đúng quy trình.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-chat"><div class="q"><img src="${AV_2}" alt="">Làm sao để xuất báo cáo?</div><div class="a">Mở mục Báo cáo và bấm Xuất file. Bài học số 3 hướng dẫn chi tiết từng cột.</div><div class="in-box">Đặt câu hỏi…<i>↑</i></div></div></div>`
      },
      {
        title: 'Quản lý nhiều học viện',
        desc: 'Tách cổng học tập cho khách hàng, đối tác và nhân sự từ cùng một tài khoản quản trị.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-pricing il-academy"><div class="pp-stack"><div class="pp on"><b>Học viện Khách hàng</b><small>learn.acme.vn</small><ul><li>Khởi đầu nhanh</li><li>Thiết lập quản trị</li><li>Báo cáo căn bản</li></ul></div><div class="pp"><b>Cổng Đối tác</b><small>partners.acme.vn</small><ul><li>Chứng chỉ tư vấn</li><li>Quy trình triển khai</li><li>Phối hợp bán hàng</li></ul></div><div class="pp"><b>Đào tạo Nội bộ</b><small>team.acme.vn</small><ul><li>Hội nhập nhân sự mới</li><li>Cập nhật tính năng</li><li>Quy trình hỗ trợ</li></ul></div></div><div class="il-chips" data-cycle="1700"><span class="on">Khách hàng</span><span>Đối tác</span><span>Nội bộ</span></div></div></div>`
      },
      {
        title: 'Đo lường nguồn học viên',
        desc: 'Phân tích marketing ghi nhận lượt xem trang đích, lượt đăng ký và khu vực nổi bật.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-bars"><b>Lượt xem trang đích<span>90 ngày qua</span></b><div><i style="--h:30;--i:0" class=""></i><i style="--h:38;--i:1" class=""></i><i style="--h:34;--i:2" class=""></i><i style="--h:50;--i:3" class=""></i><i style="--h:46;--i:4" class=""></i><i style="--h:58;--i:5" class=""></i><i style="--h:54;--i:6" class=""></i><i style="--h:82;--i:7" class="hi"></i></div></div></div>`
      },
      {
        title: 'Hỗ trợ song ngữ & đa ngôn ngữ',
        desc: 'Biên soạn giáo trình Tiếng Việt và Tiếng Anh trên cùng cấu trúc khóa học.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-lang" data-cycle="900"><span class="on">Tiếng Việt</span><span class="">English</span><span class="">Français</span><span class="">Español</span><span class="">Deutsch</span><span class="">Italiano</span></div></div>`
      }
    ],
    fcCards: [
      {
        title: 'Để khách hàng chủ động học theo lịch trình riêng.',
        desc: 'Xuất bản khóa học kèm bài giảng, video và trắc nghiệm. Cho phép tự đăng ký hoặc giới hạn qua link mời.',
        pill: 'Tự học chủ động',
        image: 'https://images.unsplash.com/photo-1515378960530-7c0da6231fb1?auto=format&fit=crop&w=1400&q=72',
        features: ['Học mọi lúc', 'Tự ghi danh', 'Link mời riêng', 'Khóa học nội bộ']
      },
      {
        title: 'Không gian cộng đồng để học viên trao đổi.',
        desc: 'Diễn đàn ngay trong học viện giúp học viên hỏi đáp và để đội ngũ chuyên môn giải đáp tập trung.',
        pill: 'Cộng đồng',
        image: 'https://images.unsplash.com/photo-1609270460854-e8ea8c0b591f?auto=format&fit=crop&w=1400&q=72',
        features: ['Hỏi đáp cộng đồng', 'Thông báo khóa học', 'Thảo luận lớp']
      }
    ]
  },
  {
    slug: 'partner-training',
    tab: 'Đào tạo đối tác',
    heroTitle: 'Chuẩn hóa năng lực đối tác',
    heroEm: 'trước khi bán hàng',
    heroSub:
      'Trang bị kiến thức sản phẩm và quy trình triển khai cho đại lý, đơn vị tích hợp kèm chứng chỉ xác thực rõ ràng.',
    bg: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1600&q=72',
    kgHead: 'Đào tạo đối tác trên ClassroomHub',
    kgSub: 'Theo dõi đại lý nào đã đạt chứng chỉ và ai cần nhắc nhở ngay trên học viện riêng.',
    kgCards: [
      {
        title: 'Phân nhóm đối tác theo lớp',
        desc: 'Chia đối tác theo khu vực hoặc cấp đại lý với mốc hoàn thành riêng.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-cohort"><div class="row" style="--i:0"><img src="${AV_1}" alt=""><span>Đại lý Miền Bắc</span><i class="bar" style="--w:100"></i></div><div class="row" style="--i:1"><img src="${AV_2}" alt=""><span>Đại lý Miền Trung</span><i class="bar" style="--w:64"></i></div><div class="row" style="--i:2"><img src="${AV_3}" alt=""><span>Đối tác Miền Nam</span><i class="bar" style="--w:88"></i></div><div class="row" style="--i:3"><img src="${AV_4}" alt=""><span>Đối tác Mới</span><i class="bar" style="--w:24"></i></div></div></div>`
      },
      {
        title: 'Lộ trình thi lấy chứng chỉ',
        desc: 'Thiết lập điều kiện tiên quyết, điểm đạt và chứng chỉ khi hoàn tất.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-quiz"><b>Gói nào bao gồm đăng nhập SSO?</b><span class="">Cơ bản</span><span class="">Early Adopter</span><span class="on">Doanh nghiệp</span></div><span class="il-score">Đạt · 88%</span></div>`
      },
      {
        title: 'Đảm bảo sẵn sàng triển khai',
        desc: 'Kiểm chứng đối tác đã hoàn tất bài đánh giá trước khi tiếp nhận khách hàng.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-cert"><small>Chứng chỉ</small><b>Chuyên gia Triển khai</b><p>Hiệu lực đến 31/12/2027</p><i></i></div></div>`
      },
      {
        title: 'Nhập danh sách đối tác qua CSV',
        desc: 'Ghi danh hàng loạt từ tệp CSV, phân vào lớp và theo dõi tiến độ từng đội.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-pricing il-academy"><div class="pp-stack"><div class="pp on"><b>partners.csv</b><small>Nhập danh sách nhân sự</small><ul><li>Minh Anh · anh@partner.vn</li><li>Huy Hoàng · hoang@bright.vn</li><li>Thu Hà · ha@northgate.io</li></ul></div><div class="pp"><b>Gán lộ trình</b><small>Chọn học viên và khóa học</small><ul><li>Đã chọn 12 học viên</li><li>Onboarding đối tác</li><li>Chứng chỉ sản phẩm</li></ul></div><div class="pp"><b>Nhóm Quý 1</b><small>Cùng học theo lộ trình</small><ul><li>Mục tiêu theo tuần</li><li>Bảng tin thông báo</li><li>Theo dõi tiến độ chung</li></ul></div></div><div class="il-chips" data-cycle="1700"><span class="on">Nhập CSV</span><span>Gán khóa</span><span>Lớp Cohort</span></div></div></div>`
      },
      {
        title: 'Đăng nhập từ cổng đối tác',
        desc: 'Hỗ trợ đăng nhập qua Google Workspace, Okta hoặc token từ cổng nội bộ.',
        ill: `<div class="kg-ill il-rings" aria-hidden="true"><div class="il-signin"><b>Cổng Đối tác</b><div data-cycle="1500"><span class="on"><img src="/logo.svg" alt="">Mở từ cổng đối tác</span><span class=""><img src="/home/images/tools/google.svg" alt="">Tiếp tục với Google</span><span class=""><img src="/home/images/tools/okta.svg" alt="">Tiếp tục với Okta</span></div></div></div>`
      },
      {
        title: 'Đồng bộ API & Webhook',
        desc: 'Đẩy kết quả đạt chứng chỉ trực tiếp về CRM hoặc hệ thống đối tác.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-bars"><b>Đối tác đạt chứng chỉ<span>Quý hiện tại</span></b><div><i style="--h:30;--i:0" class=""></i><i style="--h:42;--i:1" class=""></i><i style="--h:38;--i:2" class=""></i><i style="--h:55;--i:3" class=""></i><i style="--h:61;--i:4" class=""></i><i style="--h:58;--i:5" class=""></i><i style="--h:70;--i:6" class=""></i><i style="--h:74;--i:7" class="hi"></i></div></div></div>`
      }
    ],
    fcCards: [
      {
        title: 'Giúp đối tác mới nắm sản phẩm chỉ trong vài ngày.',
        desc: 'Đóng gói kiến thức nền tảng, kịch bản demo và hướng dẫn kỹ thuật thành lộ trình gọn gàng.',
        pill: 'Onboarding',
        image: 'https://images.unsplash.com/photo-1752159400890-d906038f1b35?auto=format&fit=crop&w=1400&q=72',
        features: ['Lộ trình chuẩn', 'Bài thi kỹ thuật', 'Lớp đối tác']
      },
      {
        title: 'Theo dõi chứng chỉ đã cấp và cảnh báo quá hạn.',
        desc: 'Dễ dàng kiểm tra trạng thái chứng nhận của từng đại lý để nhắc gia hạn kịp thời.',
        pill: 'Chứng nhận',
        image: 'https://images.unsplash.com/photo-1603201667230-bd139210db18?auto=format&fit=crop&w=1400&q=72',
        features: ['Sổ chứng chỉ', 'Nhắc quá hạn', 'Báo cáo nhóm']
      }
    ]
  },
  {
    slug: 'cohort-training',
    tab: 'Đào tạo theo lớp Cohort',
    heroTitle: 'Giảng dạy theo nhóm',
    heroEm: 'đúng tiến độ đề ra',
    heroSub:
      'Mở khóa học theo đợt khai giảng, đặt mục tiêu từng tuần và dạy trực tuyến tập trung trên học viện mang thương hiệu riêng.',
    bg: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=72',
    kgHead: 'Tổ chức lớp học dạng Cohort',
    kgSub: 'Gắn kết học viên, giữ nhịp tiến độ và nhận diện sớm người cần hỗ trợ.',
    kgCards: [
      {
        title: 'Quản lý mục tiêu lớp học',
        desc: 'Đặt ngày bắt đầu, cột mốc từng tuần và nhắc việc tự động.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-cohort"><div class="row" style="--i:0"><img src="${AV_1}" alt=""><span>Nhóm A</span><i class="bar" style="--w:88"></i></div><div class="row" style="--i:1"><img src="${AV_2}" alt=""><span>Nhóm B</span><i class="bar" style="--w:61"></i></div><div class="row" style="--i:2"><img src="${AV_3}" alt=""><span>Nhóm C</span><i class="bar" style="--w:42"></i></div><div class="row" style="--i:3"><img src="${AV_4}" alt=""><span>Nhóm D</span><i class="bar" style="--w:15"></i></div></div></div>`
      },
      {
        title: 'Lớp học trực tuyến & điểm danh',
        desc: 'Lên lịch buổi live và ghi nhận điểm danh ngay trong bảng điều khiển.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-goal"><div class="card"><b>Hoàn thành Tuần 2</b><small>Hạn Thứ Sáu</small><div class="track"></div></div><div class="rem" data-cycle="1400"><span class="on">Trước 7 ngày</span><span class="">Trước 3 ngày</span><span class="">Trước 1 ngày</span></div></div></div>`
      },
      {
        title: 'Nhắc lịch tự động',
        desc: 'Email nhắc hạn giúp học viên duy trì đều đặn từ đầu đến cuối khóa.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-mail" style="position:absolute;inset:0"><i style="--x:18%"></i><i style="--x:38%"></i><i style="--x:62%"></i><i style="--x:82%"></i><span style="--x:18%;--y:0px;--t:7s;--dl:0s"><svg viewBox="0 0 24 24"><path d="M3 9l9-6 9 6v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zm2 .9V18h14V9.9l-7 4.7z"/></svg></span><span style="--x:38%;--y:0px;--t:8s;--dl:-3s"><svg viewBox="0 0 24 24"><path d="M3 9l9-6 9 6v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zm2 .9V18h14V9.9l-7 4.7z"/></svg></span><span style="--x:62%;--y:0px;--t:6.5s;--dl:-1.5s"><svg viewBox="0 0 24 24"><path d="M3 9l9-6 9 6v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zm2 .9V18h14V9.9l-7 4.7z"/></svg></span></div></div>`
      },
      {
        title: 'Theo dõi tiến độ lớp',
        desc: 'Xem ai đang theo kịp lộ trình, ai tụt nhịp và trả lời câu hỏi kịp thời.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-chat"><div class="q"><img src="${AV_2}" alt="">Buổi học tới vào lúc nào vậy?</div><div class="a">20:00 Thứ Năm tuần này. Link tham gia nằm trong Bài 4.</div><div class="in-box">Nhắn tin cho lớp…<i>↑</i></div></div></div>`
      },
      {
        title: 'Cấp chứng chỉ theo khóa',
        desc: 'Phát hành chứng chỉ cho học viên hoàn thành đúng tiêu chuẩn.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-bars"><b>Tiến độ trung bình<span>Khóa Q4</span></b><div><i style="--h:20;--i:0" class=""></i><i style="--h:32;--i:1" class=""></i><i style="--h:41;--i:2" class=""></i><i style="--h:48;--i:3" class=""></i><i style="--h:55;--i:4" class=""></i><i style="--h:60;--i:5" class=""></i><i style="--h:66;--i:6" class=""></i><i style="--h:72;--i:7" class="hi"></i></div></div></div>`
      },
      {
        title: 'Tạo đợt khai giảng mới nhanh chóng',
        desc: 'Tạo lớp cohort mới chỉ với vài thao tác và gắn các khóa học có sẵn hoặc đã nhân bản với ngày mới.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-lang" data-cycle="900"><span class="on">Tiếng Việt</span><span class="">English</span><span class="">Français</span><span class="">Español</span><span class="">Deutsch</span></div></div>`
      }
    ],
    fcCards: [
      {
        title: 'Kết hợp học trực tuyến và bài giảng tự học.',
        desc: 'Lưu bản ghi buổi học cùng tài liệu xem lại để học viên bận lịch vẫn theo kịp lớp.',
        pill: 'Trực tiếp + Tự học',
        image: 'https://images.unsplash.com/photo-1588873281272-14886ba1f737?auto=format&fit=crop&w=1400&q=72',
        features: ['Buổi học Live', 'Điểm danh lớp', 'Xem lại bài giảng']
      },
      {
        title: 'Trao đổi tập trung theo từng lớp.',
        desc: 'Bảng tin riêng của lớp giữ thông báo, bài tập và thảo luận gọn gàng thay vì trôi tin nhắn.',
        pill: 'Bảng tin lớp',
        image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1400&q=72',
        features: ['Thông báo lớp', 'Hỏi đáp bài tập', 'Thảo luận nhóm']
      }
    ]
  },
  {
    slug: 'certification-programs',
    tab: 'Chương trình thi & chứng chỉ',
    heroTitle: 'Biến khóa đào tạo',
    heroEm: 'thành chứng chỉ xác thực',
    heroSub:
      'Tổ chức kỳ thi với điểm đạt rõ ràng và cấp chứng chỉ có mã QR xác minh, thời hạn hiệu lực và nhắc gia hạn.',
    bg: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1600&q=72',
    kgHead: 'Thi & Cấp chứng chỉ trên ClassroomHub',
    kgSub: 'Thiết kế đề thi chuẩn hóa, cài đặt điểm đạt và quản lý vòng đời chứng chỉ.',
    kgCards: [
      {
        title: 'Bài thi có điểm đạt',
        desc: 'Tùy chỉnh điểm chuẩn vượt qua, thời lượng làm bài và đảo thứ tự câu hỏi.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-quiz"><b>Thiết lập điểm đạt kỳ thi ở đâu?</b><span class="">Thanh toán</span><span class="on">Cấu hình bài thi</span><span class="">Báo cáo</span></div><span class="il-score">Đạt · 92%</span></div>`
      },
      {
        title: 'Chứng chỉ xác thực công khai',
        desc: 'Mỗi chứng chỉ gắn mã định danh duy nhất, quét QR và ngày hết hạn.',
        ill: `<div class="kg-ill il-rings" aria-hidden="true"><div class="il-cert"><small>Chứng nhận</small><b>Chuyên viên Sản phẩm</b><p>Học viện Acme · 2026</p><i></i></div></div>`
      },
      {
        title: 'Chu kỳ tái cấp chứng chỉ',
        desc: 'Nhắc người học thi gia hạn trước khi chứng chỉ hết hiệu lực.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-goal"><div class="card"><b>Thi gia hạn chứng chỉ</b><small>Hạn 30/06</small><div class="track"></div></div><div class="rem" data-cycle="1400"><span class="on">Trước 7 ngày</span><span class="">Trước 3 ngày</span><span class="">Trước 1 ngày</span></div></div></div>`
      },
      {
        title: 'Chấm điểm kết hợp duyệt thủ công',
        desc: 'Kết hợp chấm tự động cho trắc nghiệm và duyệt thủ công với bài thi tự luận, nộp tệp.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-cohort"><div class="row" style="--i:0"><img src="${AV_1}" alt=""><span>Minh Anh</span><i class="bar" style="--w:100"></i></div><div class="row" style="--i:1"><img src="${AV_2}" alt=""><span>Huy Hoàng</span><i class="bar" style="--w:72"></i></div><div class="row" style="--i:2"><img src="${AV_3}" alt=""><span>Thu Hà</span><i class="bar" style="--w:90"></i></div><div class="row" style="--i:3"><img src="${AV_4}" alt=""><span>Khánh Nam</span><i class="bar" style="--w:35"></i></div></div></div>`
      },
      {
        title: 'Phân tích chất lượng đề thi',
        desc: 'Thống kê tỷ lệ đậu, số lượt thi lại và các câu hỏi thí sinh hay sai.',
        ill: `<div class="kg-ill" aria-hidden="true"><div class="il-bars"><b>Tỷ lệ đạt chuẩn<span>6 tháng qua</span></b><div><i style="--h:58;--i:0" class=""></i><i style="--h:62;--i:1" class=""></i><i style="--h:60;--i:2" class=""></i><i style="--h:68;--i:3" class=""></i><i style="--h:71;--i:4" class=""></i><i style="--h:70;--i:5" class=""></i><i style="--h:73;--i:6" class=""></i><i style="--h:74;--i:7" class="hi"></i></div></div></div>`
      },
      {
        title: 'Chia sẻ & tải bản PDF',
        desc: 'Người học tải chứng chỉ độ phân giải cao hoặc chia sẻ liên kết xác minh.',
        ill: `<div class="kg-ill il-rings" aria-hidden="true"><div class="il-cert"><small>Đã xác minh</small><b>Chuyên viên Sản phẩm</b><p>Cấp cho Minh Anh · Học viện Acme</p><i></i></div></div>`
      }
    ],
    fcCards: [
      {
        title: 'Từ bài thi cuối khóa đến chứng chỉ chuẩn hóa.',
        desc: 'Kết hợp kỳ thi có điểm sàn và mẫu chứng chỉ mang logo cùng chữ ký của đơn vị.',
        pill: 'Kỳ thi + Chứng chỉ',
        image: 'https://images.unsplash.com/photo-1589330694653-ded6df03f754?auto=format&fit=crop&w=1400&q=72',
        features: ['Điểm chuẩn vượt qua', 'Trình thiết kế chứng chỉ', 'Mã xác minh QR']
      },
      {
        title: 'Nắm rõ điểm yếu qua từng câu hỏi.',
        desc: 'Theo dõi tỷ lệ đỗ, phân bố điểm và danh sách học viên cần thi bổ sung.',
        pill: 'Kết quả',
        image: 'https://images.unsplash.com/photo-1758873268695-1b55590e507a?auto=format&fit=crop&w=1400&q=72',
        features: ['Tỷ lệ đạt', 'Thống kê câu hỏi', 'Theo dõi thi lại']
      },
      {
        title: 'Quản lý gia hạn định kỳ gọn gàng.',
        desc: 'Thiết lập thời hạn hiệu lực, email nhắc lịch và phiên bản đề thi cập nhật.',
        pill: 'Gia hạn',
        image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1400&q=72',
        features: ['Thời hạn hiệu lực', 'Nhắc gia hạn', 'Nhật ký cấp chứng chỉ']
      }
    ]
  }
];

export const USE_CASE_SLUGS = USE_CASES_EN.map((item) => item.slug) as readonly string[];
export type UseCaseSlug = (typeof USE_CASE_SLUGS)[number];

export function getUseCase(slug: string, locale: Locale | string = 'vi'): UseCase | undefined {
  const list = locale === 'en' ? USE_CASES_EN : USE_CASES_VI;
  return list.find((item) => item.slug === slug);
}
