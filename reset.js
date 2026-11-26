const MAX_TENTATIVES = 99999;
const DELAI_MS = 100;
const DELAI_MAX_MS = 3000;

document.addEventListener(
  'error',
  (event) => {
    const img = event.target;

    if (!(img instanceof HTMLImageElement)) return;

    const tentatives = Number(img.dataset.retry || 0);

    if (tentatives >= MAX_TENTATIVES) {
      console.warn(
        'Image impossible à charger :',
        img.dataset.originalSrc || img.src,
      );
      return;
    }

    // on garde l'adresse d'origine (une seule fois)
    if (!img.dataset.originalSrc) {
      img.dataset.originalSrc = img.getAttribute('src');
    }

    img.dataset.retry = tentatives + 1;

    // pause qui grandit, mais plafonnée
    const delai = Math.min(DELAI_MS * (tentatives + 1), DELAI_MAX_MS);

    // on attend un peu, puis on recharge l'image
    setTimeout(() => {
      const url = img.dataset.originalSrc;
      const separateur = url.includes('?') ? '&' : '?';
      img.src = `${url}${separateur}retry=${img.dataset.retry}`;
    }, delai);
  },
  true,
);
