document.getElementById("contactForm").addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !phone || !message) {
        alert("Please fill in all the fields.");
        return;
    }

    const whatsappNumber = "919848483889"; // Replace with your client's WhatsApp number

    const text =
`Hello REXON Roofing & Fabrication,

Name: ${name}
Phone: ${phone}

Message:
${message}`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank");

    document.getElementById("contactForm").reset();

});