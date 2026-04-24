
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FixedCTABar from '@/components/FixedCTABar';
import { FileText, CreditCard, Home, CheckCircle, MapPin, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function GuidePage() {
  const installationSteps = [
    {
      number: '01',
      title: 'Đăng ký dịch vụ',
      description: 'Liên hệ qua hotline 0823 182 382 hoặc điền form đăng ký trên website. Nhân viên sẽ xác nhận thông tin và địa chỉ lắp đặt.',
      icon: FileText
    },
    {
      number: '02',
      title: 'Khảo sát và tư vấn',
      description: 'Kỹ thuật viên đến khảo sát địa điểm, tư vấn vị trí lắp modem tối ưu và ký hợp đồng dịch vụ.',
      icon: Home
    },
    {
      number: '03',
      title: 'Lắp đặt thiết bị',
      description: 'Thi công đường dây quang, lắp đặt modem Wifi Mesh 6, kiểm tra và cài đặt kết nối hoàn chỉnh.',
      icon: CheckCircle
    },
    {
      number: '04',
      title: 'Thanh toán và kích hoạt',
      description: 'Thanh toán cước theo gói đã chọn. Dịch vụ được kích hoạt ngay sau khi hoàn tất thanh toán.',
      icon: CreditCard
    }
  ];

  const requiredDocuments = [
    'CMND/CCCD (bản chính hoặc bản sao có công chứng)',
    'Giấy tờ chứng minh quyền sử dụng địa điểm (hợp đồng thuê nhà, sổ đỏ, ...)',
    'Số điện thoại liên hệ',
    'Email (nếu có)',
    'Thông tin thanh toán (tài khoản ngân hàng hoặc ví điện tử)'
  ];

  const districts = [
    'Quận 1', 'Quận 2', 'Quận 3', 'Quận 4', 'Quận 5', 'Quận 6', 'Quận 7', 
    'Quận 8', 'Quận 9', 'Quận 10', 'Quận 11', 'Quận 12', 'Quận Bình Thạnh',
    'Quận Bình Tân', 'Quận Gò Vấp', 'Quận Phú Nhuận', 'Quận Tân Bình',
    'Quận Tân Phú', 'Quận Thủ Đức'
  ];

  return (
    <>
      <Helmet>
        <title>Hướng dẫn lắp đặt Internet VNPT - Quy trình & giấy tờ cần thiết</title>
        <meta name="description" content="Hướng dẫn chi tiết quy trình lắp đặt Internet VNPT TP.HCM. Giấy tờ cần thiết, thời gian lắp đặt, cách kiểm tra gói cước theo quận/phường." />
      </Helmet>
      
      <FixedCTABar />
      <Header />

      <main className="py-10 md:py-12">
        {/* Task 2: Wrap contents in info-page-text */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 info-page-text">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-fluid-h1 text-foreground mb-3">
              Hướng dẫn lắp đặt
            </h1>
            <p className="text-fluid-body text-muted-foreground max-w-2xl mx-auto">
              Quy trình đơn giản, nhanh chóng để bắt đầu sử dụng dịch vụ Internet VNPT
            </p>
          </div>

          {/* Installation Steps */}
          <section className="mb-12">
            <h2 className="text-xl md:text-2xl font-bold text-foreground mb-5 text-center">Quy trình lắp đặt</h2>
            <div className="space-y-4">
              {installationSteps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-card rounded-xl p-5 shadow-sm border border-border hover:shadow-md transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center">
                        <span className="text-xl font-bold text-primary">{step.number}</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <step.icon className="w-5 h-5 text-primary flex-shrink-0" />
                        <h3 className="text-base font-semibold text-foreground">{step.title}</h3>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Required Documents */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-12"
          >
            <div className="bg-gradient-to-r from-primary/10 to-accent/50 rounded-xl p-6">
              <h2 className="text-xl md:text-2xl font-bold text-foreground mb-4">Giấy tờ cần chuẩn bị</h2>
              <p className="text-xs text-muted-foreground mb-4">
                Để quá trình lắp đặt diễn ra nhanh chóng, vui lòng chuẩn bị đầy đủ các giấy tờ sau:
              </p>
              <ul className="space-y-2">
                {requiredDocuments.map((doc, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-foreground">{doc}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 p-3 bg-card rounded-lg border border-border">
                <p className="text-[11px] text-muted-foreground">
                  <strong className="text-foreground">Lưu ý:</strong> Đối với khách hàng thuê nhà, cần có xác nhận từ chủ nhà.
                </p>
              </div>
            </div>
          </motion.section>

          {/* Coverage Area */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mb-12"
          >
            <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-md bg-accent flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-foreground">Khu vực phủ sóng</h2>
              </div>
              <p className="text-xs text-muted-foreground mb-4">
                VNPT TP.HCM hiện đang cung cấp dịch vụ tại tất cả các quận, huyện thuộc TP. Hồ Chí Minh:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                {districts.map((district, index) => (
                  <div key={index} className="bg-muted/30 rounded px-3 py-2 text-[11px] text-foreground text-center">
                    {district}
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-start gap-2 p-3 bg-primary/5 rounded-lg">
                <Search className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-[11px] text-muted-foreground">
                  Kiểm tra chi tiết gói cước tại quận của bạn, liên hệ hotline <a href="tel:0823182382" className="text-primary font-medium hover:underline">0823 182 382</a>.
                </p>
              </div>
            </div>
          </motion.section>

          {/* FAQ Quick Tips */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-xl md:text-2xl font-bold text-foreground mb-5 text-center">Câu hỏi thường gặp</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-card rounded-lg p-5 shadow-sm border border-border">
                <h3 className="text-sm font-semibold text-foreground mb-1">Thời gian lắp đặt là bao lâu?</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Cam kết lắp đặt trong vòng 24 giờ sau khi ký hợp đồng (đối với khu vực đã có hạ tầng).
                </p>
              </div>
              <div className="bg-card rounded-lg p-5 shadow-sm border border-border">
                <h3 className="text-sm font-semibold text-foreground mb-1">Chi phí lắp đặt là bao nhiêu?</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Hoàn toàn miễn phí lắp đặt và tặng kèm Wifi Mesh 6. Bạn chỉ cần đóng cước theo gói.
                </p>
              </div>
              <div className="bg-card rounded-lg p-5 shadow-sm border border-border">
                <h3 className="text-sm font-semibold text-foreground mb-1">Có thể đổi gói cước không?</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Có thể nâng cấp hoặc hạ cấp gói cước bất cứ lúc nào qua hotline <a href="tel:0823182382" className="hover:underline">0823 182 382</a>.
                </p>
              </div>
              <div className="bg-card rounded-lg p-5 shadow-sm border border-border">
                <h3 className="text-sm font-semibold text-foreground mb-1">Thanh toán cước như thế nào?</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Hỗ trợ chuyển khoản, ví điện tử, hoặc đóng tại văn phòng giao dịch.
                </p>
              </div>
            </div>
          </motion.section>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="text-center bg-primary text-primary-foreground rounded-xl p-8"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Bạn đã sẵn sàng?</h2>
            <p className="text-sm text-primary-foreground/90 mb-5 max-w-2xl mx-auto">
              Liên hệ ngay để được tư vấn và lắp đặt dịch vụ Internet tốc độ cao
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <Link to="/contact">
                <Button size="sm" className="bg-white text-primary hover:bg-white/90 font-semibold px-6 transition-all duration-200 active:scale-[0.98]">
                  Đăng ký tư vấn
                </Button>
              </Link>
              <a href="tel:0823182382">
                <Button size="sm" className="bg-white text-black border border-white/20 hover:opacity-90 font-semibold px-6 transition-opacity duration-200 active:scale-[0.98]">
                  Liên hệ ngay
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  );
}
