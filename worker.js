export default {
  async fetch(request, env) {
    // 只处理 POST 请求
    if (request.method !== 'POST') {
      return new Response('请发送 POST 请求', { status: 405 });
    }

    try {
      const { message } = await request.json();
      const response = await fetch('https://api.nvidia.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${env.NVIDIA_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'meta/llama3-70b-instruct',
          messages: [{ role: 'user', content: message }],
          temperature: 0.7
        })
      });
      const data = await response.json();
      return new Response(JSON.stringify(data), {
        headers: { 'Content-Type': 'application/json' }
      });
    } catch (err) {
      return new Response(err.message, { status: 500 });
    }
  }
}
