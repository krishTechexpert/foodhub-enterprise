export const getHealthStatus = () => {
    return {
      status: "UP",
      service: "foodhub-backend",
      timestamp: new Date().toISOString(),
    };
  };