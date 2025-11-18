// đăng nhập, đăng ký
function openLoginBox() {
  document.getElementById('signupBox').style.display = 'none';
  document.getElementById('loginBox').style.display = 'block';
}

function openSignupBox() {
  document.getElementById('loginBox').style.display = 'none';
  document.getElementById('signupBox').style.display = 'block';
}

function closeLoginBox() {
  document.getElementById('loginBox').style.display = 'none';
}

function closeSignupBox() {
  document.getElementById('signupBox').style.display = 'none';
}

document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('loginBtn').addEventListener('click', openLoginBox);
  document.getElementById('signupBtn').addEventListener('click', openSignupBox);

  document.getElementById('loginSubmit').addEventListener('click', function () {
    validateForm('loginEmail', 'loginPassword', 'loginEmailError', 'loginPasswordError');
  });

  document.getElementById('signupSubmit').addEventListener('click', function () {
    validateForm('signupEmail', 'signupPassword', 'signupEmailError', 'signupPasswordError');
  });
});

function validateForm(emailId, passId, emailErrId, passErrId) {
  const emailInput = document.getElementById(emailId);
  const passwordInput = document.getElementById(passId);
  const emailError = document.getElementById(emailErrId);
  const passwordError = document.getElementById(passErrId);

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  emailError.style.display = 'none';
  passwordError.style.display = 'none';

  let hasError = false;

  if (email === '') {
    emailError.textContent = 'Bạn hãy nhập vào trường này';
    emailError.style.display = 'block';
    hasError = true;
  } else if (!emailRegex.test(email)) {
    emailError.textContent = 'Bạn nhập sai email, hãy nhập lại';
    emailError.style.display = 'block';
    hasError = true;
  }

  if (password === '') {
    passwordError.textContent = 'Bạn hãy nhập vào trường này';
    passwordError.style.display = 'block';
    hasError = true;
  }

  if (!hasError) {
    alert('Bạn đã đăng nhập thành công');
    emailInput.value = '';
    passwordInput.value = '';
    if (emailId.includes('login')) closeLoginBox();
    else closeSignupBox();
  }
}
const submitBtn = document.querySelector('#loginBox .btn-dark');
submitBtn.addEventListener('click', function () {
  const emailInput = document.querySelector('#loginBox input[type="text"]');
  const passwordInput = document.querySelector('#loginBox input[type="password"]');
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email === '' || password === '') {
    alert('Bạn hãy nhập vào trường này');
    return;
  }

  if (!emailRegex.test(email)) {
    alert('Bạn nhập sai email, hãy nhập lại');
    return;
  }

  alert('Bạn đã đăng nhập thành công');
  emailInput.value = '';
  passwordInput.value = '';
  closeLoginBox();
});


// Lấy tất cả các phần tử slide trong carousel
const slides = document.querySelectorAll('.carousel-slide');
// Lấy nút điều hướng "tiếp" và "trước"
const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');
let current = 0;

document.getElementById("nutshopnow").addEventListener("click", function () {
  document.getElementById("gallery").scrollIntoView({
    behavior: "smooth",
    block: "start"
  })
})
function updateSlides() {
  slides.forEach(slide => {
    slide.classList.remove('active-slide', 'prev-slide', 'next-slide', 'prev-prev-slide', 'next-next-slide');
  });

  const total = slides.length;
  const prev = (current - 1 + total) % total;
  const next = (current + 1) % total;
  const prevPrev = (current - 2 + total) % total;
  const nextNext = (current + 2) % total;

  slides[current].classList.add('active-slide');
  slides[prev].classList.add('prev-slide');
  slides[next].classList.add('next-slide');
  slides[prevPrev].classList.add('prev-prev-slide');
  slides[nextNext].classList.add('next-next-slide');
}

nextBtn.addEventListener('click', () => {
  current = (current + 1) % slides.length;
  updateSlides();
});

prevBtn.addEventListener('click', () => {
  current = (current - 1 + slides.length) % slides.length;
  updateSlides();
});

updateSlides();
// chuyển động ảnh sau 3 giây
setInterval(() => {
  current = (current + 1) % slides.length;
  updateSlides();
}, 3000);
// slide anh2

fetch('https://69133755f34a2ff1170b224a.mockapi.io/Baigk')
  .then(res => res.json())
  .then(data => {
    const gallery = document.getElementById('gallery');
    data.forEach(item => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `<img src="${item.url}" alt="${item.name}" />`;
      gallery.appendChild(card);
    });
  })
  .catch(error => {
    console.error('Lỗi khi gọi API:', error);
    document.getElementById('gallery').innerText = 'Không thể tải dữ liệu từ API.';
  });
// nút view all di chuyển xuống slide 4
document.getElementById("viewall").addEventListener("click", function () {
  document.getElementById("slidedanhmuc").scrollIntoView({
    behavior: "smooth",
    block: "start"
  })
})
// nút di chuyển xuống slide 3
document.getElementById("chuyendenslide3").addEventListener("click", function () {
  document.getElementById("khungslide3").scrollIntoView({
    behavior: "smooth",
    block: "start"
  })
})
//SLIDE 4
document.addEventListener("DOMContentLoaded", () => {
  // Gắn sự kiện click cho ảnh
  // Gắn sự kiện click cho ảnh slide 4
  document.querySelectorAll('.anhkhung4').forEach(function (anh) {
    anh.addEventListener('click', function () {
      document.getElementById('anhPhongTo').src = this.src;
      var modalXemAnh = new bootstrap.Modal(document.getElementById('khungXemAnh'));
      modalXemAnh.show();
    });
  });
});

// di chuyển xuống slide 4 bởi nút 
document.getElementById("nutMoreCategories").addEventListener("click", function () {
  document.getElementById("slidedanhmuc").scrollIntoView({
    behavior: "smooth",
    block: "start"
  })
})

  // PHẦN NHẬP EMAIL NGƯỜI DÙNG ĐỂ GỬI
  // Hàm hiển thị bảng thông báo thành công
  function hienThongBaoThanhCong() {
    document.getElementById("successPopup").style.display = "flex";
  }

  // Hàm đóng bảng thông báo
  function dongThongBao() {
    document.getElementById("successPopup").style.display = "none";
  }

  // Xử lý khi người dùng nhấn nút gửi
  document.getElementById("formEmail").addEventListener("submit", function (suKien) {
    suKien.preventDefault(); // Ngăn form gửi mặc định

    const oEmail = document.getElementById("emailInput"); // Ô nhập email
    const baoLoi = document.getElementById("emailError");
    const email = oEmail.value.trim();
    const mauEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Nếu người dùng chưa nhập gì
    if (email === "") {
      baoLoi.innerText = "Please enter your email in this field.";
      baoLoi.style.display = "block";
      oEmail.classList.add("is-invalid");
      oEmail.focus();
      return;
    }

    // Nếu nhập sai định dạng email
    if (!mauEmail.test(email)) {
      baoLoi.innerText = "Invalid email. Please enter in correct format.";
      baoLoi.style.display = "block";
      oEmail.classList.add("is-invalid");
      oEmail.focus();
      return;
    }

    // Nếu email hợp lệ
    baoLoi.style.display = "none"; // Ẩn dòng chữ báo lỗi
    oEmail.classList.remove("is-invalid");
    hienThongBaoThanhCong();
    oEmail.value = "";
  });
