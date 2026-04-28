const message = document.getElementById("message");
const countDisplay = document.getElementById("charCount");

const maxLength = message.getAttribute("maxlength");

message.addEventListener("input", () => {
    remaining = maxLength - message.value.length

    if (remaining <= 20) {
        countDisplay.style.color = "red";
    } else {
        countDisplay.style.color = "inherit";
    }
    
    countDisplay.textContent = `${remaining} characters remaining`;
});