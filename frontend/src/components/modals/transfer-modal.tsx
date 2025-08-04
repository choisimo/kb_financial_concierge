import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { AlertTriangle, Shield, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAccessibility } from '@/components/ui/accessibility-provider';

interface TransferModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TransferModal({ isOpen, onClose }: TransferModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    recipientName: '',
    recipientAccount: '',
    bank: '',
    amount: '',
    memo: '',
    password: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();
  const { fontSize } = useAccessibility();

  const resetForm = () => {
    setStep(1);
    setFormData({
      recipientName: '',
      recipientAccount: '',
      bank: '',
      amount: '',
      memo: '',
      password: ''
    });
    setIsProcessing(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (!formData.recipientName || !formData.recipientAccount || !formData.bank || !formData.amount) {
        toast({
          title: "입력 오류",
          description: "모든 필수 정보를 입력해주세요.",
          variant: "destructive"
        });
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!formData.password) {
        toast({
          title: "인증 오류",
          description: "거래 비밀번호를 입력해주세요.",
          variant: "destructive"
        });
        return;
      }
      setStep(3);
      processTransfer();
    }
  };

  const processTransfer = async () => {
    setIsProcessing(true);
    
    // 송금 처리 시뮬레이션
    setTimeout(() => {
      setIsProcessing(false);
      setStep(4);
      toast({
        title: "송금 완료",
        description: `${formData.recipientName}님께 ${parseInt(formData.amount).toLocaleString()}원이 성공적으로 송금되었습니다.`,
      });
    }, 3000);
  };

  const getTextSize = () => {
    if (fontSize === 'xl') return {
      title: 'text-xl',
      subtitle: 'text-lg',
      body: 'text-base'
    };
    if (fontSize === 'large') return {
      title: 'text-lg',
      subtitle: 'text-base',
      body: 'text-sm'
    };
    return {
      title: 'text-base',
      subtitle: 'text-sm',
      body: 'text-xs'
    };
  };

  const textSizes = getTextSize();

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="recipientName" className={textSizes.subtitle}>받는 분 성함 *</Label>
                <Input
                  id="recipientName"
                  value={formData.recipientName}
                  onChange={(e) => setFormData(prev => ({ ...prev, recipientName: e.target.value }))}
                  placeholder="받는 분의 성함을 입력하세요"
                  className={fontSize === 'xl' ? 'h-12 text-lg' : 'h-10'}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="bank" className={textSizes.subtitle}>받는 은행 *</Label>
                  <Select value={formData.bank} onValueChange={(value) => setFormData(prev => ({ ...prev, bank: value }))}>
                    <SelectTrigger className={fontSize === 'xl' ? 'h-12' : 'h-10'}>
                      <SelectValue placeholder="은행 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kb">KB국민은행</SelectItem>
                      <SelectItem value="shinhan">신한은행</SelectItem>
                      <SelectItem value="woori">우리은행</SelectItem>
                      <SelectItem value="hana">하나은행</SelectItem>
                      <SelectItem value="nh">NH농협은행</SelectItem>
                      <SelectItem value="ibk">IBK기업은행</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="recipientAccount" className={textSizes.subtitle}>계좌번호 *</Label>
                  <Input
                    id="recipientAccount"
                    value={formData.recipientAccount}
                    onChange={(e) => setFormData(prev => ({ ...prev, recipientAccount: e.target.value }))}
                    placeholder="계좌번호 입력"
                    className={fontSize === 'xl' ? 'h-12 text-lg' : 'h-10'}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="amount" className={textSizes.subtitle}>송금액 *</Label>
                <Input
                  id="amount"
                  type="number"
                  value={formData.amount}
                  onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                  placeholder="송금할 금액을 입력하세요"
                  className={fontSize === 'xl' ? 'h-12 text-lg' : 'h-10'}
                />
                {formData.amount && (
                  <p className={`${textSizes.body} text-muted-foreground mt-1`}>
                    {parseInt(formData.amount).toLocaleString()}원
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="memo" className={textSizes.subtitle}>메모 (선택)</Label>
                <Input
                  id="memo"
                  value={formData.memo}
                  onChange={(e) => setFormData(prev => ({ ...prev, memo: e.target.value }))}
                  placeholder="송금 목적이나 메시지를 입력하세요"
                  className={fontSize === 'xl' ? 'h-12 text-lg' : 'h-10'}
                />
              </div>
            </div>

            <Card className="bg-amber-50 border-amber-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className={`${textSizes.subtitle} font-medium text-amber-800`}>
                      보이스피싱 주의사항
                    </p>
                    <p className={`${textSizes.body} text-amber-700`}>
                      • 모르는 사람이 요청한 송금은 하지 마세요<br />
                      • 공무원이나 금융기관 직원이 송금을 요구하지 않습니다<br />
                      • 의심스러우면 먼저 가족이나 지인에게 확인하세요
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <Card className="p-6">
              <CardContent className="p-0 space-y-4">
                <div className="text-center">
                  <h3 className={`${textSizes.title} font-semibold mb-4`}>송금 정보 확인</h3>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className={`${textSizes.body} text-muted-foreground`}>받는 분</span>
                    <span className={`${textSizes.body} font-medium`}>{formData.recipientName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={`${textSizes.body} text-muted-foreground`}>받는 계좌</span>
                    <span className={`${textSizes.body} font-medium`}>{formData.bank} {formData.recipientAccount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={`${textSizes.body} text-muted-foreground`}>송금액</span>
                    <span className={`${textSizes.subtitle} font-bold text-primary`}>
                      {parseInt(formData.amount).toLocaleString()}원
                    </span>
                  </div>
                  {formData.memo && (
                    <div className="flex justify-between">
                      <span className={`${textSizes.body} text-muted-foreground`}>메모</span>
                      <span className={`${textSizes.body} font-medium`}>{formData.memo}</span>
                    </div>
                  )}
                  <Separator />
                  <div className="flex justify-between">
                    <span className={`${textSizes.body} text-muted-foreground`}>수수료</span>
                    <span className={`${textSizes.body} font-medium`}>무료</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={`${textSizes.subtitle} font-semibold`}>총 금액</span>
                    <span className={`${textSizes.subtitle} font-bold text-primary`}>
                      {parseInt(formData.amount).toLocaleString()}원
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div>
              <Label htmlFor="password" className={textSizes.subtitle}>거래 비밀번호 *</Label>
              <Input
                id="password"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                placeholder="거래 비밀번호 6자리"
                maxLength={6}
                className={fontSize === 'xl' ? 'h-12 text-lg' : 'h-10'}
              />
            </div>

            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className={`${textSizes.body} text-blue-700`}>
                      안전한 송금을 위해 추가 보안 인증이 진행됩니다.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6 text-center">
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center animate-pulse">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className={`${textSizes.title} font-semibold mb-2`}>송금 처리 중...</h3>
                <p className={`${textSizes.body} text-muted-foreground`}>
                  안전한 송금을 위해 보안 검증을 진행하고 있습니다.
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className={`${textSizes.body} text-green-700`}>계좌 정보 확인 완료</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className={`${textSizes.body} text-green-700`}>보안 검증 완료</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                <Clock className="w-5 h-5 text-blue-600 animate-spin" />
                <span className={`${textSizes.body} text-blue-700`}>송금 처리 중...</span>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6 text-center">
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-green-600" />
              </div>
              <div>
                <h3 className={`${textSizes.title} font-semibold mb-2 text-green-600`}>송금 완료!</h3>
                <p className={`${textSizes.body} text-muted-foreground`}>
                  {formData.recipientName}님께 성공적으로 송금되었습니다.
                </p>
              </div>
            </div>

            <Card className="p-4 bg-green-50 border-green-200">
              <CardContent className="p-0 space-y-2">
                <div className="flex justify-between">
                  <span className={`${textSizes.body} text-green-700`}>받는 분</span>
                  <span className={`${textSizes.body} font-medium text-green-800`}>{formData.recipientName}</span>
                </div>
                <div className="flex justify-between">
                  <span className={`${textSizes.body} text-green-700`}>송금액</span>
                  <span className={`${textSizes.subtitle} font-bold text-green-800`}>
                    {parseInt(formData.amount).toLocaleString()}원
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className={`${textSizes.body} text-green-700`}>처리 시간</span>
                  <span className={`${textSizes.body} font-medium text-green-800`}>
                    {new Date().toLocaleString('ko-KR')}
                  </span>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button variant="outline" onClick={handleClose} className="flex-1">
                확인
              </Button>
              <Button onClick={() => { resetForm(); setStep(1); }} className="flex-1">
                추가 송금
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
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className={`${textSizes.title} flex items-center gap-2`}>
            <ArrowRight className="w-5 h-5 text-primary" />
            송금하기
            {step < 4 && (
              <span className={`ml-auto ${textSizes.body} text-muted-foreground`}>
                {step}/3 단계
              </span>
            )}
          </DialogTitle>
          <DialogDescription className={textSizes.body}>
            {step === 1 && "송금할 정보를 입력해주세요."}
            {step === 2 && "송금 정보를 확인하고 거래 비밀번호를 입력해주세요."}
            {step === 3 && "송금을 처리하고 있습니다. 잠시만 기다려주세요."}
            {step === 4 && "송금이 성공적으로 완료되었습니다."}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          {renderStepContent()}
        </div>

        {step < 3 && (
          <DialogFooter>
            {step > 1 && (
              <Button variant="outline" onClick={() => setStep(step - 1)}>
                이전
              </Button>
            )}
            <Button onClick={handleNextStep} disabled={isProcessing}>
              {step === 1 ? "다음" : "송금하기"}
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}