import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  PiggyBank, 
  TrendingUp, 
  Calendar, 
  DollarSign,
  Target,
  Star,
  CheckCircle2,
  Calculator
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAccessibility } from '@/components/ui/accessibility-provider';

interface SavingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SavingsProduct {
  id: string;
  name: string;
  type: string;
  interestRate: number;
  minAmount: number;
  maxAmount: number;
  term: number;
  features: string[];
  popular?: boolean;
  recommended?: boolean;
}

const savingsProducts: SavingsProduct[] = [
  {
    id: '1',
    name: '자유적금',
    type: '자유적립식',
    interestRate: 3.5,
    minAmount: 10000,
    maxAmount: 1000000,
    term: 12,
    features: ['자유납입', '중도해지 가능', '이자 우대'],
    popular: true
  },
  {
    id: '2',
    name: '목표달성적금',
    type: '정액적립식',
    interestRate: 4.2,
    minAmount: 50000,
    maxAmount: 500000,
    term: 24,
    features: ['목표 설정', '달성 시 금리 우대', '자동이체'],
    recommended: true
  },
  {
    id: '3',
    name: '청년적금',
    type: '정액적립식',
    interestRate: 4.8,
    minAmount: 100000,
    maxAmount: 300000,
    term: 36,
    features: ['청년 전용', '높은 금리', '정부지원'],
  },
  {
    id: '4',
    name: '시니어적금',
    type: '자유적립식',
    interestRate: 3.8,
    minAmount: 10000,
    maxAmount: 2000000,
    term: 12,
    features: ['시니어 전용', '유연한 납입', '우대 금리'],
  }
];

export function SavingsModal({ isOpen, onClose }: SavingsModalProps) {
  const [selectedProduct, setSelectedProduct] = useState<SavingsProduct | null>(null);
  const [step, setStep] = useState(1);
  const [applicationData, setApplicationData] = useState({
    monthlyAmount: '',
    targetAmount: '',
    purpose: '',
    autoTransfer: true,
    accountNumber: ''
  });
  const { toast } = useToast();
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

  const calculateExpectedReturn = () => {
    if (!selectedProduct || !applicationData.monthlyAmount) return 0;
    
    const monthlyAmount = parseInt(applicationData.monthlyAmount);
    const term = selectedProduct.term;
    const rate = selectedProduct.interestRate / 100 / 12;
    
    // 복리 계산
    let total = 0;
    for (let i = 0; i < term; i++) {
      total = (total + monthlyAmount) * (1 + rate);
    }
    
    return Math.floor(total);
  };

  const handleProductSelect = (product: SavingsProduct) => {
    setSelectedProduct(product);
    setStep(2);
  };

  const handleApplicationSubmit = () => {
    if (!applicationData.monthlyAmount || !applicationData.accountNumber) {
      toast({
        title: "입력 오류",
        description: "모든 필수 정보를 입력해주세요.",
        variant: "destructive"
      });
      return;
    }
    
    setStep(3);
    toast({
      title: "적금 가입 신청 완료",
      description: `${selectedProduct?.name} 가입이 신청되었습니다.`,
    });
  };

  const resetForm = () => {
    setStep(1);
    setSelectedProduct(null);
    setApplicationData({
      monthlyAmount: '',
      targetAmount: '',
      purpose: '',
      autoTransfer: true,
      accountNumber: ''
    });
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <Tabs defaultValue="products" className="space-y-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="products">적금 상품</TabsTrigger>
                <TabsTrigger value="calculator">적금 계산기</TabsTrigger>
              </TabsList>

              <TabsContent value="products" className="space-y-4">
                <div className="grid gap-4">
                  {savingsProducts.map((product) => (
                    <Card 
                      key={product.id}
                      className="cursor-pointer hover:shadow-md transition-all"
                      onClick={() => handleProductSelect(product)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <CardTitle className={`${textSizes.subtitle} flex items-center gap-2`}>
                            <PiggyBank className="w-5 h-5 text-primary" />
                            {product.name}
                            {product.popular && <Badge variant="destructive">인기</Badge>}
                            {product.recommended && <Badge variant="default">추천</Badge>}
                          </CardTitle>
                          <div className="text-right">
                            <p className={`${textSizes.subtitle} font-bold text-primary`}>
                              연 {product.interestRate}%
                            </p>
                            <p className={`${textSizes.small} text-muted-foreground`}>
                              {product.term}개월
                            </p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <p className="text-muted-foreground">납입방식</p>
                              <p className="font-medium">{product.type}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">납입한도</p>
                              <p className="font-medium">
                                {product.minAmount.toLocaleString()}원 ~ {product.maxAmount.toLocaleString()}원
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex flex-wrap gap-1">
                            {product.features.map((feature, index) => (
                              <Badge key={index} variant="secondary" className={textSizes.small}>
                                {feature}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="calculator" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className={`${textSizes.subtitle} flex items-center gap-2`}>
                      <Calculator className="w-5 h-5" />
                      적금 수익 계산기
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="calc-amount">월 납입액 (원)</Label>
                        <Input
                          id="calc-amount"
                          type="number"
                          placeholder="예: 100,000"
                          className={fontSize === 'xl' ? 'h-12' : 'h-10'}
                        />
                      </div>
                      <div>
                        <Label htmlFor="calc-term">가입기간 (개월)</Label>
                        <Select>
                          <SelectTrigger className={fontSize === 'xl' ? 'h-12' : 'h-10'}>
                            <SelectValue placeholder="기간 선택" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="12">12개월</SelectItem>
                            <SelectItem value="24">24개월</SelectItem>
                            <SelectItem value="36">36개월</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="calc-rate">예상 금리 (%)</Label>
                      <Input
                        id="calc-rate"
                        type="number"
                        step="0.1"
                        placeholder="예: 3.5"
                        className={fontSize === 'xl' ? 'h-12' : 'h-10'}
                      />
                    </div>

                    <Button className="w-full">계산하기</Button>

                    <Card className="bg-blue-50 border-blue-200">
                      <CardContent className="p-4">
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className={textSizes.body}>총 납입금액</span>
                            <span className={`${textSizes.body} font-medium`}>2,400,000원</span>
                          </div>
                          <div className="flex justify-between">
                            <span className={textSizes.body}>예상 이자</span>
                            <span className={`${textSizes.body} font-medium text-blue-600`}>+84,000원</span>
                          </div>
                          <div className="flex justify-between border-t pt-2">
                            <span className={`${textSizes.subtitle} font-semibold`}>예상 수령액</span>
                            <span className={`${textSizes.subtitle} font-bold text-primary`}>2,484,000원</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <Card className="bg-primary/5 border-primary/20">
              <CardHeader>
                <CardTitle className={`${textSizes.subtitle} flex items-center gap-2`}>
                  <PiggyBank className="w-5 h-5 text-primary" />
                  {selectedProduct?.name} 가입 신청
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">금리</p>
                    <p className="font-semibold text-primary">연 {selectedProduct?.interestRate}%</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">가입기간</p>
                    <p className="font-semibold">{selectedProduct?.term}개월</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <div>
                <Label htmlFor="monthlyAmount" className={textSizes.subtitle}>월 납입액 *</Label>
                <Input
                  id="monthlyAmount"
                  type="number"
                  value={applicationData.monthlyAmount}
                  onChange={(e) => setApplicationData(prev => ({ ...prev, monthlyAmount: e.target.value }))}
                  placeholder={`최소 ${selectedProduct?.minAmount.toLocaleString()}원`}
                  className={fontSize === 'xl' ? 'h-12 text-lg' : 'h-10'}
                />
                <p className={`${textSizes.small} text-muted-foreground mt-1`}>
                  납입 가능 범위: {selectedProduct?.minAmount.toLocaleString()}원 ~ {selectedProduct?.maxAmount.toLocaleString()}원
                </p>
              </div>

              <div>
                <Label htmlFor="targetAmount" className={textSizes.subtitle}>목표 금액 (선택)</Label>
                <Input
                  id="targetAmount"
                  type="number"
                  value={applicationData.targetAmount}
                  onChange={(e) => setApplicationData(prev => ({ ...prev, targetAmount: e.target.value }))}
                  placeholder="예: 5,000,000"
                  className={fontSize === 'xl' ? 'h-12 text-lg' : 'h-10'}
                />
              </div>

              <div>
                <Label htmlFor="purpose" className={textSizes.subtitle}>적금 목적</Label>
                <Select value={applicationData.purpose} onValueChange={(value) => 
                  setApplicationData(prev => ({ ...prev, purpose: value }))
                }>
                  <SelectTrigger className={fontSize === 'xl' ? 'h-12' : 'h-10'}>
                    <SelectValue placeholder="적금 목적을 선택하세요" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="house">주택 구입</SelectItem>
                    <SelectItem value="car">자동차 구입</SelectItem>
                    <SelectItem value="marriage">결혼 자금</SelectItem>
                    <SelectItem value="education">교육비</SelectItem>
                    <SelectItem value="travel">여행 자금</SelectItem>
                    <SelectItem value="emergency">비상금</SelectItem>
                    <SelectItem value="retirement">노후 준비</SelectItem>
                    <SelectItem value="other">기타</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="accountNumber" className={textSizes.subtitle}>출금 계좌 *</Label>
                <Select value={applicationData.accountNumber} onValueChange={(value) => 
                  setApplicationData(prev => ({ ...prev, accountNumber: value }))
                }>
                  <SelectTrigger className={fontSize === 'xl' ? 'h-12' : 'h-10'}>
                    <SelectValue placeholder="자동이체할 계좌를 선택하세요" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="123-456-789012">주거래 통장 (123-456-789012)</SelectItem>
                    <SelectItem value="555-777-999111">비상금 통장 (555-777-999111)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {applicationData.monthlyAmount && (
              <Card className="bg-green-50 border-green-200">
                <CardHeader>
                  <CardTitle className={`${textSizes.subtitle} text-green-800`}>예상 수익 계산</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className={`${textSizes.body} text-green-700`}>월 납입액</span>
                      <span className={`${textSizes.body} font-medium`}>
                        {parseInt(applicationData.monthlyAmount).toLocaleString()}원
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className={`${textSizes.body} text-green-700`}>총 납입금액</span>
                      <span className={`${textSizes.body} font-medium`}>
                        {(parseInt(applicationData.monthlyAmount) * (selectedProduct?.term || 0)).toLocaleString()}원
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className={`${textSizes.body} text-green-700`}>예상 이자</span>
                      <span className={`${textSizes.body} font-medium text-green-600`}>
                        +{(calculateExpectedReturn() - (parseInt(applicationData.monthlyAmount) * (selectedProduct?.term || 0))).toLocaleString()}원
                      </span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className={`${textSizes.subtitle} font-semibold text-green-800`}>만기 수령액</span>
                      <span className={`${textSizes.subtitle} font-bold text-green-600`}>
                        {calculateExpectedReturn().toLocaleString()}원
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        );

      case 3:
        return (
          <div className="space-y-6 text-center">
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-green-600" />
              </div>
              <div>
                <h3 className={`${textSizes.title} font-semibold mb-2 text-green-600`}>적금 가입 신청 완료!</h3>
                <p className={`${textSizes.body} text-muted-foreground`}>
                  {selectedProduct?.name} 가입이 신청되었습니다.
                </p>
              </div>
            </div>

            <Card className="p-4 bg-green-50 border-green-200">
              <CardContent className="p-0 space-y-2">
                <div className="flex justify-between">
                  <span className={`${textSizes.body} text-green-700`}>상품명</span>
                  <span className={`${textSizes.body} font-medium text-green-800`}>{selectedProduct?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className={`${textSizes.body} text-green-700`}>월 납입액</span>
                  <span className={`${textSizes.body} font-medium text-green-800`}>
                    {parseInt(applicationData.monthlyAmount).toLocaleString()}원
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className={`${textSizes.body} text-green-700`}>가입기간</span>
                  <span className={`${textSizes.body} font-medium text-green-800`}>{selectedProduct?.term}개월</span>
                </div>
                <div className="flex justify-between">
                  <span className={`${textSizes.body} text-green-700`}>예상 수령액</span>
                  <span className={`${textSizes.subtitle} font-bold text-green-800`}>
                    {calculateExpectedReturn().toLocaleString()}원
                  </span>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-2 text-left">
              <h4 className={`${textSizes.subtitle} font-semibold`}>다음 단계</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-blue-600" />
                  <span className={`${textSizes.body} text-blue-700`}>신분증 확인 (1-2일 소요)</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />
                  <span className={`${textSizes.body} text-gray-600`}>적금 계좌 개설</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />
                  <span className={`${textSizes.body} text-gray-600`}>첫 번째 자동이체 실행</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={handleClose} className="flex-1">
                확인
              </Button>
              <Button onClick={() => { resetForm(); setStep(1); }} className="flex-1">
                다른 상품 보기
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className={`${textSizes.title} flex items-center gap-2`}>
            <PiggyBank className="w-5 h-5 text-primary" />
            적금 가입
            {step < 3 && (
              <span className={`ml-auto ${textSizes.body} text-muted-foreground`}>
                {step}/2 단계
              </span>
            )}
          </DialogTitle>
          <DialogDescription className={textSizes.body}>
            {step === 1 && "맞춤형 적금 상품을 선택해보세요."}
            {step === 2 && "적금 가입 정보를 입력해주세요."}
            {step === 3 && "적금 가입 신청이 완료되었습니다."}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          {renderStepContent()}
        </div>

        {step === 2 && (
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setStep(1)}>
              이전
            </Button>
            <Button onClick={handleApplicationSubmit} className="flex-1">
              가입 신청
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}