
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import OfferCard from '@/components/OfferCard';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FixedCTABar from '@/components/FixedCTABar';
import { Gift, Wifi, Wrench, Video, Smartphone, Award, Calendar, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function PromotionsPage() {
  const mainOffers = [
    {
      icon: Gift,
      title: 'Tặng 1 tháng cước miễn phí',
      description: 'Đăng ký gói 12 tháng, nhận ngay 1 tháng cước miễn phí. Tiết kiệm đến 330.000đ.'
    },
    {
      icon: Wifi,
      title: 'Tặng SIM VinaPhone DATA',
      description: 'Nhận ngay SIM VinaPhone với gói DATA 4G không giới hạn tốc độ trong 6 tháng đầu.'
    },
    {
      icon: Wrench,
      title: 'Lắp đặt và thiết bị miễn phí',
      description: 'Miễn phí 100% chi phí lắp đặt, thi công. Tặng kèm Wifi Mesh 6 trị giá 1.500.000đ.'
    },
    {
      icon: Video,
      title: 'Combo Internet + MyTV + Camera',
      description: 'Gói combo tiết kiệm chỉ từ 299.000đ/tháng thay vì 450.000đ.'
    }
  ];

  const additionalOffers = [
    {
      icon: Smartphone,
      title: 'Giảm 50% phí nâng cấp gói',
      description: 'Chỉ cần đóng thêm 50% phí chênh lệch trong 3 tháng đầu khi nâng cấp.'
    },
    {
      icon: Award,
      title: 'Tích điểm đổi quà',
      description: 'Mỗi tháng đóng cước, tích lũy điểm thưởng để đổi voucher, thiết bị công nghệ.'
    },
    {
      icon: Calendar,
      title: 'Ưu đãi sinh nhật',
      description: 'Tặng 1 tháng cước miễn phí vào tháng sinh nhật của bạn (sau 6 tháng sử dụng).'
    },
    {
      icon: Users,
      title: 'Giới thiệu bạn bè nhận quà',
      description: 'Cả hai đều nhận 200.000đ chiết khấu vào tháng tiếp theo khi giới thiệu thành công.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Khuyến mãi Internet VNPT TP.HCM - Ưu đãi đặc biệt</title>
        <meta name="description" content="Khuyến mãi Internet VNPT TP.HCM: Tặng 1 tháng cước, SIM VinaPhone, lắp đặt miễn phí, Wifi Mesh 6. Combo Internet + MyTV + Camera chỉ từ 299.000đ/tháng." />
      </Helmet>
      
      <FixedCTABar />
      <Header />

      <main className="py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-fluid-h1 text-foreground mb-3">
              Khuyến mãi đặc biệt
            </h1>
            <p className="text-fluid-body text-muted-foreground max-w-2xl mx-auto">
              Chương trình ưu đãi hấp dẫn dành cho khách hàng mới và hiện tại
            </p>
            <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary rounded-full text-[11px] font-medium">
              <Calendar className="w-3.5 h-3.5" />
              Áp dụng đến hết tháng này
            </div>
          </div>

          {/* Main Offers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-xl font-bold text-foreground mb-4">Ưu đãi chính</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
              {mainOffers.map((offer, index) => (
                <motion.div
                  key={offer.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <OfferCard {...offer} />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Additional Offers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h2 className="text-xl font-bold text-foreground mb-4">Ưu đãi bổ sung</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
              {additionalOffers.map((offer, index) => (
                <motion.div
                  key={offer.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                >
                  <OfferCard {...offer} />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Combo Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
            className="bg-gradient-to-r from-primary/10 to-accent/50 rounded-xl p-6 mb-8"
          >
            <h2 className="text-xl font-bold text-foreground mb-5">Chi tiết Combo Internet + MyTV + Camera</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-card rounded-lg p-4 shadow-sm">
                <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center mb-3">
                  <Wifi className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-1">Internet 500 Mbps</h3>
                <p className="text-[11px] text-muted-foreground">Tốc độ cao, ổn định</p>
              </div>
              <div className="bg-card rounded-lg p-4 shadow-sm">
                <div className="w-10 h-10 rounded-md bg-accent flex items-center justify-center mb-3">
                  <Video className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-1">MyTV 150+ kênh HD</h3>
                <p className="text-[11px] text-muted-foreground">Giải trí không giới hạn</p>
              </div>
              <div className="bg-card rounded-lg p-4 shadow-sm">
                <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center mb-3">
                  <Video className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-1">Camera giám sát AI</h3>
                <p className="text-[11px] text-muted-foreground">Bảo vệ ngôi nhà thông minh</p>
              </div>
            </div>
            <div className="mt-5 flex flex-col sm:flex-row items-center justify-between p-3 bg-card rounded-lg gap-3">
              <div>
                <p className="text-[11px] text-muted-foreground">Giá thông thường: <span className="line-through">450.000đ/tháng</span></p>
                <p className="text-lg font-bold text-primary">Chỉ còn 299.000đ/tháng</p>
              </div>
              <Link to="/contact">
                <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200">
                  Đăng ký ngay
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Terms */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="bg-muted/50 rounded-lg p-5"
          >
            <h3 className="text-sm font-semibold text-foreground mb-2">Điều kiện áp dụng:</h3>
            <ul className="space-y-1.5 text-[11px] text-muted-foreground list-disc list-inside">
              <li>Áp dụng cho khách hàng mới đăng ký dịch vụ Internet VNPT tại TP. Hồ Chí Minh</li>
              <li>Khách hàng đăng ký gói cước từ 12 tháng trở lên</li>
              <li>VNPT có quyền thay đổi chương trình mà không cần báo trước</li>
              <li>Liên hệ hotline <a href="tel:0823182382" className="text-primary hover:underline">0823 182 382</a> để biết thêm chi tiết</li>
            </ul>
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  );
}
