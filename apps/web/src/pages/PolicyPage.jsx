
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FixedCTABar from '@/components/FixedCTABar';
import { Shield, FileText, Wrench, AlertCircle } from 'lucide-react';

export default function PolicyPage() {
  const sections = [
    {
      icon: Shield,
      title: 'Chính sách bảo mật thông tin',
      content: [
        {
          subtitle: 'Thu thập thông tin',
          text: 'VNPT chỉ thu thập thông tin cá nhân cần thiết cho việc cung cấp dịch vụ Internet, bao gồm: họ tên, địa chỉ, số điện thoại, email, CMND/CCCD. Thông tin được thu thập qua form đăng ký, hợp đồng dịch vụ hoặc khi khách hàng liên hệ với chúng tôi.'
        },
        {
          subtitle: 'Sử dụng thông tin',
          text: 'Thông tin cá nhân được sử dụng để: xác thực danh tính khách hàng, thiết lập và quản lý tài khoản, cung cấp dịch vụ hỗ trợ kỹ thuật, gửi thông báo về dịch vụ và khuyến mãi (nếu khách hàng đồng ý), cải thiện chất lượng dịch vụ.'
        },
        {
          subtitle: 'Bảo vệ thông tin',
          text: 'VNPT cam kết bảo vệ thông tin khách hàng bằng các biện pháp bảo mật tiên tiến: mã hóa dữ liệu, hệ thống tường lửa, kiểm soát truy cập nghiêm ngặt, đào tạo nhân viên về bảo mật. Chúng tôi không bán, trao đổi hoặc chuyển giao thông tin khách hàng cho bên thứ ba trừ khi có yêu cầu pháp lý.'
        },
        {
          subtitle: 'Quyền của khách hàng',
          text: 'Khách hàng có quyền: truy cập, chỉnh sửa hoặc xóa thông tin cá nhân; yêu cầu ngừng sử dụng thông tin cho mục đích marketing; khiếu nại về việc xử lý thông tin không đúng quy định. Liên hệ support@vnpt.vn để thực hiện các quyền này.'
        }
      ]
    },
    {
      icon: FileText,
      title: 'Điều khoản sử dụng dịch vụ',
      content: [
        {
          subtitle: 'Quyền và trách nhiệm của khách hàng',
          text: 'Khách hàng có quyền: sử dụng dịch vụ theo đúng gói cước đã đăng ký, được hỗ trợ kỹ thuật 24/7, thay đổi gói cước khi cần. Khách hàng có trách nhiệm: cung cấp thông tin chính xác, thanh toán cước đúng hạn, bảo quản thiết bị, không sử dụng dịch vụ cho mục đích bất hợp pháp.'
        },
        {
          subtitle: 'Quyền và trách nhiệm của VNPT',
          text: 'VNPT cam kết: cung cấp dịch vụ đúng tốc độ cam kết, lắp đặt đúng thời gian, hỗ trợ kỹ thuật nhanh chóng, bảo mật thông tin khách hàng. VNPT có quyền: tạm ngưng dịch vụ nếu khách hàng vi phạm điều khoản, thay đổi giá cước (thông báo trước 30 ngày), thu hồi thiết bị khi kết thúc hợp đồng.'
        },
        {
          subtitle: 'Thanh toán và hoàn tiền',
          text: 'Cước phí được tính theo chu kỳ tháng, thanh toán trước ngày 05 hàng tháng. Chậm thanh toán quá 15 ngày sẽ bị tạm ngưng dịch vụ. Không hoàn lại cước đã đóng trong trường hợp khách hàng đơn phương chấm dứt hợp đồng trước thời hạn, trừ các trường hợp VNPT không thể cung cấp dịch vụ.'
        },
        {
          subtitle: 'Chấm dứt hợp đồng',
          text: 'Khách hàng có thể chấm dứt hợp đồng bất cứ lúc nào bằng cách thông báo trước 30 ngày. Phí phạt hợp đồng (nếu có) sẽ được tính theo thỏa thuận ban đầu. Thiết bị phải được trả lại trong vòng 7 ngày kể từ ngày chấm dứt, nếu không sẽ bị tính phí thiết bị.'
        }
      ]
    },
    {
      icon: Wrench,
      title: 'Chính sách bảo hành thiết bị',
      content: [
        {
          subtitle: 'Phạm vi bảo hành',
          text: 'Modem Wifi Mesh 6 được bảo hành 24 tháng kể từ ngày lắp đặt. Bảo hành bao gồm: lỗi phần cứng do nhà sản xuất, hư hỏng trong quá trình sử dụng bình thường. Không bảo hành: thiết bị bị rơi, va đập, ngấm nước; tự ý sửa chữa, can thiệp vào phần cứng; sử dụng nguồn điện không ổn định.'
        },
        {
          subtitle: 'Quy trình bảo hành',
          text: 'Khi thiết bị gặp sự cố, liên hệ hotline 1900 561818. Kỹ thuật viên sẽ hỗ trợ kiểm tra từ xa trước. Nếu cần thiết, chúng tôi sẽ thay thế thiết bị mới trong vòng 24-48 giờ. Thời gian bảo hành không làm gián đoạn việc sử dụng dịch vụ Internet.'
        },
        {
          subtitle: 'Trách nhiệm bảo quản',
          text: 'Khách hàng có trách nhiệm: đặt thiết bị ở nơi thoáng mát, không ẩm ướt; không di chuyển hoặc tháo rời thiết bị tự ý; thông báo ngay khi phát hiện hư hỏng. Khi kết thúc hợp đồng, khách hàng phải trả lại thiết bị trong tình trạng tốt, nếu không sẽ phải đền bù theo giá trị thiết bị.'
        }
      ]
    },
    {
      icon: AlertCircle,
      title: 'Xử lý khiếu nại',
      content: [
        {
          subtitle: 'Quy trình khiếu nại',
          text: 'Khách hàng có thể gửi khiếu nại qua: hotline 1900 561818, email support@vnpt.vn, hoặc trực tiếp tại văn phòng giao dịch. VNPT cam kết tiếp nhận và xử lý khiếu nại trong vòng 24 giờ làm việc đối với các vấn đề thông thường, 72 giờ đối với các vấn đề phức tạp.'
        },
        {
          subtitle: 'Giải quyết tranh chấp',
          text: 'Mọi tranh chấp phát sinh sẽ được giải quyết thông qua thương lượng, hòa giải. Nếu không đạt được thỏa thuận, tranh chấp sẽ được đưa ra Tòa án có thẩm quyền tại TP. Hồ Chí Minh để giải quyết theo quy định pháp luật Việt Nam.'
        },
        {
          subtitle: 'Bồi thường',
          text: 'Trong trường hợp VNPT vi phạm cam kết về chất lượng dịch vụ (tốc độ không đạt, mất kết nối thường xuyên), khách hàng sẽ được bồi thường bằng cách giảm trừ cước phí tương ứng với thời gian gián đoạn dịch vụ, hoặc gia hạn miễn phí.'
        }
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Chính sách & Điều khoản - VNPT TP.HCM</title>
        <meta name="description" content="Chính sách bảo mật, điều khoản sử dụng dịch vụ, bảo hành thiết bị và xử lý khiếu nại của VNPT TP.HCM. Cam kết bảo vệ quyền lợi khách hàng." />
      </Helmet>
      
      <FixedCTABar />
      <Header />

      <main className="py-12">
        {/* Task 2: Wrap contents in info-page-text */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 info-page-text">
          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight" style={{letterSpacing: '-0.02em', textBalance: 'balance'}}>
              Chính sách & Điều khoản
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Thông tin về chính sách bảo mật, điều khoản sử dụng và quyền lợi của khách hàng
            </p>
          </div>

          {/* Policy Sections */}
          <div className="space-y-8">
            {sections.map((section, sectionIndex) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: sectionIndex * 0.1 }}
                className="bg-card rounded-2xl p-8 shadow-sm border border-border"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <section.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">{section.title}</h2>
                </div>
                
                <div className="space-y-6">
                  {section.content.map((item, itemIndex) => (
                    <div key={itemIndex}>
                      <h3 className="text-lg font-semibold text-foreground mb-2">{item.subtitle}</h3>
                      <p className="text-base text-muted-foreground leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Last Updated */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-12 bg-muted/50 rounded-xl p-6 text-center"
          >
            <p className="text-sm text-muted-foreground">
              Tài liệu này được cập nhật lần cuối vào ngày <strong className="text-foreground">20/04/2026</strong>
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              VNPT có quyền điều chỉnh các điều khoản và chính sách mà không cần thông báo trước. 
              Khách hàng nên thường xuyên kiểm tra để nắm bắt các thay đổi.
            </p>
          </motion.div>

          {/* Contact for Questions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-8 text-center"
          >
            <p className="text-base text-muted-foreground mb-4">
              Có câu hỏi về chính sách của chúng tôi?
            </p>
            <a 
              href="mailto:support@vnpt.vn"
              className="text-primary font-medium hover:underline transition-all duration-200"
            >
              Liên hệ: support@vnpt.vn
            </a>
            <span className="mx-2 text-muted-foreground">hoặc</span>
            <a 
              href="tel:1900561818"
              className="text-primary font-medium hover:underline transition-all duration-200"
            >
              Hotline: 1900 561818
            </a>
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  );
}
