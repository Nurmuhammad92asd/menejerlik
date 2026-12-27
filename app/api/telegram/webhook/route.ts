import { telegramAlphabet } from '@/lib/uzbek-alphabet'
import { NextResponse } from 'next/server'
import { askAI } from '@/lib/ai'
import { getUser, saveUser, normalizePhone } from '@/lib/users'

export const maxDuration = 60
const MINI_APP_URL = process.env.MINI_APP_URL ?? 'https://menejerlik.nurmuhammadtalatbekov.workers.dev'
const REGISTER_PROMPT = '🎓 MENEJERLIK BY NURMUHAMMAD\n\nPlatforma bepul! Kirish uchun faqat telefon raqamingizni tasdiqlang. Raqam ro‘yxatdan o‘tish va natijalarni akkauntingizga bog‘lash uchun saqlanadi.'
type TelegramChat = {
  id: number
  type?: string
  title?: string
  username?: string
}

type TelegramUser = {
  id: number
  is_bot?: boolean
  first_name?: string
  last_name?: string
  username?: string
}

type TelegramContact = {
  phone_number: string
  first_name?: string
  last_name?: string
  user_id?: number
}

type TelegramMessage = {
  message_id?: number
  chat: TelegramChat
  from?: TelegramUser
  text?: string
  contact?: TelegramContact
}

type TelegramCallbackQuery = {
  id: string
  from: TelegramUser
  data?: string
  message?: TelegramMessage
}

type TelegramUpdate = {
  update_id?: number
  message?: TelegramMessage
  callback_query?: TelegramCallbackQuery
}


async function telegram(
  method: string,
  payload: Record<string, unknown>,
): Promise<any> {
  const token =
    process.env.TELEGRAM_BOT_TOKEN

  if (!token) {
    console.error(
      '❌ TELEGRAM_BOT_TOKEN mavjud emas',
    )

    return null
  }

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/${method}`,
      {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
        },
        body: JSON.stringify(telegramAlphabet(payload)),
      },
    )

    let data: any = null

    try {
      data = await response.json()
    } catch {
      data = null
    }

    if (!response.ok) {
      console.error(
        'Telegram HTTP ERROR:',
        response.status,
        data,
      )
    }

    if (
      data &&
      data.ok === false
    ) {
      console.error(
        `Telegram ${method} ERROR:`,
        data,
      )
    }

    return data
  } catch (error) {
    console.error(
      `Telegram ${method} FETCH ERROR:`,
      error,
    )

    return null
  }
}

/*
 * =========================================================
 * SEND MESSAGE
 * =========================================================
 */

async function sendMessage(
  chatId: number,
  text: string,
  extra: Record<string, unknown> = {},
) {
  return telegram(
    'sendMessage',
    {
      chat_id: chatId,
      text: text.slice(0, 4000),
      ...extra,
    },
  )
}

/*
 * =========================================================
 * CALLBACK
 * =========================================================
 */

async function answerCallback(
  callbackId: string,
  text?: string,
) {
  return telegram(
    'answerCallbackQuery',
    {
      callback_query_id: callbackId,
      text,
      show_alert: false,
    },
  )
}

/*
 * =========================================================
 * TELEFON KLAVIATURASI
 * =========================================================
 *
 * request_contact faqat private chatda ishlaydi.
 * =========================================================
 */

const CONTACT_KEYBOARD = {
  reply_markup: {
    keyboard: [
      [
        {
          text: '📱 TELEFON RAQAMIMNI TASDIQLASH',
          request_contact: true,
        },
      ],
    ],
    resize_keyboard: true,
    one_time_keyboard: true,
    is_persistent: true,
  },
}

/*
 * =========================================================
 * KEYBOARDNI OLIB TASHLASH
 * =========================================================
 */

const REMOVE_KEYBOARD = {
  reply_markup: {
    remove_keyboard: true,
  },
}


const TEST_KEYBOARD = { reply_markup: { inline_keyboard: [[{ text: '🚀 BEPUL PLATFORMANI OCHISH', web_app: { url: MINI_APP_URL } }]] } }
async function sendAccessMessage(chatId: number, userId: number) {
  const user = await getUser(userId)
  const verified = Boolean(user?.phone && /^\+?\d{7,15}$/.test(user.phone))
  await sendMessage(chatId, verified ? '✅ Telefon tasdiqlangan. Barcha xizmatlar bepul!' : REGISTER_PROMPT, verified ? TEST_KEYBOARD : CONTACT_KEYBOARD)
}
export async function POST(request: Request) {
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET
  if (secret && request.headers.get('x-telegram-bot-api-secret-token') !== secret) {
    return NextResponse.json({ ok: false }, { status: 401 })
  }
  try {
    const update = await request.json() as TelegramUpdate
    if (update.callback_query) {
      const callback = update.callback_query
      await answerCallback(callback.id, 'Holat yangilandi')
      if (callback.message?.chat.type === 'private') await sendAccessMessage(callback.message.chat.id, callback.from.id)
      return NextResponse.json({ ok: true })
    }
    const message = update.message
    if (!message?.from || message.chat.type !== 'private') return NextResponse.json({ ok: true })
    const userId = message.from.id
    const chatId = message.chat.id
    const user = await getUser(userId)
    if (message.contact) {
      const phone = normalizePhone(message.contact.phone_number)
      if (message.contact.user_id !== userId || !/^\+\d{7,15}$/.test(phone)) {
        await sendMessage(chatId, 'Faqat o‘zingizning telefon raqamingizni yuboring.', CONTACT_KEYBOARD)
        return NextResponse.json({ ok: true })
      }
      await saveUser({ id: userId, name: [message.from.first_name, message.from.last_name].filter(Boolean).join(' ') || 'Foydalanuvchi', phone, registeredAt: user?.registeredAt ?? new Date().toISOString(), ...(user?.referredBy ? { referredBy: user.referredBy } : {}) })
      await sendMessage(chatId, '✅ Telefon raqamingiz tasdiqlandi.', REMOVE_KEYBOARD)
      await sendAccessMessage(chatId, userId)
    } else {
      const text = message.text?.trim() ?? ''
      const verified = Boolean(user?.phone && /^\+?\d{7,15}$/.test(user.phone))
      if (!verified || !text || text.startsWith('/') || text.includes('TEKSHIRISH') || text.includes('TESTLARNI BOSHLASH')) {
        await sendAccessMessage(chatId, userId)
      } else {
        const answer = await askAI(text)
        if (answer) await sendMessage(chatId, answer)
      }
    }
  } catch (error) {
    console.error('Telegram webhook error:', error)
  }
  return NextResponse.json({ ok: true })
}
export async function GET() {
  return NextResponse.json({ ok: true, service: 'Menejerlik Telegram Webhook', phoneRequired: true, groupRequired: false, requiredReferrals: 0, free: true })
}
