import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/content';
import { ProvisionalPage } from '@/components/provisional-page';
export const Route = createFileRoute('/privacidade')({
  head: () => pageHead('/privacidade'),
  component: () => <ProvisionalPage path="/privacidade" />,
});
