/* Elements */

// SignIn & SignUp Links List
let authLinksList = document.querySelector("#links")

// User Welcome Message Heading
let userWelcomeMessageHeading = document.querySelector("#user")

// Cart & LogOut Links List
let userInfoList = document.querySelector("#userInfo")

// LogOut Button
let logOutBtn = document.querySelector("#logOut")

/* Functions */

// welcomeUser Function
function welcomeUser()
{
    // Add User Welcome Message To Heading 
    userWelcomeMessageHeading.innerHTML = `Welcome ${localStorage.getItem("userName")}`;
    // Show Heading That Hold User Welcome Message
    userWelcomeMessageHeading.style.display = 'block';
    // Remove List That Hold Sign In & Sign Up Links
    authLinksList.remove();
    // Show List That Hold Cart & Log Out Links
    userInfoList.style.display = "flex";
}

// LogOut Function
function logOut()
{
    // Remove User Data From Local Storage
    localStorage.clear();
    // Navigate To Home Page After 0.5 Second
    setTimeout(() => {
        window.location = "index.html"
    }, 500)
}

/* Events */

// Execute LogOut Function When LogOut Button Clicked On
logOutBtn.addEventListener("click",logOut)

// If There Is User Logged In
if(localStorage.getItem("userName"))
{
    welcomeUser();
}

