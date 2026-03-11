// js/register.js

document.getElementById('registerForm').addEventListener('submit', async function(e) {
  e.preventDefault(); // منع إعادة تحميل الصفحة

  // جيبي القيم من الحقول
  const fullName       = document.getElementById('fullName').value.trim();
  const email          = document.getElementById('email').value.trim();
  const dob            = document.getElementById('dob').value; // "YYYY-MM-DD"
  const genderInput    = document.querySelector('input[name="gender"]:checked');
  const gender         = genderInput ? genderInput.value : '';
  const password       = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  const termsChecked   = document.getElementById('terms').checked;

  // التحققات (validation)
  if (!fullName) {
    alert('الرجاء إدخال الاسم الكامل');
    return;
  }
  if (!email) {
    alert('الرجاء إدخال الإيميل');
    return;
  }
  if (!password) {
    alert('الرجاء إدخال كلمة المرور');
    return;
  }
  if (password !== confirmPassword) {
    alert('كلمة المرور وتأكيدها غير متطابقين');
    return;
  }
  if (!termsChecked) {
    alert('يجب الموافقة على الشروط والأحكام');
    return;
  }

  // بناء الداتا اللي هتتبعت للـ API
  const data = {
    name: fullName,
    email: email,
    password: password
  };

  // أضيفي dateOfBirth و gender لو موجودين (الـ API بتقبلهم اختياريين)
  if (dob) {
    data.dateOfBirth = dob; // صيغة YYYY-MM-DD
  }
  if (gender) {
    data.gender = gender; // "male", "female", "other", "prefer-not-to-say"
  }

  try {
    const response = await fetch('https://linked-posts.routemisr.com/users/signup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (response.ok) {
      alert('تم التسجيل بنجاح! مرحبًا بك في Mawj 🎉');

      // احفظي التوكن والداتا في localStorage
      localStorage.setItem('userToken', result.token);
      localStorage.setItem('userName', result.user?.name || fullName);
      localStorage.setItem('userPhoto', result.user?.profilePic || '../pics/icon-web project.jpeg');

      // انقلي للصفحة الرئيسية
      loadPage('home');
    } else {
      // لو في خطأ (مثل إيميل موجود أو باسوورد ضعيف)
      alert('خطأ في التسجيل: ' + (result.message || result.error || 'حاول مرة أخرى'));
      console.error('API Error:', result);
    }
  } catch (error) {
    alert('حدث خطأ أثناء الاتصال بالسيرفر. تأكدي من الإنترنت وحاولي مرة أخرى.');
    console.error('Fetch Error:', error);
  }
});