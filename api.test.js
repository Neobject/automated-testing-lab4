const axios = require('axios');

describe('Автоматизоване тестування API (JSONPlaceholder)', () => {
    
    const baseUrl = 'https://jsonplaceholder.typicode.com';

    // --- ЗАВДАННЯ 1: Простий GET запит для перевірки інструменту ---
    test('1. [GET All] Отримання списку всіх записів', async () => {
        // Робимо запит
        const response = await axios.get(`${baseUrl}/posts`);
        
        // Перевіряємо, що сервер відповів успішно (Статус 200)
        expect(response.status).toBe(200);
        // Перевіряємо, що масив даних не порожній
        expect(response.data.length).toBeGreaterThan(0);
    });

    // --- ЗАВДАННЯ 2: Набори для інших методів ---

    test('2. [GET Specific] Отримання конкретного запису за ID', async () => {
        // Звертаємося до конкретного поста з id = 1
        const response = await axios.get(`${baseUrl}/posts/1`);
        
        expect(response.status).toBe(200);
        // Перевіряємо, що повернувся саме перший пост
        expect(response.data.id).toBe(1);
    });

    test('3. [POST] Створення нового запису', async () => {
        // Дані, які ми відправляємо на сервер
        const newPost = {
            title: 'Тестовий заголовок',
            body: 'Текст для перевірки POST запиту',
            userId: 99
        };
        
        const response = await axios.post(`${baseUrl}/posts`, newPost);
        
        // 201 Created - стандартний статус успішного створення
        expect(response.status).toBe(201); 
        // Перевіряємо, чи сервер повернув нам створений об'єкт із нашими даними
        expect(response.data.title).toBe('Тестовий заголовок');
    });

    test('4. [PUT] Повне оновлення існуючого запису', async () => {
        // Оновлені дані для поста з id = 1
        const updatedData = {
            id: 1,
            title: 'Оновлений заголовок',
            body: 'Оновлений текст',
            userId: 1
        };
        
        const response = await axios.put(`${baseUrl}/posts/1`, updatedData);
        
        expect(response.status).toBe(200);
        // Перевіряємо, чи заголовок дійсно оновився
        expect(response.data.title).toBe('Оновлений заголовок');
    });

    test('5. [DELETE] Видалення запису', async () => {
        // Видаляємо пост з id = 1
        const response = await axios.delete(`${baseUrl}/posts/1`);
        
        // Успішне видалення зазвичай повертає 200 або 204
        expect(response.status).toBe(200);
        // JSONPlaceholder при видаленні повертає порожній об'єкт
        expect(response.data).toEqual({});
    });
});