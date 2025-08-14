const emailInput = document.querySelector('.email-input');
const SubmitBtn = document.querySelector('.btn');
const errorMsg = document.querySelector('.error-msg');

SubmitBtn.addEventListener("click", () => {
    const emailValue = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if(emailValue === ""){
    errorMsg.textContent = "Input field empty";
    errorMsg.style.display = "block";
    errorMsg.style.color = "red";
  }  else if (!emailPattern.test(emailValue)) {
    errorMsg.textContent = "Invalid email address";
    errorMsg.style.display = "block";
    errorMsg.style.color = "red";
  } else {
    errorMsg.style.display = "none";
    alert(`Email submitted`);
  }
});