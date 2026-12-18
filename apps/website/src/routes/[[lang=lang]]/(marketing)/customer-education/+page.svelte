<script lang="ts">
  import { page } from '$app/state';
  import { onMount } from 'svelte';
  import PrototypeHead from '$lib/components/homepage/prototype-head.svelte';
  import UseCaseLayout from '$lib/components/use-case-layout.svelte';
  import { getUseCase } from '$lib/data/use-cases';
  import { DEFAULT_LOCALE, type Locale } from '$lib/i18n';
  import { loadPrototypeScripts } from '$lib/utils/load-prototype-scripts';

  let locale = $derived((page.data.locale ?? DEFAULT_LOCALE) as Locale);
  let useCase = $derived(getUseCase('customer-education', locale)!);

  onMount(() => loadPrototypeScripts(['/home/kit.js', '/home/industry.js', '/home/stories.js', '/home/flow.js']));
</script>

<PrototypeHead />

<main id="top" class="kit">
  <UseCaseLayout {useCase} />
</main>
