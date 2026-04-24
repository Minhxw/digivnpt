
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import ContactForm from '@/components/ContactForm';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FixedCTABar from '@/components/FixedCTABar';
import { Phone, Mail, MapPin, Facebook, MessageCircle, Clock } from 'lucide-react';

export default function ContactPage() {
  const contactMethods = [
    {
      icon: Phone,
      title: 'Hotline',
      content: '0823 182 382',
      link: 'tel:0823182382',
      description: 'Hỗ trợ 24/7'
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'support@vnpt.vn',
      link: 'mailto:support@vnpt.vn',
      description: 'Phản hồi trong 2 giờ'
    },
    {
      icon: MessageCircle,
      title: 'Zalo OA',
      content: 'Chat với chúng tôi',
      link: 'https://zalo.me/vnpt',
      description: 'Trả lời ngay lập tức'
    },
    {
      icon: Facebook,
      title: 'Facebook',
      content: 'VNPT TP.HCM',
      link: 'https://facebook.com/vnpt',
      description: 'Theo dõi tin tức'
    }
  ];

  const workingHours = [
    { day: 'Thứ 2 - Thứ 6', time: '08:00 - 18:00' },
    { day: 'Thứ 7', time: '08:00 - 17:00' },
    { day: 'Chủ nhật', time: '09:00 - 16:00' }
  ];

  return (
    <>
      <Helmet>
        <title>Liên hệ - VNPT TP.HCM</title>
        <meta name="description" content="Liên hệ VNPT TP.HCM để đăng ký dịch vụ Internet. Hotline: 0823 182 382, Email: support@vnpt.vn. Hỗ trợ 24/7, lắp đặt trong 24h." />
      </Helmet>
      
      <FixedCTABar />
      <Header />

      <main className="py-8 md:py-12">
        {/* Task 2: Wrap contents in info-page-text */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 info-page-text">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-fluid-h1 text-foreground mb-3">
              Liên hệ với chúng tôi
            </h1>
            <p className="text-fluid-body text-muted-foreground max-w-2xl mx-auto">
              Để lại thông tin, chúng tôi sẽ liên hệ tư vấn và hỗ trợ bạn trong thời gian sớm nhất
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-card rounded-xl p-6 shadow-sm border border-border"
            >
              <h2 className="text-xl font-bold text-foreground mb-4">Đăng ký tư vấn</h2>
              <ContactForm />
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* Contact Methods */}
              <div className="mb-6">
                <h2 className="text-xl font-bold text-foreground mb-4">Thông tin liên hệ</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {contactMethods.map((method, index) => (
                    <a
                      key={method.title}
                      href={method.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-card rounded-lg p-4 border border-border hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center mb-3">
                        <method.icon className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="text-sm font-semibold text-foreground mb-0.5">{method.title}</h3>
                      <p className="text-xs text-primary font-medium mb-0.5">{method.content}</p>
                      <p className="text-[10px] text-muted-foreground">{method.description}</p>
                    </a>
                  ))}
                </div>
              </div>

              {/* Office Location */}
              <div className="bg-muted/30 rounded-lg p-4 mb-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground mb-1">Văn phòng giao dịch</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-1">
                      Tổng công ty Viễn thông VNPT TP. Hồ Chí Minh
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Khu vực phục vụ: Toàn bộ TP. Hồ Chí Minh
                    </p>
                  </div>
                </div>
              </div>

              {/* Working Hours */}
              <div className="bg-card rounded-lg p-5 border border-border">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-md bg-accent flex items-center justify-center">
                    <Clock className="w-4 h-4 text-primary" />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground">Giờ làm việc</h3>
                </div>
                <div className="space-y-2">
                  {workingHours.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-[11px] text-muted-foreground">{item.day}</span>
                      <span className="text-[11px] font-medium text-foreground">{item.time}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 pt-3 border-t border-border">
                  <p className="text-[10px] text-muted-foreground">
                    Hỗ trợ kỹ thuật khẩn cấp 24/7 qua Hotline <a href="tel:0823182382" className="text-primary hover:underline">0823 182 382</a>
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 bg-primary/5 rounded-xl p-6 text-center"
          >
            <h3 className="text-lg font-bold text-foreground mb-2">Cam kết của chúng tôi</h3>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Phản hồi yêu cầu tư vấn trong vòng 2 giờ. Lắp đặt hoàn tất trong 24 giờ sau khi đăng ký. 
              Hỗ trợ kỹ thuật 24/7 cho mọi vấn đề của bạn.
            </p>
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  );
}
