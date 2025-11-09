"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getInfo() {
    const nameInput = document.getElementById("username");
    const name = nameInput.value;
    const emailInput = document.getElementById("email");
    const email = emailInput.value;
    const ageInput = document.getElementById("age");
    const age = ageInput.value;
    console.log("get info clicked !", {
        "User Name:": name,
        "User Email": email,
        "User Age": age,
    });
}
//# sourceMappingURL=input.js.map