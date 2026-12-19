import { siteConfig } from '../config/site';

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a href="#top" onClick={onClick} className="brand" aria-label={siteConfig.companyName + ' home'}>
      <span className="brand-mark">
        <img src={siteConfig.logoMarkPath} alt="" width="1024" height="682" />
      </span>
      {siteConfig.companyName}
    </a>
  );
}
