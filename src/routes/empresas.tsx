import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/content';
import { ProvisionalPage } from '@/components/provisional-page';
export const Route = createFileRoute('/empresas')({
  head: () => pageHead('/empresas'),
  component: () => <ProvisionalPage path="/empresas" />,
});
