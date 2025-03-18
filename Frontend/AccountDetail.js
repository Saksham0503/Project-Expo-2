// Save Account Details
document.getElementById("accountForm").addEventListener("submit", function(event) {
    event.preventDefault();
    
    let fullName = document.getElementById("fullName").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let dob = document.getElementById("dob").value;
    let password = document.getElementById("password").value;

    if (fullName && email && phone && dob && password) {
        alert("Account details updated successfully!");
    } else {
        alert("Please fill in all fields.");
    }
});

// Logout Function
function logout() {
    alert("You have been logged out!");
    window.location.href = "index.html"; // Redirect to homepage
}

function loadFile(event) {
    var output = document.getElementById('profileImg');
    output.src = URL.createObjectURL(event.target.files[0]);
    output.onload = function() {
        URL.revokeObjectURL(output.src) // free memory
    }
}