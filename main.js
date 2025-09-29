const products = [
  {
    name: 'ASUS TUF Gaming A15',
    price: 699,
    seller: 'Asus',
    image: 'https://thumb.pccomponentes.com/w-150-150/articles/1087/10878957/1763-asus-tuf-gaming-a15-fa507nur-lp003-amd-ryzen-7-7435hs-16gb-512gb-ssd-rtx-4050-156.jpg',
    url: 'https://www.pccomponentes.com/portatil-asus-tuf-gaming-a15-fa507nur-lp003-amd-ryzen-7-7435hs-16gb-512gb-ssd-rtx-4050-156'
  },
  {
    name: 'HP Essentials 255 G8',
    price: 289,
    seller: 'PcComponentes',
    image: 'https://thumb.pccomponentes.com/w-150-150/articles/1005/10057282/1639-hp-essential-255-g8-amd-3020e-8gb-256gb-ssd-156.jpg',
    url: 'https://www.pccomponentes.com/portatil-hp-essential-255-g8-amd-3020e-8gb-256gb-ssd-156'
  },
  {
    name: 'TV Philips LED 75"',
    price: 499,
    seller: 'PcComponentes',
    image: 'https://thumb.pccomponentes.com/w-150-150/articles/1091/10912162/1294-tv-philips-led-75pus7000-75-4k-ultra-hd-smart-tv-wifi-dolby-atmos-hdr10.jpg',
    url: 'https://www.pccomponentes.com/tv-philips-led-75pus7000-75-4k-ultra-hd-smart-tv-wifi-dolby-atmos-hdr10'
  },
  {
    name: 'PcCom Ready V2 Intel Core i5',
    price: 799,
    seller: 'PCCom',
    image: 'https://thumb.pccomponentes.com/w-150-150/articles/1090/10901279/1222-pccom-ready-v2-intel-core-i5-12400f-32gb-1tb-ssd-rtx-5060.jpg',
    url: 'https://www.pccomponentes.com/ordenador-sobremesa-pccom-ready-v2-intel-core-i5-12400f-32gb-1tb-ssd-rtx-5060'
  },
  {
    name: 'Tempest Apocalypse Combo Gaming',
    price: 32.98,
    seller: 'PcComponentes',
    image: 'https://thumb.pccomponentes.com/w-150-150/articles/22/224771/132-tempest-apocalypse-combo-gaming-teclado-raton-auriculares-alfombrilla-comprar.jpg',
    url: 'https://www.pccomponentes.com/tempest-apocalypse-combo-gaming-teclado-raton-auriculares-alfombrilla'
  },
  {
    name: 'ASUS TUF Gaming RX 9070 XT OC 16GB',
    price: 739.90,
    seller: 'Asus',
    image: 'https://thumb.pccomponentes.com/w-150-150/articles/1086/10866607/1530-asus-tuf-gaming-amd-radeon-rx-9070-xt-oc-16gb-gddr6-fsr-4-comprar.jpg',
    url: 'https://www.pccomponentes.com/tarjeta-grafica-asus-tuf-gaming-amd-radeon-rx-9070-xt-oc-16gb-gddr6-fsr-4'
  },
  {
    name: 'PcCom Elysium Pro 27" IPS QHD',
    price: 139.99,
    seller: 'PCCom',
    image: 'https://thumb.pccomponentes.com/w-150-150/articles/1087/10870941/1634-pccom-elysium-pro-27-ips-qhd-180hz-mejor-precio.jpg',
    url: 'https://www.pccomponentes.com/monitor-pccom-elysium-pro-27-ips-qhd-180hz-1ms'
  },
  {
    name: 'Logitech G502 HERO',
    price: 59.99,
    seller: 'PcComponentes',
    image: 'https://thumb.pccomponentes.com/w-530-530/articles/17/179806/244-logitech-g502-hero-raton-gaming-16000dpi-caracteristicas.jpg',
    url: 'https://www.pccomponentes.com/logitech-g502-hero-raton-gaming-25600dpi?utm_source=bing&utm_medium=cpc&utm_campaign=064-ecladosatonesyperifericos-bing&utm_term=logtechg502&utm_content=oguitech502'
  },
  {
    name: 'Kingston HyperX Fury 16GB 3200MHz',
    price: 74.99,
    seller: 'PcComponentes',
    image: 'https://thumb.pccomponentes.com/w-530-530/articles/43/432664/1392-kingston-fury-beast-ddr4-3200-mhz-16gb-2x8gb-cl16.jpg',
    url: 'https://www.pccomponentes.com/kingston-fury-beast-ddr4-3200-mhz-16gb-2x8gb-cl16'
  },
  {
    name: 'Corsair iCUE H100i RGB PRO',
    price: 129.99,
    seller: 'PcComponentes',
    image: 'https://thumb.pccomponentes.com/w-530-530/articles/1074/10745008/1337-corsair-icue-h100i-rgb-elite-kit-de-refrigeracion-liquida-240mm-blanca.jpg',
    url: 'https://www.pccomponentes.com/corsair-icue-h100i-rgb-elite-kit-de-refrigeracion-liquida-240mm-blanca'
  }
];

function renderProducts(productList) {
  const productosSection = document.querySelector('.productos');

  const oldUl = productosSection.querySelector('ul');
  if (oldUl) oldUl.remove();

  const ul = document.createElement('ul');
  ul.classList.add('fila-productos');

  productList.forEach(product => {
    const li = document.createElement('li');
    li.classList.add('product-card');
    li.innerHTML = `
      <article>
        <a href="${product.url}" target="_blank" rel="noopener">
          <img src="${product.image}" alt="${product.name}">
          <h3>${product.name}</h3>
          <p>${product.price}€</p>
          <span>Vendedor: ${product.seller}</span>
        </a>
      </article>
    `;
    ul.appendChild(li);
  });

  productosSection.appendChild(ul);
}

const checkboxes = document.querySelectorAll('.filtros input[type="checkbox"]');
checkboxes.forEach(checkbox => {
  checkbox.addEventListener('change', () => {
    const activeFilters = Array.from(checkboxes)
      .filter(cb => cb.checked)
      .map(cb => cb.value);

    if (activeFilters.length === 0) {
      renderProducts(products);
    } else {
      const filtered = products.filter(p => activeFilters.includes(p.seller));
      renderProducts(filtered);
    }
  });
});

renderProducts(products);