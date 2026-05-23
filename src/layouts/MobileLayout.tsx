import { Outlet } from 'react-router-dom';
import './MobileLayout.css';

export default function MobileLayout() {
  return (
    <div className="mobile-layout">
      <div className="mobile-content">
        <Outlet />
      </div>
    </div>
  );
}
