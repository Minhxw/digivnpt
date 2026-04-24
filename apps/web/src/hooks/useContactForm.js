
import { useState } from 'react';
import pb from '@/lib/pocketbaseClient';

export function useContactForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const submitForm = async (formData) => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      // Validate required fields
      if (!formData.name?.trim()) {
        throw new Error('Vui lòng nhập họ tên');
      }
      if (!formData.email?.trim()) {
        throw new Error('Vui lòng nhập email');
      }
      if (!formData.phone?.trim()) {
        throw new Error('Vui lòng nhập số điện thoại');
      }

      // Basic email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        throw new Error('Email không hợp lệ');
      }

      // Basic phone validation (Vietnamese format)
      const phoneRegex = /^[0-9]{9,11}$/;
      if (!phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
        throw new Error('Số điện thoại không hợp lệ');
      }

      // Submit to database
      await pb.collection('leads').create({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        interested_package: formData.interested_package || ''
      }, { $autoCancel: false });

      setSuccess(true);
      setLoading(false);
      return true;
    } catch (err) {
      setError(err.message || 'Có lỗi xảy ra, vui lòng thử lại');
      setLoading(false);
      return false;
    }
  };

  const reset = () => {
    setLoading(false);
    setError(null);
    setSuccess(false);
  };

  return {
    submitForm,
    loading,
    error,
    success,
    reset
  };
}
