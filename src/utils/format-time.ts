/**
 * 格式化时间（简单版）
 * @param time 时间字符串
 * @returns 格式化后的时间
 */
export function formatTime(time: string): string {
  if (!time) return ''
  const date = new Date(time)
  return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`
}