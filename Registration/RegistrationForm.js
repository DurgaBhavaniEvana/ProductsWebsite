document.getElementById("registration-form").addEventListener("submit",(e)=>{
    e.preventDefault();
    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value;
    let mobile=document.getElementById("mobile").value;

    let errorEmail=document.getElementById("errorEmail");
    let errorPassword=document.getElementById("errorPassword");
    // console.log(name);
    // console.log(email);
    // console.log(password);
    // console.log(mobile);
    let emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email)){
        errorEmail.textContent="Invalid Email";
        return;
    }
    else{
       errorEmail.textContent=""; 
    }
    let passwordPattern=/(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%&*]).{8,}$/;
     if(!passwordPattern.test(email)){
        errorPassword.textContent="Invalid Password";
        return;
    }
    else{
       errorPassword.textContent=""; 
    }
    let userData={
        name:name,
        email:email,
        password:password,
        mobile:mobile
    }
    localStorage.setItem("userdata",JSON.stringify(userData));
    alert("Registration Succefully Completed!!!");
    window.location.href="../Login/login.html";
})