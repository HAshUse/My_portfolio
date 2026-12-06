import { isAdminRequest } from '@/lib/auth';
import { getPortfolio } from '@/lib/portfolio';
import EditLogin from '@/components/edit/EditLogin';
import PortfolioEditor from '@/components/edit/PortfolioEditor';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Edit Portfolio',
  robots: { index: false, follow: false },
};

export default async function EditPage() {
  const authed = await isAdminRequest();
  if (!authed) {
    return <EditLogin />;
  }

  const data = await getPortfolio();
  return <PortfolioEditor initialData={data} />;
}
