import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Send, 
  CreditCard, 
  PiggyBank, 
  FileText,
  Phone,
  Calculator,
  Shield,
  Clock,
  ArrowRight
} from 'lucide-react';
import { useAccessibility } from '@/components/ui/accessibility-provider';
import { TransferModal } from '@/components/modals/transfer-modal';
import { BalanceModal } from '@/components/modals/balance-modal';
import { ConsultationModal } from '@/components/modals/consultation-modal';
import { SavingsModal } from '@/components/modals/savings-modal';
import { LoanCalculatorModal } from '@/components/modals/loan-calculator-modal';

const quickActions = [
  {
    icon: Send,
    title: '송금하기',
    description: '가족, 친구에게 돈 보내기',
    color: 'bg-blue-500',
    urgent: true
  },
  {
    icon: CreditCard,
    title: '잔액조회',
    description: '계좌 잔액 확인하기',
    color: 'bg-green-500',
    urgent: false
  },
  {
    icon: PiggyBank,
    title: '적금가입',
    description: '목돈 모으기 상품',
    color: 'bg-purple-500',
    urgent: false
  },
  {
    icon: FileText,
    title: '거래내역',
    description: '최근 거래 확인하기',
    color: 'bg-orange-500',
    urgent: false
  },
  {
    icon: Phone,
    title: '상담원 연결',
    description: '전문가와 직접 통화',
    color: 'bg-red-500',
    urgent: true
  },
  {
    icon: Calculator,
    title: '대출계산',
    description: '대출 이자 계산하기',
    color: 'bg-indigo-500',
    urgent: false
  }
];

export function QuickActions() {
  const { fontSize, userType } = useAccessibility();
  const [transferModalOpen, setTransferModalOpen] = useState(false);
  const [balanceModalOpen, setBalanceModalOpen] = useState(false);
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);
  const [savingsModalOpen, setSavingsModalOpen] = useState(false);
  const [loanCalculatorModalOpen, setLoanCalculatorModalOpen] = useState(false);

  const getGridCols = () => {
    if (userType === 'senior' || fontSize === 'xl') {
      return 'grid-cols-1 md:grid-cols-2';
    }
    return 'grid-cols-2 md:grid-cols-3';
  };

  const getCardSize = () => {
    if (userType === 'senior' || fontSize === 'xl') {
      return 'p-8';
    }
    return 'p-6';
  };

  const getTextSize = () => {
    if (fontSize === 'xl') return {
      title: 'text-2xl',
      subtitle: 'text-xl',
      description: 'text-lg'
    };
    if (fontSize === 'large') return {
      title: 'text-xl',
      subtitle: 'text-lg',
      description: 'text-base'
    };
    return {
      title: 'text-lg',
      subtitle: 'text-base',
      description: 'text-sm'
    };
  };

  const textSizes = getTextSize();

  const handleActionClick = (actionTitle: string) => {
    switch (actionTitle) {
      case '송금하기':
        setTransferModalOpen(true);
        break;
      case '잔액조회':
        setBalanceModalOpen(true);
        break;
      case '상담원 연결':
        setConsultationModalOpen(true);
        break;
      case '적금가입':
        setSavingsModalOpen(true);
        break;
      case '거래내역':
        setBalanceModalOpen(true); // 거래내역은 잔액조회 모달에서 확인 가능
        break;
      case '대출계산':
        setLoanCalculatorModalOpen(true);
        break;
      default:
        console.log(`${actionTitle} 클릭`);
    }
  };

  return (
    <section className="py-16 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4">
        
        {/* 섹션 헤더 */}
        <div className="text-center mb-12">
          <h2 className={`${textSizes.title} font-bold mb-4`}>
            자주 사용하는 기능
          </h2>
          <p className={`${textSizes.description} text-muted-foreground max-w-2xl mx-auto`}>
            가장 많이 사용하는 금융 서비스를 한 번의 터치로 이용하세요
          </p>
        </div>

        {/* 빠른 액션 그리드 */}
        <div className={`grid ${getGridCols()} gap-6 mb-12`}>
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Card 
                key={index}
                className={`${getCardSize()} group cursor-pointer transition-all duration-300 hover:shadow-glow hover:scale-105 border-0 bg-white/80 backdrop-blur-sm ${
                  action.urgent ? 'ring-2 ring-primary/20' : ''
                }`}
                onClick={() => handleActionClick(action.title)}
              >
                <CardContent className="p-0 text-center space-y-4">
                  <div className={`w-16 h-16 ${action.color} rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className={`${textSizes.subtitle} font-semibold`}>
                      {action.title}
                    </h3>
                    <p className={`${textSizes.description} text-muted-foreground`}>
                      {action.description}
                    </p>
                  </div>

                  {action.urgent && (
                    <div className="flex items-center justify-center gap-1 text-primary">
                      <Clock className="w-4 h-4" />
                      <span className="text-xs font-medium">자주 사용</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* 특별 기능 카드 */}
        <div className="grid md:grid-cols-2 gap-6">
          
          {/* AI 추천 서비스 */}
          <Card className="p-6 bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20">
            <CardContent className="p-0">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 space-y-3">
                  <h3 className={`${textSizes.subtitle} font-semibold`}>
                    AI 맞춤 추천
                  </h3>
                  <p className={`${textSizes.description} text-muted-foreground`}>
                    당신의 거래 패턴을 분석하여 
                    필요한 금융 서비스를 미리 추천해드립니다.
                  </p>
                  <Button variant="outline" size={fontSize === 'xl' ? 'lg' : 'default'} className="gap-2">
                    설정하기
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 긴급 상황 대응 */}
          <Card className="p-6 bg-gradient-to-r from-destructive/5 to-warning/5 border border-destructive/20">
            <CardContent className="p-0">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-r from-destructive to-warning rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 space-y-3">
                  <h3 className={`${textSizes.subtitle} font-semibold text-destructive`}>
                    긴급상황 도움
                  </h3>
                  <p className={`${textSizes.description} text-muted-foreground`}>
                    보이스피싱이나 긴급상황 시 
                    즉시 전문가 상담을 받을 수 있습니다.
                  </p>
                  <Button variant="destructive" size={fontSize === 'xl' ? 'lg' : 'default'} className="gap-2">
                    <Phone className="w-4 h-4" />
                    긴급상담
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* 모달들 */}
      <TransferModal 
        isOpen={transferModalOpen} 
        onClose={() => setTransferModalOpen(false)} 
      />
      <BalanceModal 
        isOpen={balanceModalOpen} 
        onClose={() => setBalanceModalOpen(false)} 
      />
      <ConsultationModal 
        isOpen={consultationModalOpen} 
        onClose={() => setConsultationModalOpen(false)} 
      />
      <SavingsModal 
        isOpen={savingsModalOpen} 
        onClose={() => setSavingsModalOpen(false)} 
      />
      <LoanCalculatorModal 
        isOpen={loanCalculatorModalOpen} 
        onClose={() => setLoanCalculatorModalOpen(false)} 
      />
    </section>
  );
}