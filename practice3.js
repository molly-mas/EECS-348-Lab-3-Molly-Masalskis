
function checkPW(){
    let pw1 = document.getElementById("pw1").value;
    let pw2 = document.getElementById("pw2").value;
    if(pw1 !== pw2){
        alert("Passwords do not match please try again!");
    }
    else if(pw1.length < 8 || pw2.length < 8){
        alert("Passwords are too short! Passwords must be longer than 8 charecters. ");
    }
    else if (pw1 === pw2){
        alert("The two passwords match!");
    }
}
