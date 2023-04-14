export function formatAddress(address: string, small = true) {
  if (small) return address.substring(0, 6) + "..." + address.slice(-4)
  return address.substring(0, 14) + "..." + address.slice(-14)
}
