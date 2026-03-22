class View {
    constructor() {
        this.imgNode = document.querySelector('.js-meme-img');
        this.btnNode = document.querySelector('.js-new-meme-btn');

        // кнопка скачивания
        this.downloadBtn = document.querySelector('.js-download-btn');

        this.memeContainer = document.querySelector('.meme-container'); // весь блок мема

        this.topInput = document.querySelector('.js-top-input');
        this.bottomInput = document.querySelector('.js-bottom-input');

        this.topTextNode = document.querySelector('.js-top-text');
        this.bottomTextNode = document.querySelector('.js-bottom-text');
    }

    renderMeme(meme) {
        this.imgNode.src = meme.url;
    }

    renderText() {
        this.topTextNode.innerText = this.topInput.value;
        this.bottomTextNode.innerText = this.bottomInput.value;
    }

   downloadMeme() {
    const img = this.imgNode; // картинка мема
    const topText = this.topInput.value;
    const bottomText = this.bottomInput.value;

    // создаём canvas того же размера, что и картинка
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    // используем натуральные размеры картинки
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;

    // создаём объект Image для загрузки с CORS, если нужно
    const image = new Image();
    image.crossOrigin = "anonymous"; 
    image.src = img.src;

    image.onload = () => {
        // рисуем картинку на canvas
        ctx.drawImage(image, 0, 0, canvas.width, canvas.height);

        // настройки текста
        ctx.font = `${Math.floor(canvas.height/10)}px Impact`;
        ctx.fillStyle = 'white';
        ctx.strokeStyle = 'black';
        ctx.lineWidth = Math.floor(canvas.height/100);
        ctx.textAlign = 'center';

        // рисуем верхний текст
        ctx.fillText(topText, canvas.width / 2, canvas.height * 0.1);
        ctx.strokeText(topText, canvas.width / 2, canvas.height * 0.1);

        // рисуем нижний текст
        ctx.fillText(bottomText, canvas.width / 2, canvas.height * 0.9);
        ctx.strokeText(bottomText, canvas.width / 2, canvas.height * 0.9);

        // создаём ссылку для скачивания
        const link = document.createElement('a');
        link.download = 'meme.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    };

    image.onerror = () => {
        alert("Не удалось загрузить картинку. Попробуй другой мем.");
    };
}

}
