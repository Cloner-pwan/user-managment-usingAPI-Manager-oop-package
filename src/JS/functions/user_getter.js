import ApiManager from 'cloner-api-manager';

let user_getter = async () => {
  let api = new ApiManager();
  api.setEndpoint('http://localhost:3000/users');
  let get = await api.GET();
  let data = get.map(user => {
    return `<tr class="border-b border-gray-200 odd:bg-white even:bg-gray-100 hover:bg-gray-300">
                <td class="px-4 py-2">item-1</td>
                <td class="px-4 py-2">${user.name}</td>
                <td class="min-w-[250px] px-4 py-2">${user.email}</td>
                <td class="px-4 py-2">${user.phone}</td>
                <td class="px-4 py-2">${user.active}</td>
                <td class="px-4 py-2">${user.added_date}</td>
                <td class="px-4 py-2">${user.signup_by}</td>
                <td class="px-4 py-2 flex items-center justify-start gap-2">
                    <button class="light-emerald-btn w-10 h-6 rounded-sm flex justify-center items-center cursor-pointer duration-300">
                        <img src="/pencil2.svg" alt="edit" class="svg">
                      </button>
                      <button class="light-rose-btn h-6 w-10 rounded-sm flex justify-center items-center cursor-pointer duration-300">
                        <img src="/trash.svg" alt="edit" class="w-5 h-5">
                      </button>
                </td>
            </tr>`;
  });

  document.querySelector('tbody').insertAdjacentHTML('beforeend', data.join(''));
};

export default user_getter;
