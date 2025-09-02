const e = {
        requiredIf: "Required field",
        required: "Required field",
        minLength: "Field must be at least 8 characters long",
        minValue: "Field must be at least 5",
        email: "The email must be of the form example&#64;mail.com",
        sameAs: "Field must have the same value as Password",
        phone: "Phone must be of the form +999999999999",
        regex: "Please match the format requested."
    },
    t = {
        "online-generator": " online generator",
        "you-can-create": "You can create high quality ",
        "no-photoshop": " without Photoshop and PSD templates in 2 minutes. Enter data in all fields, upload your photo and signature, and click Generate button",
        "meta-description": "Create fake documents without Photoshop and PSD templates in 2 minutes. Generate fake documents fast with this AI-powered document generator.",
        title: "Fake Documents Generator — Verif Tools"
    },
    a = {
        base: {
            "date-picker": {
                btnCancel: "Cancel",
                btnSelect: "Select",
                errorMessage: "Invalid date",
                errorMessagePeriod: "Invalid time period"
            },
            "file-input": {
                "default-label": "Upload file",
                drop: "Drop file"
            },
            languages: {
                en: "English",
                ar: "Arabic",
                bn: "Bengali",
                de: "German",
                es: "Spanish",
                fa: "Farsi",
                fr: "French",
                hi: "Hindi",
                it: "Italian",
                ja: "Japanese",
                ko: "Korean",
                ms: "Malay",
                pt: "Portugues",
                ru: "Russian",
                tr: "Turkish",
                ur: "Urdu",
                vi: "Vietnamese",
                zh_hans: "Simplified Chinese"
            }
        },
        layout: {
            "generators-menu": {
                all: "All generators",
                show: "Show generators",
                hide: "Hide generators"
            },
            footer: "Verif Tools © 2020 - 2022",
            header: {
                logout: "Log out",
                signup: "Sign up",
                login: "Log in"
            },
            "left-side-menu": {
                online: "ONLINE",
                image: "IMAGE",
                generator: "GENERATOR"
            }
        },
        partials: {
            auth: {
                "email-or-login": "Email or login*",
                "email-or-login-placeholder": "Enter email or login",
                password: "Password*",
                "password-placeholder": "Enter password",
                email: "Email*",
                "email-placeholder": "Enter email",
                "password-confirmation": "Password confirmation*",
                "password-confirmation-placeholder": "Confirm password",
                "email-rules": "Only letters, digits and &commat; /. / + / - / _.",
                "password-rules": "The password must be at least 8 characters long, contain numbers and Latin letters, including capital letters, and must not coincide with the login."
            },
            cart: {
                amount: "Amount (USD)",
                "amount-placeholder": "Enter amount",
                "payment-system": "Payment system",
                "top-up": "Top up",
                "top-up-modal-p1": "To top up your balance, enter the amount and select a payment system.",
                "top-up-modal-p2": "Your balance will be updated after blockchain confirmation (through Coinbase)",
                "top-up-modal-p3": "Notice for USDT payments: only ERC20 are accepted !",
                "withdraw-title": "You can transfer money from the referral balance to the main balance or request a payment to a BTC wallet",
                "withdraw-to-balance": "Withdraw to balance",
                "withdraw-to-btc": "Withdraw to BTC",
                btc: "BTC",
                "btc-placeholder": "Enter btc wallet",
                qiwi: "Qiwi",
                coinbase: "Coinbase (Crypto)",
                wechat: "WeChat Pay",
                alipay: "Alipay",
                qqpay: "QQPay",
                payok_usdt_trc20: "Tether USDT (TRC20)",
                payok: "Visa, Qiwi, ЮMoney",
                skypay: "SkyPay (Sber, Tinkoff, MIR) $15 min"
            },
            "generator-step": {
                "input-fields": "Input fields",
                "not-necessary": "(not necessary)"
            },
            "generator-api": {
                api: "API",
                "api-description": "Now you can use your API for creating documents automatically. Please read this tutorial for our API."
            }
        }
    },
    o = {
        index: {
            "what-is-generate-online": "What is Verif Tools?",
            "generate-online-description": "Verif Tools is a service for creating high-quality photos of ID documents.",
            "generate-online-description2": "You can create passports, ID cards, driver's licenses, bills, and bank statements of different countries in just 2 minutes.",
            "generate-online-description3": "Legal usage of the service is your responsibility. By using the service, you must be aware of the local, state and federal laws in your jurisdiction and take sole responsibility for your actions.",
            "our-news": "Our News",
            "join-our": "Join our ",
            "telegram-channel": "Telegram channel",
            "news-description": "There is always the latest information and news. In addition, we often hold draws! Subscribe! ",
            "contact-us": "Contact Us",
            "need-help": "Need help? Write to ",
            support: "support"
        },
        cart: {
            balance: "Balance: ",
            "referral-balance": "Referral balance: ",
            "top-up": "Top up",
            withdraw: "Withdraw",
            cart: "Cart",
            history: "History",
            referrals: "Referrals",
            "cart-empty": "Your cart is empty :(",
            "table-header": {
                photo: "Photo",
                item: "Item",
                date: "Date",
                price: "Price",
                percent: "Percent",
                earnings: "Earnings"
            },
            buy: "Buy",
            "history-empty": "Your history is empty :(",
            "referrals-empty": "Your referrals are empty :(",
            "referral-statistic": "Referral registration statistic:",
            "referral-purchases": "Referral purchases"
        },
        generator: {
            step: "Step ",
            generate: "Generate",
            "generate-message": "Please make sure all fields are filled in correctly!",
            result: "Result:",
            "add-to-cart": "Add to cart",
            "download-without-watermark": "Download without watermark",
            statuses: {
                "loading-title": "Trying to connect to the server",
                "loading-description": "If you see this this message more than 10, please check your internet connection.",
                "not_in_queue-title": "Trying to connect to the server",
                "not_in_queue-description": "If you see this this message more than 10, please check your internet connection.",
                "in_queue-title": "Your request was added to queue",
                "in_queue-description": "Please wait until your request is started",
                "added-title": "Your request was added to queue",
                "added-description": "",
                "started-title": "Your request execution was started",
                "started-description": "Please wait 20-30 seconds",
                "restart-title": "Server is restarting",
                "restart-description": "Please wait 30-40 seconds",
                "mrz_error-title": "Data in fields is incorrect!",
                "mrz_error-description": "You probably entered the data in the fields in the wrong format. Please check that the data format matches the prompts in the fields.",
                "error-title": "Something went wrong!",
                "error-description": "An error occurred while processing your request, please try another photo or wait a bit.",
                "fail-title": "Failed!",
                "fail-description": "",
                "end-description": "Your result is already generated.",
                "end-title": "Success!",
                "user_code_error-title": "Error occurred while processing your data",
                "user_code_error-description": "An error occurred while processing your data, please check the fields carefully"
            }
        }
    },
    r = {
        "our-features": "Our features",
        quality: "High quality document templates with original fonts",
        barcodes: "Automatically generating valid PDF417 barcode and Code 128",
        mrz: "Automatically generating MRZ with valid check digits",
        "background-removing": "Automatically removing background from a photo of a person",
        types: "3 types of images (Photo, Scan, Print)",
        backgrounds: "30+ random backgrounds"
    },
    n = {
        "how-to-create-document": "How to create document on Verif Tools?",
        "something-went-wrong": "Something went wrong! How can I solve this problem?",
        "typical-problems": "Typical problems with generating images",
        "how-to-top-up-balance": "How to top up balance on Verif Tools?",
        "how-to-create-signature": "How to create signature?",
        "how-to-remove-photoshop-traces": "How to remove Photoshop traces from photos?",
        "referral-program-guide": "Referral program guide",
        "how-to-print-document": "How to print document and make selfie?",
        "verif-tools-api": "Verif Tools API",
        "other-question-support": "Other question? Write to support!",
        "signatures-title": "Don't have a signature?",
        "signatures-text": "You can create it yourself by following this",
        guide: "guide",
        "signatures-text-2": "or use these sample signatures:"
    },
    i = {
        title: "SSN Backside",
        description: "Our generator makes only the front side of the SSN. If you also need a back side, click on the photo with the corresponding background to download it."
    },
    s = {
        title: "Card backgrounds",
        description: "Choose the card background number you like and insert it into the field Card backgroud number."
    },
    l = "Download",
    c = {
        "generation-failed": "Generation failed",
        success: "Success",
        "added-to-cart": "Item added to cart",
        "cannot-init-recaptcha": "Cannot init recaptcha",
        "already-added": "Your item has already been added to the cart",
        "not-enough-funds": "You don't have enough funds in your account"
    },
    d = {
        validations: e,
        meta: t,
        components: a,
        pages: o,
        features: r,
        faq: n,
        ssn: i,
        cc: s,
        download: l,
        notyf: c
    };
export {
    s as cc, a as components, d as
    default, l as download, n as faq, r as features, t as meta, c as notyf, o as pages, i as ssn, e as validations
};