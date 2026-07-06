// ERGON — API Client
async function ergonAPI(method, path, data) {
  try {
    const res = await fetch(path, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: data ? JSON.stringify(data) : undefined,
    });
    return await res.json();
  } catch (e) {
    console.error('API Error:', e);
    return { error: 'Kết nối thất bại' };
  }
}
