import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  back?: { to: string; label: string };
}

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  actions,
  back,
}: PageHeaderProps) {
  return (
    <header className="page-head">
      {back && (
        <Link to={back.to} className="back-link">
          <Icon name="arrowLeft" size={16} />
          <span>{back.label}</span>
        </Link>
      )}
      {eyebrow && <p className="page-eyebrow">{eyebrow}</p>}
      <div className="page-head-row">
        <div className="page-head-text">
          <h1 className="page-title">{title}</h1>
          {subtitle && <p className="page-subtitle">{subtitle}</p>}
        </div>
        {actions && <div className="page-head-actions">{actions}</div>}
      </div>
    </header>
  );
}
