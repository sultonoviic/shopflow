import { useState } from 'react';
import { PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';

export default function PaymentForm({ onSuccess }) {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);
    setError('');

    const { error: submitError, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: 'if_required',
    });

    if (submitError) {
      setError(submitError.message || 'To\'lovda xatolik yuz berdi');
      setProcessing(false);
      return;
    }

    if (paymentIntent?.status === 'succeeded') {
      onSuccess();
    } else {
      setError('To\'lov yakunlanmadi. Qaytadan urinib ko\'ring.');
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="payment-form">
      <PaymentElement />
      {error && <div className="auth-error" style={{ marginTop: 'var(--space-4)' }}>{error}</div>}
      <button type="submit" className="btn btn-primary btn-block" disabled={!stripe || processing} style={{ marginTop: 'var(--space-5)' }}>
        {processing ? 'To\'lov amalga oshirilmoqda...' : 'To\'lovni tasdiqlash'}
      </button>
    </form>
  );
}
