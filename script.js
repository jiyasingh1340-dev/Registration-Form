const form=document.getElementById("form")
const password=document.getElementById("password")
password.addEventListener("input",()=>{
let p=password.value

if(p.length<8){

strength.innerHTML="Weak ❌"
}

else if(

/[A-Z]/.test(p)&&
/[a-z]/.test(p)&&
/\d/.test(p)
){

strength.innerHTML="Medium ⚠️"

}

if(

/(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@#$%^&*]).{8,}/
.test(p)

){

strength.innerHTML="Strong ✅"

}

})

form.addEventListener(
"submit",

function(e){

e.preventDefault()

document
.querySelectorAll("small")
.forEach(x=>x.innerHTML="")

let ok=true

if(
!/^[A-Za-z ]+$/
.test(name.value)
){

nameError.innerHTML=
"Only letters"

ok=false

}

if(
age.value==""
){

ageError.innerHTML=
"Enter Age"

ok=false

}

else if(
age.value<15||
age.value>100
){

ageError.innerHTML=
"Age must be between 15 to 100"

ok=false

}



if(
dob.value==""
){

dobError.innerHTML=
"Select DOB"

ok=false

}

if(
!document.querySelector(
'input[name="gender"]:checked'
)
){

genderError.innerHTML=
"Select gender"

ok=false

}

if(
addressType.value==""
){

typeError.innerHTML=
"Select type"

ok=false

}

if(
address.value.length<20
){

addressError.innerHTML=
"Minimum 20 characters"

ok=false

}

if(
!/^[6-9]\d{9}$/
.test(contact.value)
){

contactError.innerHTML=
"Start with 6–9"

ok=false

}

if(
!/^[^\s@]+@[^\s@]+\.[^\s@]+$/
.test(email.value)
){

emailError.innerHTML=
"Invalid Email"

ok=false

}

if(
proof.files.length==0
){

proofError.innerHTML=
"Upload ID"

ok=false

}

if(

!/(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@#$%^&*]).{8,}$/
.test(password.value)

){

passError.innerHTML=
"Use strong password"

ok=false

}

const confirmPassword=document.getElementById("confirm")

if(
password.value
!=
confirmPassword.value
){

passError.innerHTML=
"Password not match"

ok=false

}

if(ok){

alert(
"Registration Successful ✅"
)

form.reset()

strength.innerHTML=""

}

})