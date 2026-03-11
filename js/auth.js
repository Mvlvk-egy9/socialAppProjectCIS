
function updateNavbar() {
  const token = localStorage.getItem("userToken");
  const authDiv = document.getElementById("authLinks");

  if (!authDiv) return;

  if (token) {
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
    authDiv.innerHTML = `
      <a onclick="loadPage('register')" class="hover:text-purple-300 transition">Register</a>
      <a onclick="loadPage('login')" class="hover:text-purple-300 transition">Login</a>
    `;
  }
}
function logout() {
  localStorage.removeItem("userToken");
  localStorage.removeItem("userName");
  localStorage.removeItem("userPhoto");
  loadPage('home');
}
document.addEventListener("DOMContentLoaded", updateNavbar);

updateNavbar();