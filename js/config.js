/* =========================================================
   CONFIGURACIÓN PRINCIPAL
   ========================================================= */
export const CONFIG = {
    recipient: "Beli",
    sender: "El amor de tu vida",
    testMode: true,                 // false = bloquea días futuros según fecha real
    storageKey: "adviento-beli-v1",

    images: {
        mosaic: "assets/images/mosaic.jpeg",
        bgSnow: "assets/images/bg-snow.jpeg",
        bgSnow2: "assets/images/bg-snow-2.jpeg"
    },

    // Respuestas correctas de juegos (normalizadas a minúsculas sin tildes)
    answers: {
        dia13: ["navidad"],
        dia16: ["nuestra cancion", "nuestra canción"],
        dia18: [15],
        dia22: ["amor", "beli"],
        dia23: ["nube", "las nubes", "una nube"],
        caja3: ["beli"]
    },

    // Una recompensa por día (tipo + contenido)
    // Tipos: "letter" | "photo" | "song" | "coupon" | "gift"
    rewards: {
        1:  { type: "letter", title: "Para Beli", text: "Desde que llegaste, diciembre tiene otro color. Gracias por ser mi persona favorita en todos los meses del año. Te quiero infinito." },
        2:  { type: "coupon", emoji: "🫂", title: "Un abrazo de 10 segundos", desc: "Canjeable cuando quieras, sin fecha de caducidad. Válido para todos los días que me necesites.", code: "ABRAZO-10" },
        3:  { type: "photo", src: "assets/images/photos/3.jpg", caption: "Uno de mis momentos favoritos contigo" },
        4:  { type: "letter", title: "Pequeño recordatorio", text: "No sé si te lo digo lo suficiente: eres lo mejor que me ha pasado. Gracias por existir y por dejarme quererte." },
        5:  { type: "song", src: "assets/audio/songs/5.mp3", title: "Canción 1", sub: "Dedicada a ti, Beli" },
        6:  { type: "coupon", emoji: "🎬", title: "Elige película", desc: "Tú eliges la peli, yo preparo las palomitas. Sin quejas ni cambios de canal.", code: "PELI-1" },
        7:  { type: "photo", src: "assets/images/photos/7.jpg", caption: "Nuestra foto favorita" },
        8:  { type: "letter", title: "Para ti", text: "Cada día contigo es un regalo que no sabía que necesitaba. Gracias por tu paciencia, tu risa y tu forma de quererme." },
        9:  { type: "coupon", emoji: "🥞", title: "Desayuno sorpresa", desc: "Yo lo preparo y tú solo tienes que levantarte y sonreír.", code: "DESAYUNO-1" },
        10: { type: "song", src: "assets/audio/songs/10.mp3", title: "Canción 2", sub: "Para escucharla pensando en ti" },
        11: { type: "letter", title: "Te admiro", text: "Me encanta cómo eres, cómo piensas y cómo haces que todo sea más fácil cuando estás cerca." },
        12: { type: "photo", src: "assets/images/photos/12.jpg", caption: "Un día para recordar" },
        13: { type: "coupon", emoji: "💆", title: "Masaje de 15 minutos", desc: "Donde tú quieras: espalda, hombros o pies. Yo me encargo.", code: "MASAJE-15" },
        14: { type: "letter", title: "Gracias", text: "Gracias por acompañarme en este diciembre y en todos los días. Eres mi hogar y mi lugar favorito." },
        15: { type: "photo", src: "assets/images/photos/15.jpg", caption: "Así de bonita te ves siempre" },
        16: { type: "song", src: "assets/audio/songs/16.mp3", title: "Nuestra canción", sub: "La que siempre me recuerda a ti" },
        17: { type: "coupon", emoji: "🍝", title: "Cena romántica", desc: "Yo cocino, tú eliges la música. Prometo no quemar nada.", code: "CENA-1" },
        18: { type: "letter", title: "Lo que siento", text: "No hay distancia ni día que me haga dudar de lo que siento por ti. Eres mi persona." },
        19: { type: "photo", src: "assets/images/photos/19.jpg", caption: "Recuerdo que guardo con cariño" },
        20: { type: "coupon", emoji: "🧺", title: "Tarde de picnic", desc: "Tú eliges el sitio, yo llevo la comida y la manta.", code: "PICNIC-1" },
        21: { type: "letter", title: "Mi persona favorita", text: "De todas las casualidades del mundo, la mejor fue encontrarte. Te quiero, Beli." },
        22: { type: "photo", src: "assets/images/photos/22.jpg", caption: "Contigo todo es mejor" },
        23: { type: "song", src: "assets/audio/songs/23.mp3", title: "Canción 3", sub: "Para ti, con todo mi amor" },
        24: {
            type: "gift",
            title: "¡Feliz Navidad, Beli!",
            letter: "Mi amor: gracias por acompañarme en este diciembre y en todos los días del año. Eres mi persona favorita, mi risa y mi hogar. Espero que este pequeño calendario te haya sacado una sonrisa. Te quiero infinito.",
            photos: [
                { src: "assets/images/photos/3.jpg", caption: "Nuestro momento" },
                { src: "assets/images/photos/7.jpg", caption: "Siempre juntos" },
                { src: "assets/images/photos/12.jpg", caption: "Para recordar" }
            ],
            songs: [
                { src: "assets/audio/songs/5.mp3", title: "Nuestra canción 1", sub: "Siempre tú" }
            ],
            coupons: [
                { emoji: "💖", title: "Todo mi amor", desc: "Sin caducidad. Canjeable todos los días de nuestra vida.", code: "AMOR-INFINITO" }
            ]
        }
    }
};