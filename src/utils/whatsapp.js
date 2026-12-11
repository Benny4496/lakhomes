export function createWhatsAppUrl(phoneNumber, message = '') {
  const normalizedPhoneNumber = phoneNumber.replace(/\D/g, '')

  if (!normalizedPhoneNumber) {
    throw new Error('A WhatsApp phone number must be configured.')
  }

  const query = message ? `?text=${encodeURIComponent(message)}` : ''

  return `https://wa.me/${normalizedPhoneNumber}${query}`
}

export function createProductMessage(product) {
  const details = [product.name, product.sku, product.category].filter(Boolean)

  return `Hello Lak Home, I am interested in ${details.join(' - ')}. Please share details and availability.`
}

export function createServiceMessage(serviceName) {
  return `Hello Lak Home, I would like to know more about ${serviceName}.`
}
