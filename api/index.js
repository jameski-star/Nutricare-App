// Vercel API routes handler
export default function handler(request, response) {
  const { method } = request;
  
  switch (method) {
    case 'GET':
      return handleGet(request, response);
    case 'POST':
      return handlePost(request, response);
    default:
      response.setHeader('Allow', ['GET', 'POST']);
      return response.status(405).json({ error: `Method ${method} Not Allowed` });
  }
}

function handleGet(request, response) {
  // Health check endpoint
  if (request.query.health === 'true') {
    return response.status(200).json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'NutriCare API'
    });
  }
  
  // Default response
  return response.status(200).json({
    message: 'NutriCare API is running',
    version: '1.0.0'
  });
}

function handlePost(request, response) {
  // Handle POST requests
  return response.status(200).json({
    message: 'POST request received',
    data: request.body
  });
}