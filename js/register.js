/* Elements */

// User Name Input Field
let userNameInput = document.querySelector("#userName")

// Password Input Field
let passwordInput = document.querySelector("#password")

// Email Input Field
let emailInput = document.querySelector("#email")

// SignUp Button
let signUpBtn = document.querySelector("#signUP")

/* Functions */

// saveUser Function
function saveUser(username , password , email)
{
    localStorage.setItem("userName" , username);
    localStorage.setItem("email" , email);
    localStorage.setItem("password" , password);
}

// SignUp Function
function signUp()
{
    // Check If All Input Fields or One Of Input Fields Are Empty
    if(userNameInput.value === "" || passwordInput.value === "" || emailInput.value === "")
    {
        // Show Alert With This Message
        alert("please Fill The Empty")        
    }
    // If All Input Fields Are Full
    else
    {
        // Sava User Data In Local Storage
        saveUser(userName.value , password.value , email.value);
        // Navigate To Login Page After 0.5 Second
        setTimeout(() => {
                window.location = "login.html"
        }, 500);
    }
}

/* Events */

// Focus On User Name Input Field When Page Loads
window.onload = function() {
    userName.focus();
};

// Execute SignUp Function When SignUp Button Clicked On
signUpBtn.addEventListener("click", function(e){
    e.preventDefault();
    signUp();
})