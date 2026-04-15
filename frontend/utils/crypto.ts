/**
 * دوال التشفير والفك على الجانب الأمامي
 * ملاحظة: هذا للتوضيح فقط. في الإنتاج، استخدم مكتبات متخصصة مثل TweetNaCl.js أو libsodium.js
 */

export class CryptoUtils {
  /**
   * تحويل نص إلى Base64
   */
  static toBase64(str: string): string {
    try {
      return btoa(unescape(encodeURIComponent(str)))
    } catch (e) {
      console.error('[Crypto] خطأ في تحويل Base64:', e)
      return ''
    }
  }

  /**
   * تحويل Base64 إلى نص
   */
  static fromBase64(str: string): string {
    try {
      return decodeURIComponent(escape(atob(str)))
    } catch (e) {
      console.error('[Crypto] خطأ في فك Base64:', e)
      return ''
    }
  }

  /**
   * توليد مفتاح عشوائي
   */
  static generateRandomKey(length: number = 32): string {
    const array = new Uint8Array(length)
    crypto.getRandomValues(array)
    return Array.from(array, (byte) => byte.toString(16).padStart(2, '0')).join('')
  }

  /**
   * التحقق من سلامة البيانات باستخدام Checksum
   */
  static async calculateHash(data: string): Promise<string> {
    const encoder = new TextEncoder()
    const dataBuffer = encoder.encode(data)
    const hashBuffer = await crypto.subtle.digest('SHA-256', dataBuffer)
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('')
  }

  /**
   * تحويل مفتاح عام من SPKI إلى CryptoKey
   */
  static async importPublicKey(publicKeySpki: string): Promise<CryptoKey> {
    const binaryString = atob(publicKeySpki)
    const bytes = new Uint8Array(binaryString.length)
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i)
    }

    return crypto.subtle.importKey(
      'spki',
      bytes.buffer,
      {
        name: 'RSASSA-PKCS1-v1_5',
        modulusLength: 2048,
        publicExponent: new Uint8Array([1, 0, 1]),
        hash: 'SHA-256',
      },
      true,
      ['verify']
    )
  }

  /**
   * التحقق من التوقيع الرقمي
   */
  static async verifySignature(
    publicKey: CryptoKey,
    signature: string,
    data: string
  ): Promise<boolean> {
    try {
      const signatureBytes = new Uint8Array(
        atob(signature)
          .split('')
          .map((c) => c.charCodeAt(0))
      )
      const dataBytes = new TextEncoder().encode(data)

      return await crypto.subtle.verify(
        'RSASSA-PKCS1-v1_5',
        publicKey,
        signatureBytes,
        dataBytes
      )
    } catch (e) {
      console.error('[Crypto] خطأ في التحقق من التوقيع:', e)
      return false
    }
  }

  /**
   * تجزئة النص (للمقارنة الآمنة)
   */
  static async hashPassword(password: string): Promise<string> {
    const encoder = new TextEncoder()
    const data = encoder.encode(password)
    const hashBuffer = await crypto.subtle.digest('SHA-256', data)
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('')
  }

  /**
   * التحقق من قوة كلمة المرور
   */
  static validatePasswordStrength(password: string): {
    isStrong: boolean
    score: number
    feedback: string[]
  } {
    const feedback: string[] = []
    let score = 0

    // التحقق من الطول
    if (password.length >= 8) {
      score += 1
    } else {
      feedback.push('يجب أن تكون كلمة المرور 8 أحرف على الأقل')
    }

    // التحقق من الأحرف الكبيرة
    if (/[A-Z]/.test(password)) {
      score += 1
    } else {
      feedback.push('أضف أحرفاً كبيرة')
    }

    // التحقق من الأحرف الصغيرة
    if (/[a-z]/.test(password)) {
      score += 1
    } else {
      feedback.push('أضف أحرفاً صغيرة')
    }

    // التحقق من الأرقام
    if (/\d/.test(password)) {
      score += 1
    } else {
      feedback.push('أضف أرقاماً')
    }

    // التحقق من الرموز الخاصة
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      score += 1
    } else {
      feedback.push('أضف رموزاً خاصة')
    }

    return {
      isStrong: score >= 4,
      score,
      feedback: feedback.length > 0 ? feedback : ['كلمة المرور قوية'],
    }
  }
}

export default CryptoUtils
