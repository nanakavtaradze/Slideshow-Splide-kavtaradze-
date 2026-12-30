document.addEventListener('DOMContentLoaded', async () => {
    const mainList = document.getElementById('main-slides-list');
    const thumbList = document.getElementById('thumbnail-slides-list');

    try {
        // slides.json ფაილის ჩატვირთვა
        const response = await fetch('slides.json');
        if (!response.ok) {
            throw new Error(`ვერ ჩაიტვირთა slides.json (სტატუსი: ${response.status})`);
        }

        const slides = await response.json();

        // სლაიდების და მინიატურების გენერაცია
        slides.forEach((slide) => {
            // მთავარი სლაიდი
            const mainSlide = document.createElement('li');
            mainSlide.className = 'splide__slide';
            mainSlide.innerHTML = `
                <div class="slide-card">
                    <img src="${slide.image}" alt="${slide.title}">
                    <div class="slide-caption">
                        <h2>${slide.title}</h2>
                        <p>${slide.description}</p>
                    </div>
                </div>
            `;
            mainList.appendChild(mainSlide);

            // მინიატურა (Thumbnail)
            const thumbSlide = document.createElement('li');
            thumbSlide.className = 'splide__slide';
            thumbSlide.innerHTML = `
                <img src="${slide.image}" alt="${slide.title}">
            `;
            thumbList.appendChild(thumbSlide);
        });

        // მთავარი სლაიდერის ინიციალიზაცია
        const main = new Splide('#main-carousel', {
            type: 'fade',
            rewind: true,
            pagination: false,
            arrows: true,
        });

        // მინიატურების სლაიდერის ინიციალიზაცია
        const thumbnails = new Splide('#thumbnail-carousel', {
            fixedWidth: 110,
            fixedHeight: 68,
            gap: 10,
            rewind: true,
            pagination: false,
            isNavigation: true,
            focus: 'center',
            arrows: false,
            breakpoints: {
                600: {
                    fixedWidth: 76,
                    fixedHeight: 48,
                },
            },
        });

        // სლაიდერების სინქრონიზაცია და გაშვება
        main.sync(thumbnails);
        main.mount();
        thumbnails.mount();

    } catch (error) {
        console.error('შეცდომა სლაიდების ჩატვირთვისას:', error);
        mainList.innerHTML = `<li style="padding: 20px; text-align: center; color: #f87171;">
            სლაიდების ჩატვირთვა ვერ მოხერხდა. გახსენით პროექტი Live Server-ით ან GitHub Pages-ით.
        </li>`;
    }
});