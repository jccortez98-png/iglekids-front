import { ReactNode } from "react";

interface CardProps {
  title?: string;
  children?: ReactNode;
  footer?: ReactNode;
  onClick?: () => void;
}

export default function Card({ title, children, footer, onClick }: CardProps) {
  return (
    <div className="card" onClick={onClick} style={{ cursor: onClick ? "pointer" : "default" }}>
      {title && <h3 className="card-title">{title}</h3>}
      
      <div className="card-content">
        {children}
      </div>

      {footer && <div className="card-footer">{footer}</div>}
    </div>
  );
}
