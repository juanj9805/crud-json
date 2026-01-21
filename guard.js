const isLogged = sessionStorage.getItem("isLogged");

if (isLogged != "true") {
  window.location.href = "login.html";
}
