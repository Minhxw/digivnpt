import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Check, Gift } from 'lucide-react';
import { cn } from '@/lib/utils';

const DURATIONS = [
  { value: 1, label: '1 Tháng', shortLabel: '1 Tháng', payMonths: 1, bonus: 0 },
  { value: 3, label: '3 Tháng', shortLabel: '3 Tháng', payMonths: 3, bonus: 0 },
  { value: 6, label: '6 Tháng', shortLabel: '6 Tháng', payMonths: 6, bonus: 0 },
  { value: 13, label: '13 Tháng', shortLabel: '13 Tháng', payMonths: 12, bonus: 1 },
];

export default function PricingCard({ title, speed, price, badge, features, isPopular, onRegister }) {
  const [selectedDuration, setSelectedDuration] = useState(DURATIONS[0]);
  
  // Safe price formatting
  const isValidPrice = price != null && !isNaN(Number(price));
  const basePrice = isValidPrice ? Number(price) : 0;
  const totalPrice = basePrice * selectedDuration.payMonths;

  const handleRegisterClick = () => {
    if (onRegister) {
      onRegister({
        title,
        speed,
        basePrice,
        duration: selectedDuration,
        totalPrice
      });
    }
  };

  return (
    <Card className={cn(
      "relative h-full flex flex-col pricing-card-hover",
      isPopular 
        ? "ring-2 ring-primary shadow-lg lg:scale-[1.02] z-10" 
        : "border-border"
    )}>
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap z-20 shadow-sm">
          Gói được ưa chuộng
        </div>
      )}
      
      {badge && (
        <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-2.5 py-1 rounded-md text-xs font-semibold z-10">
          {badge}
        </div>
      )}

      <CardHeader className="pb-4 pt-6 px-5 sm:px-6">
        <CardTitle className="text-base sm:text-lg font-bold" style={{letterSpacing: '-0.01em'}}>
          {title}
        </CardTitle>
        {speed && (
          <CardDescription className="text-sm sm:text-base font-semibold text-primary">
            {speed}
          </CardDescription>
        )}
      </CardHeader>
      
      <CardContent className="flex-1 pb-5 px-5 sm:px-6 flex flex-col">
        {/* Duration Selector */}
        <div className="bg-muted/50 p-1 rounded-md flex mb-5 gap-1">
          {DURATIONS.map((d) => (
            <button
              key={d.value}
              onClick={() => setSelectedDuration(d)}
              className={cn(
                "flex-1 text-xs sm:text-sm py-2 px-1 whitespace-nowrap rounded transition-all font-medium",
                selectedDuration.value === d.value 
                  ? "bg-background text-foreground shadow-sm" 
                  : "text-muted-foreground hover:text-foreground hover:bg-background/50"
              )}
            >
              {d.shortLabel}
            </button>
          ))}
        </div>

        {/* Price Display */}
        <div className="mb-6 flex flex-col justify-center">
          {isValidPrice ? (
            <>
              <div className="flex items-baseline gap-1 price-transition">
                <p className="text-xl sm:text-2xl font-extrabold text-foreground">
                  {basePrice.toLocaleString('vi-VN')}đ
                </p>
                <span className="text-xs sm:text-sm font-medium text-muted-foreground">/tháng</span>
              </div>
              
              <div className="mt-3 flex flex-col sm:flex-row sm:items-end justify-between border-t border-border/60 pt-3 gap-2">
                <span className="text-xs sm:text-sm text-muted-foreground font-medium mb-1 sm:mb-0">Tổng thanh toán:</span>
                <span className="price-highlight">{totalPrice.toLocaleString('vi-VN')}đ</span>
              </div>
              
              {selectedDuration.bonus > 0 && (
                <div className="mt-3 inline-flex items-center gap-1.5 bg-[hsl(var(--pricing-savings))] text-[hsl(var(--pricing-savings-foreground))] px-2.5 py-1 rounded text-xs font-bold w-fit animate-in fade-in slide-in-from-bottom-2 shadow-sm">
                  <Gift className="w-4 h-4" />
                  Tặng {selectedDuration.bonus} tháng
                </div>
              )}
            </>
          ) : (
            <p className="text-xl sm:text-2xl font-extrabold text-foreground py-4">
              Liên hệ
            </p>
          )}
        </div>
        
        <ul className="space-y-3 mt-auto">
          {features?.map((feature, index) => (
            <li key={index} className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
              <span className="text-xs sm:text-sm text-foreground leading-relaxed">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      
      <CardFooter className="mt-auto pt-0 px-5 sm:px-6 pb-6">
        <Button 
          onClick={handleRegisterClick}
          className={cn(
            "w-full h-10 text-sm sm:text-base transition-all duration-200 active:scale-[0.98] font-semibold",
            isPopular 
              ? "bg-primary text-primary-foreground hover:bg-primary/90" 
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border/50"
          )}
        >
          Đăng ký ngay
        </Button>
      </CardFooter>
    </Card>
  );
}