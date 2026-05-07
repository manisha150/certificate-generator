document.getElementById("certForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const role = document.getElementById("role").value;
  const event = document.getElementById("event").value;
  const date = document.getElementById("date").value;

  document.getElementById("certName").innerText = name;
  document.getElementById("certRole").innerText = role;
  document.getElementById("certEvent").innerText = event;
  document.getElementById("certDate").innerText = date;
  const certID = "CERT-" + Math.floor(Math.random() * 100000);

document.getElementById("certId").innerText = certID;

  document.getElementById("certificate").style.display = "block";
});

function downloadCertificate() {

  const button = document.querySelector(".download-btn");

  // Hide button
  button.style.display = "none";

  const certificate = document.getElementById("certificate");

  html2canvas(certificate).then(canvas => {

    const link = document.createElement("a");

    link.download = "certificate.png";
    link.href = canvas.toDataURL();

    link.click();

    // Show button again
    button.style.display = "inline-block";
  });
}