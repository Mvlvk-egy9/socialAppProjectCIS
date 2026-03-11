// js/auth.js

// دالة تحديث الـ navbar بناءً على حالة التوكن
function updateNavbar() {
  const token = localStorage.getItem("userToken");
  const authDiv = document.getElementById("authLinks");

  if (!authDiv) return; // لو الـ div مش موجود، متعملش حاجة

  if (token) {
    // المستخدم مسجل دخول
    authDiv.innerHTML = `
      <a onclick="loadPage('profile')" class="flex items-center gap-2">
        <img 
          src="${localStorage.getItem('userPhoto') || '../pics/icon-web project.jpeg'}" 
          class="rounded-full w-10 h-10 border-2 border-purple-400/50 object-cover hover:border-purple-300 transition"
          alt="profile picture"
        />
        <span class="hidden md:inline text-white font-medium">
          ${localStorage.getItem('userName') || 'User'}
        </span>
      </a>
      <a onclick="logout()" class="cursor-pointer text-red-400 hover:text-red-300 transition">
        Logout
      </a>
    `;
  } else {
    // مش مسجل دخول
    authDiv.innerHTML = `
      <a onclick="loadPage('register')" class="hover:text-purple-300 transition">Register</a>
      <a onclick="loadPage('login')" class="hover:text-purple-300 transition">Login</a>
    `;
  }
}

// دالة تسجيل الخروج
function logout() {
  localStorage.removeItem("userToken");
  localStorage.removeItem("userName");
  localStorage.removeItem("userPhoto");
  loadPage('home');
  // ممكن تضيفي alert أو toast لو حابة
  // alert("تم تسجيل الخروج بنجاح");
}

// نفذ التحديث لما الصفحة تحمل
document.addEventListener("DOMContentLoaded", updateNavbar);

updateNavbar();