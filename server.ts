import express from "express";
import path from "path";
import crypto from "crypto";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

interface TrackingData {
  eventId?: string;
  fbclid?: string;
  fbc?: string;
  fbp?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  eventSourceUrl?: string;
  referrer?: string;
  userAgent?: string;
}

interface StoredLead {
  id: string;
  name: string;
  phone: string;
  profession: string;
  city?: string;
  source?: string;
  notes?: string;
  tracking?: TrackingData;
  createdAt: string;
  deliveredToTelegram: boolean;
  telegramError?: string;
  deliveredToFacebook?: boolean;
  facebookError?: string;
}

function hashSha256(value: string): string {
  if (!value) return "";
  return crypto.createHash("sha256").update(value.trim().toLowerCase()).digest("hex");
}

function formatTelegramMessage(lead: StoredLead): string {
  const isBali = lead.city === "bali";
  const isAstana = lead.city === "astana";
  const isAlmaty = lead.city === "almaty";
  const isBishkek = lead.city === "bishkek";
  const timeZone = isBali ? "Asia/Makassar" : (isAstana || isAlmaty) ? "Asia/Almaty" : isBishkek ? "Asia/Bishkek" : "Asia/Tashkent";
  const timeZoneLabel = isBali ? "WITA" : (isAstana || isAlmaty) ? "ALMT" : isBishkek ? "KGT" : "UZT";

  const dateStr = new Date(lead.createdAt).toLocaleString("ru-RU", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });

  const isKg = Boolean(
    lead.notes?.toLowerCase().includes("кыргыз") ||
    lead.source?.toLowerCase().includes("kg") ||
    lead.source?.toLowerCase().includes("кыргыз") ||
    lead.tracking?.eventSourceUrl?.includes("/kg")
  );

  const cityTag = isBali ? "БАЛИ 🇮🇩" : isAstana ? "АСТАНА 🇰🇿" : isAlmaty ? "АЛМАТЫ 🇰🇿" : isBishkek ? (isKg ? "БИШКЕК 🇰🇬 [КЫРГЫЗ ТИЛИ]" : "БИШКЕК 🇰🇬") : "ТАШКЕНТ 🇺🇿";
  const cityTitle = isBali ? "Бали (Индонезия 🇮🇩)" : isAstana ? "Астана (Клиника OSAM / Умай 🇰🇿)" : isAlmaty ? "Алматы (Казахстан 🇰🇿)" : isBishkek ? "Бишкек (Кыргызстан 🇰🇬)" : "Ташкент (Узбекистан 🇺🇿)";

  let message = isAstana
    ? `<b>⚡ НОВАЯ ЗАЯВКА В КЛИНИКУ OSAM (${cityTag}) со скидкой 50%</b>\n\n`
    : `<b>⚡ НОВАЯ ЗАЯВКА НА ТЕСТ-ДРАЙВ OLYLIFE (${cityTag}) с лендинга</b>\n\n`;
  message += `👤 <b>Имя:</b> ${escapeHtml(lead.name)}\n`;
  message += `📞 <b>Контакты:</b> ${escapeHtml(lead.phone)}\n`;
  message += `💼 <b>Профессия:</b> ${escapeHtml(lead.profession)}\n`;
  message += `📍 <b>Город:</b> ${cityTitle}\n`;
  if (isKg) {
    message += `🌐 <b>Язык страницы:</b> Кыргызский (ky/kg)\n`;
  }
  if (lead.source) {
    message += `📝 <b>Форма:</b> ${escapeHtml(lead.source)}\n`;
  }
  message += `🕒 <b>Время заявки:</b> ${dateStr} (${timeZoneLabel})`;

  // Маркетинговая атрибуция и UTM-метки
  if (lead.tracking) {
    const tr = lead.tracking;
    const hasUtm = Boolean(tr.utm_source || tr.utm_medium || tr.utm_campaign || tr.utm_content || tr.utm_term || tr.fbclid);

    if (hasUtm) {
      message += `\n\n🎯 <b>МАРКЕТИНГОВЫЕ МЕТКИ (META / UTM):</b>\n`;
      if (tr.utm_source) message += `• <b>UTM Source:</b> ${escapeHtml(tr.utm_source)}\n`;
      if (tr.utm_campaign) message += `• <b>UTM Campaign:</b> ${escapeHtml(tr.utm_campaign)}\n`;
      if (tr.utm_content) message += `• <b>UTM Content (Пост/Объявление):</b> ${escapeHtml(tr.utm_content)}\n`;
      if (tr.utm_medium) message += `• <b>UTM Medium:</b> ${escapeHtml(tr.utm_medium)}\n`;
      if (tr.utm_term) message += `• <b>UTM Term:</b> ${escapeHtml(tr.utm_term)}\n`;
      if (tr.fbclid) message += `• <b>FBCLID:</b> <code>${escapeHtml(tr.fbclid.substring(0, 24))}...</code>\n`;
    }
  }

  return message;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function sendToTelegram(text: string, token: string, chatId: string): Promise<{ success: boolean; error?: string }> {
  if (!token || !chatId) {
    return { success: false, error: "Telegram Bot Token или Chat ID не настроены в process.env" };
  }

  try {
    const url = `https://api.telegram.org/bot${token.trim()}/sendMessage`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId.trim(),
        text: text,
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });

    const data = (await response.json()) as { ok: boolean; description?: string };
    if (data.ok) {
      return { success: true };
    } else {
      return { success: false, error: data.description || "Ошибка Telegram API" };
    }
  } catch (err: any) {
    return { success: false, error: err?.message || "Сетевая ошибка при отправке в Telegram" };
  }
}

/**
 * Отправка события лида в Facebook Conversions API (Meta CAPI)
 */
async function sendToFacebookCAPI(
  lead: StoredLead,
  clientIp: string,
  clientUserAgent: string
): Promise<{ success: boolean; error?: string }> {
  const pixelId = process.env.FB_PIXEL_ID || "1420624392253746";
  const accessToken = process.env.FB_ACCESS_TOKEN || process.env.META_ACCESS_TOKEN || "";
  const testEventCode = process.env.FB_TEST_EVENT_CODE || process.env.META_TEST_EVENT_CODE || "";

  if (!pixelId || !accessToken) {
    return {
      success: false,
      error: "Meta Pixel ID или FB_ACCESS_TOKEN не задан в переменных окружения",
    };
  }

  try {
    const isBali = lead.city === "bali";
    const isAstana = lead.city === "astana";
    const isAlmaty = lead.city === "almaty";
    const isBishkek = lead.city === "bishkek";
    const tracking = lead.tracking || {};
    const normalizedPhone = lead.phone.replace(/\D/g, "");
    const hashedPhone = normalizedPhone ? hashSha256(normalizedPhone) : undefined;
    const hashedFirstName = lead.name ? hashSha256(lead.name) : undefined;

    // FBC: cookie _fbc или генерация из fbclid
    let fbc = tracking.fbc;
    if (!fbc && tracking.fbclid) {
      fbc = `fb.1.${Date.now()}.${tracking.fbclid}`;
    }

    const eventTime = Math.floor(new Date(lead.createdAt).getTime() / 1000);
    const eventId = tracking.eventId || lead.id;
    const eventSourceUrl = tracking.eventSourceUrl || (isBali ? "https://yarkozhivi.space/bali/" : isAstana ? "https://yarkozhivi.space/astana/" : isAlmaty ? "https://yarkozhivi.space/almaty/" : isBishkek ? "https://yarkozhivi.space/bishkek/" : "https://yarkozhivi.space/");

    const payload: any = {
      data: [
        {
          event_name: "Lead",
          event_time: eventTime,
          event_id: eventId,
          event_source_url: eventSourceUrl,
          action_source: "website",
          user_data: {
            ph: hashedPhone ? [hashedPhone] : undefined,
            fn: hashedFirstName ? [hashedFirstName] : undefined,
            client_ip_address: clientIp || undefined,
            client_user_agent: clientUserAgent || tracking.userAgent || undefined,
            fbc: fbc || undefined,
            fbp: tracking.fbp || undefined,
          },
          custom_data: {
            content_name: isBali ? "Заявка на тест-драйв OlyLife P90 (Бали)" : isAstana ? "Сеанс биохакинга OSAM (Астана) со скидкой 50%" : isAlmaty ? "Заявка на тест-драйв OlyLife P90 (Алматы)" : isBishkek ? "Заявка на тест-драйв OlyLife P90 (Бишкек)" : "Заявка на тест-драйв OlyLife P90 (Ташкент)",
            content_category: isAstana ? "Preventive Medicine & Biohacking" : "Wellness & Beauty",
            profession: lead.profession,
            lead_source: lead.source || "Website Form",
            currency: isBali ? "USD" : (isAstana || isAlmaty) ? "KZT" : isBishkek ? "KGS" : "UZS",
            value: isAstana ? 5000 : 0,
            utm_source: tracking.utm_source || undefined,
            utm_medium: tracking.utm_medium || undefined,
            utm_campaign: tracking.utm_campaign || undefined,
            utm_content: tracking.utm_content || undefined,
            utm_term: tracking.utm_term || undefined,
          },
        },
      ],
    };

    if (testEventCode) {
      payload.test_event_code = testEventCode.trim();
    }

    const url = `https://graph.facebook.com/v21.0/${pixelId.trim()}/events?access_token=${accessToken.trim()}`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = (await response.json()) as any;

    if (response.ok && data.events_received !== undefined) {
      return { success: true };
    } else {
      const errMsg = data.error?.message || data.error?.error_user_msg || JSON.stringify(data.error) || "Ошибка Meta Conversions API";
      console.warn("Meta CAPI Error:", errMsg);
      return { success: false, error: errMsg };
    }
  } catch (err: any) {
    console.error("Meta CAPI Network Error:", err);
    return { success: false, error: err?.message || "Сетевая ошибка при отправке в Meta Conversions API" };
  }
}

// Прием заявок с сайта
app.post("/api/leads", async (req, res) => {
  try {
    const { name, phone, profession, city, source, notes, tracking } = req.body;

    if (!name || !phone) {
      return res.status(400).json({ success: false, error: "Заполните имя и телефон" });
    }

    // Извлечение IP клиента и User Agent
    const clientIp = (req.headers["x-forwarded-for"]?.toString().split(",")[0].trim() || req.socket.remoteAddress || "").replace(/^::ffff:/, "");
    const clientUserAgent = req.headers["user-agent"] || "";

    // Парсинг cookies _fbp / _fbc из заголовков запроса при наличии
    let fbpFromCookie: string | undefined;
    let fbcFromCookie: string | undefined;
    if (req.headers.cookie) {
      const matchFbp = req.headers.cookie.match(/_fbp=([^;]+)/);
      if (matchFbp) fbpFromCookie = decodeURIComponent(matchFbp[1]);
      const matchFbc = req.headers.cookie.match(/_fbc=([^;]+)/);
      if (matchFbc) fbcFromCookie = decodeURIComponent(matchFbc[1]);
    }

    const mergedTracking: TrackingData = {
      ...(tracking || {}),
      fbp: tracking?.fbp || fbpFromCookie,
      fbc: tracking?.fbc || fbcFromCookie,
      userAgent: tracking?.userAgent || clientUserAgent,
    };

    const newLead: StoredLead = {
      id: mergedTracking.eventId || "lead_" + Date.now() + "_" + Math.random().toString(36).substring(2, 7),
      name: String(name).trim(),
      phone: String(phone).trim(),
      profession: String(profession || "Не указана").trim(),
      city: city ? String(city).trim() : undefined,
      source: source ? String(source).trim() : "Форма на сайте",
      notes: notes ? String(notes).trim() : undefined,
      tracking: mergedTracking,
      createdAt: new Date().toISOString(),
      deliveredToTelegram: false,
      deliveredToFacebook: false,
    };

    // 1. Отправка в Telegram (поддержка отдельных потоков для Бали, Астаны, Алматы и Бишкека)
    const isBali = newLead.city === "bali";
    const isAstana = newLead.city === "astana";
    const isAlmaty = newLead.city === "almaty";
    const isBishkek = newLead.city === "bishkek";
    const tgToken = (isBali && (process.env.BALI_TELEGRAM_BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN)) || (isAstana && (process.env.ASTANA_TELEGRAM_BOT_TOKEN || process.env.ALMATY_TELEGRAM_BOT_TOKEN)) || (isAlmaty && process.env.ALMATY_TELEGRAM_BOT_TOKEN) || (isBishkek && process.env.BISHKEK_TELEGRAM_BOT_TOKEN) || process.env.TELEGRAM_BOT_TOKEN || "";
    const tgChatId = (isBali && (process.env.BALI_TELEGRAM_CHAT_ID || process.env.TELEGRAM_CHAT_ID)) || (isAstana && (process.env.ASTANA_TELEGRAM_CHAT_ID || process.env.ALMATY_TELEGRAM_CHAT_ID)) || (isAlmaty && process.env.ALMATY_TELEGRAM_CHAT_ID) || (isBishkek && process.env.BISHKEK_TELEGRAM_CHAT_ID) || process.env.TELEGRAM_CHAT_ID || "";

    if (tgToken && tgChatId) {
      const tgResult = await sendToTelegram(formatTelegramMessage(newLead), tgToken, tgChatId);
      newLead.deliveredToTelegram = tgResult.success;
      if (!tgResult.success) {
        newLead.telegramError = tgResult.error;
      }
    }

    // 2. Отправка в Facebook Conversions API (CAPI)
    const fbAccessToken = process.env.FB_ACCESS_TOKEN || process.env.META_ACCESS_TOKEN || "";
    if (fbAccessToken) {
      const fbResult = await sendToFacebookCAPI(newLead, clientIp, clientUserAgent);
      newLead.deliveredToFacebook = fbResult.success;
      if (!fbResult.success) {
        newLead.facebookError = fbResult.error;
      }
    }

    res.json({
      success: true,
      leadId: newLead.id,
      deliveredToTelegram: newLead.deliveredToTelegram,
      deliveredToFacebook: newLead.deliveredToFacebook,
      message: "Заявка успешно обработана",
    });
  } catch (error: any) {
    console.error("Error processing lead:", error);
    res.status(500).json({ success: false, error: "Внутренняя ошибка сервера" });
  }
});

async function startServer() {
  // Canonical redirect for Bali subfolder (preserves query & UTM parameters)
  app.get(/^\/bali$/, (req, res) => {
    const query = req.url.includes("?") ? req.url.substring(req.url.indexOf("?")) : "";
    res.redirect(301, "/bali/" + query);
  });

  // Canonical redirect for Astana Imidzh Pro subfolder (preserves query & UTM parameters)
  app.get(/^\/astana-imidzhpro$/, (req, res) => {
    const query = req.url.includes("?") ? req.url.substring(req.url.indexOf("?")) : "";
    res.redirect(301, "/astana-imidzhpro/" + query);
  });

  // Canonical redirect for Astana Saule subfolder (preserves query & UTM parameters)
  app.get(/^\/astana-saule$/, (req, res) => {
    const query = req.url.includes("?") ? req.url.substring(req.url.indexOf("?")) : "";
    res.redirect(301, "/astana-saule/" + query);
  });

  // Canonical redirect for Astana subfolder (preserves query & UTM parameters)
  app.get(/^\/astana$/, (req, res) => {
    const query = req.url.includes("?") ? req.url.substring(req.url.indexOf("?")) : "";
    res.redirect(301, "/astana/" + query);
  });

  // Canonical redirect for Almaty subfolder (preserves query & UTM parameters)
  app.get(/^\/almaty$/, (req, res) => {
    const query = req.url.includes("?") ? req.url.substring(req.url.indexOf("?")) : "";
    res.redirect(301, "/almaty/" + query);
  });

  // Canonical redirect for Bishkek subfolder (preserves query & UTM parameters)
  app.get(/^\/bishkek$/, (req, res) => {
    const query = req.url.includes("?") ? req.url.substring(req.url.indexOf("?")) : "";
    res.redirect(301, "/bishkek/" + query);
  });

  // Canonical redirect for Kyrgyz page (/kg and /bishkek/kg)
  app.get(/^\/kg$/, (req, res) => {
    const query = req.url.includes("?") ? req.url.substring(req.url.indexOf("?")) : "";
    res.redirect(301, "/kg/" + query);
  });
  app.get(/^\/bishkek\/kg\/?$/, (req, res) => {
    const query = req.url.includes("?") ? req.url.substring(req.url.indexOf("?")) : "";
    res.redirect(301, "/kg/" + query);
  });

  // Vite middleware in dev mode (MPA mode so unknown URLs return 404 instead of index.html)
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "mpa",
    });
    app.use(vite.middlewares);
    app.use((req, res) => {
      res.status(404).sendFile(path.join(process.cwd(), "public", "404.html"));
    });
  } else {
    const distPath = path.join(process.cwd(), "dist");
    const notFoundHtml = path.join(distPath, "404.html");
    app.use(express.static(distPath));

    app.get("/", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    app.get(/^\/bali\/$/, (_req, res) => {
      res.sendFile(path.join(distPath, "bali", "index.html"));
    });
    app.get(/^\/astana-saule\/$/, (_req, res) => {
      res.sendFile(path.join(distPath, "astana-saule", "index.html"));
    });
    app.get(/^\/astana-imidzhpro\/$/, (_req, res) => {
      res.sendFile(path.join(distPath, "astana-imidzhpro", "index.html"));
    });
    app.get(/^\/astana\/$/, (_req, res) => {
      res.sendFile(path.join(distPath, "astana", "index.html"));
    });
    app.get(/^\/almaty\/$/, (_req, res) => {
      res.sendFile(path.join(distPath, "almaty", "index.html"));
    });
    app.get(/^\/kg\/$/, (_req, res) => {
      res.sendFile(path.join(distPath, "kg", "index.html"));
    });
    app.get(/^\/bishkek\/$/, (_req, res) => {
      res.sendFile(path.join(distPath, "bishkek", "index.html"));
    });

    app.use((_req, res) => {
      res.status(404).sendFile(notFoundHtml);
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`OlyLife landing server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
