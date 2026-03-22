class Controller {
    constructor() {
        this.model = new Model(); // создаем модель
        this.view = new View();   // создаем вью

        this.init(); // запускаем приложение
    }

    async init() {
        // загружаем мемы с сервера
        await this.model.fetchMemes();

        // показываем первый мем
        this.showMeme();

        // добавляем обработчик клика на кнопку
        this.view.btnNode.addEventListener('click', () => {
            this.showMeme(); // при клике показываем новый мем
        });

          // ввод текста
        this.view.topInput.addEventListener('input', () => {
            this.view.renderText();
        });

        this.view.bottomInput.addEventListener('input', () => {
            this.view.renderText();
        });

          this.view.downloadBtn.addEventListener('click', () => {
            this.view.downloadMeme();
        });
    }

    showMeme() {
        // выбираем случайный мем
        this.model.setRandomMeme();

        // получаем его из модели
        const meme = this.model.getCurrentMeme();

        // передаем во view для отображения
        this.view.renderMeme(meme);
    }
}
