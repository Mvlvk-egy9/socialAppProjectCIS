fetch("pages/navbar.html")
  .then(response => response.text())
  .then(data => {
    document.getElementById("navbar").innerHTML = data;
  });
function loadPage(page){
  fetch(`pages/${page}.html`)
  .then(res => res.text())
  .then(data => {
    document.getElementById("content").innerHTML = data;
  });
}
loadPage("home"); 
fetch("pages/footer.html")
  .then(response => response.text())
  .then(data => {
    document.body.insertAdjacentHTML('beforeend', data);  
  });