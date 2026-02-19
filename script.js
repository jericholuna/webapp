const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const preview = document.getElementById("preview");
const captureBtn = document.getElementById("captureBtn");
const saveBtn = document.getElementById("saveBtn");

let imageData = "";

// Access Camera
navigator.mediaDevices
  .getUserMedia({ video: true })
  .then((stream) => {
    video.srcObject = stream;
  })
  .catch((error) => {
    alert("Camera access denied!");
  });

// Capture Image
captureBtn.addEventListener("click", () => {
  const context = canvas.getContext("2d");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  context.drawImage(video, 0, 0);

  imageData = canvas.toDataURL("image/png");
  preview.src = imageData;
});

// Save to Google Sheet
saveBtn.addEventListener("click", () => {
  if (!imageData) {
    alert("Please capture an image first.");
    return;
  }

  fetch(
    "https://script.google.com/macros/s/AKfycbxkWcwsdJgkxfbe16Cv__Nm2Vac3RdG-PxsZqRvi7h0mI8wBRPh5F912LxdTrDmW7Q/exec",
    {
      method: "POST",
      body: JSON.stringify({
        image: imageData,
        date: new Date().toLocaleString(),
      }),
    },
  )
    .then((res) => res.text())
    .then((data) => {
      alert("Saved successfully!");
    })
    .catch((err) => {
      alert("Error saving data.");
    });
});
