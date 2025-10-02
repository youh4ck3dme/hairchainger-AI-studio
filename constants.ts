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
            { id: "perm", price: 40.00 },
            { id: "hair_lightening", price: 40.00 },
            { id: "beard_coloring", price: 10.00 },
            { id: "grey_blending", price: 10.00 },
        ],
    },
    {
        categoryId: "mens_addons",
        services: [
            { id: "nose_waxing", price: 5.00 },
            { id: "ear_waxing", price: 5.00 },
            { id: "ear_candles", price: 10.00 },
            { id: "peel_black_mask", price: 10.00 },
        ],
    },
];


export const inspirationPromptsData = [
  { 
    id: "gatsbyGlamour",
    titleId: "inspiration_gatsby_title",
    descriptionId: "inspiration_gatsby_desc",
    promptId: "inspiration_gatsby_prompt",
    image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-time-machine-gatsby.jpg',
  },
  { 
    id: "vikingWarrior",
    titleId: "inspiration_viking_title",
    descriptionId: "inspiration_viking_desc",
    promptId: "inspiration_viking_prompt",
    image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-time-machine-viking.jpg',
  },
  { 
    id: "cyberpunkNeon",
    titleId: "inspiration_cyberpunk_title",
    descriptionId: "inspiration_cyberpunk_desc",
    promptId: "inspiration_cyberpunk_prompt",
    image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-time-machine-cyberpunk.jpg',
  },
  { 
    id: "rockstarRebel",
    titleId: "inspiration_rockstar_title",
    descriptionId: "inspiration_rockstar_desc",
    promptId: "inspiration_rockstar_prompt",
    image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-time-machine-rockstar.jpg',
  },
];

export const alterEgoPromptsData = [
  { 
    id: "secretAgent",
    titleId: "inspiration_agent_title",
    descriptionId: "inspiration_agent_desc",
    promptId: "inspiration_agent_prompt",
    image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-alter-ego-agent.jpg',
  },
  { 
    id: "popDiva",
    titleId: "inspiration_popdiva_title",
    descriptionId: "inspiration_popdiva_desc",
    promptId: "inspiration_popdiva_prompt",
    image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-alter-ego-popdiva.jpg',
  },
  { 
    id: "romanticHeroine",
    titleId: "inspiration_romantic_title",
    descriptionId: "inspiration_romantic_desc",
    promptId: "inspiration_romantic_prompt",
    image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-alter-ego-romantic.jpg',
  },
  { 
    id: "fantasyElf",
    titleId: "inspiration_elf_title",
    descriptionId: "inspiration_elf_desc",
    promptId: "inspiration_elf_prompt",
    image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/papi-alter-ego-elf.jpg',
  },
];

export const sosScenariosData = [
    {
        id: "frizzy",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.562L16.25 22.5l-.648-1.938a3.375 3.375 0 00-2.684-2.684L11.25 18l1.938-.648a3.375 3.375 0 002.684-2.684L16.25 13.5l.648 1.938a3.375 3.375 0 002.684 2.684L21.75 18l-1.938.648a3.375 3.375 0 00-2.684 2.684z" /></svg>`,
        titleId: "vto_sos_frizzy_title",
        descriptionId: "vto_sos_frizzy_desc",
        promptId: "vto_sos_frizzy_prompt",
        relatedProductIds: ["prod_001"],
    },
    {
        id: "lifeless",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" /></svg>`,
        titleId: "vto_sos_lifeless_title",
        descriptionId: "vto_sos_lifeless_desc",
        promptId: "vto_sos_lifeless_prompt",
        relatedProductIds: ["prod_002", "prod_003"],
    },
    {
        id: "badcut",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" /></svg>`,
        titleId: "vto_sos_badcut_title",
        descriptionId: "vto_sos_badcut_desc",
        promptId: "vto_sos_badcut_prompt",
        relatedProductIds: [],
    },
    {
        id: "damaged",
        icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>`,
        titleId: "vto_sos_damaged_title",
        descriptionId: "vto_sos_damaged_desc",
        promptId: "vto_sos_damaged_prompt",
        relatedProductIds: ["prod_004"],
    },
];


export const blogPosts = [
    {
        id: "colors2025",
        image: "https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/blog-colors-2025.jpg",
    },
    {
        id: "classicReimagined",
        image: "https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/blog-classic-reimagined.jpg",
    },
    {
        id: "5steps",
        image: "https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/blog-5-steps.jpg",
    },
    {
        id: "goldHaircare",
        image: "https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/blog-gold-haircare.jpg",
    }
];

export const teamMembers = [
    {
        id: 'papi',
        name: 'Papi',
        titleId: 'title_owner_stylist',
        bioId: 'bio_papi',
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/team-member-papi.jpg',
    },
    {
        id: 'julia',
        name: 'Júlia',
        titleId: 'title_color_specialist',
        bioId: 'bio_julia',
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/team-member-julia.jpg',
    },
    {
        id: 'martin',
        name: 'Martin',
        titleId: 'title_junior_stylist',
        bioId: 'bio_martin',
        image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/team-member-martin.jpg',
    },
];

export const products = [
    {
        id: "prod_001",
        nameId: "product_serum_name",
        descriptionId: "product_serum_desc",
        price: 28.50,
        image: "https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/product-serum.jpg",
    },
    {
        id: "prod_002",
        nameId: "product_shampoo_name",
        descriptionId: "product_shampoo_desc",
        price: 22.00,
        image: "https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/product-shampoo.jpg",
    },
     {
        id: "prod_003",
        nameId: "product_mousse_name",
        descriptionId: "product_mousse_desc",
        price: 19.90,
        image: "https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/product-mousse.jpg",
    },
    {
        id: "prod_004",
        nameId: "product_conditioner_name",
        descriptionId: "product_conditioner_desc",
        price: 23.00,
        image: "https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/product-conditioner.jpg",
    },
];


/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */
export const whatWeDoCards = [
  {
    id: 1,
    icon: `
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.4776 16.0124C19.4001 14.3624 20.45 12.0624 20.45 9.75C20.45 5.5625 16.9125 2.05 12.65 2.05C10.9 2.05 9.2875 2.6125 7.975 3.5625C7.975 3.5625 7.975 3.5625 7.9625 3.575C7.975 3.575 7.975 3.575 7.975 3.575C7.975 3.575 9.175 4.3875 9.925 5.375C10.6625 6.35 10.95 7.375 10.95 8.1625C10.95 8.875 10.7125 9.4875 10.35 10.025C10.275 10.1375 10.1875 10.25 10.1 10.35C9.52503 11.1375 8.71253 11.6 7.97503 11.75C7.30003 11.8875 6.66253 11.7625 6.13753 11.45C5.40003 11.025 4.90003 10.2875 4.80003 9.425C4.78753 9.325 4.78753 9.225 4.78753 9.125C4.78753 9.025 4.78753 8.925 4.78753 8.825C5.16253 6.95 6.38753 5.4125 8.01253 4.5C9.28753 3.8 10.9125 3.425 12.65 3.425C16.125 3.425 19.0625 6.275 19.0625 9.75C19.0625 11.575 18.275 13.25 17.0125 14.4125L10.375 21.05C10.375 21.05 10.375 21.05 10.3625 21.05C10.3625 21.05 10.3625 21.05 10.3625 21.05C11.5375 21.875 13.525 21.9625 15.0125 20.475L17.4776 16.0124Z"/>
        <path d="M10.3625 21.05C8.875 22.5375 6.8875 22.625 5.7125 21.8C4.5375 20.975 4.45 18.9875 5.9375 17.5L12.575 10.8625C12.575 10.8625 12.575 10.8625 12.5875 10.8625C12.5875 10.8625 12.5875 10.8625 12.5875 10.8625L10.3625 21.05Z"/>
      </svg>
    `,
    titleId: 'card_styling_title',
    subtitleId: 'card_styling_subtitle',
  },
  {
    id: 2,
    icon: `
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M19.333 2H4.667C3.194 2 2 3.194 2 4.667V19.333C2 20.806 3.194 22 4.667 22H19.333C20.806 22 22 20.806 22 19.333V4.667C22 3.194 20.806 2 19.333 2ZM8.281 16.994H5.219V7H8.281V16.994ZM12.923 16.994H9.861V7H12.923C15.115 7 16.51 8.358 16.51 10.497C16.51 12.636 15.115 14.006 12.923 14.006V16.994ZM12.923 12.449H11.418V8.551H12.923C14.085 8.551 14.802 9.244 14.802 10.497C14.802 11.75 14.085 12.449 12.923 12.449Z"/>
      </svg>
    `,
    titleId: 'card_coloring_title',
    subtitleId: 'card_coloring_subtitle',
  },
  {
    id: 3,
    icon: `
      <svg viewBox="0 0 16 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 12C8 14.2091 6.20914 16 4 16V8C6.20914 8 8 9.79086 8 12Z"/>
        <path d="M8 4C8 6.20914 6.20914 8 4 8V0C6.20914 0 8 1.79086 8 4Z" />
        <path d="M4 16C1.79086 16 0 17.7909 0 20C0 22.2091 1.79086 24 4 24V16Z" />
        <path d="M12 8C14.2091 8 16 9.79086 16 12C16 14.2091 14.2091 16 12 16V8Z" />
        <path d="M8 12C8 9.79086 9.79086 8 12 8V16C9.79086 16 8 14.2091 8 12Z"/>
      </svg>
    `,
    titleId: 'card_updos_title',
    subtitleId: 'card_updos_subtitle',
  },
  {
    id: 4,
    icon: `
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M21 21H3V3h18v18zM5 19h14V5H5v14z"/>
        <path d="M15.988 8.012H18v7.977h-2.012V8.012zM12 11h2.012v4.988H12V11zM8.012 13H10v2.988H8.012V13z"/>
      </svg>
    `,
    titleId: 'card_analysis_title',
    subtitleId: 'card_analysis_subtitle',
  },
  {
    id: 5,
    icon: `
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4C9.11 4 6.6 5.64 5.35 8.04C2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z"/>
      </svg>
    `,
    titleId: 'card_booking_title',
    subtitleId: 'card_booking_subtitle',
  },
  {
    id: 6,
    icon: `
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2a10 10 0 0 0-9.95 9h-2.05v2h2.05a10 10 0 0 0 19.9 0h2.05v-2h-2.05A10 10 0 0 0 12 2zm0 18a8 8 0 0 1-8-8h16a8 8 0 0 1-8 8z"/>
        <path d="M12 12a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/>
      </svg>
    `,
    titleId: 'card_virtual_try_on_title',
    subtitleId: 'card_virtual_try_on_subtitle',
  },
];

// New data for the PAPI HAIRCHANGER mode
export const hairchangerStyles = [
  // Women
  { id: 'w_long_straight', name: 'Long Straight', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Long_Straight.jpg' },
  { id: 'w_bobcut', name: 'Bobcut', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Bobcut.jpg' },
  { id: 'w_curtain_wavy', name: 'Curtain Wavy', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Curtain_Wavy.jpg' },
  { id: 'w_messy_bun', name: 'Messy Bun', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Messy_Bun.jpg' },
  { id: 'w_two_braids', name: 'Two Braids', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Two_Braids.jpg' },
  { id: 'w_loose_waves', name: 'Loose Waves', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Loose_Waves.jpg' },
  { id: 'w_side_bob', name: 'Side Bob', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Side_Bob.jpg' },
  { id: 'w_short_bob', name: 'Short Bob', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Short_Bob.jpg' },
  { id: 'w_top_bun', name: 'Top Bun', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Top_Bun.jpg' },
  { id: 'w_space_buns', name: 'Space Buns', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Space_Buns.jpg' },
  { id: 'w_wolf_cut_long', name: 'Wolf Cut Long', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Wolf_Cut_Long.jpg' },
  { id: 'w_beachy', name: 'Beachy', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Beachy.jpg' },
  { id: 'w_bobcut_wavy', name: 'Bobcut Wavy', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Bobcut_Wavy.jpg' },
  { id: 'w_medium_straight', name: 'Medium Straight', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Medium_Straight.jpg' },
  { id: 'w_afro', name: 'Afro', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Afro.jpg' },
  { id: 'w_bobcut_curly', name: 'Bobcut Curly', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Bobcut_Curly.jpg' },
  { id: 'w_gentle_waves', name: 'Gentle Waves', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Gentle_Waves.jpg' },
  { id: 'w_combover_female', name: 'Combover', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Combover.jpg' },
  { id: 'w_curly_bob', name: 'Curly Bob', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Curly_Bob.jpg' },
  { id: 'w_long_wavy', name: 'Long Wavy', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Long_Wavy_Female.jpg' },
  { id: 'w_pixie', name: 'Pixie', category: 'women', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Pixie.jpg' },
  // Men
  { id: 'm_wave_brunette', name: 'Wave Brunette', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Wave_Brunette.jpg' },
  { id: 'm_dark_wooly_curls', name: 'Dark Wooly Curls', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Dark_Wooly_Curls.jpg' },
  { id: 'm_blended_blonde_hair', name: 'Blended Blonde Hair', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Blended_Blonde_Hair.jpg' },
  { id: 'm_crewcut_purple', name: 'Crewcut Purple', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Crewcut_Purple.jpg' },
  { id: 'm_long_wavy_blonde', name: 'Long Wavy Blonde', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Long_Wavy_Blonde.jpg' },
  { id: 'm_long_straight_black', name: 'Long Straight Black', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Long_Straight_Black.jpg' },
  { id: 'm_parted_bangs', name: 'Parted Bangs', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Parted_Bangs.jpg' },
  { id: 'm_pixie_pink', name: 'Pixie Pink', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Pixie_Pink.jpg' },
  { id: 'm_bald', name: 'Bald', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Bald.jpg' },
  { id: 'm_buzzcut', name: 'Buzzcut', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Buzzcut.jpg' },
  { id: 'm_bowlcut', name: 'Bowlcut', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Bowlcut.jpg' },
  { id: 'm_short_curly', name: 'Short Curly', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Short_Curly.jpg' },
  { id: 'm_curtain', name: 'Curtain', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Curtain.jpg' },
  { id: 'm_crewcut', name: 'Crewcut', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Crewcut.jpg' },
  { id: 'm_long_wavy', name: 'Long Wavy', category: 'men', image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/hairchanger/Long_Wavy_Male.jpg' },
];