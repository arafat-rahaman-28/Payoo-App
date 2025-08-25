// LOGIN BUTTON FUNCTIONALITY

const loginButton = document.getElementById("login-btn");
loginButton.addEventListener("click", function () {
	const mobileNumber = 12345678911;
	const pinNumber = 1234;
	//const validPin = 1234;
	// const validAccountNumber = 12345678911;
	const mobileNumberValue = parseInt(
		document.getElementById("mobile-number").value
	);
	const pinNumberValue = parseInt(
		document.getElementById("pin-number").value
	);

	if (mobileNumber === mobileNumberValue && pinNumber === pinNumberValue) {
		window.location.href = "./home.html";
	} else {
		alert("Invalid Credentials");
	}
});
