document.querySelector("#open-popup").addEventListener("click", function () {
    const popup = document.querySelector("#contactPopup");
    popup.classList.remove("contact-popup-hide");
    popup.classList.add("contact-popup-show");
});

document.querySelector(".closing.mark").addEventListener("click", function () {
    const popup = document.querySelector("#contactPopup");
    popup.classList.remove("contact-popup-show");
    popup.classList.add("contact-popup-hide");
});

const burgerMenu = document.querySelector('.burger-menu');
const mobileMenu = document.querySelector('.mobile-menu');

burgerMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});

document.addEventListener("click", function (event) {
    const popup = document.querySelector("#contactPopup");
    if (
        popup.classList.contains("contact-popup-show") &&
        !popup.contains(event.target) &&
        event.target.id !== "open-popup" &&
        event.target.id !== "fixed-button" // Exclude fixed button
    ) {
        popup.classList.remove("contact-popup-show");
        popup.classList.add("contact-popup-hide");
    }
});

document.querySelector("#fixed-button").addEventListener("click", function () {
    const popup = document.querySelector("#contactPopup");
    popup.classList.remove("contact-popup-hide");
    popup.classList.add("contact-popup-show");
});

// Завантажуємо вакансії
function loadVacancies(keyword = '', location = '') {
    fetch('http://localhost:5000/vacancies')
      .then(response => response.json())
      .then(data => {
        // Логуюмо відповідь, щоб бачити структуру даних
        console.log(data);
  
        // Перевірка, що data є масивом
        if (Array.isArray(data)) {
          const vacanciesContainer = document.querySelector('.job.vacancies.results');
          vacanciesContainer.innerHTML = '';  // Очищаємо попередні вакансії
  
          // Фільтрація вакансій
          const filteredVacancies = data.filter(vacancy => {
            const matchesKeyword = vacancy.title.toLowerCase().includes(keyword.toLowerCase());
            const matchesLocation = vacancy.location.toLowerCase().includes(location.toLowerCase());
            return matchesKeyword && matchesLocation;
          });
  
          // Якщо вакансії знайдені, виводимо їх на екран
          filteredVacancies.forEach(vacancy => {
            const vacancyElement = document.createElement('div');
            vacancyElement.classList.add('job-item');
            
            vacancyElement.innerHTML = `
              <img src="../public/images/job icon.svg" alt="icon for the job">
              <div class="job-info">
                <div class="job name salary">
                  <p class="job-title">${vacancy.title}</p>
                  <p class="job-salary">${vacancy.salary}</p>
                </div>
                <p class="job-location">${vacancy.location}</p>
              </div>
            `;
  
            vacanciesContainer.appendChild(vacancyElement);
          });
  
          if (filteredVacancies.length === 0) {
            vacanciesContainer.innerHTML = '<p>No vacancies found</p>';  // Якщо нічого не знайдено
          }
        } else {
          console.error("API response is not an array", data);
        }
      })
      .catch(error => {
        console.error('Error fetching vacancies:', error);
      });
  }
  
  // Завантажуємо вакансії при завантаженні сторінки
  document.addEventListener('DOMContentLoaded', () => {
    loadVacancies();  // Завантажуємо всі вакансії при завантаженні сторінки
  });
  
  // Пошук за ключовими словами та локацією
  document.querySelector('.blue.button').addEventListener('click', () => {
    const keyword = document.querySelector('input[placeholder="Keywords..."]').value;
    const location = document.querySelector('input[placeholder="Location..."]').value;
    
    loadVacancies(keyword, location);  // Завантажуємо вакансії із фільтром
  });
  