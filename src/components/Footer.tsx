import Link from 'next/link';
import { site } from '@/data/site';

export function Footer() {
  return (
    <footer className="unslate_co--footer unslate_co--section">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-7">
            <div className="footer-site-logo">
              <Link href="/">
                {site.shortName}
                <span>.</span>
              </Link>
            </div>

            <ul className="footer-site-social">
              <li>
                <a href={site.socials.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
            </ul>

            <p className="site-copyright">
              Copyright &copy; {new Date().getFullYear()} {site.name}. All rights reserved. Built
              with Next.js and TypeScript.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
