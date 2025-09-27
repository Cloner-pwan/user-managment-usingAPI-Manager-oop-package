let homebtn = () => {
  let button = document.querySelector('#homebtn');
  button.addEventListener('click', () => {
    window.location.pathname = "/index.html";
  });
};

export default homebtn;
