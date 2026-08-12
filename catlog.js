const GAMES = [

    {
        id: "orbita-zero",

        type: "game",

        title: "Órbita Zero",

        tagline:
            "Puzzle espacial com física de gravidade",

        description:
            "Você controla a gravidade de pequenos planetas para guiar uma nave até o destino. 40 fases, sem tutorial chato — você aprende jogando.",

        platform: "pc",

        status: "disponivel",

        version: "1.2.0",

        size: "180 MB",

        featured: true,

        cover:
            "assets/jogos/orbita-zero/cover.jpg",

        hero:
            "assets/jogos/orbita-zero/hero.jpg",

        screenshots: [

            "assets/jogos/orbita-zero/screenshot-01.jpg",

            "assets/jogos/orbita-zero/screenshot-02.jpg",

            "assets/jogos/orbita-zero/screenshot-03.jpg"

        ],

        tags: [
            "Puzzle",
            "Física",
            "Single-player"
        ],

        downloads: [

            {
                label: "Windows",
                url: "#"
            },

            {
                label: "Linux",
                url: "#"
            }

        ],

        requirements: {

            minimum: {

                os: "Windows 10 64-bit",

                processor:
                    "Intel Core i3 ou equivalente",

                memory:
                    "4 GB RAM",

                graphics:
                    "GTX 750 / Radeon equivalente",

                storage:
                    "500 MB disponíveis"

            },

            recommended: {

                os: "Windows 10 / 11 64-bit",

                processor:
                    "Intel Core i5 ou equivalente",

                memory:
                    "8 GB RAM",

                graphics:
                    "GTX 1060 / RX 580",

                storage:
                    "1 GB disponíveis"

            }

        },

        changelog: [

            "v1.2.0 — 12 fases novas no modo Caos",

            "v1.1.0 — suporte a controle",

            "v1.0.0 — lançamento inicial"

        ]

    },


    {
        id: "recife-noturno",

        type: "game",

        title: "Recife Noturno",

        tagline:
            "Visual novel de investigação",

        description:
            "Uma detetive investiga desaparecimentos numa cidade litorânea fictícia. Narrativa ramificada, 3 finais possíveis.",

        platform: "mobile",

        status: "dev",

        version: "0.6.0-beta",

        size: "95 MB",

        featured: true,

        cover:
            "assets/jogos/recife-noturno/cover.jpg",

        hero:
            "assets/jogos/recife-noturno/hero.jpg",

        screenshots: [

            "assets/jogos/recife-noturno/screenshot-01.jpg",

            "assets/jogos/recife-noturno/screenshot-02.jpg"

        ],

        tags: [
            "Narrativa",
            "Mistério",
            "Visual Novel"
        ],

        downloads: [

            {
                label: "Baixar APK Beta",
                url: "#"
            }

        ],

        requirements: {

            minimum: {

                os: "Android 8.0+",

                processor:
                    "Processador ARM64",

                memory:
                    "2 GB RAM",

                graphics:
                    "GPU compatível com OpenGL ES 3.0",

                storage:
                    "200 MB"

            },

            recommended: {

                os: "Android 11+",

                processor:
                    "Snapdragon equivalente",

                memory:
                    "4 GB RAM",

                graphics:
                    "GPU moderna",

                storage:
                    "500 MB"

            }

        },

        changelog: [

            "v0.6.0 — capítulo 3 adicionado",

            "v0.5.2 — correção de save corrompido",

            "v0.5.0 — sistema de diálogo reescrito"

        ]

    },


    {
        id: "trilho-fantasma",

        type: "game",

        title: "Trilho Fantasma",

        tagline:
            "Roguelike de trem em fuga",

        description:
            "Cada vagão é uma sala procedural. Monte sua build enquanto foge de algo que persegue o trem pelos trilhos.",

        platform: "pc",

        status: "dev",

        version: "0.3.1-alpha",

        size: "310 MB",

        featured: true,

        cover:
            "assets/jogos/trilho-fantasma/cover.jpg",

        hero:
            "assets/jogos/trilho-fantasma/hero.jpg",

        screenshots: [

            "assets/jogos/trilho-fantasma/screenshot-01.jpg",

            "assets/jogos/trilho-fantasma/screenshot-02.jpg"

        ],

        tags: [
            "Roguelike",
            "Ação",
            "Procedural"
        ],

        downloads: [

            {
                label: "Baixar Alpha",
                url: "#"
            }

        ],

        requirements: {

            minimum: {

                os: "Windows 10",

                processor:
                    "Intel Core i3",

                memory:
                    "4 GB RAM",

                graphics:
                    "GTX 750",

                storage:
                    "1 GB"

            },

            recommended: {

                os: "Windows 10 / 11",

                processor:
                    "Intel Core i5",

                memory:
                    "8 GB RAM",

                graphics:
                    "GTX 1060",

                storage:
                    "2 GB"

            }

        },

        changelog: [

            "v0.3.1 — 2 chefes novos",

            "v0.3.0 — sistema de vagões procedurais",

            "v0.2.0 — primeira build jogável"

        ]

    },


    {
        id: "listamin",

        type: "app",

        title: "Listamin",

        tagline:
            "App de listas com foco em rotina",

        description:
            "Um app de tarefas minimalista, sem gamificação forçada nem notificação passivo-agressiva. Só a sua lista.",

        platform: "ambos",

        status: "disponivel",

        version: "2.0.1",

        size: "22 MB",

        featured: false,

        cover:
            "assets/apps/listamin/cover.jpg",

        hero:
            "assets/apps/listamin/hero.jpg",

        screenshots: [

            "assets/apps/listamin/screenshot-01.jpg",

            "assets/apps/listamin/screenshot-02.jpg"

        ],

        tags: [
            "Produtividade",
            "Utilitário"
        ],

        downloads: [

            {
                label: "Windows",
                url: "#"
            },

            {
                label: "Android APK",
                url: "#"
            }

        ],

        requirements: {

            minimum: {

                os: "Windows 10",

                processor:
                    "Intel Core 2 Duo",

                memory:
                    "2 GB RAM",

                graphics:
                    "Gráficos integrados",

                storage:
                    "100 MB"

            },

            recommended: {

                os: "Windows 10 / 11",

                processor:
                    "Intel Core i3",

                memory:
                    "4 GB RAM",

                graphics:
                    "Gráficos integrados",

                storage:
                    "200 MB"

            }

        },

        changelog: [

            "v2.0.1 — correção de sincronização",

            "v2.0.0 — modo escuro e widgets",

            "v1.0.0 — lançamento inicial"

        ]

    },


    {
        id: "pescaria-do-seu-ze",

        type: "game",

        title: "A Pescaria do Seu Zé",

        tagline:
            "Jogo casual de pesca contemplativa",

        description:
            "Sem pressa, sem timer, sem loja de itens. Sente na beira do rio, pesque e ouça o som da água.",

        platform: "mobile",

        status: "demo",

        version: "demo 0.1",

        size: "60 MB",

        featured: false,

        cover:
            "assets/jogos/pescaria/cover.jpg",

        hero:
            "assets/jogos/pescaria/hero.jpg",

        screenshots: [

            "assets/jogos/pescaria/screenshot-01.jpg"

        ],

        tags: [
            "Casual",
            "Relax",
            "Contemplativo"
        ],

        downloads: [

            {
                label: "Baixar Demo APK",
                url: "#"
            }

        ],

        requirements: {

            minimum: {

                os: "Android 8.0+",

                processor:
                    "ARM64",

                memory:
                    "2 GB RAM",

                graphics:
                    "OpenGL ES 3.0",

                storage:
                    "100 MB"

            },

            recommended: {

                os: "Android 11+",

                processor:
                    "Snapdragon equivalente",

                memory:
                    "4 GB RAM",

                graphics:
                    "GPU moderna",

                storage:
                    "200 MB"

            }

        },

        changelog: [

            "Demo 0.1 — primeira demo pública"

        ]

    },


    {
        id: "modulo-9",

        type: "game",

        title: "Módulo 9",

        tagline:
            "Sobrevivência em estação espacial isolada",

        description:
            "Gerencie oxigênio, energia e sanidade numa estação que está falhando aos poucos. Decisões custam recursos que não voltam.",

        platform: "pc",

        status: "dev",

        version: "0.1.4-pre-alpha",

        size: "140 MB",

        featured: false,

        cover:
            "assets/jogos/modulo-9/cover.jpg",

        hero:
            "assets/jogos/modulo-9/hero.jpg",

        screenshots: [

            "assets/jogos/modulo-9/screenshot-01.jpg"

        ],

        tags: [
            "Sobrevivência",
            "Sci-Fi",
            "Gerenciamento"
        ],

        downloads: [],

        requirements: {

            minimum: {

                os: "Windows 10",

                processor:
                    "Intel Core i3",

                memory:
                    "4 GB RAM",

                graphics:
                    "GTX 750",

                storage:
                    "1 GB"

            },

            recommended: {

                os: "Windows 10 / 11",

                processor:
                    "Intel Core i5",

                memory:
                    "8 GB RAM",

                graphics:
                    "GTX 1060",

                storage:
                    "2 GB"

            }

        },

        changelog: [

            "v0.1.4 — protótipo interno, sem build pública"

        ]

    }

];


const STATUS_LABEL = {

    disponivel: "Disponível",

    dev: "Em desenvolvimento",

    demo: "Demo"

};


const PLATFORM_LABEL = {

    pc: "PC",

    mobile: "Mobile",

    ambos: "PC + Mobile"

};


const DEVLOG = [

    {
        date: "10 ago 2026",
        game: "Órbita Zero",
        text:
            "Adicionado o modo Caos com 12 fases novas de dificuldade alta."
    },

    {
        date: "06 ago 2026",
        game: "Trilho Fantasma",
        text:
            "Primeiros dois chefes procedurais implementados e balanceados."
    },

    {
        date: "29 jul 2026",
        game: "Recife Noturno",
        text:
            "Capítulo 3 da história adicionado à build beta."
    },

    {
        date: "21 jul 2026",
        game: "Módulo 9",
        text:
            "Protótipo interno rodando — sistema de oxigênio funcional."
    },

    {
        date: "14 jul 2026",
        game: "Listamin",
        text:
            "Corrigido bug de sincronização entre dispositivos."
    }

];