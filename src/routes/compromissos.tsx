import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/content';
import { ProvisionalPage } from '@/components/provisional-page';
export const Route = createFileRoute('/compromissos')({
  head: () => pageHead('/compromissos'),
  component: () => <ProvisionalPage path="/compromissos" />,
});
