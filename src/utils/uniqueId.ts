export function generateUniqueId(length = 12): string {
  const byteLength = Math.ceil((length * 3) / 4);
  const randomBytes = new Uint8Array(byteLength);
  crypto.getRandomValues(randomBytes);

  let binaryString = '';
  for (let i = 0; i < randomBytes.length; i++) {
    binaryString += String.fromCharCode(randomBytes[i]);
  }

  let base64String = btoa(binaryString);

  base64String = base64String.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

  if (base64String.length >= length) {
    return base64String.substring(0, length);
  } else {
    return base64String + generateUniqueId(length - base64String.length);
  }
}
