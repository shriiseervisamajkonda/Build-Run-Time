import { Link } from 'react-router-dom';
import { siteConfig } from '../config/site';
import { useSiteContent } from '../context/SiteContentContext';

export function Brand({ onClick }: { onClick?: () => void }) {
  const { brand } = useSiteContent();

  return (
    <Link to="/" onClick={onClick} className="brand" aria-label={brand.companyName + ' home'}>
      <span className="brand-mark">
        <img src={siteConfig.logoMarkPath} alt="" width="1024" height="682" />
      </span>
      {brand.companyName}
    </Link>
  );
}
