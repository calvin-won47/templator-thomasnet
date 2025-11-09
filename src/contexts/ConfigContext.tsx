import React, { createContext, useContext } from 'react'

// 为 TypeScript 声明全局 APP_CONFIG
declare global {
  interface Window {
    APP_CONFIG: any
  }
}

const ConfigContext = createContext<any>(null)

export const ConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const config = window.APP_CONFIG
  return <ConfigContext.Provider value={config}>{children}</ConfigContext.Provider>
}

export const useConfig = () => {
  const context = useContext(ConfigContext)
  if (context === null) {
    throw new Error('useConfig 必须在 ConfigProvider 内部使用')
  }
  return context
}