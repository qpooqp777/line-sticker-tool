import { Outlet } from 'react-router-dom';
import Toolbar from '../Toolbar';

interface LayoutProps {
  children?: React.ReactNode;
  toolbarProps?: {
    onImport: () => void;
    onExport: () => void;
    onPreview: () => void;
  };
}

export default function Layout({ toolbarProps }: LayoutProps) {
  return (
    <div className="min-h-screen bg-dark text-white flex flex-col">
      {toolbarProps && <Toolbar {...toolbarProps} />}
      <main className="flex-1 flex overflow-hidden">
        <Outlet />
      </main>
    </div>
  );
}
