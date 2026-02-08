// Эмуляция базы данных
const DogHelperDB = {
    // Пользователи
    users: JSON.parse(localStorage.getItem('doghelper_users')) || [
        {id: 1, name: "Иван", email: "ivan@test.ru", password: "123456", dogBreed: "Лабрадор", joined: "2023-01-15"},
        {id: 1, name: "София", email: "sofiab2346@gmail.com", password: "1234567", dogBreed: "Ши-тцу", joined: "2023-01-15"},
        {id: 1, name: "Залина", email: "zalinkamalinka@mail.ru", password: "12345678", dogBreed: "Корги", joined: "2023-01-15"}
    ],
    
    // Места на карте
    places: [
        {
            id: 1,
            name: "Ветклиника 'Друг'",
            type: "vet",
            address: "ул. Ленина, 45",
            phone: "+7 (495) 123-45-67",
            rating: 4.7,
            lat: 55.7558,
            lon: 37.6173,
            description: "Круглосуточная ветеринарная клиника",
            hours: "24/7"
        },
        {
            id: 2,
            name: "Собачий парк 'Хвостик'",
            type: "walking",
            address: "пр. Победы, 12",
            phone: "+7 (495) 234-56-78",
            rating: 4.9,
            lat: 55.7512,
            lon: 37.6184,
            description: "Огороженная площадка для выгула собак",
            hours: "06:00-23:00"
        },
        {
            id: 3,
            name: "Зоомагазин 'Питомец'",
            type: "shop",
            address: "ул. Гагарина, 8",
            phone: "+7 (495) 345-67-89",
            rating: 4.5,
            lat: 55.7490,
            lon: 37.6200,
            description: "Корм, аксессуары, игрушки для собак",
            hours: "09:00-21:00"
        },
        {
            id: 4,
            name: "Салон груминга 'Пушистик'",
            type: "grooming",
            address: "ул. Мира, 23",
            phone: "+7 (495) 456-78-90",
            rating: 4.8,
            lat: 55.7530,
            lon: 37.6150,
            description: "Стрижка, мытье, уход за шерстью",
            hours: "10:00-20:00"
        },
        {
            id: 5,
            name: "Гостиница для собак 'Лапки'",
            type: "hotel",
            address: "ул. Садовая, 15",
            phone: "+7 (495) 567-89-01",
            rating: 4.6,
            lat: 55.7570,
            lon: 37.6190,
            description: "Передержка с выгулом и уходом",
            hours: "Круглосуточно"
        }
    ],
    
    // Услуги
    services: [
        {id: 1, name: "Выгул собак", price: "500-1000 руб/час", description: "Прогулки в любую погоду"},
        {id: 2, name: "Дрессировка", price: "2000 руб/занятие", description: "ОКД, послушание, коррекция поведения"},
        {id: 3, name: "Передержка", price: "1500 руб/сутки", description: "Домашняя передержка с заботой"},
        {id: 4, name: "Груминг", price: "от 2000 руб", description: "Полный комплекс услуг по уходу"},
        {id: 5, name: "Ветеринар на дом", price: "3000 руб/выезд", description: "Консультации, прививки, помощь"}
    ],
    
    // Советы по здоровью
    healthTips: [
        {id: 1, category: "питание", title: "Правильное питание для щенков", content: "Щенкам требуется специальный корм с повышенным содержанием белка..."},
        {id: 2, category: "вакцинация", title: "График прививок", content: "Первая прививка делается в 2 месяца, ревакцинация через 21 день..."},
        {id: 3, category: "уход", title: "Уход за шерстью", content: "Регулярное вычесывание предотвращает образование колтунов..."}
    ],
    
    // Сообщество
    posts: JSON.parse(localStorage.getItem('doghelper_posts')) || [
        {id: 1, userId: 1, userName: "Иван Петров", content: "Ищу выгульщика для моего лабрадора в районе центра", likes: 5, comments: 3, date: "2023-10-15"},
        {id: 2, userId: 2, userName: "Мария Сидорова", content: "Посоветуйте хорошую ветеринарную клинику на севере города", likes: 8, comments: 7, date: "2023-10-14"}
    ],
    
    // Сохранение данных
    saveUsers() {
        localStorage.setItem('doghelper_users', JSON.stringify(this.users));
    },
    
    savePosts() {
        localStorage.setItem('doghelper_posts', JSON.stringify(this.posts));
    },
    
    // API методы
    async registerUser(userData) {
        const existingUser = this.users.find(u => u.email === userData.email);
        if (existingUser) {
            throw new Error('Пользователь с таким email уже существует');
        }
        
        const newUser = {
            id: this.users.length + 1,
            ...userData,
            joined: new Date().toISOString().split('T')[0]
        };
        
        this.users.push(newUser);
        this.saveUsers();
        return {success: true, user: newUser};
    },
    
    async loginUser(email, password) {
        const user = this.users.find(u => u.email === email && u.password === password);
        if (!user) {
            throw new Error('Неверный email или пароль');
        }
        
        // Удаляем пароль из возвращаемого объекта
        const {password: _, ...userWithoutPassword} = user;
        return {success: true, user: userWithoutPassword};
    },
    
    async getPlaces(filter = 'all') {
        if (filter === 'all') {
            return this.places;
        }
        return this.places.filter(place => place.type === filter);
    },
    
    async searchPlaces(query) {
        const lowerQuery = query.toLowerCase();
        return this.places.filter(place => 
            place.name.toLowerCase().includes(lowerQuery) || 
            place.description.toLowerCase().includes(lowerQuery) ||
            place.address.toLowerCase().includes(lowerQuery)
        );
    },
    
    async getServices() {
        return this.services;
    },
    
    async getHealthTips(category = null) {
        if (!category) return this.healthTips;
        return this.healthTips.filter(tip => tip.category === category);
    },
    
    async getCommunityPosts() {
        return this.posts;
    },
    
    async addPost(postData) {
        const newPost = {
            id: this.posts.length + 1,
            ...postData,
            likes: 0,
            comments: 0,
            date: new Date().toISOString().split('T')[0]
        };
        
        this.posts.unshift(newPost);
        this.savePosts();
        return {success: true, post: newPost};
    },
    
    async likePost(postId) {
        const post = this.posts.find(p => p.id === postId);
        if (post) {
            post.likes++;
            this.savePosts();
        }
        return {success: true, likes: post.likes};
    }
};

// Экспорт для использования в других файлах
if (typeof window !== 'undefined') {
    window.DogHelperDB = DogHelperDB;
}