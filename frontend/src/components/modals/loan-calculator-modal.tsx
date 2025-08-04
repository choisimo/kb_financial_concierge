import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Calculator, 
  TrendingDown, 
  Home, 
  Car,
  GraduationCap,
  CreditCard,
  Info,
  AlertTriangle
} from 'lucide-react';
import { useAccessibility } from '@/components/ui/accessibility-provider';

interface LoanCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface LoanType {
  id: string;
  name: string;
  icon: any;
  baseRate: number;
  maxAmount: number;
  maxTerm: number;
  features: string[];
}

const loanTypes: LoanType[] = [
  {
    id: 'home',
    name: '주택담보대출',
    icon: Home,
    baseRate: 3.2,
    maxAmount: 1000000000,
    maxTerm: 360,
    features: ['낮은 금리', '장기 상환', '세제 혜택']
  },
  {
    id: 'car',
    name: '자동차대출',
    icon: Car,
    baseRate: 4.5,
    maxAmount: 100000000,
    maxTerm: 84,
    features: ['차량 담보', '빠른 승인', '유연한 상환']
  },
  {
    id: 'education',
    name: '교육비대출',
    icon: GraduationCap,
    baseRate: 2.9,
    maxAmount: 50000000,
    maxTerm: 120,
    features: ['저금리', '거치 기간', '정부 지원']
  },
  {
    id: 'personal',
    name: '신용대출',
    icon: CreditCard,
    baseRate: 8.5,
    maxAmount: 30000000,
    maxTerm: 60,
    features: ['무담보', '신속 처리', '자유 용도']
  }
];

export function LoanCalculatorModal({ isOpen, onClose }: LoanCalculatorModalProps) {
  const [selectedLoanType, setSelectedLoanType] = useState<LoanType | null>(null);
  const [calculationData, setCalculationData] = useState({
    amount: '',
    term: '',
    rate: '',
    paymentMethod: 'equal' // equal, equal-principal
  });
  const [calculationResult, setCalculationResult] = useState<any>(null);
  const { fontSize } = useAccessibility();

  const getTextSize = () => {
    if (fontSize === 'xl') return {
      title: 'text-xl',
      subtitle: 'text-lg',
      body: 'text-base',
      small: 'text-sm'
    };
    if (fontSize === 'large') return {
      title: 'text-lg',
      subtitle: 'text-base',
      body: 'text-sm',
      small: 'text-xs'
    };
    return {
      title: 'text-base',
      subtitle: 'text-sm',
      body: 'text-xs',
      small: 'text-xs'
    };
  };

  const textSizes = getTextSize();

  const calculateLoan = () => {
    const principal = parseInt(calculationData.amount);
    const monthlyRate = parseFloat(calculationData.rate) / 100 / 12;
    const termMonths = parseInt(calculationData.term);

    if (!principal || !monthlyRate || !termMonths) return;

    if (calculationData.paymentMethod === 'equal') {
      // 원리금균등상환
      const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, termMonths)) / 
        (Math.pow(1 + monthlyRate, termMonths) - 1);
      
      const totalPayment = monthlyPayment * termMonths;
      const totalInterest = totalPayment - principal;

      setCalculationResult({
        monthlyPayment: Math.floor(monthlyPayment),
        totalPayment: Math.floor(totalPayment),
        totalInterest: Math.floor(totalInterest),
        method: '원리금균등상환'
      });
    } else {
      // 원금균등상환
      const monthlyPrincipal = principal / termMonths;
      const firstMonthInterest = principal * monthlyRate;
      const firstMonthPayment = monthlyPrincipal + firstMonthInterest;
      
      const totalInterest = (principal * monthlyRate * (termMonths + 1)) / 2;
      const totalPayment = principal + totalInterest;

      setCalculationResult({
        monthlyPayment: Math.floor(firstMonthPayment),
        monthlyPrincipal: Math.floor(monthlyPrincipal),
        totalPayment: Math.floor(totalPayment),
        totalInterest: Math.floor(totalInterest),
        method: '원금균등상환'
      });
    }
  };

  const handleLoanTypeSelect = (loanType: LoanType) => {
    setSelectedLoanType(loanType);
    setCalculationData(prev => ({
      ...prev,
      rate: loanType.baseRate.toString()
    }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className={`${textSizes.title} flex items-center gap-2`}>
            <Calculator className="w-5 h-5 text-primary" />
            대출 계산기
          </DialogTitle>
          <DialogDescription className={textSizes.body}>
            대출 조건에 따른 월 상환액과 총 이자를 계산해보세요.
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <Tabs defaultValue="calculator" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="calculator">대출 계산</TabsTrigger>
              <TabsTrigger value="products">대출 상품 안내</TabsTrigger>
            </TabsList>

            <TabsContent value="calculator" className="space-y-6">
              {/* 대출 종류 선택 */}
              <div>
                <Label className={textSizes.subtitle}>대출 종류</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                  {loanTypes.map((loanType) => {
                    const Icon = loanType.icon;
                    return (
                      <Card 
                        key={loanType.id}
                        className={`cursor-pointer transition-all p-4 ${
                          selectedLoanType?.id === loanType.id 
                            ? 'ring-2 ring-primary bg-primary/5' 
                            : 'hover:shadow-md'
                        }`}
                        onClick={() => handleLoanTypeSelect(loanType)}
                      >
                        <CardContent className="p-0 text-center">
                          <Icon className="w-8 h-8 mx-auto mb-2 text-primary" />
                          <p className={`${textSizes.body} font-medium`}>{loanType.name}</p>
                          <p className={`${textSizes.small} text-muted-foreground`}>
                            {loanType.baseRate}%
                          </p>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>

              {/* 계산 입력 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="amount" className={textSizes.subtitle}>대출 금액 (원)</Label>
                    <Input
                      id="amount"
                      type="number"
                      value={calculationData.amount}
                      onChange={(e) => setCalculationData(prev => ({ ...prev, amount: e.target.value }))}
                      placeholder="예: 100,000,000"
                      className={fontSize === 'xl' ? 'h-12 text-lg' : 'h-10'}
                    />
                    {selectedLoanType && (
                      <p className={`${textSizes.small} text-muted-foreground mt-1`}>
                        최대 한도: {selectedLoanType.maxAmount.toLocaleString()}원
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="term" className={textSizes.subtitle}>대출 기간 (개월)</Label>
                    <Input
                      id="term"
                      type="number"
                      value={calculationData.term}
                      onChange={(e) => setCalculationData(prev => ({ ...prev, term: e.target.value }))}
                      placeholder="예: 360"
                      className={fontSize === 'xl' ? 'h-12 text-lg' : 'h-10'}
                    />
                    {selectedLoanType && (
                      <p className={`${textSizes.small} text-muted-foreground mt-1`}>
                        최대 기간: {selectedLoanType.maxTerm}개월
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="rate" className={textSizes.subtitle}>연 이자율 (%)</Label>
                    <Input
                      id="rate"
                      type="number"
                      step="0.1"
                      value={calculationData.rate}
                      onChange={(e) => setCalculationData(prev => ({ ...prev, rate: e.target.value }))}
                      placeholder="예: 3.5"
                      className={fontSize === 'xl' ? 'h-12 text-lg' : 'h-10'}
                    />
                  </div>

                  <div>
                    <Label className={textSizes.subtitle}>상환 방식</Label>
                    <Select 
                      value={calculationData.paymentMethod} 
                      onValueChange={(value) => setCalculationData(prev => ({ ...prev, paymentMethod: value }))}
                    >
                      <SelectTrigger className={fontSize === 'xl' ? 'h-12' : 'h-10'}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="equal">원리금균등상환</SelectItem>
                        <SelectItem value="equal-principal">원금균등상환</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button onClick={calculateLoan} className="w-full">
                    계산하기
                  </Button>
                </div>

                {/* 계산 결과 */}
                <div className="space-y-4">
                  {calculationResult ? (
                    <>
                      <Card className="bg-blue-50 border-blue-200">
                        <CardHeader>
                          <CardTitle className={`${textSizes.subtitle} text-blue-800`}>
                            {calculationResult.method} 결과
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className={`${textSizes.body} text-blue-700`}>
                                {calculationResult.method === '원금균등상환' ? '첫 달 상환액' : '월 상환액'}
                              </span>
                              <span className={`${textSizes.subtitle} font-bold text-blue-600`}>
                                {calculationResult.monthlyPayment.toLocaleString()}원
                              </span>
                            </div>
                            
                            {calculationResult.method === '원금균등상환' && (
                              <div className="flex justify-between">
                                <span className={`${textSizes.body} text-blue-700`}>월 원금</span>
                                <span className={`${textSizes.body} font-medium`}>
                                  {calculationResult.monthlyPrincipal.toLocaleString()}원
                                </span>
                              </div>
                            )}
                            
                            <div className="flex justify-between">
                              <span className={`${textSizes.body} text-blue-700`}>총 상환액</span>
                              <span className={`${textSizes.body} font-medium`}>
                                {calculationResult.totalPayment.toLocaleString()}원
                              </span>
                            </div>
                            
                            <div className="flex justify-between">
                              <span className={`${textSizes.body} text-blue-700`}>총 이자</span>
                              <span className={`${textSizes.body} font-medium text-red-600`}>
                                {calculationResult.totalInterest.toLocaleString()}원
                              </span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="bg-amber-50 border-amber-200">
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                            <div>
                              <p className={`${textSizes.body} text-amber-700`}>
                                <strong>참고사항:</strong>
                              </p>
                              <ul className={`${textSizes.small} text-amber-700 mt-1 space-y-1`}>
                                <li>• 실제 대출 금리는 개인 신용도에 따라 달라질 수 있습니다</li>
                                <li>• 각종 수수료는 별도입니다</li>
                                <li>• 중도상환 시 수수료가 발생할 수 있습니다</li>
                              </ul>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </>
                  ) : (
                    <Card className="bg-gray-50">
                      <CardContent className="p-8 text-center">
                        <Calculator className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <p className={`${textSizes.body} text-gray-600`}>
                          대출 조건을 입력하고 계산하기 버튼을 눌러주세요
                        </p>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="products" className="space-y-4">
              <div className="grid gap-4">
                {loanTypes.map((loanType) => {
                  const Icon = loanType.icon;
                  return (
                    <Card key={loanType.id}>
                      <CardHeader>
                        <CardTitle className={`${textSizes.subtitle} flex items-center gap-3`}>
                          <Icon className="w-6 h-6 text-primary" />
                          {loanType.name}
                          <Badge variant="outline">기준금리 {loanType.baseRate}%</Badge>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <p className={`${textSizes.small} text-muted-foreground`}>최대 한도</p>
                            <p className={`${textSizes.body} font-semibold`}>
                              {loanType.maxAmount.toLocaleString()}원
                            </p>
                          </div>
                          <div>
                            <p className={`${textSizes.small} text-muted-foreground`}>최대 기간</p>
                            <p className={`${textSizes.body} font-semibold`}>
                              {loanType.maxTerm}개월
                            </p>
                          </div>
                          <div>
                            <p className={`${textSizes.small} text-muted-foreground`}>특징</p>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {loanType.features.map((feature, index) => (
                                <Badge key={index} variant="secondary" className={textSizes.small}>
                                  {feature}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              <Card className="bg-red-50 border-red-200">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className={`${textSizes.subtitle} font-medium text-red-800 mb-2`}>
                        대출 시 주의사항
                      </p>
                      <ul className={`${textSizes.body} text-red-700 space-y-1`}>
                        <li>• 과도한 대출은 개인신용평점 하락의 원인이 됩니다</li>
                        <li>• 연체 시 신용등급 하락 및 연체이자가 발생합니다</li>
                        <li>• 담보대출의 경우 담보물 상실 위험이 있습니다</li>
                        <li>• 대출 전 상환 계획을 충분히 검토하시기 바랍니다</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}