
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FixedCTABar from '@/components/FixedCTABar';
import { Award, Clock, Shield, Users, Zap, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function AboutPage() {
  const values = [
    {
      icon: Zap,
      title: 'Tốc độ và hiệu suất',
      description: 'Cam kết cung cấp đường truyền internet ổn định, tốc độ cao với công nghệ FTTH tiên tiến nhất.'
    },
    {
      icon: Shield,
      title: 'An toàn và bảo mật',
      description: 'Hệ thống bảo mật đa lớp, bảo vệ thông tin và dữ liệu khách hàng 24/7 với tiêu chuẩn quốc tế.'
    },
    {
      icon: Users,
      title: 'Dịch vụ khách hàng',
      description: 'Đội ngũ nhân viên chuyên nghiệp, nhiệt tình, sẵn sàng hỗ trợ mọi lúc, mọi nơi khi bạn cần.'
    },
    {
      icon: Award,
      title: 'Uy tín và chất lượng',
      description: 'Hơn 20 năm kinh nghiệm trong lĩnh vực viễn thông, được hàng triệu khách hàng tin tưởng.'
    }
  ];

  const stats = [
    { value: '2.8M+', label: 'Khách hàng' },
    { value: '24/7', label: 'Hỗ trợ' },
    { value: '98.7%', label: 'Hài lòng' },
    { value: '24h', label: 'Lắp đặt' }
  ];

  return (
    <>
      <Helmet>
        <title>Về chúng tôi - VNPT TP.HCM</title>
        <meta name="description" content="VNPT TP.HCM - Nhà cung cấp dịch vụ Internet và viễn thông hàng đầu tại TP. Hồ Chí Minh với hơn 20 năm kinh nghiệm. Cam kết lắp đặt trong 24h, hỗ trợ 24/7." />
      </Helmet>
      
      <FixedCTABar />
      <Header />

      <main>
        {/* Task 2: Wrap contents in info-page-text */}
        <div className="info-page-text">
          {/* Hero Section */}
          <section className="relative min-h-[300px] sm:min-h-[400px] flex items-center justify-center overflow-hidden bg-gradient-to-r from-[#0052CC]/90 to-[#003380]/90">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-fluid-h1 text-white mb-4"
              >
                Về VNPT TP. Hồ Chí Minh
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-fluid-body text-white/90 max-w-2xl mx-auto"
              >
                Đối tác tin cậy mang đến giải pháp Internet và viễn thông chất lượng cao cho doanh nghiệp và gia đình
              </motion.p>
            </div>
          </section>

          {/* Stats Section */}
          <section className="py-8 bg-card">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-2xl md:text-3xl font-bold text-primary mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Team Section */}
          <section className="py-12 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <img 
                    src="https://images.unsplash.com/photo-1551135049-8a33b5883817"
                    alt="Đội ngũ nhân viên VNPT TP.HCM chuyên nghiệp"
                    className="rounded-xl shadow-md w-full h-auto"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <h2 className="text-fluid-h2 text-foreground mb-4">
                    Đội ngũ chuyên nghiệp, tận tâm
                  </h2>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    Với đội ngũ hơn 850 nhân viên giàu kinh nghiệm, được đào tạo chuyên sâu về công nghệ viễn thông, 
                    chúng tôi cam kết mang đến dịch vụ tốt nhất cho mọi khách hàng.
                  </p>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Khu vực phục vụ</p>
                      <p className="text-xs text-muted-foreground">Toàn bộ TP. Hồ Chí Minh</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-md bg-accent flex items-center justify-center">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Cam kết lắp đặt</p>
                      <p className="text-xs text-muted-foreground">Trong vòng 24 giờ sau khi đăng ký</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Values Section */}
          <section className="py-12 bg-muted/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-8">
                <h2 className="text-fluid-h2 text-foreground mb-3">
                  Giá trị cốt lõi
                </h2>
                <p className="text-fluid-body text-muted-foreground max-w-2xl mx-auto">
                  Những giá trị mà chúng tôi cam kết mang đến cho khách hàng
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {values.map((value, index) => (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-card rounded-lg p-5 shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center mb-3">
                      <value.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="text-base font-semibold text-foreground mb-2">{value.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{value.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Mission Section */}
          <section className="py-12 bg-background">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-fluid-h2 text-foreground mb-4">
                  Sứ mệnh của chúng tôi
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  Mang đến cho mọi gia đình và doanh nghiệp tại TP. Hồ Chí Minh khả năng kết nối internet 
                  nhanh chóng, an toàn và ổn định, góp phần nâng cao chất lượng cuộc sống và phát triển kinh tế số.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link to="/contact">
                    <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-6 transition-all duration-200">
                      Liên hệ với chúng tôi
                    </Button>
                  </Link>
                  <a href="tel:0823182382">
                    <Button size="sm" variant="outline" className="font-semibold px-6 transition-all duration-200">
                      Liên hệ ngay
                    </Button>
                  </a>
                </div>
              </motion.div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
