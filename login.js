
const loginForm = document.querySelector("form");

loginForm.addEventListener("submit",function (event){
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (email === "" || password === ""){
        alert("Please enter email and password");
        return;
    }

    const user = JSON.parse(localStorage.getItem("user"));

    if (user === null) {
        alert("Account Not found! Please Singup first.");
        return;
    }

    if (email === user.email && password === user.password) {
        alert("Login Successfull");
        window.location.href = "products.html";
    }else {
        alert("Invalid email are password!");
    }
});





