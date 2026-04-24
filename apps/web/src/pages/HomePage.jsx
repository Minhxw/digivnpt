import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from '@/components/ui/button';
import PricingCard from '@/components/PricingCard';
import OfferCard from '@/components/OfferCard';
import FeatureCard from '@/components/FeatureCard';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FixedCTABar from '@/components/FixedCTABar';
import ConsultationForm from '@/components/ConsultationForm';
import { Wifi, Gift, Wrench, Video, Zap, Shield, Clock, Camera, Smartphone, Briefcase, Tag, Check } from 'lucide-react';

export default function HomePage() {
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

  const offers = [
    {
      icon: Gift,
      title: 'Tặng 1 tháng cước',
      description: 'Miễn phí 1 tháng cước khi đăng ký gói 12 tháng. Áp dụng cho khách hàng mới.'
    },
    {
      icon: Wifi,
      title: 'Tặng SIM VinaPhone',
      description: 'Nhận ngay SIM VinaPhone với gói DATA 4G không giới hạn tốc độ khi đăng ký.'
    },
    {
      icon: Wrench,
      title: 'Lắp đặt miễn phí',
      description: 'Hoàn toàn miễn phí chi phí lắp đặt và thiết bị Wifi Mesh 6 hiện đại.'
    },
    {
      icon: Video,
      title: 'Combo Internet + MyTV',
      description: 'Kết hợp Internet + MyTV + Camera giám sát với giá ưu đãi chỉ từ 299.000đ/tháng.'
    }
  ];

  const features = [
    {
      icon: Zap,
      title: 'Tốc độ cao ổn định',
      description: 'Đường truyền quang cáp FTTH đảm bảo tốc độ luôn đạt cam kết, không giới hạn dung lượng.'
    },
    {
      icon: Shield,
      title: 'An toàn và bảo mật',
      description: 'Hệ thống bảo mật nhiều lớp, tường lửa thông minh bảo vệ dữ liệu của bạn.'
    },
    {
      icon: Clock,
      title: 'Lắp đặt nhanh 24h',
      description: 'Cam kết lắp đặt trong vòng 24 giờ kể từ khi đăng ký. Hỗ trợ kỹ thuật 24/7.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>VNPT TP.HCM - Giải pháp Internet và Dịch vụ số cho doanh nghiệp</title>
        <meta name="description" content="Đăng ký Internet VNPT TP.HCM với tốc độ cao, ổn định. Gói Home 1, Home 2, Home 3 từ 165.000đ/tháng. Tặng Wifi Mesh 6, lắp đặt trong 24h." />
      </Helmet>
      
      <FixedCTABar />
      <Header />

      <main>
        {/* 1. Hero Section */}
        <section className="relative min-h-[400px] sm:min-h-[500px] flex items-center justify-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1612447733191-53efbc11f16f)',
              filter: 'brightness(0.4)'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0052CC]/90 to-[#003380]/90" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center z-10">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-fluid-h1 text-white mb-4"
            >
              Giải pháp Internet & Dịch vụ số
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-fluid-body text-white/90 mb-6 max-w-2xl mx-auto"
            >
              Tốc độ cao, ổn định, an toàn. Lắp đặt trong 24 giờ với công nghệ FTTH hiện đại nhất.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3"
            >
              <button onClick={() => document.getElementById('service-packages').scrollIntoView({ behavior: 'smooth' })}>
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 transition-all duration-200 active:scale-[0.98]">
                  Xem gói cước
                </Button>
              </button>
              <a href="tel:0823182382">
                <Button size="sm" variant="outline" className="bg-white text-black border border-white/20 hover:opacity-90 font-semibold px-6 transition-all duration-200 active:scale-[0.98]">
                  Liên hệ ngay
                </Button>
              </a>
            </motion.div>
          </div>
        </section>

        {/* 2. Service Packages Section (Moved to be immediately after Hero) */}
        <section id="service-packages" className="py-12 sm:py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-fluid-h2 text-foreground mb-3">
                Gói cước nổi bật
              </h2>
              <p className="text-fluid-body text-muted-foreground max-w-2xl mx-auto">
                Khám phá các gói dịch vụ đa dạng phù hợp với nhu cầu cá nhân và doanh nghiệp của bạn
              </p>
            </div>

            <Tabs defaultValue="wifi" className="w-full">
              <div className="flex justify-center mb-8 overflow-x-auto pb-2 scrollbar-hide">
                <TabsList className="h-auto p-1 bg-background border border-border shadow-sm inline-flex min-w-max">
                  <TabsTrigger value="wifi" className="py-2.5 px-4 sm:px-6 text-sm sm:text-base data-[state=active]:bg-muted rounded-md flex items-center gap-2">
                    <Wifi className="w-4 h-4" />
                    <span className="hidden sm:inline">Internet</span> Wifi
                  </TabsTrigger>
                  <TabsTrigger value="camera" className="py-2.5 px-4 sm:px-6 text-sm sm:text-base data-[state=active]:bg-muted rounded-md flex items-center gap-2">
                    <Camera className="w-4 h-4" />
                    <span className="hidden sm:inline">Internet +</span> Camera
                  </TabsTrigger>
                  <TabsTrigger value="mobile" className="py-2.5 px-4 sm:px-6 text-sm sm:text-base data-[state=active]:bg-muted rounded-md flex items-center gap-2">
                    <Smartphone className="w-4 h-4" />
                    <span className="hidden sm:inline">Internet +</span> Di động
                  </TabsTrigger>
                  <TabsTrigger value="business" className="py-2.5 px-4 sm:px-6 text-sm sm:text-base data-[state=active]:bg-muted rounded-md flex items-center gap-2">
                    <Briefcase className="w-4 h-4" />
                    Doanh nghiệp
                  </TabsTrigger>
                </TabsList>
              </div>

              {Object.entries(categories).map(([key, pkgs]) => (
                <TabsContent key={key} value={key} className="mt-0 outline-none">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {pkgs.map((pkg, index) => (
                      <motion.div
                        key={pkg.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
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
            </Tabs>
          </div>
        </section>

        {/* 3. Hot Offers (Moved after Packages) */}
        <section className="py-12 sm:py-16 bg-background border-y border-border/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-fluid-h2 text-foreground mb-3">
                Ưu đãi đặc biệt
              </h2>
              <p className="text-fluid-body text-muted-foreground max-w-2xl mx-auto">
                Chương trình khuyến mãi hấp dẫn dành cho khách hàng mới
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {offers.map((offer, index) => (
                <motion.div
                  key={offer.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <OfferCard {...offer} />
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-8">
              <Link to="/promotions">
                <Button variant="outline" size="sm" className="transition-all duration-200 active:scale-[0.98]">
                  Xem tất cả khuyến mãi
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* 4. Features */}
        <section className="py-12 sm:py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-fluid-h2 text-foreground mb-3">
                Tại sao chọn VNPT?
              </h2>
              <p className="text-fluid-body text-muted-foreground max-w-2xl mx-auto">
                Cam kết mang đến dịch vụ Internet tốt nhất
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <FeatureCard {...feature} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. CTA Section */}
        <section className="py-12 sm:py-16 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-fluid-h2 mb-4">
              Sẵn sàng trải nghiệm Internet tốc độ cao?
            </h2>
            <p className="text-fluid-body text-primary-foreground/90 mb-6 max-w-2xl mx-auto">
              Đăng ký ngay hôm nay để nhận ưu đãi đặc biệt và được lắp đặt trong vòng 24 giờ
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link to="/contact">
                <Button size="sm" className="bg-white text-primary hover:bg-white/90 font-semibold px-6 transition-all duration-200 active:scale-[0.98]">
                  Đăng ký tư vấn
                </Button>
              </Link>
              <a href="tel:0823182382">
                <Button size="sm" className="bg-white text-black border border-white/20 hover:opacity-90 font-semibold px-6 transition-all duration-200 active:scale-[0.98]">
                  Liên hệ ngay
                </Button>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      
      <ConsultationForm 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        packageData={selectedPackageData}
      />
    </>
  );
}