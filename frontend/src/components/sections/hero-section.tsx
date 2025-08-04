import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  MessageCircle, 
  Mic, 
  Shield, 
  Heart,
  ArrowRight,
  Play,
  CheckCircle
} from 'lucide-react';
import { useAccessibility } from '@/components/ui/accessibility-provider';

export function HeroSection() {
  const [isListening, setIsListening] = useState(false);
  const { fontSize, userType } = useAccessibility();

  const handleVoiceCommand = () => {
    setIsListening(!isListening);
    // 실제 음성 인식 로직 구현 예정
  };

  const getTextSize = () => {
    if (fontSize === 'xl') return {
      title: 'text-5xl md:text-6xl',
      subtitle: 'text-xl',
      description: 'text-lg'
    };
    if (fontSize === 'large') return {
      title: 'text-4xl md:text-5xl',
      subtitle: 'text-lg',
      description: 'text-base'
    };
    return {
      title: 'text-3xl md:text-4xl',
      subtitle: 'text-base',
      description: 'text-sm'
    };
  };

  const textSizes = getTextSize();

  return (
    <section className="relative py-20 overflow-hidden">
      {/* 배경 그라디언트 */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-lighter via-background to-accent-light opacity-50"></div>
      
      <div className="relative container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* 왼쪽 - 메인 메시지 */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-primary">
                <Shield className="w-6 h-6" />
                <span className={`font-medium ${fontSize === 'xl' ? 'text-lg' : 'text-base'}`}>
                  안전하고 신뢰할 수 있는
                </span>
              </div>
              
              <h1 className={`${textSizes.title} font-bold leading-tight`}>
                <span className="bg-gradient-hero bg-clip-text text-transparent">
                  AI 금융 컨시어지
                </span>
                <br />
                <span className="text-foreground">
                  당신의 금융 파트너
                </span>
              </h1>
              
              <p className={`${textSizes.description} text-muted-foreground max-w-lg leading-relaxed`}>
                복잡한 금융 업무를 간단하게, 어려운 용어를 쉽게 설명해드립니다. 
                나이와 상관없이 누구나 안전하고 편리하게 이용할 수 있는 AI 금융 서비스입니다.
              </p>
            </div>

            {/* 주요 기능 하이라이트 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-success" />
                </div>
                <span className={`${fontSize === 'xl' ? 'text-base' : 'text-sm'} font-medium`}>
                  쉬운 음성 명령
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-success" />
                </div>
                <span className={`${fontSize === 'xl' ? 'text-base' : 'text-sm'} font-medium`}>
                  24시간 상담 가능
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-success" />
                </div>
                <span className={`${fontSize === 'xl' ? 'text-base' : 'text-sm'} font-medium`}>
                  맞춤형 화면 크기
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-success" />
                </div>
                <span className={`${fontSize === 'xl' ? 'text-base' : 'text-sm'} font-medium`}>
                  안전한 보안
                </span>
              </div>
            </div>

            {/* 액션 버튼 */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="hero" 
                size={fontSize === 'xl' ? 'xl' : 'lg'}
                className="gap-3"
              >
                <MessageCircle className="w-5 h-5" />
                지금 시작하기
                <ArrowRight className="w-4 h-4" />
              </Button>
              
              <Button 
                variant="outline" 
                size={fontSize === 'xl' ? 'xl' : 'lg'}
                className={`gap-3 ${isListening ? 'border-destructive text-destructive' : ''}`}
                onClick={handleVoiceCommand}
              >
                <Mic className={`w-5 h-5 ${isListening ? 'animate-pulse' : ''}`} />
                {isListening ? '듣고 있어요...' : '음성으로 시작'}
              </Button>
            </div>
          </div>

          {/* 오른쪽 - 상호작용 카드 */}
          <div className="space-y-6">
            <Card className="p-6 bg-white/60 backdrop-blur-sm border-0 shadow-soft hover:shadow-glow transition-all duration-300">
              <CardContent className="p-0">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div className="space-y-2">
                    <h3 className={`${textSizes.subtitle} font-semibold`}>
                      어머니께 용돈 보내기
                    </h3>
                    <p className={`${textSizes.description} text-muted-foreground`}>
                      "어머니한테 50만원 보내줘"라고 말씀만 하세요. 
                      복잡한 과정 없이 간단하게 송금할 수 있습니다.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="p-6 bg-white/60 backdrop-blur-sm border-0 shadow-soft hover:shadow-glow transition-all duration-300">
              <CardContent className="p-0">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-accent rounded-xl flex items-center justify-center flex-shrink-0">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div className="space-y-2">
                    <h3 className={`${textSizes.subtitle} font-semibold`}>
                      보이스피싱 차단
                    </h3>
                    <p className={`${textSizes.description} text-muted-foreground`}>
                      의심스러운 거래를 AI가 미리 감지하여 
                      안전한 금융 거래를 도와드립니다.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 데모 비디오 버튼 */}
            <Card className="p-4 bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20">
              <CardContent className="p-0">
                <Button variant="ghost" className="w-full h-auto p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                      <Play className="w-5 h-5 text-white ml-0.5" />
                    </div>
                    <div className="text-left">
                      <div className={`${fontSize === 'xl' ? 'text-base' : 'text-sm'} font-medium`}>
                        사용법 동영상 보기
                      </div>
                      <div className={`${fontSize === 'xl' ? 'text-sm' : 'text-xs'} text-muted-foreground`}>
                        2분만에 배우는 쉬운 사용법
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-primary" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}