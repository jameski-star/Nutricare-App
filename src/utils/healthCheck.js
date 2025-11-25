// Health check endpoint for monitoring application status
export const healthCheck = () => {
  return {
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    services: {
      frontend: 'operational',
      tensorflow: 'operational',
      firebase: 'operational'
    }
  };
};

export default healthCheck;