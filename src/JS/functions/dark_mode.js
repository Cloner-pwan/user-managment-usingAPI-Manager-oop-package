let dark_mode = () => {
  const darkModeBtn = document.querySelector('#darkMode');
  let html = document.querySelector('html');
  let moon = ` <img src="/moon.svg" id="moon" alt="darkMode" class="w-10 h-10 cursor-pointer">`;
  let sun = ` <img src="/sun.svg" id="sun" alt="darkMode" class="w-10 h-10 cursor-pointer">`;

  let key = 'darkMode_status';
  let darkModeStatus = localStorage.getItem(key);

  function setDarkModeLogo() {
    if (darkModeStatus === 'inactive') {
      darkModeBtn.innerHTML = '';
      darkModeBtn.innerHTML = moon;
    } else if (darkModeStatus === 'active') {
      darkModeBtn.innerHTML = '';
      darkModeBtn.innerHTML = sun;
    }
  }
  setDarkModeLogo();

  if (darkModeStatus === 'active') {
    html.classList.add('dark');
  } else if (darkModeStatus === 'inactive') {
    html.classList.remove('dark');
  } else {
    html.classList.remove('dark');
  }

  darkModeBtn.addEventListener('click', () => {
    html.classList.toggle('dark');
    if (html.classList.contains('dark')) {
      localStorage.setItem(key, 'active');
      darkModeBtn.innerHTML = sun;
    } else {
      localStorage.setItem(key, 'inactive');
      darkModeBtn.innerHTML = moon;
    }
  });
};

export default dark_mode;
