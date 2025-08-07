
  // WOW тексты (появление по таймеру)
  const tagline = document.querySelector('.tagline');
  if (tagline) {
    const wowTexts = [
      'NFT? Подарки? Чел-Паук?! 😱',
      'Добро пожаловать в логово!',
      'Здесь не просто ссылки – здесь стиль.',
      'Ты готов к паучьим приколюхам?',
      'Ton? Telegram? Вся движуха тут!'
    ];

    let index = 0;
    setInterval(() => {
      tagline.textContent = wowTexts[index % wowTexts.length];
      index++;
    }, 4000);
  }

