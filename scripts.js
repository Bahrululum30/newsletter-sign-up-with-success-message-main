(function(){
  var form = document.getElementById('signup');
  var email = document.getElementById('email');
  var emailError = document.getElementById('email-error');
  var successModal = document.getElementById('successModal');
  var successEmail = document.querySelector('.success-email');
  var dismissModal = document.getElementById('dismissModal');

  function isValidEmail(value){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    var val = email.value.trim();
    if(!isValidEmail(val)){
      email.setAttribute('aria-invalid','true');
      emailError.setAttribute('aria-hidden','false');
      emailError.textContent = 'Valid email required';
      email.focus();
      return;
    }

    // success: show modal
    email.removeAttribute('aria-invalid');
    emailError.setAttribute('aria-hidden','true');
    successEmail.textContent = val;

    successModal.classList.add('show');
    successModal.setAttribute('aria-hidden','false');
    form.setAttribute('aria-hidden','true');

    // move focus into modal
    setTimeout(function(){
      dismissModal.focus();
    }, 150);
  });

  dismissModal.addEventListener('click', function(){
    successModal.classList.remove('show');
    successModal.setAttribute('aria-hidden','true');
    form.reset();
    form.removeAttribute('aria-hidden');
    email.focus();
  });

  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && successModal.classList.contains('show')){
      dismissModal.click();
    }
  });

  email.addEventListener('input', function(){
    if(this.value && isValidEmail(this.value)){
      this.removeAttribute('aria-invalid');
      emailError.setAttribute('aria-hidden','true');
    }
  });
})();