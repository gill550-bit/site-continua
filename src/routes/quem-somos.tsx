import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/content';
import { ProvisionalPage } from '@/components/provisional-page';
export const Route = createFileRoute('/quem-somos')({
  head: () => pageHead('/quem-somos'),
  component: () => <ProvisionalPage path="/quem-somos" />,
});
