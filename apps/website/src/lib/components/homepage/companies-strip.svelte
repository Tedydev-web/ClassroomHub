<script lang="ts">
  import { page } from '$app/state';
  import { DEFAULT_LOCALE, t, type Locale } from '$lib/i18n';
  import Award from '@lucide/svelte/icons/award';
  import Bot from '@lucide/svelte/icons/bot';
  import Building2 from '@lucide/svelte/icons/building-2';
  import GraduationCap from '@lucide/svelte/icons/graduation-cap';
  import Handshake from '@lucide/svelte/icons/handshake';
  import Layers from '@lucide/svelte/icons/layers';
  import ShieldCheck from '@lucide/svelte/icons/shield-check';

  let locale = $derived((page.data.locale ?? DEFAULT_LOCALE) as Locale);

  const pillars = $derived(
    locale === 'en'
      ? [
          { label: 'SaaS Product Academies', icon: Building2 },
          { label: 'Partner Certification', icon: Handshake },
          { label: 'Compliance & Security', icon: ShieldCheck },
          { label: 'Live & Async Cohorts', icon: GraduationCap },
          { label: 'MCP AI Authoring', icon: Bot },
          { label: 'Verifiable Credentials', icon: Award },
          { label: 'Custom Domains & SSO', icon: Layers }
        ]
      : [
          { label: 'Học viện Sản phẩm SaaS', icon: Building2 },
          { label: 'Chứng nhận Đối tác', icon: Handshake },
          { label: 'Đào tạo Tuân thủ & An toàn', icon: ShieldCheck },
          { label: 'Lớp Cohort & Học trực tuyến', icon: GraduationCap },
          { label: 'Soạn khóa học qua MCP AI', icon: Bot },
          { label: 'Chứng chỉ Xác thực QR', icon: Award },
          { label: 'Tên miền Riêng & SSO', icon: Layers }
        ]
  );
</script>

<section class="logos" aria-label={$t('home.marquee.heading')}>
  <p class="logos-h">{$t('home.marquee.heading')}</p>
  <div class="marq" id="marq">
    <div class="marq-track">
      <ul class="marq-list">
        {#each pillars as pillar (pillar.label)}
          <li>
            <pillar.icon size={20} strokeWidth={1.8} aria-hidden="true" />
            <span>{pillar.label}</span>
          </li>
        {/each}
      </ul>
    </div>
  </div>
</section>
