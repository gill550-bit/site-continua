import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/content';
import { ProvisionalPage } from '@/components/provisional-page';
export const Route = createFileRoute('/condominios')({
  head: () => pageHead('/condominios'),
  component: () => <ProvisionalPage path="/condominios" />,
});
