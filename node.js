function showOffer() {
  alert("Today's Offer: Buy 1 Cappuccino, Get 1 Free!");
}

function sendMessage(event) {
  event.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  alert(`Thank you ${name}! We'll contact you soon at ${email}.`);
}
