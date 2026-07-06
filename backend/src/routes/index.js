// ERGON - API Routes

const { Router } = require('express');
const router = Router();

// GET /api
router.get('/', (_req, res) => {
  res.json({
    service: 'Ergon API',
    version: '0.1.0',
    status: 'running',
  });
});

// POST /api/contact
router.post('/contact', (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Thiếu thông tin bắt buộc' });
  }

  console.log('📩 LIÊN HỆ MỚI:');
  console.log('   Họ tên:', name);
  console.log('   Email:', email);
  console.log('   Điện thoại:', phone || '(không có)');
  console.log('   Chủ đề:', subject || '(không có)');
  console.log('   Nội dung:', message);
  console.log('━━━━━━━━━━━━━━━━━━');

  res.json({ ok: true, message: 'Đã nhận thông tin liên hệ' });
});

// POST /api/register
router.post('/register', (req, res) => {
  const { name, phone, trade, address, type } = req.body;

  if (!name || !phone) {
    return res.status(400).json({ error: 'Thiếu thông tin bắt buộc' });
  }

  console.log(`📝 ĐĂNG KÝ ${type === 'worker' ? 'THỢ' : 'KHÁCH HÀNG'}:`);
  console.log('   Họ tên:', name);
  console.log('   Điện thoại:', phone);
  if (trade) console.log('   Ngành nghề:', trade);
  if (address) console.log('   Địa chỉ:', address);
  console.log('━━━━━━━━━━━━━━━━━━');

  res.json({ ok: true, message: 'Đăng ký thành công' });
});

module.exports = router;
