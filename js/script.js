
const profile = document.getElementById('profile-js')
const dropdown = document.getElementById('dropdown-js')

profile.addEventListener('click', function () {
  if (dropdown.classList.contains("show")) {
    dropdown.classList.remove("show");
  } else {
    dropdown.classList.add("show");
  }
})




/*
const customSelect = document.querySelector('.custom-select');
const selectHeader = customSelect.querySelector('.select-header');
const selectedValue = customSelect.querySelector('.selected-value');
const options = customSelect.querySelectorAll('.select-options li');

selectHeader.addEventListener('click', () => {
	customSelect.classList.toggle('active');
});

options.forEach(option => {
	option.addEventListener('click', () => {
		selectedValue.textContent = option.textContent;
		customSelect.classList.remove('active');
		console.log('Выбрано:', option.dataset.value);
	});
});

document.addEventListener('click', (e) => {
	if (!customSelect.contains(e.target)) {
		customSelect.classList.remove('active');
	}
});
*/

const customSelects = document.querySelectorAll('.custom-select');
//console.log(customSelects);

customSelects.forEach(el => {
  const selectHeader = el.querySelector('.select-header');
  const selectedValue = el.querySelector('.selected-value');
  const options = el.querySelectorAll('.select-options li');

  selectHeader.addEventListener('click', () => {
    el.classList.toggle('active');
  });

  options.forEach(option => {
    option.addEventListener('click', () => {
      selectedValue.textContent = option.textContent;
      el.classList.remove('active');
      console.log('Выбрано:', option.dataset.value);
    });
  });

  document.addEventListener('click', (e) => {
    if (!el.contains(e.target)) {
      el.classList.remove('active');
    }
  });
  console.log(el);
})


