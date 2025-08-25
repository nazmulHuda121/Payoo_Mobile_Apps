// Login button functionality here ....

const loginButton = document.getElementById('loginButton');
loginButton.addEventListener('click', function (e) {
  e.preventDefault();

  // take mobile and pin number
  const mobileNumber = 17148951211;
  const pinNumber = 3188;

  // catch the input value
  const mobileNumberValue = document.getElementById('mobile').value;
  const mobileNumberConverted = parseInt(mobileNumberValue);

  const pinNumberValue = document.getElementById('pin').value;
  const pinNumberConverted = parseInt(pinNumberValue);

  console.log(mobileNumberConverted, pinNumberConverted);
  if (
    mobileNumber === mobileNumberConverted &&
    pinNumber === pinNumberConverted
  ) {
    window.location.href = './home.html';
  } else {
    alert('Invalid Number or PIN');
  }
});
