import ApiManager from 'cloner-api-manager';

let show_all_users = async () => {
  let user_cat = document.querySelector('.user_cat');
  let api = new ApiManager();
  api.setEndpoint('http://localhost:3000/users');
  let data = await api.GET();
  let length = data.length;
  let all_users = `<div class="all_users h-fit w-fit px-2 py-2 text-[#07224f] dark:text-[#e6f0ff]">
                <h2 class="font-semibold">All Users: ${length}</h2>
              </div>`;
  user_cat.insertAdjacentHTML('afterbegin', all_users);
};

export default show_all_users;
