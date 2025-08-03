function addTestimonial() {
  const name = document.getElementById('name2').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !message) {
    alert("Please fill in both fields.");
    return;
  }

  const list = document.getElementById('testimonialList');

  const testimonial = document.createElement('div');
  testimonial.className = 'testimonial';

  testimonial.innerHTML = `
    <div class="testimonial-name">${name}</div>
    <br/>
    <div class="testimonial-message">${message}</div>
    <br/>
    <div class="testimonial-buttons">
      <button onclick="editTestimonial(this)" class="btn" id='be'>Edit</button>
      <button onclick="deleteTestimonial(this)" class="btn" id='bd'>Delete</button>
    </div>
  `;

  list.appendChild(testimonial);

  document.getElementById('name').value = '';
  document.getElementById('message').value = '';
}

function deleteTestimonial(button) {
  const testimonial = button.closest('.testimonial');
  testimonial.remove();
}

function editTestimonial(button) {
  const testimonial = button.closest('.testimonial');
  const name = testimonial.querySelector('.testimonial-name').innerText;
  const message = testimonial.querySelector('.testimonial-message').innerText;

  //puts the name into the input box, so i can make the changes.th
  document.getElementById('name').value = name;
  document.getElementById('message').value = message;

  testimonial.remove(); // Remove the old testimonial for editing
}
