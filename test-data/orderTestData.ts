export const orderTestData = {
  productName: 'Blue Top',
  payment: {
    nameOnCard: 'sharmi',
    cardNumber: '8934279385',
    cvc: '675',
    expiryMonth: '09',
    expiryYear: '2028',
  },
};

export type PaymentDetails = typeof orderTestData.payment;
