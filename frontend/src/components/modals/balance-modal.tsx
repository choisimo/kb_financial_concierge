import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  Calendar,
  CreditCard,
  PiggyBank,
  Eye,
  EyeOff,
  RefreshCw
} from 'lucide-react';
import { useAccessibility } from '@/components/ui/accessibility-provider';

interface BalanceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Account {
  id: string;
  name: string;
  type: string;
  balance: number;
  accountNumber: string;
}

interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
}

const mockAccounts: Account[] = [
  {
    id: '1',
    name: '주거래 통장',
    type: '입출금',
    balance: 1234567,
    accountNumber: '123-456-789012'
  },
  {
    id: '2', 
    name: '적금 통장',
    type: '정기적금',
    balance: 5420000,
    accountNumber: '987-654-321098'
  },
  {
    id: '3',
    name: '비상금 통장',
    type: '입출금',
    balance: 850000,
    accountNumber: '555-777-999111'
  }
];

const mockTransactions: Transaction[] = [
  {
    id: '1',
    date: '2024-01-15',
    description: '온라인 쇼핑몰 결제',
    amount: -89000,
    type: 'expense',
    category: '쇼핑'
  },
  {
    id: '2', 
    date: '2024-01-14',
    description: '급여 입금',
    amount: 3200000,
    type: 'income',
    category: '급여'
  },
  {
    id: '3',
    date: '2024-01-13',
    description: '카페 결제',
    amount: -4500,
    type: 'expense',
    category: '식비'
  },
  {
    id: '4',
    date: '2024-01-12',
    description: '교통비',
    amount: -1320,
    type: 'expense',
    category: '교통'
  },
  {
    id: '5',
    date: '2024-01-11',
    description: '이체 수수료',
    amount: -500,
    type: 'expense',
    category: '수수료'
  }
];

export function BalanceModal({ isOpen, onClose }: BalanceModalProps) {
  const [selectedAccount, setSelectedAccount] = useState(mockAccounts[0]);
  const [showBalance, setShowBalance] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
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

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 2000);
  };

  const totalBalance = mockAccounts.reduce((sum, account) => sum + account.balance, 0);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className={`${textSizes.title} flex items-center gap-2`}>
            <Wallet className="w-5 h-5 text-primary" />
            잔액 조회
            <Button
              variant="ghost"
              size="icon"
              onClick={handleRefresh}
              className="ml-auto"
              disabled={isRefreshing}
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            </Button>
          </DialogTitle>
          <DialogDescription className={textSizes.body}>
            보유 계좌의 잔액과 거래 내역을 확인하세요.
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">전체 보기</TabsTrigger>
              <TabsTrigger value="accounts">계좌별 조회</TabsTrigger>
              <TabsTrigger value="transactions">거래 내역</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              {/* 전체 자산 요약 */}
              <Card className="bg-gradient-to-r from-primary/5 to-accent/5">
                <CardHeader>
                  <CardTitle className={`${textSizes.subtitle} flex items-center justify-between`}>
                    총 자산
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setShowBalance(!showBalance)}
                    >
                      {showBalance ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <p className={`${fontSize === 'xl' ? 'text-3xl' : 'text-2xl'} font-bold text-primary`}>
                        {showBalance ? `${totalBalance.toLocaleString()}원` : '****원'}
                      </p>
                      <p className={`${textSizes.small} text-muted-foreground mt-1`}>
                        마지막 업데이트: {new Date().toLocaleString('ko-KR')}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className={`${textSizes.small} text-muted-foreground`}>입출금 계좌</p>
                        <p className={`${textSizes.body} font-semibold`}>
                          {showBalance ? `${(mockAccounts[0].balance + mockAccounts[2].balance).toLocaleString()}원` : '****원'}
                        </p>
                      </div>
                      <div>
                        <p className={`${textSizes.small} text-muted-foreground`}>적금</p>
                        <p className={`${textSizes.body} font-semibold`}>
                          {showBalance ? `${mockAccounts[1].balance.toLocaleString()}원` : '****원'}
                        </p>
                      </div>
                      <div>
                        <p className={`${textSizes.small} text-muted-foreground`}>이번 달 지출</p>
                        <p className={`${textSizes.body} font-semibold text-red-600`}>
                          {showBalance ? '-95,320원' : '****원'}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* 계좌 목록 */}
              <div className="grid gap-4">
                {mockAccounts.map((account) => (
                  <Card key={account.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                            {account.type === '정기적금' ? (
                              <PiggyBank className="w-5 h-5 text-primary" />
                            ) : (
                              <CreditCard className="w-5 h-5 text-primary" />
                            )}
                          </div>
                          <div>
                            <h3 className={`${textSizes.subtitle} font-medium`}>{account.name}</h3>
                            <p className={`${textSizes.small} text-muted-foreground`}>{account.accountNumber}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`${textSizes.subtitle} font-semibold`}>
                            {showBalance ? `${account.balance.toLocaleString()}원` : '****원'}
                          </p>
                          <Badge variant="secondary" className={textSizes.small}>
                            {account.type}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="accounts" className="space-y-4">
              {/* 계좌 선택 */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {mockAccounts.map((account) => (
                  <Card 
                    key={account.id}
                    className={`cursor-pointer transition-all ${
                      selectedAccount.id === account.id 
                        ? 'ring-2 ring-primary bg-primary/5' 
                        : 'hover:shadow-md'
                    }`}
                    onClick={() => setSelectedAccount(account)}
                  >
                    <CardContent className="p-4 text-center">
                      <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                        {account.type === '정기적금' ? (
                          <PiggyBank className="w-4 h-4 text-primary" />
                        ) : (
                          <CreditCard className="w-4 h-4 text-primary" />
                        )}
                      </div>
                      <h3 className={`${textSizes.body} font-medium mb-1`}>{account.name}</h3>
                      <p className={`${textSizes.small} text-muted-foreground mb-2`}>{account.type}</p>
                      <p className={`${textSizes.subtitle} font-bold`}>
                        {showBalance ? `${account.balance.toLocaleString()}원` : '****원'}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* 선택된 계좌 상세 정보 */}
              <Card>
                <CardHeader>
                  <CardTitle className={`${textSizes.subtitle} flex items-center gap-2`}>
                    <CreditCard className="w-5 h-5" />
                    {selectedAccount.name} 상세 정보
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className={`${textSizes.small} text-muted-foreground`}>계좌 번호</p>
                      <p className={`${textSizes.body} font-medium`}>{selectedAccount.accountNumber}</p>
                    </div>
                    <div>
                      <p className={`${textSizes.small} text-muted-foreground`}>계좌 유형</p>
                      <p className={`${textSizes.body} font-medium`}>{selectedAccount.type}</p>
                    </div>
                    <div>
                      <p className={`${textSizes.small} text-muted-foreground`}>현재 잔액</p>
                      <p className={`${textSizes.subtitle} font-bold text-primary`}>
                        {showBalance ? `${selectedAccount.balance.toLocaleString()}원` : '****원'}
                      </p>
                    </div>
                    <div>
                      <p className={`${textSizes.small} text-muted-foreground`}>계좌 상태</p>
                      <Badge variant="default" className={textSizes.small}>정상</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="transactions" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className={`${textSizes.subtitle} flex items-center gap-2`}>
                    <Calendar className="w-5 h-5" />
                    최근 거래 내역
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockTransactions.map((transaction) => (
                      <div key={transaction.id} className="flex items-center justify-between p-3 rounded-lg border">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            transaction.type === 'income' 
                              ? 'bg-green-100 text-green-600' 
                              : 'bg-red-100 text-red-600'
                          }`}>
                            {transaction.type === 'income' ? (
                              <TrendingUp className="w-4 h-4" />
                            ) : (
                              <TrendingDown className="w-4 h-4" />
                            )}
                          </div>
                          <div>
                            <p className={`${textSizes.body} font-medium`}>{transaction.description}</p>
                            <p className={`${textSizes.small} text-muted-foreground`}>
                              {new Date(transaction.date).toLocaleDateString('ko-KR')} • {transaction.category}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`${textSizes.body} font-semibold ${
                            transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {transaction.amount > 0 ? '+' : ''}{transaction.amount.toLocaleString()}원
                          </p>
                        </div>
                      </div>
                    ))}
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