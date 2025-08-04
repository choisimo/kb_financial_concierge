import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Shield, 
  Phone, 
  Mail, 
  MapPin,
  Clock,
  Facebook,
  Twitter,
  Youtube,
  ExternalLink
} from 'lucide-react';
import { useAccessibility } from '@/components/ui/accessibility-provider';

export function Footer() {
  const { fontSize } = useAccessibility();

  const getTextSize = () => {
    if (fontSize === 'xl') return {
      title: 'text-xl',
      subtitle: 'text-lg',
      content: 'text-base',
      small: 'text-sm'
    };
    if (fontSize === 'large') return {
      title: 'text-lg',
      subtitle: 'text-base',
      content: 'text-sm',
      small: 'text-xs'
    };
    return {
      title: 'text-base',
      subtitle: 'text-sm',
      content: 'text-xs',
      small: 'text-xs'
    };
  };

  const textSizes = getTextSize();

  return (
    <footer className="bg-gradient-to-b from-secondary/20 to-secondary/40 border-t border-border">
      
      {/* 긴급 연락처 */}
      <div className="bg-destructive/10 border-b border-destructive/20">
        <div className="container mx-auto px-4 py-6">
          <Card className="bg-white/90 backdrop-blur-sm border-destructive/30">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="text-center md:text-left">
                  <h3 className={`${textSizes.subtitle} font-semibold text-destructive mb-2`}>
                    🚨 긴급상황 지원센터
                  </h3>
                  <p className={`${textSizes.content} text-muted-foreground`}>
                    보이스피싱 의심, 카드 분실, 계좌 해킹 등 긴급상황 시 24시간 지원
                  </p>
                </div>
                <div className="flex gap-3">
                  <Button variant="destructive" size={fontSize === 'xl' ? 'lg' : 'default'} className="gap-2">
                    <Phone className="w-4 h-4" />
                    1588-0000
                  </Button>
                  <Button variant="outline" size={fontSize === 'xl' ? 'lg' : 'default'} className="gap-2 border-destructive text-destructive hover:bg-destructive hover:text-white">
                    <Shield className="w-4 h-4" />
                    신고하기
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* 메인 푸터 */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          
          {/* 회사 정보 */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-hero rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className={`${textSizes.title} font-bold bg-gradient-hero bg-clip-text text-transparent`}>
                  AI 금융컨시어지
                </h3>
                <p className={`${textSizes.content} text-muted-foreground`}>
                  모두를 위한 디지털 포용 금융
                </p>
              </div>
            </div>
            
            <p className={`${textSizes.content} text-muted-foreground leading-relaxed max-w-md`}>
              나이와 상관없이 누구나 쉽고 안전하게 이용할 수 있는 
              AI 기반 금융 서비스를 제공합니다. 
              복잡한 금융을 단순하게, 어려운 용어를 쉽게 만들어갑니다.
            </p>

            <div className="flex gap-3">
              <Button variant="outline" size="icon" className="rounded-full">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full">
                <Youtube className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* 고객 지원 */}
          <div className="space-y-4">
            <h4 className={`${textSizes.subtitle} font-semibold`}>
              고객 지원
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary" />
                <div>
                  <div className={`${textSizes.content} font-medium`}>1588-1234</div>
                  <div className={`${textSizes.small} text-muted-foreground`}>일반 상담</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary" />
                <div>
                  <div className={`${textSizes.content} font-medium`}>help@aibank.co.kr</div>
                  <div className={`${textSizes.small} text-muted-foreground`}>이메일 문의</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-primary" />
                <div>
                  <div className={`${textSizes.content} font-medium`}>24시간 운영</div>
                  <div className={`${textSizes.small} text-muted-foreground`}>연중무휴</div>
                </div>
              </div>
            </div>
          </div>

          {/* 서비스 링크 */}
          <div className="space-y-4">
            <h4 className={`${textSizes.subtitle} font-semibold`}>
              주요 서비스
            </h4>
            <div className="space-y-2">
              {[
                '계좌 관리',
                '송금 서비스',
                '대출 상담',
                '적금 상품',
                '보험 상품',
                '투자 상담'
              ].map((service, index) => (
                <Button
                  key={index}
                  variant="link"
                  className={`${textSizes.content} p-0 h-auto justify-start text-muted-foreground hover:text-primary`}
                >
                  {service}
                  <ExternalLink className="w-3 h-3 ml-1" />
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* 하단 정보 */}
        <div className="mt-12 pt-6 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-wrap items-center gap-4 text-center md:text-left">
              <span className={`${textSizes.small} text-muted-foreground`}>
                © 2024 AI 금융컨시어지. All rights reserved.
              </span>
              <div className="flex items-center gap-3">
                <MapPin className="w-3 h-3 text-muted-foreground" />
                <span className={`${textSizes.small} text-muted-foreground`}>
                  서울특별시 강남구 테헤란로 123
                </span>
              </div>
            </div>
            
            <div className="flex gap-4">
              <Button variant="link" className={`${textSizes.small} p-0 h-auto`}>
                개인정보처리방침
              </Button>
              <Button variant="link" className={`${textSizes.small} p-0 h-auto`}>
                서비스이용약관
              </Button>
              <Button variant="link" className={`${textSizes.small} p-0 h-auto`}>
                접근성정책
              </Button>
            </div>
          </div>
          
          <div className="mt-4 p-4 bg-muted/30 rounded-lg">
            <p className={`${textSizes.small} text-muted-foreground text-center leading-relaxed`}>
              <strong>금융감독원 등록번호:</strong> 제1234호 | 
              <strong>예금자보호법</strong>에 따라 예금보험공사가 보호합니다. |
              AI 금융컨시어지는 <strong>디지털 포용 금융</strong> 실현을 위해 노력하고 있습니다.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}