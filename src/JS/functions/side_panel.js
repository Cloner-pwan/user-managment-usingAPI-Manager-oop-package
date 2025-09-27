const side_panel = () => {
  const panelItems = document.querySelectorAll('.items');
  const contentSections = document.querySelectorAll('.items_content');

  panelItems.forEach(item => {
    item.addEventListener('click', () => {
      const itemName = item.textContent.trim().toLowerCase();
      const targetId = `${itemName}_content`;

      contentSections.forEach(section => {
        section.classList.add('hidden');
        if (section.id === targetId) {
          section.classList.remove('hidden');
        }
      });
    });
  });

  // dark mode btn
  const darkModeBtn = document.querySelector('#darkMode');
  let html = document.querySelector('html');
  let moon = ` <img src="/moon.svg" id="moon" alt="darkMode" class="w-10 h-10 cursor-pointer">`;
  let sun = ` <img src="/sun.svg" id="sun" alt="darkMode" class="w-10 h-10 cursor-pointer">`;

  darkModeBtn.addEventListener('click', () => {
    html.classList.toggle('dark');
    if (html.classList.contains('dark')) {
      darkModeBtn.innerHTML = "";
      darkModeBtn.innerHTML = sun;
    } else {
      darkModeBtn.innerHTML = "";
      darkModeBtn.innerHTML = moon;
    }
  });
};

export default side_panel;
