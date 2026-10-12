import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/content';
import { ProvisionalPage } from '@/components/provisional-page';
export const Route = createFileRoute('/check-up')({
  head: () => pageHead('/check-up'),
  component: () => <ProvisionalPage path="/check-up" />,
});
