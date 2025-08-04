import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { 
  MessageCircle, 
  Mic, 
  Send, 
  User, 
  Bot,
  Smile,
  MicOff,
  Volume2
} from 'lucide-react';
import { useAccessibility } from '@/components/ui/accessibility-provider';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

const initialMessages: Message[] = [
  {
    id: '1',
    type: 'ai',
    content: '안녕하세요! AI 금융 컨시어지입니다. 어떤 도움이 필요하신가요? 음성으로도 말씀해주시면 됩니다.',
    timestamp: new Date()
  }
];

const suggestedQuestions = [
  '잔액 확인해줘',
  '어머니께 용돈 보내기',
  '적금 상품 추천해줘',
  '대출 이자율 알려줘',
  '보이스피싱인지 확인해줘'
];

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { fontSize, userType } = useAccessibility();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: content.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // AI 응답 시뮬레이션
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: getAIResponse(content),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const getAIResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes('잔액')) {
      return '현재 주거래 계좌의 잔액은 1,234,567원입니다. 최근 7일간 사용 내역도 함께 보여드릴까요?';
    } else if (input.includes('송금') || input.includes('보내')) {
      return '송금 도움을 드리겠습니다. 받는 분의 성함과 금액을 말씀해주세요. 보안을 위해 추가 인증이 필요할 수 있습니다.';
    } else if (input.includes('적금')) {
      return '현재 가입 가능한 적금 상품을 추천해드리겠습니다. 월 납입 가능 금액과 목표 기간을 알려주시면 더 정확한 상품을 안내해드릴 수 있습니다.';
    } else if (input.includes('보이스피싱')) {
      return '보이스피싱 의심 상황이시군요. 절대 개인정보나 비밀번호를 알려주지 마세요. 의심스러운 전화는 즉시 끊고 공식 고객센터로 문의해주세요.';
    } else {
      return '죄송합니다. 정확히 이해하지 못했습니다. 다시 한 번 말씀해주시거나, 아래 추천 질문을 선택해주세요.';
    }
  };

  const handleVoiceToggle = () => {
    setIsListening(!isListening);
    // 실제 음성 인식 로직 구현 예정
  };

  const getTextSize = () => {
    if (fontSize === 'xl') return {
      message: 'text-lg',
      time: 'text-sm',
      suggestion: 'text-base'
    };
    if (fontSize === 'large') return {
      message: 'text-base',
      time: 'text-xs',
      suggestion: 'text-sm'
    };
    return {
      message: 'text-sm',
      time: 'text-xs',
      suggestion: 'text-xs'
    };
  };

  const textSizes = getTextSize();

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          
          {/* 채팅 카드 */}
          <Card className="h-[600px] flex flex-col shadow-glow border-0 bg-white/90 backdrop-blur-sm">
            <CardHeader className="bg-gradient-primary text-white rounded-t-lg">
              <CardTitle className={`flex items-center gap-3 ${fontSize === 'xl' ? 'text-xl' : 'text-lg'}`}>
                <MessageCircle className="w-6 h-6" />
                AI 금융 상담
                <div className="ml-auto flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className={`${fontSize === 'xl' ? 'text-base' : 'text-sm'} font-normal`}>
                    온라인
                  </span>
                </div>
              </CardTitle>
            </CardHeader>

            <CardContent className="flex-1 flex flex-col p-0">
              
              {/* 메시지 영역 */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex items-start gap-3 max-w-[80%] ${
                      message.type === 'user' ? 'flex-row-reverse' : 'flex-row'
                    }`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        message.type === 'user' 
                          ? 'bg-primary text-white' 
                          : 'bg-accent text-white'
                      }`}>
                        {message.type === 'user' ? (
                          <User className="w-4 h-4" />
                        ) : (
                          <Bot className="w-4 h-4" />
                        )}
                      </div>
                      
                      <div className={`rounded-2xl px-4 py-3 ${
                        message.type === 'user'
                          ? 'bg-primary text-white'
                          : 'bg-secondary text-foreground'
                      }`}>
                        <p className={`${textSizes.message} leading-relaxed`}>
                          {message.content}
                        </p>
                        <p className={`${textSizes.time} opacity-70 mt-1`}>
                          {message.timestamp.toLocaleTimeString('ko-KR', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
                
                {/* AI 타이핑 인디케이터 */}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div className="bg-secondary rounded-2xl px-4 py-3">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-100"></div>
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-200"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* 추천 질문 */}
              <div className="px-4 py-2 border-t border-border">
                <p className={`${textSizes.suggestion} text-muted-foreground mb-2`}>
                  추천 질문:
                </p>
                <div className="flex flex-wrap gap-2">
                  {suggestedQuestions.map((question, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      className={`${textSizes.suggestion} h-auto py-1 px-3`}
                      onClick={() => handleSendMessage(question)}
                    >
                      {question}
                    </Button>
                  ))}
                </div>
              </div>

              {/* 입력 영역 */}
              <div className="p-4 border-t border-border bg-secondary/20">
                <div className="flex gap-2">
                  <div className="flex-1 relative">
                    <Input
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="질문을 입력하거나 음성으로 말씀해주세요..."
                      className={`pr-12 ${fontSize === 'xl' ? 'h-12 text-lg' : 'h-10'}`}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          handleSendMessage(inputValue);
                        }
                      }}
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-1 top-1/2 -translate-y-1/2"
                    >
                      <Smile className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  <Button
                    variant={isListening ? "destructive" : "outline"}
                    size={fontSize === 'xl' ? 'icon-lg' : 'icon'}
                    onClick={handleVoiceToggle}
                  >
                    {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  </Button>
                  
                  <Button
                    onClick={() => handleSendMessage(inputValue)}
                    disabled={!inputValue.trim()}
                    size={fontSize === 'xl' ? 'icon-lg' : 'icon'}
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
                
                {isListening && (
                  <div className="mt-2 flex items-center gap-2 text-destructive">
                    <Volume2 className="w-4 h-4 animate-pulse" />
                    <span className={`${textSizes.suggestion} font-medium`}>
                      음성을 듣고 있습니다...
                    </span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}