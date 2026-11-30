"""Kavach's voice: fixed warning lines in English and Hindi, generated once with
Sarvam Bulbul and cached, so a warning plays instantly instead of waiting."""

import asyncio
import logging

log = logging.getLogger("kavach.voice")

LANGS = {"en": "en-IN", "hi": "hi-IN"}

LINES = {
    "en": {
        "intro": "Hello, I am Kavach. I am here to keep this call safe.",
        "yellow": "Be careful. Do not share any OTP or send money.",
        "red": "This is a scam. Police never arrest anyone over the phone. Please hang up.",
        "red_otp_or_upi_pin": "Stop. Never share your OTP or UPI PIN. Banks never ask for it. Please hang up.",
        "red_remote_access_app": "Stop. Do not install any app or share your screen. This is a scam. Please hang up.",
        "red_family_emergency": "Stop. First call your family member on their own number. Do not send money.",
        "red_lottery_prize": "No real prize asks you to pay a fee. This is a scam. Please hang up.",
        "red_electricity_bill": "The electricity board never asks for payment like this. This is a scam. Please hang up.",
        "red_bank_kyc": "Banks never ask for KYC or OTP on a call. This is a scam. Please hang up.",
        "after_call": "Did you send any money?",
        "money_sent": "Do not worry. Call 1930 right now. Tell me what happened and I will write your complaint.",
        "safe": "Very good. You are safe.",
    },
    "hi": {
        "intro": "नमस्ते, मैं कवच हूँ। इस कॉल की सुरक्षा के लिए जुड़ी हूँ।",
        "yellow": "सावधान रहिए। किसी को OTP या पैसे मत दीजिए।",
        "red": "यह फ्रॉड है। पुलिस कभी फ़ोन पर अरेस्ट नहीं करती। फ़ोन काट दीजिए।",
        "red_otp_or_upi_pin": "रुकिए! OTP या UPI पिन किसी को मत बताइए। बैंक कभी नहीं पूछता। फ़ोन काट दीजिए।",
        "red_remote_access_app": "रुकिए! कोई ऐप डाउनलोड मत कीजिए, स्क्रीन शेयर मत कीजिए। यह फ्रॉड है। फ़ोन काट दीजिए।",
        "red_family_emergency": "रुकिए! पहले अपने परिवार वाले को सीधे उनके नंबर पर फ़ोन कीजिए। पैसे मत भेजिए।",
        "red_lottery_prize": "कोई इनाम पाने के लिए पैसे नहीं देने पड़ते। यह फ्रॉड है। फ़ोन काट दीजिए।",
        "red_electricity_bill": "बिजली विभाग ऐसे फ़ोन पर पैसे नहीं माँगता। यह फ्रॉड है। फ़ोन काट दीजिए।",
        "red_bank_kyc": "बैंक फ़ोन पर KYC या OTP नहीं माँगता। यह फ्रॉड है। फ़ोन काट दीजिए।",
        "after_call": "क्या आपने किसी को पैसे भेजे?",
        "money_sent": "घबराइए मत। तुरंत 1930 पर कॉल कीजिए। बताइए क्या हुआ, मैं शिकायत लिख दूँगी।",
        "safe": "बहुत अच्छा। आप सुरक्षित हैं।",
    },
}

SPEAKER = "priya"
_cache: dict[tuple[str, str], str] = {}
_lock = asyncio.Lock()


def norm_lang(lang: str | None) -> str:
    return lang if lang in LINES else "en"


def text(key: str, lang: str = "en") -> str:
    return LINES[norm_lang(lang)][key]


def warning_key(level: str, scam_type: str) -> str:
    if level == "yellow":
        return "yellow"
    specific = f"red_{scam_type}"
    return specific if specific in LINES["en"] else "red"


async def get_audio(client, key: str, lang: str = "en") -> str | None:
    """Base64 WAV for a line, or None (the browser then speaks it with its own voice)."""
    lang = norm_lang(lang)
    ck = (lang, key)
    if ck in _cache:
        return _cache[ck]
    if client is None or key not in LINES[lang]:
        return None
    async with _lock:
        if ck in _cache:
            return _cache[ck]
        try:
            resp = await client.text_to_speech.convert(
                text=LINES[lang][key], language_code=LANGS[lang], speaker=SPEAKER, model="bulbul:v3", pace=0.95,
            )
            _cache[ck] = resp.audios[0]
            return _cache[ck]
        except Exception as exc:
            log.warning("Text-to-speech failed for %s/%s: %s", lang, key, exc)
            return None


async def warm_up(client):
    """Pre-generate every line in both languages at startup so warnings never wait."""
    for lang in LINES:
        for key in LINES[lang]:
            await get_audio(client, key, lang)
    log.info("Voice ready: %d lines cached", len(_cache))
