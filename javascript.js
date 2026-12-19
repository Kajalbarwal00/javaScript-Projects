// home buttons-------------------------------------------------
function showMore() {
    document.getElementById("moretext").style.display = "inline";
    document.getElementById("readMore").style.display = "none";
    document.getElementById("readLess").style.display = "inline";
}

function showLess() {
    document.getElementById("moretext").style.display = "none";
    document.getElementById("readMore").style.display = "inline";
    document.getElementById("readLess").style.display = "none";
}

function showIndiaMore() {
    document.getElementById("indiaMoretext").style.display = "inline";
    document.getElementById("indiaReadMore").style.display = "none";
    document.getElementById("indiaReadLess").style.display = "inline";
}

function showIndiaLess() {
    document.getElementById("indiaMoretext").style.display = "none";
    document.getElementById("indiaReadMore").style.display = "inline";
    document.getElementById("indiaReadLess").style.display = "none";
}

var currentPage = window.location.pathname.split("/").pop() || "html.html";
var navLinks = document.querySelectorAll(".navbar .nav-link");

function setActiveLink(activeLink) {
    navLinks.forEach(function (navLink) {
        navLink.classList.remove("active");
        navLink.removeAttribute("aria-current");
    });

    if (activeLink) {
        activeLink.classList.add("active");
        activeLink.setAttribute("aria-current", "page");
    }
}

navLinks.forEach(function (link) {
    if (link.getAttribute("href") === currentPage) {
        setActiveLink(link);
    }

    link.addEventListener("click", function () {
        setActiveLink(this);
    });
});

// form-signup---------------------------------------------------

function validateform(){
    let form=document.forms["tform"];
    let name=form["name"].value.trim();
    let mobile=form["phone"].value.trim();
    let email=form["email"].value.trim();
    let password=form["password"].value;
    let cpassword=form["cpassword"].value;
    let emailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let phonepattern = /^[0-9]{10}$/;

    if(name === ""){
        alert("Username must be filled out");
        return false;
    }
    if(email === "" || !emailpattern.test(email)){
        alert("please enter a valid email address");
        return false;
    }
    if(!phonepattern.test(mobile)){
        alert("phone number must be exactly 10 digits");
        return false;
    }
    if(password.length < 6){
        alert("password must be at least 6 characters long");
        return false;
    }
    if(password !== cpassword){
        alert("password do not match");
        return false;
    }

    // --- UPDATED LOGIC FOR MULTIPLE USERS ---
    let newUser = {
        name: name,
        phone: mobile,
        email: email,
        password: password // Note: In production, never save plain text passwords!
    };

    // 1. Get existing users list or start with an empty array if it's the first user
    let usersList = JSON.parse(localStorage.getItem("allUsers")) || [];

    // 2. Add the new user to the list
    usersList.push(newUser);

    // 3. Save the entire updated array back to localStorage
    localStorage.setItem("allUsers", JSON.stringify(usersList));

    alert("Sign Up successfully!");
    window.location.href = "login.html"; 
    return false; // Prevents traditional page reload submit
}

// login-----------------------------------------------------------
function validateLogin(){
    let form=document.forms["loginForm"];
    let email=form["email"].value.trim();
    let password=form["password"].value;
    let emailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(email === "" || !emailpattern.test(email)){
        alert("Please enter a valid email address.");
        return false;
    }

    if(password === ""){
        alert("Please enter your password.");
        return false;
    }

    let usersList = JSON.parse(localStorage.getItem("allUsers")) || [];

    if(usersList.length === 0){
        alert("No account found. Please create an account first.");
        return false;
    }

    let accountFound = usersList.some(function(user) {
        return user.email.toLowerCase() === email.toLowerCase()
            && user.password === password;
    });

    if(!accountFound){
        alert("Email or password is incorrect.");
        return false;
    }

    alert("Login successful!");
    window.location.href = "html.html";
    return false;


}

// ADMIN----------------------------------------------------------------------------------------------------------

function validateAdminLogin() {
    const form = document.forms["adminLoginForm"];
    const identifier = form["identifier"].value.trim().toLowerCase();
    const password = form["password"].value;
    const validIdentifiers = ["admin", "admin@earthchronicle.com"];
    if (!validIdentifiers.includes(identifier) || password !== "admin123") {
        alert("Admin email/username or password is incorrect.");
        return false;
    }
    sessionStorage.setItem("adminAuthenticated", "true");
    window.location.href = "admin-dashboard.html";
    return false;
}

function enforceAdminAccess() {
    if (document.getElementById("adminTableBody") && sessionStorage.getItem("adminAuthenticated") !== "true") {
        window.location.replace("admin.html");
        return false;
    }
    return true;
}
function adminLogout() {
    sessionStorage.removeItem("adminAuthenticated");
    window.location.href = "admin.html";
}
// Declares a function, which is a reusable group of instructions, for loading users.
function loadAdminUsers() {
    // document means the current HTML page; getElementById finds the element with this exact id.
    // The HTML element with id="adminTableBody" is the empty table body that receives user rows.
    const tableBody = document.getElementById('adminTableBody');

    // const creates a variable whose reference cannot be reassigned.
    // If this page is not admin.html, tableBody is null because that id does not exist here.
    if (!tableBody) {
        // return exits the function immediately, preventing an error on other HTML pages.
        return;
    }
    // localStorage is the browser's small saved-data area; allUsers is the key used by signup code.
    // getItem reads the saved text; JSON.parse converts that text back into a JavaScript array.
    // || [] means "or use an empty array" when no saved user data exists.
    const usersList = JSON.parse(localStorage.getItem('allUsers')) || [];
    // innerHTML represents the HTML inside an element; clearing it removes old table rows.
    tableBody.innerHTML = '';
    const userCount = document.getElementById('userCount');
    if (userCount) {
        userCount.textContent = `${usersList.length} ${usersList.length === 1 ? 'user' : 'users'}`;
    }
    // length tells how many users are in the array; zero means that there are no users.
    if (usersList.length === 0) {
        // A template literal uses backticks so multiple lines of HTML can be written as one string.
        // colspan="5" makes this message cover the table's five columns.
        tableBody.innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-muted py-4">
                    No users have signed up yet.
                </td>
            </tr>`;
        // Stops here because there are no users to turn into rows.
        return;
    }
    // forEach repeats the code inside it once for every user in usersList.
    // user is the current user object, and index is that user's position starting at zero.
    usersList.forEach((user, index) => {
        // createElement creates a new HTML <tr> element, which represents one table row.
        const row = document.createElement('tr');
        // innerHTML places HTML markup inside the new row.
        // ${...} inserts JavaScript values into the template literal.
        // index + 1 shows human numbering because array positions start at zero.
        // user.name, user.phone, and user.email read matching properties from the signup object.
        // onclick calls deleteUser when this button is clicked; index identifies the user to delete.
        row.innerHTML = `
            <td><strong>${index + 1}</strong></td>
            <td>${user.name}</td>
            <td>${user.phone}</td>
            <td>${user.email}</td>
            <td><button type="button" class="btn btn-danger btn-sm" onclick="deleteUser(${index})">Delete</button></td>
        `;
       // appendChild adds the finished row as the last child inside adminTableBody.
        tableBody.appendChild(row);
    });
}
// Defines the function called by a row's dynamically created Delete button.
function deleteUser(index) {
    // confirm opens a browser question and returns true for OK or false for Cancel.
    if (!confirm('Are you sure you want to delete this user?')) {
        // return cancels the deletion, so localStorage remains unchanged.
        return;
    }
    // Reads the latest saved user array again in case the data changed after page load.
    const usersList = JSON.parse(localStorage.getItem('allUsers')) || [];
    // splice(index, 1) removes one array item beginning at the selected index.
    usersList.splice(index, 1);
    // JSON.stringify converts the array into text because localStorage stores text values.
    // setItem saves the updated array under the same allUsers key used by signup.
    localStorage.setItem('allUsers', JSON.stringify(usersList));
    // Calls the loading function again so the visible table matches the saved data immediately.
    loadAdminUsers();
}
// DOMContentLoaded fires after the HTML has been read; then it checks access and loads users.
window.addEventListener('DOMContentLoaded', function () {
    if (!enforceAdminAccess()) {
        return;
    }
    loadAdminUsers();
});