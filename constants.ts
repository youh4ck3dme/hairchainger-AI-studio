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


export const hairstylesData = [
  { 
    id: "platinumBlonde",
    prompt: "Change the person's hair to a stylish platinum blonde color.",
    image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/vto-hairstyle-platinum-blonde.jpg',
    descriptionId: "style_platinumBlonde_desc",
  },
  { 
    id: "fieryRed",
    prompt: "Give the person in the image vibrant, fiery red hair.",
    image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/vto-hairstyle-fiery-red.jpg',
    descriptionId: "style_fieryRed_desc",
  },
  { 
    id: "modernBob",
    prompt: "Give the person a chic, modern bob haircut.",
    image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/vto-hairstyle-modern-bob.jpg',
    descriptionId: "style_modernBob_desc",
  },
  { 
    id: "longCurls",
    prompt: "Transform the person's hair into long, flowing curls.",
    image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/vto-hairstyle-long-curls.jpg',
    descriptionId: "style_longCurls_desc",
  },
  {
    id: "longBeachWaves",
    prompt: "Transform the person's hair into long, flowing beach waves, keeping their original hair color.",
    image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/vto-hairstyle-beach-waves.jpg',
    descriptionId: "style_longBeachWaves_desc",
  },
  { 
    id: "braids",
    prompt: "Give the person in the image stylish braids.",
    image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/vto-hairstyle-braids.jpg',
    descriptionId: "style_braids_desc",
  },
  { 
    id: "pastelPink",
    prompt: "Change the person's hair color to a trendy pastel pink.",
    image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/vto-hairstyle-pastel-pink.jpg',
    descriptionId: "style_pastelPink_desc",
  },
  { 
    id: "silverUndercut",
    prompt: "Give the person a cool, modern silver undercut hairstyle.",
    image: 'https://storage.googleapis.com/aistudio-hosting/generative-ai-for-developers/assets/vto-hairstyle-silver-undercut.jpg',
    descriptionId: "style_silverUndercut_desc",
  },
];

export const blogPosts = [
    {
        id: "colors2025",
    },
    {
        id: "classicReimagined",
    },
    {
        id: "5steps",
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