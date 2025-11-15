
document.addEventListener("DOMContentLoaded" , () => {
    let loginForm=document.getElementById("loginForm");
    console.log(loginForm);
    let signupForm= document.getElementById("signupForm");
    console.log(signupForm);
    let switchToSignup = document.getElementById("switchtoSignup") ;
    let switchToLogin = document.getElementById("goto-login");

    //switch to signup

    switchToSignup.addEventListener( "click" , (e) => {
        e.preventDefault();
        loginForm.classList.add("hidden");
        signupForm.classList.remove("hidden");
    })

    switchToLogin.addEventListener( "click" , (e) => {
        e.preventDefault();
        loginForm.classList.remove("hidden");
        signupForm.classList.add("hidden");
    })
  //submission login
   loginForm .addEventListener("submit" , (e) => {
    e.preventDefault();
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email && password) {
        alert("Login is done ..it is redirecting into  dashboard page....")
        window.location.href = "dashboard.html";
    }
    else {
        alert("login failed !!!");
    }

   })

   //signup
    signupForm.addEventListener("submit" , (e) =>{
    e.preventDefault();
    let fname=document.getElementById("fname").value;
    let lname =document.getElementById("lname").value;
    let email = document.getElementById("email2").value;
    
    
    let password = document.getElementById("password2").value;

    if (fname && lname && email && password) {
        alert("welcome to our site");
        window.location.href ="welcome.html";
    }else {
        alert("signup failed !!!");
    }
   })
})


