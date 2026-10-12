import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/content';
import { ProvisionalPage } from '@/components/provisional-page';
export const Route = createFileRoute('/planos')({
  head: () => pageHead('/planos'),
  component: () => <ProvisionalPage path="/planos" />,
});
