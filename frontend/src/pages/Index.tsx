import { AccessibilityProvider } from '@/components/ui/accessibility-provider';
import { Header } from '@/components/layout/header';
import { HeroSection } from '@/components/sections/hero-section';
import { QuickActions } from '@/components/sections/quick-actions';
import { ChatInterface } from '@/components/sections/chat-interface';
import { AccessibilitySettings } from '@/components/sections/accessibility-settings';
import { Footer } from '@/components/layout/footer';

const Index = () => {
  return (
    <AccessibilityProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <HeroSection />
          <QuickActions />
          <ChatInterface />
          <AccessibilitySettings />
        </main>
        <Footer />
      </div>
    </AccessibilityProvider>
  );
};

export default Index;
