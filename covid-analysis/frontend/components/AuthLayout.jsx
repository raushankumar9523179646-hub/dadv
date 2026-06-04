import { Link } from "react-router-dom";
import FormField from "./FormField";

export default function AuthLayout({
  title,
  subtitle,
  children,
  footerText,
  footerLinkText,
  footerLinkTo,
}) {
  return (
    <div className="auth-page">
      <div className="auth-panel auth-panel--brand">
        <div className="auth-brand">
          <span className="auth-brand__badge">COVID-19</span>
          <h1>Analysis Platform</h1>
          <p>
            Track trends, explore regional data, and visualize outbreak patterns
            in one dashboard.
          </p>
        </div>
        <ul className="auth-features">
          <li>Interactive charts and maps</li>
          <li>Historical case and mortality data</li>
          <li>Forecasting and model insights</li>
        </ul>
      </div>

      <div className="auth-panel auth-panel--form">
        <div className="auth-card">
          <header className="auth-card__header">
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </header>

          {children}

          <p className="auth-card__footer">
            {footerText}{" "}
            <Link to={footerLinkTo} className="auth-link">
              {footerLinkText}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export { FormField };
