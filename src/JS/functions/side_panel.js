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
  darkModeBtn.addEventListener('click', () => {
    document.querySelector("html").classList.toggle("dark");
  });
};

export default side_panel;
