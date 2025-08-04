import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Phone, 
  MessageCircle, 
  Video, 
  Clock,
  User,
  Star,
  PhoneCall,
  MessageSquare,
  VideoIcon,
  CheckCircle2,
  Timer
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAccessibility } from '@/components/ui/accessibility-provider';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Consultant {
  id: string;
  name: string;
  title: string;
  experience: string;
  rating: number;
  availability: 'available' | 'busy' | 'offline';
  specialties: string[];
  image?: string;
}

const mockConsultants: Consultant[] = [
  {
    id: '1',
    name: '김은영 상담사',
    title: '시니어 금융 전문가',
    experience: '15년 경력',
    rating: 4.9,
    availability: 'available',
    specialties: ['송금', '적금', '대출상담', '보이스피싱 예방']
  },
  {
    id: '2',
    name: '박민수 상담사', 
    title: '투자 전문가',
    experience: '12년 경력',
    rating: 4.8,
    availability: 'available',
    specialties: ['투자상품', '연금', '보험', '자산관리']
  },
  {
    id: '3',
    name: '이정미 상담사',
    title: '디지털 뱅킹 전문가', 
    experience: '8년 경력',
    rating: 4.7,
    availability: 'busy',
    specialties: ['모바일뱅킹', 'AI서비스', '보안', '디지털 금융']
  }
];

export function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const [step, setStep] = useState(1);
  const [consultationType, setConsultationType] = useState<'voice' | 'chat' | 'video'>('voice');
  const [selectedConsultant, setSelectedConsultant] = useState<Consultant | null>(null);
  const [consultationData, setConsultationData] = useState({
    category: '',
    urgency: '',
    description: '',
    name: '',
    phone: '',
    preferredTime: ''
  });
  const [isConnecting, setIsConnecting] = useState(false);
  const { toast } = useToast();
  const { fontSize } = useAccessibility();

  const resetForm = () => {
    setStep(1);
    setConsultationType('voice');
    setSelectedConsultant(null);
    setConsultationData({
      category: '',
      urgency: '',
      description: '',
      name: '',
      phone: '',
      preferredTime: ''
    });
    setIsConnecting(false);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleNextStep = () => {
    if (step === 1 && (!consultationData.category || !consultationData.urgency)) {
      toast({
        title: "입력 오류",
        description: "상담 분야와 긴급도를 선택해주세요.",
        variant: "destructive"
      });
      return;
    }
    if (step === 2 && !selectedConsultant) {
      toast({
        title: "선택 오류", 
        description: "상담사를 선택해주세요.",
        variant: "destructive"
      });
      return;
    }
    if (step === 3 && (!consultationData.name || !consultationData.phone)) {
      toast({
        title: "입력 오류",
        description: "이름과 연락처를 입력해주세요.",
        variant: "destructive"
      });
      return;
    }
    setStep(step + 1);
  };

  const handleStartConsultation = () => {
    setIsConnecting(true);
    
    setTimeout(() => {
      setIsConnecting(false);
      setStep(5);
      toast({
        title: "상담 연결 완료",
        description: `${selectedConsultant?.name}와 상담이 시작되었습니다.`,
      });
    }, 3000);
  };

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

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <Label className={textSizes.subtitle}>상담 방법 선택</Label>
              <div className="grid grid-cols-3 gap-4 mt-2">
                <Card 
                  className={`cursor-pointer transition-all p-4 ${
                    consultationType === 'voice' ? 'ring-2 ring-primary bg-primary/5' : 'hover:shadow-md'
                  }`}
                  onClick={() => setConsultationType('voice')}
                >
                  <CardContent className="p-0 text-center">
                    <Phone className="w-8 h-8 mx-auto mb-2 text-primary" />
                    <p className={`${textSizes.body} font-medium`}>음성 통화</p>
                    <p className={`${textSizes.small} text-muted-foreground`}>즉시 연결</p>
                  </CardContent>
                </Card>

                <Card 
                  className={`cursor-pointer transition-all p-4 ${
                    consultationType === 'chat' ? 'ring-2 ring-primary bg-primary/5' : 'hover:shadow-md'
                  }`}
                  onClick={() => setConsultationType('chat')}
                >
                  <CardContent className="p-0 text-center">
                    <MessageCircle className="w-8 h-8 mx-auto mb-2 text-primary" />
                    <p className={`${textSizes.body} font-medium`}>채팅 상담</p>
                    <p className={`${textSizes.small} text-muted-foreground`}>문자로 상담</p>
                  </CardContent>
                </Card>

                <Card 
                  className={`cursor-pointer transition-all p-4 ${
                    consultationType === 'video' ? 'ring-2 ring-primary bg-primary/5' : 'hover:shadow-md'
                  }`}
                  onClick={() => setConsultationType('video')}
                >
                  <CardContent className="p-0 text-center">
                    <Video className="w-8 h-8 mx-auto mb-2 text-primary" />
                    <p className={`${textSizes.body} font-medium`}>화상 상담</p>
                    <p className={`${textSizes.small} text-muted-foreground`}>얼굴 보며 상담</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="category" className={textSizes.subtitle}>상담 분야 *</Label>
                <Select value={consultationData.category} onValueChange={(value) => 
                  setConsultationData(prev => ({ ...prev, category: value }))
                }>
                  <SelectTrigger className={fontSize === 'xl' ? 'h-12' : 'h-10'}>
                    <SelectValue placeholder="상담 분야를 선택하세요" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="transfer">송금/이체</SelectItem>
                    <SelectItem value="savings">적금/예금</SelectItem>
                    <SelectItem value="loan">대출</SelectItem>
                    <SelectItem value="investment">투자/펀드</SelectItem>
                    <SelectItem value="insurance">보험</SelectItem>
                    <SelectItem value="security">보이스피싱/보안</SelectItem>
                    <SelectItem value="digital">모바일뱅킹</SelectItem>
                    <SelectItem value="other">기타</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="urgency" className={textSizes.subtitle}>긴급도 *</Label>
                <Select value={consultationData.urgency} onValueChange={(value) => 
                  setConsultationData(prev => ({ ...prev, urgency: value }))
                }>
                  <SelectTrigger className={fontSize === 'xl' ? 'h-12' : 'h-10'}>
                    <SelectValue placeholder="긴급도를 선택하세요" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="urgent">긴급 (즉시 상담 필요)</SelectItem>
                    <SelectItem value="high">높음 (오늘 중)</SelectItem>
                    <SelectItem value="normal">보통 (1-2일 내)</SelectItem>
                    <SelectItem value="low">낮음 (일주일 내)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="description" className={textSizes.subtitle}>상담 내용 (선택)</Label>
                <Textarea
                  id="description"
                  value={consultationData.description}
                  onChange={(e) => setConsultationData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="상담하고 싶은 내용을 간단히 설명해주세요"
                  className={fontSize === 'xl' ? 'min-h-[100px]' : 'min-h-[80px]'}
                />
              </div>
            </div>
          </div>
        );

      case 2:
        const availableConsultants = mockConsultants.filter(c => c.availability === 'available');
        
        return (
          <div className="space-y-4">
            <div className="text-center mb-4">
              <h3 className={`${textSizes.title} font-semibold`}>상담사 선택</h3>
              <p className={`${textSizes.body} text-muted-foreground`}>
                {consultationData.category} 분야 전문 상담사들입니다
              </p>
            </div>

            <div className="space-y-4">
              {availableConsultants.map((consultant) => (
                <Card 
                  key={consultant.id}
                  className={`cursor-pointer transition-all ${
                    selectedConsultant?.id === consultant.id 
                      ? 'ring-2 ring-primary bg-primary/5' 
                      : 'hover:shadow-md'
                  }`}
                  onClick={() => setSelectedConsultant(consultant)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                        <User className="w-8 h-8 text-primary" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className={`${textSizes.subtitle} font-semibold`}>{consultant.name}</h4>
                          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                            <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                            상담 가능
                          </Badge>
                        </div>
                        
                        <p className={`${textSizes.body} text-muted-foreground mb-2`}>
                          {consultant.title} • {consultant.experience}
                        </p>
                        
                        <div className="flex items-center gap-1 mb-3">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className={`${textSizes.small} font-medium`}>{consultant.rating}</span>
                          <span className={`${textSizes.small} text-muted-foreground ml-2`}>
                            평균 상담 시간: 15분
                          </span>
                        </div>
                        
                        <div className="flex flex-wrap gap-1">
                          {consultant.specialties.map((specialty, index) => (
                            <Badge key={index} variant="secondary" className={textSizes.small}>
                              {specialty}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className={`${textSizes.title} font-semibold mb-2`}>연락처 정보</h3>
              <p className={`${textSizes.body} text-muted-foreground`}>
                상담을 위한 기본 정보를 입력해주세요
              </p>
            </div>

            <Card className="p-4 bg-blue-50 border-blue-200">
              <CardContent className="p-0">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className={`${textSizes.subtitle} font-medium`}>{selectedConsultant?.name}</h4>
                    <p className={`${textSizes.body} text-muted-foreground`}>{selectedConsultant?.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      {consultationType === 'voice' && <PhoneCall className="w-4 h-4" />}
                      {consultationType === 'chat' && <MessageSquare className="w-4 h-4" />}
                      {consultationType === 'video' && <VideoIcon className="w-4 h-4" />}
                      <span className={`${textSizes.small} capitalize`}>
                        {consultationType === 'voice' ? '음성 통화' : 
                         consultationType === 'chat' ? '채팅 상담' : '화상 상담'} 상담
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <div>
                <Label htmlFor="name" className={textSizes.subtitle}>성함 *</Label>
                <Input
                  id="name"
                  value={consultationData.name}
                  onChange={(e) => setConsultationData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="실명을 입력해주세요"
                  className={fontSize === 'xl' ? 'h-12 text-lg' : 'h-10'}
                />
              </div>

              <div>
                <Label htmlFor="phone" className={textSizes.subtitle}>연락처 *</Label>
                <Input
                  id="phone"
                  value={consultationData.phone}
                  onChange={(e) => setConsultationData(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="010-0000-0000"
                  className={fontSize === 'xl' ? 'h-12 text-lg' : 'h-10'}
                />
              </div>

              <div>
                <Label htmlFor="preferredTime" className={textSizes.subtitle}>희망 상담 시간 (선택)</Label>
                <Select value={consultationData.preferredTime} onValueChange={(value) => 
                  setConsultationData(prev => ({ ...prev, preferredTime: value }))
                }>
                  <SelectTrigger className={fontSize === 'xl' ? 'h-12' : 'h-10'}>
                    <SelectValue placeholder="희망 시간대를 선택하세요" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="now">지금 즉시</SelectItem>
                    <SelectItem value="30min">30분 후</SelectItem>
                    <SelectItem value="1hour">1시간 후</SelectItem>
                    <SelectItem value="today">오늘 중</SelectItem>
                    <SelectItem value="tomorrow">내일</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6 text-center">
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center animate-pulse">
                <Timer className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className={`${textSizes.title} font-semibold mb-2`}>상담사 연결 중...</h3>
                <p className={`${textSizes.body} text-muted-foreground`}>
                  {selectedConsultant?.name}와 연결하고 있습니다.
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className={`${textSizes.body} text-green-700`}>상담사 확인 완료</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span className={`${textSizes.body} text-green-700`}>연결 준비 완료</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                <Timer className="w-5 h-5 text-blue-600 animate-spin" />
                <span className={`${textSizes.body} text-blue-700`}>상담사 연결 중...</span>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6 text-center">
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-green-600" />
              </div>
              <div>
                <h3 className={`${textSizes.title} font-semibold mb-2 text-green-600`}>상담 연결 완료!</h3>
                <p className={`${textSizes.body} text-muted-foreground`}>
                  {selectedConsultant?.name}와 상담이 시작되었습니다.
                </p>
              </div>
            </div>

            <Card className="p-4 bg-green-50 border-green-200">
              <CardContent className="p-0 space-y-2">
                <div className="flex justify-between">
                  <span className={`${textSizes.body} text-green-700`}>상담사</span>
                  <span className={`${textSizes.body} font-medium text-green-800`}>{selectedConsultant?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className={`${textSizes.body} text-green-700`}>상담 방법</span>
                  <span className={`${textSizes.body} font-medium text-green-800`}>
                    {consultationType === 'voice' ? '음성 통화' : 
                     consultationType === 'chat' ? '채팅 상담' : '화상 상담'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className={`${textSizes.body} text-green-700`}>연결 시간</span>
                  <span className={`${textSizes.body} font-medium text-green-800`}>
                    {new Date().toLocaleTimeString('ko-KR')}
                  </span>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button variant="outline" onClick={handleClose} className="flex-1">
                상담 종료
              </Button>
              <Button onClick={() => { resetForm(); setStep(1); }} className="flex-1">
                새 상담 시작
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
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className={`${textSizes.title} flex items-center gap-2`}>
            <Phone className="w-5 h-5 text-primary" />
            상담원 연결
            {step < 5 && (
              <span className={`ml-auto ${textSizes.body} text-muted-foreground`}>
                {step}/4 단계
              </span>
            )}
          </DialogTitle>
          <DialogDescription className={textSizes.body}>
            전문 상담사와 1:1 금융 상담을 받아보세요.
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          {renderStepContent()}
        </div>

        {step < 4 && (
          <div className="flex gap-3">
            {step > 1 && (
              <Button variant="outline" onClick={() => setStep(step - 1)}>
                이전
              </Button>
            )}
            <Button onClick={step === 3 ? handleStartConsultation : handleNextStep} className="flex-1">
              {step === 1 ? "다음" : step === 2 ? "선택" : "상담 시작"}
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}