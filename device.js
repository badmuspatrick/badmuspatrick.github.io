// What the visitor is using: 'android', 'inapp' (Android, inside an app such as Instagram), 'iphone' or 'computer'.
const device = (ua, touchPoints = 0) =>
  /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && touchPoints > 1) ? 'iphone'
  : !/Android/.test(ua) ? 'computer'
  : /; wv\)|FBAN|FBAV|FB_IAB|Instagram|musical_ly|Bytedance|TikTok|Snapchat/i.test(ua) ? 'inapp' : 'android';
