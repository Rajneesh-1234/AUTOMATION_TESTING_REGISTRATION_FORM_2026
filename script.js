document.getElementById("megaForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let email = document.getElementById("email").value;
  let mobile = document.getElementById("mobile").value;
  let fname = document.getElementById("fname").value;

  if (fname === "") {
    alert("First Name is required");
    return;
  }

  if (!email.includes("@")) {
    alert("Invalid Email");
    return;
  }

  if (mobile.length < 10) {
    alert("Mobile number must be at least 10 digits");
    return;
  }

  // 🔥 Selenium Testing Friendly
  console.log("Form Submitted Successfully");
  console.log("Email:", email);
  console.log("Mobile:", mobile);

  alert("Form submitted successfully!");
});
