// Plain-text content slots. Keys are stable CMS field identifiers.
export const homepageSections = {
  "hero": "Opening headline",
  "overview": "Everyday conversations",
  "journey": "Three-step journey",
  "channels": "Channels",
  "workspace": "Dashboard introduction",
  "integrations": "Tool search",
  "voice": "Voice assistant",
  "sectors": "Sectors",
  "journal": "Journal",
  "closing": "Closing invitation",
  "heroScene": "Animated opening demo",
  "everyday": "Everyday conversation demos",
  "channelScene": "Channel conversation demos",
  "dashboard": "Dashboard demo",
  "voiceNotice": "Voice call notice"
} as const

export const homepageFields = [
  {
    "key": "hero_full_headline",
    "section": "hero",
    "label": "Optional full headline override (leave blank to use the three lines below)",
    "fr": "",
    "en": "",
    "maxLength": 180
  },
  {
    "key": "journey_first_contact",
    "section": "journey",
    "label": "Step 1 · label",
    "fr": "Le contact",
    "en": "First contact",
    "maxLength": 160
  },
  {
    "key": "journey_a_question_comes_in",
    "section": "journey",
    "label": "Step 1 · title",
    "fr": "Une question arrive.",
    "en": "A question comes in.",
    "maxLength": 160
  },
  {
    "key": "journey_a_call_or_message_reaches_one",
    "section": "journey",
    "label": "Step 1 · body",
    "fr": "Un appel ou un message arrive sur l’un de vos canaux activés.",
    "en": "A call or message reaches one of your enabled channels.",
    "maxLength": 183
  },
  {
    "key": "journey_hi_are_you_open_on_saturday",
    "section": "journey",
    "label": "Step 1 · customer",
    "fr": "Bonjour, êtes-vous ouverts samedi ?",
    "en": "Hi, are you open on Saturday?",
    "maxLength": 160
  },
  {
    "key": "journey_new_request_received",
    "section": "journey",
    "label": "Step 1 · answer",
    "fr": "Nouvelle demande reçue",
    "en": "New request received",
    "maxLength": 160
  },
  {
    "key": "journey_whatsapp_0941",
    "section": "journey",
    "label": "Step 1 · note",
    "fr": "WhatsApp · 09:41",
    "en": "WhatsApp · 09:41",
    "maxLength": 160
  },
  {
    "key": "journey_the_answer",
    "section": "journey",
    "label": "Step 2 · label",
    "fr": "La réponse",
    "en": "The answer",
    "maxLength": 160
  },
  {
    "key": "journey_ask_responds_from_your_content",
    "section": "journey",
    "label": "Step 2 · title",
    "fr": "ASK répond avec vos informations.",
    "en": "ASK responds from your content.",
    "maxLength": 160
  },
  {
    "key": "journey_the_assistant_answers_the_question_and",
    "section": "journey",
    "label": "Step 2 · body",
    "fr": "L’assistant répond à la question et propose la prochaine étape.",
    "en": "The assistant answers the question and offers the next step.",
    "maxLength": 189
  },
  {
    "key": "journey_yes_were_open_saturday_from_10",
    "section": "journey",
    "label": "Step 2 · answer",
    "fr": "Oui, nous sommes ouverts samedi de 10 h à 18 h. Souhaitez-vous prendre rendez-vous ? Quelle heure vous conviendrait ?",
    "en": "Yes, we’re open Saturday from 10 am to 6 pm. Shall I book you an appointment? What time works for you?",
    "maxLength": 351
  },
  {
    "key": "journey_assistant_response_example",
    "section": "journey",
    "label": "Step 2 · note",
    "fr": "Réponse de l’assistant · Exemple",
    "en": "Assistant response · Example",
    "maxLength": 160
  },
  {
    "key": "journey_the_handoff",
    "section": "journey",
    "label": "Step 3 · label",
    "fr": "Le relais",
    "en": "The handoff",
    "maxLength": 160
  },
  {
    "key": "journey_your_team_takes_over",
    "section": "journey",
    "label": "Step 3 · title",
    "fr": "Votre équipe prend la suite.",
    "en": "Your team takes over.",
    "maxLength": 160
  },
  {
    "key": "journey_for_a_specific_request_a_person",
    "section": "journey",
    "label": "Step 3 · body",
    "fr": "Pour une demande particulière, une personne retrouve le fil et le contexte disponible.",
    "en": "For a specific request, a person can pick up the conversation with available context.",
    "maxLength": 258
  },
  {
    "key": "journey_it_would_be_for_a_group",
    "section": "journey",
    "label": "Step 3 · customer",
    "fr": "Ce serait pour un groupe de six personnes.",
    "en": "It would be for a group of six people.",
    "maxLength": 160
  },
  {
    "key": "journey_of_course_ill_ask_alex_to",
    "section": "journey",
    "label": "Step 3 · answer",
    "fr": "Bien sûr. Je demande à Alex d’organiser votre venue à six et lui transmets notre échange. Vous n’aurez pas à tout répéter.",
    "en": "Of course. I’ll ask Alex to arrange your group booking and share our conversation, so you won’t need to repeat anything.",
    "maxLength": 366
  },
  {
    "key": "journey_human_handoff_example",
    "section": "journey",
    "label": "Step 3 · note",
    "fr": "Relais humain · Exemple",
    "en": "Human handoff · Example",
    "maxLength": 160
  },
  {
    "key": "dashboard_camille_laurent",
    "section": "dashboard",
    "label": "Conversation 1 · customer name",
    "fr": "Camille Laurent",
    "en": "Camille Laurent",
    "maxLength": 160
  },
  {
    "key": "dashboard_its_unlocked_camille_does_the_cable",
    "section": "dashboard",
    "label": "Conversation 1 · preview",
    "fr": "C’est déverrouillé, Camille. Le câble se retire ?",
    "en": "It’s unlocked, Camille. Does the cable come free?",
    "maxLength": 160
  },
  {
    "key": "dashboard_yes_charging_has_stopped_please_unlock",
    "section": "dashboard",
    "label": "Conversation 1 · question",
    "fr": "Oui, la recharge est terminée. Vous pouvez déverrouiller la prise.",
    "en": "Yes, charging has stopped. Please unlock the connector.",
    "maxLength": 198
  },
  {
    "key": "dashboard_its_unlocked_camille_you_can_gently",
    "section": "dashboard",
    "label": "Conversation 1 · reply",
    "fr": "C’est déverrouillé, Camille. Vous pouvez retirer le câble doucement. Est-ce qu’il se libère bien ?",
    "en": "It’s unlocked, Camille. You can gently remove the cable now. Does it come free?",
    "maxLength": 294
  },
  {
    "key": "dashboard_camille_confirmed_charging_had_stopped_and",
    "section": "dashboard",
    "label": "Conversation 1 · summary",
    "fr": "Camille a confirmé la fin de la recharge et autorisé le déverrouillage à distance. ASK a déverrouillé la prise et attend son retour.",
    "en": "Camille confirmed charging had stopped and approved the remote unlock. ASK unlocked the connector and is waiting for her reply.",
    "maxLength": 396
  },
  {
    "key": "dashboard_check_that_camille_can_remove_the",
    "section": "dashboard",
    "label": "Conversation 1 · next",
    "fr": "Vérifier avec Camille que le câble se retire.",
    "en": "Check that Camille can remove the cable.",
    "maxLength": 160
  },
  {
    "key": "dashboard_noah_martin",
    "section": "dashboard",
    "label": "Conversation 2 · customer name",
    "fr": "Noah Martin",
    "en": "Noah Martin",
    "maxLength": 160
  },
  {
    "key": "dashboard_what_time_works_for_you_on",
    "section": "dashboard",
    "label": "Conversation 2 · preview",
    "fr": "Quelle heure vous conviendrait samedi ?",
    "en": "What time works for you on Saturday?",
    "maxLength": 160
  },
  {
    "key": "dashboard_hi_are_you_open_on_saturday",
    "section": "dashboard",
    "label": "Conversation 2 · question",
    "fr": "Bonjour, êtes-vous ouverts samedi ?",
    "en": "Hi, are you open on Saturday?",
    "maxLength": 160
  },
  {
    "key": "dashboard_yes_noah_were_open_saturday_from",
    "section": "dashboard",
    "label": "Conversation 2 · reply",
    "fr": "Oui, Noah, nous sommes ouverts samedi de 10 h à 18 h. Souhaitez-vous prendre rendez-vous ? Dites-moi l’heure qui vous conviendrait et je vérifie les disponibilités.",
    "en": "Yes, Noah, we’re open Saturday from 10 am to 6 pm. Shall I book you an appointment? Tell me what time works for you and I’ll check availability.",
    "maxLength": 492
  },
  {
    "key": "dashboard_noah_wants_to_visit_on_saturday",
    "section": "dashboard",
    "label": "Conversation 2 · summary",
    "fr": "Noah souhaite venir samedi. ASK a indiqué les horaires et proposé un rendez-vous. Aucun créneau n’est encore réservé.",
    "en": "Noah wants to visit on Saturday. ASK shared the opening hours and offered an appointment. No time has been booked yet.",
    "maxLength": 354
  },
  {
    "key": "dashboard_ask_for_his_preferred_time_and",
    "section": "dashboard",
    "label": "Conversation 2 · next",
    "fr": "Recueillir l’horaire souhaité et vérifier le calendrier.",
    "en": "Ask for his preferred time and check the calendar.",
    "maxLength": 168
  },
  {
    "key": "dashboard_lina_moreau",
    "section": "dashboard",
    "label": "Conversation 3 · customer name",
    "fr": "Lina Moreau",
    "en": "Lina Moreau",
    "maxLength": 160
  },
  {
    "key": "dashboard_alex_is_taking_over_with_your",
    "section": "dashboard",
    "label": "Conversation 3 · preview",
    "fr": "Alex reprend avec le contexte de votre appel.",
    "en": "Alex is taking over with your call details.",
    "maxLength": 160
  },
  {
    "key": "dashboard_i_would_like_to_speak_with",
    "section": "dashboard",
    "label": "Conversation 3 · question",
    "fr": "Je souhaite parler à votre équipe.",
    "en": "I would like to speak with your team.",
    "maxLength": 160
  },
  {
    "key": "dashboard_of_course_lina_ill_connect_you",
    "section": "dashboard",
    "label": "Conversation 3 · reply",
    "fr": "Bien sûr, Lina. Je vous mets en relation avec Alex et lui transmets notre échange pour vous éviter de tout répéter. Préférez-vous rester en ligne ou être rappelée ?",
    "en": "Of course, Lina. I’ll connect you with Alex and share our conversation so you won’t need to repeat it. Would you prefer to hold or have Alex call you back?",
    "maxLength": 492
  },
  {
    "key": "dashboard_lina_wants_to_speak_to_a",
    "section": "dashboard",
    "label": "Conversation 3 · summary",
    "fr": "Lina souhaite parler à une personne. ASK propose un transfert vers Alex ou un rappel, avec le contexte de l’appel.",
    "en": "Lina wants to speak to a person. ASK offered a transfer to Alex or a callback, with the call context included.",
    "maxLength": 342
  },
  {
    "key": "dashboard_confirm_whether_lina_prefers_to_hold",
    "section": "dashboard",
    "label": "Conversation 3 · next",
    "fr": "Confirmer si Lina préfère attendre ou être rappelée.",
    "en": "Confirm whether Lina prefers to hold or get a callback.",
    "maxLength": 165
  },
  {
    "key": "dashboard_alex_bernard",
    "section": "dashboard",
    "label": "Conversation 4 · customer name",
    "fr": "Alex Bernard",
    "en": "Alex Bernard",
    "maxLength": 160
  },
  {
    "key": "dashboard_which_area_are_you_looking_in",
    "section": "dashboard",
    "label": "Conversation 4 · preview",
    "fr": "Dans quelle ville cherchez-vous une borne ?",
    "en": "Which area are you looking in?",
    "maxLength": 160
  },
  {
    "key": "dashboard_can_you_help_me_find_a",
    "section": "dashboard",
    "label": "Conversation 4 · question",
    "fr": "Pouvez-vous m’aider à trouver une borne ?",
    "en": "Can you help me find a charging station?",
    "maxLength": 160
  },
  {
    "key": "dashboard_of_course_which_town_or_nearby",
    "section": "dashboard",
    "label": "Conversation 4 · reply",
    "fr": "Bien sûr. Dans quelle ville ou près de quel point de repère êtes-vous ? Indiquez-moi aussi le modèle de votre véhicule et je cherche une borne compatible à proximité.",
    "en": "Of course. Which town or nearby landmark should I search around? Tell me your vehicle model too, and I’ll find a compatible charging station nearby.",
    "maxLength": 498
  },
  {
    "key": "dashboard_alex_is_looking_for_a_charger",
    "section": "dashboard",
    "label": "Conversation 4 · summary",
    "fr": "Alex cherche une borne de recharge. ASK demande sa zone de recherche et le modèle du véhicule pour trouver une borne compatible.",
    "en": "Alex is looking for a charger. ASK asked for an area and vehicle model to find a compatible station.",
    "maxLength": 384
  },
  {
    "key": "dashboard_find_a_charger_that_matches_his",
    "section": "dashboard",
    "label": "Conversation 4 · next",
    "fr": "Trouver une borne adaptée à sa zone et à son véhicule.",
    "en": "Find a charger that matches his area and vehicle.",
    "maxLength": 162
  },
  {
    "key": "dashboard_jules_petit",
    "section": "dashboard",
    "label": "Conversation 5 · customer name",
    "fr": "Jules Petit",
    "en": "Jules Petit",
    "maxLength": 160
  },
  {
    "key": "dashboard_would_you_prefer_a_call_or",
    "section": "dashboard",
    "label": "Conversation 5 · preview",
    "fr": "Vous préférez un appel ou continuer ici ?",
    "en": "Would you prefer a call or to continue here?",
    "maxLength": 160
  },
  {
    "key": "dashboard_where_can_i_find_your_contact",
    "section": "dashboard",
    "label": "Conversation 5 · question",
    "fr": "Où trouver vos informations de contact ?",
    "en": "Where can I find your contact details?",
    "maxLength": 160
  },
  {
    "key": "dashboard_our_details_are_on_the_contact",
    "section": "dashboard",
    "label": "Conversation 5 · reply",
    "fr": "Nos coordonnées sont dans la rubrique Contact. Vous pouvez aussi me dire ce dont vous avez besoin ici : je vous aide ou vous mets en relation avec la bonne personne. Vous préférez un appel ?",
    "en": "Our details are on the Contact page. You can also tell me what you need right here: I’ll help or connect you with the right person. Would you prefer a call?",
    "maxLength": 570
  },
  {
    "key": "dashboard_jules_asked_how_to_get_in",
    "section": "dashboard",
    "label": "Conversation 5 · summary",
    "fr": "Jules cherche à nous contacter. ASK lui a indiqué la rubrique Contact et proposé de poursuivre ici ou par téléphone.",
    "en": "Jules asked how to get in touch. ASK pointed to the Contact page and offered to continue here or arrange a call.",
    "maxLength": 348
  },
  {
    "key": "dashboard_find_out_what_he_needs_and",
    "section": "dashboard",
    "label": "Conversation 5 · next",
    "fr": "Préciser sa demande et son canal préféré.",
    "en": "Find out what he needs and how he prefers to talk.",
    "maxLength": 160
  },
  {
    "key": "dashboard_lou_dubois",
    "section": "dashboard",
    "label": "Conversation 6 · customer name",
    "fr": "Lou Dubois",
    "en": "Lou Dubois",
    "maxLength": 160
  },
  {
    "key": "dashboard_is_it_about_signing_in_a",
    "section": "dashboard",
    "label": "Conversation 6 · preview",
    "fr": "Un souci de connexion, de facture ou autre chose ?",
    "en": "Is it about signing in, a bill, or something else?",
    "maxLength": 160
  },
  {
    "key": "dashboard_i_have_a_question_about_my",
    "section": "dashboard",
    "label": "Conversation 6 · question",
    "fr": "J’ai une question sur mon compte.",
    "en": "I have a question about my account.",
    "maxLength": 160
  },
  {
    "key": "dashboard_i_can_help_lou_is_it",
    "section": "dashboard",
    "label": "Conversation 6 · reply",
    "fr": "Je vous aide, Lou. Il s’agit d’un souci de connexion, d’une facture ou d’une modification de vos coordonnées ? Dites-moi ce qui bloque et on regarde ça ensemble.",
    "en": "I can help, Lou. Is it about signing in, a bill, or updating your details? Tell me what’s going wrong and we’ll work through it together.",
    "maxLength": 483
  },
  {
    "key": "dashboard_lou_has_an_account_question_ask",
    "section": "dashboard",
    "label": "Conversation 6 · summary",
    "fr": "Lou a une question sur son compte. ASK cherche à préciser le sujet avant de proposer une solution.",
    "en": "Lou has an account question. ASK is clarifying the issue before suggesting a solution.",
    "maxLength": 294
  },
  {
    "key": "dashboard_identify_the_issue_and_guide_lou",
    "section": "dashboard",
    "label": "Conversation 6 · next",
    "fr": "Identifier le problème pour proposer la bonne démarche.",
    "en": "Identify the issue and guide Lou through the next step.",
    "maxLength": 165
  },
  {
    "key": "hero_your_customer",
    "section": "hero",
    "label": "Headline · first line",
    "fr": "Votre centre",
    "en": "Your customer",
    "maxLength": 160
  },
  {
    "key": "hero_contact_center",
    "section": "hero",
    "label": "Headline · second line",
    "fr": "de contact,",
    "en": "contact center,",
    "maxLength": 160
  },
  {
    "key": "hero_with_ai_built_in",
    "section": "hero",
    "label": "Headline · highlighted line",
    "fr": "avec l’IA intégrée.",
    "en": "with AI built in.",
    "maxLength": 160
  },
  {
    "key": "hero_bring_calls_and_messages_into_one",
    "section": "hero",
    "label": "Introduction",
    "fr": "Réunissez appels et messages dans un même tableau de bord. ASK s’appuie sur vos connaissances métier pour répondre et accompagner vos clients, avec votre équipe prête à prendre le relais.",
    "en": "Bring calls and messages into one dashboard. ASK answers using your business knowledge and helps customers take the next step, while your team can take over whenever needed.",
    "maxLength": 561
  },
  {
    "key": "hero_explore_the_product",
    "section": "hero",
    "label": "Product button label",
    "fr": "Explorer le produit",
    "en": "Explore the product",
    "maxLength": 160
  },
  {
    "key": "hero_book_a_demo",
    "section": "hero",
    "label": "Demo button label",
    "fr": "Réserver une démo",
    "en": "Book a demo",
    "maxLength": 160
  },
  {
    "key": "hero_voice_messages",
    "section": "hero",
    "label": "Channel tagline",
    "fr": "VOIX + MESSAGES",
    "en": "VOICE + MESSAGES",
    "maxLength": 160
  },
  {
    "key": "hero_discover",
    "section": "hero",
    "label": "Scroll link label",
    "fr": "Découvrir",
    "en": "Discover",
    "maxLength": 160
  },
  {
    "key": "overview_fewer_unanswered_questions",
    "section": "overview",
    "label": "Fewer unanswered questions.",
    "fr": "Moins de questions sans réponse.",
    "en": "Fewer unanswered questions.",
    "maxLength": 160
  },
  {
    "key": "overview_more_room_for_real_conversations",
    "section": "overview",
    "label": "More room for real conversations.",
    "fr": "Plus de place pour les vraies conversations.",
    "en": "More room for real conversations.",
    "maxLength": 160
  },
  {
    "key": "overview_ai_handles_the_everyday_your_team",
    "section": "overview",
    "label": "AI handles the everyday. Your team stays at the center.",
    "fr": "L’IA prend en charge le quotidien. Votre équipe reste au centre.",
    "en": "AI handles the everyday. Your team stays at the center.",
    "maxLength": 192
  },
  {
    "key": "channels_one_welcome",
    "section": "channels",
    "label": "One welcome,",
    "fr": "Un accueil,",
    "en": "One welcome,",
    "maxLength": 160
  },
  {
    "key": "channels_wherever",
    "section": "channels",
    "label": "wherever ",
    "fr": "partout où ",
    "en": "wherever ",
    "maxLength": 160
  },
  {
    "key": "channels_they_reach_you",
    "section": "channels",
    "label": "they reach you.",
    "fr": "ils vous parlent.",
    "en": "they reach you.",
    "maxLength": 160
  },
  {
    "key": "channels_calls_sms_whatsapp_instagram_telegram_and",
    "section": "channels",
    "label": "Calls, SMS, WhatsApp, Instagram, Telegram and web widget: choose th…",
    "fr": "Appels, SMS, WhatsApp, Instagram, Telegram et widget web : choisissez les canaux adaptés à votre activité.",
    "en": "Calls, SMS, WhatsApp, Instagram, Telegram and web widget: choose the channels that fit your business.",
    "maxLength": 318
  },
  {
    "key": "channels_channel_availability_depends_on_your_setup",
    "section": "channels",
    "label": "Channel availability depends on your setup.",
    "fr": "Canaux disponibles selon votre configuration.",
    "en": "Channel availability depends on your setup.",
    "maxLength": 160
  },
  {
    "key": "workspace_the_full_picture",
    "section": "workspace",
    "label": "The full picture.",
    "fr": "Une vue d’ensemble.",
    "en": "The full picture.",
    "maxLength": 160
  },
  {
    "key": "workspace_every_detail_within_reach",
    "section": "workspace",
    "label": "Every detail within reach.",
    "fr": "Le détail à portée de main.",
    "en": "Every detail within reach.",
    "maxLength": 160
  },
  {
    "key": "workspace_find_conversations_from_your_enabled_channels",
    "section": "workspace",
    "label": "Find conversations from your enabled channels in one workspace. Sel…",
    "fr": "Retrouvez les échanges de vos canaux activés dans un même espace. Choisissez une conversation dans cet aperçu et voyez comment l’IA et votre équipe peuvent se passer le relais.",
    "en": "Find conversations from your enabled channels in one workspace. Select a conversation in this preview and see how AI and your team can hand it over.",
    "maxLength": 528
  },
  {
    "key": "workspace_all_features",
    "section": "workspace",
    "label": "All features",
    "fr": "Toutes les fonctionnalités",
    "en": "All features",
    "maxLength": 160
  },
  {
    "key": "workspace_your_ask_interface_sample_data_try",
    "section": "workspace",
    "label": "Your ASK interface · Sample data · Try a conversation",
    "fr": "Votre interface ASK · Données fictives · Essayez une conversation",
    "en": "Your ASK interface · Sample data · Try a conversation",
    "maxLength": 195
  },
  {
    "key": "voice_hello_how_can_i_help",
    "section": "voice",
    "label": "Hello, how can I help?",
    "fr": "Bonjour, comment puis-je vous aider ?",
    "en": "Hello, how can I help?",
    "maxLength": 160
  },
  {
    "key": "voice_a_voice_that_welcomes",
    "section": "voice",
    "label": "A voice that welcomes.",
    "fr": "Une voix qui accueille.",
    "en": "A voice that welcomes.",
    "maxLength": 160
  },
  {
    "key": "voice_a_team_that_stays_close",
    "section": "voice",
    "label": "A team that stays close.",
    "fr": "Une équipe qui reste proche.",
    "en": "A team that stays close.",
    "maxLength": 160
  },
  {
    "key": "voice_define_the_questions_the_voice_assistant",
    "section": "voice",
    "label": "Define the questions the voice assistant can handle, the informatio…",
    "fr": "Définissez les questions que l’assistant vocal peut traiter, les informations qu’il utilise et les situations à transmettre à une personne.",
    "en": "Define the questions the voice assistant can handle, the information it uses, and the situations that need a person.",
    "maxLength": 417
  },
  {
    "key": "voice_try_the_voice_assistant",
    "section": "voice",
    "label": "Try the voice assistant",
    "fr": "Tester l’assistant vocal",
    "en": "Try the voice assistant",
    "maxLength": 160
  },
  {
    "key": "sectors_for_your_work",
    "section": "sectors",
    "label": "For your work.",
    "fr": "Pour votre métier.",
    "en": "For your work.",
    "maxLength": 160
  },
  {
    "key": "sectors_on_your_terms",
    "section": "sectors",
    "label": "On your terms.",
    "fr": "À votre manière.",
    "en": "On your terms.",
    "maxLength": 160
  },
  {
    "key": "sectors_explore_every_sector",
    "section": "sectors",
    "label": "Explore every sector",
    "fr": "Explorer tous les métiers",
    "en": "Explore every sector",
    "maxLength": 160
  },
  {
    "key": "journal_ideas_to_explore",
    "section": "journal",
    "label": "Ideas to explore.",
    "fr": "À lire, à explorer.",
    "en": "Ideas to explore.",
    "maxLength": 160
  },
  {
    "key": "journal_all_articles",
    "section": "journal",
    "label": "All articles",
    "fr": "Tous les articles",
    "en": "All articles",
    "maxLength": 160
  },
  {
    "key": "closing_what_comes_next_starts",
    "section": "closing",
    "label": "What comes next starts",
    "fr": "La suite commence",
    "en": "What comes next starts",
    "maxLength": 160
  },
  {
    "key": "closing_with",
    "section": "closing",
    "label": "with ",
    "fr": "par ",
    "en": "with ",
    "maxLength": 160
  },
  {
    "key": "closing_a_conversation",
    "section": "closing",
    "label": "a conversation.",
    "fr": "une conversation.",
    "en": "a conversation.",
    "maxLength": 160
  },
  {
    "key": "closing_show_us_how_your_customers_reach",
    "section": "closing",
    "label": "Show us how your customers reach you. Let’s explore what comes next.",
    "fr": "Montrez-nous comment vos clients vous parlent. Imaginons ensemble la suite.",
    "en": "Show us how your customers reach you. Let’s explore what comes next.",
    "maxLength": 225
  },
  {
    "key": "closing_lets_talk_about_your_project",
    "section": "closing",
    "label": "Let’s talk about your project",
    "fr": "Parlons de votre projet",
    "en": "Let’s talk about your project",
    "maxLength": 160
  },
  {
    "key": "closing_write_to_us",
    "section": "closing",
    "label": "Write to us",
    "fr": "Nous écrire",
    "en": "Write to us",
    "maxLength": 160
  },
  {
    "key": "heroScene_the_message",
    "section": "heroScene",
    "label": "The message",
    "fr": "Le message",
    "en": "The message",
    "maxLength": 160
  },
  {
    "key": "heroScene_the_ai_response",
    "section": "heroScene",
    "label": "The AI response",
    "fr": "La réponse IA",
    "en": "The AI response",
    "maxLength": 160
  },
  {
    "key": "heroScene_human_handoff",
    "section": "heroScene",
    "label": "Human handoff",
    "fr": "Le relais humain",
    "en": "Human handoff",
    "maxLength": 160
  },
  {
    "key": "heroScene_one_workspace",
    "section": "heroScene",
    "label": "One workspace",
    "fr": "Un seul dashboard",
    "en": "One workspace",
    "maxLength": 160
  },
  {
    "key": "heroScene_hi_my_charging_cable_is_stuck",
    "section": "heroScene",
    "label": "Hi, my charging cable is stuck.",
    "fr": "Bonjour, le câble de ma borne est bloqué.",
    "en": "Hi, my charging cable is stuck.",
    "maxLength": 160
  },
  {
    "key": "heroScene_a_new_message",
    "section": "heroScene",
    "label": "A new message",
    "fr": "Un nouveau message",
    "en": "A new message",
    "maxLength": 160
  },
  {
    "key": "heroScene_ask_responds",
    "section": "heroScene",
    "label": "ASK responds",
    "fr": "ASK répond",
    "en": "ASK responds",
    "maxLength": 160
  },
  {
    "key": "heroScene_has_charging_stopped_confirm_and_ill",
    "section": "heroScene",
    "label": "Has charging stopped? Confirm and I’ll unlock the connector for you.",
    "fr": "La recharge est terminée ? Confirmez et je déverrouille la prise pour vous.",
    "en": "Has charging stopped? Confirm and I’ll unlock the connector for you.",
    "maxLength": 225
  },
  {
    "key": "heroScene_action_after_your_confirmation",
    "section": "heroScene",
    "label": "Action after your confirmation",
    "fr": "Action après votre confirmation",
    "en": "Action after your confirmation",
    "maxLength": 160
  },
  {
    "key": "heroScene_human_handoff_2",
    "section": "heroScene",
    "label": "Human handoff",
    "fr": "Relais humain",
    "en": "Human handoff",
    "maxLength": 160
  },
  {
    "key": "heroScene_camille_i_have_the_context_ill",
    "section": "heroScene",
    "label": "Camille, I have the context. I’ll take it from here.",
    "fr": "Camille, j’ai le contexte. Je prends le relais.",
    "en": "Camille, I have the context. I’ll take it from here.",
    "maxLength": 160
  },
  {
    "key": "heroScene_your_team",
    "section": "heroScene",
    "label": "Your team",
    "fr": "Votre équipe",
    "en": "Your team",
    "maxLength": 160
  },
  {
    "key": "heroScene_every_conversation_in_one_place",
    "section": "heroScene",
    "label": "Every conversation. In one place.",
    "fr": "Tous vos échanges. Au même endroit.",
    "en": "Every conversation. In one place.",
    "maxLength": 160
  },
  {
    "key": "heroScene_explore_the_animated_demonstration",
    "section": "heroScene",
    "label": "Explore the animated demonstration",
    "fr": "Explorer la démonstration animée",
    "en": "Explore the animated demonstration",
    "maxLength": 160
  },
  {
    "key": "heroScene_illustrative_interface_sample_data",
    "section": "heroScene",
    "label": "Illustrative interface · Sample data",
    "fr": "Votre interface ASK · Données fictives",
    "en": "Illustrative interface · Sample data",
    "maxLength": 160
  },
  {
    "key": "heroScene_resume_playback",
    "section": "heroScene",
    "label": "Resume playback",
    "fr": "Reprendre la lecture",
    "en": "Resume playback",
    "maxLength": 160
  },
  {
    "key": "everyday_are_you_open_on_saturday",
    "section": "everyday",
    "label": "Are you open on Saturday?",
    "fr": "Vous êtes ouverts samedi ?",
    "en": "Are you open on Saturday?",
    "maxLength": 160
  },
  {
    "key": "everyday_yes_from_10_am_to_6",
    "section": "everyday",
    "label": "Yes, from 10 am to 6 pm. Shall I book you an appointment? Tell me w…",
    "fr": "Oui, de 10 h à 18 h. Souhaitez-vous prendre rendez-vous ? Dites-moi l’heure qui vous conviendrait.",
    "en": "Yes, from 10 am to 6 pm. Shall I book you an appointment? Tell me what time works for you.",
    "maxLength": 294
  },
  {
    "key": "everyday_from_your_opening_hours",
    "section": "everyday",
    "label": "From your opening hours",
    "fr": "À partir de vos horaires",
    "en": "From your opening hours",
    "maxLength": 160
  },
  {
    "key": "everyday_web_widget",
    "section": "everyday",
    "label": "Web widget",
    "fr": "Widget web",
    "en": "Web widget",
    "maxLength": 160
  },
  {
    "key": "everyday_how_can_i_track_my_order",
    "section": "everyday",
    "label": "How can I track my order?",
    "fr": "Comment suivre ma commande ?",
    "en": "How can I track my order?",
    "maxLength": 160
  },
  {
    "key": "everyday_the_tracking_link_is_in_your",
    "section": "everyday",
    "label": "The tracking link is in your confirmation email. Can’t find it? Sha…",
    "fr": "Le suivi est dans votre e-mail de confirmation. Vous ne le retrouvez pas ? Donnez-moi votre référence de commande et je vérifie où en est la livraison.",
    "en": "The tracking link is in your confirmation email. Can’t find it? Share your order reference and I’ll check the delivery status for you.",
    "maxLength": 453
  },
  {
    "key": "everyday_from_your_order_tracking",
    "section": "everyday",
    "label": "From your order tracking",
    "fr": "À partir de votre suivi de commandes",
    "en": "From your order tracking",
    "maxLength": 160
  },
  {
    "key": "everyday_calls",
    "section": "everyday",
    "label": "Calls",
    "fr": "Appels",
    "en": "Calls",
    "maxLength": 160
  },
  {
    "key": "everyday_id_rather_speak_to_someone",
    "section": "everyday",
    "label": "I’d rather speak to someone.",
    "fr": "Je préfère en parler à quelqu’un.",
    "en": "I’d rather speak to someone.",
    "maxLength": 160
  },
  {
    "key": "everyday_of_course_lina_ill_connect_you",
    "section": "everyday",
    "label": "Of course, Lina. I’ll connect you with Alex and share what we’ve di…",
    "fr": "Bien sûr, Lina. Je vous mets en relation avec Alex et lui transmets notre échange pour vous éviter de tout répéter.",
    "en": "Of course, Lina. I’ll connect you with Alex and share what we’ve discussed, so you won’t have to start over.",
    "maxLength": 345
  },
  {
    "key": "everyday_your_team_takes_over",
    "section": "everyday",
    "label": "Your team takes over",
    "fr": "Votre équipe prend le relais",
    "en": "Your team takes over",
    "maxLength": 160
  },
  {
    "key": "everyday_sample_conversation",
    "section": "everyday",
    "label": "Sample conversation",
    "fr": "Exemple de conversation",
    "en": "Sample conversation",
    "maxLength": 160
  },
  {
    "key": "everyday_your_customer",
    "section": "everyday",
    "label": "Your customer",
    "fr": "Votre client",
    "en": "Your customer",
    "maxLength": 160
  },
  {
    "key": "everyday_ask_your_team",
    "section": "everyday",
    "label": "ASK → Your team",
    "fr": "ASK → Votre équipe",
    "en": "ASK → Your team",
    "maxLength": 160
  },
  {
    "key": "everyday_the_right_handoff_without_starting_over",
    "section": "everyday",
    "label": "The right handoff, without starting over.",
    "fr": "Le bon relais, sans repartir de zéro.",
    "en": "The right handoff, without starting over.",
    "maxLength": 160
  },
  {
    "key": "everyday_one_less_question_more_time_for",
    "section": "everyday",
    "label": "One less question. More time for people.",
    "fr": "Une question de moins. Du temps en plus.",
    "en": "One less question. More time for people.",
    "maxLength": 160
  },
  {
    "key": "everyday_choose_an_example",
    "section": "everyday",
    "label": "Choose an example",
    "fr": "Choisir un exemple",
    "en": "Choose an example",
    "maxLength": 160
  },
  {
    "key": "everyday_illustrative_data_and_conversations",
    "section": "everyday",
    "label": "Illustrative data and conversations",
    "fr": "Données et échanges illustratifs",
    "en": "Illustrative data and conversations",
    "maxLength": 160
  },
  {
    "key": "everyday_resume",
    "section": "everyday",
    "label": "Resume",
    "fr": "Reprendre",
    "en": "Resume",
    "maxLength": 160
  },
  {
    "key": "journey_from_first_question_to_human_handoff",
    "section": "journey",
    "label": "From first question to human handoff",
    "fr": "De la première question au relais humain",
    "en": "From first question to human handoff",
    "maxLength": 160
  },
  {
    "key": "journey_your_teams_knowledge",
    "section": "journey",
    "label": "Your team’s knowledge,",
    "fr": "Le savoir de votre équipe,",
    "en": "Your team’s knowledge,",
    "maxLength": 160
  },
  {
    "key": "journey_in_every_conversation",
    "section": "journey",
    "label": "in every conversation.",
    "fr": "dans chaque conversation.",
    "en": "in every conversation.",
    "maxLength": 160
  },
  {
    "key": "journey_your_opening_hours_services_and_guidance",
    "section": "journey",
    "label": "Your opening hours, services, and guidance shape ASK’s answers. Whe…",
    "fr": "Vos horaires, vos services, vos consignes : ASK répond à partir des informations que vous partagez. Quand il faut une personne, votre équipe retrouve le fil de l’échange.",
    "en": "Your opening hours, services, and guidance shape ASK’s answers. When a request needs a person, your team picks up with the conversation context.",
    "maxLength": 510
  },
  {
    "key": "journey_journey_steps",
    "section": "journey",
    "label": "Journey steps",
    "fr": "Étapes du parcours",
    "en": "Journey steps",
    "maxLength": 160
  },
  {
    "key": "journey_illustrative_conversation_example",
    "section": "journey",
    "label": "Illustrative conversation example",
    "fr": "Exemple illustratif de conversation",
    "en": "Illustrative conversation example",
    "maxLength": 160
  },
  {
    "key": "journey_current_conversation",
    "section": "journey",
    "label": "Current conversation",
    "fr": "Conversation en cours",
    "en": "Current conversation",
    "maxLength": 160
  },
  {
    "key": "journey_example",
    "section": "journey",
    "label": "Example",
    "fr": "Exemple",
    "en": "Example",
    "maxLength": 160
  },
  {
    "key": "journey_scroll_to_follow_the_conversation",
    "section": "journey",
    "label": "Scroll to follow the conversation",
    "fr": "Faites défiler pour suivre la conversation",
    "en": "Scroll to follow the conversation",
    "maxLength": 160
  },
  {
    "key": "journey_choose_a_step_to_follow_the",
    "section": "journey",
    "label": "Choose a step to follow the conversation",
    "fr": "Choisissez une étape pour suivre la conversation",
    "en": "Choose a step to follow the conversation",
    "maxLength": 160
  },
  {
    "key": "channelScene_hi_are_you_open_on_saturday",
    "section": "channelScene",
    "label": "Hi, are you open on Saturday?",
    "fr": "Bonjour, vous êtes ouverts samedi ?",
    "en": "Hi, are you open on Saturday?",
    "maxLength": 160
  },
  {
    "key": "channelScene_does_this_come_in_blue",
    "section": "channelScene",
    "label": "Does this come in blue?",
    "fr": "Ce modèle existe en bleu ?",
    "en": "Does this come in blue?",
    "maxLength": 160
  },
  {
    "key": "channelScene_where_can_i_find_your_pricing",
    "section": "channelScene",
    "label": "Where can I find your pricing?",
    "fr": "Où puis-je trouver vos tarifs ?",
    "en": "Where can I find your pricing?",
    "maxLength": 160
  },
  {
    "key": "channelScene_hi_i_could_use_some_advice",
    "section": "channelScene",
    "label": "Hi, I could use some advice.",
    "fr": "Bonjour, j’aurais besoin d’un conseil.",
    "en": "Hi, I could use some advice.",
    "maxLength": 160
  },
  {
    "key": "channelScene_can_i_move_my_appointment",
    "section": "channelScene",
    "label": "Can I move my appointment?",
    "fr": "Je peux déplacer mon rendez-vous ?",
    "en": "Can I move my appointment?",
    "maxLength": 160
  },
  {
    "key": "channelScene_how_can_i_book_an_appointment",
    "section": "channelScene",
    "label": "How can I book an appointment?",
    "fr": "Comment prendre rendez-vous ?",
    "en": "How can I book an appointment?",
    "maxLength": 160
  },
  {
    "key": "channelScene_yes_from_10_am_to_6",
    "section": "channelScene",
    "label": "Yes, from 10 am to 6 pm. Shall I book you an appointment? What time…",
    "fr": "Oui, de 10 h à 18 h. Souhaitez-vous prendre rendez-vous ? Quelle heure vous conviendrait ?",
    "en": "Yes, from 10 am to 6 pm. Shall I book you an appointment? What time works for you?",
    "maxLength": 270
  },
  {
    "key": "channelScene_yes_it_comes_in_blue_which",
    "section": "channelScene",
    "label": "Yes, it comes in blue. Which size do you need? I’ll check availabil…",
    "fr": "Oui, il existe en bleu. Quelle taille cherchez-vous ? Je vérifie la disponibilité pour vous.",
    "en": "Yes, it comes in blue. Which size do you need? I’ll check availability for you.",
    "maxLength": 276
  },
  {
    "key": "channelScene_our_plans_are_on_the_pricing",
    "section": "channelScene",
    "label": "Our plans are on the Pricing page. How many people will use the ser…",
    "fr": "Nos offres sont dans la rubrique Tarifs. Combien de personnes utiliseront le service ? Je vous aide à choisir.",
    "en": "Our plans are on the Pricing page. How many people will use the service? I’ll help you choose.",
    "maxLength": 330
  },
  {
    "key": "channelScene_of_course_lina_tell_me_what",
    "section": "channelScene",
    "label": "Of course, Lina. Tell me what you need and I’ll walk you through it…",
    "fr": "Bien sûr, Lina. Dites-moi ce que vous cherchez et je vous guide. Vous préférez parler à notre équipe ?",
    "en": "Of course, Lina. Tell me what you need and I’ll walk you through it. Would you prefer to speak to our team?",
    "maxLength": 321
  },
  {
    "key": "channelScene_of_course_what_day_and_time",
    "section": "channelScene",
    "label": "Of course. What day and time work better? I’ll check the calendar b…",
    "fr": "Bien sûr. Quel jour et quelle heure vous conviendraient ? Je vérifie le calendrier avant de confirmer le changement.",
    "en": "Of course. What day and time work better? I’ll check the calendar before we confirm the change.",
    "maxLength": 348
  },
  {
    "key": "channelScene_we_can_arrange_that_here_which",
    "section": "channelScene",
    "label": "We can arrange that here. Which service and day do you have in mind…",
    "fr": "On peut le faire ici. Pour quel service et quel jour ? Je vous propose les créneaux disponibles.",
    "en": "We can arrange that here. Which service and day do you have in mind? I’ll find the available times.",
    "maxLength": 297
  },
  {
    "key": "channelScene_explore_channels",
    "section": "channelScene",
    "label": "Explore channels",
    "fr": "Explorer les canaux",
    "en": "Explore channels",
    "maxLength": 160
  },
  {
    "key": "channelScene_shared_inbox_preview",
    "section": "channelScene",
    "label": "Shared inbox preview",
    "fr": "Aperçu de la boîte de réception partagée",
    "en": "Shared inbox preview",
    "maxLength": 160
  },
  {
    "key": "channelScene_one_workspace",
    "section": "channelScene",
    "label": "One workspace.",
    "fr": "Un seul espace.",
    "en": "One workspace.",
    "maxLength": 160
  },
  {
    "key": "channelScene_your_team",
    "section": "channelScene",
    "label": "Your team",
    "fr": "Votre équipe",
    "en": "Your team",
    "maxLength": 160
  },
  {
    "key": "channelScene_conversations",
    "section": "channelScene",
    "label": "Conversations",
    "fr": "Conversations",
    "en": "Conversations",
    "maxLength": 160
  },
  {
    "key": "channelScene_incoming_call",
    "section": "channelScene",
    "label": "Incoming call",
    "fr": "Appel entrant",
    "en": "Incoming call",
    "maxLength": 160
  },
  {
    "key": "channelScene_the_context_stays_with_the_conversation",
    "section": "channelScene",
    "label": "The context stays with the conversation.",
    "fr": "Le contexte suit la conversation.",
    "en": "The context stays with the conversation.",
    "maxLength": 160
  },
  {
    "key": "channelScene_illustrative_preview",
    "section": "channelScene",
    "label": "Illustrative preview",
    "fr": "Aperçu illustratif",
    "en": "Illustrative preview",
    "maxLength": 160
  },
  {
    "key": "channelScene_resume",
    "section": "channelScene",
    "label": "Resume",
    "fr": "Reprendre",
    "en": "Resume",
    "maxLength": 160
  },
  {
    "key": "channelScene_your_channels_one_continuous_conversation",
    "section": "channelScene",
    "label": "Your channels. One continuous conversation.",
    "fr": "Vos canaux. Le même fil de conversation.",
    "en": "Your channels. One continuous conversation.",
    "maxLength": 160
  },
  {
    "key": "dashboard_conversation",
    "section": "dashboard",
    "label": "Conversation",
    "fr": "Conversation",
    "en": "Conversation",
    "maxLength": 160
  },
  {
    "key": "dashboard_calls",
    "section": "dashboard",
    "label": "Calls",
    "fr": "Appels",
    "en": "Calls",
    "maxLength": 160
  },
  {
    "key": "dashboard_search",
    "section": "dashboard",
    "label": "Search…",
    "fr": "Rechercher…",
    "en": "Search…",
    "maxLength": 160
  },
  {
    "key": "dashboard_search_demo_conversations",
    "section": "dashboard",
    "label": "Search demo conversations",
    "fr": "Rechercher une conversation de démonstration",
    "en": "Search demo conversations",
    "maxLength": 160
  },
  {
    "key": "dashboard_conversations",
    "section": "dashboard",
    "label": "Conversations",
    "fr": "Conversations",
    "en": "Conversations",
    "maxLength": 160
  },
  {
    "key": "dashboard_all_conversations",
    "section": "dashboard",
    "label": "All conversations",
    "fr": "Toutes les conversations",
    "en": "All conversations",
    "maxLength": 160
  },
  {
    "key": "dashboard_assigned_conversations",
    "section": "dashboard",
    "label": "Assigned conversations",
    "fr": "Conversations assignées",
    "en": "Assigned conversations",
    "maxLength": 160
  },
  {
    "key": "dashboard_unattended",
    "section": "dashboard",
    "label": "Unattended",
    "fr": "Sans suivi",
    "en": "Unattended",
    "maxLength": 160
  },
  {
    "key": "dashboard_teams",
    "section": "dashboard",
    "label": "Teams",
    "fr": "Équipes",
    "en": "Teams",
    "maxLength": 160
  },
  {
    "key": "dashboard_channels",
    "section": "dashboard",
    "label": "Channels",
    "fr": "Canaux",
    "en": "Channels",
    "maxLength": 160
  },
  {
    "key": "dashboard_website",
    "section": "dashboard",
    "label": "website",
    "fr": "site vitrine",
    "en": "website",
    "maxLength": 160
  },
  {
    "key": "dashboard_demo_conversations",
    "section": "dashboard",
    "label": "Demo conversations",
    "fr": "Conversations de démonstration",
    "en": "Demo conversations",
    "maxLength": 160
  },
  {
    "key": "dashboard_open",
    "section": "dashboard",
    "label": "Open",
    "fr": "Ouvert",
    "en": "Open",
    "maxLength": 160
  },
  {
    "key": "dashboard_mine",
    "section": "dashboard",
    "label": "Mine",
    "fr": "Les miens",
    "en": "Mine",
    "maxLength": 160
  },
  {
    "key": "dashboard_unassigned",
    "section": "dashboard",
    "label": "Unassigned",
    "fr": "Non assigné",
    "en": "Unassigned",
    "maxLength": 160
  },
  {
    "key": "dashboard_all",
    "section": "dashboard",
    "label": "All",
    "fr": "Tous",
    "en": "All",
    "maxLength": 160
  },
  {
    "key": "dashboard_no_conversations_found",
    "section": "dashboard",
    "label": "No conversations found.",
    "fr": "Aucune conversation trouvée.",
    "en": "No conversations found.",
    "maxLength": 160
  },
  {
    "key": "dashboard_conversation_preview",
    "section": "dashboard",
    "label": "Conversation preview",
    "fr": "Aperçu de conversation",
    "en": "Conversation preview",
    "maxLength": 160
  },
  {
    "key": "dashboard_resolved",
    "section": "dashboard",
    "label": "Resolved",
    "fr": "Résolu",
    "en": "Resolved",
    "maxLength": 160
  },
  {
    "key": "dashboard_resolve",
    "section": "dashboard",
    "label": "Resolve",
    "fr": "Résoudre",
    "en": "Resolve",
    "maxLength": 160
  },
  {
    "key": "dashboard_today",
    "section": "dashboard",
    "label": "Today",
    "fr": "Aujourd’hui",
    "en": "Today",
    "maxLength": 160
  },
  {
    "key": "dashboard_demo",
    "section": "dashboard",
    "label": "Demo",
    "fr": "Démonstration",
    "en": "Demo",
    "maxLength": 160
  },
  {
    "key": "dashboard_i_can_unlock_the_connector_remotely",
    "section": "dashboard",
    "label": "I can unlock the connector remotely for you. Has charging stopped?…",
    "fr": "Je peux déverrouiller la prise à distance pour vous. La recharge est bien terminée ? Ne forcez pas le câble.",
    "en": "I can unlock the connector remotely for you. Has charging stopped? Please don’t force the cable.",
    "maxLength": 324
  },
  {
    "key": "dashboard_hi_im_ask_mycompanys_ai_assistant",
    "section": "dashboard",
    "label": "Hi, I’m ASK, MyCompany’s AI assistant. Tell me what you need and we…",
    "fr": "Bonjour, je suis ASK, l’assistant IA de MyCompany. Dites-moi ce dont vous avez besoin, on regarde ça ensemble.",
    "en": "Hi, I’m ASK, MyCompany’s AI assistant. Tell me what you need and we’ll take it from there.",
    "maxLength": 330
  },
  {
    "key": "dashboard_confirm_that_youd_like_me_to",
    "section": "dashboard",
    "label": "Confirm that you’d like me to unlock it, and I’ll take care of it.",
    "fr": "Confirmez-moi que je peux lancer le déverrouillage et je m’en occupe.",
    "en": "Confirm that you’d like me to unlock it, and I’ll take care of it.",
    "maxLength": 207
  },
  {
    "key": "dashboard_alex_joined_the_conversation",
    "section": "dashboard",
    "label": "Alex joined the conversation",
    "fr": "Alex a rejoint la conversation",
    "en": "Alex joined the conversation",
    "maxLength": 160
  },
  {
    "key": "dashboard_private_note",
    "section": "dashboard",
    "label": "Private note",
    "fr": "Note privée",
    "en": "Private note",
    "maxLength": 160
  },
  {
    "key": "dashboard_you_demo",
    "section": "dashboard",
    "label": "You · Demo",
    "fr": "Vous · Démo",
    "en": "You · Demo",
    "maxLength": 160
  },
  {
    "key": "dashboard_conversation_marked_as_resolved",
    "section": "dashboard",
    "label": "Conversation marked as resolved",
    "fr": "Conversation marquée comme résolue",
    "en": "Conversation marked as resolved",
    "maxLength": 160
  },
  {
    "key": "dashboard_reply",
    "section": "dashboard",
    "label": "Reply",
    "fr": "Répondre",
    "en": "Reply",
    "maxLength": 160
  },
  {
    "key": "dashboard_write_a_demo_message",
    "section": "dashboard",
    "label": "Write a demo message",
    "fr": "Rédiger un message de démonstration",
    "en": "Write a demo message",
    "maxLength": 160
  },
  {
    "key": "dashboard_write_a_message_to_try_it",
    "section": "dashboard",
    "label": "Write a message to try it… Nothing will be sent.",
    "fr": "Écrivez un message pour essayer… Rien ne sera envoyé.",
    "en": "Write a message to try it… Nothing will be sent.",
    "maxLength": 160
  },
  {
    "key": "dashboard_send",
    "section": "dashboard",
    "label": "Send",
    "fr": "Envoyer",
    "en": "Send",
    "maxLength": 160
  },
  {
    "key": "dashboard_summary",
    "section": "dashboard",
    "label": "Summary",
    "fr": "Résumé",
    "en": "Summary",
    "maxLength": 160
  },
  {
    "key": "dashboard_not_available",
    "section": "dashboard",
    "label": "Not available",
    "fr": "Non disponible",
    "en": "Not available",
    "maxLength": 160
  },
  {
    "key": "dashboard_conversation_actions",
    "section": "dashboard",
    "label": "Conversation actions",
    "fr": "Actions de conversation",
    "en": "Conversation actions",
    "maxLength": 160
  },
  {
    "key": "dashboard_assigned_agent",
    "section": "dashboard",
    "label": "Assigned agent",
    "fr": "Agent assigné",
    "en": "Assigned agent",
    "maxLength": 160
  },
  {
    "key": "dashboard_none",
    "section": "dashboard",
    "label": "None",
    "fr": "Aucun",
    "en": "None",
    "maxLength": 160
  },
  {
    "key": "dashboard_assigned_team",
    "section": "dashboard",
    "label": "Assigned team",
    "fr": "Équipe assignée",
    "en": "Assigned team",
    "maxLength": 160
  },
  {
    "key": "dashboard_none_2",
    "section": "dashboard",
    "label": "None",
    "fr": "Aucune",
    "en": "None",
    "maxLength": 160
  },
  {
    "key": "dashboard_priority",
    "section": "dashboard",
    "label": "Priority",
    "fr": "Priorité",
    "en": "Priority",
    "maxLength": 160
  },
  {
    "key": "dashboard_normal",
    "section": "dashboard",
    "label": "Normal",
    "fr": "Normale",
    "en": "Normal",
    "maxLength": 160
  },
  {
    "key": "dashboard_high",
    "section": "dashboard",
    "label": "High",
    "fr": "Haute",
    "en": "High",
    "maxLength": 160
  },
  {
    "key": "dashboard_conversation_labels",
    "section": "dashboard",
    "label": "Conversation labels",
    "fr": "Étiquettes de conversation",
    "en": "Conversation labels",
    "maxLength": 160
  },
  {
    "key": "dashboard_charging_support",
    "section": "dashboard",
    "label": "Charging · Support",
    "fr": "Recharge · Assistance",
    "en": "Charging · Support",
    "maxLength": 160
  },
  {
    "key": "dashboard_the_context_at_a_glance",
    "section": "dashboard",
    "label": "The context, at a glance.",
    "fr": "Le contexte, en un regard.",
    "en": "The context, at a glance.",
    "maxLength": 160
  },
  {
    "key": "dashboard_channel",
    "section": "dashboard",
    "label": "Channel",
    "fr": "Canal",
    "en": "Channel",
    "maxLength": 160
  },
  {
    "key": "dashboard_handled_by",
    "section": "dashboard",
    "label": "Handled by",
    "fr": "Prise en charge",
    "en": "Handled by",
    "maxLength": 160
  },
  {
    "key": "dashboard_next_step",
    "section": "dashboard",
    "label": "Next step",
    "fr": "Prochaine étape",
    "en": "Next step",
    "maxLength": 160
  },
  {
    "key": "dashboard_illustrative_summary_sample_data",
    "section": "dashboard",
    "label": "Illustrative summary · Sample data",
    "fr": "Résumé illustratif · Données fictives",
    "en": "Illustrative summary · Sample data",
    "maxLength": 160
  },
  {
    "key": "integrations_your_tools",
    "section": "integrations",
    "label": "Your tools.",
    "fr": "Vos outils ont",
    "en": "Your tools.",
    "maxLength": 160
  },
  {
    "key": "integrations_already_part_of_the_picture",
    "section": "integrations",
    "label": "Already part of the picture.",
    "fr": "déjà leur place.",
    "en": "Already part of the picture.",
    "maxLength": 160
  },
  {
    "key": "integrations_your_crm_calendars_and_apps_connect",
    "section": "integrations",
    "label": "Your CRM, calendars and apps. Connect ASK to the tools that keep yo…",
    "fr": "Votre CRM, vos agendas, vos applications. Connectez ASK aux outils qui font tourner votre activité.",
    "en": "Your CRM, calendars and apps. Connect ASK to the tools that keep your business moving.",
    "maxLength": 297
  },
  {
    "key": "integrations_search_for_a_tool",
    "section": "integrations",
    "label": "Search for a tool",
    "fr": "Rechercher un outil",
    "en": "Search for a tool",
    "maxLength": 160
  },
  {
    "key": "integrations_which_tool_do_you_use",
    "section": "integrations",
    "label": "Which tool do you use?",
    "fr": "Quel outil utilisez-vous ?",
    "en": "Which tool do you use?",
    "maxLength": 160
  },
  {
    "key": "integrations_clear_search",
    "section": "integrations",
    "label": "Clear search",
    "fr": "Effacer la recherche",
    "en": "Clear search",
    "maxLength": 160
  },
  {
    "key": "integrations_category",
    "section": "integrations",
    "label": "Category",
    "fr": "Catégorie",
    "en": "Category",
    "maxLength": 160
  },
  {
    "key": "integrations_all_categories",
    "section": "integrations",
    "label": "All categories",
    "fr": "Toutes les catégories",
    "en": "All categories",
    "maxLength": 160
  },
  {
    "key": "integrations_the_catalog_is_temporarily_unavailable",
    "section": "integrations",
    "label": "The catalog is temporarily unavailable.",
    "fr": "Le catalogue est momentanément indisponible.",
    "en": "The catalog is temporarily unavailable.",
    "maxLength": 160
  },
  {
    "key": "integrations_loading_the_full_catalog",
    "section": "integrations",
    "label": "Loading the full catalog…",
    "fr": "Chargement du catalogue complet…",
    "en": "Loading the full catalog…",
    "maxLength": 160
  },
  {
    "key": "integrations_lets_try_that_connection_again",
    "section": "integrations",
    "label": "Let’s try that connection again.",
    "fr": "Réessayons la connexion.",
    "en": "Let’s try that connection again.",
    "maxLength": 160
  },
  {
    "key": "integrations_we_couldnt_load_the_tools_please",
    "section": "integrations",
    "label": "We couldn’t load the tools. Please try again in a moment.",
    "fr": "Impossible de charger les outils. Réessayez dans un instant.",
    "en": "We couldn’t load the tools. Please try again in a moment.",
    "maxLength": 180
  },
  {
    "key": "integrations_try_again",
    "section": "integrations",
    "label": "Try again",
    "fr": "Réessayer",
    "en": "Try again",
    "maxLength": 160
  },
  {
    "key": "integrations_searching_the_catalog",
    "section": "integrations",
    "label": "Searching the catalog…",
    "fr": "Recherche dans le catalogue…",
    "en": "Searching the catalog…",
    "maxLength": 160
  },
  {
    "key": "integrations_not_finding_your_tool",
    "section": "integrations",
    "label": "Not finding your tool?",
    "fr": "Pas encore trouvé ?",
    "en": "Not finding your tool?",
    "maxLength": 160
  },
  {
    "key": "integrations_try_another_name_or_category_our",
    "section": "integrations",
    "label": "Try another name or category. Our team can also look into your tool…",
    "fr": "Essayez un autre nom ou une autre catégorie. Notre équipe peut aussi étudier votre outil avec vous.",
    "en": "Try another name or category. Our team can also look into your tool with you.",
    "maxLength": 297
  },
  {
    "key": "integrations_reset_filters",
    "section": "integrations",
    "label": "Reset filters",
    "fr": "Réinitialiser",
    "en": "Reset filters",
    "maxLength": 160
  },
  {
    "key": "integrations_tell_us_about_your_tool",
    "section": "integrations",
    "label": "Tell us about your tool",
    "fr": "Parlons de votre outil",
    "en": "Tell us about your tool",
    "maxLength": 160
  },
  {
    "key": "integrations_compatible_with_ask",
    "section": "integrations",
    "label": "Compatible with ASK",
    "fr": "Compatible avec ASK",
    "en": "Compatible with ASK",
    "maxLength": 160
  },
  {
    "key": "integrations_connections_depend_on_your_setup_and",
    "section": "integrations",
    "label": "Connections depend on your setup and the access you provide.",
    "fr": "Connexion selon votre configuration et les accès fournis.",
    "en": "Connections depend on your setup and the access you provide.",
    "maxLength": 180
  },
  {
    "key": "integrations_connector_pages",
    "section": "integrations",
    "label": "Connector pages",
    "fr": "Pages des connecteurs",
    "en": "Connector pages",
    "maxLength": 160
  },
  {
    "key": "integrations_previous_page",
    "section": "integrations",
    "label": "Previous page",
    "fr": "Page précédente",
    "en": "Previous page",
    "maxLength": 160
  },
  {
    "key": "integrations_next_page",
    "section": "integrations",
    "label": "Next page",
    "fr": "Page suivante",
    "en": "Next page",
    "maxLength": 160
  },
  {
    "key": "voiceNotice_you_will_speak_with_ai_the",
    "section": "voiceNotice",
    "label": "You will speak with AI. The call may be recorded and transcribed; d…",
    "fr": "Vous parlerez à une IA. L’appel peut être enregistré et transcrit ; ne communiquez pas de données sensibles. ",
    "en": "You will speak with AI. The call may be recorded and transcribed; do not share sensitive information. ",
    "maxLength": 327
  },
  {
    "key": "voiceNotice_privacy",
    "section": "voiceNotice",
    "label": "Privacy",
    "fr": "Confidentialité",
    "en": "Privacy",
    "maxLength": 160
  },
  {
    "key": "sectors_healthcare",
    "section": "sectors",
    "label": "Healthcare",
    "fr": "Santé",
    "en": "Healthcare",
    "maxLength": 160
  },
  {
    "key": "sectors_inform_and_guide_with_people_for",
    "section": "sectors",
    "label": "Inform and guide, with people for sensitive situations.",
    "fr": "Informer et orienter, avec l’humain pour les situations sensibles.",
    "en": "Inform and guide, with people for sensitive situations.",
    "maxLength": 198
  },
  {
    "key": "sectors_ecommerce",
    "section": "sectors",
    "label": "E-commerce",
    "fr": "E-commerce",
    "en": "E-commerce",
    "maxLength": 160
  },
  {
    "key": "sectors_be_there_before_and_after_a",
    "section": "sectors",
    "label": "Be there before and after a purchase.",
    "fr": "Rester présent avant et après l’achat.",
    "en": "Be there before and after a purchase.",
    "maxLength": 160
  },
  {
    "key": "sectors_real_estate",
    "section": "sectors",
    "label": "Real estate",
    "fr": "Immobilier",
    "en": "Real estate",
    "maxLength": 160
  },
  {
    "key": "sectors_guide_the_first_questions_about_your",
    "section": "sectors",
    "label": "Guide the first questions about your properties.",
    "fr": "Accompagner les premières questions sur vos biens.",
    "en": "Guide the first questions about your properties.",
    "maxLength": 160
  }
] as const
