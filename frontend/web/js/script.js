// ERGON — Frontend Scripts

document.addEventListener('DOMContentLoaded', () => {

  // ── Mobile Menu ──
  const toggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // ── Active nav link on scroll ──
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  function highlightMenu() {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });
    navAnchors.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }

  window.addEventListener('scroll', highlightMenu);

  // ── Form helper ──
  async function submitForm(url, data, formEl, successEl) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        if (formEl) formEl.style.display = 'none';
        if (successEl) successEl.style.display = 'block';
      } else {
        alert('Có lỗi xảy ra. Vui lòng thử lại.');
      }
    } catch {
      alert('Không thể kết nối đến máy chủ.');
    }
  }

  function formData(form) {
    const inputs = form.querySelectorAll('input, select, textarea');
    const data = {};
    inputs.forEach(inp => {
      if (inp.name) data[inp.name] = inp.value;
    });
    return data;
  }

  // ── Contact Form ──
  const contactForm = document.getElementById('contactForm');
  const contactSuccess = document.getElementById('formSuccess');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = {
        name: contactForm.querySelector('input[type="text"]').value,
        email: contactForm.querySelector('input[type="email"]').value,
        phone: contactForm.querySelector('input[type="tel"]').value,
        subject: contactForm.querySelector('select')?.value || '',
        message: contactForm.querySelector('textarea').value,
      };
      await submitForm('/api/contact', data, contactForm, contactSuccess);
    });
  }

  // ── Register Worker ──
  const regWorker = document.getElementById('registerFormWorker');
  const regWorkerSuccess = document.createElement('div');
  regWorkerSuccess.className = 'form-success';
  regWorkerSuccess.innerHTML = '<div class="success-icon">✅</div><h3>Đăng ký thành công!</h3><p>Chúng tôi sẽ liên hệ bạn sớm để hướng dẫn các bước tiếp theo.</p>';
  if (regWorker) {
    regWorker.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = {
        name: regWorker.querySelector('input[type="text"]').value,
        phone: regWorker.querySelector('input[type="tel"]').value,
        trade: regWorker.querySelector('select').value,
        type: 'worker',
      };
      await submitForm('/api/register', data, regWorker, regWorkerSuccess);
      regWorker.parentElement.appendChild(regWorkerSuccess);
    });
  }

  // ── Register Customer ──
  const regCustomer = document.getElementById('registerFormCustomer');
  const regCustomerSuccess = document.createElement('div');
  regCustomerSuccess.className = 'form-success';
  regCustomerSuccess.innerHTML = '<div class="success-icon">✅</div><h3>Đăng ký thành công!</h3><p>Chúng tôi sẽ liên hệ bạn sớm để hỗ trợ tìm thợ phù hợp.</p>';
  if (regCustomer) {
    regCustomer.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = {
        name: regCustomer.querySelector('input[type="text"]').value,
        phone: regCustomer.querySelector('input[type="tel"]').value,
        address: regCustomer.querySelector('input[type="text"]').value,
        type: 'customer',
      };
      await submitForm('/api/register', data, regCustomer, regCustomerSuccess);
      regCustomer.parentElement.appendChild(regCustomerSuccess);
    });
  }

  console.log('Ergon loaded ✅');
});
