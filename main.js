// global variable

const number = "01881457982";
const bank = "Dutch Bangla Bank Ltd";
const pin = "2236";
const coupon = "mamunLovesYou";

// logout functionality

document.getElementById("logout").addEventListener("click", function (event) {
  window.location.href = "./login.html";
});

// navigating between sections

const sections = document.getElementsByClassName("section");

function allNone() {
  for (let section of sections) {
    section.style.display = "none";
  }
}
document
  .getElementById("addMoneyToggle")
  .addEventListener("click", function (event) {
    allNone();
    document.getElementById("addMoneySection").style.display = "block";
  });

document
  .getElementById("cashOutToggle")
  .addEventListener("click", function (event) {
    allNone();
    document.getElementById("cashOutSection").style.display = "block";
  });

document
  .getElementById("transferMoneyToggle")
  .addEventListener("click", function (event) {
    allNone();
    document.getElementById("transferMoneySection").style.display = "block";
  });

document
  .getElementById("getBonusToggle")
  .addEventListener("click", function (event) {
    allNone();
    document.getElementById("getBonusSection").style.display = "block";
  });

document
  .getElementById("payBillToggle")
  .addEventListener("click", function (event) {
    allNone();
    document.getElementById("payBillSection").style.display = "block";
  });

document
  .getElementById("transactionsToggle")
  .addEventListener("click", function (event) {
    allNone();
    document.getElementById("transactionsSection").style.display = "block";
  });

// adding functionality to the sections

// add money section functionality

document
  .getElementById("addMoneyBtn")
  .addEventListener("click", function (event) {
    let mobileNumber = document.getElementById("mobileNumberAddMoney").value;
    let bankSelected = document.getElementById("bankAddMoney").value;
    let amount = document.getElementById("amountToAddMoney").value;
    let pinNumber = document.getElementById("pinNumberAddMoney").value;
    let balance = document.getElementById("balance").innerText;

    if (
      mobileNumber === number &&
      bankSelected === bank &&
      pinNumber === pin &&
      Number(amount) > 0
    ) {
      const newBalance = Number(amount) + Number(balance);
      document.getElementById("balance").innerText = newBalance;

      const date = new Date();
      const hours = date.getHours();
      const mins = date.getMinutes();

      const transactionsSection = document.getElementById(
        "transactionsSection"
      );
      const div = document.createElement("div");
      div.innerHTML = `
    <div class="bg-white p-5 rounded-[15px] border-2 border-[#0808080D] mb-3">
        <div class="flex gap-3">
          <div
            class="w-[50px] h-[50px] bg-[#0808080D] rounded-[50%] flex items-center justify-center"
          >
            <img src="./assets/wallet1.png" alt="" />
          </div>
          <div>
            <h1 class="font-bold text-[18px]">Add Money</h1>
            <h3 class="text-[14px] secondaryColor">Today at ${
              hours % 12
            }:${mins} ${hours > 12 ? "PM" : "AM"}<span id="time"></span></h3>
          </div>
        </div>
      </div>
    `;

      transactionsSection.appendChild(div);
    } else if (mobileNumber !== number) {
      alert("Provide Your Phone Number");
    } else if (bankSelected !== bank) {
      alert("Incorrect Bank Name");
    } else if (pinNumber !== pin) {
      alert("Provide Valid PIN Number");
    } else if (Number(amount) < 0) {
      alert("Provide Valid Amount To Add");
    }
  });

// cash out section functionality

document
  .getElementById("cashOutBtn")
  .addEventListener("click", function (event) {
    const mobileNumberCashOut = document.getElementById(
      "mobileNumberCashOut"
    ).value;
    const amountToCashOut = document.getElementById("amountToCashOut").value;
    const pinNumberCashOut = document.getElementById("pinNumberCashOut").value;
    let balance = document.getElementById("balance").innerText;

    if (
      mobileNumberCashOut.length === 11 &&
      Number(amountToCashOut) < Number(balance) &&
      pinNumberCashOut === pin
    ) {
      const newBalance = Number(balance) - Number(amountToCashOut);
      document.getElementById("balance").innerText = newBalance;

      const date = new Date();
      const hours = date.getHours();
      const mins = date.getMinutes();

      const transactionsSection = document.getElementById(
        "transactionsSection"
      );
      const div = document.createElement("div");
      div.innerHTML = `
    <div class="bg-white p-5 rounded-[15px] border-2 border-[#0808080D] mb-3">
        <div class="flex gap-3">
          <div
            class="w-[50px] h-[50px] bg-[#0808080D] rounded-[50%] flex items-center justify-center"
          >
            <img src="./assets/send1.png" alt="" />
          </div>
          <div>
            <h1 class="font-bold text-[18px]">Cash Out</h1>
            <h3 class="text-[14px] secondaryColor">Today at ${
              hours % 12
            }:${mins} ${hours > 12 ? "PM" : "AM"}<span id="time"></span></h3>
          </div>
        </div>
      </div>
    `;

      transactionsSection.appendChild(div);
    } else if (Number(amountToCashOut) > Number(balance)) {
      alert("Balance Too Low!");
    } else if (mobileNumberCashOut.length !== 11) {
      alert("Provide a Valid Agent Number");
    } else if (Number(amountToCashOut) < 0) {
      alert("Provide Valid Amount To Pay");
    } else if (pinNumberCashOut !== pin) {
      alert("Provide Valid PIN Number");
    }
  });

// transfer money section functionality

document
  .getElementById("transferMoneyBtn")
  .addEventListener("click", function (event) {
    const mobileNumberTransferMoney = document.getElementById(
      "mobileNumberTransferMoney"
    ).value;
    const amountToSend = document.getElementById("amountToSend").value;
    const pinNumberTransferMoney = document.getElementById(
      "pinNumberTransferMoney"
    ).value;
    let balance = document.getElementById("balance").innerText;

    if (
      mobileNumberTransferMoney.length === 11 &&
      Number(amountToSend) < Number(balance) &&
      Number(amountToSend) > 0 &&
      pinNumberTransferMoney === pin
    ) {
      const newBalance = Number(balance) - Number(amountToSend);
      document.getElementById("balance").innerText = newBalance;

      const date = new Date();
      const hours = date.getHours();
      const mins = date.getMinutes();

      const transactionsSection = document.getElementById(
        "transactionsSection"
      );
      const div = document.createElement("div");
      div.innerHTML = `
    <div class="bg-white p-5 rounded-[15px] border-2 border-[#0808080D] mb-3">
        <div class="flex gap-3">
          <div
            class="w-[50px] h-[50px] bg-[#0808080D] rounded-[50%] flex items-center justify-center"
          >
            <img src="./assets/money1.png" alt="" />
          </div>
          <div>
            <h1 class="font-bold text-[18px]">Transfer Money</h1>
            <h3 class="text-[14px] secondaryColor">Today at ${
              hours % 12
            }:${mins} ${hours > 12 ? "PM" : "AM"}<span id="time"></span></h3>
          </div>
        </div>
      </div>
    `;

      transactionsSection.appendChild(div);
    } else if (Number(amountToSend) > Number(balance)) {
      alert("Balance Too Low!");
    } else if (mobileNumberTransferMoney.length !== 11) {
      alert("Provide a Valid Number");
    } else if (Number(amountToSend) < 0) {
      alert("Provide Valid Amount To Transfer");
    } else if (pinNumberTransferMoney !== pin) {
      alert("Provide Valid PIN Number");
    }
  });

// get bonus section section functionality

document
  .getElementById("getBonusBtn")
  .addEventListener("click", function (event) {
    const getBonusCoupon = document.getElementById("getBonusCoupon").value;
    const randomDiscount = Math.floor(Math.random() * 20) + 1;

    if (getBonusCoupon === coupon) {
      alert(
        `Congratulations! You've Got $${randomDiscount} Discount On Your Next Purchase`
      );
    } else {
      alert("Please Provide Valid a Coupon Code");
    }
  });

// pay bill section functionality

document
  .getElementById("payBillBtn")
  .addEventListener("click", function (event) {
    const mobileNumberPayBill = document.getElementById(
      "mobileNumberPayBill"
    ).value;
    const amountToPayBill = document.getElementById("amountToPayBill").value;
    const pinNumberPayBill = document.getElementById("pinNumberPayBill").value;
    let balance = document.getElementById("balance").innerText;

    if (
      mobileNumberPayBill.length === 11 &&
      Number(amountToPayBill) < Number(balance) &&
      Number(amountToPayBill) > 0 &&
      pinNumberPayBill === pin
    ) {
      const newBalance = Number(balance) - Number(amountToPayBill);
      document.getElementById("balance").innerText = newBalance;

      const date = new Date();
      const hours = date.getHours();
      const mins = date.getMinutes();

      const transactionsSection = document.getElementById(
        "transactionsSection"
      );
      const div = document.createElement("div");
      div.innerHTML = `
    <div class="bg-white p-5 rounded-[15px] border-2 border-[#0808080D] mb-3">
        <div class="flex gap-3">
          <div
            class="w-[50px] h-[50px] bg-[#0808080D] rounded-[50%] flex items-center justify-center"
          >
            <img src="./assets/purse1.png" alt="" />
          </div>
          <div>
            <h1 class="font-bold text-[18px]">Pay Bill</h1>
            <h3 class="text-[14px] secondaryColor">Today at ${
              hours % 12
            }:${mins} ${hours > 12 ? "PM" : "AM"}<span id="time"></span></h3>
          </div>
        </div>
      </div>
    `;

      transactionsSection.appendChild(div);
    } else if (Number(amountToPayBill) > Number(balance)) {
      alert("Balance Too Low!");
    } else if (mobileNumberPayBill.length !== 11) {
      alert("Provide a Valid Biller Number");
    } else if (Number(amountToPayBill) < 0) {
      alert("Provide Valid Amount To Pay");
    } else if (pinNumberPayBill !== pin) {
      alert("Provide Valid PIN Number");
    }
  });
