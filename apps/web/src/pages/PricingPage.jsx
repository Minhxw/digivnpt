
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PricingCard from '@/components/PricingCard';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FixedCTABar from '@/components/FixedCTABar';
import ConsultationForm from '@/components/ConsultationForm';
import { Check, Info, Wifi, Camera, Smartphone, Briefcase, Tag } from 'lucide-react';

export default function PricingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPackageData, setSelectedPackageData] = useState(null);

  const handleOpenModal = (packageData) => {
    setSelectedPackageData(packageData);
    setIsModalOpen(true);
  };

  const categories = {
    wifi: [
      { title: 'HOME 1', speed: '300 Mbps', price: 190000, badge: '', features: ['Bảo mật GreenNet', 'Trang bị Modem Wifi chuẩn', 'Hỗ trợ kỹ thuật 24/7'], isPopular: false },
      { title: 'HOME 1 Mesh', speed: '300 Mbps', price: 220000, badge: '', features: ['Bảo mật GreenNet', 'Miễn phí 1 thiết bị WiFi Mesh 6', 'Phủ sóng xuyên tường mạnh mẽ'], isPopular: false },
      { title: 'HOME 2', speed: '500 Mbps', price: 240000, badge: '', features: ['Bảo mật GreenNet / Family Safe', 'Trang bị Modem Wifi chuẩn', 'Phù hợp gia đình nhiều thiết bị'], isPopular: true },
      { title: 'HOME 2 Mesh', speed: '500 Mbps', price: 270000, badge: '', features: ['Bảo mật GreenNet / Family Safe', 'Miễn phí 1 thiết bị WiFi Mesh 6', 'Trải nghiệm mượt mà mọi ngóc ngách'], isPopular: false },
      { title: 'HOME 3', speed: '~1 Gbps', price: 280000, badge: 'Hỗ trợ XGSPON', features: ['Bảo mật GreenNet / Family Safe', 'Nâng cấp thiết bị XGSPON', 'Băng thông không giới hạn'], isPopular: false },
      { title: 'HOME 3 Mesh', speed: '~1 Gbps', price: 310000, badge: 'Hỗ trợ XGSPON', features: ['Bảo mật GreenNet / Family Safe', 'Nâng cấp thiết bị XGSPON', 'Miễn phí 1 thiết bị WiFi Mesh 6'], isPopular: false }
    ],
    camera: [
      { title: 'HOME CAM 1', speed: '300 Mbps', price: 250000, badge: 'Kèm Camera', features: ['Internet 300 Mbps', '1 Camera In/Outdoor', 'Lưu trữ Cloud 7 ngày', 'Bảo mật GreenNet'], isPopular: false },
      { title: 'HOME CAM 2', speed: '500 Mbps', price: 310000, badge: 'Kèm Camera', features: ['Internet 500 Mbps', '2 Camera (1 Trong + 1 Ngoài)', 'Lưu trữ Cloud 7 ngày', 'Bảo mật Family Safe'], isPopular: true },
      { title: 'HOME CAM 3', speed: '~1 Gbps', price: 350000, badge: 'Kèm Camera', features: ['Internet ~1 Gbps', '2 Camera cao cấp', 'Lưu trữ Cloud 14 ngày', 'Hỗ trợ XGSPON'], isPopular: false }
    ],
    mobile: [
      { title: 'HOME SÀNH 2', speed: '300 Mbps', price: 249000, badge: 'Internet + Di động', features: ['Internet 300 Mbps', '3GB Data/ngày', '1500 phút gọi nội mạng', '89 phút gọi ngoại mạng'], isPopular: false },
      { title: 'HOME SÀNH 4', speed: '500 Mbps', price: 359000, badge: 'Internet + Di động', features: ['Internet 500 Mbps', '5GB Data/ngày', 'Miễn phí gọi nội mạng < 10p', '150 phút gọi ngoại mạng'], isPopular: true },
      { title: 'HOME ĐỈNH', speed: '500 Mbps', price: 369000, badge: 'Gói Toàn Diện', features: ['Internet 500 Mbps', 'Truyền hình MyTV', '2GB Data/ngày', '1000 phút gọi nội mạng'], isPopular: false },
      { title: 'HOME ĐỈNH 3', speed: '~1 Gbps', price: 399000, badge: 'Gói Toàn Diện', features: ['Internet ~1 Gbps', 'Truyền hình MyTV Nâng cao', '3GB Data/ngày', 'Miễn phí gọi nội mạng'], isPopular: false }
    ],
    business: [
      { title: 'Fiber Xtra 1', speed: '400 Mbps', price: 286000, badge: 'Doanh nghiệp nhỏ', features: ['Băng thông QT 12 Mbps', 'Cam kết QT 1 Mbps', '1 IP Tĩnh (Tùy chọn)', 'Hỗ trợ ưu tiên'], isPopular: false },
      { title: 'FiberEco 1', speed: '500 Mbps', price: 352000, badge: 'Doanh nghiệp vừa', features: ['Băng thông QT 15 Mbps', 'Cam kết QT 2 Mbps', '1 IP Tĩnh miễn phí', 'Modem 2 băng tần'], isPopular: true },
      { title: 'Fiber S1', speed: '600 Mbps', price: 418000, badge: 'Doanh nghiệp lớn', features: ['Băng thông QT 20 Mbps', 'Cam kết QT 3 Mbps', '1 IP Tĩnh miễn phí', 'Hỗ trợ 24/7 VIP'], isPopular: false },
      { title: 'Fiber S2', speed: '800 Mbps', price: 660000, badge: 'Doanh nghiệp lớn', features: ['Băng thông QT 25 Mbps', 'Cam kết QT 4 Mbps', '1 IP Tĩnh miễn phí', 'Thiết bị cân bằng tải'], isPopular: false },
      { title: 'Fiber S3', speed: '1000 Mbps', price: 814000, badge: 'Doanh nghiệp lớn', features: ['Băng thông QT 30 Mbps', 'Cam kết QT 5 Mbps', '1 IP Tĩnh miễn phí', 'Cân bằng tải cao cấp'], isPopular: false }
    ]
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Bảng giá Internet VNPT - Đa dạng gói cước cho Cá nhân & Doanh nghiệp</title>
        <meta name="description" content="Bảng giá các gói cước Internet VNPT mới nhất: Internet Wifi, Internet + Camera, Internet + Di động, và các gói Doanh nghiệp tốc độ cao. Đăng ký ngay để nhận ưu đãi." />
      </Helmet>
      
      <FixedCTABar />
      <Header />

      <main className="flex-1 py-8 sm:py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="text-center mb-6 md:mb-10">
            <h1 className="text-fluid-h1 text-foreground mb-3">
              Bảng giá dịch vụ VNPT
            </h1>
            <p className="text-fluid-body text-muted-foreground max-w-2xl mx-auto">
              Lựa chọn gói cước phù hợp với nhu cầu của bạn. Liên hệ hotline <a href="tel:0823182382" className="text-primary hover:underline font-medium">0823 182 382</a>.
            </p>
          </div>

          {/* Category Tabs */}
          <Tabs defaultValue="wifi" className="w-full mb-10 md:mb-14">
            <div className="flex justify-center mb-6 overflow-x-auto pb-2 scrollbar-hide">
              <TabsList className="h-auto p-1 bg-muted/50 inline-flex min-w-max">
                <TabsTrigger value="wifi" className="py-2 px-3 sm:px-4 text-xs sm:text-sm data-[state=active]:bg-background data-[state=active]:shadow-sm rounded-md flex items-center gap-1.5">
                  <Wifi className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Internet</span> Wifi
                </TabsTrigger>
                <TabsTrigger value="camera" className="py-2 px-3 sm:px-4 text-xs sm:text-sm data-[state=active]:bg-background data-[state=active]:shadow-sm rounded-md flex items-center gap-1.5">
                  <Camera className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Internet +</span> Camera
                </TabsTrigger>
                <TabsTrigger value="mobile" className="py-2 px-3 sm:px-4 text-xs sm:text-sm data-[state=active]:bg-background data-[state=active]:shadow-sm rounded-md flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Internet +</span> Di động
                </TabsTrigger>
                <TabsTrigger value="business" className="py-2 px-3 sm:px-4 text-xs sm:text-sm data-[state=active]:bg-background data-[state=active]:shadow-sm rounded-md flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5" />
                  Doanh nghiệp
                </TabsTrigger>
                <TabsTrigger value="promotions" className="py-2 px-3 sm:px-4 text-xs sm:text-sm data-[state=active]:bg-background data-[state=active]:shadow-sm rounded-md flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5" />
                  Khuyến mãi
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Tab Contents */}
            {Object.entries(categories).map(([key, pkgs]) => (
              <TabsContent key={key} value={key} className="mt-0 outline-none">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                  {pkgs.map((pkg, index) => (
                    <motion.div
                      key={pkg.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="flex flex-col h-full"
                    >
                      <PricingCard
                        {...pkg}
                        onRegister={handleOpenModal}
                      />
                    </motion.div>
                  ))}
                </div>
              </TabsContent>
            ))}

            {/* Promotions Tab Content */}
            <TabsContent value="promotions" className="mt-0 outline-none">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-card rounded-xl p-5 sm:p-8 text-center border border-border shadow-sm max-w-3xl mx-auto"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Tag className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-3">Chương trình khuyến mãi</h2>
                <p className="text-muted-foreground text-sm mb-6">
                  Đăng ký ngay hôm nay để nhận hàng ngàn ưu đãi hấp dẫn từ VNPT.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left mb-6">
                  <div className="bg-muted/50 p-3 rounded-lg flex items-start gap-2">
                    <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-foreground">Tặng 1 tháng cước khi đóng 12 tháng</span>
                  </div>
                  <div className="bg-muted/50 p-3 rounded-lg flex items-start gap-2">
                    <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-foreground">Miễn phí 100% phí hòa mạng</span>
                  </div>
                  <div className="bg-muted/50 p-3 rounded-lg flex items-start gap-2">
                    <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-foreground">Trang bị Modem WiFi / WiFi Mesh 6</span>
                  </div>
                  <div className="bg-muted/50 p-3 rounded-lg flex items-start gap-2">
                    <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-foreground">Hỗ trợ lắp đặt nhanh trong 24h</span>
                  </div>
                </div>
                <div className="flex justify-center gap-3">
                  <button 
                    onClick={() => handleOpenModal({ title: 'Nhận tư vấn khuyến mãi', duration: { label: 'Tùy chọn' }, totalPrice: 0 })}
                    className="bg-primary text-primary-foreground px-6 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
                  >
                    Nhận tư vấn
                  </button>
                  <a href="tel:0823182382" className="bg-secondary text-secondary-foreground px-6 py-2 rounded-md text-sm font-medium hover:bg-secondary/80 border border-border transition-colors">
                    Liên hệ ngay
                  </a>
                </div>
              </motion.div>
            </TabsContent>
          </Tabs>

          {/* Note Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-6 bg-blue-50/50 dark:bg-blue-950/20 rounded-lg p-3 sm:p-4 flex items-start gap-3 border border-blue-100 dark:border-blue-900"
          >
            <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
            <div className="text-xs text-blue-900 dark:text-blue-200 leading-relaxed">
              <strong className="block mb-1 text-sm">Lưu ý:</strong>
              <ul className="list-disc list-inside space-y-1 opacity-90">
                <li>Bảng giá trên đã bao gồm 10% VAT.</li>
                <li>Khách hàng được trang bị thiết bị trong suốt thời gian sử dụng và thu hồi khi hủy Hợp đồng.</li>
                <li>Giá cước có thể thay đổi nhẹ tùy khu vực. Liên hệ <a href="tel:0823182382" className="font-semibold underline">0823 182 382</a> để biết giá chính xác.</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
      
      <ConsultationForm 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        packageData={selectedPackageData}
      />
    </div>
  );
}
