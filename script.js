// ===== USER DATABASE GIẢ =====
let users = JSON.parse(localStorage.getItem("users")) || {
    admin: { password: "123", role: "admin" },
    user: { password: "123", role: "user" }
};

localStorage.setItem("users", JSON.stringify(users));

// ===== LOGIN =====
function login() {
    let u = username.value;
    let p = password.value;

    if (users[u] && users[u].password === p) {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("currentUser", u);
        localStorage.setItem("loginTime", Date.now());
        window.location.href = "dashboard.html";
    } else {
        error.innerText = "Sai tài khoản hoặc mật khẩu";
    }
}

// ===== CHECK LOGIN + SESSION TIMEOUT =====
function checkLogin() {
    if (localStorage.getItem("isLoggedIn") !== "true") {
        window.location.href = "login.html";
    }

    let maxTime = 5 * 60 * 1000; // 5 phút
    let loginTime = localStorage.getItem("loginTime");

    if (Date.now() - loginTime > maxTime) {
        logout();
    }

    let user = localStorage.getItem("currentUser");
    role.innerText = "Quyền: " + users[user].role.toUpperCase();
}

// ===== LOGOUT =====
function logout() {
    localStorage.clear();
    window.location.href = "login.html";
}

// ===== AUTO LOGOUT KHI ĐÓNG TAB =====
window.addEventListener("beforeunload", () => {
    localStorage.removeItem("isLoggedIn");
});

// ===== ĐỔI MẬT KHẨU =====
function changePassword() {
    let user = localStorage.getItem("currentUser");
    let oldP = oldPass.value;
    let newP = newPass.value;

    if (users[user].password !== oldP) {
        msg.innerText = "Mật khẩu cũ sai";
        return;
    }

    users[user].password = newP;
    localStorage.setItem("users", JSON.stringify(users));
    msg.innerText = "Đổi mật khẩu thành công";
}

// ===== NAV =====
function goChangePassword() {
    window.location.href = "change-password.html";
}
