import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Menu, 
  Bell, 
  Settings, 
  User, 
  Mic,
  MessageCircle,
  Shield
} from 'lucide-react';
import { useAccessibility } from '@/components/ui/accessibility-provider';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { userType, fontSize } = useAccessibility();

  const getHeaderSize = () => {
    if (fontSize === 'xl') return 'h-20';
    if (fontSize === 'large') return 'h-18';
    return 'h-16';
  };

  return (
    <header className={`${getHeaderSize()} bg-white/95 backdrop-blur-sm border-b border-border sticky top-0 z-50 shadow-soft`}>
      <div className="container mx-auto px-4 h-full flex items-center justify-between">
        
        {/* 로고 */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-hero rounded-xl flex items-center justify-center">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className={`font-bold bg-gradient-hero bg-clip-text text-transparent ${
              fontSize === 'xl' ? 'text-2xl' : fontSize === 'large' ? 'text-xl' : 'text-lg'
            }`}>
              AI 금융컨시어지
            </h1>
            <p className={`text-muted-foreground ${
              fontSize === 'xl' ? 'text-base' : 'text-sm'
            }`}>
              당신의 든든한 금융 파트너
            </p>
          </div>
        </div>

        {/* 중앙 - 빠른 액션 버튼 (데스크톱) */}
        <div className="hidden md:flex items-center gap-3">
          <Button variant="outline" size={fontSize === 'xl' ? 'lg' : 'default'} className="gap-2">
            <Mic className="w-4 h-4" />
            음성인식
          </Button>
          <Button variant="outline" size={fontSize === 'xl' ? 'lg' : 'default'} className="gap-2">
            <MessageCircle className="w-4 h-4" />
            채팅상담
          </Button>
        </div>

        {/* 우측 - 사용자 액션 */}
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size={fontSize === 'xl' ? 'icon-lg' : 'icon'}
            className="relative"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-destructive rounded-full"></span>
          </Button>
          
          <Button 
            variant="ghost" 
            size={fontSize === 'xl' ? 'icon-lg' : 'icon'}
          >
            <Settings className="w-5 h-5" />
          </Button>

          <Button 
            variant="ghost" 
            size={fontSize === 'xl' ? 'icon-lg' : 'icon'}
          >
            <User className="w-5 h-5" />
          </Button>

          {/* 모바일 메뉴 */}
          <Button 
            variant="ghost" 
            size={fontSize === 'xl' ? 'icon-lg' : 'icon'}
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* 모바일 메뉴 드롭다운 */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-border shadow-soft">
          <div className="container mx-auto px-4 py-4 space-y-2">
            <Button variant="ghost" className="w-full justify-start gap-2" size={fontSize === 'xl' ? 'lg' : 'default'}>
              <Mic className="w-4 h-4" />
              음성인식
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-2" size={fontSize === 'xl' ? 'lg' : 'default'}>
              <MessageCircle className="w-4 h-4" />
              채팅상담
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}