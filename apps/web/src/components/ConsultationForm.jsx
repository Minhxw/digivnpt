
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';
import pb from '@/lib/pocketbaseClient';

export default function ConsultationForm({ isOpen, onClose, packageData }) {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    notes: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const packageDetails = packageData 
        ? `${packageData.title} (${packageData.duration.label}) - Tổng: ${packageData.totalPrice.toLocaleString('vi-VN')}đ. Ghi chú: ${formData.notes}`
        : `Ghi chú: ${formData.notes}`;

      await pb.collection('leads').create({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        interested_package: packageDetails
      }, { $autoCancel: false });

      toast.success('Đăng ký thành công!', {
        description: 'Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.'
      });
      
      setFormData({ name: '', phone: '', email: '', notes: '' });
      onClose();
    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error('Có lỗi xảy ra', {
        description: 'Vui lòng thử lại sau hoặc liên hệ trực tiếp qua hotline 0823 182 382.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      {/* Task 3: Reduced padding (p-4 instead of p-5) */}
      <DialogContent className="sm:max-w-[400px] w-[95vw] rounded-xl p-4">
        <DialogHeader className="mb-2">
          <DialogTitle className="text-lg sm:text-xl font-bold">Đăng ký tư vấn</DialogTitle>
          <DialogDescription className="text-xs sm:text-sm">
            Vui lòng để lại thông tin, chuyên viên VNPT sẽ liên hệ hỗ trợ bạn ngay. Hoặc gọi <a href="tel:0823182382" className="text-primary hover:underline font-medium">0823 182 382</a>.
          </DialogDescription>
        </DialogHeader>

        {packageData && (
          <div className="bg-muted/50 p-2.5 rounded-lg border border-border mb-2.5">
            <h4 className="font-semibold text-xs text-foreground mb-1">Gói cước đang chọn:</h4>
            <div className="flex justify-between items-center text-xs">
              <span className="text-muted-foreground">{packageData.title} ({packageData.duration.label})</span>
              <span className="font-bold text-primary">{packageData.totalPrice.toLocaleString('vi-VN')}đ</span>
            </div>
          </div>
        )}

        {/* Task 3: Reduced gap between form fields (space-y-2 instead of space-y-3) */}
        <form onSubmit={handleSubmit} className="space-y-2">
          {/* Task 3: Reduced gap between label and input (space-y-1 instead of space-y-1.5) */}
          <div className="space-y-1">
            <Label htmlFor="name" className="text-xs">Họ và tên <span className="text-destructive">*</span></Label>
            <Input 
              id="name" 
              name="name" 
              required 
              placeholder="Nhập họ và tên của bạn" 
              value={formData.name}
              onChange={handleChange}
              className="h-8 text-xs text-foreground placeholder:text-muted-foreground"
            />
          </div>
          
          {/* Task 3: Reduced grid gap (gap-2 instead of gap-3) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div className="space-y-1">
              <Label htmlFor="phone" className="text-xs">Số điện thoại <span className="text-destructive">*</span></Label>
              <Input 
                id="phone" 
                name="phone" 
                type="tel" 
                required 
                placeholder="0823 182 382" 
                value={formData.phone}
                onChange={handleChange}
                className="h-8 text-xs text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="email" className="text-xs">Email <span className="text-destructive">*</span></Label>
              <Input 
                id="email" 
                name="email" 
                type="email" 
                required 
                placeholder="email@example.com" 
                value={formData.email}
                onChange={handleChange}
                className="h-8 text-xs text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>

          <div className="space-y-1">
            <Label htmlFor="notes" className="text-xs">Ghi chú thêm (Không bắt buộc)</Label>
            <Textarea 
              id="notes" 
              name="notes" 
              placeholder="Địa chỉ lắp đặt, thời gian..." 
              value={formData.notes}
              onChange={handleChange}
              className="resize-none h-14 text-xs text-foreground placeholder:text-muted-foreground"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <Button type="button" variant="outline" size="sm" onClick={onClose} disabled={isLoading} className="h-8 text-xs">
              Hủy
            </Button>
            <Button type="submit" size="sm" disabled={isLoading} className="h-8 text-xs min-w-[100px] bg-primary hover:bg-primary/90 text-primary-foreground">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-3 w-3 animate-spin" />
                  Đang gửi...
                </>
              ) : (
                'Gửi yêu cầu'
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
