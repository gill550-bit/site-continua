import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/content';
import { ProvisionalPage } from '@/components/provisional-page';
export const Route = createFileRoute('/perguntas-frequentes')({
  head: () => pageHead('/perguntas-frequentes'),
  component: () => <ProvisionalPage path="/perguntas-frequentes" />,
});
