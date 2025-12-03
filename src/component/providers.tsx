"use client";

import { ReactNode } from "react";
import { AuthProvider } from "../context/authContext";
import BanCheck from "./banCheck";
import Footer from "./footer";
import Header from "./header";

interface ProvidersProps {
  children: ReactNode;
}

const Providers: React.FC<ProvidersProps> = ({ children }) => {
  return (
    <AuthProvider>
      <BanCheck>
        {/* Header and Footer only show for non-banned users */}
        <Header />
        {/* <div className="fixed top-24 sm:top-[116px] right-4 z-10">

          <ThemeToggleButton
            theme={theme}
            onClick={toggleTheme}
            variant="circle-blur"
            start="top-right"
          />
        </div> */}
        <main className="min-h-screen">{children}</main>
        <Footer />
      </BanCheck>
    </AuthProvider>
  );
};

export default Providers;
