const validPin = 1234;
const validAccountNumber = 12345678911;
const transactionData = [];
// REUSABLE FUNCTIONS
function getInputValue(id) {
	const inputField = document.getElementById(id).value;
	const inputNumber = parseInt(inputField);

	return inputNumber;
}
function getInnerText(id) {
	const element = document.getElementById(id);
	const elementValueNumber = parseInt(element.innerText);
	return elementValueNumber;
}

function toggleHandle(id) {
	const forms = document.getElementsByClassName("form");
	for (const form of forms) {
		form.style.display = "none";
	}
	document.getElementById(id).style.display = "block";
}
function toggleNavigationStyle(id) {
	const formBtns = document.getElementsByClassName("form-btn");
	for (const btn of formBtns) {
		btn.classList.remove("border-[#0874f2]", "bg-[#0874f20d]");
		btn.classList.add("border-gray-300");
	}
	document.getElementById(id).classList.remove("border-gray-300");
	document
		.getElementById(id)
		.classList.add("border-[#0874f2]", "bg-[#0874f20d]");
}

// ADD MONEY FEATURE
document
	.getElementById("add-money-btn")
	.addEventListener("click", function (e) {
		e.preventDefault();
		const bank = getInputValue("bank");
		const accountNumber = getInputValue("account-number");
		const addAmount = getInputValue("add-amount");
		const pin = getInputValue("add-pin");
		const availableBalance = getInnerText("available-balance");
		if (accountNumber === validAccountNumber && pin === validPin) {
			const newAvailableBalance = addAmount + availableBalance;
			document.getElementById("available-balance").innerText =
				newAvailableBalance;
			const data = {
				name: "Add Money",
				date: new Date().toLocaleTimeString(),
			};
			transactionData.push(data);
			console.log(transactionData);
		} else {
			alert("Invalid Credentials, Please Try Again");
		}
	});

// CASHOUT MONEY FEATURE
document
	.getElementById("cashout-money-btn")
	.addEventListener("click", function (e) {
		e.preventDefault();
		const withdrawAmount = getInputValue("cashout-amount");
		const availableBalance = getInnerText("available-balance");
		const pin = getInputValue("cashout-pin");
		if (pin === validPin) {
			const newAvailableBalance = availableBalance - withdrawAmount;
			document.getElementById("available-balance").innerText =
				newAvailableBalance;
			const data = {
				name: "Cashout",
				date: new Date().toLocaleTimeString(),
			};
			transactionData.push(data);
			console.log(transactionData);
		} else {
			alert("Invalid Pin. Please, try again");
		}
	});
// TRANSFER FEATURE
document
	.getElementById("send-money-btn")
	.addEventListener("click", function (e) {
		e.preventDefault();
		const pin = getInputValue("transfer-pin");
		const availableBalance = getInnerText("available-balance");
		const transferAmount = getInputValue("transfer-amount");
		if (pin === validPin) {
			const newAvailableBalance = availableBalance - transferAmount;
			document.getElementById("available-balance").innerText =
				newAvailableBalance;
		} else {
			alert("Invalid Pin. Please, try again");
		}
	});

document
	.getElementById("transaction-btn")
	.addEventListener("click", function () {
		const transactionContainer = document.getElementById(
			"transaction-card-container"
		);
		transactionContainer.innerText = "";
		for (const data of transactionData) {
			const div = document.createElement("div");
			div.innerHTML = `
			<div
						class="bg-white rounded-xl p-3 flex justify-between items-center mb-2"
					>
						<div class="flex items-center">
							<div
								class="w-[44px] h-[44px] p-2 rounded-full bg-[#f4f5f7]"
							>
								<img src="assets/wallet1.png" alt="" />
							</div>
							<div class="ml-3">
								<h1>${data.name}</h1>
								<p>${data.date}</p>
							</div>
						</div>
						<div>
							<i class="fa-solid fa-ellipsis-vertical"></i>
						</div>
					</div>
			`;
			transactionContainer.prepend(div);
		}
	});
document.getElementById("pay-btn").addEventListener("click", function () {
	const pin = getInputValue("pay-bill-pin");
	const availableBalance = getInnerText("available-balance");
	const paymentAmount = getInputValue("pay-amount");
	const billOptions = document.getElementById("bill-options");
	const userChoice = billOptions.value;
	if (pin === validPin) {
		const newAvailableBalance = availableBalance - paymentAmount;
		document.getElementById("available-balance").innerText =
			newAvailableBalance;
		const data = {
			name: userChoice,
			date: new Date().toLocaleTimeString(),
		};
		transactionData.push(data);
		console.log(userChoice);
	} else {
		alert("Invalid Pin. Please, try again");
	}
});
// TOGGLING FEATURE
document
	.getElementById("add-money-toggle-btn")
	.addEventListener("click", function () {
		toggleHandle("add-money-parent");
		toggleNavigationStyle("add-money-toggle-btn");
	});

document.getElementById("cashout-btn").addEventListener("click", function () {
	toggleHandle("cashout-parent");
	toggleNavigationStyle("cashout-btn");
});

document
	.getElementById("transfer-money-btn")
	.addEventListener("click", function () {
		toggleHandle("transfer-money-parent");
		toggleNavigationStyle("transfer-money-btn");
	});

document.getElementById("get-bonus-btn").addEventListener("click", function () {
	toggleHandle("get-bonus-parent");
	toggleNavigationStyle("get-bonus-btn");
});

document.getElementById("pay-bill-btn").addEventListener("click", function () {
	toggleHandle("pay-bill-parent");
	toggleNavigationStyle("pay-bill-btn");
});

document
	.getElementById("transaction-btn")
	.addEventListener("click", function () {
		toggleHandle("transactions-parent");
		toggleNavigationStyle("transaction-btn");
	});

// LOGOUT FUNCTIONALITY
const loginButton = document.getElementById("logout-btn");
loginButton.addEventListener("click", function () {
	window.location.href = "./index.html";
});
