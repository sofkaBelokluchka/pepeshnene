document.addEventListener('DOMContentLoaded', function() {
    // Инициализация
    initMenu();
    initModals();
    loadPopularPlaces();
    
    // Проверка авторизации
    checkAuth();
    
    // Инициализация меню
    function initMenu() {
        const menuToggle = document.querySelector('.menu-toggle');
        const navLinks = document.querySelector('.nav-links');
        
        if (menuToggle && navLinks) {
            menuToggle.addEventListener('click', function() {
                navLinks.classList.toggle('active');
            });
        }
    }
    
    // Инициализация модальных окон
    function initModals() {
        const loginBtn = document.getElementById('loginBtn');
        const loginModal = document.getElementById('loginModal');
        const registerModal = document.getElementById('registerModal');
        const closeButtons = document.querySelectorAll('.close-modal');
        const registerLink = document.getElementById('registerLink');
        
        if (loginBtn) {
            loginBtn.addEventListener('click', function() {
                if (loginModal) showModal(loginModal);
            });
        }
        
        if (registerLink) {
            registerLink.addEventListener('click', function(e) {
                e.preventDefault();
                if (loginModal) hideModal(loginModal);
                if (registerModal) showModal(registerModal);
            });
        }
        
        closeButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                const modal = this.closest('.modal');
                if (modal) hideModal(modal);
            });
        });
        
        // Закрытие при клике вне модального окна
        window.addEventListener('click', function(e) {
            if (e.target.classList.contains('modal')) {
                hideModal(e.target);
            }
        });
        
        // Форма входа
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', async function(e) {
                e.preventDefault();
                
                const email = document.getElementById('email')?.value;
                const password = document.getElementById('password')?.value;
                
                if (!email || !password) {
                    alert('Заполните все поля');
                    return;
                }
                
                try {
                    const result = await DogHelperDB.loginUser(email, password);
                    if (result.success) {
                        localStorage.setItem('doghelper_user', JSON.stringify(result.user));
                        alert(`Добро пожаловать, ${result.user.name}!`);
                        hideModal(loginModal);
                        checkAuth();
                        loginForm.reset();
                    }
                } catch (error) {
                    alert(error.message);
                }
            });
        }
        
        // Форма регистрации
        const registerForm = document.getElementById('registerForm');
        if (registerForm) {
            registerForm.addEventListener('submit', async function(e) {
                e.preventDefault();
                
                const userData = {
                    name: document.getElementById('regName')?.value,
                    email: document.getElementById('regEmail')?.value,
                    password: document.getElementById('regPassword')?.value,
                    dogBreed: document.getElementById('regDogBreed')?.value
                };
                
                if (!userData.name || !userData.email || !userData.password) {
                    alert('Заполните обязательные поля');
                    return;
                }
                
                try {
                    const result = await DogHelperDB.registerUser(userData);
                    if (result.success) {
                        localStorage.setItem('doghelper_user', JSON.stringify(result.user));
                        alert(`Регистрация успешна, ${result.user.name}!`);
                        hideModal(registerModal);
                        checkAuth();
                        registerForm.reset();
                    }
                } catch (error) {
                    alert(error.message);
                }
            });
        }
    }
    
    // Показать модальное окно
    function showModal(modal) {
        if (modal) {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    }
    
    // Скрыть модальное окно
    function hideModal(modal) {
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
    
    // Проверка авторизации
    function checkAuth() {
        const user = JSON.parse(localStorage.getItem('doghelper_user'));
        const loginBtn = document.getElementById('loginBtn');
        
        if (user && loginBtn) {
            const firstName = user.name ? user.name.split(' ')[0] : 'Пользователь';
            loginBtn.innerHTML = `<i class="fas fa-user"></i> ${firstName}`;
            loginBtn.onclick = function() {
                if (confirm('Вы хотите выйти?')) {
                    localStorage.removeItem('doghelper_user');
                    checkAuth();
                    location.reload();
                }
            };
        } else if (loginBtn) {
            loginBtn.innerHTML = `<i class="fas fa-user"></i> Войти`;
            loginBtn.onclick = function() {
                const loginModal = document.getElementById('loginModal');
                if (loginModal) showModal(loginModal);
            };
        }
    }
    
    // Загрузка популярных мест
    async function loadPopularPlaces() {
        const container = document.getElementById('popularPlaces');
        if (!container) return;
        
        try {
            const places = await DogHelperDB.getPlaces();
            
            container.innerHTML = places.map(place => `
                <div class="place-card">
                    <div class="place-image">
                        <img src="https://images.unsplash.com/photo-${getPlaceImageId(place.type)}?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                            alt="${place.name}">
                    </div>
                    <div class="place-info">
                        <span class="place-type">${getPlaceTypeName(place.type)}</span>
                        <h3>${place.name}</h3>
                        <div class="place-rating">
                            ${getStarRating(place.rating)}
                        </div>
                        <p>${place.address}</p>
                        <p><small>${place.description}</small></p>
                    </div>
                </div>
            `).join('');
        } catch (error) {
            console.error('Ошибка загрузки мест:', error);
        }
    }
    
    // Вспомогательные функции
    function getPlaceImageId(type) {
        const images = {
            'vet': '1574870111867-089858b3ce7c',
            'walking': '1552053831-71594a27632d',
            'shop': '1548199973-03cce0bbc87b',
            'grooming': '1560743641-ae3f3eb7bef5',
            'hotel': '1558788353-f76d9245f2d8'
        };
        return images[type] || '1552053831-71594a27632d';
    }
    
    function getPlaceTypeName(type) {
        const types = {
            'vet': 'Ветклиника',
            'walking': 'Место для выгула',
            'shop': 'Зоомагазин',
            'grooming': 'Груминг',
            'hotel': 'Гостиница для собак'
        };
        return types[type] || type;
    }
    
    function getStarRating(rating) {
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= Math.floor(rating)) {
                stars += '<i class="fas fa-star"></i>';
            } else if (i === Math.ceil(rating) && rating % 1 !== 0) {
                stars += '<i class="fas fa-star-half-alt"></i>';
            } else {
                stars += '<i class="far fa-star"></i>';
            }
        }
        return stars + ` <span>${rating}</span>`;
    }
});