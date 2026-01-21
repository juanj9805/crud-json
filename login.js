const inputEmail = document.querySelector("#emailInput");
const inputPassword = document.querySelector("#passwordInput");
const selectRol = document.querySelector("#rolSelect")
const buttonLogin = document.querySelector("#loginButton");

// const data = fetch("http://localhost:4000/profiles").then(response => response.json()).then(data => data)

let profiles = [];

async function loadProfiles() {
  const res = await fetch("http://localhost:4000/profiles");
  profiles = await res.json();
}

loadProfiles();

buttonLogin.addEventListener("click", function (e) {
  e.preventDefault();

    const user = profiles.find(profile =>
    profile.email === inputEmail.value &&
    profile.password === inputPassword.value &&
    profile.rol === selectRol.value
  );

  if (user) {
    const rolInfo = {
      id: Date.now(),
      email: user.email,
      rol: user.rol
    };
    localStorage.setItem("rol", JSON.stringify(rolInfo))
    
    sessionStorage.setItem("isLogged", "true");
    inputEmail.classList.add("is-valid")
    inputPassword.classList.add("is-valid")
    
    Swal.fire({
      title: `Bienvenido`,
      icon: "success"
    });

    setTimeout(() => {
      window.location.href = "admin.html";
    }, 2000);
  }else {
    Swal.fire({
      title: "Inicio de sesion incorrecto",
      text: "Los datos de inicio de sesion no coinciden!",
      icon: "error"
    });
    inputEmail.value = ""
    inputPassword.value = ""
  
    inputEmail.classList.add("is-invalid");
    inputPassword.classList.add("is-invalid");
  }

  inputEmail.classList.remove("is-invalid")
  inputPassword.classList.remove("is-invalid")
})
