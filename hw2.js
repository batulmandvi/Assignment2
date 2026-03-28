/*
Name: Batul Mandviwala
Date created: 02/14/2026
Date last edited: 02/14/2026
Version: 1.0
Description: Homework 1 JS
*/
//dynamic date js code
const d = new Date();
let text = d.toLocaleDateString();
document.getElementById("today").innerHTML = text;

//name slider js code
let slider = document.getElementById("range");
let output = document.getElementById("range-slider");
output.innerHTML = slider.value;

slider.oninput = function () {
    output.innerHTML = this.value;
};

function validateFname() {
    const name = document.getElementById("fname").value;
    const nameR = /^[a-zA-Z'\-]{1,30}$/;
    if (!name) {
        document.getElementById("fname-error").innerHTML = 
        "First Name can't be blank";
        return false;
    } else if (!nameR.test(name)) {
        document.getElementById("fname-error").innerHTML = 
        "First Name can only contain letters, apostrophes, and dashes";
        return false;
    } else if (name.length < 1) {
        document.getElementById("fname-error").innerHTML = 
        "First Name must be at least 1 character";
        return false;
    } else if (name.length > 30) {
        document.getElementById("fname-error").innerHTML = 
        "First Name can't exceed 30 characters";
        return false;
    } else {
        document.getElementById("fname-error").innerHTML = "";
        return true;
    }
}

function validateMini() {
    const mini = document.getElementById("mini").value;
    const miniR = /^[a-zA-Z']{0,1}$/;

    if (mini.length > 1 || !miniR.test(mini)) {
        document.getElementById("mini-error").innerHTML =
        "Middle initial can be only one character or be blank";
        return false;
    } else {
        document.getElementById("mini-error").innerHTML = "";
        return true;
    }
}

function validateLname() {
    const name = document.getElementById("lname").value;
    const nameR = /^[a-zA-Z'2-5\-]{1,30}$/;
    if (!name) {
        document.getElementById("lname-error").innerHTML = 
        "Last Name can't be blank";
        return false;
    } else if (!nameR.test(name)) {
        document.getElementById("lname-error").innerHTML = 
        "Last Name can only contain letters, apostrophes, dashes, and numbers 2-5";
        return false;
    } else if (name.length < 1) {
        document.getElementById("lname-error").innerHTML = 
        "Last Name must be at least 1 character";
        return false;
    } else if (name.length > 30) {
        document.getElementById("lname-error").innerHTML = 
        "Last Name can't exceed 30 characters";
        return false;
    } else {
        document.getElementById("lname-error").innerHTML = "";
        return true;
    }
}

function validateDob() {
    dob = document.getElementById("dob");
    let date = new Date(dob.value);
    let maxDate = new Date().setFullYear(new Date().getFullYear() - 120);

    if (date > new Date()) {
        document.getElementById("dob-error").innerHTML = 
        "Date can't be in the future";
        dob.value = "";
        return false;
    } else if (date < new Date(maxDate)) {
        document.getElementById("dob-error").innerHTML = 
        "Date can't be more than 120 years ago";
        dob.value = "";
        return false;
    } else {
        document.getElementById("dob-error").innerHTML = "";
        return true;
    }
}

function validateSsn() {
    const ssn = document.getElementById("ssn").value;
    const ssnR = /^[0-9]{3}-?[0-9]{2}-?[0-9]{4}$/;

    if (!ssnR.test(ssn)) {
        document.getElementById("ssn-error").innerHTML = 
        "Please enter a valid SSN";
        return false;
    } else {
        document.getElementById("ssn-error").innerHTML = "";
        return true;
    }
}

function validateZcode() {
    const zipInput = document.getElementById("zipcode");
    let zip = zipInput.value.trim();

    // Check if zip code is blank
    if (!zip) {
        document.getElementById("zcode-error").innerHTML = 
        "Zip code can't be blank";
        return false;
    }

    // Check if zip code contains any letters
    if (/[a-zA-Z]/.test(zip)) {
        document.getElementById("zcode-error").innerHTML = 
        "Zip code cannot contain letters";
        return false;
    }

    // Remove all non-digit and non-dash characters
    zip = zip.replace(/[^\d-]/g, "");

    // Check for valid format: 5 digits or 5 digits + dash + 4 digits
    const zipR = /^\d{5}(-\d{4})?$/;
    
    if (!zipR.test(zip)) {
        document.getElementById("zcode-error").innerHTML = 
        "Please enter a valid zip code (12345 or 12345-6789)";
        return false;
    }

    // If zip+4 format, truncate to just 5 digits
    if (zip.length > 5) {
        zip = zip.slice(0, 5);
    }

    // Update the input field with cleaned/truncated zip
    zipInput.value = zip;
    document.getElementById("zcode-error").innerHTML = "";
    return true;
}

function validateState() {
    const stateSelect = document.getElementById("state");
    const stateValue = stateSelect.value;

    // Check if no state is selected (value is empty or "State")
    if (!stateValue || stateValue === "" || stateValue === "State") {
        document.getElementById("state-error").innerHTML = 
        "Please select a valid state";
        return false;
    } else {
        document.getElementById("state-error").innerHTML = "";
        return true;
    }
}

function validateEmail() {
    const email = document.getElementById("email").value;

    if (!email) {
        document.getElementById("email-error").innerHTML = 
        "Email can't be blank";
        return false;
    }
    const emailR = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailR.test(email)) {
        document.getElementById("email-error").innerHTML = 
        "Please enter a valid email address";
        return false;
    } else {
        document.getElementById("email-error").innerHTML = "";
        return true;
    }
}

function validatePhone() {
    const phone = document.getElementById("phone").value;
    const phoneR = /^\d{3}-\d{3}-\d{4}$/;

    if (!phone) {
        document.getElementById("phone-error").innerHTML = 
        "Phone number can't be blank";
        return false;
    }

    if (!phoneR.test(phone)) {
        document.getElementById("phone-error").innerHTML = 
        "Please enter a valid phone number (XXX-XXX-XXXX)";
        return false;
    } else {
        document.getElementById("phone-error").innerHTML = "";
        return true;
    }
}

function validateAddress1() {
    const address1 = document.getElementById("address1").value;

    if (!address1) {
        document.getElementById("address1-error").innerHTML = 
        "Address Line 1 can't be blank";
        return false;
    } else if (address1.length < 2) {
        document.getElementById("address1-error").innerHTML = 
        "Address Line 1 must be at least 2 characters";
        return false;
    } else if (address1.length > 30) {
        document.getElementById("address1-error").innerHTML = 
        "Address Line 1 can't exceed 30 characters";
        return false;
    } else {
        document.getElementById("address1-error").innerHTML = "";
        return true;
    }
}

function validateAddress2() {
    const address2 = document.getElementById("address2").value;

    // Address2 is optional, but if entered, validate it
    if (address2.length > 0) {
        if (address2.length < 2) {
            document.getElementById("address2-error").innerHTML = 
            "Address Line 2 must be at least 2 characters if provided";
            return false;
        } else if (address2.length > 30) {
            document.getElementById("address2-error").innerHTML = 
            "Address Line 2 can't exceed 30 characters";
            return false;
        }
    }
    
    document.getElementById("address2-error").innerHTML = "";
    return true;
}

function validateUid() {
    uid = document.getElementById("uid").value.toLowerCase();
    document.getElementById("uid").value = uid;

    if (uid.length == 0) {
        document.getElementById("uid-error").innerHTML = 
        "User ID can't be blank";
        return false;
    }

    if (!isNaN(uid.charAt(0))) {
        document.getElementById("uid-error").innerHTML = 
        "User ID can't start with a number";
        return false;
    }

    let regex = /^[a-zA-Z0-9_-]+$/;
    if (!regex.test(uid)) {
        document.getElementById("uid-error").innerHTML = 
        "User ID can only have letters, numbers, underscores, and dashes";
        return false;
    } else if (uid.length < 5) {
        document.getElementById("uid-error").innerHTML = 
        "User ID must be at least 5 characters";
        return false;
    } else if (uid.length > 30) {
        document.getElementById("uid-error").innerHTML = 
        "User ID can't exceed 30 characters";
        return false;
    } else {
        document.getElementById("uid-error").innerHTML = "";
        return true;
    }
}

function validatePword() {
    const pass = document.getElementById("pword").value;
    const username = document.getElementById("uid").value;

    //sets up and initalizes array
    const errorMessage = [];

    // Check if password is empty
    if (!pass) {
        document.getElementById("pword1-error").innerHTML = "Password can't be blank";
        return false;
    }

    // Check password length (8-30 characters)
    if (pass.length < 8) {
        errorMessage.push("Password must be at least 8 characters long");
    }
    if (pass.length > 30) {
        errorMessage.push("Password cannot exceed 30 characters");
    }

    //checks for lowercase letters
    if (!pass.match(/[a-z]/)) {
        errorMessage.push("Enter at least one lowercase letter");
    }
    //checks for uppercase letters
    if (!pass.match(/[A-Z]/)) {
        errorMessage.push("Enter at least one uppercase letter");
    }
    //checks for numbers
    if (!pass.match(/[0-9]/)) {
        errorMessage.push("Enter at least one number");
    }
    //checks for special characters
    if (!pass.match(/[!\@#\$%&*\-_\\.+\(\)]/)) {
        errorMessage.push("Enter at least one special character");
    }
    
    //checks for username not in password (case-insensitive)
    if (username && username.length > 0) {
        if (pass.toLowerCase().includes(username.toLowerCase())) {
            errorMessage.push("Password cannot contain any part of your User ID");
        }
    }
    
    //displays error message if there are errors
    if (errorMessage.length > 0) {
        document.getElementById("pword1-error").innerHTML = errorMessage.join("<br>");
        return false;
    } else {
        document.getElementById("pword1-error").innerHTML = "";
        return true;
    }
}

function confirmPword() {
    pword1 = document.getElementById("pword").value;
    pword2 = document.getElementById("repword").value;

    if (!pword2) {
        document.getElementById("pword2-error").innerHTML = "";
        return false;
    }

    if (pword1 !== pword2) {
        document.getElementById("pword2-error").innerHTML = 
        "Passwords don't match";
        document.getElementById("pword2-error").style.color = "red";
        return false;
    } else {
        document.getElementById("pword2-error").innerHTML = 
        "Passwords match";
        document.getElementById("pword2-error").style.color = "green";
        return true;
    }
}

function reviewInput() {
    var formcontent = document.getElementById("signup");
    var formoutput = "<table class='output'><tr><th colspan='2'>Review Your Information:</th></tr>";

    for (var i = 0; i < formcontent.elements.length; i++) {
        var el = formcontent.elements[i];
        var datatype = el.type;
        var name = el.name;
        var value = el.value;

        // skip elements with no name
        if (!name) continue;

        switch (datatype) {
            case "checkbox":
                if (el.checked) {
                    formoutput += "<tr><td align='right'>" + name + "</td>";
                    formoutput += "<td class='outputdata'>&#x2713;</td></tr>";
                }
                break;

            case "radio":
                if (el.checked) {
                    formoutput += "<tr><td align='right'>" + name + "</td>";
                    formoutput += "<td class='outputdata'>" + value + "</td></tr>";
                }
                break;

            case "range":
                // Only show the slider if the user moved it off the default (0)
                if (value !== "0") {
                    formoutput += "<tr><td align='right'>" + name + "</td>";
                    formoutput += "<td class='outputdata'>" + value + "</td></tr>";
                }
                break;

            case "button":
            case "submit":
            case "reset":
                // skip
                break;

            default:
                if (value !== "") {
                    formoutput += "<tr><td align='right'>" + name + "</td>";
                    formoutput += "<td class='outputdata'>" + value + "</td></tr>";
                }
        }
    }

    formoutput += "</table>";
    document.getElementById("showInput").innerHTML = formoutput;
}

function removeReview() {
    document.getElementById("showInput").innerHTML = "";
}