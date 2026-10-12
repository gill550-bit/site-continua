import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/content';
import { ProvisionalPage } from '@/components/provisional-page';
export const Route = createFileRoute('/contato')({
  head: () => pageHead('/contato'),
  component: () => <ProvisionalPage path="/contato" />,
});
