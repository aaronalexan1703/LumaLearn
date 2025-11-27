import type { ReactNode } from "react";
import lumaLearnLogo from "/images/lumalearn-logo.png";

interface LayoutProps {
  children: ReactNode;
  showLargeLogo?: boolean;
}

export function Layout({ children, showLargeLogo = false }: LayoutProps) {
  return (
    <div 
      className="min-h-screen w-full flex flex-col items-center overflow-x-hidden"
      style={{
        background: "linear-gradient(180deg, #F4E7FF 0%, #F7F3FF 100%)",
      }}
      data-testid="layout-container"
    >
      {/* Logo at top - larger on landing page */}
      <div className={`flex justify-center pt-8 pb-4 ${showLargeLogo ? 'pt-12 pb-8' : ''}`}>
        <div 
          className={`rounded-2xl overflow-hidden transition-all duration-300 ${
            showLargeLogo 
              ? 'w-32 h-32 md:w-40 md:h-40 animate-float' 
              : 'w-16 h-16 md:w-20 md:h-20'
          }`}
          data-testid="logo-container"
        >
          <img 
            src={lumaLearnLogo} 
            alt="LumaLearn Logo" 
            className="w-full h-full object-cover"
            data-testid="img-logo"
          />
        </div>
      </div>

      {/* Main content area - centered */}
      <div className="flex-1 flex items-start justify-center w-full px-4 pb-8">
        <div className="w-full max-w-lg">
          {children}
        </div>
      </div>
    </div>
  );
}
