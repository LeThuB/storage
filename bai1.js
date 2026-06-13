
let form = document.getElementById("registerForm");
form.addEventListener("submit", function (event) {
    event.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (email === "") {
        console.log("Email không được bỏ trống")
        return;
    }
    if (password === "") {
        console.log("password không được để trống")
        return;
    }
    if (confirmPassword !== password) {
        console.log("Mật khẩu không khớp")
        return;
    }
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let tonTai = users.some(user => user.email === email)
    if (tonTai) {
        console.log("Email đã được đăng ký")
        return;
    }
    let newUser = {
        id: Date.now(),
        email: email,
        password: password
    };

users.push(newUser);
localStorage.setItem("users", JSON.stringify(users));
console.log("Đăng ký thành công")
})

