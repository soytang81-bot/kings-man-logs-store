const PAYMENT_ACCOUNT = {
  bankName: 'OPay',
  accountNumber: '8122397936',
  accountName: 'Chinemerem Nwabu',
  storeName: "King's Man Logs Store"
};

function renderPaymentAccountDetails() {
  document.querySelectorAll('[data-bank-name]').forEach((el) => {
    el.textContent = PAYMENT_ACCOUNT.bankName;
  });
  document.querySelectorAll('[data-account-number]').forEach((el) => {
    el.textContent = PAYMENT_ACCOUNT.accountNumber;
  });
  document.querySelectorAll('[data-account-name]').forEach((el) => {
    el.textContent = PAYMENT_ACCOUNT.accountName;
  });
}

function copyStoreAccountNumber(btn) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(PAYMENT_ACCOUNT.accountNumber);
  }
  if (btn) {
    const oldText = btn.textContent;
    btn.textContent = 'Copied!';
    setTimeout(() => {
      btn.textContent = oldText;
    }, 1500);
  }
}

document.addEventListener('DOMContentLoaded', renderPaymentAccountDetails);
