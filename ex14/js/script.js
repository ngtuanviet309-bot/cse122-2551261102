// Trang chuyên đề "6 kỳ quan thiên nhiên Việt Nam"
// Kết xuất các thẻ từ mảng dữ liệu đối tượng.
(function () {
  'use strict';

  const wonders = [
    {
      name: 'Vịnh Hạ Long',
      image: 'images/1-vinh-ha-long.jpg',
      description: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.'
    },
    {
      name: 'Hang Sơn Đoòng',
      image: 'images/2-son-doong.jpg',
      description: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.'
    },
    {
      name: 'Thác Bản Giốc',
      image: 'images/3-thac-ban-gioc.jpg',
      description: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.'
    },
    {
      name: 'Fansipan',
      image: 'images/4-fansipan.jpg',
      description: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.'
    },
    {
      name: 'Đồng bằng sông Cửu Long',
      image: 'images/5-mekong.jpg',
      description: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.'
    },
    {
      name: 'Động Phong Nha',
      image: 'images/6-phong-nha.jpg',
      description: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.'
    }
  ];

  // Tạo một thẻ <article class="the"> cho mỗi kỳ quan
  function createCard(wonder, index) {
    const card = document.createElement('article');
    card.className = 'the';

    const img = document.createElement('img');
    img.src = wonder.image;
    img.alt = wonder.name;

    const body = document.createElement('div');
    body.className = 'the-body';

    const title = document.createElement('h2');
    title.textContent = (index + 1) + '. ' + wonder.name;

    const desc = document.createElement('p');
    desc.textContent = wonder.description;

    body.appendChild(title);
    body.appendChild(desc);
    card.appendChild(img);
    card.appendChild(body);
    return card;
  }

  const grid = document.getElementById('luoi-ky-quan');
  grid.textContent = ''; // xóa nội dung dự phòng <noscript> (nếu có)
  wonders.forEach(function (wonder, index) {
    grid.appendChild(createCard(wonder, index));
  });
})();
