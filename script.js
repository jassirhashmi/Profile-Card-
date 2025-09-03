const fileInput = document.getElementById('fileInput');
const preview = document.getElementById('preview');
const message = document.getElementById('message');
const deleteBtn = document.getElementById('deleteBtn');
const nextBtn = document.getElementById('nextBtn');



fileInput.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
            preview.src = e.target.result;
            preview.style.display = 'block';
            message.textContent = 'Image loaded successfully.';
            deleteBtn.style.display = 'inline-block'; // show delete button
            nextBtn.style.display = 'inline-block';
        };
        reader.readAsDataURL(file);
    } else {
        message.textContent = 'Please select a valid image file.';
    }
});

function deleteImage() {
    preview.src = '';
    preview.style.display = 'none';
    message.textContent = 'Image deleted.';
    fileInput.value = '';
    deleteBtn.style.display = 'none'; // hide delete button
    nextBtn.style.display = 'none;'
}

function goNext() {
    if (preview.src) {
        alert('Proceeding to the next step with your image!');
        // 👉 Here you can redirect, e.g. window.location.href = "next.html";
    } else {
        message.textContent = 'Please upload an image before proceeding.';
    }
}
function goNext() {
    alert('Proceeding to the next step!');
}