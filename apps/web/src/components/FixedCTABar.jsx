
import React from 'react';
import { Button } from '@/components/ui/button';
import { Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FixedCTABar() {
  return (
    <div className="bg-primary text-primary-foreground py-2 px-3 sm:px-4 lg:px-6 sticky top-0 z-40 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-xs sm:text-sm hidden sm:inline-block">
            Giải pháp Internet & Viễn thông VNPT
          </span>
          <span className="font-semibold text-xs sm:hidden">
            VNPT TP.HCM
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/contact" className="hidden md:block">
            <Button size="sm" variant="ghost" className="h-7 px-3 text-xs text-primary-foreground hover:bg-primary-foreground/10 font-medium transition-all duration-200">
              Đăng ký tư vấn
            </Button>
          </Link>
          <a href="tel:0823182382">
            <Button size="sm" className="h-7 px-3 sm:px-4 text-xs sm:text-sm bg-white text-black border border-white/20 hover:opacity-90 font-bold transition-all duration-200 active:scale-[0.98] shadow-sm flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5" />
              Liên hệ ngay
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
