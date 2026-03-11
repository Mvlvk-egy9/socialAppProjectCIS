async function registerDataLogin(data) {
  try {
    const response = await fetch("https://linked-posts.routemisr.com/users/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",   
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();   

    if (!response.ok) {
      const errorMsg = result.message || result.errors?.[0]?.msg ;
      console.error("error", errorMsg);
      return false;
    }

    if (result.token) {
      return { success: true, token: result.token, user: result.user };
    }

    return { success: true };

  } catch (error) {
    console.error("error", error);
    return { success: false, error };
  }
}
// 1. استهداف الفورم من الـ DOM
const registerForm = document.getElementById('registerForm');

if (registerForm) {
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault(); // السطر ده بيمنع الصفحة إنها تعمل Refresh وتضيع الداتا

    // 2. تجميع البيانات من الـ Inputs بناءً على الـ IDs اللي في الـ HTML بتاعك
    const formData = {
      name: document.getElementById('fullName').value,
      email: document.getElementById('email').value,
      password: document.getElementById('password').value,
      rePassword: document.getElementById('confirmPassword').value,
      // لو السيرفر طلع Error وقال محتاج phone، فكي الكومنت عن السطر اللي تحت
      // phone: "01012345678" 
    };

    console.log("جاري إرسال البيانات...", formData);

    // 3. نداء الفانكشن بتاعتك اللي إنتِ كاتباها
    const response = await registerDataLogin(formData);

    // 4. التعامل مع النتيجة
    if (response && response.success) {
      alert("Account Created Successfully! 🎉");
      // ممكن هنا توديه لصفحة الـ Login
      // loadPage('login');
    } else {
      alert("Failed to create account. Check Console for details.");
    }
  });
}