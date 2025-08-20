/* Elements */

// User Name Input Field
let userNameInput = document.querySelector("#userName");

// Password Input Field
let passwordInput = document.querySelector("#password");

// SignIn Button
let signInBtn = document.querySelector("#signIn");

/* Local Storage */

// User Name
let userName = localStorage.getItem("userName");

// Password
let password = localStorage.getItem("password");

/* Functions */

// signIn Function
function signIn()
{
    // Check If All Input Fields or One Of Input Fields Are Empty
    if(userNameInput.value === "" || passwordInput.value === "")
    {
        // Show Alert With This Message
        alert("Fill Your Data");
    }
    // If All Input Fields Are Full
    else
    {
        // Check If Date Entered In Input Fields Match Data Stored In Local Storage
        if (userName && userName.trim() === userNameInput.value.trim() && password && password.trim() === passwordInput.value.trim())
        {
            // Navigate To Home Page After 0.5 Second
            setTimeout(() => {
                window.location = "index.html"
            }, 500)
        }
        // If Data Not Match
        else
        {
            // Show Alert With This Message
            alert("not valid");
        }
    }
}

/* Events */

// Focus On UserName Input Field When Page Loads
window.onload = function() {
    userName.focus();
};

// Execute SignIn Function When SignIn Button Clicked On
signInBtn.addEventListener("click", function (e) {
    e.preventDefault();
    signIn();
})
