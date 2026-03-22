class Model {
    constructor() {
        this.memes = []; // массив, где будут храниться все мемы с сервера
        this.currentMeme = null; // текущий выбранный мем
    }

    async fetchMemes() {
        // делаем запрос к API
        const res = await fetch('https://api.imgflip.com/get_memes');
        
        // преобразуем ответ в JSON
        const data = await res.json();

        // сохраняем массив мемов (он лежит внутри data.data.memes)
        this.memes = data.data.memes;
    }

    setRandomMeme() {
        // генерируем случайный индекс
        const index = Math.floor(Math.random() * this.memes.length);

        // сохраняем выбранный мем
        this.currentMeme = this.memes[index];
    }

    getCurrentMeme() {
        // возвращаем текущий мем
        return this.currentMeme;
    }
}
