
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useContactForm } from '@/hooks/useContactForm';
import { toast } from 'sonner';

export default function ContactForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interested_package: ''
  });

  const { submitForm, loading, error, success } = useContactForm();

  useEffect(() => {
    if (success) {
      toast.success('Đăng ký thành công! Chúng tôi sẽ liên hệ với bạn sớm.');
      setFormData({ name: '', email: '', phone: '', interested_package: '' });
      if (onSuccess) onSuccess();
    }
  }, [success, onSuccess]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await submitForm(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="name" className="text-xs font-medium">Họ và tên *</Label>
        <Input
          id="name"
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Nhập họ tên của bạn"
          required
          className="h-8 text-xs text-foreground"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="email" className="text-xs font-medium">Email *</Label>
        <Input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="email@example.com"
          required
          className="h-8 text-xs text-foreground"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="phone" className="text-xs font-medium">Số điện thoại *</Label>
        <Input
          id="phone"
          type="tel"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          placeholder="0823 182 382"
          required
          className="h-8 text-xs text-foreground"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="package" className="text-xs font-medium">Gói cước quan tâm</Label>
        <Select
          value={formData.interested_package}
          onValueChange={(value) => setFormData({ ...formData, interested_package: value })}
        >
          <SelectTrigger className="h-8 text-xs text-foreground">
            <SelectValue placeholder="Chọn gói cước" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="home1" className="text-xs">Home 1 - 300Mbps</SelectItem>
            <SelectItem value="home2" className="text-xs">Home 2 - 500Mbps</SelectItem>
            <SelectItem value="home3" className="text-xs">Home 3 - 1Gbps</SelectItem>
            <SelectItem value="other" className="text-xs">Gói khác</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button 
        type="submit" 
        disabled={loading}
        size="sm"
        className="w-full h-8 text-xs bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 active:scale-[0.98] mt-2"
      >
        {loading ? 'Đang gửi...' : 'Đăng ký tư vấn'}
      </Button>
    </form>
  );
}
