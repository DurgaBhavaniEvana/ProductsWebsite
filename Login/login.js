let data = JSON.parse(localStorage.getItem("userdata")) || [];
let loginDetails=[];
loginDetails.push(data);

document.getElementById("login-form").addEventListener("submit",(e)=>{
    e.preventDefault();
    let email=document.getElementById("email").value;
    let eg=document.getElementById("eg");
    let password=document.getElementById("password").value;

    let login=loginDetails.find(user=>email===user.email&&password===user.password)

    if(login){
        alert("Login successful!!!");
        window.location.href="../Home/Home.html";
    }
    else
      alert("Invalid Credientials");
})

