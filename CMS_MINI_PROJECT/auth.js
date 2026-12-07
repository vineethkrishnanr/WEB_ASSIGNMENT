function checkRole(requiredRole) {
  verifyRole(requiredRole);
  document.getElementById("userName").innerText = sessionStorage.getItem("userName");

  window.addEventListener("pageshow", function () {
    verifyRole(requiredRole);
  });
}

function verifyRole(requiredRole) {
  var role = sessionStorage.getItem("roleId");
  if (role != requiredRole) {
    window.location.replace("login.html");
  }
}

function logout() {
  sessionStorage.clear();
  window.location.replace("login.html");
}

function getData(key) {
  var text = localStorage.getItem(key);
  if (text == null) {
    return [];
  }
  return JSON.parse(text);
}

function saveData(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
}