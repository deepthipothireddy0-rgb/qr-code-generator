let qr;

function generateQR() {
    const text = document.getElementById("qrText").value.trim();
    const result = document.getElementById("qrResult");
    const downloadBtn = document.getElementById("downloadBtn");

    if (text === "") {
        alert("Please enter some text or a URL!");
        return;
    }

    result.innerHTML = "";
    downloadBtn.style.display = "none";

    qr = new QRCode(result, {
        text: text,
        width: 400,
        height: 400,
        correctLevel: QRCode.CorrectLevel.M
    });

    downloadBtn.style.display = "block";
}

function downloadQR() {
    const result = document.getElementById("qrResult");
    const canvas = result.querySelector("canvas");

    if (canvas) {
        const link = document.createElement("a");
        link.href = canvas.toDataURL("image/png");
        link.download = "my-qr-code.png";
        link.click();
    } else {
        alert("Please generate a QR code first!");
    }
}
