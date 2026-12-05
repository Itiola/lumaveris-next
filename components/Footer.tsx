import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="container footer-grid">
        <div className="footer-intro">
          <p className="footer-wordmark"><span>Luma</span>veris</p>
          <p>We deliver actionable strategies, world-class expertise, and data-driven solutions to help you thrive in a rapidly changing market.</p>
        </div>
        <div className="footer-links">
          <h2>Company</h2>
          <Link href="/about">About us</Link>
          <Link href="/#service-lines">Capabilities</Link>
          <Link href="/#service-types">Services</Link>
          <Link href="/#sectors">Sectors</Link>
          <Link href="/insights">Insights</Link>
          <Link href="/#contact">Contact</Link>
        </div>
        <div className="footer-links">
          <h2>Services</h2>

          <Link href="/#advisory">Advisory</Link>
          <Link href="/#development">Development</Link>
          <Link href="/#implementation">Implementation</Link>
          <Link href="/#managed-services">Manage, Operate and Run (MOR)</Link>
          <Link href="/#ongoing-consulting">Consulting-as-a-Service (CaaS)</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 Lumaveris. All Rights Reserved.</p>
        <a className="footer-return" href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
