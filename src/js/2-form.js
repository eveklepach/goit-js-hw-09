const form = document.querySelector('.feedback-form');
const formState = {
  email: '',
  message: '',
};
form.addEventListener('input', event => {
  const { name, value } = event.target;

  formState[name] = value.trim();

  localStorage.setItem('feedback-form-state', JSON.stringify(formState));
});

const savedData = localStorage.getItem('feedback-form-state');
if (savedData) {
  const parsedData = JSON.parse(savedData);
  formState.email = parsedData.email;
  formState.message = parsedData.message;

  form.elements.email.value = formState.email;
  form.elements.message.value = formState.message;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!formState.email || !formState.message) {
    alert('Please fill in all fields.');
    return;
  }
  console.log(formState);
  localStorage.removeItem('feedback-form-state');
  form.reset();

  formState.email = '';
  formState.message = '';
});
