(() => {
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const MIN_PASSWORD_LENGTH = 6;

  const form = document.getElementById("login-form");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const emailError = document.getElementById("email-error");
  const passwordError = document.getElementById("password-error");
  const togglePasswordBtn = document.getElementById("toggle-password");
  const eyeIcon = togglePasswordBtn.querySelector(".icon-eye");
  const eyeOffIcon = togglePasswordBtn.querySelector(".icon-eye-off");
  const submitBtn = document.getElementById("submit-btn");
  const submitSpinner = submitBtn.querySelector(".submit-btn__spinner");
  const submitText = submitBtn.querySelector(".submit-btn__text");
  const statusBanner = document.getElementById("form-status");

  let isSubmitting = false;

  /**
   * Show or clear an inline validation error for a form input.
   */
  function setFieldError(input, errorEl, message) {
    if (message) {
      input.classList.add("is-invalid");
      input.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
      errorEl.hidden = false;
      return false;
    }

    input.classList.remove("is-invalid");
    input.removeAttribute("aria-invalid");
    errorEl.textContent = "";
    errorEl.hidden = true;
    return true;
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    if (!value) {
      return setFieldError(emailInput, emailError, "กรุณากรอกอีเมล");
    }
    if (!EMAIL_PATTERN.test(value)) {
      return setFieldError(emailInput, emailError, "รูปแบบอีเมลไม่ถูกต้อง");
    }
    return setFieldError(emailInput, emailError, "");
  }

  function validatePassword() {
    const value = passwordInput.value;
    if (!value) {
      return setFieldError(passwordInput, passwordError, "กรุณากรอกรหัสผ่าน");
    }
    if (value.length < MIN_PASSWORD_LENGTH) {
      return setFieldError(
        passwordInput,
        passwordError,
        `รหัสผ่านต้องมีอย่างน้อย ${MIN_PASSWORD_LENGTH} ตัวอักษร`
      );
    }
    return setFieldError(passwordInput, passwordError, "");
  }

  function showStatus(type, message) {
    statusBanner.className = `status-banner is-${type}`;
    statusBanner.textContent = message;
    statusBanner.hidden = false;
  }

  function clearStatus() {
    statusBanner.hidden = true;
    statusBanner.textContent = "";
    statusBanner.className = "status-banner";
  }

  function setSubmitting(loading) {
    isSubmitting = loading;
    submitBtn.disabled = loading;
    submitSpinner.hidden = !loading;
    submitText.textContent = loading ? "กำลังตรวจสอบ..." : "เข้าสู่ระบบ";
  }

  togglePasswordBtn.addEventListener("click", () => {
    const shouldShow = passwordInput.type === "password";
    passwordInput.type = shouldShow ? "text" : "password";
    togglePasswordBtn.setAttribute("aria-pressed", String(shouldShow));
    togglePasswordBtn.setAttribute(
      "aria-label",
      shouldShow ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน"
    );
    eyeIcon.hidden = shouldShow;
    eyeOffIcon.hidden = !shouldShow;
  });

  emailInput.addEventListener("input", () => {
    clearStatus();
    if (emailInput.classList.contains("is-invalid")) {
      validateEmail();
    }
  });

  passwordInput.addEventListener("input", () => {
    clearStatus();
    if (passwordInput.classList.contains("is-invalid")) {
      validatePassword();
    }
  });

  emailInput.addEventListener("blur", () => {
    if (emailInput.value.trim()) {
      validateEmail();
    }
  });

  passwordInput.addEventListener("blur", () => {
    if (passwordInput.value) {
      validatePassword();
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    clearStatus();

    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();

    if (!isEmailValid || !isPasswordValid) {
      if (!isEmailValid) {
        emailInput.focus();
      } else {
        passwordInput.focus();
      }
      return;
    }

    setSubmitting(true);

    const delayMs = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : 350;

    window.setTimeout(() => {
      setSubmitting(false);
      showStatus(
        "success",
        `ตรวจสอบข้อมูลของ ${emailInput.value.trim()} เรียบร้อยแล้ว (หน้า Login ตัวอย่างยังไม่ได้เชื่อมต่อระบบหลังบ้าน)`
      );
    }, delayMs);
  });
})();
