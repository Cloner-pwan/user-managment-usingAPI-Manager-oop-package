import ApiManager from 'cloner-api-manager';

let user_getter = async () => {
  let api = new ApiManager();
  api.setEndpoint('http://localhost:3000/users');
  let get = await api.GET();
  let data = get.map(user => {
    return `<tr class="odd:bg-white even:bg-[#f3f7ff] dark:odd:bg-[#0f274a] dark:even:bg-[#122f57] hover:bg-[#e6f0ff] dark:hover:bg-[#1f3f6b]">
                    <td class="px-4 py-3">${user.id}</td>
                    <td class="px-4 py-3">${user.name}</td>
                    <td class="min-w-[250px] px-4 py-3">${user.email}</td>
                    <td class="px-4 py-3">${user.phone}</td>
                    <td class="px-4 py-3">${user.active}</td>
                    <td class="px-4 py-3">${user.added_date}</td>
                    <td class="px-4 py-3">${user.signup_by}</td>
                    <td class="flex items-center justify-start gap-2 px-4 py-3">
                      <button class="btn-info w-10 h-6 rounded-sm flex justify-center items-center cursor-pointer duration-300">
                        <img src="/pencil2.svg" alt="edit" class="svg">
                      </button>
                      <button class="rose-btn h-6 w-10 rounded-sm flex justify-center items-center cursor-pointer duration-300">
                        <img src="/trash.svg" alt="edit" class="w-5 h-5">
                      </button>
                    </td>
                  </tr>`;
  });

  document.querySelector('tbody').insertAdjacentHTML('beforeend', data.join(''));
};

export default user_getter;