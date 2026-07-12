module.exports = [
  {
    name: 'Banquito Kong Gateway',
    type: 'key_auth',
    kong_admin_url: 'http://kong-gateway:8001',
    kong_api_key: 'banquito-konga',
    health_checks: false,
  },
];
