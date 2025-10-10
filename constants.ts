import { Visit, Purchase, Product, TeamMember } from './types';

export const womensServices = [
    {
        categoryId: "womens_cut_styling",
        services: [
            { id: "womens_cut", price: 30.00 },
            { id: "blowdry_long", price: 30.00 },
            { id: "blowdry_medium", price: 20.00 },
            { id: "final_styling", price: 20.00 },
        ],
    },
    {
        categoryId: "womens_coloring",
        services: [
            { id: "color_cut_roots", price: 60.00 },
            { id: "color_roots", price: 45.00 },
            { id: "color_full", price: 70.00 },
            { id: "color_cut_full", price: 90.00 },
        ],
    },
    {
        categoryId: "womens_balayage_highlights",
        services: [
            { id: "balayage_full", price: 150.00 },
            { id: "balayage_retouch", price: 120.00 },
            { id: "highlights_roots", price: 120.00 },
            { id: "highlights_full", price: 150.00 },
        ],
    },
    {
        categoryId: "womens_bleaching_regeneration",
        services: [
            { id: "toner_cleansing", price: 100.00 },
            { id: "color_stripping", price: 160.00 },
            { id: "methamorphyc_quick", price: 35.00 },
            { id: "methamorphyc_exclusive", price: 50.00 },
            { id: "brazilian_keratin", price: 130.00 },
        ],
    },
    {
        categoryId: "womens_extensions_updos",
        services: [
            { id: "tape_in_application", price: 40.00 },
            { id: "tape_in_reapplication", price: 120.00 },
            { id: "braids", price: 30.00 },
            { id: "formal_updo", price: 40.00 },
        ],
    },
];

export const mensServices = [
     {
        categoryId: "mens_hair",
        services: [
            { id: "junior_cut", price: 15.00 },
            { id: "mens_cut", price: 19.00 },
        ],
    },
    {
        categoryId: "mens_beard_combos",
        services: [
            { id: "beard_trim", price: 12.00 },
            { id: "hair_beard_combo", price: 27.00 },
            { id: "mens_special_f", price: 40.00 },
            { id: "mens_special", price: 50.00 },
        ],
    },
    {
        categoryId: "mens_color",
        services: [
            // FIX: Completed the mens_color services and added the mens_addons category.
            { id: "perm", price: 50.00 },
            { id: "hair_lightening", price: 60.00 },
            { id: "beard_coloring", price: 20.00 },
            { id: "grey_blending", price: 25.00 },
        ],
    },
    {
        categoryId: "mens_addons",
        services: [
            { id: "nose_waxing", price: 8.00 },
            { id: "ear_waxing", price: 8.00 },
            { id: "ear_candles", price: 15.00 },
            { id: "peel_black_mask", price: 12.00 },
        ],
    }
];

// FIX: Added missing exports for constants used throughout the application.
export const teamMembers: TeamMember[] = [
    {
        id: 'papi',
        name: 'Róbert "Papi" Papcun',
        titleId: 'title_owner_stylist',
        bioId: 'bio_papi',
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/robert-papacun-portrait.jpg'
    },
    {
        id: 'julia',
        name: 'Júlia Vargová',
        titleId: 'title_color_specialist',
        bioId: 'bio_julia',
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-ig-2.jpg'
    },
    {
        id: 'martin',
        name: 'Martin Horváth',
        titleId: 'title_junior_stylist',
        bioId: 'bio_martin',
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-ig-3.jpg'
    }
];

export const products: Product[] = [
    {
        id: 'serum',
        nameId: 'product_serum_name',
        descriptionId: 'product_serum_desc',
        price: 24.99,
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-product-serum.jpg'
    },
    {
        id: 'shampoo',
        nameId: 'product_shampoo_name',
        descriptionId: 'product_shampoo_desc',
        price: 19.99,
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-product-shampoo.jpg'
    },
    {
        id: 'mousse',
        nameId: 'product_mousse_name',
        descriptionId: 'product_mousse_desc',
        price: 15.50,
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-product-mousse.jpg'
    },
    {
        id: 'conditioner',
        nameId: 'product_conditioner_name',
        descriptionId: 'product_conditioner_desc',
        price: 21.00,
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-product-conditioner.jpg'
    }
];

export const inspirationPromptsData = [
    {
        id: 'gatsby',
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-inspiration-gatsby.jpg',
        titleId: 'inspiration_gatsby_title',
        descriptionId: 'inspiration_gatsby_desc',
        promptId: 'inspiration_gatsby_prompt'
    },
    {
        id: 'viking',
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-inspiration-viking.jpg',
        titleId: 'inspiration_viking_title',
        descriptionId: 'inspiration_viking_desc',
        promptId: 'inspiration_viking_prompt'
    },
    {
        id: 'cyberpunk',
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-inspiration-cyberpunk.jpg',
        titleId: 'inspiration_cyberpunk_title',
        descriptionId: 'inspiration_cyberpunk_desc',
        promptId: 'inspiration_cyberpunk_prompt'
    },
    {
        id: 'rockstar',
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-inspiration-rockstar.jpg',
        titleId: 'inspiration_rockstar_title',
        descriptionId: 'inspiration_rockstar_desc',
        promptId: 'inspiration_rockstar_prompt'
    }
];

export const alterEgoPromptsData = [
    {
        id: 'agent',
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-alterego-agent.jpg',
        titleId: 'inspiration_agent_title',
        descriptionId: 'inspiration_agent_desc',
        promptId: 'inspiration_agent_prompt'
    },
    {
        id: 'popdiva',
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-alterego-popdiva.jpg',
        titleId: 'inspiration_popdiva_title',
        descriptionId: 'inspiration_popdiva_desc',
        promptId: 'inspiration_popdiva_prompt'
    },
    {
        id: 'romantic',
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-alterego-romantic.jpg',
        titleId: 'inspiration_romantic_title',
        descriptionId: 'inspiration_romantic_desc',
        promptId: 'inspiration_romantic_prompt'
    },
    {
        id: 'elf',
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-alterego-elf.jpg',
        titleId: 'inspiration_elf_title',
        descriptionId: 'inspiration_elf_desc',
        promptId: 'inspiration_elf_prompt'
    }
];

export const sosScenariosData = [
    {
        id: 'frizzy',
        iconId: 'sun' as const,
        titleId: 'vto_sos_frizzy_title',
        descriptionId: 'vto_sos_frizzy_desc',
        promptId: 'vto_sos_frizzy_prompt',
        relatedProductIds: ['serum'] as const
    },
    {
        id: 'lifeless',
        iconId: 'bar-chart' as const,
        titleId: 'vto_sos_lifeless_title',
        descriptionId: 'vto_sos_lifeless_desc',
        promptId: 'vto_sos_lifeless_prompt',
        relatedProductIds: ['shampoo', 'mousse'] as const
    },
    {
        id: 'badcut',
        iconId: 'scissors' as const,
        titleId: 'vto_sos_badcut_title',
        descriptionId: 'vto_sos_badcut_desc',
        promptId: 'vto_sos_badcut_prompt',
        relatedProductIds: ['mousse'] as const
    },
    {
        id: 'damaged',
        iconId: 'alert-triangle' as const,
        titleId: 'vto_sos_damaged_title',
        descriptionId: 'vto_sos_damaged_desc',
        promptId: 'vto_sos_damaged_prompt',
        relatedProductIds: ['conditioner', 'serum'] as const
    }
];

export const hairchangerStyles = [
    { id: 'w1', name: 'Long Wavy Layers', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-style-w-longwavy.jpg', category: 'women' as const },
    { id: 'w2', name: 'Chic Bob', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-style-w-bob.jpg', category: 'women' as const },
    { id: 'w3', name: 'Elegant Updo', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-style-w-updo.jpg', category: 'women' as const },
    { id: 'w4', name: 'Pixie Cut', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-style-w-pixie.jpg', category: 'women' as const },
    { id: 'w5', name: 'Curtain Bangs', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-style-w-curtainbangs.jpg', category: 'women' as const },
    { id: 'w6', name: 'Sleek Ponytail', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-style-w-ponytail.jpg', category: 'women' as const },
    { id: 'm1', name: 'Classic Taper Fade', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-style-m-taper.jpg', category: 'men' as const },
    { id: 'm2', name: 'Textured Crop', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-style-m-crop.jpg', category: 'men' as const },
    { id: 'm3', name: 'Slick Back', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-style-m-slickback.jpg', category: 'men' as const },
    { id: 'm4', name: 'Man Bun', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-style-m-manbun.jpg', category: 'men' as const },
    { id: 'm5', name: 'Buzz Cut', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-style-m-buzzcut.jpg', category: 'men' as const },
    { id: 'm6', name: 'Quiff', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-style-m-quiff.jpg', category: 'men' as const },
];

export const blogPosts = [
    {
        id: 'myStory',
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/robert-papacun-portrait.jpg'
    },
    {
        id: 'colors2025',
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-blog-colors.jpg'
    },
    {
        id: 'classicReimagined',
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-blog-classic.jpg'
    },
    {
        id: '5steps',
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-blog-5steps.jpg'
    },
    {
        id: 'goldHaircare',
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-blog-gold.jpg'
    }
];

export const whatWeDoCards = [
    { id: 'styling', iconId: 'scissors' as const, titleId: 'card_styling_title', subtitleId: 'card_styling_subtitle' },
    { id: 'coloring', iconId: 'palette' as const, titleId: 'card_coloring_title', subtitleId: 'card_coloring_subtitle' },
    { id: 'updos', iconId: 'swirl' as const, titleId: 'card_updos_title', subtitleId: 'card_updos_subtitle' },
    { id: 'analysis', iconId: 'bar-chart' as const, titleId: 'card_analysis_title', subtitleId: 'card_analysis_subtitle' },
    { id: 'booking', iconId: 'calendar' as const, titleId: 'card_booking_title', subtitleId: 'card_booking_subtitle' },
    { id: 'vto', iconId: 'wand' as const, titleId: 'card_virtual_try_on_title', subtitleId: 'card_virtual_try_on_subtitle' }
];

export const arHairColors = [
    { nameId: 'vto_ar_color_natural', value: [0, 0, 0], relatedProductIds: [] },
    { nameId: 'vto_ar_color_blonde', value: [0.8, 0.7, 0.4], relatedProductIds: ['shampoo'] },
    { nameId: 'vto_ar_color_brown', value: [0.3, 0.15, 0.05], relatedProductIds: ['conditioner'] },
    { nameId: 'vto_ar_color_red', value: [0.7, 0.1, 0.05], relatedProductIds: ['serum'] },
    { nameId: 'vto_ar_color_pink', value: [0.9, 0.5, 0.6], relatedProductIds: [] },
    { nameId: 'vto_ar_color_blue', value: [0.2, 0.4, 0.8], relatedProductIds: [] },
];

export const userVisitHistory: Visit[] = [
    {
        id: 'v1',
        date: '2024-06-15T14:00:00Z',
        stylistId: 'papi',
        serviceIds: ['mens_cut', 'beard_trim']
    },
    {
        id: 'v2',
        date: '2024-04-20T11:30:00Z',
        stylistId: 'julia',
        serviceIds: ['balayage_full']
    },
    {
        id: 'v3',
        date: '2024-02-10T16:00:00Z',
        stylistId: 'papi',
        serviceIds: ['mens_cut']
    },
];

export const userPurchaseHistory: Purchase[] = [
    {
        orderId: 'ORD123',
        date: '2024-06-15T15:00:00Z',
        items: [
            { productId: 'mousse', quantity: 1, price: 15.50 }
        ],
        total: 15.50
    },
    {
        orderId: 'ORD101',
        date: '2024-04-20T12:30:00Z',
        items: [
            { productId: 'shampoo', quantity: 1, price: 19.99 },
            { productId: 'conditioner', quantity: 1, price: 21.00 }
        ],
        total: 40.99
    }
];

export const userVipStatus = {
    levelId: 'profile_vip_level_gold',
    points: 1250,
    pointsToNextLevel: 750,
    memberSince: '2023-01-20T10:00:00Z'
};
