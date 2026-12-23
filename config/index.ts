import type { AppInfo } from '@/types/app'
export const APP_ID = `https://cloud.dify.ai/agents/01a2a398-8b4d-7034-839a-bc19d0d2e81f/access`
export const API_KEY = `app-oCxS8m1dbYMfb8zhXcuaScCV`
export const API_URL = `[https://api.dify.ai/v1](https://api.dify.ai/v1)`
export const APP_INFO: AppInfo = {
  title: 'dr.sherllock holmes',
  description: '',
  copyright: '',
  privacy_policy: '',
  default_language: 'en',
  disable_session_same_site: false, // set it to true if you want to embed the chatbot in an iframe
}

export const isShowPrompt = false
export const promptTemplate = 'I want you to act as a javascript console.'

export const API_PREFIX = '/api'

export const LOCALE_COOKIE_NAME = 'locale'

export const DEFAULT_VALUE_MAX_LEN = 48
