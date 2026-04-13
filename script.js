/**
 * MATRIX RAIN EFFECT
 */
const canvas = document.getElementById('matrixCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()*&^%";
const fontSize = 16;
const columns = canvas.width / fontSize;
const drops = Array(Math.floor(columns)).fill(1);

function drawMatrix() {
    ctx.fillStyle = "rgba(13, 2, 8, 0.1)"; // Fading effect
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = CONFIG.THEME_COLOR;
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
        const text = letters.charAt(Math.floor(Math.random() * letters.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}
setInterval(drawMatrix, 50);

/**
 * PAYSTACK INTEGRATION
 */
const paymentForm = document.getElementById('paymentForm');
const messageLog = document.getElementById('message-log');

paymentForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const email = document.getElementById('email-address').value;
    const amount = document.getElementById('amount').value;

    // Basic Validation
    if (!email || amount <= 0) {
        messageLog.innerText = "ERROR: INVALID_INPUT";
        return;
    }

    messageLog.innerText = "INITIALIZING_HANDSHAKE...";

    const handler = PaystackPop.setup({
        key: CONFIG.PAYSTACK_PUBLIC_KEY,
        email: email,
        amount: amount * 100, // Convert KES to Kobo
        currency: CONFIG.CURRENCY,
        callback: function(response) {
            messageLog.innerText = "AUTH_SUCCESS. REDIRECTING...";
            window.location.href = CONFIG.SUCCESS_REDIRECT_URL + "?ref=" + response.reference;
        },
        onClose: function() {
            messageLog.innerText = "PAYMENT_CANCELLED_BY_USER";
        }
    });

    handler.openIframe();
});
