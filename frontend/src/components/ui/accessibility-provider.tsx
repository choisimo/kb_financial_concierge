import React, { createContext, useContext, useState, useEffect } from 'react';

type AccessibilityLevel = 'standard' | 'large' | 'xl';
type UserType = 'general' | 'senior' | 'accessibility';

interface AccessibilityContextType {
  fontSize: AccessibilityLevel;
  userType: UserType;
  highContrast: boolean;
  reducedMotion: boolean;
  setFontSize: (size: AccessibilityLevel) => void;
  setUserType: (type: UserType) => void;
  setHighContrast: (enabled: boolean) => void;
  setReducedMotion: (enabled: boolean) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [fontSize, setFontSize] = useState<AccessibilityLevel>('standard');
  const [userType, setUserType] = useState<UserType>('general');
  const [highContrast, setHighContrast] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    // 시스템 설정 감지
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const prefersHighContrast = window.matchMedia('(prefers-contrast: high)').matches;
    
    setReducedMotion(prefersReducedMotion);
    setHighContrast(prefersHighContrast);

    // 사용자 타입에 따른 기본 설정
    if (userType === 'senior') {
      setFontSize('large');
    } else if (userType === 'accessibility') {
      setFontSize('xl');
      setHighContrast(true);
    }
  }, [userType]);

  useEffect(() => {
    // 루트 요소에 클래스 적용
    const root = document.documentElement;
    
    // 폰트 크기 클래스
    root.classList.remove('accessibility-standard', 'accessibility-large', 'accessibility-xl');
    root.classList.add(`accessibility-${fontSize}`);

    // 고대비 모드
    if (highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }

    // 동작 줄이기
    if (reducedMotion) {
      root.classList.add('reduced-motion');
    } else {
      root.classList.remove('reduced-motion');
    }
  }, [fontSize, highContrast, reducedMotion]);

  return (
    <AccessibilityContext.Provider value={{
      fontSize,
      userType,
      highContrast,
      reducedMotion,
      setFontSize,
      setUserType,
      setHighContrast,
      setReducedMotion,
    }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
}