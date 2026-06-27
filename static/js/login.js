const passwordInput = document.getElementById("password");
const togglePasswordButton = document.getElementById("togglePassword");

if (passwordInput && togglePasswordButton) {
    togglePasswordButton.addEventListener("click", () => {
        const isPassword = passwordInput.getAttribute("type") === "password";
        passwordInput.setAttribute("type", isPassword ? "text" : "password");
        togglePasswordButton.textContent = isPassword ? "🙈" : "👁";
    });
}
