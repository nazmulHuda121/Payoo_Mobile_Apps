// function toggling use for option
function handleToggle(id) {
  const formButton = document.getElementsByClassName('form_option');
  for (const form of formButton) {
    form.style.display = 'none';
  }
  document.getElementById(id).style.display = 'block';
}

// function toggling use for color or bg
function handleToggleColor(id) {
  const formButton = document.getElementsByClassName('form_btn');
  for (const form of formButton) {
    // console.log(form.children[1].classList);
    form.classList.remove('border-sky-600', 'bg-sky-100');
  }
  document.getElementById(id).classList.add('border-sky-600', 'bg-sky-100');
}

// Add Money Functionality
const pinNum = 1234;
const addMoney = document.getElementById('add_money');
addMoney.addEventListener('click', function (e) {
  e.preventDefault();

  const selectBank = document.getElementById('select_bank').value;
  const accountNumber = document.getElementById('account_no').value;
  const convertAccNumber = parseInt(accountNumber);
  const addAmount = document.getElementById('add_amount').value;
  const convertedAmount = parseInt(addAmount);
  const pinNumber = document.getElementById('pin_number').value;
  const convertedPin = parseInt(pinNumber);

  const availableBalance = parseInt(
    document.getElementById('main_balance').innerText
  );
  if (accountNumber.length < 11) {
    alert('please provide a valid bank account');
    return;
  }
  if (convertedPin !== pinNum) {
    alert('Invalid PIN');
    return;
  }
  const totalAvailableBalance = availableBalance + convertedAmount;

  document.getElementById('main_balance').innerText = totalAvailableBalance;
});
// Log Out Button Functionality
document
  .getElementById('log_out_button')
  .addEventListener('click', function () {
    window.location.href = './index.html';
  });

// Cash-Out Functionality

document
  .getElementById('withdraw_money')
  .addEventListener('click', function (e) {
    e.preventDefault();
    const amount = parseInt(document.getElementById('amount').value);
    const mainBalance = parseInt(
      document.getElementById('main_balance').innerText
    );
    const remainBalance = mainBalance - amount;
    if (amount <= 0 || amount > mainBalance) {
      alert('Invalid Amount');
      return;
    }
    document.getElementById('main_balance').innerText = remainBalance;
  });

// Option Toggling.... using reuseability

document
  .getElementById('add_money_button')
  .addEventListener('click', function () {
    handleToggle('add_money_parent');
    handleToggleColor('add_money_button');
  });

document
  .getElementById('cash_out_button')
  .addEventListener('click', function () {
    handleToggle('cash_out_parent');
    handleToggleColor('cash_out_button');
  });

document
  .getElementById('transfer_button')
  .addEventListener('click', function () {
    handleToggle('transfer_money_parent');
    handleToggleColor('transfer_button');
  });

document.getElementById('bonus_button').addEventListener('click', function () {
  handleToggle('get_bonus_parent');
  handleToggleColor('bonus_button');
});

document
  .getElementById('pay_bill_button')
  .addEventListener('click', function () {
    handleToggle('pay_bill_parent');
    handleToggleColor('pay_bill_button');
  });

document
  .getElementById('transaction_button')
  .addEventListener('click', function () {
    handleToggle('trasaction_history_parent');
    handleToggleColor('transaction_button');
  });
