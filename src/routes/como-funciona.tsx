import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/content';
import { ProvisionalPage } from '@/components/provisional-page';
export const Route = createFileRoute('/como-funciona')({
  head: () => pageHead('/como-funciona'),
  component: () => <ProvisionalPage path="/como-funciona" />,
});
