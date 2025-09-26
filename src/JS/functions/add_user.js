import ApiManager from 'cloner-api-manager';

let add_user = async () => {
  let api = new ApiManager();
  api.setEndpoint('http://localhost:3000/users');

  // selectors
  let fullname = document.querySelector('#fullname');
  let email = document.querySelector('#email');
  let phoneNumber = document.querySelector('#PhoneNumber');
  let password = document.querySelector('#password');
  let submitBtn = document.querySelector('#submitBtn');

  // generate new id
  let ids = await api.GET();
  let id = ids.length > 0 ? ids.length + 1 : 1;

  submitBtn.addEventListener('click', async e => {
    e.preventDefault();
    let status = document.querySelector("input[name='status']:checked")?.value;
    let signUpBy = document.querySelector("input[name='signUpBy']:checked")?.value;
    if (!status) {
      alert('Please select a status');
      return;
    }
    if (!signUpBy) {
      alert('Please select who signs up this user');
      return;
    }

    let active = status === 'active' ? true : false;

    let date = new Date();

    let newUser = {
      id: `${id}`,
      name: fullname.value,
      email: email.value,
      password: password.value,
      role: 'user',
      phone: phoneNumber.value,
      added_date: `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`,
      active: active,
      signup_by: signUpBy,
      created_at: date.toISOString(),
    };

    try {
      await api.POST(newUser);
      alert('user added successfully');
    } catch (error) {
      alert('Could not add the user !');
      console.log(`Error: ${error}`);
    }
  });
};

export default add_user;
