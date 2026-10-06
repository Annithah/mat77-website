import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function officeCountry(office) {
  const raw = String(office?.country || '').trim()
  const source = raw || String(office?.label || '').replace(/^liaison:\s*/i, '').trim()
  if (!source) return ''
  return source
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
}

export function headlineLines(value, fallback = '') {
  const text = String(value || fallback).trim()
  if (!text) return ['']
  if (text.includes('|')) return text.split('|').map((part) => part.trim()).filter(Boolean)
  const words = text.split(/\s+/).filter(Boolean)
  if (words.length <= 2) return words
  return [words.slice(0, -1).join(' '), words[words.length - 1]]
}
