import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { 
  Settings, 
  Type, 
  Eye, 
  Ear, 
  Heart,
  Palette,
  MousePointer,
  Volume2
} from 'lucide-react';
import { useAccessibility } from '@/components/ui/accessibility-provider';

export function AccessibilitySettings() {
  const { 
    fontSize, 
    userType, 
    highContrast, 
    reducedMotion,
    setFontSize, 
    setUserType, 
    setHighContrast, 
    setReducedMotion 
  } = useAccessibility();

  const getTextSize = () => {
    if (fontSize === 'xl') return {
      title: 'text-2xl',
      subtitle: 'text-lg',
      description: 'text-base'
    };
    if (fontSize === 'large') return {
      title: 'text-xl',
      subtitle: 'text-base',
      description: 'text-sm'
    };
    return {
      title: 'text-lg',
      subtitle: 'text-sm',
      description: 'text-xs'
    };
  };

  const textSizes = getTextSize();

  return (
    <section className="py-16 bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          
          {/* 섹션 헤더 */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center">
                <Settings className="w-6 h-6 text-white" />
              </div>
              <h2 className={`${textSizes.title} font-bold`}>
                접근성 설정
              </h2>
            </div>
            <p className={`${textSizes.description} text-muted-foreground max-w-2xl mx-auto`}>
              모든 사용자가 편리하게 이용할 수 있도록 화면과 기능을 조정하세요
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            
            {/* 사용자 유형 선택 */}
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className={`${textSizes.subtitle} flex items-center gap-2`}>
                  <Heart className="w-5 h-5 text-primary" />
                  사용자 유형
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-3">
                  <Button
                    variant={userType === 'general' ? 'default' : 'outline'}
                    className="w-full justify-start h-auto p-4"
                    onClick={() => setUserType('general')}
                  >
                    <div className="text-left">
                      <div className={`${fontSize === 'xl' ? 'text-base' : 'text-sm'} font-medium`}>
                        일반 사용자
                      </div>
                      <div className={`${fontSize === 'xl' ? 'text-sm' : 'text-xs'} text-muted-foreground`}>
                        표준 인터페이스 사용
                      </div>
                    </div>
                  </Button>
                  
                  <Button
                    variant={userType === 'senior' ? 'default' : 'outline'}
                    className="w-full justify-start h-auto p-4"
                    onClick={() => setUserType('senior')}
                  >
                    <div className="text-left">
                      <div className={`${fontSize === 'xl' ? 'text-base' : 'text-sm'} font-medium`}>
                        고령층 사용자
                      </div>
                      <div className={`${fontSize === 'xl' ? 'text-sm' : 'text-xs'} text-muted-foreground`}>
                        큰 글씨, 간단한 메뉴
                      </div>
                    </div>
                  </Button>
                  
                  <Button
                    variant={userType === 'accessibility' ? 'default' : 'outline'}
                    className="w-full justify-start h-auto p-4"
                    onClick={() => setUserType('accessibility')}
                  >
                    <div className="text-left">
                      <div className={`${fontSize === 'xl' ? 'text-base' : 'text-sm'} font-medium`}>
                        접근성 지원
                      </div>
                      <div className={`${fontSize === 'xl' ? 'text-sm' : 'text-xs'} text-muted-foreground`}>
                        시각/청각 장애 지원
                      </div>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* 글자 크기 설정 */}
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className={`${textSizes.subtitle} flex items-center gap-2`}>
                  <Type className="w-5 h-5 text-primary" />
                  글자 크기
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-3">
                  <Button
                    variant={fontSize === 'standard' ? 'default' : 'outline'}
                    className="w-full justify-start h-auto p-4"
                    onClick={() => setFontSize('standard')}
                  >
                    <div className="text-left">
                      <div className="text-sm font-medium">표준 크기</div>
                      <div className="text-xs text-muted-foreground">
                        기본 크기로 표시
                      </div>
                    </div>
                  </Button>
                  
                  <Button
                    variant={fontSize === 'large' ? 'default' : 'outline'}
                    className="w-full justify-start h-auto p-4"
                    onClick={() => setFontSize('large')}
                  >
                    <div className="text-left">
                      <div className="text-base font-medium">큰 크기</div>
                      <div className="text-sm text-muted-foreground">
                        25% 확대된 크기
                      </div>
                    </div>
                  </Button>
                  
                  <Button
                    variant={fontSize === 'xl' ? 'default' : 'outline'}
                    className="w-full justify-start h-auto p-4"
                    onClick={() => setFontSize('xl')}
                  >
                    <div className="text-left">
                      <div className="text-lg font-medium">매우 큰 크기</div>
                      <div className="text-base text-muted-foreground">
                        50% 확대된 크기
                      </div>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* 시각 설정 */}
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className={`${textSizes.subtitle} flex items-center gap-2`}>
                  <Eye className="w-5 h-5 text-primary" />
                  시각 설정
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label className={`${fontSize === 'xl' ? 'text-base' : 'text-sm'} font-medium`}>
                      고대비 모드
                    </Label>
                    <p className={`${fontSize === 'xl' ? 'text-sm' : 'text-xs'} text-muted-foreground`}>
                      텍스트와 배경의 대비를 높입니다
                    </p>
                  </div>
                  <Switch
                    checked={highContrast}
                    onCheckedChange={setHighContrast}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <Label className={`${fontSize === 'xl' ? 'text-base' : 'text-sm'} font-medium`}>
                      애니메이션 줄이기
                    </Label>
                    <p className={`${fontSize === 'xl' ? 'text-sm' : 'text-xs'} text-muted-foreground`}>
                      화면 움직임을 최소화합니다
                    </p>
                  </div>
                  <Switch
                    checked={reducedMotion}
                    onCheckedChange={setReducedMotion}
                  />
                </div>
              </CardContent>
            </Card>

            {/* 음성 및 상호작용 설정 */}
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className={`${textSizes.subtitle} flex items-center gap-2`}>
                  <Volume2 className="w-5 h-5 text-primary" />
                  음성 및 상호작용
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <Button variant="outline" className="w-full justify-start gap-3 h-auto p-4">
                  <Ear className="w-5 h-5" />
                  <div className="text-left">
                    <div className={`${fontSize === 'xl' ? 'text-base' : 'text-sm'} font-medium`}>
                      음성 안내 설정
                    </div>
                    <div className={`${fontSize === 'xl' ? 'text-sm' : 'text-xs'} text-muted-foreground`}>
                      화면 읽기 및 음성 피드백
                    </div>
                  </div>
                </Button>

                <Button variant="outline" className="w-full justify-start gap-3 h-auto p-4">
                  <MousePointer className="w-5 h-5" />
                  <div className="text-left">
                    <div className={`${fontSize === 'xl' ? 'text-base' : 'text-sm'} font-medium`}>
                      터치 민감도
                    </div>
                    <div className={`${fontSize === 'xl' ? 'text-sm' : 'text-xs'} text-muted-foreground`}>
                      버튼 클릭 반응 조정
                    </div>
                  </div>
                </Button>

                <Button variant="outline" className="w-full justify-start gap-3 h-auto p-4">
                  <Palette className="w-5 h-5" />
                  <div className="text-left">
                    <div className={`${fontSize === 'xl' ? 'text-base' : 'text-sm'} font-medium`}>
                      색상 테마
                    </div>
                    <div className={`${fontSize === 'xl' ? 'text-sm' : 'text-xs'} text-muted-foreground`}>
                      개인 맞춤 색상 설정
                    </div>
                  </div>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* 설정 저장 */}
          <div className="mt-8 text-center">
            <Button variant="hero" size={fontSize === 'xl' ? 'xl' : 'lg'} className="gap-2">
              <Settings className="w-5 h-5" />
              설정 저장하기
            </Button>
            <p className={`${textSizes.description} text-muted-foreground mt-3`}>
              설정이 자동으로 저장되어 다음에도 편리하게 이용할 수 있습니다
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}