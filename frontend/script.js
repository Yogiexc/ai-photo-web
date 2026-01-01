async function uploadImage() {
  const input = document.getElementById("imageInput");
  const status = document.getElementById("status");
  const preview = document.getElementById("preview");

  if (!input.files.length) {
    status.innerText = "Pilih gambar dulu";
    return;
  }

  // preview langsung
  preview.src = URL.createObjectURL(input.files[0]);

  const formData = new FormData();
  formData.append("image", input.files[0]);

  status.innerText = "Uploading...";

  const res = await fetch("http://localhost:3000/upload", {
    method: "POST",
    body: formData
  });

  const data = await res.json();
  status.innerText = data.message;
}
