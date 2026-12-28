import Button from '@/components/Button';
import PageHeader from '@/components/PageHeader';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <PageHeader title="We can't find that page" lead="The address may have changed. Start again from the home page, or apply for a loan.">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button href="/">Go to the home page</Button>
        <Button href="/apply" variant="outline">Apply for a loan</Button>
      </div>
    </PageHeader>
  );
}
