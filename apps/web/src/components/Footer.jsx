
import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, Facebook, MessageCircle, UserCircle2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#003380] text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <img 
                src="https://horizons-cdn.hostinger.com/8b3954a4-8f9a-4295-aea9-759e346150c0/7450785f8f6f8ba1eca3f73dbe3ce900.png" 
                alt="VNPT Logo" 
                className="h-8 w-auto object-contain"
              />
              <span className="text-base font-bold">VNPT TP.HCM</span>
            </div>
            <p className="text-xs text-white/80 leading-relaxed">
              Nhà cung cấp dịch vụ Internet và viễn thông hàng đầu tại TP. Hồ Chí Minh
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <span className="text-sm font-semibold block mb-3">Liên kết nhanh</span>
            <ul className="space-y-2">
              <li>
                <Link to="/promotions" className="text-xs text-white/80 hover:text-white transition-all duration-200 hover:underline">
                  Khuyến mãi
                </Link>
              </li>
              <li>
                <Link to="/guide" className="text-xs text-white/80 hover:text-white transition-all duration-200 hover:underline">
                  Hướng dẫn
                </Link>
              </li>
              <li>
                <Link to="/policy" className="text-xs text-white/80 hover:text-white transition-all duration-200 hover:underline">
                  Chính sách
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <span className="text-sm font-semibold block mb-3">Liên hệ</span>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2">
                <Phone className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                <a href="tel:0823182382" className="text-xs text-white/80 hover:text-white transition-all duration-200">
                  0823 182 382
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                <a href="mailto:support@vnpt.vn" className="text-xs text-white/80 hover:text-white transition-all duration-200">
                  support@vnpt.vn
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-white/80">
                  TP. Hồ Chí Minh
                </span>
              </li>
            </ul>
          </div>

          {/* Owner Info */}
          <div>
            <span className="text-sm font-semibold block mb-3">Nhân viên phụ trách</span>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2">
                <UserCircle2 className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-white/80 font-medium">Hồ Công Minh</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                <a href="mailto:minhho132002@gmail.com" className="text-xs text-white/80 hover:text-white transition-all duration-200">
                  minhho132002@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <span className="text-sm font-semibold block mb-3">Kết nối</span>
            <div className="flex gap-2">
              <a
                href="https://facebook.com/vnpt"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-md bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all duration-200"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://zalo.me/vnpt"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-md bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-6 pt-6 text-center">
          <p className="text-[11px] text-white/60 leading-relaxed mb-2">
            © 2026 Website được vận hành bởi cá nhân là nhân viên VNPT tại TP. Hồ Chí Minh và không phải là website chính thức của Tập đoàn VNPT Việt Nam. Mọi dịch vụ, hợp đồng và chính sách liên quan được thực hiện theo quy định của VNPT.
          </p>
          <div className="flex items-center justify-center gap-3 mt-3">
            <Link to="/policy" className="text-[11px] text-white/60 hover:text-white transition-all duration-200">
              Chính sách bảo mật
            </Link>
            <span className="text-white/60">•</span>
            <Link to="/policy" className="text-[11px] text-white/60 hover:text-white transition-all duration-200">
              Điều khoản sử dụng
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
