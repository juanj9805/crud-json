const containerSidebar = document.querySelector("#actionsSidebar")
const logout = document.querySelector("#logout")
const rolData = JSON.parse(localStorage.getItem("rol"))
const createProfile = document.querySelector("#createProfile")
const test = document.querySelector("#productTest")
const tableContent = document.querySelector("#bodyTable")

let profiles = [];

async function loadProfiles() {
  const res = await fetch("http://localhost:4000/profiles");
  profiles = await res.json();
  create()
}
loadProfiles();

const create = function () {
    
    const html = `
    <tr>
        <td>${profiles[0].email}</td>
        <td>${profiles[0].password}</td>
        <td>${profiles[0].rol}</td>
    </tr>`

    tableContent.innerHTML = html

    
}


if (rolData.rol === "vendedor") {
    createProfile.classList.add("visually-hidden")
}

createProfile.addEventListener("click", function() {
})

logout.addEventListener("click", function() {
    sessionStorage.setItem("isLogged", "false")
    window.location.href = "login.html"
})

