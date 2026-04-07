'use client'
import { useTheme } from "next-themes"
import { SunOutlined, MoonOutlined } from "@ant-design/icons"
import { useEffect, useState } from "react"

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])
  if (!mounted) return null

  return (
    <div 
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="cursor-pointer p-2 flex items-center justify-center transition-all rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
    >
      {theme === 'dark' ? (
        <SunOutlined className="text-[#ff7a00] text-xl" /> // Dark mode mein Orange Sun
      ) : (
        <MoonOutlined className="text-[#2874f0] text-xl" /> // Light mode mein Blue Moon
      )}
    </div>
  )
}