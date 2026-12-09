import { useState } from 'react';

const loadRazorpayScript = () =>
  new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

/**
 * Handles both live Razorpay Test Mode checkout popup and built-in
 * Razorpay Demo Test Simulator modal when merchant keys are not configured.
 */
export const useRazorpayCheckout = () => {
  const [demoModalState, setDemoModalState] = useState(null);

  const launchCheckout = async ({ paymentOrder, title, description, user, onVerify }) => {
    if (paymentOrder.demoMode) {
      return new Promise((resolve, reject) => {
        setDemoModalState({
          paymentOrder,
          title,
          description,
          user,
          onConfirm: async () => {
            try {
              const result = await onVerify({
                razorpay_order_id: paymentOrder.razorpayOrderId,
                simulateDemoSuccess: true,
              });
              setDemoModalState(null);
              resolve(result);
            } catch (err) {
              setDemoModalState(null);
              reject(err);
            }
          },
          onCancel: () => {
            setDemoModalState(null);
            reject(new Error('Payment cancelled by user.'));
          },
        });
      });
    }

    const loaded = await loadRazorpayScript();
    if (!loaded) {
      throw new Error('Failed to load Razorpay Checkout SDK.');
    }

    return new Promise((resolve, reject) => {
      const options = {
        key: paymentOrder.keyId,
        amount: paymentOrder.amountPaise,
        currency: paymentOrder.currency || 'INR',
        name: 'IRON ELITE FITNESS',
        description: description || title,
        order_id: paymentOrder.razorpayOrderId,
        prefill: {
          name: user?.name || '',
          email: user?.email || '',
          contact: user?.phone || '',
        },
        theme: { color: '#FF6B00' },
        handler: async (response) => {
          try {
            const result = await onVerify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              simulateDemoSuccess: false,
            });
            resolve(result);
          } catch (err) {
            reject(err);
          }
        },
        modal: {
          ondismiss: () => reject(new Error('Payment window closed.')),
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    });
  };

  return { launchCheckout, demoModalState };
};
