// @ts-nocheck
export function mountEwasteLink(bridge) {
  const _docListeners = [];
  const _winListeners = [];
  const _origDocAdd = document.addEventListener.bind(document);
  const _origWinAdd = window.addEventListener.bind(window);
  const docAdd = (type, fn, opts) => { _docListeners.push([type, fn, opts]); _origDocAdd(type, fn, opts); };
  const winAdd = (type, fn, opts) => { _winListeners.push([type, fn, opts]); _origWinAdd(type, fn, opts); };
const T = {
en:{
  skip:"Skip to content",
  tab_market:"Marketplace", tab_inbox:"Messages", tab_post:"Post", tab_learn:"Learn", tab_me:"My account", tab_me_short:"Me", tab_admin:"Admin",
  post_cta:"Post a listing",
  hero_h:"Give old electronics a next owner.",
  hero_p:"E-Waste Link connects businesses that have broken or used electronics with the collectors, repairers and recyclers who can use them, starting with off-grid solar across West and Central Africa.",
  hero_browse:"Browse listings", c_sup:"Suppliers", c_sup_s:"SMEs, solar distributors", c_col:"Collectors", c_col_s:"repair, refurbish, recycle",
  m_listings:"Listings", m_biz:"Businesses",
  all:"All", t_supply:"Available e-waste", t_service:"Service offered", t_wanted:"Wanted / collecting",
  t_supply_s:"Available", t_service_s:"Service", t_wanted_s:"Wanted",
  t_supply_d:"Sell or give away used, broken or end-of-life items.", t_service_d:"Offer collection, repair, refurbishing or recycling.", t_wanted_d:"Ask for items you want to collect or buy.",
  filters:"Filters", filters_n:n=>`Filters (${n} on)`,
  search:"Search", search_ph:"Search title, place, business…", any_cat:"All categories", any_country:"All countries", any_kind:"All types",
  sort:"Sort", s_new:"Newest first", s_pasc:"Price: low to high", s_pdesc:"Price: high to low", s_free:"Free first",
  inc_reserved:"Show reserved", saved_only:"Saved only", verified_only:"Verified only", my_country:"My country",
  n_listings:n=>n===1?"1 listing":`${n} listings`, n_biz:n=>n===1?"1 business":`${n} businesses`,
  empty_h:"No listings match", empty_p:"Try fewer filters, or post the first listing for this area.", clear:"Clear filters",
  empty_biz:"No businesses match these filters yet.",
  show_more:"Show more", loading:"Loading…",
  free:"Free", negotiable:"Negotiable", on_request:"Price on request",
  cat:{solar_panel:"Solar panels",battery_lead:"Lead-acid batteries",battery_lithium:"Lithium batteries",inverter:"Inverters & charge controllers",solar_lantern:"Solar lanterns",shs:"Solar home systems",phone:"Phones & tablets",computer:"Computers & IT",appliance:"Appliances (TVs, fans, fridges)",cable:"Cables & wiring",mixed:"Mixed e-waste",other:"Other"},
  svc:{collection:"Collection & pick-up",repair:"Repair",refurbish:"Refurbish & resale",recycling:"Recycling & dismantling",battery:"Battery testing & second life",transport:"Transport & logistics",training:"Training & advice"},
  cond:{working:"Working",repairable:"Repairable",parts:"For parts",scrap:"Scrap / end of life"},
  kind:{sme:"SME / business",distributor:"Solar or electronics distributor",collector:"Collector / aggregator",repairer:"Repair technician",recycler:"Recycler",ngo:"NGO / project",individual:"Individual"},
  unit:{units:"units",kg:"kg",t:"tonnes"},
  st:{active:"Available",reserved:"Reserved",completed:"Completed",closed:"Closed",expired:"Expired"},
  new_tag:"New", hidden_tag:"Hidden by moderators", verified:"Verified business", legacy:"Older listing",
  f_type:"What are you posting?", f_title:"Title", f_title_ph:"e.g. 40 used 12V lead-acid batteries", f_title_err:"Use 5 to 120 characters.",
  f_cat:"Category", f_svc:"Service", f_items:"Items you handle", f_qty:"Quantity", f_unit:"Unit",
  f_cond:"Condition", f_price:"Price", f_pt:"Pricing", f_amount:"Amount", f_cur:"Currency", f_price_err:"Enter a price of 0 or more.",
  pt_free:"Free", pt_sale:"Fixed price", pt_neg:"Negotiable",
  f_country:"Country", f_city:"City or area", f_cover:"Area you cover", f_cover_ph:"e.g. Greater Accra and Tema",
  f_desc:"Details", f_desc_ph:"Brand, age, how it’s stored, pick-up times, anything a buyer or collector should know.",
  f_photos:"Photos", f_photos_h:"Up to 4. Photos are resized to save data.", add_photo:"Add photo", remove_photo:"Remove photo",
  f_publish:"Publish listing", f_update:"Save changes", f_cancel:"Cancel", published:"Listing published", updated:"Changes saved",
  uploading:(a,b)=>`Uploading photo ${a} of ${b}…`, photo_fail:"A photo couldn’t be uploaded and was skipped.",
  draft_restored:"Your unsaved draft was restored.", discard_draft:"Discard draft",
  edit_h:"Edit listing", other_country:"Other country", other_country_ph:"Type your country", required:"Required", fix_errors:"Check the highlighted fields.",
  chars:(n,m)=>`${n}/${m}`,
  need_profile_h:"Set up your business profile first", need_profile_p:"Listings and messages show your business name and how to reach you. It takes a minute.", go_profile:"Set up profile",
  onb_h:"Welcome to E-Waste Link", onb_p:"Create your business profile to post listings, message other members and build your reputation.",
  acc_h:"My account", me_profile:"Profile", me_listings:"My listings", me_saved:"Saved", me_deals:"Deals & reviews", me_settings:"Settings",
  acc_p:"This is how suppliers and collectors see you. Add at least one way to reach you.",
  p_name:"Business or display name", p_kind:"What best describes you", p_phone:"Phone", p_wa:"WhatsApp number", p_wa_ph:"With country code, e.g. +233 24 123 4567",
  p_email:"Email", p_about:"About your business", p_about_ph:"What you do, what you buy or collect, your hours.", p_web:"Website or social page",
  p_save:"Save profile", p_create:"Create profile", p_saved:"Profile saved", p_preview:"See public view", p_complete:n=>`Profile ${n}% complete`,
  e_contact:"Add a phone, WhatsApp number or email.", e_phone:"Use digits, spaces and an optional +, e.g. +225 07 12 34 56 78.", e_wa:"Start with + and your country code, e.g. +234…", e_email:"Enter a valid email address.", e_web:"Start with http:// or https://",
  member_since:d=>`Member since ${d}`,
  my_none:"You haven’t posted anything yet.", saved_none:"Listings you save with the star appear here.", saved_gone:"This listing is no longer available.", unsave:"Remove",
  edit:"Edit", renew:"Renew", reserve:"Mark reserved", unreserve:"Mark available", complete:"Mark completed", close_l:"Close", reopen:"Reopen", del:"Delete", share:"Share", report:"Report",
  del_q:"Delete this listing for good? This can’t be undone.", deleted:"Listing deleted", renewed:"Listing renewed for 90 days", status_saved:"Status updated",
  expires_in:n=>`Expires in ${n} days`, expired_note:"Expired listings are hidden from the marketplace. Renew to show it again.",
  contact:"Contact", call:"Call", whatsapp:"WhatsApp", email:"Email", website:"Website", message:"Message", message_owner:"Message lister",
  save:"Save", saved:"Saved", saved_toast:"Saved to your list", unsaved_toast:"Removed from your list",
  posted_by:"Posted by", posted:"Posted", updated_at:"Updated", location:"Location", quantity:"Quantity", view_biz:"View business",
  own_listing:"This is your listing.",
  share_h:"Share this listing", copy:"Copy link", copied:"Link copied", share_wa:"Share on WhatsApp", copy_manual:"Copy this link:",
  rep_h:"Report this", rep_reason:"Reason", rep_note:"Anything moderators should know", rep_send:"Send report", rep_sent:"Thanks. Moderators will review it.", rep_already:"You’ve already reported this.",
  rr:{scam:"Scam or fraud",hazard:"Unsafe handling of hazardous waste",wrong:"Wrong or misleading information",spam:"Spam or duplicate",abuse:"Offensive content",other:"Something else"},
  deal_res_h:"Mark as reserved", deal_comp_h:"Mark as completed", deal_with:"With whom?", deal_outside:"Someone not on E-Waste Link", deal_qty:"Quantity handled", deal_qty_h:"Used for impact figures.",
  deal_save:"Confirm", deal_done:"Deal recorded. Thank you for keeping e-waste in safe hands.",
  inbox_h:"Messages", inbox_none:"No conversations yet. Message a lister from any listing to start one.", pick_thread:"Choose a conversation.",
  general:"General enquiry", about_listing:"About", write_ph:"Write a message…", send:"Send", back:"Back", msg_note:"Messages are stored on this shared page. Don’t send bank or card details.",
  msg_fail:"Message not sent. Check your connection and try again.", deal_for:n=>`Deal with ${n}:`, you_label:"You",
  today:"Today", yesterday:"Yesterday",
  reviews:"Reviews", no_reviews:"No reviews yet.", review_h:n=>`Review ${n}`, review_stars:"Rating", review_text:"What was it like to work with them?", review_send:"Post review", review_done:"Review posted", review_edit:"Edit review", leave_review:"Leave a review", stars_n:n=>`${n} out of 5 stars`,
  deals_none:"Completed deals appear here. Mark a listing as completed to record one.", deal_line:(a,b)=>`${a} with ${b}`, my_impact:"My impact",
  set_lang:"Language", set_theme:"Theme", th_system:"Match device", th_light:"Light", th_dark:"Dark", set_lite:"Data saver", set_lite_d:"Don’t load photos. Useful on slow or costly connections.",
  export_mine:"Download my listings (CSV)", export_done:"Download ready", export_fail:"Download didn’t start.",
  privacy_h:"Your data", privacy_p:"Your profile, listings, tips and reviews are visible to members of this page. Messages are only shown to the people in the conversation, but are stored on the shared page.",
  signin_h:"Sign in to take part", signin_p:"You can browse listings and guides. Sign in with Google to create a business profile, post listings, join discussions and message members.",
  readonly:"Your access to this page is view-only, so posting and messages are turned off.",
  suspended:"Your account has been suspended by moderators. You can browse but not post.",
  learn_h:"Learn and act", learn_p:"Practical guides on what e-waste is, why it’s dangerous, and how to make safe, profitable use of it.",
  impact_h:"Impact on E-Waste Link", impact_p:"Totals from deals members have marked as completed.",
  i_deals:"Deals completed", i_kg:"Kilograms handled", i_units:"Units handled", i_members:"Members", i_active:"Active listings", by_cat:"Deals by category", by_country:"Deals by country", no_data:"No completed deals yet.",
  guides_h:"Guides", guide_search:"Search guides", no_guides:"No guides match that search.",
  check_h:"Safe storage checklist", check_p:"Print this and keep it where you store batteries and e-waste.", print:"Print checklist",
  gloss_h:"Words to know",
  quiz_h:"Check what you know", quiz_score:(a,b)=>`You got ${a} of ${b} right.`, quiz_again:"Try again", quiz_right:"Correct", quiz_wrong:"Not quite",
  comm_h:"Tips from the community", comm_p:"Share something that worked: a take-back scheme, a repair trick, a good recycler.",
  c_title:"Headline", c_topic:"Topic", c_body:"Your tip", c_post:"Share tip", c_posted:"Tip shared", c_none:"No tips yet. Share the first one.", helpful:"Helpful", c_del_q:"Delete this tip?",
  topic:{safety:"Safety",repair:"Repair",business:"Business",policy:"Policy",other:"Other"},
  find_rec:"Find recyclers and repairers",
  admin_h:"Moderation", admin_p:"Visible to editors of this page only.", a_reports:"Open reports", a_none:"No open reports.", a_hide:"Hide", a_unhide:"Unhide", a_resolve:"Resolve", a_suspend:"Suspend user", a_unsuspend:"Lift suspension",
  a_members:"Members", a_verify:"Verify", a_unverify:"Remove verification", a_hidden:"Hidden content", a_hidden_none:"Nothing is hidden.",
  a_ann:"Announcement", a_ann_p:"Shown at the top of the marketplace for everyone.", a_ann_en:"English text", a_ann_fr:"French text", a_ann_save:"Publish announcement", a_ann_clear:"Remove", a_ann_saved:"Announcement updated",
  a_export:"Exports", a_exp_l:"All listings (CSV)", a_exp_m:"Members (CSV)", a_legacy:"Older data", a_legacy_p:n=>`${n} item(s) from the first version of the app. They’re shown read-only.`, a_legacy_del:"Delete older data",
  a_reported_by:"Reported by", a_target_gone:"This item no longer exists.", a_search:"Search members",
  error:"That didn’t save. Check your connection and try again.", err_quota:"Storage is full. Delete some old listings or tips and try again.", err_perm:"You don’t have permission to do that here.", err_big:"Too much data on your account. Delete some old listings first.",
  offline:"You’re offline. Changes will fail until you reconnect.",
  foot:"Built for SMEs in ROGEAP countries in West Africa, the Sahel and Central Africa, and open to everyone. Listings are posted by members: check items and partners before you trade, and hand hazardous waste only to licensed handlers.",
  ago_m:n=>`${n} min ago`, ago_h:n=>`${n} h ago`, ago_d:n=>`${n} d ago`, just:"just now", someone:"A member", close:"Close", confirm_q:"Are you sure?", yes:"Yes", no:"Cancel"
},
fr:{
  skip:"Aller au contenu",
  tab_market:"Marché", tab_inbox:"Messages", tab_post:"Publier", tab_learn:"Apprendre", tab_me:"Mon compte", tab_me_short:"Moi", tab_admin:"Modération",
  post_cta:"Publier une annonce",
  hero_h:"Donnez une seconde vie à vos vieux appareils.",
  hero_p:"E-Waste Link met en relation les entreprises qui ont des équipements électroniques usagés ou en panne avec les collecteurs, réparateurs et recycleurs qui peuvent les valoriser, à commencer par le solaire hors réseau en Afrique de l’Ouest et du Centre.",
  hero_browse:"Voir les annonces", c_sup:"Fournisseurs", c_sup_s:"PME, distributeurs solaires", c_col:"Collecteurs", c_col_s:"réparer, reconditionner, recycler",
  m_listings:"Annonces", m_biz:"Entreprises",
  all:"Tout", t_supply:"E-déchets disponibles", t_service:"Service proposé", t_wanted:"Recherche / collecte",
  t_supply_s:"Disponible", t_service_s:"Service", t_wanted_s:"Recherche",
  t_supply_d:"Vendre ou donner des articles usagés, en panne ou en fin de vie.", t_service_d:"Proposer la collecte, la réparation, le reconditionnement ou le recyclage.", t_wanted_d:"Demander des articles que vous souhaitez collecter ou acheter.",
  filters:"Filtres", filters_n:n=>`Filtres (${n} actifs)`,
  search:"Rechercher", search_ph:"Titre, lieu, entreprise…", any_cat:"Toutes catégories", any_country:"Tous les pays", any_kind:"Tous les types",
  sort:"Trier", s_new:"Plus récentes", s_pasc:"Prix croissant", s_pdesc:"Prix décroissant", s_free:"Gratuites d’abord",
  inc_reserved:"Afficher les réservées", saved_only:"Favoris seulement", verified_only:"Vérifiées seulement", my_country:"Mon pays",
  n_listings:n=>n<=1?`${n} annonce`:`${n} annonces`, n_biz:n=>n<=1?`${n} entreprise`:`${n} entreprises`,
  empty_h:"Aucune annonce trouvée", empty_p:"Essayez moins de filtres, ou publiez la première annonce pour cette zone.", clear:"Effacer les filtres",
  empty_biz:"Aucune entreprise ne correspond à ces filtres.",
  show_more:"Voir plus", loading:"Chargement…",
  free:"Gratuit", negotiable:"À négocier", on_request:"Prix sur demande",
  cat:{solar_panel:"Panneaux solaires",battery_lead:"Batteries plomb-acide",battery_lithium:"Batteries lithium",inverter:"Onduleurs et régulateurs",solar_lantern:"Lampes solaires",shs:"Kits solaires domestiques",phone:"Téléphones et tablettes",computer:"Ordinateurs et informatique",appliance:"Appareils (TV, ventilateurs, frigos)",cable:"Câbles et fils",mixed:"E-déchets mélangés",other:"Autre"},
  svc:{collection:"Collecte et enlèvement",repair:"Réparation",refurbish:"Reconditionnement et revente",recycling:"Recyclage et démantèlement",battery:"Test de batteries et seconde vie",transport:"Transport et logistique",training:"Formation et conseil"},
  cond:{working:"Fonctionnel",repairable:"Réparable",parts:"Pour pièces",scrap:"Ferraille / fin de vie"},
  kind:{sme:"PME / entreprise",distributor:"Distributeur solaire ou électronique",collector:"Collecteur / agrégateur",repairer:"Technicien réparateur",recycler:"Recycleur",ngo:"ONG / projet",individual:"Particulier"},
  unit:{units:"unités",kg:"kg",t:"tonnes"},
  st:{active:"Disponible",reserved:"Réservée",completed:"Conclue",closed:"Clôturée",expired:"Expirée"},
  new_tag:"Nouveau", hidden_tag:"Masquée par la modération", verified:"Entreprise vérifiée", legacy:"Ancienne annonce",
  f_type:"Que publiez-vous ?", f_title:"Titre", f_title_ph:"ex. 40 batteries plomb 12 V usagées", f_title_err:"Utilisez 5 à 120 caractères.",
  f_cat:"Catégorie", f_svc:"Service", f_items:"Articles traités", f_qty:"Quantité", f_unit:"Unité",
  f_cond:"État", f_price:"Prix", f_pt:"Tarif", f_amount:"Montant", f_cur:"Devise", f_price_err:"Saisissez un prix de 0 ou plus.",
  pt_free:"Gratuit", pt_sale:"Prix fixe", pt_neg:"À négocier",
  f_country:"Pays", f_city:"Ville ou zone", f_cover:"Zone couverte", f_cover_ph:"ex. Abidjan et Grand-Bassam",
  f_desc:"Détails", f_desc_ph:"Marque, âge, conditions de stockage, horaires d’enlèvement, tout ce qu’un acheteur ou collecteur doit savoir.",
  f_photos:"Photos", f_photos_h:"Jusqu’à 4. Les photos sont réduites pour économiser les données.", add_photo:"Ajouter une photo", remove_photo:"Retirer la photo",
  f_publish:"Publier l’annonce", f_update:"Enregistrer", f_cancel:"Annuler", published:"Annonce publiée", updated:"Modifications enregistrées",
  uploading:(a,b)=>`Envoi de la photo ${a} sur ${b}…`, photo_fail:"Une photo n’a pas pu être envoyée et a été ignorée.",
  draft_restored:"Votre brouillon non enregistré a été restauré.", discard_draft:"Supprimer le brouillon",
  edit_h:"Modifier l’annonce", other_country:"Autre pays", other_country_ph:"Saisissez votre pays", required:"Obligatoire", fix_errors:"Vérifiez les champs signalés.",
  chars:(n,m)=>`${n}/${m}`,
  need_profile_h:"Créez d’abord votre profil", need_profile_p:"Annonces et messages affichent le nom de votre entreprise et comment vous joindre. Cela prend une minute.", go_profile:"Créer mon profil",
  onb_h:"Bienvenue sur E-Waste Link", onb_p:"Créez le profil de votre entreprise pour publier, échanger avec les membres et bâtir votre réputation.",
  acc_h:"Mon compte", me_profile:"Profil", me_listings:"Mes annonces", me_saved:"Favoris", me_deals:"Échanges et avis", me_settings:"Paramètres",
  acc_p:"C’est ainsi que fournisseurs et collecteurs vous voient. Ajoutez au moins un moyen de contact.",
  p_name:"Nom de l’entreprise ou nom affiché", p_kind:"Ce qui vous décrit le mieux", p_phone:"Téléphone", p_wa:"Numéro WhatsApp", p_wa_ph:"Avec l’indicatif, ex. +221 77 123 45 67",
  p_email:"E-mail", p_about:"À propos de l’entreprise", p_about_ph:"Ce que vous faites, ce que vous achetez ou collectez, vos horaires.", p_web:"Site web ou page sociale",
  p_save:"Enregistrer le profil", p_create:"Créer le profil", p_saved:"Profil enregistré", p_preview:"Voir la vue publique", p_complete:n=>`Profil complet à ${n} %`,
  e_contact:"Ajoutez un téléphone, un numéro WhatsApp ou un e-mail.", e_phone:"Chiffres, espaces et + facultatif, ex. +225 07 12 34 56 78.", e_wa:"Commencez par + et l’indicatif, ex. +221…", e_email:"Saisissez une adresse e-mail valide.", e_web:"Commencez par http:// ou https://",
  member_since:d=>`Membre depuis ${d}`,
  my_none:"Vous n’avez encore rien publié.", saved_none:"Les annonces marquées d’une étoile apparaissent ici.", saved_gone:"Cette annonce n’est plus disponible.", unsave:"Retirer",
  edit:"Modifier", renew:"Renouveler", reserve:"Marquer réservée", unreserve:"Remettre disponible", complete:"Marquer conclue", close_l:"Clôturer", reopen:"Rouvrir", del:"Supprimer", share:"Partager", report:"Signaler",
  del_q:"Supprimer définitivement cette annonce ? C’est irréversible.", deleted:"Annonce supprimée", renewed:"Annonce renouvelée pour 90 jours", status_saved:"Statut mis à jour",
  expires_in:n=>`Expire dans ${n} jours`, expired_note:"Les annonces expirées sont masquées du marché. Renouvelez pour l’afficher.",
  contact:"Contact", call:"Appeler", whatsapp:"WhatsApp", email:"E-mail", website:"Site web", message:"Message", message_owner:"Écrire à l’annonceur",
  save:"Favori", saved:"En favori", saved_toast:"Ajoutée aux favoris", unsaved_toast:"Retirée des favoris",
  posted_by:"Publié par", posted:"Publié", updated_at:"Mis à jour", location:"Lieu", quantity:"Quantité", view_biz:"Voir l’entreprise",
  own_listing:"C’est votre annonce.",
  share_h:"Partager cette annonce", copy:"Copier le lien", copied:"Lien copié", share_wa:"Partager sur WhatsApp", copy_manual:"Copiez ce lien :",
  rep_h:"Signaler", rep_reason:"Motif", rep_note:"Précisions pour la modération", rep_send:"Envoyer le signalement", rep_sent:"Merci. La modération va examiner.", rep_already:"Vous avez déjà signalé ceci.",
  rr:{scam:"Arnaque ou fraude",hazard:"Manipulation dangereuse de déchets",wrong:"Information fausse ou trompeuse",spam:"Spam ou doublon",abuse:"Contenu offensant",other:"Autre chose"},
  deal_res_h:"Marquer comme réservée", deal_comp_h:"Marquer comme conclue", deal_with:"Avec qui ?", deal_outside:"Une personne hors d’E-Waste Link", deal_qty:"Quantité traitée", deal_qty_h:"Utilisée pour les chiffres d’impact.",
  deal_save:"Confirmer", deal_done:"Échange enregistré. Merci de confier les e-déchets à de bonnes mains.",
  inbox_h:"Messages", inbox_none:"Aucune conversation. Écrivez à un annonceur depuis une annonce pour commencer.", pick_thread:"Choisissez une conversation.",
  general:"Demande générale", about_listing:"À propos de", write_ph:"Écrire un message…", send:"Envoyer", back:"Retour", msg_note:"Les messages sont stockés sur cette page partagée. N’envoyez pas de coordonnées bancaires.",
  msg_fail:"Message non envoyé. Vérifiez votre connexion et réessayez.", deal_for:n=>`Échange avec ${n} :`, you_label:"Vous",
  today:"Aujourd’hui", yesterday:"Hier",
  reviews:"Avis", no_reviews:"Pas encore d’avis.", review_h:n=>`Évaluer ${n}`, review_stars:"Note", review_text:"Comment s’est passée la collaboration ?", review_send:"Publier l’avis", review_done:"Avis publié", review_edit:"Modifier l’avis", leave_review:"Laisser un avis", stars_n:n=>`${n} étoiles sur 5`,
  deals_none:"Les échanges conclus apparaissent ici. Marquez une annonce comme conclue pour en enregistrer un.", deal_line:(a,b)=>`${a} avec ${b}`, my_impact:"Mon impact",
  set_lang:"Langue", set_theme:"Thème", th_system:"Comme l’appareil", th_light:"Clair", th_dark:"Sombre", set_lite:"Économie de données", set_lite_d:"Ne pas charger les photos. Utile sur une connexion lente ou coûteuse.",
  export_mine:"Télécharger mes annonces (CSV)", export_done:"Téléchargement prêt", export_fail:"Le téléchargement n’a pas démarré.",
  privacy_h:"Vos données", privacy_p:"Votre profil, vos annonces, conseils et avis sont visibles par les membres de cette page. Les messages ne s’affichent qu’aux personnes de la conversation, mais sont stockés sur la page partagée.",
  signin_h:"Connectez-vous pour participer", signin_p:"Vous pouvez consulter les annonces et les guides. Connectez-vous avec Google pour créer un profil, publier des annonces, participer aux discussions et envoyer des messages.",
  readonly:"Votre accès est en lecture seule : la publication et les messages sont désactivés.",
  suspended:"Votre compte a été suspendu par la modération. Vous pouvez consulter mais pas publier.",
  learn_h:"Apprendre et agir", learn_p:"Des guides pratiques : ce que sont les e-déchets, pourquoi ils sont dangereux, et comment les valoriser en sécurité.",
  impact_h:"L’impact d’E-Waste Link", impact_p:"Totaux des échanges marqués comme conclus par les membres.",
  i_deals:"Échanges conclus", i_kg:"Kilogrammes traités", i_units:"Unités traitées", i_members:"Membres", i_active:"Annonces actives", by_cat:"Échanges par catégorie", by_country:"Échanges par pays", no_data:"Aucun échange conclu pour l’instant.",
  guides_h:"Guides", guide_search:"Rechercher dans les guides", no_guides:"Aucun guide ne correspond.",
  check_h:"Liste de contrôle du stockage", check_p:"Imprimez-la et affichez-la là où vous stockez batteries et e-déchets.", print:"Imprimer la liste",
  gloss_h:"Lexique",
  quiz_h:"Testez vos connaissances", quiz_score:(a,b)=>`Vous avez ${a} bonne(s) réponse(s) sur ${b}.`, quiz_again:"Recommencer", quiz_right:"Correct", quiz_wrong:"Pas tout à fait",
  comm_h:"Conseils de la communauté", comm_p:"Partagez ce qui a marché : un système de reprise, une astuce de réparation, un bon recycleur.",
  c_title:"Titre", c_topic:"Thème", c_body:"Votre conseil", c_post:"Partager", c_posted:"Conseil partagé", c_none:"Aucun conseil pour l’instant. Partagez le premier.", helpful:"Utile", c_del_q:"Supprimer ce conseil ?",
  topic:{safety:"Sécurité",repair:"Réparation",business:"Activité",policy:"Réglementation",other:"Autre"},
  find_rec:"Trouver recycleurs et réparateurs",
  admin_h:"Modération", admin_p:"Visible uniquement par les éditeurs de cette page.", a_reports:"Signalements ouverts", a_none:"Aucun signalement ouvert.", a_hide:"Masquer", a_unhide:"Afficher", a_resolve:"Clore", a_suspend:"Suspendre", a_unsuspend:"Lever la suspension",
  a_members:"Membres", a_verify:"Vérifier", a_unverify:"Retirer la vérification", a_hidden:"Contenus masqués", a_hidden_none:"Rien n’est masqué.",
  a_ann:"Annonce générale", a_ann_p:"Affichée en haut du marché pour tous.", a_ann_en:"Texte anglais", a_ann_fr:"Texte français", a_ann_save:"Publier", a_ann_clear:"Retirer", a_ann_saved:"Annonce mise à jour",
  a_export:"Exports", a_exp_l:"Toutes les annonces (CSV)", a_exp_m:"Membres (CSV)", a_legacy:"Anciennes données", a_legacy_p:n=>`${n} élément(s) de la première version, affichés en lecture seule.`, a_legacy_del:"Supprimer les anciennes données",
  a_reported_by:"Signalé par", a_target_gone:"Cet élément n’existe plus.", a_search:"Rechercher un membre",
  error:"L’enregistrement a échoué. Vérifiez votre connexion et réessayez.", err_quota:"Stockage plein. Supprimez d’anciennes annonces ou conseils et réessayez.", err_perm:"Vous n’avez pas l’autorisation de faire cela ici.", err_big:"Trop de données sur votre compte. Supprimez d’anciennes annonces d’abord.",
  offline:"Vous êtes hors ligne. Les modifications échoueront jusqu’à la reconnexion.",
  foot:"Conçu pour les PME des pays du ROGEAP en Afrique de l’Ouest, au Sahel et en Afrique centrale, et ouvert à tous. Les annonces sont publiées par les membres : vérifiez articles et partenaires avant tout échange, et ne confiez les déchets dangereux qu’à des opérateurs agréés.",
  ago_m:n=>`il y a ${n} min`, ago_h:n=>`il y a ${n} h`, ago_d:n=>`il y a ${n} j`, just:"à l’instant", someone:"Un membre", close:"Fermer", confirm_q:"Êtes-vous sûr ?", yes:"Oui", no:"Annuler"
}};
Object.assign(T.en, {
  complete:"Record a deal", deal_comp_h:"Record a deal", deals_none:"Recorded deals appear here. Record one from a listing or a conversation.",
  impact_p:"Totals from deals recorded by members. Confirmed deals have been confirmed by both sides.", i_deals:"Deals recorded",
  lang_label:"Language",
  deal_rec:"Record a deal", deal_keep:"Keep the listing open (more available)", deal_keep_h:"Leave this ticked for services and repeat buyers.",
  deal_confirm:"Confirm this deal", deal_confirmed:"Confirmed by both", deal_pending:"Awaiting confirmation", deal_confirm_done:"Deal confirmed. Thank you.",
  deal_remove:"Remove record", deal_remove_q:"Remove this deal record? It will no longer count towards impact or reviews.", deal_removed:"Deal record removed",
  to_confirm:n=>n===1?"1 deal to confirm":`${n} deals to confirm`, i_confirmed:"Confirmed by both parties", n_deals:n=>n===1?"1 deal recorded":`${n} deals recorded`,
  reviews_note:"Only members who recorded a deal together can review each other.",
  matches_h:"Possible matches", matches_p:"Listings in the same category that fit this one.",
  ss_save:"Save this search", ss_saved:"Search saved", ss_h:"Saved searches", ss_none:"Save a search from the marketplace to see new matches here.", ss_new:n=>`${n} new`, ss_del:"Delete saved search", ss_default:"All listings", ss_listings:"Saved listings",
  qr:{avail:"Is this still available?", price:"What is your best price?", pickup:"When can I collect it?", photos:"Can you send more photos on WhatsApp?"},
  block:"Block", unblock:"Unblock", blocked_toast:"Member blocked. You won’t see their messages or listings.", unblocked_toast:"Member unblocked",
  block_q:"Block this member? You won’t see their messages or listings, and they won’t know.", blocked_h:"Blocked members", blocked_none:"You haven’t blocked anyone.",
  listing_removed:"Listing removed", photo_n:(a,b)=>`Photo ${a} of ${b}`, zoom:"Enlarge photo", back_listing:"Back to listing",
  lt_guides:"Guides", lt_events:"Events", lt_comm:"Community", lt_quiz:"Quiz", lt_insights:"Impact & prices",
  ev_h:"Events and collection drives", ev_p:"Collection drives, training sessions and awareness days organised by members.", ev_add:"Add an event",
  ev_title:"Event name", ev_kind:"Type", ev_kinds:{collection:"Collection drive",training:"Training",awareness:"Awareness day",market:"Trade fair",other:"Other"},
  ev_date:"Date", ev_time:"Start time", ev_venue:"Venue or address", ev_desc:"Details", ev_save:"Publish event", ev_saved:"Event published",
  ev_upcoming:"Upcoming", ev_past:"Past", ev_none:"No upcoming events. Add one to invite members.", ev_past_none:"No past events.", ev_going:"I’m going", ev_going_on:"Going",
  ev_n_going:n=>n===1?"1 going":`${n} going`, ev_cal:"Add to Google Calendar", ev_del_q:"Delete this event?", ev_date_err:"Choose a date from today onwards.", ev_by:"Organised by", ev_deleted:"Event deleted",
  pr_h:"Asking prices", pr_p:"Median asking prices from listings that show a price, grouped by category, currency and unit. A guide, not a quote.",
  pr_cat:"Category", pr_n:"Listings", pr_med:"Median per unit", pr_range:"Range", pr_none:"Not enough priced listings yet. At least 2 per group are needed.",
  gs_h:"Getting started", gs_profile:"Create your business profile", gs_contact:"Add a phone or WhatsApp number", gs_listing:"Post your first listing", gs_search:"Save a search for items you need", gs_guide:"Read the battery storage guide",
  a_exp_d:"Deals (CSV)", a_ann_pt:"Portuguese text", send_hint:"Enter to send, Shift+Enter for a new line"
});
Object.assign(T.fr, {
  complete:"Enregistrer un échange", deal_comp_h:"Enregistrer un échange", deals_none:"Les échanges enregistrés apparaissent ici. Enregistrez-en un depuis une annonce ou une conversation.",
  impact_p:"Totaux des échanges enregistrés par les membres. Les échanges confirmés l’ont été par les deux parties.", i_deals:"Échanges enregistrés",
  lang_label:"Langue",
  deal_rec:"Enregistrer un échange", deal_keep:"Garder l’annonce ouverte (encore disponible)", deal_keep_h:"Laissez coché pour les services et les acheteurs réguliers.",
  deal_confirm:"Confirmer cet échange", deal_confirmed:"Confirmé par les deux", deal_pending:"En attente de confirmation", deal_confirm_done:"Échange confirmé. Merci.",
  deal_remove:"Supprimer l’enregistrement", deal_remove_q:"Supprimer cet enregistrement ? Il ne comptera plus dans l’impact ni pour les avis.", deal_removed:"Enregistrement supprimé",
  to_confirm:n=>n<=1?`${n} échange à confirmer`:`${n} échanges à confirmer`, i_confirmed:"Confirmés par les deux parties", n_deals:n=>n<=1?`${n} échange enregistré`:`${n} échanges enregistrés`,
  reviews_note:"Seuls les membres ayant enregistré un échange ensemble peuvent s’évaluer.",
  matches_h:"Correspondances possibles", matches_p:"Annonces de la même catégorie qui correspondent.",
  ss_save:"Enregistrer cette recherche", ss_saved:"Recherche enregistrée", ss_h:"Recherches enregistrées", ss_none:"Enregistrez une recherche depuis le marché pour voir ici les nouvelles correspondances.", ss_new:n=>`${n} nouv.`, ss_del:"Supprimer la recherche", ss_default:"Toutes les annonces", ss_listings:"Annonces en favori",
  qr:{avail:"Est-ce toujours disponible ?", price:"Quel est votre meilleur prix ?", pickup:"Quand puis-je venir chercher ?", photos:"Pouvez-vous envoyer d’autres photos sur WhatsApp ?"},
  block:"Bloquer", unblock:"Débloquer", blocked_toast:"Membre bloqué. Vous ne verrez plus ses messages ni ses annonces.", unblocked_toast:"Membre débloqué",
  block_q:"Bloquer ce membre ? Vous ne verrez plus ses messages ni ses annonces, et il n’en saura rien.", blocked_h:"Membres bloqués", blocked_none:"Vous n’avez bloqué personne.",
  listing_removed:"Annonce supprimée", photo_n:(a,b)=>`Photo ${a} sur ${b}`, zoom:"Agrandir la photo", back_listing:"Retour à l’annonce",
  lt_guides:"Guides", lt_events:"Événements", lt_comm:"Communauté", lt_quiz:"Quiz", lt_insights:"Impact et prix",
  ev_h:"Événements et collectes", ev_p:"Collectes, formations et journées de sensibilisation organisées par les membres.", ev_add:"Ajouter un événement",
  ev_title:"Nom de l’événement", ev_kind:"Type", ev_kinds:{collection:"Collecte",training:"Formation",awareness:"Journée de sensibilisation",market:"Foire commerciale",other:"Autre"},
  ev_date:"Date", ev_time:"Heure de début", ev_venue:"Lieu ou adresse", ev_desc:"Détails", ev_save:"Publier l’événement", ev_saved:"Événement publié",
  ev_upcoming:"À venir", ev_past:"Passés", ev_none:"Aucun événement à venir. Ajoutez-en un pour inviter les membres.", ev_past_none:"Aucun événement passé.", ev_going:"J’y vais", ev_going_on:"Inscrit",
  ev_n_going:n=>n<=1?`${n} participant`:`${n} participants`, ev_cal:"Ajouter à Google Agenda", ev_del_q:"Supprimer cet événement ?", ev_date_err:"Choisissez une date à partir d’aujourd’hui.", ev_by:"Organisé par", ev_deleted:"Événement supprimé",
  pr_h:"Prix demandés", pr_p:"Prix médians demandés dans les annonces affichant un prix, par catégorie, devise et unité. Un repère, pas un devis.",
  pr_cat:"Catégorie", pr_n:"Annonces", pr_med:"Médiane par unité", pr_range:"Fourchette", pr_none:"Pas encore assez d’annonces avec prix. Il en faut au moins 2 par groupe.",
  gs_h:"Pour bien démarrer", gs_profile:"Créer le profil de l’entreprise", gs_contact:"Ajouter un téléphone ou un numéro WhatsApp", gs_listing:"Publier votre première annonce", gs_search:"Enregistrer une recherche", gs_guide:"Lire le guide de stockage des batteries",
  a_exp_d:"Échanges (CSV)", a_ann_pt:"Texte portugais", send_hint:"Entrée pour envoyer, Maj+Entrée pour aller à la ligne"
});
T.pt = {
  skip:"Saltar para o conteúdo",
  tab_market:"Mercado", tab_inbox:"Mensagens", tab_post:"Publicar", tab_learn:"Aprender", tab_me:"A minha conta", tab_me_short:"Eu", tab_admin:"Moderação",
  post_cta:"Publicar anúncio",
  hero_h:"Dê aos aparelhos velhos um novo dono.",
  hero_p:"O E-Waste Link liga empresas com equipamentos eletrónicos usados ou avariados aos coletores, reparadores e recicladores que os podem aproveitar, a começar pelo solar fora da rede na África Ocidental e Central.",
  hero_browse:"Ver anúncios", c_sup:"Fornecedores", c_sup_s:"PME, distribuidores solares", c_col:"Coletores", c_col_s:"reparar, recondicionar, reciclar",
  m_listings:"Anúncios", m_biz:"Empresas",
  all:"Todos", t_supply:"Resíduos disponíveis", t_service:"Serviço oferecido", t_wanted:"Procura / recolha",
  t_supply_s:"Disponível", t_service_s:"Serviço", t_wanted_s:"Procura",
  t_supply_d:"Vender ou doar artigos usados, avariados ou em fim de vida.", t_service_d:"Oferecer recolha, reparação, recondicionamento ou reciclagem.", t_wanted_d:"Pedir artigos que quer recolher ou comprar.",
  filters:"Filtros", filters_n:n=>`Filtros (${n} ativos)`,
  search:"Pesquisar", search_ph:"Título, local, empresa…", any_cat:"Todas as categorias", any_country:"Todos os países", any_kind:"Todos os tipos",
  sort:"Ordenar", s_new:"Mais recentes", s_pasc:"Preço: do mais baixo", s_pdesc:"Preço: do mais alto", s_free:"Gratuitos primeiro",
  inc_reserved:"Mostrar reservados", saved_only:"Só favoritos", verified_only:"Só verificadas", my_country:"O meu país",
  n_listings:n=>n===1?"1 anúncio":`${n} anúncios`, n_biz:n=>n===1?"1 empresa":`${n} empresas`,
  empty_h:"Nenhum anúncio encontrado", empty_p:"Tente menos filtros, ou publique o primeiro anúncio para esta zona.", clear:"Limpar filtros",
  empty_biz:"Nenhuma empresa corresponde a estes filtros.",
  show_more:"Ver mais", loading:"A carregar…",
  free:"Grátis", negotiable:"Negociável", on_request:"Preço sob consulta",
  cat:{solar_panel:"Painéis solares",battery_lead:"Baterias de chumbo-ácido",battery_lithium:"Baterias de lítio",inverter:"Inversores e reguladores",solar_lantern:"Lanternas solares",shs:"Kits solares domésticos",phone:"Telemóveis e tablets",computer:"Computadores e informática",appliance:"Eletrodomésticos (TV, ventoinhas, frigoríficos)",cable:"Cabos e fios",mixed:"Resíduos eletrónicos mistos",other:"Outro"},
  svc:{collection:"Recolha",repair:"Reparação",refurbish:"Recondicionamento e revenda",recycling:"Reciclagem e desmontagem",battery:"Teste de baterias e segunda vida",transport:"Transporte e logística",training:"Formação e aconselhamento"},
  cond:{working:"A funcionar",repairable:"Reparável",parts:"Para peças",scrap:"Sucata / fim de vida"},
  kind:{sme:"PME / empresa",distributor:"Distribuidor solar ou eletrónico",collector:"Coletor / agregador",repairer:"Técnico de reparação",recycler:"Reciclador",ngo:"ONG / projeto",individual:"Particular"},
  unit:{units:"unidades",kg:"kg",t:"toneladas"},
  st:{active:"Disponível",reserved:"Reservado",completed:"Concluído",closed:"Fechado",expired:"Expirado"},
  new_tag:"Novo", hidden_tag:"Oculto pela moderação", verified:"Empresa verificada", legacy:"Anúncio antigo",
  f_type:"O que está a publicar?", f_title:"Título", f_title_ph:"ex. 40 baterias de chumbo 12 V usadas", f_title_err:"Use entre 5 e 120 caracteres.",
  f_cat:"Categoria", f_svc:"Serviço", f_items:"Artigos que trata", f_qty:"Quantidade", f_unit:"Unidade",
  f_cond:"Estado", f_price:"Preço", f_pt:"Preço", f_amount:"Valor", f_cur:"Moeda", f_price_err:"Indique um preço igual ou superior a 0.",
  pt_free:"Grátis", pt_sale:"Preço fixo", pt_neg:"Negociável",
  f_country:"País", f_city:"Cidade ou zona", f_cover:"Zona que cobre", f_cover_ph:"ex. Praia e Santiago",
  f_desc:"Detalhes", f_desc_ph:"Marca, idade, como está guardado, horários de recolha, tudo o que um comprador ou coletor deve saber.",
  f_photos:"Fotografias", f_photos_h:"Até 4. As fotografias são reduzidas para poupar dados.", add_photo:"Adicionar foto", remove_photo:"Remover foto",
  f_publish:"Publicar anúncio", f_update:"Guardar alterações", f_cancel:"Cancelar", published:"Anúncio publicado", updated:"Alterações guardadas",
  uploading:(a,b)=>`A enviar a foto ${a} de ${b}…`, photo_fail:"Não foi possível enviar uma foto, que foi ignorada.",
  draft_restored:"O seu rascunho não guardado foi recuperado.", discard_draft:"Eliminar rascunho",
  edit_h:"Editar anúncio", other_country:"Outro país", other_country_ph:"Escreva o seu país", required:"Obrigatório", fix_errors:"Verifique os campos assinalados.",
  chars:(n,m)=>`${n}/${m}`,
  need_profile_h:"Crie primeiro o perfil da empresa", need_profile_p:"Anúncios e mensagens mostram o nome da sua empresa e como o contactar. Demora um minuto.", go_profile:"Criar perfil",
  onb_h:"Bem-vindo ao E-Waste Link", onb_p:"Crie o perfil da sua empresa para publicar anúncios, falar com outros membros e construir a sua reputação.",
  acc_h:"A minha conta", me_profile:"Perfil", me_listings:"Os meus anúncios", me_saved:"Guardados", me_deals:"Negócios e avaliações", me_settings:"Definições",
  acc_p:"É assim que fornecedores e coletores o veem. Indique pelo menos um contacto.",
  p_name:"Nome da empresa ou nome a mostrar", p_kind:"O que melhor o descreve", p_phone:"Telefone", p_wa:"Número de WhatsApp", p_wa_ph:"Com o indicativo, ex. +238 991 23 45",
  p_email:"E-mail", p_about:"Sobre a empresa", p_about_ph:"O que faz, o que compra ou recolhe, o seu horário.", p_web:"Site ou página nas redes",
  p_save:"Guardar perfil", p_create:"Criar perfil", p_saved:"Perfil guardado", p_preview:"Ver perfil público", p_complete:n=>`Perfil ${n}% completo`,
  e_contact:"Indique um telefone, número de WhatsApp ou e-mail.", e_phone:"Use algarismos, espaços e um + opcional, ex. +245 955 12 34 56.", e_wa:"Comece por + e o indicativo do país, ex. +238…", e_email:"Indique um e-mail válido.", e_web:"Comece por http:// ou https://",
  member_since:d=>`Membro desde ${d}`,
  my_none:"Ainda não publicou nada.", saved_none:"Os anúncios que marcar com a estrela aparecem aqui.", saved_gone:"Este anúncio já não está disponível.", unsave:"Remover",
  edit:"Editar", renew:"Renovar", reserve:"Marcar como reservado", unreserve:"Marcar como disponível", complete:"Registar negócio", close_l:"Fechar", reopen:"Reabrir", del:"Eliminar", share:"Partilhar", report:"Denunciar",
  del_q:"Eliminar este anúncio de vez? Não é possível desfazer.", deleted:"Anúncio eliminado", renewed:"Anúncio renovado por 90 dias", status_saved:"Estado atualizado",
  expires_in:n=>`Expira em ${n} dias`, expired_note:"Os anúncios expirados ficam ocultos no mercado. Renove para voltar a mostrar.",
  contact:"Contacto", call:"Ligar", whatsapp:"WhatsApp", email:"E-mail", website:"Site", message:"Mensagem", message_owner:"Enviar mensagem",
  save:"Guardar", saved:"Guardado", saved_toast:"Guardado na sua lista", unsaved_toast:"Removido da sua lista",
  posted_by:"Publicado por", posted:"Publicado", updated_at:"Atualizado", location:"Local", quantity:"Quantidade", view_biz:"Ver empresa",
  own_listing:"Este anúncio é seu.",
  share_h:"Partilhar este anúncio", copy:"Copiar ligação", copied:"Ligação copiada", share_wa:"Partilhar no WhatsApp", copy_manual:"Copie esta ligação:",
  rep_h:"Denunciar", rep_reason:"Motivo", rep_note:"Algo que a moderação deva saber", rep_send:"Enviar denúncia", rep_sent:"Obrigado. A moderação vai analisar.", rep_already:"Já denunciou isto.",
  rr:{scam:"Burla ou fraude",hazard:"Manuseamento perigoso de resíduos",wrong:"Informação falsa ou enganosa",spam:"Spam ou duplicado",abuse:"Conteúdo ofensivo",other:"Outra coisa"},
  deal_res_h:"Marcar como reservado", deal_comp_h:"Registar um negócio", deal_with:"Com quem?", deal_outside:"Alguém fora do E-Waste Link", deal_qty:"Quantidade tratada", deal_qty_h:"Usada nos números de impacto.",
  deal_save:"Confirmar", deal_done:"Negócio registado. Obrigado por entregar os resíduos em boas mãos.",
  inbox_h:"Mensagens", inbox_none:"Ainda não há conversas. Envie uma mensagem a partir de um anúncio para começar.", pick_thread:"Escolha uma conversa.",
  general:"Pedido geral", about_listing:"Sobre", write_ph:"Escreva uma mensagem…", send:"Enviar", back:"Voltar", msg_note:"As mensagens ficam guardadas nesta página partilhada. Não envie dados bancários.",
  msg_fail:"Mensagem não enviada. Verifique a ligação e tente de novo.", deal_for:n=>`Negócio com ${n}:`, you_label:"Você",
  today:"Hoje", yesterday:"Ontem",
  reviews:"Avaliações", no_reviews:"Ainda sem avaliações.", review_h:n=>`Avaliar ${n}`, review_stars:"Classificação", review_text:"Como foi trabalhar com eles?", review_send:"Publicar avaliação", review_done:"Avaliação publicada", review_edit:"Editar avaliação", leave_review:"Deixar avaliação", stars_n:n=>`${n} de 5 estrelas`,
  deals_none:"Os negócios registados aparecem aqui. Registe um a partir de um anúncio ou conversa.", deal_line:(a,b)=>`${a} com ${b}`, my_impact:"O meu impacto",
  set_lang:"Idioma", set_theme:"Tema", th_system:"Igual ao dispositivo", th_light:"Claro", th_dark:"Escuro", set_lite:"Poupança de dados", set_lite_d:"Não carregar fotografias. Útil em ligações lentas ou caras.",
  export_mine:"Descarregar os meus anúncios (CSV)", export_done:"Transferência pronta", export_fail:"A transferência não começou.",
  privacy_h:"Os seus dados", privacy_p:"O seu perfil, anúncios, dicas e avaliações são visíveis para os membros desta página. As mensagens só são mostradas às pessoas da conversa, mas ficam guardadas na página partilhada.",
  signin_h:"Inicie sessão para participar", signin_p:"Pode ver anúncios e guias. Inicie sessão com o Google para criar um perfil, publicar anúncios, participar em discussões e enviar mensagens.",
  readonly:"O seu acesso a esta página é só de leitura, por isso publicar e enviar mensagens está desativado.",
  suspended:"A sua conta foi suspensa pela moderação. Pode consultar, mas não publicar.",
  learn_h:"Aprender e agir", learn_p:"Guias práticos sobre o que são os resíduos eletrónicos, porque são perigosos e como aproveitá-los com segurança e lucro.",
  impact_h:"O impacto do E-Waste Link", impact_p:"Totais dos negócios registados pelos membros. Os confirmados foram confirmados pelas duas partes.",
  i_deals:"Negócios registados", i_kg:"Quilos tratados", i_units:"Unidades tratadas", i_members:"Membros", i_active:"Anúncios ativos", by_cat:"Negócios por categoria", by_country:"Negócios por país", no_data:"Ainda não há negócios registados.",
  guides_h:"Guias", guide_search:"Pesquisar nos guias", no_guides:"Nenhum guia corresponde à pesquisa.",
  check_h:"Lista de verificação do armazenamento", check_p:"Imprima-a e afixe-a onde guarda baterias e resíduos eletrónicos.", print:"Imprimir lista",
  gloss_h:"Glossário",
  quiz_h:"Teste os seus conhecimentos", quiz_score:(a,b)=>`Acertou ${a} de ${b}.`, quiz_again:"Tentar de novo", quiz_right:"Certo", quiz_wrong:"Não exatamente",
  comm_h:"Dicas da comunidade", comm_p:"Partilhe o que resultou: um sistema de retoma, um truque de reparação, um bom reciclador.",
  c_title:"Título", c_topic:"Tema", c_body:"A sua dica", c_post:"Partilhar dica", c_posted:"Dica partilhada", c_none:"Ainda não há dicas. Partilhe a primeira.", helpful:"Útil", c_del_q:"Eliminar esta dica?",
  topic:{safety:"Segurança",repair:"Reparação",business:"Negócio",policy:"Regulamentação",other:"Outro"},
  find_rec:"Encontrar recicladores e reparadores",
  admin_h:"Moderação", admin_p:"Visível apenas para os editores desta página.", a_reports:"Denúncias abertas", a_none:"Não há denúncias abertas.", a_hide:"Ocultar", a_unhide:"Mostrar", a_resolve:"Resolver", a_suspend:"Suspender", a_unsuspend:"Levantar suspensão",
  a_members:"Membros", a_verify:"Verificar", a_unverify:"Retirar verificação", a_hidden:"Conteúdo oculto", a_hidden_none:"Nada está oculto.",
  a_ann:"Aviso geral", a_ann_p:"Mostrado no topo do mercado para todos.", a_ann_en:"Texto em inglês", a_ann_fr:"Texto em francês", a_ann_save:"Publicar aviso", a_ann_clear:"Remover", a_ann_saved:"Aviso atualizado",
  a_export:"Exportações", a_exp_l:"Todos os anúncios (CSV)", a_exp_m:"Membros (CSV)", a_legacy:"Dados antigos", a_legacy_p:n=>`${n} elemento(s) da primeira versão da app, mostrados só para leitura.`, a_legacy_del:"Eliminar dados antigos",
  a_reported_by:"Denunciado por", a_target_gone:"Este elemento já não existe.", a_search:"Pesquisar membros",
  error:"Não foi guardado. Verifique a ligação e tente de novo.", err_quota:"O armazenamento está cheio. Elimine anúncios ou dicas antigas e tente de novo.", err_perm:"Não tem permissão para fazer isso aqui.", err_big:"Demasiados dados na sua conta. Elimine primeiro alguns anúncios antigos.",
  offline:"Está sem ligação. As alterações vão falhar até voltar a ligar.",
  foot:"Criado para as PME dos países do ROGEAP na África Ocidental, no Sahel e na África Central, e aberto a todos. Os anúncios são publicados pelos membros: verifique artigos e parceiros antes de negociar, e entregue resíduos perigosos apenas a operadores licenciados.",
  ago_m:n=>`há ${n} min`, ago_h:n=>`há ${n} h`, ago_d:n=>`há ${n} d`, just:"agora mesmo", someone:"Um membro", close:"Fechar", confirm_q:"Tem a certeza?", yes:"Sim", no:"Cancelar",
  lang_label:"Idioma",
  deal_rec:"Registar negócio", deal_keep:"Manter o anúncio aberto (ainda disponível)", deal_keep_h:"Deixe marcado para serviços e compradores habituais.",
  deal_confirm:"Confirmar este negócio", deal_confirmed:"Confirmado pelos dois", deal_pending:"A aguardar confirmação", deal_confirm_done:"Negócio confirmado. Obrigado.",
  deal_remove:"Remover registo", deal_remove_q:"Remover este registo? Deixará de contar para o impacto e para as avaliações.", deal_removed:"Registo removido",
  to_confirm:n=>n===1?"1 negócio por confirmar":`${n} negócios por confirmar`, i_confirmed:"Confirmados pelas duas partes", n_deals:n=>n===1?"1 negócio registado":`${n} negócios registados`,
  reviews_note:"Só os membros que registaram um negócio juntos se podem avaliar.",
  matches_h:"Possíveis correspondências", matches_p:"Anúncios da mesma categoria que encaixam neste.",
  ss_save:"Guardar esta pesquisa", ss_saved:"Pesquisa guardada", ss_h:"Pesquisas guardadas", ss_none:"Guarde uma pesquisa no mercado para ver aqui as novidades.", ss_new:n=>`${n} novos`, ss_del:"Eliminar pesquisa", ss_default:"Todos os anúncios", ss_listings:"Anúncios guardados",
  qr:{avail:"Ainda está disponível?", price:"Qual é o seu melhor preço?", pickup:"Quando posso ir buscar?", photos:"Pode enviar mais fotos pelo WhatsApp?"},
  block:"Bloquear", unblock:"Desbloquear", blocked_toast:"Membro bloqueado. Não verá as mensagens nem os anúncios dele.", unblocked_toast:"Membro desbloqueado",
  block_q:"Bloquear este membro? Não verá as mensagens nem os anúncios dele, e ele não será avisado.", blocked_h:"Membros bloqueados", blocked_none:"Não bloqueou ninguém.",
  listing_removed:"Anúncio removido", photo_n:(a,b)=>`Foto ${a} de ${b}`, zoom:"Ampliar foto", back_listing:"Voltar ao anúncio",
  lt_guides:"Guias", lt_events:"Eventos", lt_comm:"Comunidade", lt_quiz:"Questionário", lt_insights:"Impacto e preços",
  ev_h:"Eventos e campanhas de recolha", ev_p:"Campanhas de recolha, formações e dias de sensibilização organizados pelos membros.", ev_add:"Adicionar evento",
  ev_title:"Nome do evento", ev_kind:"Tipo", ev_kinds:{collection:"Campanha de recolha",training:"Formação",awareness:"Dia de sensibilização",market:"Feira comercial",other:"Outro"},
  ev_date:"Data", ev_time:"Hora de início", ev_venue:"Local ou morada", ev_desc:"Detalhes", ev_save:"Publicar evento", ev_saved:"Evento publicado",
  ev_upcoming:"Próximos", ev_past:"Anteriores", ev_none:"Não há eventos próximos. Adicione um para convidar os membros.", ev_past_none:"Não há eventos anteriores.", ev_going:"Vou participar", ev_going_on:"Inscrito",
  ev_n_going:n=>n===1?"1 participante":`${n} participantes`, ev_cal:"Adicionar ao Google Calendar", ev_del_q:"Eliminar este evento?", ev_date_err:"Escolha uma data a partir de hoje.", ev_by:"Organizado por", ev_deleted:"Evento eliminado",
  pr_h:"Preços pedidos", pr_p:"Preços medianos pedidos nos anúncios com preço, por categoria, moeda e unidade. Uma referência, não um orçamento.",
  pr_cat:"Categoria", pr_n:"Anúncios", pr_med:"Mediana por unidade", pr_range:"Intervalo", pr_none:"Ainda não há anúncios com preço suficientes. São precisos pelo menos 2 por grupo.",
  gs_h:"Primeiros passos", gs_profile:"Criar o perfil da empresa", gs_contact:"Adicionar telefone ou WhatsApp", gs_listing:"Publicar o primeiro anúncio", gs_search:"Guardar uma pesquisa", gs_guide:"Ler o guia de armazenamento de baterias",
  a_exp_d:"Negócios (CSV)", a_ann_pt:"Texto em português", send_hint:"Enter para enviar, Shift+Enter para nova linha"
};
T.en.a_ann_pt = T.en.a_ann_pt || "Portuguese text";
const L_EN = {
  learn_p:"In-depth guides, country rules and trusted tools to handle e-waste safely and profitably.",
  lt_countries:"Countries", lt_resources:"Tools & resources",
  gcat:{basics:"Basics",safety:"Safety",business:"Business",policy:"Rules & policy",technical:"Technical"}, g_all_cats:"All topics",
  glvl:{"1":"Beginner","2":"Intermediate","3":"Advanced"}, g_any_lvl:"All levels", g_min:n=>`${n} min read`,
  g_progress:(a,b)=>`${a} of ${b} guides completed`, g_done:"Mark as complete", g_done_on:"Completed", g_undo:"Mark as not complete",
  g_key:"Key points", g_depth:"In depth", g_actions:"What to do next", g_related:"Further reading", g_next:"Next guide", g_prev:"Previous guide", g_back:"All guides", g_print:"Print this guide", g_level:"Level", g_topic:"Topic",
  c_h:"E-waste rules and facilities by country", c_p:"Laws, authorities and known facilities for each ROGEAP country.", c_pick:"Choose a country",
  c_status:{dedicated:"Specific e-waste rules",general:"General waste law only"},
  c_epr:{yes:"EPR in place",unk:"EPR not confirmed",no:"No EPR found"},
  c_laws:"Laws and regulations", c_none_laws:"No e-waste-specific instrument was found in our review.",
  c_general:"General environmental, waste and hazardous-waste laws still apply, as do the Basel Convention and, where ratified, the Bamako Convention. Treat lead-acid batteries as hazardous waste and ask the national environment authority which permit you need before collecting, storing or exporting.",
  c_auth:"Authorities to contact", c_fac:"Facilities and initiatives", c_fac_none:"No formal e-waste facility was identified in our review. Look for members below or ask the national authority.",
  c_members:"Collectors, repairers and recyclers on E-Waste Link", c_members_none:"No collectors, repairers or recyclers are listed here yet.", c_members_all:"See all in the directory",
  c_events:"Upcoming events in this country", c_more:"Check official sources", c_leap:"National legislation (UNEP LEAP)", c_informea:"Treaty status and Basel submissions (InforMEA)",
  c_compare:"Compare all countries", c_country:"Country", c_main:"Main instrument", c_suggest:"Suggest a correction", c_suggest_h:"Suggest a correction", c_suggest_p:"Tell moderators what is out of date or missing, with a source if you can.", c_suggest_sent:"Thank you. Moderators will review your correction.",
  c_reviewed:d=>`Reviewed ${d}`, c_disclaimer:"General information, not legal advice. Laws change; confirm with the national environment authority.", c_open:"View profile", c_my:"Your country", c_doc:"Official document",
  r_h:"Tools and resources", r_p:"Trusted toolkits, data, policy maps and treaties from GOGLA, the World Bank, ITU, UNEP and others.",
  r_type:{toolkit:"Toolkit",policy:"Policy & law",data:"Data",treaty:"Treaty",training:"Training",report:"Report",library:"Library",directory:"Directory",programme:"Programme"},
  r_any:"All types", r_aud:{company:"Companies",government:"Government",recycler:"Recyclers"}, r_any_aud:"Everyone", r_open:"Open", r_save:"Save", r_saved:"Saved", r_saved_only:"Saved only", r_none:"No resources match.", r_by:"By", ext:"opens in a new tab", r_used:"Used in guides",
  quiz_p:(n,m)=>`${n} questions picked at random from ${m}.`, quiz_new:"New questions", quiz_why:"Why"
};
const L_FR = {
  learn_p:"Guides approfondis, règles par pays et outils fiables pour gérer les e-déchets en sécurité et avec profit.",
  lt_countries:"Pays", lt_resources:"Outils et ressources",
  gcat:{basics:"Bases",safety:"Sécurité",business:"Activité",policy:"Règles et politiques",technical:"Technique"}, g_all_cats:"Tous les thèmes",
  glvl:{"1":"Débutant","2":"Intermédiaire","3":"Avancé"}, g_any_lvl:"Tous niveaux", g_min:n=>`${n} min de lecture`,
  g_progress:(a,b)=>`${a} guide(s) terminé(s) sur ${b}`, g_done:"Marquer comme terminé", g_done_on:"Terminé", g_undo:"Marquer comme non terminé",
  g_key:"Points clés", g_depth:"En profondeur", g_actions:"Prochaines étapes", g_related:"Pour aller plus loin", g_next:"Guide suivant", g_prev:"Guide précédent", g_back:"Tous les guides", g_print:"Imprimer ce guide", g_level:"Niveau", g_topic:"Thème",
  c_h:"Règles et installations par pays", c_p:"Lois, autorités et installations connues pour chaque pays du ROGEAP.", c_pick:"Choisissez un pays",
  c_status:{dedicated:"Règles spécifiques aux e-déchets",general:"Loi générale sur les déchets"},
  c_epr:{yes:"REP en place",unk:"REP non confirmée",no:"Pas de REP trouvée"},
  c_laws:"Lois et règlements", c_none_laws:"Aucun texte spécifique aux e-déchets n’a été trouvé dans notre revue.",
  c_general:"Les lois générales sur l’environnement, les déchets et les déchets dangereux s’appliquent, ainsi que la Convention de Bâle et, si elle est ratifiée, celle de Bamako. Traitez les batteries plomb comme des déchets dangereux et demandez à l’autorité nationale de l’environnement quelle autorisation est requise avant de collecter, stocker ou exporter.",
  c_auth:"Autorités à contacter", c_fac:"Installations et initiatives", c_fac_none:"Aucune installation formelle n’a été identifiée. Consultez les membres ci-dessous ou l’autorité nationale.",
  c_members:"Collecteurs, réparateurs et recycleurs sur E-Waste Link", c_members_none:"Aucun collecteur, réparateur ou recycleur n’est encore inscrit ici.", c_members_all:"Tout voir dans l’annuaire",
  c_events:"Événements à venir dans ce pays", c_more:"Sources officielles", c_leap:"Législation nationale (UNEP LEAP)", c_informea:"Traités et notifications de Bâle (InforMEA)",
  c_compare:"Comparer tous les pays", c_country:"Pays", c_main:"Texte principal", c_suggest:"Proposer une correction", c_suggest_h:"Proposer une correction", c_suggest_p:"Indiquez aux modérateurs ce qui est dépassé ou manquant, avec une source si possible.", c_suggest_sent:"Merci. Les modérateurs vont examiner votre correction.",
  c_reviewed:d=>`Revu en ${d}`, c_disclaimer:"Information générale, pas un avis juridique. Les lois évoluent ; confirmez auprès de l’autorité nationale.", c_open:"Voir la fiche", c_my:"Votre pays", c_doc:"Document officiel",
  r_h:"Outils et ressources", r_p:"Boîtes à outils, données, cartes des politiques et traités fiables de GOGLA, la Banque mondiale, l’UIT, le PNUE et d’autres.",
  r_type:{toolkit:"Boîte à outils",policy:"Politiques et lois",data:"Données",treaty:"Traité",training:"Formation",report:"Rapport",library:"Bibliothèque",directory:"Annuaire",programme:"Programme"},
  r_any:"Tous les types", r_aud:{company:"Entreprises",government:"Administrations",recycler:"Recycleurs"}, r_any_aud:"Tout public", r_open:"Ouvrir", r_save:"Garder", r_saved:"Gardé", r_saved_only:"Gardés seulement", r_none:"Aucune ressource ne correspond.", r_by:"Par", ext:"s’ouvre dans un nouvel onglet", r_used:"Cité dans les guides",
  quiz_p:(n,m)=>`${n} questions tirées au hasard parmi ${m}.`, quiz_new:"Nouvelles questions", quiz_why:"Pourquoi"
};
const L_PT = {
  learn_p:"Guias aprofundados, regras por país e ferramentas fiáveis para gerir resíduos eletrónicos com segurança e lucro.",
  lt_countries:"Países", lt_resources:"Ferramentas e recursos",
  gcat:{basics:"Básico",safety:"Segurança",business:"Negócio",policy:"Regras e políticas",technical:"Técnico"}, g_all_cats:"Todos os temas",
  glvl:{"1":"Iniciante","2":"Intermédio","3":"Avançado"}, g_any_lvl:"Todos os níveis", g_min:n=>`${n} min de leitura`,
  g_progress:(a,b)=>`${a} de ${b} guias concluídos`, g_done:"Marcar como concluído", g_done_on:"Concluído", g_undo:"Marcar como não concluído",
  g_key:"Pontos-chave", g_depth:"Em profundidade", g_actions:"Próximos passos", g_related:"Para saber mais", g_next:"Guia seguinte", g_prev:"Guia anterior", g_back:"Todos os guias", g_print:"Imprimir este guia", g_level:"Nível", g_topic:"Tema",
  c_h:"Regras e instalações por país", c_p:"Leis, autoridades e instalações conhecidas em cada país do ROGEAP.", c_pick:"Escolha um país",
  c_status:{dedicated:"Regras próprias para resíduos eletrónicos",general:"Só lei geral de resíduos"},
  c_epr:{yes:"RAP em vigor",unk:"RAP não confirmada",no:"Sem RAP encontrada"},
  c_laws:"Leis e regulamentos", c_none_laws:"Não foi encontrado nenhum instrumento específico na nossa revisão.",
  c_general:"Aplicam-se as leis gerais de ambiente, resíduos e resíduos perigosos, bem como a Convenção de Basileia e, se ratificada, a de Bamako. Trate as baterias de chumbo como resíduos perigosos e pergunte à autoridade nacional do ambiente que licença precisa antes de recolher, armazenar ou exportar.",
  c_auth:"Autoridades a contactar", c_fac:"Instalações e iniciativas", c_fac_none:"Não foi identificada nenhuma instalação formal. Veja os membros abaixo ou pergunte à autoridade nacional.",
  c_members:"Coletores, reparadores e recicladores no E-Waste Link", c_members_none:"Ainda não há coletores, reparadores ou recicladores registados aqui.", c_members_all:"Ver todos no diretório",
  c_events:"Próximos eventos neste país", c_more:"Fontes oficiais", c_leap:"Legislação nacional (UNEP LEAP)", c_informea:"Tratados e notificações de Basileia (InforMEA)",
  c_compare:"Comparar todos os países", c_country:"País", c_main:"Instrumento principal", c_suggest:"Sugerir uma correção", c_suggest_h:"Sugerir uma correção", c_suggest_p:"Diga à moderação o que está desatualizado ou em falta, com uma fonte se possível.", c_suggest_sent:"Obrigado. A moderação vai analisar a correção.",
  c_reviewed:d=>`Revisto em ${d}`, c_disclaimer:"Informação geral, não é aconselhamento jurídico. As leis mudam; confirme com a autoridade nacional.", c_open:"Ver ficha", c_my:"O seu país", c_doc:"Documento oficial",
  r_h:"Ferramentas e recursos", r_p:"Kits, dados, mapas de políticas e tratados fiáveis da GOGLA, do Banco Mundial, da UIT, do PNUA e outros.",
  r_type:{toolkit:"Kit de ferramentas",policy:"Políticas e leis",data:"Dados",treaty:"Tratado",training:"Formação",report:"Relatório",library:"Biblioteca",directory:"Diretório",programme:"Programa"},
  r_any:"Todos os tipos", r_aud:{company:"Empresas",government:"Governo",recycler:"Recicladores"}, r_any_aud:"Todos", r_open:"Abrir", r_save:"Guardar", r_saved:"Guardado", r_saved_only:"Só guardados", r_none:"Nenhum recurso corresponde.", r_by:"De", ext:"abre num novo separador", r_used:"Usado nos guias",
  quiz_p:(n,m)=>`${n} perguntas escolhidas ao acaso entre ${m}.`, quiz_new:"Novas perguntas", quiz_why:"Porquê"
};
Object.assign(T.en, L_EN); Object.assign(T.fr, L_FR); Object.assign(T.pt, L_PT);
Object.assign(T.en, {
  src_h:"Sources", src_lbl:"Source", src_review:"E-Waste Link desk review, October 2026. We searched official databases and news; finding no source does not prove that no rule exists.",
  src_checked:d=>`Links checked ${d}`, g_src_h:"Sources for this guide", g_disclaimer:"Practical steps are general good practice. Always follow national rules and the manufacturer’s instructions.",
  r_aud_lbl:"Audience", r_type_lbl:"Type", c_epr_h:"EPR", c_status_h:"Status", c_auth_note:"Authority names come from the sources shown; confirm current contacts with the government.",
  rogeap_h:"About ROGEAP", rogeap_p:"The Regional Off-Grid Electricity Access Project builds a regional market for off-grid solar in the 15 ECOWAS countries plus Cameroon, Central African Republic, Chad and Mauritania, including support for environmental and social risk management such as e-waste.",
  rogeap_site:"ROGEAP website", rogeap_pfm_l:"Project Fund Manager: grants and support", rogeap_aspire_l:"ASPIRE installer training", foot_rogeap:"ROGEAP:"
});
T.en.c_status = Object.assign({}, T.en.c_status, {pending:"Draft e-waste rules in preparation"});
Object.assign(T.fr, {
  src_h:"Sources", src_lbl:"Source", src_review:"Revue documentaire d’E-Waste Link, octobre 2026. Nous avons consulté bases officielles et presse ; l’absence de source ne prouve pas l’absence de règle.",
  src_checked:d=>`Liens vérifiés en ${d}`, g_src_h:"Sources de ce guide", g_disclaimer:"Les étapes pratiques relèvent des bonnes pratiques générales. Suivez toujours les règles nationales et les consignes du fabricant.",
  r_aud_lbl:"Public", r_type_lbl:"Type", c_epr_h:"REP", c_status_h:"Statut", c_auth_note:"Les noms des autorités proviennent des sources indiquées ; vérifiez les contacts actuels auprès de l’administration.",
  rogeap_h:"À propos du ROGEAP", rogeap_p:"Le Projet régional d’accès à l’électricité hors réseau développe un marché régional du solaire hors réseau dans les 15 pays de la CEDEAO, au Cameroun, en Centrafrique, au Tchad et en Mauritanie, avec un appui à la gestion des risques environnementaux et sociaux comme les e-déchets.",
  rogeap_site:"Site du ROGEAP", rogeap_pfm_l:"Gestionnaire de fonds : subventions et appui", rogeap_aspire_l:"Formation des installateurs ASPIRE", foot_rogeap:"ROGEAP :"
});
T.fr.c_status = Object.assign({}, T.fr.c_status, {pending:"Règles DEEE en préparation"});
Object.assign(T.pt, {
  src_h:"Fontes", src_lbl:"Fonte", src_review:"Revisão documental do E-Waste Link, outubro de 2026. Consultámos bases oficiais e imprensa; não encontrar fonte não prova que não exista regra.",
  src_checked:d=>`Ligações verificadas em ${d}`, g_src_h:"Fontes deste guia", g_disclaimer:"Os passos práticos são boas práticas gerais. Siga sempre as regras nacionais e as instruções do fabricante.",
  r_aud_lbl:"Público", r_type_lbl:"Tipo", c_epr_h:"RAP", c_status_h:"Estado", c_auth_note:"Os nomes das autoridades vêm das fontes indicadas; confirme os contactos atuais junto do governo.",
  rogeap_h:"Sobre o ROGEAP", rogeap_p:"O Projeto Regional de Acesso à Eletricidade Fora da Rede cria um mercado regional de solar fora da rede nos 15 países da CEDEAO, Camarões, República Centro-Africana, Chade e Mauritânia, com apoio à gestão de riscos ambientais e sociais como os resíduos eletrónicos.",
  rogeap_site:"Site do ROGEAP", rogeap_pfm_l:"Gestor de fundos: subvenções e apoio", rogeap_aspire_l:"Formação de instaladores ASPIRE", foot_rogeap:"ROGEAP:"
});
T.pt.c_status = Object.assign({}, T.pt.c_status, {pending:"Regras próprias em preparação"});
const K_EN = {
  lt_collect:"Collection & contacts", k_h:"Official collection points and contacts",
  k_p:"Official lists of approved collection centres, the authorities to contact, and how producer responsibility and take-back work in each country.",
  k_all:"All countries", k_lists:"Official lists of approved collection centres", k_list_by:(o,d)=>`Published by ${o} · ${d}`, k_n_entries:n=>n===1?"1 entry":`${n} entries`,
  k_open_list:"Open official list", k_list_pdf_only:"Entries are in the official document. Open it for names, activities and contacts.",
  k_nolist:"No official public list of approved collection centres was found for this country.",
  k_auth:"Authorities to contact", k_pro:"Producer responsibility", k_pro_none:"No producer responsibility organisation was identified. Ask the authority listed above.",
  k_take:"Take-back and collection schemes", k_steps:"How it works", k_forms:"Forms and registration",
  k_basel:"Basel Convention contacts", k_basel_p:"Official competent authority and focal point for hazardous waste and cross-border e-waste movements, listed for every country.",
  k_ask:"Email an enquiry", k_call:"Call", k_email:"Email", k_web:"Website", k_map:"Map", k_hours:"Hours", k_addr:"Address",
  k_official:"Official", k_secondary:"Secondary source, verify", k_review:"Desk review",
  k_filter:"Filter by name or area", k_verify:"Contacts are reproduced as published by the source. Call ahead to confirm opening hours, accepted items and current permits.",
  k_dl:"Download list (CSV)", k_in_country:n=>`Official collection points in ${n}`, k_countries_with:(a,b)=>`${a} of ${b} countries have a published official list.`,
  k_open_country:"Collection points and contacts", k_none_match:"No entries match your filter.",
  k_ask_subj:"Enquiry: e-waste producer responsibility and take-back",
  k_ask_body:(who,place)=>`Dear Sir or Madam,\n\nI am writing on behalf of ${who}${place ? ", based in " + place : ""}. We sell, use or collect electrical and electronic equipment, including off-grid solar products.\n\nCould you please tell us:\n1. Which producer responsibility organisation or take-back scheme we should join, if any, and how to register.\n2. Which collection centres or operators are approved near us, and the procedure for handing over e-waste and batteries.\n3. Which permit or registration we need for our activity.\n\nThank you for your help.\n\nKind regards`,
  k_ask_who:"our business"
};
const K_FR = {
  lt_collect:"Collecte et contacts", k_h:"Points de collecte officiels et contacts",
  k_p:"Listes officielles des centres de collecte agréés, autorités à contacter, et fonctionnement de la responsabilité des producteurs et de la reprise dans chaque pays.",
  k_all:"Tous les pays", k_lists:"Listes officielles des centres de collecte agréés", k_list_by:(o,d)=>`Publié par ${o} · ${d}`, k_n_entries:n=>n<=1?`${n} entrée`:`${n} entrées`,
  k_open_list:"Ouvrir la liste officielle", k_list_pdf_only:"Les entrées figurent dans le document officiel. Ouvrez-le pour les noms, activités et contacts.",
  k_nolist:"Aucune liste publique officielle de centres de collecte agréés n’a été trouvée pour ce pays.",
  k_auth:"Autorités à contacter", k_pro:"Responsabilité des producteurs", k_pro_none:"Aucun éco-organisme n’a été identifié. Renseignez-vous auprès de l’autorité ci-dessus.",
  k_take:"Reprise et collecte", k_steps:"Fonctionnement", k_forms:"Formulaires et enregistrement",
  k_basel:"Contacts de la Convention de Bâle", k_basel_p:"Autorité compétente et correspondant officiels pour les déchets dangereux et les mouvements transfrontières d’e-déchets, pour chaque pays.",
  k_ask:"Envoyer une demande", k_call:"Appeler", k_email:"E-mail", k_web:"Site web", k_map:"Carte", k_hours:"Horaires", k_addr:"Adresse",
  k_official:"Officiel", k_secondary:"Source secondaire, à vérifier", k_review:"Revue documentaire",
  k_filter:"Filtrer par nom ou quartier", k_verify:"Les contacts sont reproduits tels que publiés par la source. Appelez avant pour confirmer horaires, articles acceptés et autorisations.",
  k_dl:"Télécharger la liste (CSV)", k_in_country:n=>`Points de collecte officiels : ${n}`, k_countries_with:(a,b)=>`${a} pays sur ${b} ont une liste officielle publiée.`,
  k_open_country:"Points de collecte et contacts", k_none_match:"Aucune entrée ne correspond au filtre.",
  k_ask_subj:"Demande : responsabilité des producteurs et reprise des e-déchets",
  k_ask_body:(who,place)=>`Madame, Monsieur,\n\nJe vous écris au nom de ${who}${place ? ", situé à " + place : ""}. Nous vendons, utilisons ou collectons des équipements électriques et électroniques, dont des produits solaires hors réseau.\n\nPourriez-vous nous indiquer :\n1. À quel éco-organisme ou système de reprise adhérer, le cas échéant, et comment s’enregistrer.\n2. Quels centres de collecte ou opérateurs sont agréés près de chez nous, et la procédure de remise des e-déchets et batteries.\n3. Quelle autorisation ou quel enregistrement notre activité exige.\n\nMerci de votre aide.\n\nCordialement`,
  k_ask_who:"notre entreprise"
};
const K_PT = {
  lt_collect:"Recolha e contactos", k_h:"Pontos de recolha oficiais e contactos",
  k_p:"Listas oficiais de centros de recolha aprovados, autoridades a contactar, e como funcionam a responsabilidade do produtor e a retoma em cada país.",
  k_all:"Todos os países", k_lists:"Listas oficiais de centros de recolha aprovados", k_list_by:(o,d)=>`Publicado por ${o} · ${d}`, k_n_entries:n=>n===1?"1 entrada":`${n} entradas`,
  k_open_list:"Abrir lista oficial", k_list_pdf_only:"As entradas estão no documento oficial. Abra-o para nomes, atividades e contactos.",
  k_nolist:"Não foi encontrada lista pública oficial de centros de recolha aprovados para este país.",
  k_auth:"Autoridades a contactar", k_pro:"Responsabilidade do produtor", k_pro_none:"Não foi identificada nenhuma ORP. Pergunte à autoridade acima.",
  k_take:"Retoma e recolha", k_steps:"Como funciona", k_forms:"Formulários e registo",
  k_basel:"Contactos da Convenção de Basileia", k_basel_p:"Autoridade competente e ponto focal oficiais para resíduos perigosos e movimentos transfronteiriços, para cada país.",
  k_ask:"Enviar pedido por e-mail", k_call:"Ligar", k_email:"E-mail", k_web:"Site", k_map:"Mapa", k_hours:"Horário", k_addr:"Morada",
  k_official:"Oficial", k_secondary:"Fonte secundária, confirmar", k_review:"Revisão documental",
  k_filter:"Filtrar por nome ou zona", k_verify:"Os contactos são reproduzidos tal como publicados pela fonte. Ligue antes para confirmar horário, artigos aceites e licenças.",
  k_dl:"Descarregar lista (CSV)", k_in_country:n=>`Pontos de recolha oficiais: ${n}`, k_countries_with:(a,b)=>`${a} de ${b} países têm lista oficial publicada.`,
  k_open_country:"Pontos de recolha e contactos", k_none_match:"Nenhuma entrada corresponde ao filtro.",
  k_ask_subj:"Pedido: responsabilidade do produtor e retoma de resíduos eletrónicos",
  k_ask_body:(who,place)=>`Exmos. Senhores,\n\nEscrevo em nome de ${who}${place ? ", com sede em " + place : ""}. Vendemos, usamos ou recolhemos equipamentos elétricos e eletrónicos, incluindo produtos solares fora da rede.\n\nPodem indicar-nos:\n1. A que organização de responsabilidade do produtor ou sistema de retoma devemos aderir, se for o caso, e como nos registarmos.\n2. Que centros de recolha ou operadores estão aprovados perto de nós, e o procedimento para entregar resíduos e baterias.\n3. Que licença ou registo a nossa atividade exige.\n\nObrigado pela ajuda.\n\nCom os melhores cumprimentos`,
  k_ask_who:"a nossa empresa"
};
Object.assign(T.en, K_EN); Object.assign(T.fr, K_FR); Object.assign(T.pt, K_PT);
const E_EN = {
  g_env:"Environmental impacts", g_hs:"Health and safety",
  lt_hazards:"Hazards", hz_h:"Hazards by component and material", hz_p:"What is inside each type of e-waste, why it matters for health and the environment, and how to handle, store, transport, dismantle and recycle it safely.",
  hz_all:"All components", hz_cat:{batteries:"Batteries",solar:"Solar panels",electronics:"Electronics",lighting:"Lamps and screens",cooling:"Cooling appliances"},
  hz_sev:{high:"High hazard",med:"Moderate hazard",low:"Lower hazard"}, hz_mat:"Materials of concern", hz_env:"Environmental risk", hz_hs:"Health and safety risk",
  hz_handle:"Handling and storage", hz_transport:"Transport", hz_dismantle:"Dismantling", hz_recycle:"Recycling and end route", hz_related:"Related lessons", hz_un:"Transport class", hz_search:"Search components",
  hb_btn:"Print the e-waste handbook", hb_btn_s:"Print or save as PDF", hb_h:"Print the e-waste handbook", hb_p:"A structured handbook of the lessons, hazard sheets and checklists, formatted for A4 printing. In the print window, choose “Save as PDF” to keep a copy.",
  hb_inc:"Include", hb_inc_lessons:"Lessons", hb_inc_haz:"Hazard sheets by component", hb_inc_check:"Checklists and emergency card", hb_inc_gloss:"Glossary", hb_inc_contacts:"Collection points and contacts for", hb_inc_src:"Sources", hb_go:"Print", hb_none:"Choose at least one section.",
  hb_title:"E-Waste Handbook", hb_sub:"Safe, legal and responsible management of electronic waste and off-grid solar products",
  hb_region:"For businesses in West and Central Africa", hb_edition:d=>`Edition ${d}`, hb_prepared:n=>`Prepared for ${n}`, hb_lang:"Language: English",
  hb_toc:"Contents", hb_use_h:"How to use this handbook", hb_use_p:["Part 1 contains the lessons. Read the beginner lessons first, then the ones that match your work.","Part 2 is a reference sheet for each type of component, covering what it contains, its risks and how to handle it.","Part 3 holds checklists and an emergency card you can post on the wall."],
  hb_rules_h:"Ten rules for safe e-waste handling", hb_rules:["Never burn e-waste, cables or plastics.","Never open, drain or puncture batteries.","Remove batteries first before any other work.","Tape battery terminals and store batteries upright on a non-metal tray.","Isolate swollen or damaged lithium batteries in sand or a metal box.","Keep lamps and screens whole.","Wear gloves, safety glasses and a dust mask; wash before eating.","Keep children and pregnant women away from work and storage areas.","Hand e-waste only to licensed or approved operators and keep a receipt.","Know your emergency plan and keep an extinguisher and sand by the store."],
  hb_part:n=>`Part ${n}`, hb_p1:"Lessons", hb_p2:"Hazard sheets by component and material", hb_p3:"Checklists", hb_p4:"Glossary", hb_annex:n=>`Annex: collection points and contacts — ${n}`, hb_src:"Sources and further reading",
  hb_lesson:n=>`Lesson ${n}`, hb_disc:"This handbook gives general guidance. It is not legal advice. Laws, permits and contacts change; confirm with your national environment authority. Follow product manufacturers’ instructions and your own safety assessment.",
  hb_em_h:"Emergency card", hb_dis_h:"Dismantling checklist", hb_pack_h:"Packing checklist for batteries", hb_summary:"Summary table", hb_component:"Component", hb_main:"Main risks", hb_route:"End route", hb_contacts_note:"Contacts are reproduced as published by the sources indicated. Call ahead to confirm.",
  print_page:"Print this page"
};
const E_FR = {
  g_env:"Impacts environnementaux", g_hs:"Santé et sécurité",
  lt_hazards:"Dangers", hz_h:"Dangers par composant et matière", hz_p:"Ce que contient chaque type d’e-déchet, pourquoi c’est important pour la santé et l’environnement, et comment le manipuler, stocker, transporter, démanteler et recycler en sécurité.",
  hz_all:"Tous les composants", hz_cat:{batteries:"Batteries",solar:"Panneaux solaires",electronics:"Électronique",lighting:"Lampes et écrans",cooling:"Appareils de froid"},
  hz_sev:{high:"Danger élevé",med:"Danger modéré",low:"Danger moindre"}, hz_mat:"Matières préoccupantes", hz_env:"Risque environnemental", hz_hs:"Risque pour la santé et la sécurité",
  hz_handle:"Manipulation et stockage", hz_transport:"Transport", hz_dismantle:"Démantèlement", hz_recycle:"Recyclage et filière", hz_related:"Leçons liées", hz_un:"Classe de transport", hz_search:"Rechercher un composant",
  hb_btn:"Imprimer le manuel e-déchets", hb_btn_s:"Imprimer ou enregistrer en PDF", hb_h:"Imprimer le manuel e-déchets", hb_p:"Un manuel structuré des leçons, fiches de danger et listes de contrôle, mis en page pour l’impression A4. Dans la fenêtre d’impression, choisissez « Enregistrer au format PDF » pour garder une copie.",
  hb_inc:"Inclure", hb_inc_lessons:"Leçons", hb_inc_haz:"Fiches de danger par composant", hb_inc_check:"Listes de contrôle et fiche d’urgence", hb_inc_gloss:"Lexique", hb_inc_contacts:"Points de collecte et contacts pour", hb_inc_src:"Sources", hb_go:"Imprimer", hb_none:"Choisissez au moins une section.",
  hb_title:"Manuel des e-déchets", hb_sub:"Gestion sûre, légale et responsable des déchets électroniques et des produits solaires hors réseau",
  hb_region:"Pour les entreprises d’Afrique de l’Ouest et du Centre", hb_edition:d=>`Édition ${d}`, hb_prepared:n=>`Préparé pour ${n}`, hb_lang:"Langue : français",
  hb_toc:"Sommaire", hb_use_h:"Comment utiliser ce manuel", hb_use_p:["La partie 1 contient les leçons. Lisez d’abord les leçons débutant, puis celles liées à votre activité.","La partie 2 est une fiche de référence par type de composant : contenu, risques et manipulation.","La partie 3 rassemble listes de contrôle et fiche d’urgence à afficher."],
  hb_rules_h:"Dix règles pour manipuler les e-déchets en sécurité", hb_rules:["Ne jamais brûler e-déchets, câbles ou plastiques.","Ne jamais ouvrir, vidanger ou percer une batterie.","Retirer les batteries avant tout autre travail.","Couvrir les bornes et stocker les batteries debout sur un bac non métallique.","Isoler les batteries lithium gonflées ou abîmées dans du sable ou une boîte métallique.","Garder lampes et écrans entiers.","Porter gants, lunettes et masque ; se laver avant de manger.","Tenir enfants et femmes enceintes loin des zones de travail et de stockage.","Ne remettre les e-déchets qu’à des opérateurs autorisés ou agréés et garder un reçu.","Connaître le plan d’urgence et garder extincteur et sable près du stock."],
  hb_part:n=>`Partie ${n}`, hb_p1:"Leçons", hb_p2:"Fiches de danger par composant et matière", hb_p3:"Listes de contrôle", hb_p4:"Lexique", hb_annex:n=>`Annexe : points de collecte et contacts — ${n}`, hb_src:"Sources et lectures complémentaires",
  hb_lesson:n=>`Leçon ${n}`, hb_disc:"Ce manuel donne des orientations générales. Ce n’est pas un avis juridique. Lois, autorisations et contacts évoluent ; confirmez auprès de l’autorité nationale de l’environnement. Suivez les consignes des fabricants et votre propre évaluation des risques.",
  hb_em_h:"Fiche d’urgence", hb_dis_h:"Liste de contrôle du démantèlement", hb_pack_h:"Liste de contrôle d’emballage des batteries", hb_summary:"Tableau récapitulatif", hb_component:"Composant", hb_main:"Principaux risques", hb_route:"Filière", hb_contacts_note:"Contacts reproduits tels que publiés par les sources indiquées. Appelez avant de vous déplacer.",
  print_page:"Imprimer cette page"
};
const E_PT = {
  g_env:"Impactos ambientais", g_hs:"Saúde e segurança",
  lt_hazards:"Perigos", hz_h:"Perigos por componente e material", hz_p:"O que contém cada tipo de resíduo eletrónico, porque importa para a saúde e o ambiente, e como manusear, armazenar, transportar, desmontar e reciclar com segurança.",
  hz_all:"Todos os componentes", hz_cat:{batteries:"Baterias",solar:"Painéis solares",electronics:"Eletrónica",lighting:"Lâmpadas e ecrãs",cooling:"Aparelhos de frio"},
  hz_sev:{high:"Perigo elevado",med:"Perigo moderado",low:"Perigo menor"}, hz_mat:"Materiais preocupantes", hz_env:"Risco ambiental", hz_hs:"Risco para a saúde e segurança",
  hz_handle:"Manuseamento e armazenamento", hz_transport:"Transporte", hz_dismantle:"Desmontagem", hz_recycle:"Reciclagem e destino", hz_related:"Lições relacionadas", hz_un:"Classe de transporte", hz_search:"Pesquisar componentes",
  hb_btn:"Imprimir o manual de resíduos", hb_btn_s:"Imprimir ou guardar em PDF", hb_h:"Imprimir o manual de resíduos eletrónicos", hb_p:"Um manual estruturado com as lições, fichas de perigo e listas de verificação, formatado para impressão A4. Na janela de impressão, escolha “Guardar como PDF” para ficar com uma cópia.",
  hb_inc:"Incluir", hb_inc_lessons:"Lições", hb_inc_haz:"Fichas de perigo por componente", hb_inc_check:"Listas de verificação e cartão de emergência", hb_inc_gloss:"Glossário", hb_inc_contacts:"Pontos de recolha e contactos de", hb_inc_src:"Fontes", hb_go:"Imprimir", hb_none:"Escolha pelo menos uma secção.",
  hb_title:"Manual de Resíduos Eletrónicos", hb_sub:"Gestão segura, legal e responsável de resíduos eletrónicos e produtos solares fora da rede",
  hb_region:"Para empresas da África Ocidental e Central", hb_edition:d=>`Edição ${d}`, hb_prepared:n=>`Preparado para ${n}`, hb_lang:"Idioma: português",
  hb_toc:"Índice", hb_use_h:"Como usar este manual", hb_use_p:["A parte 1 contém as lições. Leia primeiro as de iniciante e depois as ligadas ao seu trabalho.","A parte 2 é uma ficha de referência por tipo de componente: conteúdo, riscos e manuseamento.","A parte 3 reúne listas de verificação e um cartão de emergência para afixar."],
  hb_rules_h:"Dez regras para manusear resíduos com segurança", hb_rules:["Nunca queimar resíduos, cabos ou plásticos.","Nunca abrir, esvaziar ou furar baterias.","Retirar as baterias antes de qualquer outro trabalho.","Tapar os terminais e guardar as baterias de pé num tabuleiro não metálico.","Isolar baterias de lítio inchadas ou danificadas em areia ou caixa metálica.","Manter lâmpadas e ecrãs inteiros.","Usar luvas, óculos e máscara; lavar-se antes de comer.","Manter crianças e grávidas longe das zonas de trabalho e armazenamento.","Entregar resíduos só a operadores licenciados ou aprovados e guardar recibo.","Conhecer o plano de emergência e ter extintor e areia junto ao armazém."],
  hb_part:n=>`Parte ${n}`, hb_p1:"Lições", hb_p2:"Fichas de perigo por componente e material", hb_p3:"Listas de verificação", hb_p4:"Glossário", hb_annex:n=>`Anexo: pontos de recolha e contactos — ${n}`, hb_src:"Fontes e leituras complementares",
  hb_lesson:n=>`Lição ${n}`, hb_disc:"Este manual dá orientações gerais. Não é aconselhamento jurídico. Leis, licenças e contactos mudam; confirme com a autoridade nacional do ambiente. Siga as instruções dos fabricantes e a sua própria avaliação de riscos.",
  hb_em_h:"Cartão de emergência", hb_dis_h:"Lista de verificação da desmontagem", hb_pack_h:"Lista de verificação da embalagem de baterias", hb_summary:"Quadro-resumo", hb_component:"Componente", hb_main:"Principais riscos", hb_route:"Destino", hb_contacts_note:"Contactos reproduzidos tal como publicados pelas fontes indicadas. Ligue antes.",
  print_page:"Imprimir esta página"
};
Object.assign(T.en, E_EN); Object.assign(T.fr, E_FR); Object.assign(T.pt, E_PT);
const V8_EN = {
  g_mis:"Common mistakes to avoid", g_practice:"Put it into practice", g_figs:"Diagrams",
  pr:{collect:"Find official collection points",hazard:"Open the hazard sheet",wanted:"See who is looking for items",market:"Browse listings",service:"Offer a service",supply:"List items for reuse or recycling",biz:"Find recyclers and repairers",countries:"Check the rules in your country",events:"Plan a collection day",handbook:"Print the handbook",comm:"Share a tip with the community",mylist:"Review my listings"},
  tpl_h:"Start from a template", tpl:{lead:"Used lead-acid batteries",lith:"Used lithium batteries",lantern:"Broken solar lanterns",panel:"Used solar panels",mixed:"Mixed e-waste from an office",svc:"E-waste collection and pick-up",repair:"Solar product repair",wanted:"Wanted: used batteries for recycling"},
  l_safety:"Handle safely", l_safety_more:"Full hazard sheet", f_preview:"Preview of your listing", f_qty_err:"Enter a quantity of 0 or more.", f_num_hint:"You can use a comma or a point for decimals.",
  p_dial:c=>`Country code +${c}`, hz_find_list:"Find listings", hz_find_col:"Find collectors and recyclers"
};
const V8_FR = {
  g_mis:"Erreurs fréquentes à éviter", g_practice:"Passer à l’action", g_figs:"Schémas",
  pr:{collect:"Trouver les points de collecte officiels",hazard:"Ouvrir la fiche de danger",wanted:"Voir qui recherche des articles",market:"Parcourir les annonces",service:"Proposer un service",supply:"Publier des articles pour réemploi ou recyclage",biz:"Trouver recycleurs et réparateurs",countries:"Vérifier les règles de votre pays",events:"Organiser une journée de collecte",handbook:"Imprimer le manuel",comm:"Partager un conseil",mylist:"Revoir mes annonces"},
  tpl_h:"Partir d’un modèle", tpl:{lead:"Batteries plomb-acide usagées",lith:"Batteries lithium usagées",lantern:"Lanternes solaires en panne",panel:"Panneaux solaires usagés",mixed:"E-déchets mélangés de bureau",svc:"Collecte et enlèvement d’e-déchets",repair:"Réparation de produits solaires",wanted:"Recherche : batteries usagées pour recyclage"},
  l_safety:"Manipuler en sécurité", l_safety_more:"Fiche de danger complète", f_preview:"Aperçu de votre annonce", f_qty_err:"Saisissez une quantité de 0 ou plus.", f_num_hint:"Virgule ou point acceptés pour les décimales.",
  p_dial:c=>`Indicatif +${c}`, hz_find_list:"Trouver des annonces", hz_find_col:"Trouver collecteurs et recycleurs"
};
const V8_PT = {
  g_mis:"Erros comuns a evitar", g_practice:"Pôr em prática", g_figs:"Diagramas",
  pr:{collect:"Encontrar pontos de recolha oficiais",hazard:"Abrir a ficha de perigo",wanted:"Ver quem procura artigos",market:"Ver anúncios",service:"Oferecer um serviço",supply:"Anunciar artigos para reutilização ou reciclagem",biz:"Encontrar recicladores e reparadores",countries:"Ver as regras do seu país",events:"Planear um dia de recolha",handbook:"Imprimir o manual",comm:"Partilhar uma dica",mylist:"Rever os meus anúncios"},
  tpl_h:"Começar a partir de um modelo", tpl:{lead:"Baterias de chumbo-ácido usadas",lith:"Baterias de lítio usadas",lantern:"Lanternas solares avariadas",panel:"Painéis solares usados",mixed:"Resíduos eletrónicos mistos de escritório",svc:"Recolha de resíduos eletrónicos",repair:"Reparação de produtos solares",wanted:"Procura-se: baterias usadas para reciclagem"},
  l_safety:"Manusear com segurança", l_safety_more:"Ficha de perigo completa", f_preview:"Pré-visualização do anúncio", f_qty_err:"Indique uma quantidade de 0 ou mais.", f_num_hint:"Pode usar vírgula ou ponto nas casas decimais.",
  p_dial:c=>`Indicativo +${c}`, hz_find_list:"Encontrar anúncios", hz_find_col:"Encontrar coletores e recicladores"
};
Object.assign(T.en, V8_EN); Object.assign(T.fr, V8_FR); Object.assign(T.pt, V8_PT);
const DIAL = {"Benin":"229","Burkina Faso":"226","Cabo Verde":"238","Cameroon":"237","Central African Republic":"236","Chad":"235","Côte d’Ivoire":"225","The Gambia":"220","Ghana":"233","Guinea":"224","Guinea-Bissau":"245","Liberia":"231","Mali":"223","Mauritania":"222","Niger":"227","Nigeria":"234","Senegal":"221","Sierra Leone":"232","Togo":"228"};
const CAT_HZ = {battery_lead:["lead_acid"],battery_lithium:["li_ion"],solar_panel:["pv_csi","pv_thin"],inverter:["pcb"],solar_lantern:["led","li_ion"],shs:["li_ion","lead_acid","pcb"],phone:["li_ion","pcb"],computer:["pcb","li_ion","screens"],appliance:["screens","cooling"],cable:["cables"],mixed:["pcb","small_cells","plastics"]};
const HZ_CATS2 = {}; Object.keys(CAT_HZ).forEach(c => CAT_HZ[c].forEach(h => { (HZ_CATS2[h] = HZ_CATS2[h] || []).push(c); }));
const TEMPLATES = [
 {id:"lead",type:"supply",category:"battery_lead",unit:"units",condition:"scrap"},{id:"lith",type:"supply",category:"battery_lithium",unit:"units",condition:"scrap"},
 {id:"lantern",type:"supply",category:"solar_lantern",unit:"units",condition:"repairable"},{id:"panel",type:"supply",category:"solar_panel",unit:"units",condition:"parts"},
 {id:"mixed",type:"supply",category:"mixed",unit:"kg",condition:"scrap"},{id:"svc",type:"service",service:"collection",category:"mixed"},
 {id:"repair",type:"service",service:"repair",category:"shs"},{id:"wanted",type:"wanted",category:"battery_lead",unit:"units"}];
const GUIDE_APP = {what:[["market"]],hazard:[["hazard","lead_acid"]],store:[["hazard","lead_acid"],["hazard","li_ion"]],panels:[["hazard","pv_csi"]],repair:[["service","repair"],["wanted"]],business:[["service","collection"],["wanted"]],partner:[["biz","recycler"],["collect"]],rules:[["countries"],["collect"]],
 batteries:[["hazard","li_ion"],["collect"]],collect:[["collect"],["events"]],ppe:[["hazard","lead_acid"],["handbook"]],data:[["service","refurbish"]],epr:[["countries"],["collect"]],takeback:[["service","collection"],["collect"]],transport:[["collect"],["hazard","li_ion"]],materials:[["wanted"],["biz","recycler"]],
 dismantle:[["handbook"],["hazard","pcb"]],packing:[["hazard","li_ion"],["collect"]],lamps:[["hazard","cfl"],["hazard","screens"]],emergency:[["handbook"]],
 shs:[["hazard","li_ion"],["service","repair"]],grading:[["supply"],["mylist"]],records:[["mylist"],["handbook"]],workshop:[["hazard","lead_acid"],["handbook"]],informal:[["comm"],["biz","collector"]],awareness:[["events"],["comm"]]};
const D_EN = {
  lt_directory:"Directory", lt_library:"Policy library", lt_handbook:"Handbook",
  dir_h:"National directory of organisations", dir_p:"Public, private, NGO and community, research and international organisations working on off-grid solar repair and e-waste management, collection, recycling, outreach and policy.",
  sector:{public:"Public sector",private:"Private sector",ngo:"NGO and community",research:"Research and training",intl:"International and regional"},
  role:{policy:"Policy and regulation",management:"Waste management",collection:"Collection",recycling:"Recycling",repair:"Repair",outreach:"Outreach and awareness",ogs:"Off-grid solar sector"},
  dir_any_sector:"All sectors", dir_any_role:"All roles", dir_n:n=>n===1?"1 organisation":`${n} organisations`, dir_regional:"Regional and international", dir_dl:"Download directory (CSV)", dir_none:"No organisations match these filters.",
  dir_note:"Contacts are reproduced as published by the sources shown. Organisations without contact details are listed for reference; use their website or the national authority.", dir_suggest:"Suggest an organisation",
  lib_h:"Policy library", lib_p:"National and regional laws, regulations, decrees, policies, guidelines and procedures on e-waste, hazardous waste, waste and off-grid energy.",
  ptype:{law:"Law",regulation:"Regulation",decree:"Decree",policy:"Policy or strategy",guideline:"Guideline",procedure:"Procedure or protocol",treaty:"Treaty or international rule"},
  ptopic:{ewaste:"E-waste",hazardous:"Hazardous waste",waste:"Waste and sanitation",environment:"Environment framework",energy:"Energy and off-grid solar"},
  pstatus:{force:"In force",draft:"Draft",interim:"Interim"}, lib_any_type:"All types", lib_any_topic:"All topics", lib_n:n=>n===1?"1 instrument":`${n} instruments`, lib_dl:"Download library (CSV)", lib_doc:"Document", lib_year:"Year", lib_none:"No instruments match these filters.",
  ch_sectors:"Organisations by sector", ch_ptypes:"Instruments by type",
  c_orgs_n:n=>n===1?"1 organisation":`${n} organisations`, c_pol_n:n=>n===1?"1 law, policy or procedure":`${n} laws, policies and procedures`, c_open_dir:"Open the directory", c_open_lib:"Open the policy library",
  hb_reader_h:"E-waste handbook", hb_reader_p:"The complete handbook with every lesson in full, hazard sheets, checklists, glossary and an optional national annex. Printing from this page always prints the full handbook.",
  hb_dl_html:"Download (HTML)", hb_annex_opt:"National annex", hb_annex_all:"All countries", hb_annex_none:"No annex", hb_glance:"At a glance", hb_further:"Further reading", hb_whats:"What’s inside",
  hb_p1_i:"Practical lessons, from basics to advanced topics. Each lesson covers key points, background, environmental impacts, health and safety, common mistakes and actions.",
  hb_p2_i:"A reference sheet for each type of component found in e-waste and off-grid solar products.",
  hb_p3_i:"Checklists and an emergency card to post in your workshop or store.", hb_p4_i:"Short definitions of the terms used in this handbook.",
  hb_annex_orgs:"Organisations", hb_annex_pol:"Laws, policies and procedures", hb_annex_lists:"Official collection lists", hb_about_h:"About this handbook",
  hb_about_p:"Prepared with E-Waste Link, a marketplace and learning platform for e-waste in the ROGEAP countries of West and Central Africa. ROGEAP: rogeap.org · rogeappfm.com", hb_page_lessons:n=>`${n} lessons`, hb_contents_lessons:"Lessons"
};
const D_FR = {
  lt_directory:"Annuaire", lt_library:"Textes", lt_handbook:"Manuel",
  dir_h:"Annuaire national des organisations", dir_p:"Organisations publiques, privées, ONG et communautaires, de recherche et internationales actives dans la réparation solaire et la gestion, collecte, recyclage, sensibilisation et politique des e-déchets.",
  sector:{public:"Secteur public",private:"Secteur privé",ngo:"ONG et communautaire",research:"Recherche et formation",intl:"International et régional"},
  role:{policy:"Politique et réglementation",management:"Gestion des déchets",collection:"Collecte",recycling:"Recyclage",repair:"Réparation",outreach:"Sensibilisation",ogs:"Secteur solaire hors réseau"},
  dir_any_sector:"Tous les secteurs", dir_any_role:"Tous les rôles", dir_n:n=>n<=1?`${n} organisation`:`${n} organisations`, dir_regional:"Régional et international", dir_dl:"Télécharger l’annuaire (CSV)", dir_none:"Aucune organisation ne correspond.",
  dir_note:"Contacts reproduits tels que publiés par les sources indiquées. Les organisations sans coordonnées sont listées pour information ; utilisez leur site ou l’autorité nationale.", dir_suggest:"Proposer une organisation",
  lib_h:"Bibliothèque des textes", lib_p:"Lois, règlements, décrets, politiques, lignes directrices et procédures nationaux et régionaux sur les e-déchets, déchets dangereux, déchets et énergie hors réseau.",
  ptype:{law:"Loi",regulation:"Règlement ou arrêté",decree:"Décret",policy:"Politique ou stratégie",guideline:"Ligne directrice",procedure:"Procédure ou protocole",treaty:"Traité ou règle internationale"},
  ptopic:{ewaste:"E-déchets",hazardous:"Déchets dangereux",waste:"Déchets et assainissement",environment:"Cadre environnemental",energy:"Énergie et solaire hors réseau"},
  pstatus:{force:"En vigueur",draft:"Projet",interim:"Provisoire"}, lib_any_type:"Tous les types", lib_any_topic:"Tous les thèmes", lib_n:n=>n<=1?`${n} texte`:`${n} textes`, lib_dl:"Télécharger la bibliothèque (CSV)", lib_doc:"Document", lib_year:"Année", lib_none:"Aucun texte ne correspond.",
  ch_sectors:"Organisations par secteur", ch_ptypes:"Textes par type",
  c_orgs_n:n=>n<=1?`${n} organisation`:`${n} organisations`, c_pol_n:n=>n<=1?`${n} texte`:`${n} lois, politiques et procédures`, c_open_dir:"Ouvrir l’annuaire", c_open_lib:"Ouvrir la bibliothèque",
  hb_reader_h:"Manuel des e-déchets", hb_reader_p:"Le manuel complet : toutes les leçons en entier, fiches de danger, listes de contrôle, lexique et annexe nationale facultative. Imprimer depuis cette page imprime toujours le manuel complet.",
  hb_dl_html:"Télécharger (HTML)", hb_annex_opt:"Annexe nationale", hb_annex_all:"Tous les pays", hb_annex_none:"Pas d’annexe", hb_glance:"En bref", hb_further:"Pour aller plus loin", hb_whats:"Contenu",
  hb_p1_i:"Leçons pratiques, des bases aux sujets avancés. Chacune couvre points clés, contexte, impacts environnementaux, santé et sécurité, erreurs fréquentes et actions.",
  hb_p2_i:"Une fiche de référence par type de composant présent dans les e-déchets et les produits solaires.",
  hb_p3_i:"Listes de contrôle et fiche d’urgence à afficher dans l’atelier ou le stock.", hb_p4_i:"Définitions courtes des termes utilisés.",
  hb_annex_orgs:"Organisations", hb_annex_pol:"Lois, politiques et procédures", hb_annex_lists:"Listes officielles de collecte", hb_about_h:"À propos de ce manuel",
  hb_about_p:"Préparé avec E-Waste Link, plateforme de marché et d’apprentissage sur les e-déchets dans les pays du ROGEAP en Afrique de l’Ouest et du Centre. ROGEAP : rogeap.org · rogeappfm.com", hb_page_lessons:n=>`${n} leçons`, hb_contents_lessons:"Leçons"
};
const D_PT = {
  lt_directory:"Diretório", lt_library:"Legislação", lt_handbook:"Manual",
  dir_h:"Diretório nacional de organizações", dir_p:"Organizações públicas, privadas, ONG e comunitárias, de investigação e internacionais que trabalham na reparação solar e na gestão, recolha, reciclagem, sensibilização e política de resíduos eletrónicos.",
  sector:{public:"Setor público",private:"Setor privado",ngo:"ONG e comunitário",research:"Investigação e formação",intl:"Internacional e regional"},
  role:{policy:"Política e regulação",management:"Gestão de resíduos",collection:"Recolha",recycling:"Reciclagem",repair:"Reparação",outreach:"Sensibilização",ogs:"Setor solar fora da rede"},
  dir_any_sector:"Todos os setores", dir_any_role:"Todas as funções", dir_n:n=>n===1?"1 organização":`${n} organizações`, dir_regional:"Regional e internacional", dir_dl:"Descarregar diretório (CSV)", dir_none:"Nenhuma organização corresponde.",
  dir_note:"Contactos reproduzidos tal como publicados pelas fontes indicadas. Organizações sem contactos são listadas como referência; use o site ou a autoridade nacional.", dir_suggest:"Sugerir uma organização",
  lib_h:"Biblioteca de legislação", lib_p:"Leis, regulamentos, decretos, políticas, diretrizes e procedimentos nacionais e regionais sobre resíduos eletrónicos, resíduos perigosos, resíduos e energia fora da rede.",
  ptype:{law:"Lei",regulation:"Regulamento",decree:"Decreto",policy:"Política ou estratégia",guideline:"Diretriz",procedure:"Procedimento ou protocolo",treaty:"Tratado ou regra internacional"},
  ptopic:{ewaste:"Resíduos eletrónicos",hazardous:"Resíduos perigosos",waste:"Resíduos e saneamento",environment:"Quadro ambiental",energy:"Energia e solar fora da rede"},
  pstatus:{force:"Em vigor",draft:"Projeto",interim:"Provisório"}, lib_any_type:"Todos os tipos", lib_any_topic:"Todos os temas", lib_n:n=>n===1?"1 instrumento":`${n} instrumentos`, lib_dl:"Descarregar biblioteca (CSV)", lib_doc:"Documento", lib_year:"Ano", lib_none:"Nenhum instrumento corresponde.",
  ch_sectors:"Organizações por setor", ch_ptypes:"Instrumentos por tipo",
  c_orgs_n:n=>n===1?"1 organização":`${n} organizações`, c_pol_n:n=>n===1?"1 instrumento":`${n} leis, políticas e procedimentos`, c_open_dir:"Abrir o diretório", c_open_lib:"Abrir a biblioteca",
  hb_reader_h:"Manual de resíduos eletrónicos", hb_reader_p:"O manual completo: todas as lições na íntegra, fichas de perigo, listas de verificação, glossário e anexo nacional opcional. Imprimir a partir desta página imprime sempre o manual completo.",
  hb_dl_html:"Descarregar (HTML)", hb_annex_opt:"Anexo nacional", hb_annex_all:"Todos os países", hb_annex_none:"Sem anexo", hb_glance:"Em resumo", hb_further:"Para saber mais", hb_whats:"Conteúdo",
  hb_p1_i:"Lições práticas, do básico ao avançado. Cada lição cobre pontos-chave, contexto, impactos ambientais, saúde e segurança, erros comuns e ações.",
  hb_p2_i:"Uma ficha de referência por tipo de componente dos resíduos eletrónicos e produtos solares.",
  hb_p3_i:"Listas de verificação e cartão de emergência para afixar na oficina ou armazém.", hb_p4_i:"Definições curtas dos termos usados.",
  hb_annex_orgs:"Organizações", hb_annex_pol:"Leis, políticas e procedimentos", hb_annex_lists:"Listas oficiais de recolha", hb_about_h:"Sobre este manual",
  hb_about_p:"Preparado com o E-Waste Link, plataforma de mercado e aprendizagem sobre resíduos eletrónicos nos países do ROGEAP na África Ocidental e Central. ROGEAP: rogeap.org · rogeappfm.com", hb_page_lessons:n=>`${n} lições`, hb_contents_lessons:"Lições"
};
Object.assign(T.en, D_EN); Object.assign(T.fr, D_FR); Object.assign(T.pt, D_PT);
Object.assign(T.en, {v_filter:"Verification", v_any:"All levels", v_label:{verified:"Verified",referenced:"Loosely verified",partial:"Partly verified"},
  v_desc:{verified:"Based on an official or primary source.",referenced:"Based on a referenced secondary source (news, research or directory). Confirm before relying on it.",partial:"An official document was found, but its exact title, number or scope is not confirmed."}});
Object.assign(T.fr, {v_filter:"Vérification", v_any:"Tous niveaux", v_label:{verified:"Vérifié",referenced:"Vérification limitée",partial:"Partiellement vérifié"},
  v_desc:{verified:"Fondé sur une source officielle ou primaire.",referenced:"Fondé sur une source secondaire citée (presse, recherche ou annuaire). À confirmer avant usage.",partial:"Un document officiel a été trouvé, mais son titre, numéro ou portée exacts ne sont pas confirmés."}});
Object.assign(T.pt, {v_filter:"Verificação", v_any:"Todos os níveis", v_label:{verified:"Verificado",referenced:"Verificação limitada",partial:"Parcialmente verificado"},
  v_desc:{verified:"Com base numa fonte oficial ou primária.",referenced:"Com base numa fonte secundária citada (imprensa, investigação ou diretório). Confirme antes de usar.",partial:"Foi encontrado um documento oficial, mas o título, número ou âmbito exatos não estão confirmados."}});
const F_EN = {
  m_forum:"Discussions", t_discussion:"Question or discussion", t_discussion_s:"Discussion", t_discussion_d:"Ask a question or start a topic for members to discuss.",
  fo_h:"Discussion board", fo_p:"Ask questions and share know-how with other members. Discussions are visible to all members and moderated.",
  fo_rules_h:"Community guidelines", fo_rules:["Be respectful. No insults, harassment or discrimination.","Stay on topic: e-waste, repair, recycling, solar products and related business.","Do not post personal data of others, bank details or passwords.","No spam, scams or repeated advertising; use listings to sell.","Share safe practices only. Never encourage burning, acid draining or unsafe dismantling."],
  fo_new:"Start a discussion", fo_title:"Question or topic", fo_title_ph:"e.g. Where can I recycle lithium batteries in Accra?", fo_body:"Details", fo_body_ph:"Give enough detail for others to help: what, where, how much, what you tried.",
  fo_cat:"Topic", fo_cats:{safety:"Safety and handling",repair:"Repair",business:"Business and prices",policy:"Rules and permits",recycling:"Recycling and partners",solar:"Solar products",other:"Other"},
  fo_country:"Country (optional)", fo_any_country:"All countries", fo_any_cat:"All topics", fo_sort_l:"Sort",
  fo_sort:{activity:"Latest activity",new:"Newest",replies:"Most replies"}, fo_f:{all:"All",unanswered:"Unanswered",solved:"Solved",following:"Following",mine:"Mine"},
  fo_n:n=>n===1?"1 discussion":`${n} discussions`, fo_replies:n=>n===1?"1 reply":`${n} replies`, fo_none:"No discussions yet. Start the first one.", fo_none_match:"No discussions match these filters.",
  fo_by:"Started by", fo_last:d=>`Last activity ${d}`, fo_solved:"Solved", fo_locked:"Locked by moderators", fo_follow:"Follow", fo_following:"Following", fo_new_replies:n=>n===1?"1 new reply":`${n} new replies`,
  fo_reply_ph:"Write a helpful reply…", fo_post_reply:"Post reply", fo_helpful:"Helpful", fo_mark_sol:"Mark as solution", fo_unmark_sol:"Remove solution", fo_solution:"Solution",
  fo_close:"Close discussion", fo_reopen:"Reopen discussion", fo_closed:"Closed by the author", fo_del_q:"Delete this permanently?", fo_deleted:"Deleted", fo_published:"Discussion published", fo_replied:"Reply posted",
  fo_back:"All discussions", fo_limit:"You have started several discussions today. Please wait before starting another.", fo_lock:"Lock", fo_unlock:"Unlock", fo_saved:"Changes saved",
  fo_hidden:"Hidden by moderators", fo_title_err:"Use 10 to 140 characters.", fo_body_err:"Add at least 20 characters.", fo_links_warn:"Posts with many links look like spam and may be hidden by moderators.",
  fo_admin_h:"Recent discussions", fo_none_replies:"No replies yet. Be the first to help.", fo_login:"Sign in and create a profile to take part.", fo_read_only:"This discussion is locked; new replies are turned off.",
  mt_offer:"Make an offer", mt_pickup:"Propose pickup", mt_photo:"Send photo", mt_contact:"Share my contact", mt_templates:"Templates", mt_cancel:"Cancel", mt_send:"Send", msg_tools:"Message options",
  of_card:"Offer", of_accept:"Accept", of_decline:"Decline", of_accepted:"Offer accepted", of_declined:"Offer declined", of_amount:"Amount",
  pk_card:"Pickup proposal", pk_date:"Date", pk_time:"Time", pk_place:"Place", pk_accept:"Confirm", pk_decline:"Ask for another time", pk_confirmed:"Pickup confirmed", pk_declined:"Another time requested",
  ct_card:"Contact details", ct_none:"Add a phone, WhatsApp number or email to your profile first.", ph_card:"Photo", msg_deleted:"Message deleted", msg_del:"Delete message", seen:"Seen", msg_sent:"Sent",
  th_f:{all:"All",unread:"Unread",archived:"Archived"}, th_search:"Search conversations", th_archive:"Archive", th_unarchive:"Move to inbox", th_none_f:"No conversations here.", chars_left:n=>`${n} characters left`,
  qr2:{condition:"What condition is it in?",quantity:"How many are available?",delivery:"Can you deliver?",thanks:"Thank you, see you then."},
  hb_pdf:"Download PDF", hb_pdf_busy:"Preparing the PDF…", hb_pdf_done:"PDF ready", hb_pdf_fail:"The PDF could not be created. Try the HTML download.", hb_print_tip:"Printing from a browser inside an embedded viewer can cut pages. The PDF and HTML downloads always contain the full handbook.",
  hb_page:"Page", hb_figure:"Figure", lt_select:"Section"
};
const F_FR = {
  m_forum:"Discussions", t_discussion:"Question ou discussion", t_discussion_s:"Discussion", t_discussion_d:"Posez une question ou lancez un sujet de discussion entre membres.",
  fo_h:"Forum de discussion", fo_p:"Posez vos questions et partagez votre savoir-faire. Les discussions sont visibles par tous les membres et modérées.",
  fo_rules_h:"Règles de la communauté", fo_rules:["Soyez respectueux : pas d’insultes, de harcèlement ni de discrimination.","Restez dans le sujet : e-déchets, réparation, recyclage, produits solaires et activités liées.","Ne publiez pas de données personnelles d’autrui, de coordonnées bancaires ni de mots de passe.","Pas de spam, d’arnaques ni de publicité répétée ; utilisez les annonces pour vendre.","Ne partagez que des pratiques sûres : jamais de brûlage, de vidange d’acide ni de démantèlement dangereux."],
  fo_new:"Lancer une discussion", fo_title:"Question ou sujet", fo_title_ph:"ex. Où recycler des batteries lithium à Abidjan ?", fo_body:"Détails", fo_body_ph:"Donnez assez de détails pour qu’on puisse vous aider : quoi, où, combien, ce que vous avez essayé.",
  fo_cat:"Thème", fo_cats:{safety:"Sécurité et manipulation",repair:"Réparation",business:"Activité et prix",policy:"Règles et autorisations",recycling:"Recyclage et partenaires",solar:"Produits solaires",other:"Autre"},
  fo_country:"Pays (facultatif)", fo_any_country:"Tous les pays", fo_any_cat:"Tous les thèmes", fo_sort_l:"Trier",
  fo_sort:{activity:"Activité récente",new:"Plus récentes",replies:"Plus de réponses"}, fo_f:{all:"Toutes",unanswered:"Sans réponse",solved:"Résolues",following:"Suivies",mine:"Les miennes"},
  fo_n:n=>n<=1?`${n} discussion`:`${n} discussions`, fo_replies:n=>n<=1?`${n} réponse`:`${n} réponses`, fo_none:"Aucune discussion. Lancez la première.", fo_none_match:"Aucune discussion ne correspond.",
  fo_by:"Lancée par", fo_last:d=>`Dernière activité ${d}`, fo_solved:"Résolue", fo_locked:"Verrouillée par la modération", fo_follow:"Suivre", fo_following:"Suivie", fo_new_replies:n=>n<=1?`${n} nouvelle réponse`:`${n} nouvelles réponses`,
  fo_reply_ph:"Écrivez une réponse utile…", fo_post_reply:"Publier la réponse", fo_helpful:"Utile", fo_mark_sol:"Marquer comme solution", fo_unmark_sol:"Retirer la solution", fo_solution:"Solution",
  fo_close:"Clore la discussion", fo_reopen:"Rouvrir la discussion", fo_closed:"Close par l’auteur", fo_del_q:"Supprimer définitivement ?", fo_deleted:"Supprimé", fo_published:"Discussion publiée", fo_replied:"Réponse publiée",
  fo_back:"Toutes les discussions", fo_limit:"Vous avez lancé plusieurs discussions aujourd’hui. Patientez avant d’en lancer une autre.", fo_lock:"Verrouiller", fo_unlock:"Déverrouiller", fo_saved:"Modifications enregistrées",
  fo_hidden:"Masquée par la modération", fo_title_err:"Utilisez 10 à 140 caractères.", fo_body_err:"Ajoutez au moins 20 caractères.", fo_links_warn:"Les messages avec beaucoup de liens ressemblent à du spam et peuvent être masqués.",
  fo_admin_h:"Discussions récentes", fo_none_replies:"Pas encore de réponse. Soyez le premier à aider.", fo_login:"Connectez-vous et créez un profil pour participer.", fo_read_only:"Discussion verrouillée : les nouvelles réponses sont désactivées.",
  mt_offer:"Faire une offre", mt_pickup:"Proposer un enlèvement", mt_photo:"Envoyer une photo", mt_contact:"Partager mon contact", mt_templates:"Modèles", mt_cancel:"Annuler", mt_send:"Envoyer", msg_tools:"Options du message",
  of_card:"Offre", of_accept:"Accepter", of_decline:"Refuser", of_accepted:"Offre acceptée", of_declined:"Offre refusée", of_amount:"Montant",
  pk_card:"Proposition d’enlèvement", pk_date:"Date", pk_time:"Heure", pk_place:"Lieu", pk_accept:"Confirmer", pk_decline:"Demander un autre créneau", pk_confirmed:"Enlèvement confirmé", pk_declined:"Autre créneau demandé",
  ct_card:"Coordonnées", ct_none:"Ajoutez d’abord un téléphone, un numéro WhatsApp ou un e-mail à votre profil.", ph_card:"Photo", msg_deleted:"Message supprimé", msg_del:"Supprimer le message", seen:"Vu", msg_sent:"Envoyé",
  th_f:{all:"Toutes",unread:"Non lues",archived:"Archivées"}, th_search:"Rechercher une conversation", th_archive:"Archiver", th_unarchive:"Remettre dans la boîte", th_none_f:"Aucune conversation ici.", chars_left:n=>`${n} caractères restants`,
  qr2:{condition:"Dans quel état est-ce ?",quantity:"Combien sont disponibles ?",delivery:"Pouvez-vous livrer ?",thanks:"Merci, à bientôt."},
  hb_pdf:"Télécharger le PDF", hb_pdf_busy:"Préparation du PDF…", hb_pdf_done:"PDF prêt", hb_pdf_fail:"Le PDF n’a pas pu être créé. Essayez le téléchargement HTML.", hb_print_tip:"Imprimer depuis un navigateur dans une visionneuse intégrée peut couper des pages. Les téléchargements PDF et HTML contiennent toujours le manuel complet.",
  hb_page:"Page", hb_figure:"Figure", lt_select:"Rubrique"
};
const F_PT = {
  m_forum:"Discussões", t_discussion:"Pergunta ou discussão", t_discussion_s:"Discussão", t_discussion_d:"Faça uma pergunta ou abra um tema para os membros discutirem.",
  fo_h:"Fórum de discussão", fo_p:"Faça perguntas e partilhe conhecimento com outros membros. As discussões são visíveis para todos os membros e moderadas.",
  fo_rules_h:"Regras da comunidade", fo_rules:["Seja respeitoso: sem insultos, assédio ou discriminação.","Mantenha o tema: resíduos eletrónicos, reparação, reciclagem, produtos solares e negócios relacionados.","Não publique dados pessoais de outros, dados bancários ou palavras-passe.","Sem spam, burlas ou publicidade repetida; use os anúncios para vender.","Partilhe só práticas seguras: nunca queimar, despejar ácido ou desmontar sem segurança."],
  fo_new:"Abrir uma discussão", fo_title:"Pergunta ou tema", fo_title_ph:"ex. Onde posso reciclar baterias de lítio na Praia?", fo_body:"Detalhes", fo_body_ph:"Dê detalhes suficientes para que possam ajudar: o quê, onde, quanto, o que já tentou.",
  fo_cat:"Tema", fo_cats:{safety:"Segurança e manuseamento",repair:"Reparação",business:"Negócio e preços",policy:"Regras e licenças",recycling:"Reciclagem e parceiros",solar:"Produtos solares",other:"Outro"},
  fo_country:"País (opcional)", fo_any_country:"Todos os países", fo_any_cat:"Todos os temas", fo_sort_l:"Ordenar",
  fo_sort:{activity:"Atividade recente",new:"Mais recentes",replies:"Mais respostas"}, fo_f:{all:"Todas",unanswered:"Sem resposta",solved:"Resolvidas",following:"A seguir",mine:"As minhas"},
  fo_n:n=>n===1?"1 discussão":`${n} discussões`, fo_replies:n=>n===1?"1 resposta":`${n} respostas`, fo_none:"Ainda não há discussões. Abra a primeira.", fo_none_match:"Nenhuma discussão corresponde.",
  fo_by:"Aberta por", fo_last:d=>`Última atividade ${d}`, fo_solved:"Resolvida", fo_locked:"Bloqueada pela moderação", fo_follow:"Seguir", fo_following:"A seguir", fo_new_replies:n=>n===1?"1 resposta nova":`${n} respostas novas`,
  fo_reply_ph:"Escreva uma resposta útil…", fo_post_reply:"Publicar resposta", fo_helpful:"Útil", fo_mark_sol:"Marcar como solução", fo_unmark_sol:"Retirar solução", fo_solution:"Solução",
  fo_close:"Fechar discussão", fo_reopen:"Reabrir discussão", fo_closed:"Fechada pelo autor", fo_del_q:"Eliminar definitivamente?", fo_deleted:"Eliminado", fo_published:"Discussão publicada", fo_replied:"Resposta publicada",
  fo_back:"Todas as discussões", fo_limit:"Já abriu várias discussões hoje. Aguarde antes de abrir outra.", fo_lock:"Bloquear", fo_unlock:"Desbloquear", fo_saved:"Alterações guardadas",
  fo_hidden:"Oculta pela moderação", fo_title_err:"Use entre 10 e 140 caracteres.", fo_body_err:"Escreva pelo menos 20 caracteres.", fo_links_warn:"Publicações com muitas ligações parecem spam e podem ser ocultadas.",
  fo_admin_h:"Discussões recentes", fo_none_replies:"Ainda sem respostas. Seja o primeiro a ajudar.", fo_login:"Inicie sessão e crie um perfil para participar.", fo_read_only:"Discussão bloqueada: novas respostas desativadas.",
  mt_offer:"Fazer uma oferta", mt_pickup:"Propor recolha", mt_photo:"Enviar foto", mt_contact:"Partilhar o meu contacto", mt_templates:"Modelos", mt_cancel:"Cancelar", mt_send:"Enviar", msg_tools:"Opções da mensagem",
  of_card:"Oferta", of_accept:"Aceitar", of_decline:"Recusar", of_accepted:"Oferta aceite", of_declined:"Oferta recusada", of_amount:"Valor",
  pk_card:"Proposta de recolha", pk_date:"Data", pk_time:"Hora", pk_place:"Local", pk_accept:"Confirmar", pk_decline:"Pedir outra hora", pk_confirmed:"Recolha confirmada", pk_declined:"Outra hora pedida",
  ct_card:"Contactos", ct_none:"Adicione primeiro um telefone, número de WhatsApp ou e-mail ao seu perfil.", ph_card:"Foto", msg_deleted:"Mensagem eliminada", msg_del:"Eliminar mensagem", seen:"Vista", msg_sent:"Enviada",
  th_f:{all:"Todas",unread:"Não lidas",archived:"Arquivadas"}, th_search:"Pesquisar conversas", th_archive:"Arquivar", th_unarchive:"Voltar à caixa", th_none_f:"Nenhuma conversa aqui.", chars_left:n=>`${n} caracteres restantes`,
  qr2:{condition:"Em que estado está?",quantity:"Quantos há disponíveis?",delivery:"Pode entregar?",thanks:"Obrigado, até breve."},
  hb_pdf:"Descarregar PDF", hb_pdf_busy:"A preparar o PDF…", hb_pdf_done:"PDF pronto", hb_pdf_fail:"Não foi possível criar o PDF. Experimente o HTML.", hb_print_tip:"Imprimir a partir de um navegador dentro de um visualizador incorporado pode cortar páginas. As transferências PDF e HTML contêm sempre o manual completo.",
  hb_page:"Página", hb_figure:"Figura", lt_select:"Secção"
};
Object.assign(T.en, F_EN); Object.assign(T.fr, F_FR); Object.assign(T.pt, F_PT);
const FORUM_CATS = ["safety","repair","business","policy","recycling","solar","other"];
const QR_ALL = ["avail","price","pickup","photos","condition","quantity","delivery","thanks"];
const qrText = k => (T[S.lang].qr && T[S.lang].qr[k]) || (T[S.lang].qr2 && T[S.lang].qr2[k]) || T.en.qr[k] || T.en.qr2[k] || k;
const G_EN = {
  me_overview:"Overview", me_discussions:"Discussions",
  ov_hello:n=>`Welcome back, ${n}`, ov_profile:"Profile completeness", ov_complete:"Complete your profile", ov_todo:"To do", ov_todo_none:"You are all caught up.",
  ov_t_profile:n=>n===1?"Add 1 missing profile detail":`Add ${n} missing profile details`, ov_t_expiring:n=>n===1?"1 listing expires within 14 days":`${n} listings expire within 14 days`, ov_t_expired:n=>n===1?"1 listing has expired":`${n} listings have expired`,
  ov_t_confirm:n=>n===1?"Confirm 1 deal":`Confirm ${n} deals`, ov_t_unread:n=>n===1?"1 unread conversation":`${n} unread conversations`, ov_t_replies:n=>n===1?"New replies in 1 discussion you follow":`New replies in ${n} discussions you follow`, ov_t_learn:x=>`Continue learning: ${x}`,
  ov_renew_all:"Renew all", ov_renewed:n=>n===1?"1 listing renewed":`${n} listings renewed`, ov_open:"Open",
  ov_kpi:{active:"Active listings",expiring:"Expiring in 14 days",unread:"Unread conversations",deals:"Deals recorded",confirmed:"Confirmed deals",rating:"Average rating",topics:"Discussions started",replies:"Replies posted",lessons:"Lessons completed",saved:"Saved listings"},
  ov_quick:"Quick actions", ov_q:{post:"Post a listing",inbox:"Messages",forum:"Discussions",learn:"Learn",handbook:"Handbook"}, ov_missing:"Missing", ov_fields:{name:"Business name",kind:"Business type",country:"Country",city:"City",contact:"Phone or WhatsApp",email:"Email",about:"About (20+ characters)",web:"Website"},
  md_started:"Discussions I started", md_replied:"Discussions I replied to", md_none:"Nothing here yet.",
  ad_tabs:{overview:"Overview",reports:"Reports",members:"Members",content:"Content",forum:"Discussions",feeds:"Events and news feeds",hidden:"Hidden",tools:"Announcements and exports",log:"Moderation log"},
  ad_kpi:{members:"Members",verified:"Verified",suspended:"Suspended",listings:"Active listings",expired:"Expired listings",deals:"Deals",confirmed:"Confirmed deals",topics:"Discussions",replies:"Replies",openrep:"Open reports",events:"Upcoming events",posts:"Community tips"},
  ad_new30:n=>`+${n} in 30 days`, ch_members:"New members per month", ch_listings:"New listings per month", ad_by_country:"Active listings by country", ad_by_kind:"Members by business type",
  ad_content_type:{all:"All content",listing:"Listings",topic:"Discussions",reply:"Replies",post:"Community tips",event:"Events"}, ad_content_q:"Search content", ad_content_none:"No content matches.",
  ad_recent_topics:"Recent discussions", ad_recent_replies:"Recent replies", ad_log_none:"No moderation actions recorded yet.",
  ad_act:{hidden_on:"Hidden",hidden_off:"Unhidden",verified_on:"Verified",verified_off:"Verification removed",suspended_on:"Suspended",suspended_off:"Reinstated",resolved_on:"Report resolved",resolved_off:"Report reopened",locked_on:"Discussion locked",locked_off:"Discussion unlocked",ann:"Announcement updated"},
  ad_exp_forum:"Discussions (CSV)", ad_exp_events:"Events (CSV)", ad_exp_log:"Moderation log (CSV)", ad_by:"by"
};
const G_FR = {
  me_overview:"Aperçu", me_discussions:"Discussions",
  ov_hello:n=>`Bon retour, ${n}`, ov_profile:"Profil complété", ov_complete:"Compléter le profil", ov_todo:"À faire", ov_todo_none:"Vous êtes à jour.",
  ov_t_profile:n=>n<=1?`Ajoutez ${n} information manquante`:`Ajoutez ${n} informations manquantes`, ov_t_expiring:n=>n<=1?`${n} annonce expire sous 14 jours`:`${n} annonces expirent sous 14 jours`, ov_t_expired:n=>n<=1?`${n} annonce a expiré`:`${n} annonces ont expiré`,
  ov_t_confirm:n=>n<=1?`Confirmer ${n} échange`:`Confirmer ${n} échanges`, ov_t_unread:n=>n<=1?`${n} conversation non lue`:`${n} conversations non lues`, ov_t_replies:n=>n<=1?`Nouvelles réponses dans ${n} discussion suivie`:`Nouvelles réponses dans ${n} discussions suivies`, ov_t_learn:x=>`Continuer : ${x}`,
  ov_renew_all:"Tout renouveler", ov_renewed:n=>n<=1?`${n} annonce renouvelée`:`${n} annonces renouvelées`, ov_open:"Ouvrir",
  ov_kpi:{active:"Annonces actives",expiring:"Expirent sous 14 jours",unread:"Conversations non lues",deals:"Échanges enregistrés",confirmed:"Échanges confirmés",rating:"Note moyenne",topics:"Discussions lancées",replies:"Réponses publiées",lessons:"Leçons terminées",saved:"Annonces enregistrées"},
  ov_quick:"Actions rapides", ov_q:{post:"Publier une annonce",inbox:"Messages",forum:"Discussions",learn:"Apprendre",handbook:"Manuel"}, ov_missing:"Manquant", ov_fields:{name:"Nom de l’entreprise",kind:"Type d’entreprise",country:"Pays",city:"Ville",contact:"Téléphone ou WhatsApp",email:"E-mail",about:"Présentation (20+ caractères)",web:"Site web"},
  md_started:"Discussions que j’ai lancées", md_replied:"Discussions auxquelles j’ai répondu", md_none:"Rien pour l’instant.",
  ad_tabs:{overview:"Aperçu",reports:"Signalements",members:"Membres",content:"Contenus",forum:"Discussions",feeds:"Flux événements et actualités",hidden:"Masqués",tools:"Annonces et exports",log:"Journal de modération"},
  ad_kpi:{members:"Membres",verified:"Vérifiés",suspended:"Suspendus",listings:"Annonces actives",expired:"Annonces expirées",deals:"Échanges",confirmed:"Échanges confirmés",topics:"Discussions",replies:"Réponses",openrep:"Signalements ouverts",events:"Événements à venir",posts:"Conseils"},
  ad_new30:n=>`+${n} en 30 jours`, ch_members:"Nouveaux membres par mois", ch_listings:"Nouvelles annonces par mois", ad_by_country:"Annonces actives par pays", ad_by_kind:"Membres par type d’entreprise",
  ad_content_type:{all:"Tous les contenus",listing:"Annonces",topic:"Discussions",reply:"Réponses",post:"Conseils",event:"Événements"}, ad_content_q:"Rechercher un contenu", ad_content_none:"Aucun contenu ne correspond.",
  ad_recent_topics:"Discussions récentes", ad_recent_replies:"Réponses récentes", ad_log_none:"Aucune action de modération enregistrée.",
  ad_act:{hidden_on:"Masqué",hidden_off:"Démasqué",verified_on:"Vérifié",verified_off:"Vérification retirée",suspended_on:"Suspendu",suspended_off:"Réintégré",resolved_on:"Signalement traité",resolved_off:"Signalement rouvert",locked_on:"Discussion verrouillée",locked_off:"Discussion déverrouillée",ann:"Annonce modifiée"},
  ad_exp_forum:"Discussions (CSV)", ad_exp_events:"Événements (CSV)", ad_exp_log:"Journal de modération (CSV)", ad_by:"par"
};
const G_PT = {
  me_overview:"Resumo", me_discussions:"Discussões",
  ov_hello:n=>`Bem-vindo de volta, ${n}`, ov_profile:"Perfil completo", ov_complete:"Completar o perfil", ov_todo:"A fazer", ov_todo_none:"Está tudo em dia.",
  ov_t_profile:n=>n===1?"Adicione 1 dado em falta":`Adicione ${n} dados em falta`, ov_t_expiring:n=>n===1?"1 anúncio expira em 14 dias":`${n} anúncios expiram em 14 dias`, ov_t_expired:n=>n===1?"1 anúncio expirou":`${n} anúncios expiraram`,
  ov_t_confirm:n=>n===1?"Confirmar 1 negócio":`Confirmar ${n} negócios`, ov_t_unread:n=>n===1?"1 conversa por ler":`${n} conversas por ler`, ov_t_replies:n=>n===1?"Novas respostas em 1 discussão que segue":`Novas respostas em ${n} discussões que segue`, ov_t_learn:x=>`Continuar: ${x}`,
  ov_renew_all:"Renovar todos", ov_renewed:n=>n===1?"1 anúncio renovado":`${n} anúncios renovados`, ov_open:"Abrir",
  ov_kpi:{active:"Anúncios ativos",expiring:"Expiram em 14 dias",unread:"Conversas por ler",deals:"Negócios registados",confirmed:"Negócios confirmados",rating:"Avaliação média",topics:"Discussões abertas",replies:"Respostas publicadas",lessons:"Lições concluídas",saved:"Anúncios guardados"},
  ov_quick:"Ações rápidas", ov_q:{post:"Publicar anúncio",inbox:"Mensagens",forum:"Discussões",learn:"Aprender",handbook:"Manual"}, ov_missing:"Em falta", ov_fields:{name:"Nome da empresa",kind:"Tipo de empresa",country:"País",city:"Cidade",contact:"Telefone ou WhatsApp",email:"E-mail",about:"Apresentação (20+ caracteres)",web:"Site"},
  md_started:"Discussões que abri", md_replied:"Discussões em que respondi", md_none:"Ainda nada aqui.",
  ad_tabs:{overview:"Resumo",reports:"Denúncias",members:"Membros",content:"Conteúdos",forum:"Discussões",feeds:"Feeds de eventos e notícias",hidden:"Ocultos",tools:"Avisos e exportações",log:"Registo de moderação"},
  ad_kpi:{members:"Membros",verified:"Verificados",suspended:"Suspensos",listings:"Anúncios ativos",expired:"Anúncios expirados",deals:"Negócios",confirmed:"Negócios confirmados",topics:"Discussões",replies:"Respostas",openrep:"Denúncias abertas",events:"Eventos próximos",posts:"Dicas"},
  ad_new30:n=>`+${n} em 30 dias`, ch_members:"Novos membros por mês", ch_listings:"Novos anúncios por mês", ad_by_country:"Anúncios ativos por país", ad_by_kind:"Membros por tipo de empresa",
  ad_content_type:{all:"Todo o conteúdo",listing:"Anúncios",topic:"Discussões",reply:"Respostas",post:"Dicas",event:"Eventos"}, ad_content_q:"Pesquisar conteúdo", ad_content_none:"Nenhum conteúdo corresponde.",
  ad_recent_topics:"Discussões recentes", ad_recent_replies:"Respostas recentes", ad_log_none:"Ainda não há ações de moderação registadas.",
  ad_act:{hidden_on:"Ocultado",hidden_off:"Reposto",verified_on:"Verificado",verified_off:"Verificação retirada",suspended_on:"Suspenso",suspended_off:"Reintegrado",resolved_on:"Denúncia resolvida",resolved_off:"Denúncia reaberta",locked_on:"Discussão bloqueada",locked_off:"Discussão desbloqueada",ann:"Aviso alterado"},
  ad_exp_forum:"Discussões (CSV)", ad_exp_events:"Eventos (CSV)", ad_exp_log:"Registo de moderação (CSV)", ad_by:"por"
};
Object.assign(T.en, G_EN); Object.assign(T.fr, G_FR); Object.assign(T.pt, G_PT);
Object.assign(T.en, {lt_platforms:"Apps & platforms", pl_h:"Waste and e-waste apps, platforms and programmes", pl_p:"Digital marketplaces, pickup and reward apps, business tools and programmes developed in or for the ROGEAP countries.",
  pl_note:"These are independent services. E-Waste Link does not endorse them. Check that a service is still operating, read its terms, and confirm that collectors and recyclers are licensed before handing over e-waste.",
  pkind:{marketplace:"Marketplace",pickup:"Pickup on demand",rewards:"Rewards for recycling",ewaste:"E-waste specific",b2b:"Business tools",gov:"Government tool",programme:"Programme or initiative"},
  pstream:{ewaste:"E-waste",plastic:"Plastics",mixed:"Mixed recyclables",household:"Household waste"}, pchan:{android:"Android",ios:"iPhone",web:"Web",ussd:"USSD",sms:"SMS"},
  pstat:{active:"Operating",pilot:"Pilot",prototype:"Prototype or concept",unclear:"Status unclear"}, pl_any_kind:"All types", pl_any_stream:"All waste streams", pl_n:n=>n===1?"1 platform":`${n} platforms`, pl_none:"No platforms match these filters.",
  pl_founded:y=>`Since ${y}`, pl_dl:"Download list (CSV)", ch_platforms:"Platforms by country", c_plat_n:n=>n===1?"1 digital platform":`${n} digital platforms`, c_open_plat:"Open apps & platforms", pl_ewaste_only:"E-waste only", hb_annex_plat:"Digital platforms and apps", pl_get:"Get the app"});
Object.assign(T.fr, {lt_platforms:"Applis et plateformes", pl_h:"Applications, plateformes et programmes déchets et e-déchets", pl_p:"Places de marché numériques, applis d’enlèvement et de récompense, outils pour entreprises et programmes développés dans ou pour les pays du ROGEAP.",
  pl_note:"Ces services sont indépendants. E-Waste Link ne les cautionne pas. Vérifiez qu’un service fonctionne toujours, lisez ses conditions et assurez-vous que collecteurs et recycleurs sont agréés avant de remettre des e-déchets.",
  pkind:{marketplace:"Place de marché",pickup:"Enlèvement à la demande",rewards:"Récompenses",ewaste:"Spécifique e-déchets",b2b:"Outils pour entreprises",gov:"Outil public",programme:"Programme ou initiative"},
  pstream:{ewaste:"E-déchets",plastic:"Plastiques",mixed:"Recyclables mélangés",household:"Ordures ménagères"}, pchan:{android:"Android",ios:"iPhone",web:"Web",ussd:"USSD",sms:"SMS"},
  pstat:{active:"En activité",pilot:"Pilote",prototype:"Prototype ou concept",unclear:"Statut incertain"}, pl_any_kind:"Tous les types", pl_any_stream:"Tous les flux", pl_n:n=>n<=1?`${n} plateforme`:`${n} plateformes`, pl_none:"Aucune plateforme ne correspond.",
  pl_founded:y=>`Depuis ${y}`, pl_dl:"Télécharger la liste (CSV)", ch_platforms:"Plateformes par pays", c_plat_n:n=>n<=1?`${n} plateforme numérique`:`${n} plateformes numériques`, c_open_plat:"Ouvrir applis et plateformes", pl_ewaste_only:"E-déchets uniquement", hb_annex_plat:"Plateformes et applications numériques", pl_get:"Obtenir l’appli"});
Object.assign(T.pt, {lt_platforms:"Apps e plataformas", pl_h:"Apps, plataformas e programas de resíduos e resíduos eletrónicos", pl_p:"Mercados digitais, apps de recolha e recompensa, ferramentas para empresas e programas desenvolvidos nos ou para os países do ROGEAP.",
  pl_note:"Estes serviços são independentes. O E-Waste Link não os recomenda. Confirme que o serviço ainda funciona, leia os termos e verifique se coletores e recicladores estão licenciados antes de entregar resíduos.",
  pkind:{marketplace:"Mercado",pickup:"Recolha a pedido",rewards:"Recompensas",ewaste:"Específico para resíduos eletrónicos",b2b:"Ferramentas para empresas",gov:"Ferramenta pública",programme:"Programa ou iniciativa"},
  pstream:{ewaste:"Resíduos eletrónicos",plastic:"Plásticos",mixed:"Recicláveis mistos",household:"Lixo doméstico"}, pchan:{android:"Android",ios:"iPhone",web:"Web",ussd:"USSD",sms:"SMS"},
  pstat:{active:"Em funcionamento",pilot:"Piloto",prototype:"Protótipo ou conceito",unclear:"Estado incerto"}, pl_any_kind:"Todos os tipos", pl_any_stream:"Todos os fluxos", pl_n:n=>n===1?"1 plataforma":`${n} plataformas`, pl_none:"Nenhuma plataforma corresponde.",
  pl_founded:y=>`Desde ${y}`, pl_dl:"Descarregar lista (CSV)", ch_platforms:"Plataformas por país", c_plat_n:n=>n===1?"1 plataforma digital":`${n} plataformas digitais`, c_open_plat:"Abrir apps e plataformas", pl_ewaste_only:"Só resíduos eletrónicos", hb_annex_plat:"Plataformas e apps digitais", pl_get:"Obter a app"});
Object.assign(T.en, {tr_h:"International agreements by country", tr_p:"Status of the main international agreements on hazardous waste, e-waste and chemicals in each ROGEAP country. Dates are when the country became a party (ratification, accession or acceptance) or, for signatories, when it signed.",
  tr_names:{basel:"Basel Convention",ban:"Basel Ban Amendment",bamako:"Bamako Convention",stockholm:"Stockholm Convention",minamata:"Minamata Convention"},
  tr_short:{basel:"Basel",ban:"Ban Amendment",bamako:"Bamako",stockholm:"Stockholm",minamata:"Minamata"},
  tr_what:{basel:"Cross-border movements of hazardous and other wastes; since 2025 all e-waste needs prior informed consent.",ban:"Bans hazardous waste exports from OECD and EU countries to other countries.",bamako:"Bans hazardous waste imports into Africa and controls movements within Africa.",stockholm:"Persistent organic pollutants, including some flame retardants in plastics.",minamata:"Mercury, including mercury-added products such as many fluorescent lamps."},
  tr_st:{party:"Party",signed:"Signed only",none:"Not a party"}, tr_country:"Country", tr_note:"Bamako status is from the African Union lists of January 2019 and the secretariat update of February 2023; later changes may not be shown. Check the official treaty pages for the latest status.", tr_in_country:"International agreements", tr_dl:"Download table (CSV)", g_more:"In-depth sources"});
Object.assign(T.fr, {tr_h:"Accords internationaux par pays", tr_p:"Statut des principaux accords internationaux sur les déchets dangereux, les e-déchets et les produits chimiques dans chaque pays du ROGEAP. Les dates indiquent quand le pays est devenu partie (ratification, adhésion ou acceptation) ou, pour les signataires, la date de signature.",
  tr_names:{basel:"Convention de Bâle",ban:"Amendement d’interdiction de Bâle",bamako:"Convention de Bamako",stockholm:"Convention de Stockholm",minamata:"Convention de Minamata"},
  tr_short:{basel:"Bâle",ban:"Amendement",bamako:"Bamako",stockholm:"Stockholm",minamata:"Minamata"},
  tr_what:{basel:"Mouvements transfrontières de déchets dangereux et autres ; depuis 2025, tous les e-déchets exigent un consentement préalable.",ban:"Interdit l’exportation de déchets dangereux des pays de l’OCDE et de l’UE vers les autres pays.",bamako:"Interdit l’importation de déchets dangereux en Afrique et encadre les mouvements intra-africains.",stockholm:"Polluants organiques persistants, dont certains retardateurs de flamme des plastiques.",minamata:"Mercure, y compris les produits qui en contiennent comme de nombreuses lampes fluorescentes."},
  tr_st:{party:"Partie",signed:"Signataire",none:"Non partie"}, tr_country:"Pays", tr_note:"Le statut de Bamako provient des listes de l’Union africaine de janvier 2019 et de la mise à jour du secrétariat de février 2023 ; des évolutions ultérieures peuvent manquer. Consultez les pages officielles des traités.", tr_in_country:"Accords internationaux", tr_dl:"Télécharger le tableau (CSV)", g_more:"Sources approfondies"});
Object.assign(T.pt, {tr_h:"Acordos internacionais por país", tr_p:"Estado dos principais acordos internacionais sobre resíduos perigosos, resíduos eletrónicos e químicos em cada país do ROGEAP. As datas indicam quando o país se tornou parte (ratificação, adesão ou aceitação) ou, para signatários, a data de assinatura.",
  tr_names:{basel:"Convenção de Basileia",ban:"Emenda de Proibição de Basileia",bamako:"Convenção de Bamako",stockholm:"Convenção de Estocolmo",minamata:"Convenção de Minamata"},
  tr_short:{basel:"Basileia",ban:"Emenda",bamako:"Bamako",stockholm:"Estocolmo",minamata:"Minamata"},
  tr_what:{basel:"Movimentos transfronteiriços de resíduos perigosos e outros; desde 2025 todos os resíduos eletrónicos exigem consentimento prévio.",ban:"Proíbe exportações de resíduos perigosos de países da OCDE e UE para outros países.",bamako:"Proíbe importações de resíduos perigosos para África e controla movimentos dentro de África.",stockholm:"Poluentes orgânicos persistentes, incluindo alguns retardadores de chama em plásticos.",minamata:"Mercúrio, incluindo produtos com mercúrio como muitas lâmpadas fluorescentes."},
  tr_st:{party:"Parte",signed:"Só assinou",none:"Não é parte"}, tr_country:"País", tr_note:"O estado de Bamako vem das listas da União Africana de janeiro de 2019 e da atualização do secretariado de fevereiro de 2023; alterações posteriores podem faltar. Consulte as páginas oficiais dos tratados.", tr_in_country:"Acordos internacionais", tr_dl:"Descarregar tabela (CSV)", g_more:"Fontes aprofundadas"});
Object.assign(T.en, {ev_modes:{sector:"Sector events",member:"Member events",news:"News"}, fe_h:"Sector events", fe_p:"Upcoming conferences, expos, workshops and policy meetings for off-grid solar and e-waste businesses, from GOGLA, the Africa Minigrids Program, EERA, ITU, E-Waste World Expo and other sources.",
  fe_updated:d=>`Feeds last refreshed ${d}`, fe_auto:"Events and news are gathered from the sources below. Moderators refresh them by importing each source’s RSS or calendar feed; you can also follow the sources directly to get their updates.", fe_src_h:"Sources and feeds",
  fe_period_l:"Period", fe_region_l:"Region", photo_skip:"Only image files (up to 4 photos) can be added.",
  fe_period:{upcoming:"Upcoming",past:"Recent"}, fe_now:"Happening now", fe_tags:{ogs:"Off-grid solar",ewaste:"E-waste",recycling:"Recycling",policy:"Policy",batteries:"Batteries"}, fe_region:{rogeap:"ROGEAP region",africa:"Africa",global:"Global"},
  fe_any_tag:"All topics", fe_any_region:"All regions", fe_site:"Event website", fe_ics:"Calendar file (ICS)", fe_gcal:"Add to Google Calendar", fe_none:"No events match these filters.", fe_src_site:"Website", fe_src_events:"Events page", fe_src_news:"News page",
  nw_h:"Sector news", nw_p:"Recent news on off-grid solar and e-waste, with a focus on West and Central Africa. Summaries are written for E-Waste Link; follow the link for the full story.", nw_read:"Read the story", nw_none:"No news matches these filters.",
  fe_admin_h:"Update events and news feeds", fe_admin_p:"Paste the text of an RSS, Atom or iCalendar (ICS) feed copied from a source, check the items found, and import them. Imported items appear for everyone in the source’s language.", fe_paste:"Feed text (RSS, Atom or ICS)",
  fe_parse:"Read items", fe_found:n=>n===1?"1 item found":`${n} items found`, fe_import:"Import selected", fe_imported:n=>n===1?"1 item imported":`${n} items imported`, fe_kind_l:"Import as", fe_kinds:{event:"Events",news:"News"}, fe_src_pick:"Source",
  fe_bad:"No items could be read. Paste the complete feed text, starting with <rss, <feed or BEGIN:VCALENDAR.", fe_manual:"Add one item manually", fe_f_title:"Title", fe_f_start:"Start date", fe_f_end:"End date", fe_f_city:"City", fe_f_country:"Country", fe_f_url:"Link (https://…)", fe_f_summary:"Summary",
  fe_save:"Save item", fe_saved:"Item saved", fe_remove:"Remove", fe_removed:"Item removed", fe_err_title:"Add a title.", fe_err_date:"Add a valid date.", fe_err_url:"Add a link starting with https://", fe_db_items:n=>n===1?"1 imported or added item":`${n} imported or added items`, fe_src_lang:"Shown in the source’s language"});
Object.assign(T.fr, {ev_modes:{sector:"Événements du secteur",member:"Événements des membres",news:"Actualités"}, fe_h:"Événements du secteur", fe_p:"Conférences, salons, ateliers et réunions politiques à venir pour les entreprises du solaire hors réseau et des e-déchets, d’après GOGLA, l’Africa Minigrids Program, EERA, l’UIT, E-Waste World Expo et d’autres sources.",
  fe_updated:d=>`Flux actualisés le ${d}`, fe_auto:"Événements et actualités proviennent des sources ci-dessous. Les modérateurs les actualisent en important le flux RSS ou le calendrier de chaque source ; vous pouvez aussi suivre directement les sources.", fe_src_h:"Sources et flux",
  fe_period_l:"Période", fe_region_l:"Région", photo_skip:"Seuls les fichiers image (jusqu’à 4 photos) peuvent être ajoutés.",
  fe_period:{upcoming:"À venir",past:"Récents"}, fe_now:"En cours", fe_tags:{ogs:"Solaire hors réseau",ewaste:"E-déchets",recycling:"Recyclage",policy:"Politique",batteries:"Batteries"}, fe_region:{rogeap:"Région ROGEAP",africa:"Afrique",global:"Monde"},
  fe_any_tag:"Tous les thèmes", fe_any_region:"Toutes les régions", fe_site:"Site de l’événement", fe_ics:"Fichier calendrier (ICS)", fe_gcal:"Ajouter à Google Agenda", fe_none:"Aucun événement ne correspond.", fe_src_site:"Site web", fe_src_events:"Page événements", fe_src_news:"Page actualités",
  nw_h:"Actualités du secteur", nw_p:"Actualités récentes sur le solaire hors réseau et les e-déchets, surtout en Afrique de l’Ouest et du Centre. Résumés rédigés pour E-Waste Link ; suivez le lien pour l’article complet.", nw_read:"Lire l’article", nw_none:"Aucune actualité ne correspond.",
  fe_admin_h:"Mettre à jour les flux d’événements et d’actualités", fe_admin_p:"Collez le texte d’un flux RSS, Atom ou iCalendar (ICS) copié depuis une source, vérifiez les éléments trouvés et importez-les. Ils s’affichent pour tous dans la langue de la source.", fe_paste:"Texte du flux (RSS, Atom ou ICS)",
  fe_parse:"Lire les éléments", fe_found:n=>n<=1?`${n} élément trouvé`:`${n} éléments trouvés`, fe_import:"Importer la sélection", fe_imported:n=>n<=1?`${n} élément importé`:`${n} éléments importés`, fe_kind_l:"Importer comme", fe_kinds:{event:"Événements",news:"Actualités"}, fe_src_pick:"Source",
  fe_bad:"Aucun élément lisible. Collez le flux complet, commençant par <rss, <feed ou BEGIN:VCALENDAR.", fe_manual:"Ajouter un élément", fe_f_title:"Titre", fe_f_start:"Date de début", fe_f_end:"Date de fin", fe_f_city:"Ville", fe_f_country:"Pays", fe_f_url:"Lien (https://…)", fe_f_summary:"Résumé",
  fe_save:"Enregistrer", fe_saved:"Élément enregistré", fe_remove:"Retirer", fe_removed:"Élément retiré", fe_err_title:"Ajoutez un titre.", fe_err_date:"Ajoutez une date valide.", fe_err_url:"Ajoutez un lien commençant par https://", fe_db_items:n=>n<=1?`${n} élément importé ou ajouté`:`${n} éléments importés ou ajoutés`, fe_src_lang:"Affiché dans la langue de la source"});
Object.assign(T.pt, {ev_modes:{sector:"Eventos do setor",member:"Eventos dos membros",news:"Notícias"}, fe_h:"Eventos do setor", fe_p:"Conferências, feiras, oficinas e reuniões políticas para empresas do solar fora da rede e dos resíduos eletrónicos, da GOGLA, do Africa Minigrids Program, da EERA, da UIT, da E-Waste World Expo e de outras fontes.",
  fe_updated:d=>`Feeds atualizados a ${d}`, fe_auto:"Eventos e notícias vêm das fontes abaixo. Os moderadores atualizam-nos importando o feed RSS ou o calendário de cada fonte; também pode seguir as fontes diretamente.", fe_src_h:"Fontes e feeds",
  fe_period_l:"Período", fe_region_l:"Região", photo_skip:"Apenas ficheiros de imagem (até 4 fotos) podem ser adicionados.",
  fe_period:{upcoming:"Próximos",past:"Recentes"}, fe_now:"A decorrer", fe_tags:{ogs:"Solar fora da rede",ewaste:"Resíduos eletrónicos",recycling:"Reciclagem",policy:"Política",batteries:"Baterias"}, fe_region:{rogeap:"Região ROGEAP",africa:"África",global:"Mundo"},
  fe_any_tag:"Todos os temas", fe_any_region:"Todas as regiões", fe_site:"Site do evento", fe_ics:"Ficheiro de calendário (ICS)", fe_gcal:"Adicionar ao Google Calendar", fe_none:"Nenhum evento corresponde.", fe_src_site:"Site", fe_src_events:"Página de eventos", fe_src_news:"Página de notícias",
  nw_h:"Notícias do setor", nw_p:"Notícias recentes sobre solar fora da rede e resíduos eletrónicos, com foco na África Ocidental e Central. Resumos escritos para o E-Waste Link; siga a ligação para o artigo completo.", nw_read:"Ler o artigo", nw_none:"Nenhuma notícia corresponde.",
  fe_admin_h:"Atualizar feeds de eventos e notícias", fe_admin_p:"Cole o texto de um feed RSS, Atom ou iCalendar (ICS) copiado de uma fonte, verifique os itens encontrados e importe-os. Aparecem para todos na língua da fonte.", fe_paste:"Texto do feed (RSS, Atom ou ICS)",
  fe_parse:"Ler itens", fe_found:n=>n===1?"1 item encontrado":`${n} itens encontrados`, fe_import:"Importar selecionados", fe_imported:n=>n===1?"1 item importado":`${n} itens importados`, fe_kind_l:"Importar como", fe_kinds:{event:"Eventos",news:"Notícias"}, fe_src_pick:"Fonte",
  fe_bad:"Não foi possível ler itens. Cole o feed completo, a começar por <rss, <feed ou BEGIN:VCALENDAR.", fe_manual:"Adicionar um item", fe_f_title:"Título", fe_f_start:"Data de início", fe_f_end:"Data de fim", fe_f_city:"Cidade", fe_f_country:"País", fe_f_url:"Ligação (https://…)", fe_f_summary:"Resumo",
  fe_save:"Guardar", fe_saved:"Item guardado", fe_remove:"Retirar", fe_removed:"Item retirado", fe_err_title:"Adicione um título.", fe_err_date:"Adicione uma data válida.", fe_err_url:"Adicione uma ligação que comece por https://", fe_db_items:n=>n===1?"1 item importado ou adicionado":`${n} itens importados ou adicionados`, fe_src_lang:"Mostrado na língua da fonte"});
Object.assign(T.en, {ptype_report:"Report or inventory", sort_near:"Nearest first",
  ls_h:"Listing strength", ls_tips:{title:"Use a clear title of 10 characters or more",desc:"Describe condition, quantity and pickup details (60+ characters)",photo:"Add at least one photo",price:"Give a price or choose free",qty:"Add a quantity",city:"Add your city"}, ls_ok:"Strong listing: buyers have what they need.",
  cert_h:"Certificate of completion", cert_p:"Complete all lessons and score at least 75% in the quiz to download your E-Waste Link certificate.", cert_lessons:(a,b)=>`Lessons completed: ${a} of ${b}`, cert_quiz:p=>`Best quiz score: ${p}%`, cert_dl:"Download certificate (PDF)", cert_title:"Certificate of completion", cert_body:"has completed the E-Waste Link learning programme on safe, legal and responsible management of e-waste and off-grid solar products", cert_score:p=>`Best quiz score: ${p}%`, cert_date:d=>`Issued ${d}`, cert_code:c=>`Certificate code: ${c}`, cert_member:"E-Waste Link member",
  corr:"Suggest a correction", corr_h:"Suggest a correction", corr_p:"Tell moderators what is wrong or out of date, and give a source if you can.",
  my_all:"Download all my data (CSV)",
  dh_h:"Data health", dh:{nophoto:"Active listings without photos",expiring:"Listings expiring within 14 days",weakprof:"Profiles under 60% complete",oldrep:"Open reports older than 7 days",feedage:"Days since feeds were refreshed",unans:"Discussions without replies"}, dh_ok:"Looks good", dh_warn:"Needs attention"});
Object.assign(T.fr, {ptype_report:"Rapport ou inventaire", sort_near:"Plus proches d’abord",
  ls_h:"Qualité de l’annonce", ls_tips:{title:"Un titre clair d’au moins 10 caractères",desc:"Décrivez état, quantité et enlèvement (60+ caractères)",photo:"Ajoutez au moins une photo",price:"Indiquez un prix ou choisissez gratuit",qty:"Ajoutez une quantité",city:"Ajoutez votre ville"}, ls_ok:"Annonce complète : les acheteurs ont ce qu’il faut.",
  cert_h:"Certificat de réussite", cert_p:"Terminez toutes les leçons et obtenez au moins 75 % au quiz pour télécharger votre certificat E-Waste Link.", cert_lessons:(a,b)=>`Leçons terminées : ${a} sur ${b}`, cert_quiz:p=>`Meilleur score au quiz : ${p} %`, cert_dl:"Télécharger le certificat (PDF)", cert_title:"Certificat de réussite", cert_body:"a suivi le programme d’apprentissage E-Waste Link sur la gestion sûre, légale et responsable des e-déchets et des produits solaires hors réseau", cert_score:p=>`Meilleur score au quiz : ${p} %`, cert_date:d=>`Délivré le ${d}`, cert_code:c=>`Code du certificat : ${c}`, cert_member:"Membre E-Waste Link",
  corr:"Proposer une correction", corr_h:"Proposer une correction", corr_p:"Indiquez aux modérateurs ce qui est faux ou dépassé, avec une source si possible.",
  my_all:"Télécharger toutes mes données (CSV)",
  dh_h:"Santé des données", dh:{nophoto:"Annonces actives sans photo",expiring:"Annonces expirant sous 14 jours",weakprof:"Profils complétés à moins de 60 %",oldrep:"Signalements ouverts depuis plus de 7 jours",feedage:"Jours depuis la mise à jour des flux",unans:"Discussions sans réponse"}, dh_ok:"Correct", dh_warn:"À traiter"});
Object.assign(T.pt, {ptype_report:"Relatório ou inventário", sort_near:"Mais próximos primeiro",
  ls_h:"Qualidade do anúncio", ls_tips:{title:"Um título claro com 10 ou mais caracteres",desc:"Descreva estado, quantidade e recolha (60+ caracteres)",photo:"Adicione pelo menos uma foto",price:"Indique um preço ou escolha grátis",qty:"Adicione uma quantidade",city:"Adicione a sua cidade"}, ls_ok:"Anúncio completo: os compradores têm o que precisam.",
  cert_h:"Certificado de conclusão", cert_p:"Conclua todas as lições e obtenha pelo menos 75% no questionário para descarregar o seu certificado E-Waste Link.", cert_lessons:(a,b)=>`Lições concluídas: ${a} de ${b}`, cert_quiz:p=>`Melhor resultado no questionário: ${p}%`, cert_dl:"Descarregar certificado (PDF)", cert_title:"Certificado de conclusão", cert_body:"concluiu o programa de aprendizagem E-Waste Link sobre gestão segura, legal e responsável de resíduos eletrónicos e produtos solares fora da rede", cert_score:p=>`Melhor resultado no questionário: ${p}%`, cert_date:d=>`Emitido a ${d}`, cert_code:c=>`Código do certificado: ${c}`, cert_member:"Membro E-Waste Link",
  corr:"Sugerir uma correção", corr_h:"Sugerir uma correção", corr_p:"Diga aos moderadores o que está errado ou desatualizado e indique uma fonte, se possível.",
  my_all:"Descarregar todos os meus dados (CSV)",
  dh_h:"Saúde dos dados", dh:{nophoto:"Anúncios ativos sem foto",expiring:"Anúncios que expiram em 14 dias",weakprof:"Perfis abaixo de 60%",oldrep:"Denúncias abertas há mais de 7 dias",feedage:"Dias desde a atualização dos feeds",unans:"Discussões sem resposta"}, dh_ok:"Bem", dh_warn:"Requer atenção"});
["en","fr","pt"].forEach(l => { T[l].ptype = Object.assign({}, T[l].ptype, {report: T[l].ptype_report}); });
T.en.s_near = T.en.sort_near; T.fr.s_near = T.fr.sort_near; T.pt.s_near = T.pt.sort_near;
const GUIDES = [
 {k:"what",hz:false,
  en:{t:"What counts as e-waste",s:"Anything with a plug, a battery or a circuit board, once it’s discarded.",b:["Phones, computers, TVs and fans, but also solar lanterns, solar home systems, panels, inverters, charge controllers and batteries.","Off-grid solar has brought power to millions of homes and businesses. Every product sold eventually reaches end of life, so the volume of solar e-waste keeps growing.","Batteries are usually the first part to fail and the most hazardous part of a solar product.","An item is only waste once nobody can use it. Many “dead” products just need a new battery, cable or switch."]},
  fr:{t:"Qu’est-ce qu’un e-déchet",s:"Tout objet avec une prise, une batterie ou un circuit, une fois jeté.",b:["Téléphones, ordinateurs, téléviseurs et ventilateurs, mais aussi lampes solaires, kits solaires, panneaux, onduleurs, régulateurs et batteries.","Le solaire hors réseau a apporté l’électricité à des millions de foyers et d’entreprises. Chaque produit vendu finit par arriver en fin de vie : le volume de déchets solaires augmente.","La batterie est souvent la première pièce à tomber en panne et la plus dangereuse d’un produit solaire.","Un objet ne devient un déchet que lorsque personne ne peut plus l’utiliser. Beaucoup de produits « morts » n’ont besoin que d’une batterie, d’un câble ou d’un interrupteur."]}},
 {k:"hazard",hz:true,
  en:{t:"Why it’s dangerous",s:"Valuable materials sit next to toxic ones.",b:["Lead-acid batteries hold lead and sulphuric acid. Spilled acid burns skin and poisons soil and water.","Lithium batteries can catch fire or explode when crushed, punctured, overheated or short-circuited.","Circuit boards contain lead solder and flame retardants. Old screens and lamps may contain mercury.","Burning cables to recover copper releases toxic smoke, including dioxins. Children and pregnant women are most at risk from lead."]},
  fr:{t:"Pourquoi c’est dangereux",s:"Des matières précieuses côtoient des matières toxiques.",b:["Les batteries plomb-acide contiennent du plomb et de l’acide sulfurique. L’acide renversé brûle la peau et pollue sols et eaux.","Les batteries lithium peuvent prendre feu ou exploser si elles sont écrasées, percées, surchauffées ou court-circuitées.","Les cartes électroniques contiennent de la soudure au plomb et des retardateurs de flamme. Anciens écrans et lampes peuvent contenir du mercure.","Brûler des câbles pour récupérer le cuivre dégage des fumées toxiques, dont des dioxines. Enfants et femmes enceintes sont les plus exposés au plomb."]}},
 {k:"store",hz:true,
  en:{t:"Store and move batteries safely",s:"A few habits prevent most fires and spills.",b:["Tape over terminals or cover them with caps so nothing metal can short them.","Keep lead-acid batteries upright on a non-metal surface, in a dry, shaded, ventilated place, away from homes and children.","Separate swollen, leaking or damaged lithium batteries; store them alone in sand or a metal box, never in a pile.","Wear gloves and eye protection. Keep baking soda nearby to neutralise small acid spills. Never pour acid on the ground.","When transporting, pack batteries upright and secured so they can’t tip, slide or touch each other."]},
  fr:{t:"Stocker et transporter les batteries",s:"Quelques gestes évitent la plupart des incendies et fuites.",b:["Recouvrez les bornes de ruban adhésif ou de capuchons pour éviter tout court-circuit.","Gardez les batteries plomb debout sur une surface non métallique, dans un lieu sec, ombragé et aéré, loin des habitations et des enfants.","Isolez les batteries lithium gonflées, qui fuient ou abîmées ; stockez-les seules dans du sable ou une boîte métallique, jamais en tas.","Portez gants et lunettes. Gardez du bicarbonate de soude pour neutraliser les petites fuites d’acide. Ne versez jamais d’acide au sol.","Pour le transport, calez les batteries debout pour qu’elles ne puissent ni basculer, ni glisser, ni se toucher."]}},
 {k:"panels",hz:false,
  en:{t:"End-of-life solar panels",s:"Panels last 20 years or more, but break and degrade along the way.",b:["A cracked panel often still produces power. Test the output before calling it waste; it may suit a smaller load.","Panels are mostly glass and aluminium, with a small amount of silicon, silver, copper and sometimes lead in the solder.","Don’t break or burn panels. Store them flat or upright in a frame, and stack them glass-to-glass with padding.","Remove the aluminium frame and junction box only if you have a buyer for the sorted parts and protective equipment."]},
  fr:{t:"Panneaux solaires en fin de vie",s:"Un panneau dure 20 ans ou plus, mais se casse et se dégrade en chemin.",b:["Un panneau fissuré produit souvent encore de l’électricité. Mesurez sa puissance avant de le déclarer déchet : il peut convenir à une petite charge.","Les panneaux sont surtout du verre et de l’aluminium, avec un peu de silicium, d’argent, de cuivre et parfois du plomb dans la soudure.","Ne cassez ni ne brûlez les panneaux. Stockez-les à plat ou debout dans un cadre, verre contre verre avec un rembourrage.","Ne retirez le cadre et la boîte de jonction que si vous avez un acheteur pour les pièces triées et des équipements de protection."]}},
 {k:"repair",hz:false,
  en:{t:"Repair before you recycle",s:"The cheapest, cleanest option is a product that keeps working.",b:["Common solar faults are a worn battery, a damaged cable or connector, a failed switch or a faulty charge controller. Most are fixable.","Ask suppliers for spare parts and repair manuals before you buy stock, and favour products with replaceable batteries.","Keep a simple log of repairs: what failed, after how long, and what fixed it. It helps you choose better products.","Refurbished units can be resold with a short warranty, which builds trust with customers."]},
  fr:{t:"Réparer avant de recycler",s:"L’option la moins chère et la plus propre : un produit qui continue de fonctionner.",b:["Les pannes courantes du solaire : batterie usée, câble ou connecteur abîmé, interrupteur ou régulateur défaillant. La plupart se réparent.","Demandez pièces détachées et manuels de réparation avant d’acheter, et privilégiez les produits à batterie remplaçable.","Tenez un registre simple : ce qui est tombé en panne, après combien de temps, et ce qui l’a réparé. Cela aide à mieux choisir.","Les produits reconditionnés peuvent être revendus avec une courte garantie, ce qui rassure les clients."]}},
 {k:"business",hz:false,
  en:{t:"Turn e-waste into business",s:"Each step in the chain is a service someone will pay for.",b:["Collection and aggregation: gather small quantities from many shops and households into loads worth moving.","Refurbish and resell, or harvest working parts such as LEDs, panels, cases and controllers.","Test batteries and give healthy cells a second life in lower-demand uses.","Dismantle and sort into copper, aluminium, plastics and boards, then sell sorted fractions to licensed recyclers. Solar distributors often need a take-back partner."]},
  fr:{t:"Faire des e-déchets une activité",s:"Chaque étape de la chaîne est un service rémunérable.",b:["Collecte et regroupement : rassembler de petites quantités venant de nombreuses boutiques et ménages en lots rentables à transporter.","Reconditionner et revendre, ou récupérer les pièces fonctionnelles : LED, panneaux, boîtiers, régulateurs.","Tester les batteries et donner une seconde vie aux cellules en bon état pour des usages moins exigeants.","Démanteler et trier cuivre, aluminium, plastiques et cartes, puis vendre ces fractions triées à des recycleurs agréés. Les distributeurs solaires cherchent souvent un partenaire de reprise."]}},
 {k:"partner",hz:false,
  en:{t:"Choosing a recycler or partner",s:"Your waste is your responsibility until it’s safely handled.",b:["Ask whether they hold a licence or permit from the national environment agency, and ask to see it.","Visit their site if you can. Look for covered storage, a sealed floor for batteries, and protective equipment in use.","Ask where each material goes next, especially lead and lithium batteries. Avoid anyone who burns cables or drains acid on open ground.","Get a receipt or transfer note for every load, with date, quantity and type. Use E-Waste Link reviews to share your experience."]},
  fr:{t:"Choisir un recycleur ou un partenaire",s:"Vos déchets restent votre responsabilité jusqu’à leur traitement sûr.",b:["Demandez s’il détient une autorisation de l’agence nationale de l’environnement, et demandez à la voir.","Visitez le site si possible. Cherchez un stockage couvert, un sol étanche pour les batteries et des équipements de protection utilisés.","Demandez où va chaque matière ensuite, surtout les batteries plomb et lithium. Évitez quiconque brûle des câbles ou vide l’acide à même le sol.","Obtenez un reçu ou un bordereau pour chaque lot : date, quantité et type. Partagez votre expérience grâce aux avis d’E-Waste Link."]}},
 {k:"rules",hz:false,
  en:{t:"Rules and responsibilities",s:"Know who is responsible and what is allowed.",b:["The Basel Convention controls the movement of hazardous waste between countries, and the Bamako Convention bans importing hazardous waste into Africa.","Extended Producer Responsibility (EPR) makes producers and importers responsible for products at end of life. Several countries in the region, including Ghana and Nigeria, have national e-waste rules.","Check with your national environment agency whether you need a licence to collect, store, transport or recycle e-waste.","Keep records of what you receive and where it goes. Partners and funders increasingly ask for them."]},
  fr:{t:"Règles et responsabilités",s:"Sachez qui est responsable et ce qui est autorisé.",b:["La Convention de Bâle encadre les mouvements de déchets dangereux entre pays, et la Convention de Bamako interdit leur importation en Afrique.","La Responsabilité élargie du producteur (REP) rend producteurs et importateurs responsables des produits en fin de vie. Plusieurs pays de la région, dont le Ghana et le Nigeria, ont des règles nationales sur les e-déchets.","Vérifiez auprès de votre agence nationale de l’environnement si une autorisation est nécessaire pour collecter, stocker, transporter ou recycler.","Tenez un registre de ce que vous recevez et de sa destination. Partenaires et bailleurs le demandent de plus en plus."]}}
];
const CHECKLIST = {
 en:["Battery terminals are taped or capped.","Lead-acid batteries stand upright on a non-metal surface.","Storage area is dry, shaded, ventilated and locked.","Damaged or swollen lithium batteries are kept apart, in sand or a metal box.","Gloves, eye protection and baking soda are within reach.","A fire extinguisher or sand bucket is near the store.","Nothing is burned on site, and acid is never poured on the ground.","Every load in and out is written down with date, type and quantity."],
 fr:["Les bornes des batteries sont recouvertes de ruban ou de capuchons.","Les batteries plomb sont debout sur une surface non métallique.","Le local est sec, ombragé, aéré et fermé à clé.","Les batteries lithium abîmées ou gonflées sont isolées, dans du sable ou une boîte métallique.","Gants, lunettes et bicarbonate de soude sont à portée de main.","Un extincteur ou un seau de sable est près du stock.","Rien n’est brûlé sur place, et l’acide n’est jamais versé au sol.","Chaque lot entrant et sortant est noté avec la date, le type et la quantité."]
};
const GLOSSARY = {
 en:[["E-waste (WEEE)","Waste electrical and electronic equipment: any discarded item with a plug, battery or circuit."],["SHS","Solar home system: a panel, battery, controller and appliances sold as a kit."],["EPR","Extended Producer Responsibility: producers and importers pay for or organise end-of-life handling."],["Second life","Reusing a battery or part in a less demanding job after its first use."],["Aggregator","A business that collects small amounts from many sources into larger loads."],["Take-back","A scheme where a seller accepts old products back from customers."],["Basel and Bamako","International agreements that control or ban the movement of hazardous waste."]],
 fr:[["E-déchets (DEEE)","Déchets d’équipements électriques et électroniques : tout objet jeté avec une prise, une batterie ou un circuit."],["Kit solaire (SHS)","Panneau, batterie, régulateur et appareils vendus ensemble."],["REP","Responsabilité élargie du producteur : producteurs et importateurs financent ou organisent la fin de vie."],["Seconde vie","Réutiliser une batterie ou une pièce pour un usage moins exigeant."],["Agrégateur","Entreprise qui regroupe de petites quantités venant de nombreuses sources."],["Reprise","Système où un vendeur reprend les anciens produits de ses clients."],["Bâle et Bamako","Accords internationaux qui encadrent ou interdisent les mouvements de déchets dangereux."]]
};
const QUIZ = [
 {en:{q:"Which part of a solar home system usually fails first?",o:["The panel","The battery","The plastic case"]},fr:{q:"Quelle pièce d’un kit solaire tombe généralement en panne en premier ?",o:["Le panneau","La batterie","Le boîtier en plastique"]},a:1},
 {en:{q:"What should you do with a swollen lithium battery?",o:["Store it alone in sand or a metal box","Pile it with other batteries","Puncture it to release the gas"]},fr:{q:"Que faire d’une batterie lithium gonflée ?",o:["La stocker seule dans du sable ou une boîte métallique","L’empiler avec d’autres batteries","La percer pour libérer le gaz"]},a:0},
 {en:{q:"Why is burning cables to recover copper harmful?",o:["It wastes copper","It releases toxic smoke","It is only harmful in rain"]},fr:{q:"Pourquoi brûler des câbles pour le cuivre est-il nocif ?",o:["Cela gaspille le cuivre","Cela dégage des fumées toxiques","Ce n’est nocif que sous la pluie"]},a:1},
 {en:{q:"Which agreement bans importing hazardous waste into Africa?",o:["The Paris Agreement","The Bamako Convention","The Kyoto Protocol"]},fr:{q:"Quel accord interdit l’importation de déchets dangereux en Afrique ?",o:["L’Accord de Paris","La Convention de Bamako","Le Protocole de Kyoto"]},a:1},
 {en:{q:"What is the best first option for a broken solar lantern?",o:["Throw it away","Check if it can be repaired","Burn it"]},fr:{q:"Quelle est la meilleure première option pour une lampe solaire en panne ?",o:["La jeter","Vérifier si elle est réparable","La brûler"]},a:1},
 {en:{q:"What helps neutralise a small battery acid spill?",o:["Water and soap","Baking soda","Sand only"]},fr:{q:"Qu’est-ce qui neutralise une petite fuite d’acide de batterie ?",o:["De l’eau savonneuse","Du bicarbonate de soude","Du sable seulement"]},a:1},
 {en:{q:"What does EPR stand for?",o:["Extended Producer Responsibility","Electronic Parts Recycling","Energy Price Regulation"]},fr:{q:"Que signifie REP ?",o:["Responsabilité élargie du producteur","Recyclage électronique des pièces","Régulation énergétique des prix"]},a:0},
 {en:{q:"What should you get from a recycler for every load?",o:["Nothing, a handshake is enough","A receipt with date, type and quantity","A photo of the truck"]},fr:{q:"Que devez-vous obtenir d’un recycleur pour chaque lot ?",o:["Rien, une poignée de main suffit","Un reçu avec date, type et quantité","Une photo du camion"]},a:1}
];
const GUIDE_PT = {
 what:{t:"O que são resíduos eletrónicos",s:"Tudo o que tem ficha, bateria ou placa de circuito, depois de deitado fora.",b:["Telemóveis, computadores, televisores e ventoinhas, mas também lanternas solares, kits solares domésticos, painéis, inversores, reguladores e baterias.","O solar fora da rede levou eletricidade a milhões de casas e empresas. Cada produto vendido chega um dia ao fim de vida, por isso o volume de resíduos solares não para de crescer.","A bateria é normalmente a primeira peça a avariar e a parte mais perigosa de um produto solar.","Um objeto só é resíduo quando já ninguém o pode usar. Muitos produtos “mortos” só precisam de uma bateria, um cabo ou um interruptor novos."]},
 hazard:{t:"Porque são perigosos",s:"Materiais valiosos estão lado a lado com materiais tóxicos.",b:["As baterias de chumbo-ácido contêm chumbo e ácido sulfúrico. O ácido derramado queima a pele e contamina o solo e a água.","As baterias de lítio podem incendiar-se ou explodir se forem esmagadas, perfuradas, sobreaquecidas ou postas em curto-circuito.","As placas de circuito têm solda de chumbo e retardadores de chama. Ecrãs e lâmpadas antigos podem conter mercúrio.","Queimar cabos para tirar o cobre liberta fumo tóxico, incluindo dioxinas. Crianças e grávidas são as mais expostas ao chumbo."]},
 store:{t:"Guardar e transportar baterias com segurança",s:"Alguns hábitos evitam a maioria dos incêndios e derrames.",b:["Cubra os terminais com fita ou tampas para que nenhum metal os ponha em curto-circuito.","Mantenha as baterias de chumbo de pé, sobre uma superfície não metálica, num local seco, à sombra e ventilado, longe de casas e crianças.","Separe as baterias de lítio inchadas, com fugas ou danificadas; guarde-as sozinhas em areia ou numa caixa metálica, nunca empilhadas.","Use luvas e óculos de proteção. Tenha bicarbonato de sódio à mão para neutralizar pequenos derrames de ácido. Nunca deite ácido no chão.","No transporte, prenda as baterias de pé para que não tombem, deslizem ou se toquem."]},
 panels:{t:"Painéis solares em fim de vida",s:"Um painel dura 20 anos ou mais, mas parte-se e degrada-se pelo caminho.",b:["Um painel rachado muitas vezes ainda produz energia. Meça a potência antes de o considerar resíduo; pode servir para uma carga menor.","Os painéis são sobretudo vidro e alumínio, com um pouco de silício, prata, cobre e por vezes chumbo na solda.","Não parta nem queime painéis. Guarde-os deitados ou de pé numa estrutura, vidro contra vidro com proteção.","Retire a moldura e a caixa de junção só se tiver comprador para as peças separadas e equipamento de proteção."]},
 repair:{t:"Reparar antes de reciclar",s:"A opção mais barata e limpa é um produto que continua a funcionar.",b:["As avarias solares mais comuns são bateria gasta, cabo ou conector danificado, interruptor ou regulador avariado. A maioria tem arranjo.","Peça peças sobressalentes e manuais de reparação aos fornecedores antes de comprar stock, e prefira produtos com bateria substituível.","Registe as reparações: o que avariou, ao fim de quanto tempo e o que resolveu. Ajuda a escolher melhores produtos.","Os aparelhos recondicionados podem ser revendidos com uma garantia curta, o que dá confiança aos clientes."]},
 business:{t:"Fazer dos resíduos um negócio",s:"Cada etapa da cadeia é um serviço pelo qual alguém paga.",b:["Recolha e agregação: juntar pequenas quantidades de muitas lojas e casas em cargas que compensa transportar.","Recondicionar e revender, ou aproveitar peças que funcionam, como LED, painéis, caixas e reguladores.","Testar baterias e dar uma segunda vida às células em bom estado em usos menos exigentes.","Desmontar e separar cobre, alumínio, plásticos e placas, e vender as frações separadas a recicladores licenciados. Os distribuidores solares procuram muitas vezes um parceiro de retoma."]},
 partner:{t:"Escolher um reciclador ou parceiro",s:"Os seus resíduos são responsabilidade sua até serem tratados com segurança.",b:["Pergunte se tem licença ou autorização da agência nacional do ambiente, e peça para a ver.","Visite as instalações se puder. Procure armazenamento coberto, chão impermeável para baterias e equipamento de proteção em uso.","Pergunte para onde vai cada material, sobretudo as baterias de chumbo e de lítio. Evite quem queima cabos ou despeja ácido no chão.","Peça um recibo ou guia de entrega para cada carga, com data, quantidade e tipo. Use as avaliações do E-Waste Link para partilhar a sua experiência."]},
 rules:{t:"Regras e responsabilidades",s:"Saiba quem é responsável e o que é permitido.",b:["A Convenção de Basileia controla o movimento de resíduos perigosos entre países, e a Convenção de Bamako proíbe a sua importação para África.","A Responsabilidade Alargada do Produtor (RAP) torna produtores e importadores responsáveis pelos produtos em fim de vida. Vários países da região, incluindo o Gana e a Nigéria, têm regras nacionais sobre resíduos eletrónicos.","Confirme junto da agência nacional do ambiente se precisa de licença para recolher, guardar, transportar ou reciclar resíduos eletrónicos.","Registe o que recebe e para onde vai. Parceiros e financiadores pedem-no cada vez mais."]}
};
GUIDES.forEach(g => { g.pt = GUIDE_PT[g.k]; });
CHECKLIST.pt = ["Os terminais das baterias estão cobertos com fita ou tampas.","As baterias de chumbo estão de pé sobre uma superfície não metálica.","O local é seco, à sombra, ventilado e fechado à chave.","As baterias de lítio danificadas ou inchadas estão separadas, em areia ou numa caixa metálica.","Luvas, óculos de proteção e bicarbonato de sódio estão à mão.","Há um extintor ou um balde de areia perto do armazém.","Nada é queimado no local e o ácido nunca é deitado no chão.","Cada carga que entra e sai é registada com data, tipo e quantidade."];
GLOSSARY.pt = [["Resíduos eletrónicos (REEE)","Resíduos de equipamentos elétricos e eletrónicos: qualquer objeto deitado fora com ficha, bateria ou circuito."],["Kit solar (SHS)","Painel, bateria, regulador e aparelhos vendidos em conjunto."],["RAP","Responsabilidade Alargada do Produtor: produtores e importadores pagam ou organizam o tratamento em fim de vida."],["Segunda vida","Reutilizar uma bateria ou peça numa função menos exigente depois do primeiro uso."],["Agregador","Empresa que junta pequenas quantidades de muitas origens em cargas maiores."],["Retoma","Sistema em que o vendedor aceita de volta os produtos antigos dos clientes."],["Basileia e Bamako","Acordos internacionais que controlam ou proíbem o movimento de resíduos perigosos."]];
const QUIZ_PT = [
 {q:"Que peça de um kit solar costuma avariar primeiro?",o:["O painel","A bateria","A caixa de plástico"]},
 {q:"O que deve fazer com uma bateria de lítio inchada?",o:["Guardá-la sozinha em areia ou numa caixa metálica","Empilhá-la com outras baterias","Furá-la para libertar o gás"]},
 {q:"Porque é prejudicial queimar cabos para tirar o cobre?",o:["Desperdiça cobre","Liberta fumo tóxico","Só é prejudicial com chuva"]},
 {q:"Que acordo proíbe a importação de resíduos perigosos para África?",o:["O Acordo de Paris","A Convenção de Bamako","O Protocolo de Quioto"]},
 {q:"Qual é a melhor primeira opção para uma lanterna solar avariada?",o:["Deitá-la fora","Ver se pode ser reparada","Queimá-la"]},
 {q:"O que ajuda a neutralizar um pequeno derrame de ácido de bateria?",o:["Água com sabão","Bicarbonato de sódio","Só areia"]},
 {q:"O que significa RAP?",o:["Responsabilidade Alargada do Produtor","Reciclagem Automática de Peças","Regulação Ambiental de Preços"]},
 {q:"O que deve receber de um reciclador por cada carga?",o:["Nada, um aperto de mão chega","Um recibo com data, tipo e quantidade","Uma foto do camião"]}
];
QUIZ.forEach((q, i) => { q.pt = QUIZ_PT[i]; });
/* ---- metadata + in-depth sections for the original 8 guides ---- */
const GUIDE_META = {
 what:{cat:"basics",lvl:1,min:3,res:["gem","gesp","gogla_tk"]},
 hazard:{cat:"safety",lvl:1,min:4,res:["gem","gsdrc"]},
 store:{cat:"safety",lvl:1,min:4,res:["gogla_tk","esmap"]},
 panels:{cat:"technical",lvl:2,min:4,res:["gogla_tk","esmap"]},
 repair:{cat:"business",lvl:1,min:4,res:["gogla_bp","esmap"]},
 business:{cat:"business",lvl:2,min:5,res:["gogla_bp","gogla_res","dfid"]},
 partner:{cat:"business",lvl:2,min:4,res:["gogla_res","nesrea_cc"]},
 rules:{cat:"policy",lvl:2,min:5,res:["basel","bamako","gsma_map","leap"]}
};
const GUIDE_DEEP = {
 what:{
  en:{d:["E-waste is usually grouped into categories such as temperature exchange equipment (fridges), screens, lamps, large equipment, small equipment, small IT and telecoms, and solar panels. Batteries are often handled as a separate stream because of their specific hazards and value.","For off-grid solar, the main end-of-life items are batteries (lead-acid and lithium), panels, charge controllers, lamps and the appliances powered by the system, such as fans, TVs and radios. Pay-as-you-go products also include electronic locking and metering parts.","Most e-waste in West and Central Africa comes from domestic use of new and second-hand equipment, not only from imports of waste. That means every distributor, retailer and repair shop is part of the solution."],a:["List the types of electronic products your business sells, uses or receives.","Estimate how many of each reach end of life every year.","Separate batteries from other e-waste at your premises."]},
  fr:{d:["Les e-déchets sont généralement classés en catégories : équipements d’échange de température (réfrigérateurs), écrans, lampes, gros équipements, petits équipements, petits équipements informatiques et télécoms, et panneaux solaires. Les batteries sont souvent traitées à part en raison de leurs dangers et de leur valeur.","Pour le solaire hors réseau, les principaux articles en fin de vie sont les batteries (plomb et lithium), les panneaux, les régulateurs, les lampes et les appareils alimentés par le système : ventilateurs, téléviseurs, radios. Les produits en paiement à l’usage comprennent aussi des pièces électroniques de verrouillage et de comptage.","La plupart des e-déchets en Afrique de l’Ouest et du Centre proviennent de l’usage local d’équipements neufs et d’occasion, pas seulement d’importations de déchets. Chaque distributeur, commerçant et réparateur fait donc partie de la solution."],a:["Listez les types de produits électroniques que votre entreprise vend, utilise ou reçoit.","Estimez combien arrivent en fin de vie chaque année.","Séparez les batteries des autres e-déchets dans vos locaux."]},
  pt:{d:["Os resíduos eletrónicos costumam ser agrupados em categorias: equipamentos de troca de temperatura (frigoríficos), ecrãs, lâmpadas, equipamentos grandes, equipamentos pequenos, pequenos equipamentos informáticos e de telecomunicações, e painéis solares. As baterias são muitas vezes tratadas à parte pelos seus perigos e valor específicos.","No solar fora da rede, os principais artigos em fim de vida são baterias (chumbo e lítio), painéis, reguladores, lâmpadas e os aparelhos alimentados pelo sistema, como ventoinhas, televisores e rádios. Os produtos pré-pagos incluem ainda peças eletrónicas de bloqueio e contagem.","A maior parte dos resíduos eletrónicos na África Ocidental e Central vem do uso local de equipamentos novos e usados, e não só de importações de resíduos. Por isso, cada distribuidor, comerciante e oficina de reparação faz parte da solução."],a:["Liste os tipos de produtos eletrónicos que a sua empresa vende, usa ou recebe.","Estime quantos chegam ao fim de vida por ano.","Separe as baterias dos outros resíduos eletrónicos nas suas instalações."]}},
 hazard:{
  en:{d:["Exposure happens in three main ways: breathing smoke and dust, touching contaminated surfaces and then eating, and drinking water or eating food grown in contaminated soil. Informal burning and acid draining create the highest exposure.","Lead is the best-known risk. Even low levels can harm children’s brain development, so storage and dismantling should never happen in or next to homes, schools or markets.","Hazards are manageable: most risk comes from a few practices that are easy to stop, such as burning cables, breaking lamps and screens, and opening battery cases."],a:["Stop all open burning on your site and tell suppliers you will not accept burnt material.","Keep children away from storage and work areas at all times.","Provide a hand-washing point and ban eating in work areas."]},
  fr:{d:["L’exposition se fait de trois façons : en respirant fumées et poussières, en touchant des surfaces contaminées puis en mangeant, et en buvant de l’eau ou en consommant des aliments cultivés sur un sol pollué. Le brûlage informel et la vidange de l’acide créent les expositions les plus fortes.","Le plomb est le risque le plus connu. Même à faible dose, il peut nuire au développement du cerveau des enfants : le stockage et le démantèlement ne doivent jamais se faire dans ou à côté d’habitations, d’écoles ou de marchés.","Ces dangers sont maîtrisables : l’essentiel du risque vient de quelques pratiques faciles à arrêter, comme brûler des câbles, casser lampes et écrans, ou ouvrir les boîtiers de batteries."],a:["Arrêtez tout brûlage à l’air libre sur votre site et refusez les matériaux brûlés.","Tenez les enfants à l’écart des zones de stockage et de travail.","Installez un point de lavage des mains et interdisez de manger sur les zones de travail."]},
  pt:{d:["A exposição dá-se de três formas principais: respirar fumo e poeira, tocar em superfícies contaminadas e depois comer, e beber água ou comer alimentos cultivados em solo contaminado. A queima informal e o despejo de ácido causam a maior exposição.","O chumbo é o risco mais conhecido. Mesmo em doses baixas pode prejudicar o desenvolvimento cerebral das crianças, por isso o armazenamento e a desmontagem nunca devem acontecer dentro ou junto de casas, escolas ou mercados.","Os perigos são controláveis: a maior parte do risco vem de poucas práticas fáceis de parar, como queimar cabos, partir lâmpadas e ecrãs, e abrir caixas de baterias."],a:["Acabe com qualquer queima a céu aberto no seu local e recuse material queimado.","Mantenha as crianças sempre longe das zonas de armazenamento e trabalho.","Instale um ponto de lavagem das mãos e proíba comer nas zonas de trabalho."]}},
 store:{
  en:{d:["Plan your store around the worst day: a battery leak or a small fire. A concrete floor with a lip or a tray under lead-acid batteries contains spills. A clear path to the door and a sand bucket let staff act fast.","Lithium cells are most dangerous when damaged or fully charged. Discharge them safely if you can, keep them cool and never store them in direct sun or in a closed vehicle.","Label containers clearly, for example lead-acid, lithium, damaged lithium and small batteries, so anyone can sort correctly without opening anything."],a:["Mark a dedicated, signed battery storage area.","Put secondary containment (a tray or bunded floor) under lead-acid batteries.","Check the store weekly for swelling, leaks or heat, and record what you find."]},
  fr:{d:["Concevez votre stockage pour le pire jour : une fuite de batterie ou un petit incendie. Un sol en béton avec rebord ou un bac sous les batteries plomb contient les fuites. Un passage dégagé vers la porte et un seau de sable permettent d’agir vite.","Les cellules lithium sont plus dangereuses lorsqu’elles sont abîmées ou pleinement chargées. Déchargez-les en sécurité si possible, gardez-les au frais et jamais en plein soleil ni dans un véhicule fermé.","Étiquetez clairement les contenants, par exemple plomb, lithium, lithium abîmé et petites piles, pour que chacun trie correctement sans rien ouvrir."],a:["Délimitez et signalez une zone de stockage dédiée aux batteries.","Placez une rétention (bac ou sol à rebord) sous les batteries plomb.","Inspectez chaque semaine gonflements, fuites ou chaleur, et notez vos observations."]},
  pt:{d:["Planeie o armazém para o pior dia: uma fuga de bateria ou um pequeno incêndio. Um chão de betão com rebordo ou um tabuleiro sob as baterias de chumbo contém derrames. Um caminho livre até à porta e um balde de areia permitem agir depressa.","As células de lítio são mais perigosas quando danificadas ou totalmente carregadas. Descarregue-as com segurança se puder, mantenha-as frescas e nunca ao sol direto nem num veículo fechado.","Rotule bem os recipientes, por exemplo chumbo, lítio, lítio danificado e pilhas pequenas, para que qualquer pessoa separe corretamente sem abrir nada."],a:["Marque e sinalize uma zona própria para baterias.","Coloque contenção secundária (tabuleiro ou chão com rebordo) sob as baterias de chumbo.","Verifique semanalmente inchaços, fugas ou calor, e registe o que encontrar."]}},
 panels:{
  en:{d:["Panels lose a little output each year, often under 1% for good-quality modules, so many retired panels still work. Second-hand panels can serve smaller loads such as phone charging, lighting or water pumping, if tested and sold honestly.","Broken glass is the main handling risk. Tape over cracked panels, carry them with gloves and never stand on them.","Specialist panel recycling is still rare in the region. Until it is available, safe storage and resale for reuse are the best options, rather than breaking panels to recover small amounts of metal."],a:["Test output with a multimeter in full sun and label each panel with the result.","Store panels upright or flat with padding between them.","Ask your distributor or importer whether they offer take-back for panels."]},
  fr:{d:["Un panneau perd un peu de rendement chaque année, souvent moins de 1 % pour un module de qualité ; beaucoup de panneaux retirés fonctionnent donc encore. Testés et vendus honnêtement, ils peuvent servir pour de petites charges : recharge de téléphones, éclairage ou pompage.","Le verre cassé est le principal risque. Recouvrez de ruban les panneaux fissurés, portez-les avec des gants et ne marchez jamais dessus.","Le recyclage spécialisé des panneaux reste rare dans la région. En attendant, mieux vaut un stockage sûr et la revente pour réemploi que de casser les panneaux pour récupérer un peu de métal."],a:["Mesurez la production au multimètre en plein soleil et étiquetez chaque panneau.","Stockez les panneaux debout ou à plat, avec un rembourrage entre eux.","Demandez à votre distributeur ou importateur s’il reprend les panneaux."]},
  pt:{d:["Os painéis perdem um pouco de potência por ano, muitas vezes menos de 1% nos módulos de boa qualidade, por isso muitos painéis retirados ainda funcionam. Testados e vendidos com honestidade, servem cargas menores como carregar telemóveis, iluminação ou bombagem de água.","O vidro partido é o principal risco. Cubra com fita os painéis rachados, transporte-os com luvas e nunca os pise.","A reciclagem especializada de painéis ainda é rara na região. Até existir, o armazenamento seguro e a revenda para reutilização são melhores do que partir painéis para tirar pouco metal."],a:["Meça a potência com um multímetro ao sol e rotule cada painel com o resultado.","Guarde os painéis de pé ou deitados, com proteção entre eles.","Pergunte ao distribuidor ou importador se faz retoma de painéis."]}},
 repair:{
  en:{d:["Repair keeps value in the local economy and costs customers less than a new product. Many solar companies now design products with replaceable batteries and standard connectors, which makes repair easier for independent technicians.","Good repair needs three things: diagnosis tools (a multimeter and a battery tester), a parts supply, and records. Keep a small stock of the parts that fail most often.","Be clear with customers about what was repaired and what was not, and keep the old parts for proper disposal rather than throwing them away."],a:["Buy a multimeter and learn basic voltage and continuity tests.","Keep a repair log with fault, fix, parts and time spent.","Send replaced batteries and boards to a proper collector, not the bin."]},
  fr:{d:["La réparation garde la valeur dans l’économie locale et coûte moins cher au client qu’un produit neuf. Beaucoup d’entreprises solaires conçoivent désormais des produits à batterie remplaçable et à connecteurs standard, ce qui facilite le travail des techniciens indépendants.","Une bonne réparation exige trois choses : des outils de diagnostic (multimètre et testeur de batterie), un approvisionnement en pièces, et des registres. Gardez un petit stock des pièces qui lâchent le plus souvent.","Soyez clair avec le client sur ce qui a été réparé ou non, et conservez les pièces usagées pour une élimination correcte au lieu de les jeter."],a:["Achetez un multimètre et apprenez les tests de base de tension et de continuité.","Tenez un registre : panne, réparation, pièces, temps passé.","Confiez batteries et cartes remplacées à un collecteur, pas à la poubelle."]},
  pt:{d:["A reparação mantém o valor na economia local e custa menos ao cliente do que um produto novo. Muitas empresas solares já desenham produtos com bateria substituível e conectores padrão, o que facilita o trabalho dos técnicos independentes.","Uma boa reparação precisa de três coisas: ferramentas de diagnóstico (multímetro e testador de baterias), fornecimento de peças e registos. Tenha um pequeno stock das peças que mais avariam.","Seja claro com o cliente sobre o que foi ou não reparado, e guarde as peças velhas para eliminação correta em vez de as deitar fora."],a:["Compre um multímetro e aprenda testes básicos de tensão e continuidade.","Mantenha um registo: avaria, reparação, peças, tempo gasto.","Entregue baterias e placas substituídas a um coletor, não ao lixo."]}},
 business:{
  en:{d:["Value is uneven: lead-acid batteries, copper cable and some circuit boards usually have a positive value, while lithium batteries, plastics and CRT glass often cost money to treat properly. Successful businesses combine streams so the valuable ones pay for the rest.","Contracts with solar distributors, telecom operators, banks and NGOs can provide steady volumes and a service fee, which is more reliable than buying from the street.","Record keeping is a selling point. Buyers, regulators and funders want to know quantities, origins and destinations."],a:["Price each material stream you handle, including disposal costs.","Approach one distributor or institution with a written collection offer.","Keep a simple ledger of every load in and out."]},
  fr:{d:["La valeur est inégale : batteries plomb, câbles en cuivre et certaines cartes ont souvent une valeur positive, tandis que batteries lithium, plastiques et verre de tube cathodique coûtent souvent à traiter correctement. Les entreprises qui réussissent combinent les flux pour que les plus rentables financent les autres.","Des contrats avec distributeurs solaires, opérateurs télécoms, banques et ONG apportent des volumes réguliers et des frais de service, plus fiables que l’achat dans la rue.","La tenue de registres est un argument commercial. Acheteurs, régulateurs et bailleurs veulent connaître quantités, origines et destinations."],a:["Chiffrez chaque flux de matière, coûts d’élimination compris.","Proposez par écrit une offre de collecte à un distributeur ou une institution.","Tenez un registre simple de chaque lot entrant et sortant."]},
  pt:{d:["O valor é desigual: baterias de chumbo, cabo de cobre e algumas placas têm normalmente valor positivo, enquanto baterias de lítio, plásticos e vidro de tubos catódicos costumam custar dinheiro a tratar bem. As empresas de sucesso combinam fluxos para que os valiosos paguem os restantes.","Contratos com distribuidores solares, operadoras de telecomunicações, bancos e ONG podem trazer volumes regulares e uma taxa de serviço, mais fiáveis do que comprar na rua.","O registo é um argumento de venda. Compradores, reguladores e financiadores querem saber quantidades, origens e destinos."],a:["Calcule o valor de cada fluxo de material, incluindo custos de eliminação.","Apresente por escrito uma proposta de recolha a um distribuidor ou instituição.","Mantenha um registo simples de cada carga que entra e sai."]}},
 partner:{
  en:{d:["Due diligence protects you legally and commercially: if a partner dumps your waste, your name may still be on the paperwork. Visit, ask questions and keep evidence.","Useful questions include: Which permits do you hold? Where do batteries and boards go after you? Can you give me a certificate of treatment? Who insures your site?","Start with a small trial load, check the paperwork you receive, and only then commit larger volumes."],a:["Write a one-page partner checklist and use it for every new partner.","Ask for and file a copy of each partner’s permit.","Send a trial load first and review the documents before scaling."]},
  fr:{d:["La vérification préalable vous protège juridiquement et commercialement : si un partenaire déverse vos déchets, votre nom peut figurer sur les documents. Visitez, posez des questions, gardez des preuves.","Questions utiles : quelles autorisations détenez-vous ? Où vont batteries et cartes après vous ? Pouvez-vous fournir un certificat de traitement ? Qui assure votre site ?","Commencez par un petit lot d’essai, vérifiez les documents reçus, puis seulement engagez des volumes plus importants."],a:["Rédigez une fiche de contrôle d’une page pour chaque nouveau partenaire.","Demandez et archivez une copie de l’autorisation de chaque partenaire.","Envoyez d’abord un lot d’essai et examinez les documents avant d’augmenter."]},
  pt:{d:["A diligência prévia protege-o legal e comercialmente: se um parceiro despejar os seus resíduos, o seu nome pode estar nos documentos. Visite, pergunte e guarde provas.","Perguntas úteis: que licenças tem? Para onde vão as baterias e placas depois de si? Pode dar um certificado de tratamento? Quem faz o seguro das instalações?","Comece por uma pequena carga de teste, verifique os documentos recebidos e só depois comprometa volumes maiores."],a:["Escreva uma lista de verificação de uma página para cada novo parceiro.","Peça e arquive uma cópia da licença de cada parceiro.","Envie primeiro uma carga de teste e reveja os documentos antes de aumentar."]}},
 rules:{
  en:{d:["Rules exist at three levels: international treaties (Basel, and the Bamako Convention for Africa), national laws and decrees, and local permits from municipalities or states. All three can apply to the same activity.","Where a country has no dedicated e-waste regulation, general environmental, waste and hazardous-waste laws still apply, and so do the treaties it has joined. Lead-acid batteries are hazardous waste almost everywhere.","Rules change. Check the country profiles in this app, then confirm with the national environment authority before you start collecting, storing, transporting or exporting."],a:["Open the country profile for each country you operate in.","Contact the national environment authority and ask which permit applies to you.","Keep copies of permits and transport documents for at least five years."]},
  fr:{d:["Les règles existent à trois niveaux : traités internationaux (Bâle, et la Convention de Bamako pour l’Afrique), lois et décrets nationaux, et autorisations locales des communes ou des États. Les trois peuvent s’appliquer à la même activité.","Lorsqu’un pays n’a pas de réglementation spécifique aux e-déchets, les lois générales sur l’environnement, les déchets et les déchets dangereux s’appliquent, ainsi que les traités qu’il a ratifiés. Les batteries plomb sont des déchets dangereux presque partout.","Les règles évoluent. Consultez les fiches pays de l’application, puis confirmez auprès de l’autorité nationale de l’environnement avant de collecter, stocker, transporter ou exporter."],a:["Ouvrez la fiche de chaque pays où vous travaillez.","Contactez l’autorité nationale de l’environnement pour savoir quelle autorisation s’applique.","Conservez autorisations et documents de transport au moins cinq ans."]},
  pt:{d:["As regras existem a três níveis: tratados internacionais (Basileia e, em África, a Convenção de Bamako), leis e decretos nacionais, e licenças locais de municípios ou estados. Os três podem aplicar-se à mesma atividade.","Quando um país não tem regulamentação própria para resíduos eletrónicos, aplicam-se as leis gerais de ambiente, resíduos e resíduos perigosos, bem como os tratados de que é parte. As baterias de chumbo são resíduos perigosos em quase todo o lado.","As regras mudam. Consulte as fichas de país nesta app e confirme com a autoridade nacional do ambiente antes de recolher, armazenar, transportar ou exportar."],a:["Abra a ficha de cada país onde trabalha.","Contacte a autoridade nacional do ambiente e pergunte que licença se aplica.","Guarde licenças e documentos de transporte durante pelo menos cinco anos."]}}
};
const NEW_GUIDES = [
 {k:"batteries",hz:false,cat:"technical",lvl:2,min:6,res:["gogla_tk","esmap"],
  en:{t:"Battery chemistries and second life",s:"Know what you are holding before you test, reuse or sell it.",b:["Lead-acid batteries are heavy, cheap and widely recycled for their lead. They are hazardous because of lead and acid.","Lithium iron phosphate (LFP) cells are common in newer solar products. They are more thermally stable than other lithium types but still need care.","Lithium nickel manganese cobalt (NMC) and similar cells store more energy for their size and are more likely to overheat if damaged.","Small nickel-metal hydride and alkaline cells appear in older lanterns and remotes."],d:["Read the label first: chemistry, voltage and capacity are usually printed on the cell or pack. If there is no label, treat the battery as lithium until proven otherwise.","For second life, measure state of health: charge fully, discharge at a known load and compare the energy delivered with the rated capacity. Many repurposers only reuse cells that keep a large share of their original capacity, often around 70 to 80 percent.","Repurposed packs need a battery management system, a fuse and a proper enclosure. Sell them with honest labels showing tested capacity and the chemistry."],a:["Sort incoming batteries into lead-acid, LFP, other lithium and small cells.","Buy or borrow a battery tester before offering second-life products.","Never mix cells of different chemistry or age in one pack."]},
  fr:{t:"Chimies de batteries et seconde vie",s:"Sachez ce que vous avez en main avant de tester, réutiliser ou vendre.",b:["Les batteries plomb-acide sont lourdes, bon marché et largement recyclées pour leur plomb. Elles sont dangereuses à cause du plomb et de l’acide.","Les cellules lithium fer phosphate (LFP) sont courantes dans les produits solaires récents. Elles sont plus stables thermiquement que les autres lithium mais demandent quand même des précautions.","Les cellules lithium nickel manganèse cobalt (NMC) et similaires stockent plus d’énergie pour leur taille et risquent davantage de surchauffer si elles sont abîmées.","De petites piles nickel-métal hydrure et alcalines équipent les anciennes lampes et télécommandes."],d:["Lisez d’abord l’étiquette : chimie, tension et capacité sont généralement imprimées sur la cellule ou le bloc. Sans étiquette, traitez la batterie comme du lithium jusqu’à preuve du contraire.","Pour une seconde vie, mesurez l’état de santé : chargez complètement, déchargez avec une charge connue et comparez l’énergie fournie à la capacité nominale. Beaucoup de reconditionneurs ne réutilisent que des cellules ayant gardé une grande part de leur capacité, souvent autour de 70 à 80 %.","Les blocs reconditionnés ont besoin d’un système de gestion de batterie, d’un fusible et d’un boîtier adapté. Vendez-les avec une étiquette honnête indiquant la capacité testée et la chimie."],a:["Triez les batteries reçues : plomb, LFP, autres lithium et petites piles.","Procurez-vous un testeur de batterie avant de proposer des produits de seconde vie.","Ne mélangez jamais des cellules de chimie ou d’âge différents dans un même bloc."]},
  pt:{t:"Químicas de baterias e segunda vida",s:"Saiba o que tem na mão antes de testar, reutilizar ou vender.",b:["As baterias de chumbo-ácido são pesadas, baratas e muito recicladas pelo chumbo. São perigosas por causa do chumbo e do ácido.","As células de lítio ferro fosfato (LFP) são comuns nos produtos solares mais recentes. São termicamente mais estáveis do que outros tipos de lítio, mas exigem cuidado.","As células de lítio níquel manganês cobalto (NMC) e semelhantes guardam mais energia para o seu tamanho e sobreaquecem mais facilmente se danificadas.","Pequenas pilhas de níquel-hidreto metálico e alcalinas aparecem em lanternas antigas e comandos."],d:["Leia primeiro o rótulo: química, tensão e capacidade costumam estar impressas na célula ou no bloco. Sem rótulo, trate a bateria como lítio até prova em contrário.","Para segunda vida, meça o estado de saúde: carregue totalmente, descarregue com uma carga conhecida e compare a energia entregue com a capacidade nominal. Muitos recondicionadores só reutilizam células que mantêm grande parte da capacidade original, muitas vezes cerca de 70 a 80%.","Os blocos recondicionados precisam de sistema de gestão de bateria, fusível e caixa adequada. Venda-os com rótulo honesto com a capacidade testada e a química."],a:["Separe as baterias recebidas em chumbo, LFP, outro lítio e pilhas pequenas.","Arranje um testador de baterias antes de oferecer produtos de segunda vida.","Nunca misture células de química ou idade diferentes no mesmo bloco."]}},
 {k:"collect",hz:false,cat:"business",lvl:2,min:5,res:["gogla_bp","esmap","nesrea_cc"],
  en:{t:"Setting up a collection point",s:"A good collection point is easy to find, safe and well recorded.",b:["Choose a visible, accessible place such as a shop, market office or distributor branch.","Provide separate, labelled containers for batteries, small electronics, cables and lamps.","Agree in advance who empties the point, how often, and where the material goes.","Tell people why to bring items, and consider a small incentive such as a discount or airtime."],d:["Many collection programmes fail because nobody knows the point exists or nobody empties it. Publicise it on WhatsApp, radio and with posters, and set a fixed collection day with your recycler.","Incentives work best when they are simple and immediate. Common options are a discount on a new product, mobile airtime or a small cash payment per kilogram for batteries.","Check local permit needs: in some countries, storing hazardous waste such as batteries above a certain quantity requires a licence."],a:["Pick one location and agree an emptying schedule with a recycler.","Print labels and a simple poster in local languages.","Record every drop-off: date, type, weight or count."]},
  fr:{t:"Créer un point de collecte",s:"Un bon point de collecte est facile à trouver, sûr et bien tenu.",b:["Choisissez un lieu visible et accessible : boutique, bureau de marché ou agence d’un distributeur.","Prévoyez des contenants séparés et étiquetés pour batteries, petits appareils, câbles et lampes.","Convenez à l’avance de qui vide le point, à quelle fréquence et où vont les matériaux.","Expliquez pourquoi apporter les objets et envisagez une petite incitation : remise ou crédit téléphonique."],d:["Beaucoup de programmes de collecte échouent parce que personne ne connaît le point ou que personne ne le vide. Faites-le connaître par WhatsApp, la radio et des affiches, et fixez un jour de ramassage avec votre recycleur.","Les incitations marchent mieux quand elles sont simples et immédiates : remise sur un produit neuf, crédit téléphonique ou petit paiement au kilo pour les batteries.","Vérifiez les autorisations locales : dans certains pays, stocker des déchets dangereux comme les batteries au-delà d’une certaine quantité exige une licence."],a:["Choisissez un lieu et fixez un calendrier de ramassage avec un recycleur.","Imprimez des étiquettes et une affiche simple dans les langues locales.","Notez chaque dépôt : date, type, poids ou nombre."]},
  pt:{t:"Criar um ponto de recolha",s:"Um bom ponto de recolha é fácil de encontrar, seguro e bem registado.",b:["Escolha um local visível e acessível, como uma loja, escritório de mercado ou filial de distribuidor.","Tenha recipientes separados e rotulados para baterias, pequenos aparelhos, cabos e lâmpadas.","Combine antes quem esvazia o ponto, com que frequência e para onde vai o material.","Explique porque devem trazer os artigos e pense num pequeno incentivo, como desconto ou saldo de telemóvel."],d:["Muitos programas de recolha falham porque ninguém sabe que o ponto existe ou ninguém o esvazia. Divulgue no WhatsApp, na rádio e com cartazes, e marque um dia fixo de recolha com o reciclador.","Os incentivos funcionam melhor quando são simples e imediatos: desconto num produto novo, saldo de telemóvel ou um pequeno pagamento por quilo de baterias.","Verifique as licenças locais: em alguns países, guardar resíduos perigosos como baterias acima de certa quantidade exige licença."],a:["Escolha um local e combine um calendário de recolha com um reciclador.","Imprima rótulos e um cartaz simples nas línguas locais.","Registe cada entrega: data, tipo, peso ou quantidade."]}},
 {k:"ppe",hz:true,cat:"safety",lvl:1,min:4,res:["esmap","gogla_tk"],
  en:{t:"Worker health and safety",s:"Protect the people who handle e-waste every day.",b:["Basic kit: chemical-resistant gloves, safety glasses, a dust mask rated FFP2 or N95 for dismantling, closed shoes and work clothes.","Work in a ventilated, shaded area, away from homes, with a clean area for breaks.","Wash hands and face before eating, drinking or smoking, and change clothes before going home.","Keep a first-aid kit and plenty of clean water on site."],d:["If battery acid touches skin or eyes, rinse immediately with plenty of clean running water for at least 15 minutes and seek medical help. Do not try to neutralise acid in the eyes.","Dust from dismantling can carry lead and other metals. Sweep with damp methods or a vacuum, never with dry brushing that raises dust.","Pregnant women and children should not work with lead-acid batteries or circuit boards. Offer alternative tasks."],a:["Give every worker gloves, glasses and a mask, and check they are used.","Put up a sign showing first-aid steps for acid splashes.","Hold a short safety talk every month and record who attended."]},
  fr:{t:"Santé et sécurité des travailleurs",s:"Protégez les personnes qui manipulent les e-déchets chaque jour.",b:["Équipement de base : gants résistants aux produits chimiques, lunettes de sécurité, masque anti-poussière FFP2 ou N95 pour le démantèlement, chaussures fermées et vêtements de travail.","Travaillez dans un lieu aéré et ombragé, loin des habitations, avec un espace propre pour les pauses.","Lavez-vous les mains et le visage avant de manger, boire ou fumer, et changez de vêtements avant de rentrer.","Gardez une trousse de secours et beaucoup d’eau propre sur place."],d:["Si l’acide de batterie touche la peau ou les yeux, rincez immédiatement à grande eau propre pendant au moins 15 minutes et consultez un médecin. N’essayez pas de neutraliser l’acide dans les yeux.","La poussière de démantèlement peut contenir du plomb et d’autres métaux. Nettoyez à l’humide ou à l’aspirateur, jamais en balayant à sec.","Les femmes enceintes et les enfants ne doivent pas manipuler de batteries plomb ni de cartes électroniques. Proposez d’autres tâches."],a:["Fournissez gants, lunettes et masque à chaque travailleur et vérifiez leur usage.","Affichez les gestes de premiers secours en cas de projection d’acide.","Faites un court point sécurité chaque mois et notez les présents."]},
  pt:{t:"Saúde e segurança no trabalho",s:"Proteja quem manuseia resíduos eletrónicos todos os dias.",b:["Equipamento básico: luvas resistentes a químicos, óculos de proteção, máscara contra poeiras FFP2 ou N95 para desmontagem, sapatos fechados e roupa de trabalho.","Trabalhe num local ventilado e à sombra, longe de casas, com um espaço limpo para as pausas.","Lave as mãos e a cara antes de comer, beber ou fumar, e troque de roupa antes de ir para casa.","Tenha uma caixa de primeiros socorros e muita água limpa no local."],d:["Se o ácido da bateria tocar na pele ou nos olhos, lave de imediato com muita água corrente limpa durante pelo menos 15 minutos e procure ajuda médica. Não tente neutralizar ácido nos olhos.","A poeira da desmontagem pode conter chumbo e outros metais. Limpe com métodos húmidos ou aspirador, nunca a varrer a seco.","Grávidas e crianças não devem trabalhar com baterias de chumbo nem placas de circuito. Ofereça outras tarefas."],a:["Dê luvas, óculos e máscara a cada trabalhador e confirme que são usados.","Afixe os passos de primeiros socorros para salpicos de ácido.","Faça uma curta conversa de segurança por mês e registe quem participou."]}},
 {k:"data",hz:false,cat:"technical",lvl:1,min:3,res:["itu_learn"],
  en:{t:"Wiping data before reuse",s:"Old phones and computers can hold customers’ private data.",b:["A factory reset clears most phones, but encrypt the device first if the option exists, then reset.","For computers, use a disk-wiping tool or remove and destroy the hard drive.","Remove SIM and memory cards from every phone you receive.","Tell customers how their data was removed; it builds trust."],d:["Data left on devices is a real risk for businesses, banks and NGOs that donate or sell old equipment. Offering certified data removal is a service institutions will pay for.","Physical destruction means drilling or crushing the storage chip or drive. Keep a log with the device serial number, method and date.","Never copy, view or keep customer data. Make this a written rule for all staff."],a:["Write a two-step data wiping procedure for phones and computers.","Keep a destruction log for every storage device.","Offer data-wiping certificates to institutional clients."]},
  fr:{t:"Effacer les données avant réemploi",s:"Les vieux téléphones et ordinateurs peuvent contenir des données privées.",b:["Une réinitialisation d’usine efface la plupart des téléphones, mais chiffrez d’abord l’appareil si l’option existe, puis réinitialisez.","Pour les ordinateurs, utilisez un outil d’effacement de disque ou retirez et détruisez le disque dur.","Retirez cartes SIM et cartes mémoire de chaque téléphone reçu.","Expliquez au client comment ses données ont été effacées : cela crée la confiance."],d:["Les données laissées sur les appareils sont un vrai risque pour les entreprises, banques et ONG qui donnent ou vendent leur matériel. Proposer un effacement certifié est un service que les institutions paient.","La destruction physique consiste à percer ou broyer la puce ou le disque de stockage. Tenez un registre avec le numéro de série, la méthode et la date.","Ne copiez, ne consultez et ne gardez jamais de données de clients. Faites-en une règle écrite pour tout le personnel."],a:["Rédigez une procédure d’effacement en deux étapes pour téléphones et ordinateurs.","Tenez un registre de destruction pour chaque support de stockage.","Proposez des certificats d’effacement aux clients institutionnels."]},
  pt:{t:"Apagar dados antes da reutilização",s:"Telemóveis e computadores antigos podem guardar dados privados.",b:["A reposição de fábrica apaga a maioria dos telemóveis, mas encripte primeiro o aparelho se houver essa opção e só depois reponha.","Nos computadores, use uma ferramenta de apagamento de disco ou retire e destrua o disco.","Retire os cartões SIM e de memória de cada telemóvel recebido.","Explique ao cliente como os dados foram apagados; isso cria confiança."],d:["Os dados deixados nos aparelhos são um risco real para empresas, bancos e ONG que doam ou vendem equipamento antigo. Oferecer apagamento certificado é um serviço pelo qual as instituições pagam.","A destruição física consiste em furar ou esmagar o chip ou disco de armazenamento. Mantenha um registo com o número de série, o método e a data.","Nunca copie, veja ou guarde dados de clientes. Torne isto uma regra escrita para toda a equipa."],a:["Escreva um procedimento de apagamento em dois passos para telemóveis e computadores.","Mantenha um registo de destruição de cada suporte de armazenamento.","Ofereça certificados de apagamento aos clientes institucionais."]}},
 {k:"epr",hz:false,cat:"policy",lvl:2,min:5,res:["itu_policy","gsma_map","gogla_tk"],
  en:{t:"EPR explained for importers and distributors",s:"Extended Producer Responsibility puts end-of-life costs on those who place products on the market.",b:["Producers usually include manufacturers, importers and brand owners; some laws also cover distributors and retailers.","Obligations can include registering, reporting quantities sold, paying a fee or eco-levy, and organising take-back.","Many countries let producers meet obligations together through a Producer Responsibility Organisation (PRO).","In the region, Ghana and Nigeria have the most detailed EPR rules, and Côte d’Ivoire applies an eco-fee on imports."],d:["EPR works by making the cost of collection and recycling part of the product price. Fees collected from producers fund collection points, recyclers and awareness campaigns.","Even where EPR is not yet law, investors, donors and programmes such as results-based financing increasingly expect solar companies to have an e-waste policy and take-back plan.","Preparing early is cheaper: track units sold by product type and battery chemistry, and identify a recycling partner in each market."],a:["Find out whether you count as a producer in each country you sell in.","Track units and battery weight sold per year.","Write a short company e-waste policy, using GOGLA blueprints as a model."]},
  fr:{t:"La REP expliquée aux importateurs et distributeurs",s:"La responsabilité élargie du producteur fait supporter les coûts de fin de vie à ceux qui mettent les produits sur le marché.",b:["Les producteurs incluent en général fabricants, importateurs et titulaires de marque ; certaines lois couvrent aussi distributeurs et détaillants.","Les obligations peuvent comprendre l’enregistrement, la déclaration des quantités vendues, le paiement d’une écotaxe et l’organisation de la reprise.","Beaucoup de pays permettent aux producteurs de s’acquitter ensemble de leurs obligations via un éco-organisme (PRO).","Dans la région, le Ghana et le Nigeria ont les règles de REP les plus détaillées, et la Côte d’Ivoire applique une écotaxe sur les importations."],d:["La REP intègre le coût de collecte et de recyclage dans le prix du produit. Les contributions des producteurs financent points de collecte, recycleurs et campagnes de sensibilisation.","Même là où la REP n’est pas encore une loi, investisseurs, bailleurs et programmes de financement basé sur les résultats attendent de plus en plus des entreprises solaires une politique e-déchets et un plan de reprise.","Se préparer tôt coûte moins cher : suivez les unités vendues par type de produit et chimie de batterie, et identifiez un partenaire de recyclage dans chaque marché."],a:["Vérifiez si vous êtes considéré comme producteur dans chaque pays de vente.","Suivez chaque année les unités et le poids de batteries vendus.","Rédigez une courte politique e-déchets en vous inspirant des modèles de GOGLA."]},
  pt:{t:"A RAP explicada a importadores e distribuidores",s:"A Responsabilidade Alargada do Produtor atribui os custos de fim de vida a quem coloca produtos no mercado.",b:["Os produtores incluem normalmente fabricantes, importadores e donos de marca; algumas leis abrangem também distribuidores e retalhistas.","As obrigações podem incluir registo, declaração das quantidades vendidas, pagamento de taxa ou ecotaxa e organização da retoma.","Muitos países permitem cumprir as obrigações em conjunto através de uma Organização de Responsabilidade do Produtor (ORP).","Na região, o Gana e a Nigéria têm as regras de RAP mais detalhadas, e a Costa do Marfim aplica uma ecotaxa às importações."],d:["A RAP inclui o custo da recolha e reciclagem no preço do produto. As taxas pagas pelos produtores financiam pontos de recolha, recicladores e campanhas de sensibilização.","Mesmo onde a RAP ainda não é lei, investidores, doadores e programas de financiamento por resultados esperam cada vez mais que as empresas solares tenham uma política de resíduos e um plano de retoma.","Preparar cedo sai mais barato: registe as unidades vendidas por tipo de produto e química de bateria, e identifique um parceiro de reciclagem em cada mercado."],a:["Verifique se é considerado produtor em cada país onde vende.","Registe por ano as unidades e o peso de baterias vendidos.","Escreva uma curta política de resíduos da empresa, com base nos modelos da GOGLA."]}},
 {k:"takeback",hz:false,cat:"business",lvl:3,min:6,res:["gogla_bp","gogla_res","esmap"],
  en:{t:"Take-back for solar and pay-as-you-go companies",s:"Your sales network can also be your collection network.",b:["Agents who sell and service products can collect old ones on the same visit.","Pay-as-you-go data shows which units are ageing or locked, so you can plan collection.","Trade-in offers, such as a discount on an upgrade for returning an old unit, raise return rates.","Aggregate returns at branches, then send full loads to a partner recycler."],d:["Reverse logistics costs are lowest when you reuse existing routes. Plan collection into agent routes and delivery trucks that return empty.","Track returns per agent and per region, and reward agents for verified returns. This turns collection into part of the sales culture.","Report collection data to investors and programmes: units returned, kilograms sent for recycling and the share repaired or refurbished."],a:["Add a returns field to your agent app or paper forms.","Pilot a trade-in offer in one region for three months.","Agree a pick-up schedule with a recycler for branch stock."]},
  fr:{t:"Reprise pour les entreprises solaires et en paiement à l’usage",s:"Votre réseau de vente peut aussi être votre réseau de collecte.",b:["Les agents qui vendent et entretiennent les produits peuvent récupérer les anciens lors de la même visite.","Les données de paiement à l’usage montrent quelles unités vieillissent ou sont bloquées, pour planifier la collecte.","Les offres de reprise, comme une remise sur une mise à niveau contre un ancien appareil, augmentent les retours.","Regroupez les retours en agence, puis envoyez des chargements complets au recycleur partenaire."],d:["La logistique inverse coûte moins cher en réutilisant les circuits existants. Intégrez la collecte aux tournées des agents et aux camions qui reviennent à vide.","Suivez les retours par agent et par région, et récompensez les retours vérifiés. La collecte devient alors partie de la culture commerciale.","Communiquez les données de collecte aux investisseurs et programmes : unités retournées, kilos envoyés au recyclage et part réparée ou reconditionnée."],a:["Ajoutez un champ « retours » à l’application ou aux formulaires des agents.","Testez une offre de reprise dans une région pendant trois mois.","Fixez un calendrier d’enlèvement des stocks d’agence avec un recycleur."]},
  pt:{t:"Retoma para empresas solares e pré-pagas",s:"A sua rede de vendas também pode ser a sua rede de recolha.",b:["Os agentes que vendem e fazem manutenção podem recolher os produtos antigos na mesma visita.","Os dados do pré-pagamento mostram que unidades estão a envelhecer ou bloqueadas, para planear a recolha.","Ofertas de retoma, como desconto num modelo novo em troca do antigo, aumentam as devoluções.","Junte as devoluções nas filiais e envie cargas completas ao reciclador parceiro."],d:["A logística inversa custa menos quando reutiliza rotas existentes. Inclua a recolha nas rotas dos agentes e nos camiões que regressam vazios.","Registe as devoluções por agente e por região, e premeie as devoluções verificadas. Assim a recolha passa a fazer parte da cultura comercial.","Partilhe os dados de recolha com investidores e programas: unidades devolvidas, quilos enviados para reciclagem e parte reparada ou recondicionada."],a:["Acrescente um campo de devoluções à app ou aos formulários dos agentes.","Teste uma oferta de retoma numa região durante três meses.","Combine com um reciclador um calendário de recolha do stock das filiais."]}},
 {k:"transport",hz:true,cat:"policy",lvl:3,min:5,res:["basel","bamako","informea"],
  en:{t:"Moving e-waste across borders",s:"Exporting hazardous e-waste needs prior written consent.",b:["Under the Basel Convention, exporting hazardous waste requires notifying the importing country and getting its written consent before shipment.","The Bamako Convention bans imports of hazardous waste into Africa from outside the continent and controls movements between African countries.","Used equipment for genuine reuse is treated differently from waste, but must be tested, working and properly packed.","Mislabelling waste as second-hand goods is illegal traffic and can lead to fines and shipment returns."],d:["Some materials, such as lead-acid batteries and certain circuit boards, may need to go to specialist smelters or refiners in another country. Plan this with your national competent authority, which handles Basel notifications.","Expect paperwork: a notification document, a movement document that travels with the shipment, and a certificate of recovery or disposal at the end.","Illegal e-waste shipments to West Africa have been intercepted in recent years, and countries are tightening physical inspection of imports. Keep your documentation complete."],a:["Identify your country’s Basel competent authority before planning any export.","Allow several months for the consent process.","Keep every movement document and certificate on file."]},
  fr:{t:"Faire passer des e-déchets aux frontières",s:"Exporter des e-déchets dangereux exige un consentement écrit préalable.",b:["Selon la Convention de Bâle, exporter des déchets dangereux exige de notifier le pays importateur et d’obtenir son accord écrit avant l’expédition.","La Convention de Bamako interdit l’importation en Afrique de déchets dangereux venant d’autres continents et encadre les mouvements entre pays africains.","Le matériel d’occasion destiné à un vrai réemploi est traité différemment des déchets, mais il doit être testé, fonctionnel et bien emballé.","Déclarer des déchets comme biens d’occasion est un trafic illicite pouvant entraîner amendes et renvoi des cargaisons."],d:["Certaines matières, comme les batteries plomb et certaines cartes, peuvent devoir partir vers des fonderies ou affineurs spécialisés dans un autre pays. Préparez-le avec votre autorité nationale compétente, chargée des notifications de Bâle.","Prévoyez des documents : un document de notification, un document de mouvement qui accompagne la cargaison et un certificat de valorisation ou d’élimination à la fin.","Des envois illicites d’e-déchets vers l’Afrique de l’Ouest ont été interceptés ces dernières années, et les pays renforcent les inspections physiques des importations. Tenez votre dossier complet."],a:["Identifiez l’autorité compétente de Bâle de votre pays avant toute exportation.","Prévoyez plusieurs mois pour la procédure de consentement.","Archivez chaque document de mouvement et chaque certificat."]},
  pt:{t:"Transportar resíduos eletrónicos entre fronteiras",s:"Exportar resíduos eletrónicos perigosos exige consentimento escrito prévio.",b:["Pela Convenção de Basileia, exportar resíduos perigosos exige notificar o país importador e obter o seu consentimento escrito antes do envio.","A Convenção de Bamako proíbe a importação para África de resíduos perigosos vindos de fora do continente e controla os movimentos entre países africanos.","Equipamento usado para reutilização real é tratado de forma diferente dos resíduos, mas tem de estar testado, a funcionar e bem embalado.","Declarar resíduos como bens usados é tráfico ilegal e pode levar a multas e devolução das cargas."],d:["Alguns materiais, como baterias de chumbo e certas placas, podem ter de seguir para fundições ou refinarias especializadas noutro país. Planeie isto com a autoridade nacional competente, responsável pelas notificações de Basileia.","Conte com documentos: um documento de notificação, um documento de movimento que acompanha a carga e um certificado de valorização ou eliminação no fim.","Nos últimos anos foram intercetados envios ilegais de resíduos eletrónicos para a África Ocidental, e os países estão a reforçar a inspeção física das importações. Mantenha a documentação completa."],a:["Identifique a autoridade competente de Basileia do seu país antes de planear qualquer exportação.","Conte com vários meses para o processo de consentimento.","Arquive cada documento de movimento e cada certificado."]}},
 {k:"materials",hz:false,cat:"business",lvl:2,min:5,res:["gogla_res","dfid","gem"],
  en:{t:"Selling recovered materials",s:"Clean, sorted material sells for more.",b:["Copper from cables and motors is worth more when stripped mechanically, never burned.","Aluminium frames, steel cases and clean plastics are sold by weight to scrap dealers or manufacturers.","Circuit boards are graded: boards from phones and computers are usually worth more than boards from TVs or toys.","Weigh every batch on a calibrated scale and keep receipts."],d:["Buyers pay for purity. Mixed or contaminated loads are downgraded, so invest in sorting space and simple tools such as cable strippers and screwdrivers before anything else.","Prices for metals follow world markets and can change quickly. Compare at least two buyers and ask for prices per grade in writing.","Some streams, such as CRT glass and mixed plastics with flame retardants, have little or negative value. Budget for their proper treatment instead of dumping them."],a:["Buy a manual cable stripper and stop all cable burning.","Set up labelled bins for copper, aluminium, steel, plastics and boards.","Get written price lists from at least two buyers."]},
  fr:{t:"Vendre les matières récupérées",s:"Une matière propre et triée se vend plus cher.",b:["Le cuivre des câbles et moteurs vaut plus quand il est dénudé mécaniquement, jamais brûlé.","Cadres en aluminium, boîtiers en acier et plastiques propres se vendent au poids aux ferrailleurs ou aux industriels.","Les cartes électroniques sont classées : celles des téléphones et ordinateurs valent en général plus que celles des téléviseurs ou jouets.","Pesez chaque lot sur une balance étalonnée et gardez les reçus."],d:["Les acheteurs paient la pureté. Les lots mélangés ou souillés sont déclassés : investissez d’abord dans un espace de tri et des outils simples comme dénudeurs et tournevis.","Les prix des métaux suivent les marchés mondiaux et changent vite. Comparez au moins deux acheteurs et demandez des prix par qualité par écrit.","Certains flux, comme le verre de tube cathodique et les plastiques mélangés à retardateurs de flamme, ont peu ou pas de valeur. Prévoyez le budget de leur traitement au lieu de les déverser."],a:["Achetez un dénudeur manuel et arrêtez tout brûlage de câbles.","Installez des bacs étiquetés pour cuivre, aluminium, acier, plastiques et cartes.","Obtenez des grilles de prix écrites d’au moins deux acheteurs."]},
  pt:{t:"Vender materiais recuperados",s:"Material limpo e separado vende-se mais caro.",b:["O cobre de cabos e motores vale mais quando descarnado mecanicamente, nunca queimado.","Molduras de alumínio, caixas de aço e plásticos limpos vendem-se ao peso a sucateiros ou fábricas.","As placas de circuito têm classes: as de telemóveis e computadores valem normalmente mais do que as de televisores ou brinquedos.","Pese cada lote numa balança calibrada e guarde os recibos."],d:["Os compradores pagam pela pureza. Cargas misturadas ou sujas são desvalorizadas, por isso invista primeiro num espaço de triagem e em ferramentas simples, como descarnadores e chaves de fendas.","Os preços dos metais seguem os mercados mundiais e mudam depressa. Compare pelo menos dois compradores e peça preços por classe por escrito.","Alguns fluxos, como o vidro de tubos catódicos e plásticos misturados com retardadores de chama, têm pouco ou nenhum valor. Preveja o custo do seu tratamento em vez de os despejar."],a:["Compre um descarnador manual e acabe com a queima de cabos.","Monte caixas rotuladas para cobre, alumínio, aço, plásticos e placas.","Obtenha tabelas de preços escritas de pelo menos dois compradores."]}}
];
/* Country profiles: reviewed December 2026. Status: "dedicated" = e-waste-specific legal instrument found; "general" = none found, general environment/waste law applies. */
const C_REVIEWED = "2026-12";
const COUNTRIES = {
 "Ghana":{iso:"gh",st:"dedicated",epr:true,
  laws:[
   {n:"Hazardous and Electronic Waste Control and Management Act, 2016 (Act 917)",en:"Requires importers and producers of electrical and electronic equipment to register with the EPA, obtain import permits and pay an advance eco-levy. Creates a fund for e-waste management.",fr:"Oblige importateurs et producteurs d’équipements électriques et électroniques à s’enregistrer auprès de l’EPA, à obtenir un permis d’importation et à payer une écotaxe anticipée. Crée un fonds pour la gestion des e-déchets.",pt:"Obriga importadores e produtores de equipamentos elétricos e eletrónicos a registar-se na EPA, obter licença de importação e pagar uma ecotaxa antecipada. Cria um fundo para a gestão de resíduos eletrónicos."},
   {n:"Hazardous, Electronic and Other Wastes (Classification), Control and Management Regulations, 2016 (LI 2250)",en:"Sets the duties of producers, refurbishers, dismantlers, recyclers and collection-centre operators, and defines e-waste categories.",fr:"Fixe les obligations des producteurs, reconditionneurs, démanteleurs, recycleurs et exploitants de centres de collecte, et définit les catégories d’e-déchets.",pt:"Define os deveres de produtores, recondicionadores, desmontadores, recicladores e operadores de centros de recolha, e as categorias de resíduos."},
   {n:"Technical Guidelines on Environmentally Sound E-Waste Management (2018)",en:"Practical rules for collectors, collection centres, transporters, treatment facilities and final disposal, including batteries.",fr:"Règles pratiques pour collecteurs, centres de collecte, transporteurs, installations de traitement et élimination finale, batteries comprises.",pt:"Regras práticas para coletores, centros de recolha, transportadores, instalações de tratamento e eliminação final, incluindo baterias."},
   {n:"Environmental Protection Authority Act, 2025 (Act 1124)",en:"Re-establishes the EPA as the Environmental Protection Authority and sets how the e-waste fund is shared, including support for collection centres and recycling facilities.",fr:"Refonde l’EPA en Autorité de protection de l’environnement et fixe la répartition du fonds e-déchets, dont le soutien aux centres de collecte et de recyclage.",pt:"Reorganiza a EPA como Autoridade de Proteção Ambiental e define a repartição do fundo de resíduos eletrónicos, incluindo apoio a centros de recolha e reciclagem."}],
  auth:["Environmental Protection Authority (EPA)","Ministry of Environment, Science and Technology (MEST)","E-Waste Fund"],
  fac:[
   {n:"E-waste Hand Over Centre, Accra",en:"Storage and hand-over point set up with the EPA, assemblies and the e-waste fund to channel collected e-waste to sound recycling.",fr:"Point de stockage et de remise créé avec l’EPA, les assemblées locales et le fonds e-déchets pour orienter les e-déchets collectés vers un recyclage sûr.",pt:"Ponto de armazenamento e entrega criado com a EPA, as assembleias locais e o fundo, para encaminhar resíduos recolhidos para reciclagem segura."},
   {n:"Regional collection, dismantling and refurbishment hubs",en:"Being set up by the EPA with World Bank support in Accra, Koforidua and Tamale (announced October 2025).",fr:"En cours de création par l’EPA avec l’appui de la Banque mondiale à Accra, Koforidua et Tamale (annoncé en octobre 2025).",pt:"Em criação pela EPA com apoio do Banco Mundial em Acra, Koforidua e Tamale (anunciado em outubro de 2025)."},
   {n:"City Waste Recycling",en:"Formal recycler handling e-waste, batteries and other waste streams.",fr:"Recycleur formel traitant e-déchets, batteries et autres flux.",pt:"Reciclador formal que trata resíduos eletrónicos, baterias e outros fluxos."}],
  note:{en:"Ghana has one of the most complete e-waste frameworks in the region. The eco-levy on imported equipment has been collected since November 2018. A 2024 national inventory estimated about 650,000 tonnes of e-waste generated in 2023.",fr:"Le Ghana dispose de l’un des cadres les plus complets de la région. L’écotaxe sur les équipements importés est perçue depuis novembre 2018. Un inventaire national de 2024 estime à environ 650 000 tonnes les e-déchets produits en 2023.",pt:"O Gana tem um dos enquadramentos mais completos da região. A ecotaxa sobre equipamentos importados é cobrada desde novembro de 2018. Um inventário nacional de 2024 estimou cerca de 650 000 toneladas de resíduos eletrónicos gerados em 2023."},
  links:[["IEA policy summary: Act 917","https://www.iea.org/policies/25108-hazardous-and-electronic-waste-control-and-management-act-2016-act-917"]]},
 "Nigeria":{iso:"ng",st:"dedicated",epr:true,
  laws:[
   {n:"National Environmental (Electrical/Electronic Sector) Regulations, 2022 (S.I. 79 of 2022)",en:"Applies to new and used equipment across its life cycle. Manufacturers, importers, distributors and retailers must take back end-of-life equipment and set up collection points, and register with a Producer Responsibility Organisation. Importing e-waste, near-end-of-life equipment and CRTs is banned.",fr:"S’applique aux équipements neufs et d’occasion sur tout leur cycle de vie. Fabricants, importateurs, distributeurs et détaillants doivent reprendre les équipements en fin de vie, créer des points de collecte et adhérer à un éco-organisme. L’importation d’e-déchets, d’équipements en fin de vie et de tubes cathodiques est interdite.",pt:"Aplica-se a equipamentos novos e usados em todo o ciclo de vida. Fabricantes, importadores, distribuidores e retalhistas têm de retomar equipamentos em fim de vida, criar pontos de recolha e aderir a uma ORP. É proibido importar resíduos, equipamentos em fim de vida e tubos catódicos."},
   {n:"National Environmental (Battery Control) Regulations, 2024 (S.I. 11 of 2024)",en:"Governs the full life cycle of lead-acid, lithium-ion and portable batteries across solar storage, automotive, telecom and consumer sectors. Requires EPR take-back schemes, PRO registration, licensed recycling and Federal Ministry of Environment permits for cross-border movements.",fr:"Encadre tout le cycle de vie des batteries plomb-acide, lithium-ion et portables dans le stockage solaire, l’automobile, les télécoms et l’électronique. Impose la REP, la reprise, l’adhésion à un éco-organisme, le recyclage agréé et des permis pour les mouvements transfrontaliers.",pt:"Regula todo o ciclo de vida das baterias de chumbo-ácido, iões de lítio e portáteis no armazenamento solar, setor automóvel, telecomunicações e consumo. Exige sistemas de retoma RAP, registo numa ORP, reciclagem licenciada e licenças para movimentos transfronteiriços."},
   {n:"Guidance Document for the Implementation of the EPR Programme for the EEE Sector (2020)",en:"Defines roles of public and private actors, covered product categories and collection targets.",fr:"Définit les rôles des acteurs publics et privés, les catégories de produits couvertes et les objectifs de collecte.",pt:"Define os papéis dos atores públicos e privados, as categorias de produtos abrangidas e as metas de recolha."},
   {n:"NESREA (Establishment) Act, 2007",en:"Legal basis for NESREA to make and enforce environmental regulations.",fr:"Base légale permettant à la NESREA d’adopter et faire appliquer les règlements environnementaux.",pt:"Base legal para a NESREA criar e aplicar regulamentos ambientais."}],
  auth:["National Environmental Standards and Regulations Enforcement Agency (NESREA)","Federal Ministry of Environment","State agencies, e.g. LASEPA (Lagos)","E-waste Producer Responsibility Organisation of Nigeria (EPRON)"],
  fac:[
   {n:"Hinckley Recycling (Lagos)",en:"First NESREA-approved e-waste recycler; collection and recycling services, with investment announced for lead-acid and lithium battery recycling.",fr:"Premier recycleur agréé par la NESREA ; services de collecte et recyclage, avec un investissement annoncé pour le recyclage des batteries plomb et lithium.",pt:"Primeiro reciclador aprovado pela NESREA; recolha e reciclagem, com investimento anunciado para reciclagem de baterias de chumbo e lítio."},
   {n:"E-Terra Technologies (Lagos)",en:"Registered e-waste collector and recycler operating since 2016.",fr:"Collecteur et recycleur enregistré, actif depuis 2016.",pt:"Coletor e reciclador registado, ativo desde 2016."},
   {n:"NESREA list of approved e-waste collection centres",en:"Official list with addresses and contacts, mainly in Lagos.",fr:"Liste officielle avec adresses et contacts, surtout à Lagos.",pt:"Lista oficial com moradas e contactos, sobretudo em Lagos.",url:"https://www.nesrea.gov.ng/wp-content/uploads/2023/05/approved_ewaste_collection_centres.pdf"}],
  note:{en:"Nigeria is Africa’s most populous country and among its largest e-waste generators. EPR is in force through EPRON and backed by the 2022 EEE and 2024 Battery Control regulations, though formal collection still covers a small share of waste.",fr:"Le Nigeria est le pays le plus peuplé d’Afrique et parmi ses plus gros producteurs d’e-déchets. La REP est en vigueur via EPRON, appuyée par les règlements DEEE (2022) et Batteries (2024), mais la collecte formelle reste minoritaire.",pt:"A Nigéria é o país mais populoso de África e um dos maiores geradores de resíduos eletrónicos. A RAP está em vigor através da EPRON e dos regulamentos REEE (2022) e Baterias (2024), mas a recolha formal ainda cobre uma pequena parte."},
  links:[["ITU country page","https://www.itu.int/en/ITU-D/Environment/Pages/Priority-Areas/E-waste/Country%20Pages/Nigeria.aspx"],["IEA policy summary: 2022 Regulations","https://www.iea.org/policies/25119-national-environmental-electricalelectronic-sector-regulations-2022"],["Battery Control Regulations 2024 (FAOLEX PDF)","https://faolex.fao.org/docs/pdf/nig231729.pdf"]]},
 "Côte d’Ivoire":{iso:"ci",st:"dedicated",epr:true,
  laws:[{n:"Décret n° 2017-217 du 5 avril 2017 portant gestion écologiquement rationnelle des DEEE",en:"Sets an EPR-based framework for WEEE, controls imports and exports, and bans open burning of e-waste and dumping in water.",fr:"Instaure un cadre fondé sur la REP pour les DEEE, contrôle importations et exportations, et interdit le brûlage à l’air libre et le déversement dans l’eau.",pt:"Cria um quadro baseado na RAP para os REEE, controla importações e exportações e proíbe a queima a céu aberto e o despejo na água."},
   {n:"Eco-fee programme on EEE and tyres",en:"An eco-fee on new and used electrical equipment and tyres is collected through a pre-shipment registration programme run with SGS.",fr:"Une écotaxe sur les équipements électriques neufs et d’occasion et les pneus est perçue via un programme d’enregistrement avant expédition géré avec SGS.",pt:"Uma ecotaxa sobre equipamentos elétricos novos e usados e pneus é cobrada através de um programa de registo antes do envio, gerido com a SGS."}],
  auth:["Ministère de l’Environnement et du Développement Durable (MINEDD)","Agence Nationale de Gestion des Déchets (ANAGED)","Centre Ivoirien Antipollution (CIAPOL)"],
  fac:[{n:"UPOPSI project",en:"UNIDO-supported project on sound management of WEEE and end-of-life vehicles.",fr:"Projet appuyé par l’ONUDI sur la gestion rationnelle des DEEE et des véhicules hors d’usage.",pt:"Projeto apoiado pela ONUDI sobre gestão adequada de REEE e veículos em fim de vida."}],
  note:{en:"Côte d’Ivoire has a dedicated WEEE decree and an import eco-fee. Check with MINEDD and ANAGED which approvals apply to collectors and treatment centres.",fr:"La Côte d’Ivoire dispose d’un décret spécifique aux DEEE et d’une écotaxe à l’importation. Vérifiez auprès du MINEDD et de l’ANAGED les agréments requis pour collecteurs et centres de traitement.",pt:"A Costa do Marfim tem um decreto próprio para REEE e uma ecotaxa sobre importações. Confirme com o MINEDD e a ANAGED que autorizações se aplicam a coletores e centros de tratamento."},
  links:[["Décret 2017-217 (UNEP LEAP)","https://leap.unep.org/en/countries/ci/national-legislation/decret-ndeg-2017-217-du-5-avril-2017-portant-gestion"]]},
 "Cameroon":{iso:"cm",st:"dedicated",epr:null,
  laws:[{n:"Arrêté conjoint n° 005/MINEPDED/MINCOMMERCE du 24 octobre 2012",en:"Sets specific conditions for managing electrical and electronic equipment and disposing of the resulting waste, including collection and treatment by approved operators.",fr:"Fixe les conditions spécifiques de gestion des équipements électriques et électroniques et d’élimination de leurs déchets, dont la collecte et le traitement par des opérateurs agréés.",pt:"Define condições específicas para a gestão de equipamentos elétricos e eletrónicos e a eliminação dos resíduos, incluindo recolha e tratamento por operadores aprovados."},
   {n:"Décret n° 2012/2809/PM du 26 septembre 2012",en:"General conditions for sorting, collection, storage, transport, recovery, recycling, treatment and final disposal of waste.",fr:"Conditions générales de tri, collecte, stockage, transport, récupération, recyclage, traitement et élimination finale des déchets.",pt:"Condições gerais de triagem, recolha, armazenamento, transporte, recuperação, reciclagem, tratamento e eliminação final de resíduos."},
   {n:"Loi n° 96/12 du 5 août 1996 (loi-cadre sur l’environnement) and Loi n° 89/027 on toxic and hazardous waste",en:"Framework environmental law and the law on toxic and hazardous waste.",fr:"Loi-cadre sur l’environnement et loi sur les déchets toxiques et dangereux.",pt:"Lei-quadro do ambiente e lei sobre resíduos tóxicos e perigosos."}],
  auth:["Ministère de l’Environnement, de la Protection de la Nature et du Développement Durable (MINEPDED)","Ministère du Commerce (MINCOMMERCE)"],
  fac:[{n:"WEEECAM collection point, Yaoundé",en:"Collection and treatment initiative by Solidarité Technologique and La Guilde, presented as the first WEEE collection point in Central Africa (2019).",fr:"Initiative de collecte et traitement de Solidarité Technologique et La Guilde, présentée comme le premier point de collecte de DEEE d’Afrique centrale (2019).",pt:"Iniciativa de recolha e tratamento da Solidarité Technologique e La Guilde, apresentada como o primeiro ponto de recolha de REEE na África Central (2019)."}],
  note:{en:"Cameroon adopted specific WEEE rules in 2012. Operators handling WEEE need approval; contact MINEPDED for the current list of approved operators.",fr:"Le Cameroun a adopté des règles spécifiques aux DEEE en 2012. Les opérateurs doivent être agréés ; contactez le MINEPDED pour la liste à jour.",pt:"Os Camarões adotaram regras próprias para REEE em 2012. Os operadores precisam de aprovação; contacte o MINEPDED para a lista atualizada."}},
 "Senegal":{iso:"sn",st:"general",
  laws:[{n:"Loi n° 2023-15 du 2 août 2023 portant Code de l’Environnement",en:"New Environment Code replacing the 2001 code; covers pollution, classified installations and environmental compliance.",fr:"Nouveau Code de l’environnement remplaçant celui de 2001 ; couvre pollutions, installations classées et conformité environnementale.",pt:"Novo Código do Ambiente que substitui o de 2001; abrange poluição, instalações classificadas e conformidade ambiental."}],
  auth:["Ministère de l’Environnement","Direction de l’Environnement et des Établissements Classés (DEEC)"],
  fac:[{n:"Sénégal Numérique SA (formerly ADIE) WEEE unit, Dakar",en:"Public WEEE dismantling unit that has handled tens of tonnes per year.",fr:"Unité publique de démantèlement de DEEE ayant traité plusieurs dizaines de tonnes par an.",pt:"Unidade pública de desmontagem de REEE que tratou dezenas de toneladas por ano."}],
  note:{en:"A dedicated WEEE regulation has been discussed for years, but none was confirmed in our review. Senegal was among the destinations of a large illegal e-waste shipment intercepted in 2023, so import controls are tightening.",fr:"Une réglementation spécifique aux DEEE est discutée depuis des années, mais aucune n’a été confirmée dans notre revue. Le Sénégal figurait parmi les destinations d’un important envoi illégal intercepté en 2023 : les contrôles se renforcent.",pt:"Há anos que se discute uma regulamentação própria para REEE, mas nenhuma foi confirmada na nossa revisão. O Senegal foi um dos destinos de um grande envio ilegal intercetado em 2023, por isso os controlos estão a apertar."}},
 "Togo":{iso:"tg",st:"general",laws:[],auth:["Ministère de l’Environnement","Agence Nationale de Gestion de l’Environnement (ANGE)"],
  fac:[{n:"African Global Recycling (AGR) and “Moi Jeu Tri”, Lomé",en:"AFD-funded programme to collect and repair or recycle over 1,000 tonnes of WEEE in Lomé.",fr:"Programme financé par l’AFD pour collecter et réparer ou recycler plus de 1 000 tonnes de DEEE à Lomé.",pt:"Programa financiado pela AFD para recolher e reparar ou reciclar mais de 1000 toneladas de REEE em Lomé."}],
  note:{en:"No dedicated e-waste regulation was found. Private and NGO initiatives in Lomé are active.",fr:"Aucune réglementation spécifique n’a été trouvée. Des initiatives privées et associatives sont actives à Lomé.",pt:"Não foi encontrada regulamentação própria. Há iniciativas privadas e de ONG ativas em Lomé."}},
 "Benin":{iso:"bj",st:"general",
  laws:[{n:"Loi n° 98-030 du 12 février 1999 portant loi-cadre sur l’environnement",en:"Framework environmental law.",fr:"Loi-cadre sur l’environnement.",pt:"Lei-quadro do ambiente."},{n:"Décret n° 2003-332 du 27 août 2003 portant gestion des déchets solides",en:"General rules on solid waste management.",fr:"Règles générales de gestion des déchets solides.",pt:"Regras gerais de gestão de resíduos sólidos."},{n:"Loi n° 2022-04 du 16 février 2022 sur l’hygiène publique",en:"Public hygiene law, relevant to waste handling.",fr:"Loi sur l’hygiène publique, pertinente pour la gestion des déchets.",pt:"Lei de higiene pública, relevante para o manuseamento de resíduos."}],
  auth:["Ministère du Cadre de Vie et du Développement Durable","Agence Béninoise pour l’Environnement (ABE)"],fac:[],
  note:{en:"No instrument specific to e-waste, solar panels or lead-acid batteries was found; general environment and waste laws apply.",fr:"Aucun texte spécifique aux e-déchets, panneaux solaires ou batteries plomb n’a été trouvé ; les lois générales s’appliquent.",pt:"Não foi encontrado instrumento específico para resíduos eletrónicos, painéis ou baterias de chumbo; aplicam-se as leis gerais."}},
 "Burkina Faso":{iso:"bf",st:"general",laws:[],auth:["Ministère en charge de l’Environnement","Agence Nationale des Évaluations Environnementales (ANEVE)"],fac:[],
  note:{en:"No dedicated e-waste regulation was found. Donor-funded projects are now required to prepare WEEE management plans, which offer practical guidance.",fr:"Aucune réglementation spécifique n’a été trouvée. Les projets financés par les bailleurs doivent préparer des plans de gestion des DEEE, utiles comme guides pratiques.",pt:"Não foi encontrada regulamentação própria. Os projetos financiados por doadores preparam planos de gestão de REEE, úteis como guia prático."}},
 "Mali":{iso:"ml",st:"general",laws:[],auth:["Ministère de l’Environnement","Direction Nationale de l’Assainissement et du Contrôle des Pollutions et des Nuisances (DNACPN)","Agence de l’Environnement et du Développement Durable (AEDD)"],fac:[],
  note:{en:"No dedicated e-waste regulation was found. The Bamako Convention on hazardous waste was negotiated in Bamako in 1991.",fr:"Aucune réglementation spécifique n’a été trouvée. La Convention de Bamako sur les déchets dangereux a été négociée à Bamako en 1991.",pt:"Não foi encontrada regulamentação própria. A Convenção de Bamako sobre resíduos perigosos foi negociada em Bamako em 1991."}},
 "Niger":{iso:"ne",st:"general",laws:[],auth:["Ministère de l’Environnement","Bureau National d’Évaluation Environnementale (BNEE)"],fac:[],note:{en:"No dedicated e-waste regulation was found.",fr:"Aucune réglementation spécifique n’a été trouvée.",pt:"Não foi encontrada regulamentação própria."}},
 "Guinea":{iso:"gn",st:"general",laws:[],auth:["Ministère de l’Environnement et du Développement Durable"],fac:[],note:{en:"No dedicated e-waste regulation was found.",fr:"Aucune réglementation spécifique n’a été trouvée.",pt:"Não foi encontrada regulamentação própria."}},
 "Guinea-Bissau":{iso:"gw",st:"general",laws:[],auth:["Ministério do Ambiente","Autoridade de Avaliação Ambiental Competente (AAAC)"],fac:[],note:{en:"No dedicated e-waste regulation was found. National laws notified under the Basel Convention are listed on InforMEA.",fr:"Aucune réglementation spécifique n’a été trouvée. Les lois nationales notifiées au titre de Bâle sont listées sur InforMEA.",pt:"Não foi encontrada regulamentação própria. As leis nacionais notificadas no âmbito de Basileia estão listadas no InforMEA."}},
 "Cabo Verde":{iso:"cv",st:"general",laws:[],auth:["Ministério da Agricultura e Ambiente","Direção Nacional do Ambiente (DNA)"],fac:[],note:{en:"No dedicated e-waste regulation was found. As an island state, export logistics for batteries and other hazardous fractions need early planning.",fr:"Aucune réglementation spécifique n’a été trouvée. État insulaire, il doit planifier tôt la logistique d’exportation des batteries et fractions dangereuses.",pt:"Não foi encontrada regulamentação própria. Sendo um país insular, a logística de exportação de baterias e frações perigosas exige planeamento antecipado."}},
 "The Gambia":{iso:"gm",st:"general",laws:[{n:"National Environment Management Act, 1994",en:"Framework environmental law establishing the National Environment Agency.",fr:"Loi-cadre sur l’environnement créant l’Agence nationale de l’environnement.",pt:"Lei-quadro do ambiente que cria a Agência Nacional do Ambiente."}],auth:["National Environment Agency (NEA)"],fac:[],note:{en:"No dedicated e-waste regulation was found.",fr:"Aucune réglementation spécifique n’a été trouvée.",pt:"Não foi encontrada regulamentação própria."}},
 "Liberia":{iso:"lr",st:"general",laws:[{n:"Environment Protection and Management Law, 2003",en:"Framework environmental law, administered by the EPA.",fr:"Loi-cadre sur l’environnement, appliquée par l’EPA.",pt:"Lei-quadro do ambiente, aplicada pela EPA."}],auth:["Environmental Protection Agency of Liberia (EPA)"],fac:[],note:{en:"No dedicated e-waste regulation was found.",fr:"Aucune réglementation spécifique n’a été trouvée.",pt:"Não foi encontrada regulamentação própria."}},
 "Sierra Leone":{iso:"sl",st:"general",laws:[{n:"Environment Protection Agency Act, 2008 (as amended)",en:"Establishes the EPA and its licensing powers.",fr:"Crée l’EPA et ses pouvoirs d’autorisation.",pt:"Cria a EPA e os seus poderes de licenciamento."}],auth:["Environment Protection Agency Sierra Leone (EPA-SL)"],fac:[],note:{en:"No dedicated e-waste regulation was found.",fr:"Aucune réglementation spécifique n’a été trouvée.",pt:"Não foi encontrada regulamentação própria."}},
 "Mauritania":{iso:"mr",st:"general",laws:[],auth:["Ministère de l’Environnement"],fac:[],note:{en:"No dedicated e-waste regulation was found. Mauritania was among the destinations of a large illegal e-waste shipment intercepted in 2023.",fr:"Aucune réglementation spécifique n’a été trouvée. La Mauritanie figurait parmi les destinations d’un important envoi illégal intercepté en 2023.",pt:"Não foi encontrada regulamentação própria. A Mauritânia foi um dos destinos de um grande envio ilegal intercetado em 2023."}},
 "Chad":{iso:"td",st:"general",laws:[],auth:["Ministère de l’Environnement"],fac:[],note:{en:"No dedicated e-waste regulation was found.",fr:"Aucune réglementation spécifique n’a été trouvée.",pt:"Não foi encontrada regulamentação própria."}},
 "Central African Republic":{iso:"cf",st:"general",laws:[],auth:["Ministère de l’Environnement"],fac:[],note:{en:"No dedicated e-waste regulation was found.",fr:"Aucune réglementation spécifique n’a été trouvée.",pt:"Não foi encontrada regulamentação própria."}}
};
/* Curated external resources */
const RESOURCES = [
 {id:"gogla_tk",org:"GOGLA",type:"toolkit",aud:["company"],url:"https://gogla.org/climate/circularity-e-waste/e-waste-toolkit/",t:"E-Waste Toolkit",en:"Six modules on recycling solar components, circular design, e-waste costs, regulation, consumer awareness and take-back.",fr:"Six modules : recyclage des composants solaires, écoconception, coûts des e-déchets, réglementation, sensibilisation et reprise.",pt:"Seis módulos: reciclagem de componentes solares, design circular, custos, regulamentação, sensibilização e retoma."},
 {id:"gogla_bp",org:"GOGLA",type:"toolkit",aud:["company"],url:"https://gogla.org/guides-tools/business-blueprints-for-e-waste-management/",t:"Business Blueprints for E-waste Management",en:"Templates for companies of all sizes: assessment framework, e-waste policy template and KPIs.",fr:"Modèles pour entreprises de toutes tailles : grille d’évaluation, modèle de politique e-déchets et indicateurs.",pt:"Modelos para empresas de todos os tamanhos: quadro de avaliação, modelo de política e indicadores."},
 {id:"gogla_res",org:"GOGLA",type:"library",aud:["company","recycler"],url:"https://gogla.org/climate/circularity-e-waste/circularity-resources",t:"Circularity resources",en:"Curated publications, including Solar E-Waste Challenge case studies and a catalogue of e-waste service providers.",fr:"Publications choisies, dont les études de cas du Solar E-Waste Challenge et un catalogue de prestataires.",pt:"Publicações selecionadas, incluindo casos do Solar E-Waste Challenge e um catálogo de prestadores."},
 {id:"esmap",org:"World Bank / ESMAP",type:"toolkit",aud:["government","company"],url:"https://documents.worldbank.org/curated/en/099100924165027587/P17436116fe65e0011b7bb1418188e2e137",t:"Off-Grid Solar E-Waste Management Toolkit (2024)",en:"Guides project teams, governments and companies through e-waste measures across the solar product life cycle, using the 5Rs.",fr:"Guide équipes de projet, gouvernements et entreprises sur les mesures e-déchets tout au long du cycle de vie, selon les 5R.",pt:"Orienta equipas de projeto, governos e empresas nas medidas ao longo do ciclo de vida, com base nos 5R."},
 {id:"rogeap",org:"World Bank / ECOWAS",type:"programme",aud:["company","government"],url:"https://projects.worldbank.org/en/projects-operations/project-detail/P160708",t:"ROGEAP project page (P160708)",en:"Official World Bank page for the Regional Off-Grid Electricity Access Project, with documents and results.",fr:"Page officielle de la Banque mondiale du projet ROGEAP, avec documents et résultats.",pt:"Página oficial do Banco Mundial do projeto ROGEAP, com documentos e resultados."},
 {id:"gem",org:"ITU / UNITAR",type:"data",aud:["government","company","recycler"],url:"https://www.itu.int/en/ITU-D/Environment/Pages/Publications/The-Global-E-waste-Monitor-2024.aspx",t:"Global E-waste Monitor 2024",en:"The reference global report on e-waste quantities, recycling rates and legislation.",fr:"Le rapport mondial de référence sur les quantités, taux de recyclage et législations.",pt:"O relatório mundial de referência sobre quantidades, taxas de reciclagem e legislação."},
 {id:"gesp",org:"Global E-waste Statistics Partnership",type:"data",aud:["government","company"],url:"https://globalewaste.org",t:"Global e-waste database",en:"Open country-level e-waste statistics.",fr:"Statistiques ouvertes sur les e-déchets par pays.",pt:"Estatísticas abertas de resíduos eletrónicos por país."},
 {id:"gsma_map",org:"GSMA",type:"policy",aud:["company","government"],url:"https://www.gsma.com/mobilefordevelopment/e-waste-legislative-framework-map/",t:"E-Waste Legislative Framework Map",en:"Interactive map of e-waste policy summaries for 76 countries (based on a 2019–2020 study).",fr:"Carte interactive des politiques e-déchets de 76 pays (étude 2019–2020).",pt:"Mapa interativo das políticas de 76 países (estudo de 2019–2020)."},
 {id:"itu_policy",org:"ITU",type:"policy",aud:["government"],url:"https://www.itu.int/en/ITU-D/Environment/Pages/Priority-Areas/E-waste/National-WEEE-Policy-Support.aspx",t:"E-waste policy support",en:"ITU support for countries developing national e-waste policy and regulation.",fr:"Appui de l’UIT aux pays qui élaborent leur politique et réglementation e-déchets.",pt:"Apoio da UIT aos países que preparam política e regulamentação nacionais."},
 {id:"itu_learn",org:"ITU",type:"training",aud:["government","company","recycler"],url:"https://www.itu.int/en/ITU-D/Environment/Pages/Toolbox/learning-opportunities.aspx",t:"E-waste learning resources",en:"Courses and learning materials on e-waste and the environment.",fr:"Cours et supports de formation sur les e-déchets et l’environnement.",pt:"Cursos e materiais de formação sobre resíduos eletrónicos e ambiente."},
 {id:"basel",org:"Basel Convention",type:"treaty",aud:["government","recycler"],url:"https://www.basel.int",t:"Basel Convention",en:"Global treaty controlling transboundary movements of hazardous waste, with technical guidelines and competent-authority contacts.",fr:"Traité mondial sur les mouvements transfrontières de déchets dangereux, avec lignes directrices techniques et contacts des autorités compétentes.",pt:"Tratado mundial sobre movimentos transfronteiriços de resíduos perigosos, com diretrizes técnicas e contactos das autoridades."},
 {id:"bamako",org:"UNEP",type:"treaty",aud:["government"],url:"https://www.unep.org/news-and-stories/press-release/parties-bamako-convention-reaffirm-their-commitment-protect-africa",t:"Bamako Convention (UNEP)",en:"African treaty banning hazardous waste imports into Africa; this UNEP page summarises the parties’ commitments.",fr:"Traité africain interdisant l’importation de déchets dangereux en Afrique ; cette page du PNUE résume les engagements des parties.",pt:"Tratado africano que proíbe a importação de resíduos perigosos para África; esta página do PNUA resume os compromissos."},
 {id:"informea",org:"UNEP / InforMEA",type:"treaty",aud:["government","company"],url:"https://www.informea.org",t:"InforMEA treaty portal",en:"Check which environmental treaties each country has joined and its national submissions.",fr:"Vérifiez les traités environnementaux ratifiés par chaque pays et ses notifications.",pt:"Veja que tratados ambientais cada país ratificou e as suas notificações."},
 {id:"leap",org:"UNEP LEAP",type:"policy",aud:["government","company"],url:"https://leap.unep.org",t:"Law and Environment Assistance Platform",en:"Searchable database of national environmental legislation.",fr:"Base de données de la législation environnementale nationale.",pt:"Base de dados pesquisável de legislação ambiental nacional."},
 {id:"nesrea_cc",org:"NESREA (Nigeria)",type:"directory",aud:["company","recycler"],url:"https://www.nesrea.gov.ng/wp-content/uploads/2023/05/approved_ewaste_collection_centres.pdf",t:"Approved e-waste collection centres (Nigeria)",en:"Official list of approved collection centres with addresses and contacts.",fr:"Liste officielle des centres de collecte agréés, avec adresses et contacts.",pt:"Lista oficial dos centros de recolha aprovados, com moradas e contactos."},
 {id:"nrc",org:"NRC / GPA",type:"report",aud:["company","government"],url:"https://www.nrc.no/resources/reports/e-waste-management-off-grid-solar-solutions",t:"E-waste management for off-grid solar in displacement settings",en:"Tools and recommendations for humanitarian energy programmes.",fr:"Outils et recommandations pour les programmes énergétiques humanitaires.",pt:"Ferramentas e recomendações para programas de energia humanitária."},
 {id:"dfid",org:"UK FCDO (R4D)",type:"report",aud:["company","government"],url:"https://www.gov.uk/research-for-development-outputs/electronic-waste-e-waste-impacts-and-mitigation-options-in-the-off-grid-renewable-energy-sector",t:"E-waste impacts and mitigation options in the off-grid renewable energy sector",en:"Early study with case studies from Kenya, Nigeria and Rwanda on end-of-life costs and options.",fr:"Étude pionnière avec cas au Kenya, Nigeria et Rwanda sur les coûts et options de fin de vie.",pt:"Estudo pioneiro com casos no Quénia, Nigéria e Ruanda sobre custos e opções de fim de vida."},
 {id:"gsdrc",org:"GSDRC",type:"report",aud:["government"],url:"https://gsdrc.org/publications/drivers-barriers-and-opportunities-of-e-waste-management-in-africa/",t:"Drivers, barriers and opportunities of e-waste management in Africa",en:"Literature review on impacts, barriers and opportunities across Africa.",fr:"Revue de littérature sur impacts, obstacles et opportunités en Afrique.",pt:"Revisão de literatura sobre impactos, barreiras e oportunidades em África."}
];
const RES_TYPES = ["toolkit","policy","data","treaty","training","report","library","directory","programme"];
const QUIZ_X = [
 {en:"Batteries wear out after a few years, while panels often last 20 years or more.",fr:"Les batteries s’usent en quelques années, alors que les panneaux durent souvent 20 ans ou plus.",pt:"As baterias gastam-se em poucos anos, enquanto os painéis duram muitas vezes 20 anos ou mais."},
 {en:"Isolating damaged lithium cells in sand or metal limits the spread of a fire.",fr:"Isoler les cellules lithium abîmées dans du sable ou du métal limite la propagation d’un feu.",pt:"Isolar células de lítio danificadas em areia ou metal limita a propagação de um incêndio."},
 {en:"Burning plastic insulation releases dioxins and metal fumes. Strip cables mechanically instead.",fr:"Brûler la gaine plastique libère dioxines et fumées métalliques. Dénudez plutôt mécaniquement.",pt:"Queimar o isolamento liberta dioxinas e fumos metálicos. Descarne os cabos mecanicamente."},
 {en:"The Bamako Convention was negotiated in Bamako in 1991 and entered into force in 1998.",fr:"La Convention de Bamako a été négociée à Bamako en 1991 et est entrée en vigueur en 1998.",pt:"A Convenção de Bamako foi negociada em Bamako em 1991 e entrou em vigor em 1998."},
 {en:"Repair keeps value locally and avoids waste; many faults are a battery, cable or switch.",fr:"Réparer garde la valeur localement et évite les déchets ; beaucoup de pannes viennent d’une batterie, d’un câble ou d’un interrupteur.",pt:"Reparar mantém o valor localmente e evita resíduos; muitas avarias são bateria, cabo ou interruptor."},
 {en:"Baking soda is a mild base that neutralises small acid spills on surfaces, not in eyes.",fr:"Le bicarbonate est une base douce qui neutralise les petites fuites d’acide sur les surfaces, pas dans les yeux.",pt:"O bicarbonato é uma base suave que neutraliza pequenos derrames em superfícies, não nos olhos."},
 {en:"EPR makes producers and importers responsible for end-of-life costs.",fr:"La REP rend producteurs et importateurs responsables des coûts de fin de vie.",pt:"A RAP torna produtores e importadores responsáveis pelos custos de fim de vida."},
 {en:"Written records protect you if waste is later found dumped.",fr:"Des traces écrites vous protègent si les déchets sont retrouvés déversés.",pt:"Os registos escritos protegem-no se os resíduos aparecerem despejados."}
];
const QUIZ_MORE = [
 {a:1,en:{q:"Which battery type is generally more thermally stable?",o:["Lithium NMC","Lithium iron phosphate (LFP)","They are identical"],x:"LFP chemistry is less prone to overheating, though it still needs care."},fr:{q:"Quel type de batterie est en général plus stable thermiquement ?",o:["Lithium NMC","Lithium fer phosphate (LFP)","Ils sont identiques"],x:"La chimie LFP surchauffe moins facilement, mais demande quand même des précautions."},pt:{q:"Que tipo de bateria é geralmente mais estável termicamente?",o:["Lítio NMC","Lítio ferro fosfato (LFP)","São iguais"],x:"A química LFP sobreaquece menos, embora exija cuidado."}},
 {a:2,en:{q:"Acid has splashed into a worker’s eye. What first?",o:["Apply baking soda","Wait to see if it hurts","Rinse with clean running water for at least 15 minutes"],x:"Rinse immediately and for a long time, then seek medical help."},fr:{q:"De l’acide a giclé dans l’œil d’un travailleur. Que faire d’abord ?",o:["Appliquer du bicarbonate","Attendre de voir si ça fait mal","Rincer à l’eau courante propre au moins 15 minutes"],x:"Rincez tout de suite et longtemps, puis consultez un médecin."},pt:{q:"Salpicou ácido no olho de um trabalhador. O que fazer primeiro?",o:["Aplicar bicarbonato","Esperar para ver se dói","Lavar com água corrente limpa pelo menos 15 minutos"],x:"Lave imediatamente e durante muito tempo, depois procure ajuda médica."}},
 {a:0,en:{q:"Before exporting hazardous e-waste, what does the Basel Convention require?",o:["Prior written consent from the importing country","Only a sales invoice","Nothing if it is for recycling"],x:"The prior informed consent procedure applies even when the waste is going for recycling."},fr:{q:"Avant d’exporter des e-déchets dangereux, qu’exige la Convention de Bâle ?",o:["Le consentement écrit préalable du pays importateur","Une simple facture","Rien si c’est pour recyclage"],x:"La procédure de consentement préalable s’applique même pour le recyclage."},pt:{q:"Antes de exportar resíduos perigosos, o que exige a Convenção de Basileia?",o:["Consentimento escrito prévio do país importador","Só uma fatura","Nada se for para reciclagem"],x:"O procedimento de consentimento prévio aplica-se mesmo para reciclagem."}},
 {a:1,en:{q:"What is the best way to remove customer data from an old phone?",o:["Delete the photos","Encrypt it, then do a factory reset","Remove the battery"],x:"Encrypting before the reset makes leftover data unreadable."},fr:{q:"Comment effacer au mieux les données d’un vieux téléphone ?",o:["Supprimer les photos","Le chiffrer, puis réinitialiser","Retirer la batterie"],x:"Chiffrer avant la réinitialisation rend les données restantes illisibles."},pt:{q:"Qual a melhor forma de apagar os dados de um telemóvel antigo?",o:["Apagar as fotos","Encriptar e depois repor de fábrica","Tirar a bateria"],x:"Encriptar antes da reposição torna ilegíveis os dados que restem."}},
 {a:2,en:{q:"Which ROGEAP country’s e-waste law includes an advance eco-levy on imports?",o:["Mali","Chad","Ghana"],x:"Ghana’s Act 917 created an advance eco-levy, collected on imports since 2018."},fr:{q:"Quel pays du ROGEAP prévoit une écotaxe anticipée sur les importations ?",o:["Mali","Tchad","Ghana"],x:"La loi 917 du Ghana a créé une écotaxe anticipée, perçue depuis 2018."},pt:{q:"Que país do ROGEAP tem uma ecotaxa antecipada sobre importações?",o:["Mali","Chade","Gana"],x:"A Lei 917 do Gana criou uma ecotaxa antecipada, cobrada desde 2018."}},
 {a:0,en:{q:"In Nigeria, who must take back end-of-life equipment under the 2022 regulations?",o:["Manufacturers, importers, distributors and retailers","Only households","Only the government"],x:"They must also set up collection points and join a Producer Responsibility Organisation."},fr:{q:"Au Nigeria, qui doit reprendre les équipements en fin de vie selon le règlement de 2022 ?",o:["Fabricants, importateurs, distributeurs et détaillants","Seulement les ménages","Seulement l’État"],x:"Ils doivent aussi créer des points de collecte et adhérer à un éco-organisme."},pt:{q:"Na Nigéria, quem tem de retomar equipamentos em fim de vida segundo o regulamento de 2022?",o:["Fabricantes, importadores, distribuidores e retalhistas","Só as famílias","Só o Estado"],x:"Também têm de criar pontos de recolha e aderir a uma ORP."}},
 {a:1,en:{q:"Why do sorted, clean materials sell for more?",o:["Buyers like colours","Buyers pay for purity","They weigh more"],x:"Mixed or contaminated loads are downgraded."},fr:{q:"Pourquoi les matières triées et propres se vendent-elles plus cher ?",o:["Les acheteurs aiment les couleurs","Les acheteurs paient la pureté","Elles pèsent plus"],x:"Les lots mélangés ou souillés sont déclassés."},pt:{q:"Porque é que materiais separados e limpos valem mais?",o:["Os compradores gostam de cores","Os compradores pagam pela pureza","Pesam mais"],x:"Cargas misturadas ou sujas são desvalorizadas."}},
 {a:2,en:{q:"What makes a collection point succeed?",o:["A hidden location","No fixed emptying schedule","Visibility, clear containers and a regular pick-up"],x:"Points fail when nobody knows them or nobody empties them."},fr:{q:"Qu’est-ce qui fait réussir un point de collecte ?",o:["Un lieu caché","Aucun calendrier de ramassage","Visibilité, contenants clairs et ramassage régulier"],x:"Les points échouent quand personne ne les connaît ou ne les vide."},pt:{q:"O que faz um ponto de recolha funcionar?",o:["Um local escondido","Sem calendário de recolha","Visibilidade, recipientes claros e recolha regular"],x:"Os pontos falham quando ninguém os conhece ou esvazia."}}
];
/* merge into existing structures */
GUIDES.forEach(g => { Object.assign(g, GUIDE_META[g.k] || {}); const d = GUIDE_DEEP[g.k]; if (d) ["en","fr","pt"].forEach(l => { Object.assign(g[l], d[l]); }); });
NEW_GUIDES.forEach(g => GUIDES.push(g));
QUIZ.forEach((q, i) => { ["en","fr","pt"].forEach(l => { if (q[l] && QUIZ_X[i]) q[l].x = QUIZ_X[i][l]; }); });
QUIZ_MORE.forEach(q => QUIZ.push(q));
/* ===== Source registry: every factual claim in Learn points to one or more of these. Checked December 2026. ===== */
const SRC_CHECKED = "2026-12";
const SOURCES = {
 ewl_review:{org:"E-Waste Link",t:"Desk review of official databases and news (December 2026)",url:"",kind:"review"},
 sd2025:{org:"ScienceDirect (2025)",t:"Electronic wastes in sub-Saharan Africa: a critical review of impacts, regulatory responses and future perspectives",url:"https://www.sciencedirect.com/science/article/pii/S2772416625002840"},
 mdpi2023:{org:"MDPI, IJERPH (2023)",t:"Environmental injustice and electronic waste in Ghana: challenges and recommendations",url:"https://www.mdpi.com/1660-4601/21/1/25"},
 useepa_basel:{org:"US EPA",t:"New international requirements for electrical and electronic waste (Basel e-waste amendments, from 1 January 2025)",url:"https://www.epa.gov/hwgenerators/new-international-requirements-electrical-and-electronic-waste"},
 unitar_gem:{org:"UNITAR",t:"Global E-waste Monitor 2024: press release",url:"https://unitar.org/about/news-stories/press/global-e-waste-monitor-2024-electronic-waste-rising-five-times-faster-documented-e-waste-recycling"},
 iea_gh:{org:"IEA",t:"Hazardous and Electronic Waste Control and Management Act, 2016 (Act 917)",url:"https://www.iea.org/policies/25108-hazardous-and-electronic-waste-control-and-management-act-2016-act-917"},
 unosd_gh:{org:"Ghana EPA via UNOSD (2025)",t:"Experience of Extended Producer Responsibility in Ghana",url:"https://unosd.un.org/sites/unosd.un.org/files/session_4_ghana_epa.pdf"},
 sgs_gh:{org:"SGS / Ghana EPA",t:"Notice to importers and exporters of EEE: advance eco-levy under Act 917",url:"https://www.sgsgroup.us.com/-/media/local/ghana/documents/third-party-documents/regulatory-documents/notice-to-trade-renovo-ghana.pdf"},
 graphic_gh:{org:"Daily Graphic",t:"E-waste Fund accrues over GH¢60 million (EPA Act 2025, Act 1124)",url:"https://www.graphic.com.gh/news/general-news/ghana-news-e-waste-fund-accrues-over-ghc60-million.html"},
 gna_gh_2025:{org:"Ghana News Agency (Oct 2025)",t:"Ghana launches national e-waste collection drive",url:"https://gna.org.gh/2025/10/ghana-launches-national-e-waste-collection-drive-to-promote-circular-economy/"},
 ghtimes_hoc:{org:"Ghanaian Times",t:"E-waste Hand Over Centre inaugurated in Accra",url:"https://ghanaiantimes.com.gh/e-waste-hand-over-centre-inaugurated-in-accra"},
 seed_cwr:{org:"SEED",t:"City Waste Recycling",url:"https://seed.uno/node/225"},
 iea_ng:{org:"IEA",t:"National Environmental (Electrical/Electronic Sector) Regulations, 2022",url:"https://www.iea.org/policies/25119-national-environmental-electricalelectronic-sector-regulations-2022"},
 leap_ng:{org:"UNEP LEAP",t:"Nigeria: Electrical and Electronic Sector Regulations, S.I. 79 of 2022",url:"https://leap.unep.org/en/countries/ng/national-legislation/national-environmental-electrical-and-electronic-sector"},
 saicm_ng:{org:"SAICM Knowledge",t:"Nigeria: EPR guidance (2020) and 2022 amendment",url:"https://saicmknowledge.org/region/nigeria"},
 itu_ng:{org:"ITU",t:"E-waste country page: Nigeria",url:"https://www.itu.int/en/ITU-D/Environment/Pages/Priority-Areas/E-waste/Country%20Pages/Nigeria.aspx"},
 guardian_ng:{org:"The Guardian Nigeria",t:"Nigeria’s response to the global e-waste challenge (EPRON, accredited recyclers)",url:"https://guardian.ng/opinion/nigerias-response-to-the-global-e-waste-challenge/"},
 techcabal_ng:{org:"TechCabal",t:"All On invests US$1.5 million in Hinckley E-Waste Recycling",url:"https://techcabal.com/?p=168509"},
 nesrea_cc:{org:"NESREA",t:"Approved e-waste collection centres",url:"https://www.nesrea.gov.ng/wp-content/uploads/2023/05/approved_ewaste_collection_centres.pdf"},
 leap_ci:{org:"UNEP LEAP",t:"Côte d’Ivoire: Décret n° 2017-217 du 5 avril 2017",url:"https://leap.unep.org/en/countries/ci/national-legislation/decret-ndeg-2017-217-du-5-avril-2017-portant-gestion"},
 digitalmag_ci:{org:"Digital Mag CI",t:"DEEE : la Côte d’Ivoire mise sur un décret et le projet UPOPSI",url:"https://digitalmag.ci/?p=30302"},
 grimaldi_ci:{org:"Grimaldi (shipping notice)",t:"Côte d’Ivoire: registration and eco-fee programme for EEE and tyres",url:"https://www.grimaldi.co.uk/?p=175"},
 le360_ci:{org:"Le360 Afrique (Feb 2025)",t:"Côte d’Ivoire: ANAGED équipe plusieurs villes",url:"https://afrique.le360.ma/societe/cote-divoire-plusieurs-villes-dotees-de-materiels-pour-le-maintien-de-la-salubrite_YPQFZSTOTJCO5I2YV2LDSQOD5Y/"},
 pseau_cm:{org:"pS-Eau / MINEPDED",t:"Arrêté conjoint n° 005/MINEPDED/MINCOMMERCE du 24 octobre 2012 (texte)",url:"https://www.pseau.org/outils/ouvrages/minepded_arrete_conjoint_n_005_minepded_mincommerce_du_24_octobre_2012_fixant_les_conditions_specifiques_de_gestion_des_equipements_electriques_et_electroniques_ainsi_que_l_elimination_des_dechets_issus_de_ces_equipements_2012.pdf"},
 le360_cm:{org:"Le360 Afrique (2019)",t:"Yaoundé : inauguration du premier centre de collecte des DEEE",url:"https://afrique.le360.ma/autres-pays/societe/2019/04/03/25786-cameroun-yaounde-inauguration-du-premier-centre-de-collecte-des-dechets-electriques-et"},
 vp_sn:{org:"Vie publique Sénégal",t:"Loi n° 2023-15 du 2 août 2023 portant Code de l’Environnement",url:"https://www.vie-publique.sn/documents/7949/loi-n-2023-15-du-02-aout-2023-portant-code-de-l-environnement-7949"},
 ceracle_sn:{org:"CERACLE",t:"Les innovations majeures du nouveau code de l’environnement sénégalais",url:"https://ceracle.com/les-innovations-majeures-du-nouveau-code-de-lenvironnement-senegalaise-par-mamadou-sall-seck/"},
 pachamama_sn:{org:"Pachamama Sustainability",t:"Le Sénégal s’engage vers une législation plus forte des DEEE",url:"https://www.pachamama-sustainability.com/etudedecas/c94bwfgjsdrn24xaxaf3dz4o82xxaa"},
 reporterre_sn:{org:"Reporterre",t:"Au Sénégal, le business des déchets électroniques (Sénégal Numérique)",url:"https://reporterre.net/Au-Senegal-le-fructueux-business-des-dechets-electroniques-occidentaux"},
 osiris_sn:{org:"OSIRIS",t:"Traitement des DEEE : l’ADIE pour un positionnement sous-régional",url:"https://www.osiris.sn/traitement-des-dechets-des-equipements-electriques-et-electroniques-deee-l-adie.html"},
 afrik21_tg:{org:"Afrik 21",t:"Togo: 1,000 tons of electronic waste to be recycled in Lomé",url:"https://afrik21.africa/en/togo-in-lome-1000-tons-of-electronic-waste-will-be-recycled-by-2025/amp"},
 memoire_bj:{org:"Mémoire Online (2022 thesis)",t:"Proposition d’un système de recyclage des déchets d’électrification par le solaire au Bénin",url:"https://www.memoireonline.com/11/22/13449/m_Proposition-dun-systeme-de-recyclage-des-dechets-delectrification-par-le-solaire-au-Benin26.html"},
 insd_bf:{org:"PHASAO / INSD Burkina Faso (2026)",t:"Plan de gestion des DEEE du projet PHASAO",url:"https://www.insd.bf/sites/default/files/2026-03/PGDEEE_PHASAO_VF.pdf"},
 epa_sl_laws:{org:"EPA Sierra Leone",t:"Laws and regulations (EPA-SL Act, 2022)",url:"https://epa.gov.sl/laws-regulations/"},
 epa_sl_ev:{org:"EPA Sierra Leone (2025)",t:"Draft scheme: EV battery recycling, reuse, collection and disposal",url:"https://epa.gov.sl/wp-content/uploads/2025/03/EV-Battery-Recycling-Reuse-Recollection-and-Disposal.pdf"},
 epa_lr:{org:"EPA Liberia",t:"EPA’s history",url:"https://epa.gov.lr/about-epa/epas-history/"},
 informea_gw:{org:"InforMEA",t:"Guinea-Bissau: party documents (Basel notifications)",url:"https://www.informea.org/en/countries/gw/party-documents"},
 unep_bamako:{org:"UNEP (2020)",t:"Parties to the Bamako Convention reaffirm their commitment",url:"https://www.unep.org/news-and-stories/press-release/parties-bamako-convention-reaffirm-their-commitment-protect-africa"},
 esmap_tk:{org:"World Bank / ESMAP (2024)",t:"Off-Grid Solar E-Waste Management Toolkit",url:"https://www.esmap.org/publications/grid-solar-e-waste-management-toolkit"},
 gogla_tk_s:{org:"GOGLA",t:"E-Waste Toolkit",url:"https://gogla.org/climate/circularity-e-waste/e-waste-toolkit/"},
 gogla_bp_s:{org:"GOGLA",t:"Business Blueprints for E-waste Management",url:"https://gogla.org/guides-tools/business-blueprints-for-e-waste-management/"},
 gogla_res_s:{org:"GOGLA",t:"Circularity resources",url:"https://gogla.org/climate/circularity-e-waste/circularity-resources"},
 gem_s:{org:"ITU / UNITAR",t:"Global E-waste Monitor 2024",url:"https://www.itu.int/en/ITU-D/Environment/Pages/Publications/The-Global-E-waste-Monitor-2024.aspx"},
 dfid_s:{org:"UK FCDO (R4D)",t:"E-waste impacts and mitigation options in the off-grid renewable energy sector",url:"https://www.gov.uk/research-for-development-outputs/electronic-waste-e-waste-impacts-and-mitigation-options-in-the-off-grid-renewable-energy-sector"},
 itu_policy_s:{org:"ITU",t:"E-waste policy support",url:"https://www.itu.int/en/ITU-D/Environment/Pages/Priority-Areas/E-waste/National-WEEE-Policy-Support.aspx"},
 itu_learn_s:{org:"ITU",t:"E-waste learning resources",url:"https://www.itu.int/en/ITU-D/Environment/Pages/Toolbox/learning-opportunities.aspx"},
 basel_s:{org:"Basel Convention",t:"Basel Convention secretariat",url:"https://www.basel.int"},
 rogeap_pfm_s:{org:"ROGEAP PFM",t:"Who we are",url:"https://rogeappfm.com/who-we-are/"},
 ecowas_rogeap:{org:"ECOWAS (2022)",t:"ROGEAP steering committee: the 19 project countries",url:"https://www.ecowas.int/le-projet-regional-dacces-a-lelectricite-hors-reseau-rogeap-organise-son-second-comite-de-pilotage-le-10-novembre-2022-prochain/"}
};
/* ===== Country updates (October 2026) ===== */
(function(){
  const sn = COUNTRIES["Senegal"]; sn.st = "pending";
  sn.laws = [
   {n:"Loi n° 2023-15 du 2 août 2023 portant Code de l’Environnement",src:["vp_sn","ceracle_sn"],en:"New Environment Code replacing the 2001 code. Article 69 sets waste-management principles including the waste hierarchy and extended producer responsibility, and the code calls for a national strategy on hazardous waste.",fr:"Nouveau Code de l’environnement remplaçant celui de 2001. L’article 69 pose les principes de gestion des déchets, dont la hiérarchie des modes de traitement et la responsabilité élargie des producteurs, et le code prévoit une stratégie nationale sur les déchets dangereux.",pt:"Novo Código do Ambiente que substitui o de 2001. O artigo 69.º fixa os princípios de gestão de resíduos, incluindo a hierarquia de tratamento e a responsabilidade alargada do produtor, e o código prevê uma estratégia nacional para resíduos perigosos."},
   {n:"Draft WEEE decree and implementing orders (not yet confirmed as adopted)",src:["pachamama_sn","reporterre_sn"],en:"A draft decree with ministerial orders has been prepared and submitted. It would apply EPR through an eco-deposit paid by producers and importers to fund treatment.",fr:"Un projet de décret avec arrêtés d’application a été rédigé et soumis. Il appliquerait la REP via une éco-consignation payée par producteurs et importateurs pour financer le traitement.",pt:"Foi redigido e submetido um projeto de decreto com portarias de aplicação. Aplicaria a RAP através de uma eco-consignação paga por produtores e importadores para financiar o tratamento."}];
  sn.fac = [{n:"Sénégal Numérique SA (formerly ADIE) WEEE unit, Dakar",src:["osiris_sn","reporterre_sn"],en:"Public WEEE dismantling unit; the company has announced plans for a sub-regional recycling centre.",fr:"Unité publique de démantèlement de DEEE ; la société a annoncé un projet de centre de recyclage sous-régional.",pt:"Unidade pública de desmontagem de REEE; a empresa anunciou planos para um centro de reciclagem sub-regional."}];
  sn.note = {en:"Senegal’s 2023 Environment Code already recognises extended producer responsibility, and a dedicated WEEE decree has been drafted. Until it is adopted, general environment and hazardous-waste rules apply. Senegal was among the destinations of a large illegal e-waste shipment intercepted in 2023.",fr:"Le Code de l’environnement de 2023 reconnaît déjà la responsabilité élargie des producteurs, et un décret spécifique aux DEEE a été rédigé. En attendant son adoption, les règles générales s’appliquent. Le Sénégal figurait parmi les destinations d’un important envoi illégal intercepté en 2023.",pt:"O Código do Ambiente de 2023 já reconhece a responsabilidade alargada do produtor, e foi redigido um decreto próprio para REEE. Até à sua adoção, aplicam-se as regras gerais. O Senegal foi um dos destinos de um grande envio ilegal intercetado em 2023."};
  sn.nsrc = ["vp_sn","pachamama_sn","unitar_gem"];
  const sl = COUNTRIES["Sierra Leone"];
  sl.laws = [{n:"Environment Protection Agency Sierra Leone Act, 2022",src:["epa_sl_laws"],en:"Current law establishing the EPA and its environmental licensing powers.",fr:"Loi en vigueur créant l’EPA et ses pouvoirs d’autorisation environnementale.",pt:"Lei em vigor que cria a EPA e os seus poderes de licenciamento ambiental."}];
  sl.fac = [{n:"EPA draft scheme for EV battery recycling (2025)",src:["epa_sl_ev"],url:"https://epa.gov.sl/wp-content/uploads/2025/03/EV-Battery-Recycling-Reuse-Recollection-and-Disposal.pdf",en:"EPA-published draft scheme that notes the lack of a comprehensive framework for electronic and EV battery waste and proposes EPR-based options.",fr:"Projet publié par l’EPA qui constate l’absence de cadre complet pour les déchets électroniques et les batteries de véhicules électriques et propose des options fondées sur la REP.",pt:"Proposta publicada pela EPA que constata a falta de um quadro completo para resíduos eletrónicos e baterias de veículos elétricos e propõe opções baseadas na RAP."}];
  sl.note = {en:"No dedicated e-waste regulation was found. The EPA has begun planning for battery end-of-life management.",fr:"Aucune réglementation spécifique n’a été trouvée. L’EPA a commencé à planifier la gestion des batteries en fin de vie.",pt:"Não foi encontrada regulamentação própria. A EPA começou a planear a gestão de baterias em fim de vida."};
  sl.nsrc = ["sd2025","epa_sl_ev"];
  COUNTRIES["Liberia"].links = [["EPA Liberia","https://epa.gov.lr/about-epa/epas-history/"]];
  const SRC_MAP = {
   "Ghana":{nsrc:["sgs_gh","gna_gh_2025"],asrc:["gna_gh_2025","graphic_gh"],laws:[["iea_gh"],["iea_gh","unosd_gh"],["iea_gh"],["graphic_gh"]],fac:[["ghtimes_hoc"],["gna_gh_2025"],["seed_cwr"]]},
   "Nigeria":{nsrc:["itu_ng"],asrc:["itu_ng","guardian_ng"],laws:[["iea_ng","leap_ng"],["saicm_ng"],["leap_ng"]],fac:[["techcabal_ng","guardian_ng"],["guardian_ng"],["nesrea_cc"]]},
   "Côte d’Ivoire":{nsrc:["leap_ci"],asrc:["grimaldi_ci","le360_ci"],laws:[["leap_ci","digitalmag_ci"],["grimaldi_ci"]],fac:[["digitalmag_ci"]]},
   "Cameroon":{nsrc:["pseau_cm"],asrc:["pseau_cm"],laws:[["pseau_cm"],["pseau_cm"],["pseau_cm"]],fac:[["le360_cm"]]},
   "Senegal":{asrc:["reporterre_sn"]},
   "Togo":{nsrc:["sd2025"],fac:[["afrik21_tg"]]},
   "Benin":{nsrc:["memoire_bj","sd2025"],laws:[["memoire_bj"],["memoire_bj"],["memoire_bj"]]},
   "Burkina Faso":{nsrc:["sd2025","insd_bf"]},
   "Mali":{nsrc:["sd2025","unep_bamako"]},
   "Niger":{nsrc:["sd2025"]},
   "Guinea":{nsrc:["ewl_review"]},
   "Guinea-Bissau":{nsrc:["informea_gw","ewl_review"]},
   "Cabo Verde":{nsrc:["sd2025"]},
   "The Gambia":{nsrc:["sd2025"],laws:[["ewl_review"]]},
   "Liberia":{nsrc:["sd2025"],asrc:["epa_lr"],laws:[["epa_lr"]]},
   "Sierra Leone":{asrc:["epa_sl_laws"]},
   "Mauritania":{nsrc:["unitar_gem","ewl_review"]},
   "Chad":{nsrc:["mdpi2023"]},
   "Central African Republic":{nsrc:["ewl_review"]}
  };
  Object.keys(COUNTRIES).forEach(n => { const c = COUNTRIES[n], m = SRC_MAP[n] || {};
    if (m.nsrc) c.nsrc = m.nsrc; if (!c.nsrc) c.nsrc = ["ewl_review"];
    c.asrc = m.asrc || ["ewl_review"];
    c.laws.forEach((l, i) => { if (!l.src) l.src = (m.laws && m.laws[i]) || ["ewl_review"]; });
    c.fac.forEach((f, i) => { if (!f.src) f.src = (m.fac && m.fac[i]) || ["ewl_review"]; }); });
})();
/* ===== Guide corrections and sources ===== */
(function(){
  const fix = (k, part, idx, l, from, to) => { const g = GUIDES.find(x => x.k === k); if (!g) return; const arr = g[l][part]; if (arr && arr[idx] && arr[idx].indexOf(from) >= 0) arr[idx] = arr[idx].replace(from, to); else window.__fixMiss = (window.__fixMiss || []).concat(k + "/" + part + idx + "/" + l); };
  fix("panels","d",0,"en","Panels lose a little output each year, often under 1% for good-quality modules, so many retired panels still work.","Panels lose a little output each year, so many retired panels still work.");
  fix("panels","d",0,"fr","Un panneau perd un peu de rendement chaque année, souvent moins de 1 % pour un module de qualité ; beaucoup de panneaux retirés fonctionnent donc encore.","Un panneau perd un peu de rendement chaque année ; beaucoup de panneaux retirés fonctionnent donc encore.");
  fix("panels","d",0,"pt","Os painéis perdem um pouco de potência por ano, muitas vezes menos de 1% nos módulos de boa qualidade, por isso muitos painéis retirados ainda funcionam.","Os painéis perdem um pouco de potência por ano, por isso muitos painéis retirados ainda funcionam.");
  fix("batteries","d",1,"en","Many repurposers only reuse cells that keep a large share of their original capacity, often around 70 to 80 percent.","Decide the minimum capacity you will accept, agree it with buyers and print the tested value on the label.");
  fix("batteries","d",1,"fr","Beaucoup de reconditionneurs ne réutilisent que des cellules ayant gardé une grande part de leur capacité, souvent autour de 70 à 80 %.","Fixez la capacité minimale que vous acceptez, convenez-en avec vos acheteurs et indiquez la valeur mesurée sur l’étiquette.");
  fix("batteries","d",1,"pt","Muitos recondicionadores só reutilizam células que mantêm grande parte da capacidade original, muitas vezes cerca de 70 a 80%.","Defina a capacidade mínima que aceita, combine-a com os compradores e indique o valor medido no rótulo.");
  fix("transport","b",0,"en","Under the Basel Convention, exporting hazardous waste requires notifying the importing country and getting its written consent before shipment.","Since 1 January 2025, the Basel Convention controls international shipments of all e-waste, hazardous or not: export needs the prior written consent of the importing country and any transit countries.");
  fix("transport","b",0,"fr","Selon la Convention de Bâle, exporter des déchets dangereux exige de notifier le pays importateur et d’obtenir son accord écrit avant l’expédition.","Depuis le 1er janvier 2025, la Convention de Bâle contrôle les envois internationaux de tous les e-déchets, dangereux ou non : l’exportation exige l’accord écrit préalable du pays importateur et des pays de transit.");
  fix("transport","b",0,"pt","Pela Convenção de Basileia, exportar resíduos perigosos exige notificar o país importador e obter o seu consentimento escrito antes do envio.","Desde 1 de janeiro de 2025, a Convenção de Basileia controla os envios internacionais de todos os resíduos eletrónicos, perigosos ou não: exportar exige o consentimento escrito prévio do país importador e dos países de trânsito.");
  const t = GUIDES.find(x => x.k === "transport"); if (t){ t.en.s = "Exporting e-waste needs prior written consent."; t.fr.s = "Exporter des e-déchets exige un consentement écrit préalable."; t.pt.s = "Exportar resíduos eletrónicos exige consentimento escrito prévio."; }
  const q = QUIZ.find(x => x.en.q.indexOf("Basel Convention require") >= 0);
  if (q){ q.en.q = "Before exporting e-waste, what does the Basel Convention require since 2025?"; q.fr.q = "Avant d’exporter des e-déchets, qu’exige la Convention de Bâle depuis 2025 ?"; q.pt.q = "Antes de exportar resíduos eletrónicos, o que exige a Convenção de Basileia desde 2025?";
    q.en.x = "Since 1 January 2025 the consent procedure covers all e-waste shipments, hazardous or not, including those going for recycling."; q.fr.x = "Depuis le 1er janvier 2025, la procédure de consentement couvre tous les envois d’e-déchets, dangereux ou non, y compris pour recyclage."; q.pt.x = "Desde 1 de janeiro de 2025 o consentimento abrange todos os envios de resíduos eletrónicos, perigosos ou não, incluindo para reciclagem."; }
  const GSRC = {what:["gem_s","esmap_tk"],hazard:["gem_s","esmap_tk"],store:["gogla_tk_s","esmap_tk"],panels:["gogla_tk_s","esmap_tk"],repair:["gogla_bp_s","dfid_s"],business:["gogla_res_s","dfid_s"],partner:["gogla_res_s","esmap_tk"],rules:["basel_s","useepa_basel","unep_bamako","sd2025"],
    batteries:["gogla_tk_s","esmap_tk"],collect:["gogla_bp_s","esmap_tk"],ppe:["esmap_tk"],data:["itu_learn_s"],epr:["gogla_tk_s","iea_gh","iea_ng","grimaldi_ci","itu_policy_s"],takeback:["gogla_bp_s","esmap_tk"],transport:["useepa_basel","basel_s","unep_bamako","unitar_gem"],materials:["gogla_res_s","gem_s"]};
  GUIDES.forEach(g => { g.src = GSRC[g.k] || ["ewl_review"]; });
})();
/* ===== Resource library updates: ROGEAP links and new tools ===== */
(function(){
  const i = RESOURCES.findIndex(r => r.id === "rogeap");
  const rogeap = [
   {id:"rogeap",org:"ECOWAS / ROGEAP",type:"programme",aud:["company","government"],url:"https://rogeap.org",t:"ROGEAP official website",en:"News, calls and documents of the Regional Off-Grid Electricity Access Project in the 15 ECOWAS countries plus Cameroon, Central African Republic, Chad and Mauritania.",fr:"Actualités, appels et documents du Projet régional d’accès à l’électricité hors réseau dans les 15 pays de la CEDEAO, le Cameroun, la Centrafrique, le Tchad et la Mauritanie.",pt:"Notícias, convites e documentos do Projeto Regional de Acesso à Eletricidade Fora da Rede nos 15 países da CEDEAO, Camarões, República Centro-Africana, Chade e Mauritânia."},
   {id:"rogeap_pfm",org:"ROGEAP Project Fund Manager",type:"programme",aud:["company"],url:"https://rogeappfm.com",t:"ROGEAP PFM: grants and business support",en:"Grant calls, acceleration and risk-management support for off-grid solar SMEs, including environmental and social risk management.",fr:"Appels à subventions, accélération et appui à la gestion des risques pour les PME du solaire hors réseau, y compris les risques environnementaux et sociaux.",pt:"Convites a subvenções, aceleração e apoio à gestão de riscos para PME do solar fora da rede, incluindo riscos ambientais e sociais."},
   {id:"rogeap_aspire",org:"ROGEAP Project Fund Manager",type:"training",aud:["company","recycler"],url:"https://rogeappfm.com/aspire/",t:"ROGEAP ASPIRE: solar installer training",en:"Training and subsidised regional certification for solar installers, with strong support for women and young people.",fr:"Formation et certification régionale subventionnée des installateurs solaires, avec un fort soutien aux femmes et aux jeunes.",pt:"Formação e certificação regional subsidiada de instaladores solares, com forte apoio a mulheres e jovens."}];
  if (i >= 0) RESOURCES.splice(i, 1, ...rogeap); else RESOURCES.unshift(...rogeap);
  const es = RESOURCES.find(r => r.id === "esmap"); if (es) es.url = "https://www.esmap.org/publications/grid-solar-e-waste-management-toolkit";
  RESOURCES.push(
   {id:"basel_ew",org:"US EPA",type:"policy",aud:["company","recycler","government"],url:"https://www.epa.gov/hwgenerators/new-international-requirements-electrical-and-electronic-waste",t:"Basel e-waste amendments explained (in force 1 January 2025)",en:"Plain-language explainer: international shipments of all e-waste and scrap now need prior written consent from importing and transit countries.",fr:"Explication simple : les envois internationaux de tous les e-déchets et rebuts exigent désormais l’accord écrit préalable des pays importateurs et de transit.",pt:"Explicação simples: os envios internacionais de todos os resíduos eletrónicos e sucata exigem agora consentimento escrito prévio dos países importadores e de trânsito."},
   {id:"tdb",org:"TDB Group (2026)",type:"toolkit",aud:["company","government"],url:"https://www.tdbgroup.org/wp-content/uploads/2026/01/GUIDANCE-NOTE-FOR-MANAGEMENT-OF-E-WASTE-IN-TDBS-FINANCED-PROJECTS.pdf",t:"Guidance note on e-waste in financed projects",en:"A development bank’s practical guidance on e-waste management in the projects it finances, including solar home systems.",fr:"Guide pratique d’une banque de développement sur la gestion des e-déchets dans les projets qu’elle finance, dont les kits solaires.",pt:"Orientações práticas de um banco de desenvolvimento sobre resíduos eletrónicos nos projetos que financia, incluindo kits solares."},
   {id:"ssa_review",org:"ScienceDirect (2025)",type:"report",aud:["government"],url:"https://www.sciencedirect.com/science/article/pii/S2772416625002840",t:"E-waste in sub-Saharan Africa: impacts and regulatory responses",en:"Recent peer-reviewed review of e-waste impacts and the state of legislation country by country.",fr:"Revue scientifique récente des impacts des e-déchets et de l’état des législations pays par pays.",pt:"Revisão científica recente dos impactos e do estado da legislação país a país."});
  RESOURCES.forEach(r => { r.checked = SRC_CHECKED; });
})();
/* ===== Official collection lists, authority contacts, PROs and take-back (checked October 2026) ===== */
Object.assign(SOURCES, {
 nesrea_forms:{org:"NESREA",t:"Download forms: Extended Producer Responsibility (producers, PRO, recyclers, collectors)",url:"https://nesrea.gov.ng/download-forms",kind:"official"},
 nesrea_site:{org:"NESREA",t:"NESREA website: head-office contacts",url:"https://nesrea.gov.ng/2025/09/05",kind:"official"},
 unep_ng:{org:"UNEP (GEF)",t:"Nigeria acts to fight growing e-waste epidemic (EPRON registration requirement)",url:"https://www.unep.org/gef/news-and-stories/press-release/nigeria-acts-fight-growing-E-Waste-epidemic",kind:"official"},
 epron_dir:{org:"ConnectCiti (business directory)",t:"E-waste Producer Responsibility Organisation Nigeria: listing",url:"https://connectciti.com/listing/e-waste-producer-responsibility-organisation-nigeria",kind:"secondary"},
 lasepa_rfp:{org:"LASEPA / UNEP project",t:"E-waste collection centre contractor RfP (movement form requirements)",url:"https://www.lasepa.gov.ng/wp-content/uploads/2021/05/COLLECTION-RfP.pdf",kind:"official"},
 ewf_gh:{org:"Ghana E-Waste Fund",t:"Location of collection centres and operators; Fund contacts",url:"https://ewastefund.gov.gh/",kind:"official"},
 epa_gh_contact:{org:"Ghana EPA",t:"Contact us",url:"https://www.epa.gov.gh/new/contact-us/",kind:"official"},
 epa_gh_offices:{org:"Ghana EPA",t:"Regional and area offices",url:"https://www.epa.gov.gh/new/our-offices/",kind:"official"},
 ehpmp_app:{org:"Ghana EPA (EHPMP)",t:"E-waste disposal app",url:"https://ehpmp.epa.gov.gh/gh-wasteapp/",kind:"official"},
 anaged_ci:{org:"ANAGED",t:"Opérations de collecte et de traitement des déchets: contacts",url:"https://anaged.net/operations-de-collecte-et-de-traitement-des-dechets/",kind:"official"},
 minedd_dir:{org:"Les Pages Vertes CI (directory)",t:"MINEDD: listing",url:"https://lespagesvertesci.net/entreprise-661&minedd-ministere-de-l'environnement-et-du-developpement-durable-formation-recherche-developpement-ministeres-annuaire-agriculture-lespagesvertes",kind:"secondary"},
 wb_ci:{org:"World Bank (2026)",t:"Côte d’Ivoire project E&S document: WEEE actors and recommendations",url:"https://documents1.worldbank.org/curated/en/099061026215032121/pdf/P180059-a8288319-9b4e-4bcf-a2ac-6990e42853d8.pdf",kind:"official"},
 minepded_list:{org:"MINEPDED",t:"Répertoire des structures détentrices de permis environnemental (gestion des déchets)",url:"https://minepded.gov.cm/wp-content/uploads/2021/09/Liste-de-structures-d%C3%A9tentrices-de-Permis-environnemental.pdf",kind:"official"},
 minepded_permits:{org:"MINEPDED",t:"Permis environnementaux: procedure and contacts",url:"https://minepded.gov.cm/fr/services/permis-environnementaux/",kind:"official"},
 deec_job:{org:"Concoursn (job notice from DEEC)",t:"DEEC recrute: contact address",url:"https://concoursn.com/?p=37922",kind:"secondary"},
 deec_ocean:{org:"OceanExpert (directory)",t:"Direction de l’Environnement et des Etablissements Classés",url:"https://dev.oceanexpert.org/institution/17842",kind:"secondary"},
 epa_sl_contact:{org:"EPA Sierra Leone",t:"Contact",url:"https://epa.gov.sl/contact/",kind:"official"},
 epa_lr_contact:{org:"EPA Liberia",t:"Contact us",url:"https://epa.gov.lr/contact-us/",kind:"official"},
 nea_gm:{org:"National Environment Agency, The Gambia",t:"Contact",url:"https://www.nea.gm/contact/",kind:"official"},
 ange_ocean:{org:"OceanExpert (directory)",t:"ANGE Togo: postal address",url:"https://oceanexpert.org/expert/44290",kind:"secondary"},
 abe_decree:{org:"SGG Bénin",t:"Décret n° 2022-063: statuts de l’Agence béninoise pour l’Environnement (siège à Cotonou)",url:"https://sgg.gouv.bj/doc/decret-2022-063/download",kind:"official"},
 basel_cc:{org:"Basel Convention",t:"Country contacts: competent authorities and focal points",url:"https://www.basel.int/Countries/CountryContacts/tabid/1342/Default.aspx",kind:"official"}
});
Object.keys(SOURCES).forEach(k => { if (!SOURCES[k].kind) SOURCES[k].kind = k === "ewl_review" ? "review" : /gov|nesrea|epa|minepded|unep|itu|iea|worldbank|esmap|basel|informea|ecowas|rogeap|unitar|sgs/i.test(SOURCES[k].url + SOURCES[k].org) ? "official" : "secondary"; });
const BASEL_CC = "https://www.basel.int/Countries/CountryContacts/tabid/1342/Default.aspx";
const L3 = (en, fr, pt) => ({en, fr, pt});
const CONTACTS = {
 "Nigeria":{cc:"234",
  lists:[{id:"ng_nesrea",t:"Approved e-waste collection centres",org:"NESREA",date:"2023-05",url:"https://www.nesrea.gov.ng/wp-content/uploads/2023/05/approved_ewaste_collection_centres.pdf",src:["nesrea_cc"],
   scope:L3("Centres approved under the Circular Economy Approaches for the Electronics Sector in Nigeria project, all in Lagos State.","Centres agréés dans le cadre du projet d’économie circulaire pour l’électronique au Nigeria, tous dans l’État de Lagos.","Centros aprovados no âmbito do projeto de economia circular para a eletrónica na Nigéria, todos no estado de Lagos."),
   items:[
    {n:"3 CNSSL E-Waste Management Service",area:"Ibeju-Lekki",city:"Lagos",addr:"Off Ajah–Ibeju, Lekki Expressway, beside Ibeju-Lekki LGA",email:["adenolaogunkoya@gmail.com"]},
    {n:"E-Terra Technologies Ltd",area:"Amuwo-Odofin",city:"Lagos",addr:"Plot 750 Baale Shoba Street, Abule-Ado, off Badagry Expressway",email:["patrick.inoh@eterra.com.ng"]},
    {n:"Hinckley Recycling Nigeria Limited",area:"Ikeja",city:"Lagos",addr:"Sadiku Elemoro Street, off Watchtower Road, Gbogije, Ibeju, Lekki–Epe Expressway",email:["aclews@hinckley.com.ng"]},
    {n:"MRI Investment Ltd",area:"Ibeju-Lekki",city:"Lagos",addr:"Opposite Onosa Bus Stop, Lekki–Epe Expressway, Ibeju-Lekki LGA",email:["koyejoadejoye@gmail.com"]},
    {n:"Falcons Solutions Services",area:"Agege",city:"Lagos",addr:"LAWMA Transfer Loading Station, Agege",email:["falconssolutions@yahoo.com"]},
    {n:"MSC E-Waste (Agodo Collection Centre)",area:"Ikorodu",city:"Lagos",addr:"Behind Lami Gas Plant, Odonguyan Industrial Estate, Ikorodu",email:["mah4ril@yahoo.com"]},
    {n:"JDP Global Concept",area:"Alimosho",city:"Lagos",addr:"7 Antony Giwa Street, Isokan Estate, Ipaja, Ayobo",email:["jdpglobalconcept@gmail.com","fakoyachristopher@yahoo.com"]},
    {n:"Association of Vendors of Used Computers and Allied",area:"Ikeja",city:"Lagos",addr:"13, No. 17 Akinremi Street, Anifowoshe, Ikeja",email:["anyamaduagwu@gmail.com"]},
    {n:"Swiftvale Nigeria Ltd",area:"Ikorodu",city:"Lagos",addr:"Ikorodu Industrial Layout, Odogunya, Ikorodu",email:["info@swiftvale.com"]},
    {n:"EL-AS Tech Enterprise Ltd",area:"Ojo",city:"Lagos",addr:"Shop F1859/1857, Alaba International Market, Ala, Ojo",email:["bukharilyas11@gmail.com"]},
    {n:"Euglobe Solution Ltd",area:"Kosofe",city:"Lagos",addr:"Plot 5, Ebigbo Close, Ori Oke, Ogudu",email:["eugonyenri@yahoo.com"]},
    {n:"Leklinks Field Enterprises",area:"Kosofe",city:"Lagos",addr:"PWD Yard opposite Gate 1, Owode Onirin, beside Mukaz Tiger Iron Company, Ikorodu Road, Ketu",email:["agboola_olayeni@yahoo.com","olaide-olajide@yahoo.com"]},
    {n:"Tenda International Trade Nigeria Limited",area:"Amuwo-Odofin",city:"Lagos",addr:"Plot 7, Canal Avenue, Okota, Isolo",email:["info@tendainternationaltrade.com"]},
    {n:"Fadsuta Ventures",area:"Lagos Island",city:"Lagos",addr:"LAWMA Transfer Loading Station, Sura, Lagos Island",email:["g.awonuga@gmail.com"]},
    {n:"Ivarest Global",area:"Ojo",city:"Lagos",addr:"1 Capt. Olatuga Banjo Street, Imude-Shibiri, Ojo",email:["ivarestg@gmail.com"]},
    {n:"Obanijesu Logistics",area:"Alimosho",city:"Lagos",addr:"No. 8 Longe Babatunde Street, Isheri–Igando Road",email:["adeoyeolumuyiwa@gmail.com"]},
    {n:"Procycle Cleaning Services",area:"Agege",city:"Lagos",addr:"9 Olasoji Street, Oko-Oba, Agege",email:["holowoyo@yahoo.com"]},
    {n:"Recycle Points Limited",area:"Amuwo-Odofin",city:"Lagos",addr:"7th Avenue, A Close Junction, Festac Town",email:["mazi.ukonu@recyclepoints.com"]},
    {n:"Energy Return Ltd",area:"Amuwo-Odofin",city:"Lagos",addr:"Off Apapa–Oshodi Expressway, Mile 2",email:["pakeeno@yahoo.com"]},
    {n:"Horlag Recycling",area:"Epe",city:"Lagos",addr:"10 Atlantic Hall Road, Araga-Epe",email:["akinjobi.oladimeji@horlag.com"]},
    {n:"Darlton Consult",area:"Ojo",city:"Lagos",addr:"Km 15, Lagos–Badagry Expressway, Volkswagen, Ojo",email:["darltonconsult@gmail.com"]},
    {n:"Sustainabiliti Limited Centre",area:"Ikeja",city:"Lagos",addr:"Suite 11, 2nd Floor Ruby Block, All Seasons Plaza, 24 Lateef Jakande Road, Agidingbi, Ikeja",email:["info@sustainabiliti.com"]},
    {n:"Ecofield Nigeria Ltd",area:"Alimosho",city:"Lagos",addr:"19 Ifelodun Close, off Miran Road, Abule-Egba",email:["christokongo@yahoo.com"]},
    {n:"Eco-Recovery Management Limited",area:"Alimosho",city:"Lagos",addr:"Powerline Bus Stop, Isheri–Igando Road, Ikotun",email:["maryam@thermalinitiative.com"]},
    {n:"Street Waste Company Ltd",area:"Ikeja",city:"Lagos",addr:"17 Kodesho Street, Computer Village, Ikeja",email:["omo.a@swcl.com.ng"]}]}],
  auth:[{n:"National Environmental Standards and Regulations Enforcement Agency (NESREA)",role:L3("Regulator. Registers producers, PROs, recyclers and collectors under the EPR programme.","Régulateur. Enregistre producteurs, éco-organismes, recycleurs et collecteurs au titre de la REP.","Regulador. Regista produtores, ORP, recicladores e coletores no programa de RAP."),addr:"No. 56 Lome Crescent, Wuse Zone 7, Abuja",phone:["+234 915 399 3191"],email:["info@nesrea.gov.ng"],web:"https://nesrea.gov.ng",src:["nesrea_site"]}],
  pro:[{n:"E-waste Producer Responsibility Organisation Nigeria (EPRON)",desc:L3("Nigeria’s producer responsibility organisation for electronics. The revised regulations require manufacturers and importers, collection centres and recycling facilities to register with EPRON.","L’éco-organisme nigérian pour l’électronique. Le règlement révisé oblige fabricants et importateurs, centres de collecte et recycleurs à s’enregistrer auprès d’EPRON.","A organização de responsabilidade do produtor da Nigéria para eletrónica. O regulamento revisto obriga fabricantes, importadores, centros de recolha e recicladores a registar-se na EPRON."),addr:"13b Ikorodu–Ososun Road, Maryland, Lagos",src:["unep_ng","epron_dir"]}],
  forms:[{t:L3("NESREA EPR registration forms (producer, PRO, recycler, collector)","Formulaires REP de la NESREA (producteur, éco-organisme, recycleur, collecteur)","Formulários de RAP da NESREA (produtor, ORP, reciclador, coletor)"),url:"https://nesrea.gov.ng/download-forms",src:["nesrea_forms"]}],
  steps:L3(["Producers and importers: download the NESREA producer form, register with NESREA and subscribe to EPRON.","Collectors and recyclers: register with NESREA using the collector or recycler form, then register with EPRON.","Businesses with e-waste: hand it to an approved centre and ask for an e-waste movement form for your records.","Before you hand over, ask NESREA to confirm the centre’s current permit: NESREA has sealed non-compliant recycling facilities."],
   ["Producteurs et importateurs : téléchargez le formulaire producteur, enregistrez-vous auprès de la NESREA et adhérez à EPRON.","Collecteurs et recycleurs : enregistrez-vous auprès de la NESREA avec le formulaire adapté, puis auprès d’EPRON.","Entreprises détentrices : remettez vos e-déchets à un centre agréé et demandez un bordereau de mouvement.","Avant la remise, faites confirmer par la NESREA l’autorisation en cours du centre : des installations non conformes ont été fermées."],
   ["Produtores e importadores: descarregue o formulário de produtor, registe-se na NESREA e adira à EPRON.","Coletores e recicladores: registe-se na NESREA com o formulário respetivo e depois na EPRON.","Empresas com resíduos: entregue-os a um centro aprovado e peça um formulário de movimento.","Antes de entregar, peça à NESREA que confirme a licença atual do centro: instalações não conformes foram seladas."]),
  ssrc:["nesrea_forms","unep_ng","lasepa_rfp","nesrea_site"]},
 "Ghana":{cc:"233",
  lists:[{id:"gh_ewf",t:"Location of collection centres and operators",org:"Electrical and Electronic Waste Management Fund (E-Waste Fund)",date:"2026-10",url:"https://ewastefund.gov.gh/",src:["ewf_gh"],
   scope:L3("Collection centres and operators listed by Ghana’s E-Waste Fund.","Centres de collecte et opérateurs listés par le Fonds e-déchets du Ghana.","Centros de recolha e operadores listados pelo Fundo de Resíduos Eletrónicos do Gana."),
   items:[{n:"Presank Enterprise",city:"Kumasi",addr:"P.O. Box KS 7621, Kumasi",phone:["0598900989"]},
    {n:"Green Advocacy Ghana",city:"Accra",addr:"GhanaPost GPS GT-370-7711, Accra",phone:["0558885302"]},
    {n:"Eco-Partners",city:"Koforidua",addr:"P.O. Box KF 1424, Koforidua",phone:["0547347016"]},
    {n:"Greener Path Enterprise",city:"Tamale",addr:"Bamvim Road, Tamale (GhanaPost GPS NT-0246-2158)",phone:["0205160891"]}]}],
  auth:[{n:"Environmental Protection Authority (EPA)",role:L3("Regulator. Registers importers and manufacturers of electrical equipment and licenses e-waste operators. Regional offices nationwide.","Régulateur. Enregistre importateurs et fabricants d’équipements électriques et autorise les opérateurs. Bureaux régionaux dans tout le pays.","Regulador. Regista importadores e fabricantes de equipamentos elétricos e licencia operadores. Escritórios regionais em todo o país."),addr:"Head office, Accra Central (GhanaPost GPS GA-107-1998), P.O. Box M.326, Accra",phone:["050 669 4760","050 669 9466"],email:["info@epa.gov.gh"],web:"https://www.epa.gov.gh/new/our-offices/",src:["epa_gh_contact","epa_gh_offices"]},
   {n:"Electrical and Electronic Waste Management Fund (E-Waste Fund)",role:L3("Finances collection, recycling and incentives from the advance eco-levy. Ask here about collection centres and incentives.","Finance collecte, recyclage et incitations grâce à l’écotaxe. Renseignez-vous ici sur les centres et incitations.","Financia recolha, reciclagem e incentivos com a ecotaxa. Pergunte aqui sobre centros e incentivos."),addr:"No. 1 Rangoon Street, off 5th Avenue Extension, Cantonments, Accra (P.O. Box CT 8024)",phone:["0302 984 455","0800 392 783"],email:["info@ewastefund.gov.gh"],web:"https://ewastefund.gov.gh/",hours:"Mon–Fri 08:00–17:00",src:["ewf_gh"]}],
  pro:[{n:L3("Advance eco-levy and E-Waste Fund (no separate PRO)","Écotaxe anticipée et Fonds e-déchets (pas d’éco-organisme distinct)","Ecotaxa antecipada e Fundo (sem ORP separada)"),desc:L3("Importers and manufacturers register with the EPA and pay an advance eco-levy, collected for imports through a pre-shipment programme run with SGS. The levy funds collection and recycling through the E-Waste Fund.","Importateurs et fabricants s’enregistrent auprès de l’EPA et paient une écotaxe anticipée, perçue sur les importations via un programme avant expédition avec SGS. Elle finance collecte et recyclage via le Fonds.","Importadores e fabricantes registam-se na EPA e pagam uma ecotaxa antecipada, cobrada nas importações através de um programa com a SGS antes do envio. Financia a recolha e reciclagem através do Fundo."),src:["iea_gh","sgs_gh","ewf_gh"]}],
  take:[{n:L3("Retail collection bins (national e-waste collection drive)","Bacs de collecte en magasin (campagne nationale)","Contentores em lojas (campanha nacional)"),desc:L3("Branded e-waste containers at major shopping centres, starting with Melcom branches at North Industrial Area, Madina and Spintex (launched October 2025).","Conteneurs dans de grands centres commerciaux, à commencer par les magasins Melcom de North Industrial Area, Madina et Spintex (lancés en octobre 2025).","Contentores em grandes centros comerciais, começando pelas lojas Melcom de North Industrial Area, Madina e Spintex (lançados em outubro de 2025)."),src:["gna_gh_2025"]},
   {n:L3("EPA e-waste disposal app","Application e-déchets de l’EPA","App de resíduos eletrónicos da EPA"),desc:L3("EPA programme page for safe e-waste disposal.","Page du programme de l’EPA pour l’élimination sûre des e-déchets.","Página do programa da EPA para eliminação segura."),url:"https://ehpmp.epa.gov.gh/gh-wasteapp/",src:["ehpmp_app"]}],
  steps:L3(["Importers and manufacturers: register with the EPA and pay the advance eco-levy before goods are cleared.","Collectors, refurbishers and recyclers: apply to the EPA for the licence that matches your activity.","Businesses with e-waste: take it to a listed collection centre or ask the E-Waste Fund for the nearest operator.","Keep the receipt or handover note for every load."],
   ["Importateurs et fabricants : enregistrez-vous auprès de l’EPA et payez l’écotaxe anticipée avant le dédouanement.","Collecteurs, reconditionneurs et recycleurs : demandez à l’EPA la licence adaptée à votre activité.","Entreprises détentrices : apportez vos e-déchets à un centre listé ou demandez au Fonds l’opérateur le plus proche.","Gardez le reçu de chaque remise."],
   ["Importadores e fabricantes: registem-se na EPA e paguem a ecotaxa antes do desalfandegamento.","Coletores, recondicionadores e recicladores: peçam à EPA a licença adequada à atividade.","Empresas com resíduos: levem-nos a um centro listado ou peçam ao Fundo o operador mais próximo.","Guarde o recibo de cada entrega."]),
  ssrc:["iea_gh","sgs_gh","ewf_gh","epa_gh_contact"]},
 "Côte d’Ivoire":{cc:"225",lists:[],
  nolist:L3("No public list of approved WEEE operators was found. A 2026 World Bank document recommends that the authorities share the list of duly approved WEEE service providers; ask MINEDD or ANAGED for it.","Aucune liste publique des opérateurs DEEE agréés n’a été trouvée. Un document de la Banque mondiale de 2026 recommande que les autorités partagent la liste des prestataires agréés ; demandez-la au MINEDD ou à l’ANAGED.","Não foi encontrada lista pública de operadores aprovados. Um documento do Banco Mundial de 2026 recomenda que as autoridades partilhem a lista de prestadores aprovados; peça-a ao MINEDD ou à ANAGED."),nolsrc:["wb_ci"],
  auth:[{n:"Agence Nationale de Gestion des Déchets (ANAGED)",role:L3("National waste regulator; regional delegations across the country.","Régulateur national des déchets ; délégations régionales.","Regulador nacional de resíduos; delegações regionais."),addr:"Cocody II Plateaux Djibi 8e tranche, lot N°34, 08 BP 1043 Abidjan 08",phone:["+225 27 22 40 61 10"],email:["contact@anaged.ci"],web:"https://anaged.net",src:["anaged_ci"]},
   {n:"Ministère de l’Environnement et du Développement Durable (MINEDD)",role:L3("Ministry responsible for the WEEE decree and for approving waste operators.","Ministère chargé du décret DEEE et de l’agrément des opérateurs.","Ministério responsável pelo decreto REEE e pela aprovação de operadores."),addr:"Plateau, Cité Administrative, Tour D, 20 BP 650 Abidjan 20",phone:["+225 27 20 21 18 56"],src:["minedd_dir"]}],
  pro:[{n:L3("Eco-fee on electrical equipment (SGS Renovo programme)","Écotaxe sur les équipements électriques (programme SGS Renovo)","Ecotaxa sobre equipamentos elétricos (programa SGS Renovo)"),desc:L3("Exporters of new and used EEE and tyres to Côte d’Ivoire register on the SGS exporter portal to obtain the eco-fee certificate needed for customs clearance.","Les exportateurs d’EEE neufs et d’occasion et de pneus vers la Côte d’Ivoire s’enregistrent sur le portail SGS pour obtenir le certificat d’écotaxe exigé au dédouanement.","Os exportadores de EEE novos e usados e pneus para a Costa do Marfim registam-se no portal da SGS para obter o certificado da ecotaxa exigido no desalfandegamento."),src:["grimaldi_ci"]}],
  take:[{n:L3("Mobile operators’ collection campaigns","Campagnes de collecte des opérateurs mobiles","Campanhas de recolha das operadoras móveis"),desc:L3("MTN, Moov and Orange sometimes run annual collection campaigns; Côte d’Ivoire Recyclage (CIREC) collects and repairs used IT equipment.","MTN, Moov et Orange organisent parfois des campagnes annuelles ; Côte d’Ivoire Recyclage (CIREC) collecte et répare le matériel informatique.","A MTN, a Moov e a Orange fazem por vezes campanhas anuais; a Côte d’Ivoire Recyclage (CIREC) recolhe e repara equipamento informático."),src:["wb_ci"]}],
  steps:L3(["Importers: register through the SGS exporter portal and pay the eco-fee.","Operators: apply to the Ministry of Environment for approval before collecting or treating WEEE.","Businesses with e-waste: ask ANAGED or MINEDD for an approved operator and keep the handover document."],["Importateurs : enregistrez-vous sur le portail SGS et payez l’écotaxe.","Opérateurs : demandez l’agrément au ministère de l’Environnement avant de collecter ou traiter des DEEE.","Entreprises détentrices : demandez un opérateur agréé à l’ANAGED ou au MINEDD et gardez le document de remise."],["Importadores: registem-se no portal da SGS e paguem a ecotaxa.","Operadores: peçam aprovação ao ministério do Ambiente antes de recolher ou tratar REEE.","Empresas com resíduos: peçam à ANAGED ou ao MINEDD um operador aprovado e guardem o documento de entrega."]),
  ssrc:["grimaldi_ci","leap_ci","wb_ci"]},
 "Cameroon":{cc:"237",
  lists:[{id:"cm_minepded",t:"Répertoire des structures détentrices de permis environnemental (gestion des déchets)",org:"MINEPDED",date:"2021-09",url:"https://minepded.gov.cm/wp-content/uploads/2021/09/Liste-de-structures-d%C3%A9tentrices-de-Permis-environnemental.pdf",src:["minepded_list"],
   scope:L3("Official register of companies holding an environmental permit for waste activities, including some WEEE operators. Open the PDF for names, activities and contacts; confirm permits are still valid.","Registre officiel des structures titulaires d’un permis environnemental pour la gestion des déchets, dont des opérateurs DEEE. Ouvrez le PDF pour les noms, activités et contacts ; vérifiez la validité des permis.","Registo oficial das entidades com licença ambiental para gestão de resíduos, incluindo operadores de REEE. Abra o PDF para nomes, atividades e contactos; confirme a validade das licenças."),items:[]}],
  auth:[{n:"Ministère de l’Environnement, de la Protection de la Nature et du Développement Durable (MINEPDED)",role:L3("Issues environmental permits for waste collection, transport, storage, recovery and treatment, including WEEE.","Délivre les permis environnementaux de collecte, transport, stockage, valorisation et traitement des déchets, DEEE compris.","Emite licenças ambientais para recolha, transporte, armazenamento, valorização e tratamento de resíduos, incluindo REEE."),addr:"Immeuble Ministériel No. 2, P.O. Box 320, Yaoundé",phone:["+237 222 23 34 23"],email:["contacts@minepded.gov.cm"],web:"https://minepded.gov.cm/fr/services/permis-environnementaux/",src:["minepded_permits"]}],
  pro:[],
  take:[{n:"WEEECAM, Yaoundé",desc:L3("Collection point run by Solidarité Technologique and La Guilde.","Point de collecte géré par Solidarité Technologique et La Guilde.","Ponto de recolha gerido pela Solidarité Technologique e La Guilde."),src:["le360_cm"]}],
  steps:L3(["Operators: apply to MINEPDED for an environmental permit for each waste activity you carry out.","Businesses with e-waste: choose an operator from the MINEPDED register and check its permit covers WEEE."],["Opérateurs : demandez au MINEPDED un permis environnemental pour chaque activité.","Entreprises détentrices : choisissez un opérateur du registre et vérifiez que son permis couvre les DEEE."],["Operadores: peçam ao MINEPDED uma licença ambiental para cada atividade.","Empresas com resíduos: escolham um operador do registo e confirmem que a licença abrange REEE."]),
  ssrc:["minepded_permits","pseau_cm"]},
 "Senegal":{cc:"221",lists:[],
  auth:[{n:"Direction de l’Environnement et des Établissements Classés (DEEC)",role:L3("Environment directorate of the Ministry; responsible for classified installations and pollution control.","Direction du ministère chargée des installations classées et de la lutte contre les pollutions.","Direção do ministério responsável por instalações classificadas e controlo da poluição."),addr:"Parc forestier de Hann, Route des Pères Maristes, BP 4055, Dakar",phone:["+221 33 859 14 59","+221 33 826 01 17"],src:["deec_job","deec_ocean"]}],
  pro:[{n:L3("Planned eco-organisation","Éco-organisme en projet","Eco-organização prevista"),desc:L3("The draft WEEE framework would create an eco-organisation and an eco-deposit paid by producers and importers. Not yet confirmed as adopted.","Le projet de cadre DEEE prévoit un éco-organisme et une éco-consignation payée par producteurs et importateurs. Adoption non confirmée.","O projeto prevê uma eco-organização e uma eco-consignação paga por produtores e importadores. Adoção não confirmada."),src:["pachamama_sn","reporterre_sn"]}],take:[],ssrc:["pachamama_sn"]},
 "Sierra Leone":{cc:"232",lists:[],auth:[{n:"Environment Protection Agency Sierra Leone (EPA-SL)",role:L3("Environmental licensing authority.","Autorité d’autorisation environnementale.","Autoridade de licenciamento ambiental."),addr:"38 Freetown Road, Wilberforce Village, Freetown",phone:["+232 88 908 951"],email:["info@epa.gov.sl"],web:"https://epa.gov.sl/contact/",hours:"Mon–Thu 08:00–16:45, Fri 08:00–15:30",src:["epa_sl_contact"]}],pro:[],take:[]},
 "Liberia":{cc:"231",lists:[],auth:[{n:"Environmental Protection Agency of Liberia (EPA)",role:L3("Environmental licensing and permits; 24/7 incident hotline +231 888 608 224.","Licences et permis environnementaux ; ligne d’urgence 24h/24 +231 888 608 224.","Licenças e autorizações ambientais; linha de emergência 24h +231 888 608 224."),addr:"Bright Building 302-A, Old CID Road, Mamba Point, 1000 Monrovia 10 (P.O. Box 4024)",phone:["+231 778 672 788"],email:["info@epa.gov.lr"],web:"https://epa.gov.lr/contact-us/",hours:"Mon–Fri 08:00–17:00",src:["epa_lr_contact"]}],pro:[],take:[]},
 "The Gambia":{cc:"220",lists:[],auth:[{n:"National Environment Agency (NEA)",role:L3("Environmental regulator; receives reports and enquiries.","Régulateur environnemental ; reçoit signalements et demandes.","Regulador ambiental; recebe denúncias e pedidos."),addr:"Jimpex Road, Kanifing Industrial Area, Serrekunda (P.O. Box 48, Banjul)",phone:["+220 439942"],email:["info@nea.gm"],web:"https://www.nea.gm/contact/",src:["nea_gm"]}],pro:[],take:[]},
 "Togo":{cc:"228",lists:[],auth:[{n:"Agence Nationale de Gestion de l’Environnement (ANGE)",role:L3("National environment management agency (environmental assessment and monitoring).","Agence nationale de gestion de l’environnement (évaluation et suivi environnementaux).","Agência nacional de gestão do ambiente (avaliação e acompanhamento)."),addr:"01 BP 2244, Lomé",src:["ange_ocean"]}],pro:[],take:[{n:"African Global Recycling / Moi Jeu Tri",desc:L3("WEEE collection and repair or recycling programme in Lomé.","Programme de collecte et réparation ou recyclage de DEEE à Lomé.","Programa de recolha e reparação ou reciclagem de REEE em Lomé."),src:["afrik21_tg"]}]},
 "Benin":{cc:"229",lists:[],auth:[{n:"Agence béninoise pour l’Environnement (ABE)",role:L3("Public environment agency under the ministry in charge of the environment; head office in Cotonou. No public contact details were found.","Agence publique sous tutelle du ministère de l’Environnement ; siège à Cotonou. Aucune coordonnée publique trouvée.","Agência pública sob tutela do ministério do Ambiente; sede em Cotonu. Não foram encontrados contactos públicos."),addr:"Cotonou",src:["abe_decree"]}],pro:[],take:[]}
};
/* ===== Environmental impacts and health & safety for every lesson ===== */
Object.assign(SOURCES, {
 who_ew:{org:"WHO (2024)",t:"Electronic waste (e-waste): fact sheet",url:"https://www.who.int/news-room/fact-sheets/detail/electronic-waste-%28e-waste%29",kind:"official"},
 who_child:{org:"WHO (2024)",t:"Children and digital dumpsites: e-waste and health (Q&A)",url:"https://www.who.int/news-room/q-a-detail/children-and-digital-dumpsites-e-waste-and-health",kind:"official"},
 irena_pv:{org:"IRENA / IEA-PVPS (via BIFA)",t:"End-of-Life Management: Solar Photovoltaic Panels",url:"https://bifa.de/en/publications/further-publications/end-of-life-management-solar-photovoltaic-panels",kind:"secondary"},
 iea_pvps:{org:"pv magazine (IEA-PVPS report)",t:"Health risks of PV panels in landfills: summary of the IEA-PVPS report",url:"https://www.pv-magazine.com/?p=24454",kind:"secondary"},
 un_dg:{org:"Transport Community / French competent authority",t:"Legal regime for transport of batteries (UN Model Regulations, ADR, SP 376, P908)",url:"https://transport-community.org/wp-content/uploads/2024/12/10-Legal-regime-for-transport-of-batteries-France.pdf",kind:"official"},
 icao_dg:{org:"ICAO Dangerous Goods Panel",t:"Special Provision A154 and SP 376: damaged or defective lithium batteries",url:"https://www.icao.int:443/safety/DangerousGoods/DGP26/DGP.26.WP.047.6.EN.pdf",kind:"official"},
 basel_tg:{org:"InforMEA / Basel COP",t:"Technical guidelines on transboundary movements of e-waste and used equipment (waste vs non-waste)",url:"https://www.informea.org/en/decision/technical-guidelines-transboundary-movements-electrical-and-electronic-waste-and-used-4",kind:"official"}
});
const GUIDE_EHS = {
 what:{en:{env:["E-waste dumped or burned releases metals and persistent chemicals into soil, water and air, and the valuable materials inside are lost for good.","Collecting and recycling keeps metals such as copper and aluminium in use and reduces mining."],hs:["Informal recycling can expose workers to more than a thousand harmful substances, including lead, mercury and dioxins.","Children and pregnant women are the most vulnerable to these exposures."]},
  fr:{env:["Les e-déchets déversés ou brûlés libèrent métaux et produits persistants dans le sol, l’eau et l’air, et leurs matières précieuses sont perdues.","Collecter et recycler maintient en usage des métaux comme le cuivre et l’aluminium et réduit l’extraction minière."],hs:["Le recyclage informel peut exposer les travailleurs à plus d’un millier de substances nocives, dont le plomb, le mercure et les dioxines.","Les enfants et les femmes enceintes sont les plus vulnérables."]},
  pt:{env:["Resíduos despejados ou queimados libertam metais e químicos persistentes no solo, na água e no ar, e os materiais valiosos perdem-se.","Recolher e reciclar mantém em uso metais como o cobre e o alumínio e reduz a mineração."],hs:["A reciclagem informal pode expor os trabalhadores a mais de mil substâncias nocivas, incluindo chumbo, mercúrio e dioxinas.","Crianças e grávidas são as mais vulneráveis."]}},
 hazard:{en:{env:["Lead, cadmium and mercury do not break down; once in soil or sediment they stay for decades and enter crops and fish.","Smoke from burning cables and plastics carries dioxins and furans that settle on land and water far from the fire."],hs:["Lead exposure, even at low levels, harms children’s brain development; mercury can cross the placenta.","Acid causes chemical burns, and lithium battery fires release toxic, corrosive gases."]},
  fr:{env:["Le plomb, le cadmium et le mercure ne se dégradent pas : une fois dans le sol ou les sédiments, ils y restent des décennies et passent dans les cultures et les poissons.","La fumée des câbles et plastiques brûlés transporte dioxines et furanes, qui retombent loin du feu."],hs:["Même à faible dose, le plomb nuit au développement du cerveau de l’enfant ; le mercure peut traverser le placenta.","L’acide provoque des brûlures chimiques, et les feux de batteries lithium dégagent des gaz toxiques et corrosifs."]},
  pt:{env:["O chumbo, o cádmio e o mercúrio não se degradam: no solo ou nos sedimentos ficam décadas e entram nas culturas e nos peixes.","O fumo de cabos e plásticos queimados leva dioxinas e furanos que caem longe do fogo."],hs:["Mesmo em doses baixas, o chumbo prejudica o desenvolvimento cerebral das crianças; o mercúrio pode atravessar a placenta.","O ácido causa queimaduras químicas, e os incêndios de baterias de lítio libertam gases tóxicos e corrosivos."]}},
 store:{en:{env:["A leaking battery store can contaminate soil and groundwater with lead and acid; containment trays stop this at low cost.","Rainwater running through an open store carries contamination off site, so keep stores covered."],hs:["Lithium battery fires can reignite hours later; keep damaged cells isolated and monitor them.","Acid mist and lead dust build up in closed rooms; ventilate and clean with damp methods."]},
  fr:{env:["Un stock de batteries qui fuit peut contaminer sol et nappe phréatique par le plomb et l’acide ; des bacs de rétention l’évitent à faible coût.","L’eau de pluie qui traverse un stock ouvert emporte la pollution hors du site : couvrez vos stocks."],hs:["Un feu de batteries lithium peut repartir des heures plus tard : isolez et surveillez les cellules abîmées.","Brouillard acide et poussière de plomb s’accumulent dans les locaux fermés : aérez et nettoyez à l’humide."]},
  pt:{env:["Um armazém de baterias com fugas pode contaminar o solo e a água subterrânea com chumbo e ácido; tabuleiros de contenção evitam-no a baixo custo.","A água da chuva que atravessa um armazém aberto leva a contaminação para fora; mantenha-o coberto."],hs:["Um incêndio de baterias de lítio pode reacender horas depois; isole e vigie as células danificadas.","Névoa ácida e poeira de chumbo acumulam-se em salas fechadas; ventile e limpe com métodos húmidos."]}},
 panels:{en:{env:["Panels are mostly glass by weight, with small amounts of lead in solder and, in thin-film types, cadmium. Broken fragments left in the open can leach these metals over time.","Recycling recovers glass, aluminium, copper and silver; landfilling wastes them."],hs:["Broken glass causes cuts; frames and back sheets can have sharp edges.","A panel in daylight still produces voltage even when disconnected; cover the front before handling wiring."]},
  fr:{env:["Un panneau est surtout du verre en poids, avec un peu de plomb dans les soudures et, pour les couches minces, du cadmium. Des fragments laissés à l’air libre peuvent libérer ces métaux avec le temps.","Le recyclage récupère verre, aluminium, cuivre et argent ; la mise en décharge les perd."],hs:["Le verre cassé coupe ; cadres et films arrière peuvent avoir des arêtes vives.","Au jour, un panneau débranché produit encore une tension : couvrez la face avant avant de toucher au câblage."]},
  pt:{env:["Em peso, um painel é sobretudo vidro, com pouco chumbo na solda e, nos de película fina, cádmio. Fragmentos ao ar livre podem libertar estes metais com o tempo.","A reciclagem recupera vidro, alumínio, cobre e prata; o aterro desperdiça-os."],hs:["O vidro partido corta; molduras e películas traseiras podem ter arestas afiadas.","À luz do dia, um painel desligado ainda produz tensão; cubra a frente antes de mexer na cablagem."]}},
 repair:{en:{env:["Every year of extra use avoids the materials, energy and emissions needed to make a replacement product.","Replaced parts are still e-waste; collect them separately instead of discarding them."],hs:["Soldering releases fumes; work in a ventilated area and use lead-free solder where possible.","Capacitors in inverters and controllers can hold a dangerous charge after switch-off; discharge them before touching."]},
  fr:{env:["Chaque année d’usage supplémentaire évite les matières, l’énergie et les émissions d’un produit de remplacement.","Les pièces remplacées restent des e-déchets : collectez-les à part au lieu de les jeter."],hs:["La soudure dégage des fumées : travaillez dans un lieu aéré et utilisez de la soudure sans plomb si possible.","Les condensateurs des onduleurs et régulateurs peuvent garder une charge dangereuse après coupure : déchargez-les avant de toucher."]},
  pt:{env:["Cada ano de uso adicional evita os materiais, a energia e as emissões de um produto de substituição.","As peças substituídas continuam a ser resíduos; recolha-as à parte em vez de as deitar fora."],hs:["A soldadura liberta fumos; trabalhe num local ventilado e use solda sem chumbo sempre que possível.","Os condensadores de inversores e reguladores podem manter uma carga perigosa depois de desligados; descarregue-os antes de tocar."]}},
 business:{en:{env:["Cherry-picking only valuable parts and dumping the rest moves pollution elsewhere; plan for every fraction you accept.","Clean, sorted fractions go to proper recyclers and replace newly mined material."],hs:["Scaling up multiplies exposure; budget for protective equipment, ventilation and health checks from the start.","Never employ children, and keep them away from work areas."]},
  fr:{env:["Ne garder que les parties rentables et jeter le reste déplace la pollution : prévoyez une filière pour chaque fraction acceptée.","Des fractions propres et triées partent chez de vrais recycleurs et remplacent des matières extraites."],hs:["Grandir multiplie l’exposition : budgétez équipements de protection, ventilation et suivi médical dès le départ.","N’employez jamais d’enfants et tenez-les loin des zones de travail."]},
  pt:{env:["Ficar só com as partes valiosas e despejar o resto apenas desloca a poluição; planeie um destino para cada fração aceite.","Frações limpas e separadas vão para recicladores adequados e substituem material extraído."],hs:["Crescer multiplica a exposição; preveja equipamento de proteção, ventilação e vigilância de saúde desde o início.","Nunca empregue crianças e mantenha-as longe das zonas de trabalho."]}},
 partner:{en:{env:["A partner who dumps or burns your waste causes the same harm as if you did it yourself.","Ask for evidence of where residues go, not just where valuable metals are sold."],hs:["Check that partner workers wear protective equipment and that the site has washing facilities.","Avoid partners whose sites are near homes, schools or water sources."]},
  fr:{env:["Un partenaire qui déverse ou brûle vos déchets cause le même tort que si vous le faisiez.","Demandez des preuves de la destination des résidus, pas seulement des métaux vendus."],hs:["Vérifiez que les travailleurs du partenaire portent des protections et que le site a des installations de lavage.","Évitez les partenaires installés près d’habitations, d’écoles ou de points d’eau."]},
  pt:{env:["Um parceiro que despeja ou queima os seus resíduos causa o mesmo dano como se fosse você.","Peça provas do destino dos resíduos, não só dos metais vendidos."],hs:["Confirme que os trabalhadores do parceiro usam equipamento de proteção e que há instalações para lavagem.","Evite parceiros com instalações perto de casas, escolas ou fontes de água."]}},
 rules:{en:{env:["Rules exist mainly to protect soil, water and air from hazardous waste; following them is the minimum, not the goal.","Since 2025, all international e-waste shipments need prior consent, which helps stop dumping in the region."],hs:["Many permits require basic worker protection, first aid and training; check what yours requires.","Keep records of incidents such as spills, fires or injuries; authorities may ask for them."]},
  fr:{env:["Les règles protègent surtout le sol, l’eau et l’air des déchets dangereux ; les respecter est un minimum, pas un objectif.","Depuis 2025, tout envoi international d’e-déchets exige un accord préalable, ce qui aide à freiner les déversements dans la région."],hs:["Beaucoup d’autorisations exigent une protection de base, des premiers secours et une formation : vérifiez les vôtres.","Notez les incidents (fuites, feux, blessures) ; les autorités peuvent les demander."]},
  pt:{env:["As regras protegem sobretudo o solo, a água e o ar dos resíduos perigosos; cumpri-las é o mínimo, não o objetivo.","Desde 2025, todos os envios internacionais exigem consentimento prévio, o que ajuda a travar despejos na região."],hs:["Muitas licenças exigem proteção básica, primeiros socorros e formação; veja o que a sua exige.","Registe incidentes como derrames, incêndios ou ferimentos; as autoridades podem pedi-los."]}},
 batteries:{en:{env:["Lead is highly recyclable when batteries reach a licensed smelter; acid poured on the ground acidifies soil and water.","Lithium batteries contain cobalt, nickel or manganese that are valuable to recover and harmful when dumped."],hs:["Damaged lithium cells can go into thermal runaway: rapid heating, venting and fire.","Battery electrolytes are corrosive or flammable; avoid skin contact and do not breathe vapours from damaged cells."]},
  fr:{env:["Le plomb se recycle très bien lorsque les batteries arrivent chez un fondeur agréé ; l’acide versé au sol acidifie sol et eau.","Les batteries lithium contiennent cobalt, nickel ou manganèse, précieux à récupérer et nocifs s’ils sont jetés."],hs:["Une cellule lithium abîmée peut s’emballer thermiquement : échauffement rapide, dégazage et feu.","Les électrolytes sont corrosifs ou inflammables : évitez le contact avec la peau et les vapeurs des cellules abîmées."]},
  pt:{env:["O chumbo recicla-se muito bem quando as baterias chegam a uma fundição licenciada; o ácido despejado no chão acidifica solo e água.","As baterias de lítio contêm cobalto, níquel ou manganês, valiosos de recuperar e nocivos se despejados."],hs:["Uma célula de lítio danificada pode entrar em fuga térmica: aquecimento rápido, libertação de gases e fogo.","Os eletrólitos são corrosivos ou inflamáveis; evite contacto com a pele e os vapores de células danificadas."]}},
 collect:{en:{env:["A collection point that is not emptied becomes an informal dump; agree removal before you open.","Separate collection keeps batteries out of household waste and open burning."],hs:["Members of the public may drop off damaged batteries; train staff to spot swollen, leaking or hot items.","Provide gloves and a sand bucket at every point that accepts batteries."]},
  fr:{env:["Un point de collecte jamais vidé devient une décharge informelle : convenez de l’enlèvement avant d’ouvrir.","La collecte séparée évite que les batteries finissent dans les ordures ou brûlées."],hs:["Le public peut déposer des batteries abîmées : formez le personnel à repérer gonflement, fuite ou chaleur.","Prévoyez gants et seau de sable à chaque point qui accepte des batteries."]},
  pt:{env:["Um ponto de recolha que não é esvaziado torna-se uma lixeira informal; combine a remoção antes de abrir.","A recolha separada evita que as baterias acabem no lixo doméstico ou queimadas."],hs:["O público pode entregar baterias danificadas; forme a equipa para detetar inchaço, fugas ou calor.","Tenha luvas e um balde de areia em cada ponto que aceite baterias."]}},
 ppe:{en:{env:["Wash water from cleaning work clothes and tools can carry lead dust; do not pour it onto bare ground or into drains near water sources.","Collect used gloves and masks from dismantling as contaminated waste."],hs:["Lead dust is carried home on clothes and hands and can expose families, especially children.","Heat, noise and repetitive work also cause injuries; plan breaks and rotate tasks."]},
  fr:{env:["L’eau de lavage des vêtements et outils peut contenir de la poussière de plomb : ne la versez pas sur le sol nu ni près des points d’eau.","Collectez gants et masques usagés du démantèlement comme déchets contaminés."],hs:["La poussière de plomb rapportée sur les vêtements et les mains expose la famille, surtout les enfants.","Chaleur, bruit et gestes répétitifs blessent aussi : prévoyez des pauses et faites tourner les tâches."]},
  pt:{env:["A água de lavar roupa e ferramentas pode levar poeira de chumbo; não a despeje no chão nem perto de fontes de água.","Recolha luvas e máscaras usadas na desmontagem como resíduos contaminados."],hs:["A poeira de chumbo levada para casa na roupa e nas mãos expõe a família, sobretudo as crianças.","Calor, ruído e trabalho repetitivo também causam lesões; preveja pausas e rode as tarefas."]}},
 data:{en:{env:["Fear of data leaks makes businesses hoard old devices; a trusted wiping service releases them for reuse.","Physically destroyed drives are still e-waste and should go to a recycler."],hs:["Drilling or crushing drives can throw fragments; wear eye protection.","Do not open hard drives by hand; some contain strong magnets and sharp platters."]},
  fr:{env:["La peur des fuites de données pousse à stocker les vieux appareils ; un service d’effacement de confiance les libère pour le réemploi.","Les disques détruits restent des e-déchets et doivent aller au recyclage."],hs:["Percer ou broyer des disques projette des fragments : portez des lunettes.","N’ouvrez pas de disques durs à la main : aimants puissants et plateaux tranchants."]},
  pt:{env:["O receio de fugas de dados leva a guardar aparelhos velhos; um serviço de apagamento fiável liberta-os para reutilização.","Discos destruídos continuam a ser resíduos e devem ir para reciclagem."],hs:["Furar ou esmagar discos projeta fragmentos; use óculos.","Não abra discos rígidos à mão; têm ímanes fortes e pratos cortantes."]}},
 epr:{en:{env:["EPR funds collection where it is most needed, including rural areas where solar products are sold.","Fees linked to product design can reward longer-lasting, repairable products."],hs:["EPR schemes usually require that collectors and recyclers meet worker-safety standards.","As a producer, choose partners whose safety practices you can verify."]},
  fr:{env:["La REP finance la collecte là où elle manque le plus, y compris en zone rurale où se vendent les produits solaires.","Des contributions liées à la conception peuvent récompenser les produits durables et réparables."],hs:["Les dispositifs de REP exigent en général que collecteurs et recycleurs respectent des normes de sécurité.","En tant que producteur, choisissez des partenaires dont vous pouvez vérifier les pratiques."]},
  pt:{env:["A RAP financia a recolha onde mais falta, incluindo zonas rurais onde se vendem produtos solares.","Taxas ligadas ao design podem premiar produtos duradouros e reparáveis."],hs:["Os sistemas de RAP exigem normalmente que coletores e recicladores cumpram normas de segurança.","Como produtor, escolha parceiros cujas práticas possa verificar."]}},
 takeback:{en:{env:["Returning products to a central point stops them being burned or dumped in villages without waste services.","Refurbishing returned units gives them a second life and lowers the need for new imports."],hs:["Agents carrying returned batteries in vehicles must secure them and know what to do if one heats up.","Do not let agents store returns at home; use a branch store."]},
  fr:{env:["Ramener les produits vers un point central évite qu’ils soient brûlés ou jetés dans des villages sans service de déchets.","Reconditionner les retours leur donne une seconde vie et réduit les importations neuves."],hs:["Les agents qui transportent des batteries doivent les caler et savoir réagir si l’une chauffe.","Les agents ne doivent pas stocker les retours chez eux : utilisez le dépôt d’agence."]},
  pt:{env:["Levar os produtos a um ponto central evita que sejam queimados ou despejados em aldeias sem serviço de resíduos.","Recondicionar as devoluções dá-lhes segunda vida e reduz novas importações."],hs:["Os agentes que transportam baterias devem fixá-las e saber reagir se uma aquecer.","Os agentes não devem guardar devoluções em casa; use o armazém da filial."]}},
 transport:{en:{env:["Exporting to a country without sound treatment only moves the harm; the consent process exists to prevent this.","Shipping full, well-documented loads reduces transport emissions and the risk of loss."],hs:["Waste batteries are dangerous goods: lithium-ion is UN 3480 (class 9) and wet lead-acid is UN 2794 (class 8).","Damaged or defective lithium batteries need special packaging and marking, and are generally forbidden on passenger aircraft."]},
  fr:{env:["Exporter vers un pays sans traitement adapté ne fait que déplacer le tort ; la procédure de consentement existe pour l’éviter.","Des chargements complets et bien documentés réduisent émissions et risques de perte."],hs:["Les batteries usagées sont des marchandises dangereuses : lithium-ion UN 3480 (classe 9), plomb-acide UN 2794 (classe 8).","Les batteries lithium abîmées ou défectueuses exigent emballage et marquage spéciaux et sont en général interdites en avion."]},
  pt:{env:["Exportar para um país sem tratamento adequado só desloca o dano; o consentimento existe para o evitar.","Cargas completas e bem documentadas reduzem emissões e riscos de perda."],hs:["As baterias usadas são mercadorias perigosas: lítio-ião UN 3480 (classe 9) e chumbo-ácido UN 2794 (classe 8).","Baterias de lítio danificadas ou defeituosas exigem embalagem e marcação especiais e são em geral proibidas em avião."]}},
 materials:{en:{env:["Burning cable for copper releases dioxins and leaves toxic ash; mechanical stripping avoids both.","Low-value fractions such as plastics and CRT glass must still go to proper treatment, not to the bush."],hs:["Cutting tools, sharp metal and heavy loads cause most injuries; use gloves and proper lifting.","Shredding or crushing plastics creates dust that may contain flame retardants; use dust masks."]},
  fr:{env:["Brûler les câbles libère des dioxines et laisse des cendres toxiques ; le dénudage mécanique évite les deux.","Les fractions peu rentables (plastiques, verre cathodique) doivent quand même être traitées correctement, pas jetées en brousse."],hs:["Outils coupants, métal tranchant et charges lourdes causent la plupart des blessures : gants et bonnes postures.","Broyer les plastiques crée une poussière pouvant contenir des retardateurs de flamme : portez un masque."]},
  pt:{env:["Queimar cabos liberta dioxinas e deixa cinzas tóxicas; descarnar mecanicamente evita ambos.","Frações de baixo valor, como plásticos e vidro de tubos catódicos, têm de ir para tratamento adequado, não para o mato."],hs:["Ferramentas de corte, metal afiado e cargas pesadas causam a maioria das lesões; use luvas e levante corretamente.","Triturar plásticos gera poeira que pode conter retardadores de chama; use máscara."]}}
};
const NEW_GUIDES2 = [
 {k:"dismantle",hz:true,cat:"technical",lvl:2,min:7,res:["esmap","gogla_tk"],src:["esmap_tk","gogla_tk_s","who_ew","gem_s"],
  en:{t:"Dismantling solar products safely",s:"A step-by-step method that protects people, keeps fractions clean and avoids pollution.",b:["Prepare: wear gloves, safety glasses and a dust mask; work on a clean bench in a ventilated, shaded area.","Make safe: switch off, disconnect panels and loads, cover panels, and remove the battery first.","Discharge: wait for capacitors in controllers and inverters to discharge, or discharge them with a suitable resistor tool.","Separate: remove batteries, lamps and boards intact, then cables, metals and plastics, into labelled bins.","Never cut into battery cells, crush lamps or burn anything."],d:["Remove the battery before anything else: most fires and injuries during dismantling start when a tool shorts or punctures a battery. Tape the terminals as soon as the battery is out.","Use hand tools, not hammers or grinders. Screws, clips and connectors should come apart without force; forcing them breaks boards and releases dust.","Weigh and record each fraction at the end of the day. This gives you data to sell clean materials and to show regulators and partners what you handle."],a:["Write your own dismantling checklist from these steps and post it at the bench.","Set up labelled bins for batteries, boards, cables, metals, plastics and lamps.","Train every worker before they dismantle on their own."],
   env:["Clean separation lets each fraction go to the right recycler instead of mixed waste being dumped.","Dust and small parts from the bench should be swept with damp methods and stored as waste, not washed away."],hs:["A shorted battery can burn or explode; a punctured lithium cell can catch fire within seconds.","Capacitors can give an electric shock even after the device is unplugged."]},
  fr:{t:"Démanteler les produits solaires en sécurité",s:"Une méthode pas à pas qui protège les personnes, garde les fractions propres et évite la pollution.",b:["Préparer : gants, lunettes et masque ; plan de travail propre, lieu aéré et ombragé.","Sécuriser : éteindre, débrancher panneaux et appareils, couvrir les panneaux et retirer d’abord la batterie.","Décharger : attendre la décharge des condensateurs des régulateurs et onduleurs, ou les décharger avec un outil à résistance adapté.","Séparer : retirer batteries, lampes et cartes intactes, puis câbles, métaux et plastiques, dans des bacs étiquetés.","Ne jamais couper une cellule, écraser une lampe ou brûler quoi que ce soit."],d:["Retirez la batterie avant tout : la plupart des feux et blessures surviennent quand un outil court-circuite ou perce une batterie. Recouvrez les bornes dès qu’elle est sortie.","Utilisez des outils à main, pas de marteau ni de meuleuse. Vis, clips et connecteurs se défont sans forcer ; forcer casse les cartes et libère de la poussière.","Pesez et notez chaque fraction en fin de journée : ces données aident à vendre des matières propres et à rendre compte aux autorités et partenaires."],a:["Rédigez votre fiche de démantèlement à partir de ces étapes et affichez-la au poste.","Installez des bacs étiquetés : batteries, cartes, câbles, métaux, plastiques et lampes.","Formez chaque travailleur avant qu’il ne démantèle seul."],
   env:["Une séparation propre permet d’envoyer chaque fraction au bon recycleur au lieu de déverser des déchets mélangés.","Balayez à l’humide poussières et petites pièces du poste et stockez-les comme déchets, sans les rincer."],hs:["Une batterie en court-circuit peut brûler ou exploser ; une cellule lithium percée peut s’enflammer en quelques secondes.","Un condensateur peut électrocuter même appareil débranché."]},
  pt:{t:"Desmontar produtos solares com segurança",s:"Um método passo a passo que protege as pessoas, mantém as frações limpas e evita a poluição.",b:["Preparar: luvas, óculos e máscara; bancada limpa num local ventilado e à sombra.","Tornar seguro: desligar, desconectar painéis e aparelhos, tapar os painéis e retirar primeiro a bateria.","Descarregar: esperar que os condensadores de reguladores e inversores descarreguem, ou descarregá-los com uma ferramenta de resistência adequada.","Separar: retirar baterias, lâmpadas e placas inteiras, depois cabos, metais e plásticos, para caixas rotuladas.","Nunca cortar células, esmagar lâmpadas ou queimar nada."],d:["Retire a bateria antes de tudo: a maioria dos incêndios e ferimentos começa quando uma ferramenta põe em curto ou fura uma bateria. Cubra os terminais assim que sair.","Use ferramentas manuais, não martelos nem rebarbadoras. Parafusos, clipes e conectores saem sem força; forçar parte as placas e liberta poeira.","Pese e registe cada fração no fim do dia. Estes dados ajudam a vender materiais limpos e a prestar contas a reguladores e parceiros."],a:["Escreva a sua lista de desmontagem a partir destes passos e afixe-a na bancada.","Monte caixas rotuladas para baterias, placas, cabos, metais, plásticos e lâmpadas.","Forme cada trabalhador antes de desmontar sozinho."],
   env:["Uma separação limpa permite enviar cada fração ao reciclador certo em vez de despejar resíduos misturados.","Varra poeiras e pequenas peças com métodos húmidos e guarde-as como resíduos, sem as lavar."],hs:["Uma bateria em curto pode arder ou explodir; uma célula de lítio furada pode incendiar-se em segundos.","Os condensadores podem dar choque mesmo com o aparelho desligado."]}},
 {k:"packing",hz:true,cat:"safety",lvl:2,min:6,res:["basel_ew","esmap"],src:["un_dg","icao_dg","useepa_basel","esmap_tk"],
  en:{t:"Packing and transporting batteries and e-waste",s:"Waste batteries are dangerous goods. Pack, label and move them so they cannot short, leak or catch fire.",b:["Classify: lithium-ion batteries are UN 3480 (class 9), lithium metal UN 3090, and wet lead-acid UN 2794 (class 8).","Prevent short circuits: tape terminals or bag each battery, and use non-conductive packaging.","Lead-acid: keep upright on a pallet or tray with a leak-proof liner, strapped so they cannot tip or slide.","Damaged or defective lithium batteries: pack each one separately in non-conductive cushioning such as sand or vermiculite, and mark the package as damaged or defective.","Do not send damaged lithium batteries by air."],d:["The UN Model Regulations, applied for road transport through ADR and national rules, set special conditions for damaged or defective lithium batteries (Special Provision 376), including specific packaging instructions. Ask your transporter or competent authority which rules apply in your country.","Use a covered, ventilated vehicle, secure the load, carry a fire extinguisher and sand, and keep a transport document listing what is on board. Never carry waste batteries in the passenger compartment.","Mixed e-waste without batteries is lower risk, but screens and lamps must still be packed so they do not break."],a:["Prepare a packing kit: tape, bags, sand or vermiculite, labels and a marker.","Train drivers on what to do if a battery heats, smokes or leaks.","Use a licensed transporter where your country requires one."],
   env:["A leak or fire on the road can contaminate soil and drains far from your site.","Well-packed full loads mean fewer trips and lower emissions."],hs:["Battery fires in closed vehicles produce toxic smoke quickly; drivers must be able to stop and get out.","Lead-acid batteries are heavy; lift with two people or a trolley to avoid back injuries."]},
  fr:{t:"Emballer et transporter batteries et e-déchets",s:"Les batteries usagées sont des marchandises dangereuses. Emballez, étiquetez et déplacez-les sans risque de court-circuit, fuite ou feu.",b:["Classer : lithium-ion UN 3480 (classe 9), lithium métal UN 3090, plomb-acide humide UN 2794 (classe 8).","Éviter les courts-circuits : bornes recouvertes ou batterie en sachet, emballage non conducteur.","Plomb-acide : debout sur palette ou bac avec doublure étanche, sanglées pour ne pas basculer ni glisser.","Lithium abîmé ou défectueux : chaque batterie à part dans un calage non conducteur (sable, vermiculite), colis marqué « endommagé/défectueux ».","N’expédiez pas de batteries lithium abîmées par avion."],d:["Le Règlement type de l’ONU, appliqué à la route via l’ADR et les règles nationales, fixe des conditions spéciales pour les batteries lithium endommagées ou défectueuses (disposition spéciale 376), avec des instructions d’emballage dédiées. Demandez à votre transporteur ou à l’autorité compétente quelles règles s’appliquent chez vous.","Utilisez un véhicule couvert et aéré, arrimez la charge, emportez extincteur et sable, et un document de transport listant le chargement. Jamais de batteries usagées dans l’habitacle.","Les e-déchets sans batteries sont moins risqués, mais écrans et lampes doivent être emballés pour ne pas casser."],a:["Préparez un kit d’emballage : ruban, sachets, sable ou vermiculite, étiquettes et marqueur.","Formez les chauffeurs à réagir si une batterie chauffe, fume ou fuit.","Faites appel à un transporteur agréé si votre pays l’exige."],
   env:["Une fuite ou un feu sur la route peut polluer sols et égouts loin de votre site.","Des chargements complets et bien emballés réduisent les trajets et les émissions."],hs:["Un feu de batterie dans un véhicule fermé produit vite des fumées toxiques : le chauffeur doit pouvoir s’arrêter et sortir.","Les batteries plomb sont lourdes : soulevez à deux ou avec un diable."]},
  pt:{t:"Embalar e transportar baterias e resíduos",s:"As baterias usadas são mercadorias perigosas. Embale, rotule e transporte-as para que não entrem em curto, vertam ou ardam.",b:["Classificar: lítio-ião UN 3480 (classe 9), lítio metal UN 3090 e chumbo-ácido húmido UN 2794 (classe 8).","Evitar curtos-circuitos: tapar os terminais ou ensacar cada bateria, com embalagem não condutora.","Chumbo-ácido: de pé numa palete ou tabuleiro com forro estanque, cintadas para não tombarem nem deslizarem.","Lítio danificado ou defeituoso: cada bateria separada em enchimento não condutor, como areia ou vermiculite, com o volume marcado como danificado ou defeituoso.","Não envie baterias de lítio danificadas por avião."],d:["As Recomendações Modelo da ONU, aplicadas ao transporte rodoviário pelo ADR e regras nacionais, fixam condições especiais para baterias de lítio danificadas ou defeituosas (disposição especial 376), com instruções de embalagem próprias. Pergunte ao transportador ou à autoridade competente que regras se aplicam no seu país.","Use um veículo coberto e ventilado, fixe a carga, leve extintor e areia, e um documento de transporte com o que vai a bordo. Nunca leve baterias usadas no habitáculo.","Resíduos sem baterias têm menor risco, mas ecrãs e lâmpadas devem ir embalados para não partirem."],a:["Prepare um kit de embalagem: fita, sacos, areia ou vermiculite, rótulos e marcador.","Forme os motoristas para reagir se uma bateria aquecer, fumegar ou verter.","Use um transportador licenciado quando o país o exigir."],
   env:["Uma fuga ou incêndio na estrada pode contaminar solos e esgotos longe do seu local.","Cargas completas e bem embaladas significam menos viagens e menos emissões."],hs:["Um incêndio de bateria num veículo fechado produz fumo tóxico depressa; o motorista tem de poder parar e sair.","As baterias de chumbo são pesadas; levante a dois ou com carrinho."]}},
 {k:"lamps",hz:true,cat:"safety",lvl:1,min:5,res:["gem","esmap"],src:["who_ew","who_child","gem_s"],
  en:{t:"Lamps, screens and mercury",s:"Fluorescent lamps and older screens need special care because of mercury, leaded glass and implosion risk.",b:["Fluorescent tubes and compact fluorescent lamps (CFLs) contain a small amount of mercury; keep them intact in rigid boxes.","Older flat screens with CCFL backlights also contain small mercury tubes.","CRT televisions and monitors contain leaded glass and a vacuum tube that can implode if struck.","LED lamps contain no mercury but do contain electronics and should be collected as e-waste."],d:["If a fluorescent lamp breaks indoors, open windows and leave the room for at least 15 minutes. Do not use a vacuum cleaner, which spreads mercury vapour. Scoop pieces with stiff card, pick up fragments with sticky tape and seal everything in a jar or strong bag labelled as broken lamps.","Do not dismantle CRTs or LCD backlights unless you are trained and equipped; send them whole to a specialist recycler.","Store lamps and screens upright, away from walkways, where they cannot fall or be crushed."],a:["Set up a rigid box for lamps at every collection point.","Post the broken-lamp procedure where lamps are stored.","Separate CRTs and flat screens from other e-waste for specialist recycling."],
   env:["Mercury released from broken lamps can be converted in water and soil into forms that build up in fish.","Leaded CRT glass dumped in the open can leach lead into soil."],hs:["Mercury vapour is harmful to the nervous system; children and pregnant women are most at risk.","Imploding CRTs throw glass; never strike or drop them."]},
  fr:{t:"Lampes, écrans et mercure",s:"Lampes fluorescentes et anciens écrans demandent des précautions : mercure, verre au plomb et risque d’implosion.",b:["Tubes fluorescents et lampes fluocompactes contiennent un peu de mercure : gardez-les intacts dans des boîtes rigides.","Les anciens écrans plats à rétroéclairage CCFL contiennent aussi de petits tubes au mercure.","Téléviseurs et moniteurs cathodiques contiennent du verre au plomb et un tube sous vide qui peut imploser s’il est heurté.","Les lampes LED ne contiennent pas de mercure mais de l’électronique : collectez-les comme e-déchets."],d:["Si une lampe fluorescente casse à l’intérieur, ouvrez les fenêtres et quittez la pièce au moins 15 minutes. N’utilisez pas d’aspirateur, qui disperse la vapeur de mercure. Ramassez avec un carton rigide, récupérez les fragments avec du ruban adhésif et enfermez le tout dans un bocal ou un sac solide étiqueté.","Ne démontez pas les tubes cathodiques ni les rétroéclairages LCD sans formation ni équipement : envoyez-les entiers à un recycleur spécialisé.","Stockez lampes et écrans debout, hors des passages, là où ils ne peuvent tomber ni être écrasés."],a:["Prévoyez une boîte rigide pour les lampes à chaque point de collecte.","Affichez la procédure « lampe cassée » là où les lampes sont stockées.","Séparez écrans cathodiques et plats des autres e-déchets pour un recyclage spécialisé."],
   env:["Le mercure libéré par les lampes cassées peut se transformer dans l’eau et le sol en formes qui s’accumulent dans les poissons.","Le verre cathodique au plomb jeté à l’air libre peut libérer du plomb dans le sol."],hs:["La vapeur de mercure est nocive pour le système nerveux ; enfants et femmes enceintes sont les plus exposés.","Un tube cathodique qui implose projette du verre : ne le heurtez ni ne le laissez tomber."]},
  pt:{t:"Lâmpadas, ecrãs e mercúrio",s:"Lâmpadas fluorescentes e ecrãs antigos exigem cuidado: mercúrio, vidro com chumbo e risco de implosão.",b:["Tubos fluorescentes e lâmpadas fluorescentes compactas contêm um pouco de mercúrio; mantenha-os inteiros em caixas rígidas.","Ecrãs planos antigos com retroiluminação CCFL também têm pequenos tubos de mercúrio.","Televisores e monitores de tubo catódico têm vidro com chumbo e um tubo de vácuo que pode implodir se for atingido.","As lâmpadas LED não têm mercúrio, mas têm eletrónica e devem ser recolhidas como resíduos eletrónicos."],d:["Se uma lâmpada fluorescente partir dentro de casa, abra as janelas e saia da divisão pelo menos 15 minutos. Não use aspirador, que espalha o vapor de mercúrio. Apanhe os pedaços com cartão rígido, os fragmentos com fita adesiva e feche tudo num frasco ou saco resistente rotulado.","Não desmonte tubos catódicos nem retroiluminações LCD sem formação e equipamento; envie-os inteiros a um reciclador especializado.","Guarde lâmpadas e ecrãs de pé, fora das passagens, onde não possam cair nem ser esmagados."],a:["Tenha uma caixa rígida para lâmpadas em cada ponto de recolha.","Afixe o procedimento para lâmpadas partidas onde as guarda.","Separe ecrãs de tubo e planos dos restantes resíduos para reciclagem especializada."],
   env:["O mercúrio libertado por lâmpadas partidas pode transformar-se na água e no solo em formas que se acumulam nos peixes.","Vidro de tubos catódicos despejado ao ar livre pode libertar chumbo para o solo."],hs:["O vapor de mercúrio é nocivo para o sistema nervoso; crianças e grávidas são as mais expostas.","Um tubo catódico que implode projeta vidro; nunca o bata nem deixe cair."]}},
 {k:"emergency",hz:true,cat:"safety",lvl:1,min:5,res:["esmap"],src:["esmap_tk","who_ew"],
  en:{t:"Emergency response: fires, spills and exposure",s:"Know what to do in the first minutes. Post this plan where you store and handle e-waste.",b:["Fire: raise the alarm, get everyone out and call the fire service. Do not try to carry a burning battery.","Small electrical fire: use a dry powder or CO₂ extinguisher if it is safe; for lithium batteries, cover with sand or cool with large amounts of water to stop the spread.","Acid spill: put on gloves and glasses, contain the spill with sand or absorbent, neutralise with baking soda until fizzing stops, and collect into a labelled container.","Exposure: rinse skin or eyes with clean running water for at least 15 minutes; move anyone affected by smoke to fresh air and seek medical help."],d:["Lithium batteries can reignite hours after a fire seems out. Move a burnt battery outdoors into a metal container or a bucket of sand, away from buildings, and watch it.","Keep emergency numbers, the address of your site and the nearest clinic on a sign by the door, in local languages.","After any incident, record what happened, why, and what you changed so it does not happen again."],a:["Put a fire extinguisher, a sand bucket and a spill kit by your store.","Run a short drill with your team every six months.","Write the emergency numbers and site address on a sign at the entrance."],
   env:["Fire-fighting water and neutralised spills still contain lead and other contaminants; contain and collect them instead of letting them run off.","Burnt residues are hazardous waste and must go to a proper handler."],hs:["Smoke from e-waste fires contains toxic gases; stay upwind and never fight a large fire yourself.","Neutralising acid produces heat and gas; work slowly and keep your face away."]},
  fr:{t:"Urgences : feux, fuites et expositions",s:"Sachez quoi faire dans les premières minutes. Affichez ce plan là où vous stockez et manipulez les e-déchets.",b:["Feu : donnez l’alerte, faites sortir tout le monde et appelez les pompiers. Ne transportez pas une batterie en feu.","Petit feu électrique : extincteur à poudre ou CO₂ si c’est sans danger ; pour une batterie lithium, couvrez de sable ou refroidissez avec beaucoup d’eau pour stopper la propagation.","Fuite d’acide : gants et lunettes, contenez avec du sable ou un absorbant, neutralisez au bicarbonate jusqu’à la fin de l’effervescence, et recueillez dans un contenant étiqueté.","Exposition : rincez peau ou yeux à l’eau courante propre au moins 15 minutes ; mettez les personnes enfumées à l’air libre et consultez."],d:["Une batterie lithium peut se rallumer des heures après un feu apparemment éteint. Placez-la dehors dans un récipient métallique ou un seau de sable, loin des bâtiments, et surveillez-la.","Affichez près de la porte les numéros d’urgence, l’adresse du site et le centre de santé le plus proche, dans les langues locales.","Après chaque incident, notez ce qui s’est passé, pourquoi et ce que vous avez changé."],a:["Placez extincteur, seau de sable et kit antifuite près du stock.","Faites un court exercice avec l’équipe tous les six mois.","Inscrivez numéros d’urgence et adresse du site sur un panneau à l’entrée."],
   env:["L’eau d’extinction et les fuites neutralisées contiennent encore du plomb et d’autres polluants : contenez-les et récupérez-les au lieu de les laisser s’écouler.","Les résidus brûlés sont des déchets dangereux à confier à un opérateur adapté."],hs:["La fumée des feux d’e-déchets contient des gaz toxiques : restez dos au vent et ne combattez jamais un grand feu vous-même.","Neutraliser l’acide produit chaleur et gaz : procédez lentement, visage éloigné."]},
  pt:{t:"Emergências: incêndios, derrames e exposição",s:"Saiba o que fazer nos primeiros minutos. Afixe este plano onde guarda e manuseia resíduos.",b:["Incêndio: dê o alarme, retire todos e chame os bombeiros. Não tente carregar uma bateria a arder.","Pequeno incêndio elétrico: use extintor de pó ou CO₂ se for seguro; em baterias de lítio, cubra com areia ou arrefeça com muita água para travar a propagação.","Derrame de ácido: luvas e óculos, contenha com areia ou absorvente, neutralize com bicarbonato até parar a efervescência e recolha num recipiente rotulado.","Exposição: lave a pele ou os olhos com água corrente limpa pelo menos 15 minutos; leve quem inalou fumo para o ar livre e procure ajuda médica."],d:["As baterias de lítio podem reacender horas depois de o fogo parecer apagado. Leve-a para fora, num recipiente metálico ou balde de areia, longe de edifícios, e vigie-a.","Afixe junto à porta os números de emergência, a morada do local e o centro de saúde mais próximo, nas línguas locais.","Depois de cada incidente, registe o que aconteceu, porquê e o que mudou."],a:["Coloque extintor, balde de areia e kit de derrames junto ao armazém.","Faça um pequeno simulacro com a equipa a cada seis meses.","Escreva os números de emergência e a morada num cartaz à entrada."],
   env:["A água de combate e os derrames neutralizados ainda contêm chumbo e outros contaminantes; contenha-os e recolha-os.","Os resíduos queimados são perigosos e devem ir para um operador adequado."],hs:["O fumo de incêndios de resíduos tem gases tóxicos; fique a barlavento e nunca combata sozinho um incêndio grande.","Neutralizar ácido liberta calor e gás; trabalhe devagar e afaste a cara."]}}
];
const HZ_CATS = ["batteries","solar","electronics","lighting","cooling"];
const HAZARDS = [
 {id:"lead_acid",cat:"batteries",sev:"high",un:"UN 2794 · Class 8",g:["store","batteries","packing","emergency"],src:["un_dg","who_ew","esmap_tk"],
  en:{n:"Lead-acid batteries",mat:"Lead and lead compounds; sulphuric acid electrolyte; plastic case.",env:"Acid acidifies soil and water; lead stays in soil and enters crops and water sources.",hs:"Acid burns skin and eyes; lead dust and fumes harm the nervous system, especially in children; heavy to lift.",handle:"Keep upright, terminals covered, on a non-metal tray or bunded floor in a dry, covered, ventilated store.",transport:"Upright, strapped, on a leak-proof pallet or tray; marked as dangerous goods; never in the passenger area.",dismantle:"Do not open or drain batteries. Hand them over whole.",recycle:"Licensed secondary lead smelter, through an approved collector."},
  fr:{n:"Batteries plomb-acide",mat:"Plomb et composés du plomb ; électrolyte d’acide sulfurique ; boîtier plastique.",env:"L’acide acidifie sol et eau ; le plomb reste dans le sol et passe dans les cultures et l’eau.",hs:"L’acide brûle peau et yeux ; poussières et fumées de plomb nuisent au système nerveux, surtout chez l’enfant ; charges lourdes.",handle:"Debout, bornes couvertes, sur bac non métallique ou sol à rétention, dans un local sec, couvert et aéré.",transport:"Debout, sanglées, sur palette ou bac étanche ; marquées marchandises dangereuses ; jamais dans l’habitacle.",dismantle:"Ne pas ouvrir ni vidanger. Remettre entières.",recycle:"Fonderie de plomb secondaire agréée, via un collecteur agréé."},
  pt:{n:"Baterias de chumbo-ácido",mat:"Chumbo e compostos de chumbo; eletrólito de ácido sulfúrico; caixa de plástico.",env:"O ácido acidifica solo e água; o chumbo fica no solo e passa para culturas e água.",hs:"O ácido queima pele e olhos; poeira e fumos de chumbo afetam o sistema nervoso, sobretudo nas crianças; cargas pesadas.",handle:"De pé, terminais tapados, em tabuleiro não metálico ou chão com contenção, num armazém seco, coberto e ventilado.",transport:"De pé, cintadas, em palete ou tabuleiro estanque; marcadas como mercadoria perigosa; nunca no habitáculo.",dismantle:"Não abrir nem esvaziar. Entregar inteiras.",recycle:"Fundição de chumbo secundário licenciada, através de um coletor aprovado."}},
 {id:"li_ion",cat:"batteries",sev:"high",un:"UN 3480 · Class 9 (SP 376 if damaged)",g:["store","batteries","packing","emergency"],src:["un_dg","icao_dg","esmap_tk"],
  en:{n:"Lithium-ion batteries (LFP, NMC)",mat:"Lithium salts in flammable organic electrolyte; cobalt, nickel, manganese or iron phosphate; copper and aluminium foils.",env:"Fires release toxic gases and contaminated residues; dumped cells leak metals and electrolyte.",hs:"Short circuits or damage can cause thermal runaway, fire and explosion; fumes can include hydrogen fluoride.",handle:"Tape terminals, store cool and dry, away from flammables; isolate swollen or damaged cells in sand or a metal box.",transport:"Terminals protected, non-conductive packaging; damaged cells packed individually and marked as damaged/defective; not by air.",dismantle:"Remove packs intact from products. Do not open packs into cells unless trained and equipped.",recycle:"Specialist lithium battery recycler; healthy cells may be tested for second life."},
  fr:{n:"Batteries lithium-ion (LFP, NMC)",mat:"Sels de lithium dans un électrolyte organique inflammable ; cobalt, nickel, manganèse ou phosphate de fer ; feuilles de cuivre et d’aluminium.",env:"Les feux libèrent gaz toxiques et résidus pollués ; les cellules jetées laissent fuir métaux et électrolyte.",hs:"Court-circuit ou choc peuvent provoquer emballement thermique, feu et explosion ; les fumées peuvent contenir du fluorure d’hydrogène.",handle:"Bornes couvertes, stockage frais et sec, loin des produits inflammables ; isoler les cellules gonflées ou abîmées dans du sable ou une boîte métallique.",transport:"Bornes protégées, emballage non conducteur ; cellules abîmées emballées une à une et marquées endommagées/défectueuses ; pas par avion.",dismantle:"Retirer les blocs intacts. Ne pas ouvrir les blocs en cellules sans formation ni équipement.",recycle:"Recycleur spécialisé lithium ; les cellules saines peuvent être testées pour une seconde vie."},
  pt:{n:"Baterias de lítio-ião (LFP, NMC)",mat:"Sais de lítio em eletrólito orgânico inflamável; cobalto, níquel, manganês ou fosfato de ferro; folhas de cobre e alumínio.",env:"Os incêndios libertam gases tóxicos e resíduos contaminados; células despejadas vertem metais e eletrólito.",hs:"Curto-circuito ou dano podem causar fuga térmica, fogo e explosão; os fumos podem conter fluoreto de hidrogénio.",handle:"Terminais tapados, local fresco e seco, longe de inflamáveis; isolar células inchadas ou danificadas em areia ou caixa metálica.",transport:"Terminais protegidos, embalagem não condutora; células danificadas embaladas uma a uma e marcadas como danificadas/defeituosas; não por avião.",dismantle:"Retirar os blocos inteiros. Não abrir os blocos em células sem formação e equipamento.",recycle:"Reciclador especializado em lítio; células saudáveis podem ser testadas para segunda vida."}},
 {id:"small_cells",cat:"batteries",sev:"med",un:"",g:["batteries","collect","store"],src:["gem_s","who_child"],
  en:{n:"Small cells (alkaline, zinc-carbon, NiMH, NiCd, coin cells)",mat:"Zinc, manganese, nickel; cadmium in NiCd; lithium in coin cells.",env:"Cadmium and nickel are toxic in soil and water; small cells are easily lost in household waste.",hs:"Cadmium is a carcinogen; coin cells cause severe internal burns if swallowed by children.",handle:"Collect in a closed, non-metal container; tape terminals of larger or rechargeable cells; keep away from children.",transport:"Packed so terminals cannot touch; separate lithium coin cells from other cells.",dismantle:"Do not open.",recycle:"Battery recycler through a collector; keep NiCd separate where possible."},
  fr:{n:"Petites piles (alcalines, salines, NiMH, NiCd, piles bouton)",mat:"Zinc, manganèse, nickel ; cadmium dans les NiCd ; lithium dans les piles bouton.",env:"Cadmium et nickel sont toxiques dans le sol et l’eau ; les petites piles se perdent facilement dans les ordures.",hs:"Le cadmium est cancérogène ; une pile bouton avalée par un enfant provoque de graves brûlures internes.",handle:"Collecter dans un récipient fermé non métallique ; couvrir les bornes des piles rechargeables ou grosses ; hors de portée des enfants.",transport:"Emballées pour que les bornes ne se touchent pas ; séparer les piles bouton au lithium.",dismantle:"Ne pas ouvrir.",recycle:"Recycleur de piles via un collecteur ; garder les NiCd à part si possible."},
  pt:{n:"Pilhas pequenas (alcalinas, zinco-carbono, NiMH, NiCd, pilhas botão)",mat:"Zinco, manganês, níquel; cádmio nas NiCd; lítio nas pilhas botão.",env:"O cádmio e o níquel são tóxicos no solo e na água; as pilhas perdem-se facilmente no lixo.",hs:"O cádmio é cancerígeno; uma pilha botão engolida por uma criança causa queimaduras internas graves.",handle:"Recolher num recipiente fechado não metálico; tapar terminais das recarregáveis ou maiores; longe das crianças.",transport:"Embaladas para que os terminais não se toquem; separar as pilhas botão de lítio.",dismantle:"Não abrir.",recycle:"Reciclador de pilhas através de um coletor; manter as NiCd à parte se possível."}},
 {id:"pv_csi",cat:"solar",sev:"med",un:"",g:["panels","dismantle"],src:["irena_pv","iea_pvps","gogla_tk_s"],
  en:{n:"Crystalline silicon solar panels",mat:"Mostly glass by weight; aluminium frame; silicon cells; small amounts of lead solder, silver and copper; polymer back sheet.",env:"Broken panels left outdoors can slowly release lead; landfilling wastes glass, aluminium and silver.",hs:"Cuts from broken glass and frames; a panel in light produces voltage even when disconnected.",handle:"Store flat or upright in a frame, glass to glass with padding; tape over cracks; cover the front before working on wiring.",transport:"Stacked and strapped with padding between panels; corner protectors; no loose glass.",dismantle:"Leave lamination intact. Removing frames and junction boxes is acceptable with gloves and buyers for the parts.",recycle:"Test for reuse first; then a panel recycler or glass and aluminium recovery."},
  fr:{n:"Panneaux solaires au silicium cristallin",mat:"Surtout du verre en poids ; cadre aluminium ; cellules de silicium ; un peu de soudure au plomb, d’argent et de cuivre ; film arrière polymère.",env:"Des panneaux cassés laissés dehors peuvent lentement libérer du plomb ; la décharge perd verre, aluminium et argent.",hs:"Coupures par le verre et les cadres ; au jour, un panneau débranché produit une tension.",handle:"Stocker à plat ou debout dans un cadre, verre contre verre avec rembourrage ; ruban sur les fissures ; couvrir la face avant avant le câblage.",transport:"Empilés et sanglés avec rembourrage ; protège-coins ; pas de verre libre.",dismantle:"Laisser la stratification intacte. Retirer cadres et boîtes de jonction avec des gants, si un acheteur existe.",recycle:"Tester d’abord pour réemploi ; puis recycleur de panneaux ou valorisation verre et aluminium."},
  pt:{n:"Painéis solares de silício cristalino",mat:"Em peso, sobretudo vidro; moldura de alumínio; células de silício; pouca solda com chumbo, prata e cobre; película traseira polimérica.",env:"Painéis partidos deixados ao ar livre podem libertar chumbo lentamente; o aterro desperdiça vidro, alumínio e prata.",hs:"Cortes com vidro e molduras; à luz, um painel desligado produz tensão.",handle:"Guardar deitado ou de pé numa estrutura, vidro contra vidro com proteção; fita nas fissuras; tapar a frente antes de mexer na cablagem.",transport:"Empilhados e cintados com proteção entre eles; cantoneiras; sem vidro solto.",dismantle:"Deixar a laminação intacta. Retirar molduras e caixas de junção com luvas, se houver comprador.",recycle:"Testar primeiro para reutilização; depois reciclador de painéis ou recuperação de vidro e alumínio."}},
 {id:"pv_thin",cat:"solar",sev:"med",un:"",g:["panels"],src:["iea_pvps","irena_pv"],
  en:{n:"Thin-film solar panels (CdTe, CIGS)",mat:"Glass; thin semiconductor layers that may contain cadmium, tellurium, indium, gallium or selenium.",env:"Cadmium from crushed or broken panels can leach over time; keep them out of open dumps.",hs:"Cadmium compounds are toxic; avoid breaking panels or creating dust.",handle:"Keep whole and separate from silicon panels; label as thin-film.",transport:"As for silicon panels, with extra care to avoid breakage.",dismantle:"Do not crush or grind.",recycle:"Specialist recycler, often via the manufacturer’s take-back programme."},
  fr:{n:"Panneaux solaires à couches minces (CdTe, CIGS)",mat:"Verre ; fines couches semi-conductrices pouvant contenir cadmium, tellure, indium, gallium ou sélénium.",env:"Le cadmium de panneaux écrasés ou cassés peut migrer avec le temps : tenez-les hors des décharges sauvages.",hs:"Les composés du cadmium sont toxiques : évitez de casser les panneaux ou de créer de la poussière.",handle:"Garder entiers et séparés des panneaux silicium ; étiqueter « couches minces ».",transport:"Comme les panneaux silicium, avec encore plus de précautions contre la casse.",dismantle:"Ne pas écraser ni broyer.",recycle:"Recycleur spécialisé, souvent via la reprise du fabricant."},
  pt:{n:"Painéis solares de película fina (CdTe, CIGS)",mat:"Vidro; camadas finas de semicondutor que podem conter cádmio, telúrio, índio, gálio ou selénio.",env:"O cádmio de painéis esmagados ou partidos pode lixiviar com o tempo; mantenha-os fora de lixeiras.",hs:"Os compostos de cádmio são tóxicos; evite partir os painéis ou criar poeira.",handle:"Manter inteiros e separados dos de silício; rotular como película fina.",transport:"Como os de silício, com ainda mais cuidado para não partirem.",dismantle:"Não esmagar nem triturar.",recycle:"Reciclador especializado, muitas vezes pela retoma do fabricante."}},
 {id:"pcb",cat:"electronics",sev:"med",un:"",g:["dismantle","materials","repair"],src:["who_ew","gem_s","esmap_tk"],
  en:{n:"Circuit boards (charge controllers, inverters, PAYG units, phones)",mat:"Copper, gold, silver, tin-lead solder, brominated flame retardants; capacitors with electrolyte.",env:"Burning or acid leaching of boards releases dioxins, metals and acid waste into air, soil and water.",hs:"Fumes from heating boards contain lead and dioxins; large capacitors can give an electric shock.",handle:"Store dry in closed containers; keep boards whole.",transport:"Boxed or bagged; no batteries attached.",dismantle:"Remove batteries and discharge capacitors first; unscrew boards whole. Never burn or use acid baths.",recycle:"Sort by grade and sell to a formal refiner through a licensed recycler."},
  fr:{n:"Cartes électroniques (régulateurs, onduleurs, boîtiers PAYG, téléphones)",mat:"Cuivre, or, argent, soudure étain-plomb, retardateurs de flamme bromés ; condensateurs à électrolyte.",env:"Brûler les cartes ou les traiter à l’acide libère dioxines, métaux et déchets acides dans l’air, le sol et l’eau.",hs:"Les fumées de cartes chauffées contiennent plomb et dioxines ; les gros condensateurs peuvent électrocuter.",handle:"Stocker au sec dans des contenants fermés ; garder les cartes entières.",transport:"En cartons ou sacs ; sans batterie attachée.",dismantle:"Retirer les batteries et décharger les condensateurs d’abord ; dévisser les cartes entières. Jamais de feu ni de bain d’acide.",recycle:"Trier par qualité et vendre à un affineur formel via un recycleur agréé."},
  pt:{n:"Placas de circuito (reguladores, inversores, unidades pré-pagas, telemóveis)",mat:"Cobre, ouro, prata, solda estanho-chumbo, retardadores de chama bromados; condensadores com eletrólito.",env:"Queimar placas ou tratá-las com ácido liberta dioxinas, metais e resíduos ácidos no ar, solo e água.",hs:"Os fumos de placas aquecidas contêm chumbo e dioxinas; condensadores grandes podem dar choque.",handle:"Guardar em local seco em recipientes fechados; manter as placas inteiras.",transport:"Em caixas ou sacos; sem baterias ligadas.",dismantle:"Retirar baterias e descarregar condensadores primeiro; desaparafusar as placas inteiras. Nunca queimar nem usar banhos de ácido.",recycle:"Separar por classe e vender a uma refinaria formal através de um reciclador licenciado."}},
 {id:"cfl",cat:"lighting",sev:"med",un:"",g:["lamps","collect"],src:["who_ew","who_child"],
  en:{n:"Fluorescent tubes and CFLs",mat:"Small amounts of mercury; phosphor powder; glass.",env:"Mercury from broken lamps can become a form that builds up in fish.",hs:"Mercury vapour harms the nervous system; broken glass cuts.",handle:"Keep intact in rigid boxes; store upright away from walkways.",transport:"In rigid, padded boxes; never loose in a truck bed.",dismantle:"Do not break or crush.",recycle:"Specialist lamp recycler that captures mercury."},
  fr:{n:"Tubes fluorescents et lampes fluocompactes",mat:"Un peu de mercure ; poudre luminophore ; verre.",env:"Le mercure des lampes cassées peut prendre une forme qui s’accumule dans les poissons.",hs:"La vapeur de mercure nuit au système nerveux ; le verre coupe.",handle:"Garder intactes en boîtes rigides ; stocker debout hors des passages.",transport:"En boîtes rigides calées ; jamais en vrac.",dismantle:"Ne pas casser ni écraser.",recycle:"Recycleur spécialisé qui capte le mercure."},
  pt:{n:"Tubos fluorescentes e lâmpadas compactas",mat:"Pequenas quantidades de mercúrio; pó fluorescente; vidro.",env:"O mercúrio de lâmpadas partidas pode tomar uma forma que se acumula nos peixes.",hs:"O vapor de mercúrio afeta o sistema nervoso; o vidro corta.",handle:"Manter inteiras em caixas rígidas; guardar de pé fora das passagens.",transport:"Em caixas rígidas almofadadas; nunca soltas.",dismantle:"Não partir nem esmagar.",recycle:"Reciclador de lâmpadas que capta o mercúrio."}},
 {id:"led",cat:"lighting",sev:"low",un:"",g:["lamps","repair"],src:["gem_s"],
  en:{n:"LED lamps and solar lanterns",mat:"LED chips, small circuit boards, plastic housing; lanterns often contain a lithium or NiMH battery.",env:"Lower hazard than fluorescent lamps, but electronics and batteries still need collection.",hs:"Main risk is the built-in battery; remove it before dismantling.",handle:"Collect with small e-waste; remove or tape the battery.",transport:"Boxed; batteries removed or protected.",dismantle:"Remove battery; separate board, plastics and any metal.",recycle:"Repair where possible; otherwise small e-waste recycler, with batteries sent separately."},
  fr:{n:"Lampes LED et lanternes solaires",mat:"Puces LED, petites cartes, boîtier plastique ; les lanternes contiennent souvent une batterie lithium ou NiMH.",env:"Moins dangereuses que les fluorescentes, mais l’électronique et les batteries doivent être collectées.",hs:"Le risque principal est la batterie intégrée : retirez-la avant démontage.",handle:"Collecter avec les petits e-déchets ; retirer ou couvrir la batterie.",transport:"En cartons ; batteries retirées ou protégées.",dismantle:"Retirer la batterie ; séparer carte, plastiques et métal.",recycle:"Réparer si possible ; sinon recycleur de petits e-déchets, batteries à part."},
  pt:{n:"Lâmpadas LED e lanternas solares",mat:"Chips LED, pequenas placas, caixa de plástico; as lanternas têm muitas vezes bateria de lítio ou NiMH.",env:"Menos perigosas que as fluorescentes, mas a eletrónica e as baterias têm de ser recolhidas.",hs:"O principal risco é a bateria integrada; retire-a antes de desmontar.",handle:"Recolher com os pequenos resíduos; retirar ou tapar a bateria.",transport:"Em caixas; baterias retiradas ou protegidas.",dismantle:"Retirar a bateria; separar placa, plásticos e metal.",recycle:"Reparar se possível; senão reciclador de pequenos resíduos, com baterias à parte."}},
 {id:"screens",cat:"lighting",sev:"high",un:"",g:["lamps","materials"],src:["who_ew","gem_s"],
  en:{n:"Screens: CRT and older LCD televisions and monitors",mat:"CRTs: leaded funnel glass, phosphor coatings, vacuum tube. Older LCDs: mercury CCFL backlight tubes; circuit boards.",env:"Leaded glass and mercury released when screens are broken or dumped.",hs:"CRTs can implode and throw glass; mercury vapour from broken backlights.",handle:"Store upright, screens facing inward, where they cannot fall.",transport:"Upright, strapped, padded; never thrown.",dismantle:"Leave CRT and backlight dismantling to trained specialists.",recycle:"Specialist screen recycler; CRT glass needs dedicated treatment."},
  fr:{n:"Écrans : téléviseurs et moniteurs cathodiques et LCD anciens",mat:"Cathodiques : verre de cône au plomb, revêtements luminophores, tube sous vide. LCD anciens : tubes de rétroéclairage CCFL au mercure ; cartes.",env:"Verre au plomb et mercure libérés quand les écrans sont cassés ou jetés.",hs:"Les tubes cathodiques peuvent imploser et projeter du verre ; vapeur de mercure des rétroéclairages cassés.",handle:"Stocker debout, écran vers l’intérieur, là où ils ne peuvent tomber.",transport:"Debout, sanglés, calés ; jamais jetés.",dismantle:"Laisser le démontage des cathodiques et rétroéclairages à des spécialistes formés.",recycle:"Recycleur spécialisé ; le verre cathodique exige un traitement dédié."},
  pt:{n:"Ecrãs: televisores e monitores de tubo e LCD antigos",mat:"Tubos: vidro do cone com chumbo, revestimentos fluorescentes, tubo de vácuo. LCD antigos: tubos CCFL com mercúrio; placas.",env:"Vidro com chumbo e mercúrio libertados quando os ecrãs se partem ou são despejados.",hs:"Os tubos podem implodir e projetar vidro; vapor de mercúrio das retroiluminações partidas.",handle:"Guardar de pé, ecrã para dentro, onde não possam cair.",transport:"De pé, cintados, almofadados; nunca atirados.",dismantle:"Deixar a desmontagem de tubos e retroiluminações a especialistas formados.",recycle:"Reciclador especializado; o vidro de tubo exige tratamento próprio."}},
 {id:"cables",cat:"electronics",sev:"med",un:"",g:["materials","hazard"],src:["who_ew","gem_s"],
  en:{n:"Cables and wiring",mat:"Copper or aluminium conductors; PVC or rubber insulation with additives.",env:"Open burning to recover copper produces dioxins, furans and toxic ash that contaminate soil.",hs:"Smoke from burning cables is toxic to breathe; cutting tools cause hand injuries.",handle:"Bundle and keep dry; sort by type and thickness.",transport:"Bundled and tied.",dismantle:"Strip mechanically with a manual or electric stripper. Never burn.",recycle:"Copper and aluminium to scrap buyers; insulation to proper plastic treatment."},
  fr:{n:"Câbles et fils",mat:"Conducteurs en cuivre ou aluminium ; gaine en PVC ou caoutchouc avec additifs.",env:"Le brûlage à l’air libre pour récupérer le cuivre produit dioxines, furanes et cendres toxiques qui polluent le sol.",hs:"La fumée des câbles brûlés est toxique ; les outils coupants blessent les mains.",handle:"Mettre en bottes au sec ; trier par type et section.",transport:"En bottes attachées.",dismantle:"Dénuder mécaniquement avec un dénudeur manuel ou électrique. Jamais brûler.",recycle:"Cuivre et aluminium aux ferrailleurs ; gaines vers un traitement adapté des plastiques."},
  pt:{n:"Cabos e fios",mat:"Condutores de cobre ou alumínio; isolamento de PVC ou borracha com aditivos.",env:"A queima a céu aberto para tirar o cobre produz dioxinas, furanos e cinzas tóxicas que contaminam o solo.",hs:"O fumo de cabos queimados é tóxico; ferramentas de corte ferem as mãos.",handle:"Atar em molhos e guardar seco; separar por tipo e espessura.",transport:"Em molhos atados.",dismantle:"Descarnar mecanicamente com descarnador manual ou elétrico. Nunca queimar.",recycle:"Cobre e alumínio para sucateiros; isolamento para tratamento adequado de plásticos."}},
 {id:"plastics",cat:"electronics",sev:"low",un:"",g:["materials"],src:["who_child","gem_s"],
  en:{n:"Plastic casings",mat:"ABS, PC and other plastics; some contain brominated flame retardants.",env:"Burning releases dioxins and furans; flame-retardant plastics should not be mixed into ordinary recycling.",hs:"Smoke and fine dust from shredding can contain harmful additives.",handle:"Keep separate from other plastics; remove labels and metal parts.",transport:"Baled or bagged.",dismantle:"Remove screws, metal and boards first.",recycle:"Plastics recycler able to sort or treat flame-retardant plastics; never burn."},
  fr:{n:"Boîtiers en plastique",mat:"ABS, PC et autres plastiques ; certains contiennent des retardateurs de flamme bromés.",env:"Le brûlage libère dioxines et furanes ; les plastiques ignifugés ne doivent pas être mélangés au recyclage ordinaire.",hs:"Fumées et fines poussières de broyage peuvent contenir des additifs nocifs.",handle:"Séparer des autres plastiques ; retirer étiquettes et pièces métalliques.",transport:"En balles ou sacs.",dismantle:"Retirer d’abord vis, métal et cartes.",recycle:"Recycleur capable de trier ou traiter les plastiques ignifugés ; jamais brûler."},
  pt:{n:"Caixas de plástico",mat:"ABS, PC e outros plásticos; alguns contêm retardadores de chama bromados.",env:"A queima liberta dioxinas e furanos; os plásticos com retardadores não devem ir para a reciclagem comum.",hs:"Fumos e poeira fina da trituração podem conter aditivos nocivos.",handle:"Separar dos outros plásticos; retirar rótulos e peças metálicas.",transport:"Em fardos ou sacos.",dismantle:"Retirar primeiro parafusos, metal e placas.",recycle:"Reciclador capaz de separar ou tratar plásticos com retardadores; nunca queimar."}},
 {id:"cooling",cat:"cooling",sev:"high",un:"",g:["materials","rules"],src:["gem_s","esmap_tk"],
  en:{n:"Fridges, freezers and air conditioners (incl. solar fridges)",mat:"Refrigerant gases (some ozone-depleting, many strong greenhouse gases); insulation foam with blowing agents; compressor oil; copper and steel.",env:"Venting refrigerants damages the ozone layer and the climate; oil leaks pollute soil.",hs:"Refrigerant escaping under pressure can cause frostbite; heavy units cause lifting injuries.",handle:"Keep upright and closed; do not cut pipes.",transport:"Upright, strapped; pipes and compressor protected.",dismantle:"Refrigerant must be recovered by a certified technician with recovery equipment before any dismantling.",recycle:"Specialist recycler that recovers refrigerant and foam blowing agents."},
  fr:{n:"Réfrigérateurs, congélateurs et climatiseurs (y compris solaires)",mat:"Gaz frigorigènes (certains appauvrissent la couche d’ozone, beaucoup sont de puissants gaz à effet de serre) ; mousse isolante avec agents gonflants ; huile de compresseur ; cuivre et acier.",env:"Relâcher les frigorigènes abîme la couche d’ozone et le climat ; l’huile pollue le sol.",hs:"Le frigorigène qui s’échappe sous pression peut geler la peau ; les appareils lourds blessent au levage.",handle:"Garder debout et fermés ; ne pas couper les tuyaux.",transport:"Debout, sanglés ; tuyaux et compresseur protégés.",dismantle:"Le frigorigène doit être récupéré par un technicien certifié avant tout démontage.",recycle:"Recycleur spécialisé qui récupère frigorigènes et agents gonflants."},
  pt:{n:"Frigoríficos, congeladores e ar condicionado (incluindo solares)",mat:"Gases refrigerantes (alguns empobrecem o ozono, muitos são potentes gases com efeito de estufa); espuma isolante com agentes expansores; óleo do compressor; cobre e aço.",env:"Libertar refrigerantes danifica a camada de ozono e o clima; o óleo contamina o solo.",hs:"O refrigerante que escapa sob pressão pode queimar por frio; aparelhos pesados causam lesões ao levantar.",handle:"Manter de pé e fechados; não cortar tubos.",transport:"De pé, cintados; tubos e compressor protegidos.",dismantle:"O refrigerante tem de ser recuperado por um técnico certificado antes de qualquer desmontagem.",recycle:"Reciclador especializado que recupera refrigerantes e agentes expansores."}}
];
const QUIZ_MORE2 = [
 {a:1,en:{q:"Which UN number applies to lithium-ion batteries in transport?",o:["UN 2794","UN 3480","UN 1203"],x:"UN 3480 is lithium-ion batteries (class 9); UN 2794 is wet lead-acid batteries."},fr:{q:"Quel numéro ONU s’applique aux batteries lithium-ion en transport ?",o:["UN 2794","UN 3480","UN 1203"],x:"UN 3480 désigne les batteries lithium-ion (classe 9) ; UN 2794 les batteries plomb-acide humides."},pt:{q:"Que número ONU se aplica às baterias de lítio-ião no transporte?",o:["UN 2794","UN 3480","UN 1203"],x:"UN 3480 são baterias de lítio-ião (classe 9); UN 2794 são baterias de chumbo-ácido húmidas."}},
 {a:1,en:{q:"A fluorescent lamp breaks indoors. What should you avoid?",o:["Opening the windows","Using a vacuum cleaner","Picking up fragments with sticky tape"],x:"A vacuum cleaner spreads mercury vapour around the room."},fr:{q:"Une lampe fluorescente casse à l’intérieur. Que faut-il éviter ?",o:["Ouvrir les fenêtres","Utiliser un aspirateur","Ramasser les fragments au ruban adhésif"],x:"L’aspirateur disperse la vapeur de mercure dans la pièce."},pt:{q:"Uma lâmpada fluorescente parte dentro de casa. O que deve evitar?",o:["Abrir as janelas","Usar um aspirador","Apanhar os fragmentos com fita adesiva"],x:"O aspirador espalha o vapor de mercúrio pela divisão."}},
 {a:1,en:{q:"Which type of solar panel may contain cadmium?",o:["Crystalline silicon","Thin-film CdTe","Neither"],x:"Cadmium telluride thin-film panels contain cadmium; silicon panels contain small amounts of lead solder."},fr:{q:"Quel type de panneau peut contenir du cadmium ?",o:["Silicium cristallin","Couches minces CdTe","Aucun"],x:"Les couches minces au tellurure de cadmium contiennent du cadmium ; les panneaux silicium un peu de soudure au plomb."},pt:{q:"Que tipo de painel pode conter cádmio?",o:["Silício cristalino","Película fina CdTe","Nenhum"],x:"Os painéis de telureto de cádmio contêm cádmio; os de silício têm pouca solda com chumbo."}},
 {a:0,en:{q:"What should you do before touching the board of an inverter that was just switched off?",o:["Make sure the capacitors are discharged","Spray it with water","Nothing, it is off"],x:"Capacitors can hold a dangerous charge after switch-off."},fr:{q:"Que faire avant de toucher la carte d’un onduleur qu’on vient d’éteindre ?",o:["Vérifier que les condensateurs sont déchargés","L’arroser","Rien, il est éteint"],x:"Les condensateurs peuvent garder une charge dangereuse après coupure."},pt:{q:"O que fazer antes de tocar na placa de um inversor acabado de desligar?",o:["Garantir que os condensadores estão descarregados","Molhá-la","Nada, está desligado"],x:"Os condensadores podem manter uma carga perigosa depois de desligados."}}
];
/* merge */
GUIDES.forEach(g => { const e = GUIDE_EHS[g.k]; if (e) ["en","fr","pt"].forEach(l => { g[l].env = e[l].env; g[l].hs = e[l].hs; }); });
NEW_GUIDES2.forEach(g => GUIDES.push(g));
QUIZ_MORE2.forEach(q => QUIZ.push(q));
/* ===== v8: six new lessons ===== */
const NEW_GUIDES3 = [
 {k:"shs",hz:false,cat:"basics",lvl:1,min:5,res:["gogla_tk","esmap"],src:["gogla_tk_s","esmap_tk"],fig:["shs"],
  en:{t:"Inside a solar home system",s:"Know the parts, what fails first and which parts are hazardous before you repair, collect or recycle.",b:["A solar home system has a panel, a charge controller, a battery, cables and connectors, and appliances such as lamps, a radio, a TV or a fan.","Pay-as-you-go systems add an electronic payment lock and metering unit, often built into the controller or battery box.","The battery is usually the first part to wear out and the most hazardous part at end of life.","Cables, connectors and switches fail often but are cheap and easy to replace."],d:["Small solar kits and lanterns combine the panel, battery and light in one unit, which makes repair harder; larger systems use separate parts connected by cables.","When a customer says the system is dead, check in this order: the panel in sunlight, the cables and connectors, the controller lights, then the battery. Most faults are found before the battery.","Every part has its own end-of-life route: the panel may be reused, the battery goes to a battery recycler, boards and cables to an e-waste recycler."],a:["Label each part of the systems you sell or collect so staff can identify them quickly.","Use the fault-finding order above before replacing a battery or whole unit.","Separate parts by type as soon as a system is taken apart."],env:["Keeping a system working longer avoids the materials and emissions needed for a new one.","Separating parts lets each go to the right recycler instead of being dumped together."],hs:["Batteries can short-circuit when cables are cut or connectors touch; disconnect the battery first.","Panels in daylight produce voltage even when disconnected."],mis:["Replacing the whole kit when only a cable or connector has failed.","Cutting cables while the battery is still connected."]},
  fr:{t:"L’intérieur d’un kit solaire domestique",s:"Connaître les pièces, ce qui lâche en premier et ce qui est dangereux avant de réparer, collecter ou recycler.",b:["Un kit solaire comprend un panneau, un régulateur, une batterie, des câbles et connecteurs, et des appareils : lampes, radio, téléviseur ou ventilateur.","Les kits en paiement à l’usage ajoutent un verrou électronique et un compteur, souvent intégrés au régulateur ou au boîtier batterie.","La batterie est souvent la première pièce usée et la plus dangereuse en fin de vie.","Câbles, connecteurs et interrupteurs lâchent souvent mais sont bon marché et faciles à remplacer."],d:["Les petits kits et lanternes réunissent panneau, batterie et lampe dans un seul appareil, plus difficile à réparer ; les systèmes plus grands utilisent des pièces séparées reliées par câbles.","Quand un client dit que le système est mort, vérifiez dans cet ordre : le panneau au soleil, les câbles et connecteurs, les voyants du régulateur, puis la batterie. La plupart des pannes se trouvent avant la batterie.","Chaque pièce a sa filière : le panneau peut être réemployé, la batterie va chez un recycleur de batteries, cartes et câbles chez un recycleur d’e-déchets."],a:["Étiquetez chaque pièce des systèmes vendus ou collectés pour que l’équipe les reconnaisse vite.","Suivez cet ordre de diagnostic avant de remplacer une batterie ou un kit entier.","Séparez les pièces par type dès le démontage."],env:["Faire durer un système évite les matières et émissions d’un système neuf.","Séparer les pièces permet de les envoyer au bon recycleur au lieu de tout jeter ensemble."],hs:["Une batterie peut se mettre en court-circuit si l’on coupe un câble ou si des connecteurs se touchent : débranchez-la d’abord.","Au jour, un panneau débranché produit une tension."],mis:["Remplacer tout le kit alors que seul un câble ou un connecteur est en cause.","Couper des câbles avec la batterie encore branchée."]},
  pt:{t:"Por dentro de um kit solar doméstico",s:"Conheça as peças, o que avaria primeiro e o que é perigoso antes de reparar, recolher ou reciclar.",b:["Um kit solar tem painel, regulador, bateria, cabos e conectores, e aparelhos como lâmpadas, rádio, televisor ou ventoinha.","Os kits pré-pagos acrescentam um bloqueio eletrónico de pagamento e um contador, muitas vezes dentro do regulador ou da caixa da bateria.","A bateria é normalmente a primeira peça a gastar-se e a mais perigosa em fim de vida.","Cabos, conectores e interruptores avariam muito, mas são baratos e fáceis de substituir."],d:["Os kits pequenos e lanternas juntam painel, bateria e luz numa só unidade, mais difícil de reparar; os sistemas maiores usam peças separadas ligadas por cabos.","Quando o cliente diz que o sistema morreu, verifique por esta ordem: o painel ao sol, os cabos e conectores, as luzes do regulador e só depois a bateria. A maioria das avarias está antes da bateria.","Cada peça tem o seu destino: o painel pode ser reutilizado, a bateria vai para um reciclador de baterias, placas e cabos para um reciclador de resíduos eletrónicos."],a:["Rotule cada peça dos sistemas que vende ou recolhe para a equipa as identificar depressa.","Siga a ordem de diagnóstico acima antes de trocar a bateria ou o kit inteiro.","Separe as peças por tipo logo que o sistema é desmontado."],env:["Manter um sistema a funcionar mais tempo evita os materiais e emissões de um novo.","Separar as peças permite enviá-las ao reciclador certo em vez de as despejar juntas."],hs:["A bateria pode entrar em curto se cortar cabos ou os conectores se tocarem; desligue-a primeiro.","À luz do dia, um painel desligado produz tensão."],mis:["Substituir o kit inteiro quando só falhou um cabo ou conector.","Cortar cabos com a bateria ainda ligada."]}},
 {k:"grading",hz:false,cat:"business",lvl:2,min:5,res:["gogla_bp","esmap"],src:["gogla_bp_s","basel_tg","esmap_tk"],fig:["grading"],
  en:{t:"Testing and grading used equipment for reuse",s:"A simple, honest grading system helps you price used products and keeps real waste out of the reuse market.",b:["Test every item before you sell it: does it power on, charge, and do all functions work?","Grade A: works fully and looks good. Grade B: works fully with cosmetic wear. Grade C: needs repair. Parts or scrap: not worth repairing.","Record the test result, date and who tested on a label stuck to the item.","Only working, tested equipment counts as goods for reuse; untested or broken equipment is waste."],d:["Grading builds trust. Customers and business buyers pay more when they know what they are getting, and a short warranty on Grade A and B items reduces disputes.","The Basel technical guidelines on used equipment use similar logic: equipment moved for reuse should be tested, working and protected against damage, otherwise it is treated as waste.","Keep grade C items in a separate repair queue with a time limit. If they are not repaired by then, move them to parts or recycling so they do not pile up."],a:["Write a one-page test sheet for each product type you handle.","Print grade labels A, B, C and Parts.","Set a 30-day limit for items waiting in the repair queue."],env:["Every item correctly sold for reuse avoids a new product being made.","Honest grading stops broken goods being sold as working and then dumped by buyers."],hs:["Test with the battery in good condition and terminals protected; do not test swollen batteries.","Use a fused test lead and never bypass protection circuits."],mis:["Selling untested items as working.","Leaving grade C items in the repair queue for months."]},
  fr:{t:"Tester et classer le matériel d’occasion",s:"Un classement simple et honnête aide à fixer les prix et empêche les vrais déchets d’entrer sur le marché du réemploi.",b:["Testez chaque article avant de le vendre : s’allume-t-il, charge-t-il, toutes les fonctions marchent-elles ?","Classe A : fonctionne parfaitement et en bon état. Classe B : fonctionne avec usure esthétique. Classe C : à réparer. Pièces ou rebut : pas rentable à réparer.","Notez le résultat, la date et le testeur sur une étiquette collée sur l’article.","Seul le matériel testé et fonctionnel compte comme bien de réemploi ; le reste est un déchet."],d:["Le classement crée la confiance. Clients et acheteurs paient davantage quand ils savent ce qu’ils achètent, et une courte garantie sur les classes A et B limite les litiges.","Les lignes directrices techniques de Bâle sur le matériel usagé suivent la même logique : le matériel déplacé pour réemploi doit être testé, fonctionnel et protégé, sinon il est traité comme déchet.","Gardez les articles de classe C dans une file de réparation avec un délai. S’ils ne sont pas réparés à temps, passez-les en pièces ou au recyclage."],a:["Rédigez une fiche de test d’une page par type de produit.","Imprimez des étiquettes A, B, C et Pièces.","Fixez un délai de 30 jours dans la file de réparation."],env:["Chaque article bien revendu pour réemploi évite la fabrication d’un neuf.","Un classement honnête évite que des biens cassés soient vendus comme bons puis jetés."],hs:["Testez avec une batterie en bon état et bornes protégées ; ne testez pas de batterie gonflée.","Utilisez un cordon de test avec fusible et ne court-circuitez jamais les protections."],mis:["Vendre des articles non testés comme fonctionnels.","Laisser des articles de classe C des mois dans la file de réparation."]},
  pt:{t:"Testar e classificar equipamento usado",s:"Uma classificação simples e honesta ajuda a definir preços e mantém os verdadeiros resíduos fora do mercado de reutilização.",b:["Teste cada artigo antes de vender: liga, carrega, todas as funções funcionam?","Classe A: funciona bem e está em bom estado. Classe B: funciona com desgaste estético. Classe C: precisa de reparação. Peças ou sucata: não compensa reparar.","Registe o resultado, a data e quem testou num rótulo colado no artigo.","Só equipamento testado e a funcionar conta como bem para reutilização; o resto é resíduo."],d:["A classificação cria confiança. Clientes e compradores pagam mais quando sabem o que levam, e uma garantia curta nas classes A e B reduz conflitos.","As diretrizes técnicas de Basileia sobre equipamento usado seguem a mesma lógica: o que circula para reutilização deve estar testado, a funcionar e protegido, senão é tratado como resíduo.","Mantenha os artigos da classe C numa fila de reparação com prazo. Se não forem reparados a tempo, passe-os para peças ou reciclagem."],a:["Escreva uma ficha de teste de uma página por tipo de produto.","Imprima rótulos A, B, C e Peças.","Defina um prazo de 30 dias na fila de reparação."],env:["Cada artigo bem vendido para reutilização evita fabricar um novo.","Uma classificação honesta evita que artigos avariados sejam vendidos como bons e depois despejados."],hs:["Teste com a bateria em bom estado e terminais protegidos; não teste baterias inchadas.","Use um cabo de teste com fusível e nunca anule os circuitos de proteção."],mis:["Vender artigos não testados como a funcionar.","Deixar artigos da classe C meses na fila de reparação."]}},
 {k:"records",hz:false,cat:"policy",lvl:2,min:5,res:["gogla_bp","nesrea_cc"],src:["gogla_bp_s","lasepa_rfp","esmap_tk"],fig:["custody"],
  en:{t:"Record keeping and traceability",s:"Good records protect you legally, win contracts and prove your impact.",b:["Record every load you receive: date, source, product type, count or weight, and condition.","Record what you do with it: stored where, repaired, dismantled, and the weight of each fraction produced.","Record every dispatch: receiver, their permit or registration number, transport document, weight and date.","File the receipt or certificate you get back, and keep everything together for each load."],d:["This is called chain of custody: a written trail showing where each load came from and where every part of it went. Regulators, producer responsibility schemes and funders increasingly ask for it.","Some collection schemes use a movement form that travels with each load and is signed at each handover. Ask your regulator or scheme whether one is required.","Weights in and out should roughly match. Large gaps suggest losses, theft or undocumented dumping and should be investigated."],a:["Start a simple logbook or spreadsheet with the columns above today.","Give each load a number and write it on the container.","Check once a month that weights in and out match."],env:["Traceability makes it hard for waste to be dumped quietly along the chain.","Accurate weights show the real amount of material kept out of the environment."],hs:["Records of incidents, injuries and training show whether safety measures are working.","Keep a list of who is trained to handle batteries and dismantle equipment."],mis:["Writing records at the end of the month from memory.","Not keeping copies of receivers’ permits."]},
  fr:{t:"Tenue de registres et traçabilité",s:"De bons registres vous protègent juridiquement, font gagner des contrats et prouvent votre impact.",b:["Notez chaque lot reçu : date, origine, type de produit, nombre ou poids, état.","Notez ce que vous en faites : lieu de stockage, réparation, démantèlement et poids de chaque fraction obtenue.","Notez chaque expédition : destinataire, numéro d’autorisation ou d’enregistrement, document de transport, poids et date.","Classez le reçu ou le certificat reçu en retour et gardez tout ensemble pour chaque lot."],d:["C’est la chaîne de traçabilité : une trace écrite de l’origine de chaque lot et de la destination de chacune de ses parties. Régulateurs, éco-organismes et bailleurs la demandent de plus en plus.","Certains dispositifs utilisent un bordereau de mouvement qui accompagne chaque lot et est signé à chaque remise. Demandez à votre régulateur s’il est exigé.","Les poids entrants et sortants doivent à peu près correspondre. Un écart important signale pertes, vols ou déversements non déclarés."],a:["Commencez aujourd’hui un registre simple ou un tableur avec ces colonnes.","Donnez un numéro à chaque lot et inscrivez-le sur le contenant.","Vérifiez chaque mois que les poids entrants et sortants concordent."],env:["La traçabilité rend difficile le déversement discret de déchets le long de la chaîne.","Des poids exacts montrent la quantité réelle de matières tenues hors de l’environnement."],hs:["Les registres d’incidents, blessures et formations montrent si la sécurité fonctionne.","Tenez la liste des personnes formées aux batteries et au démantèlement."],mis:["Remplir les registres en fin de mois de mémoire.","Ne pas garder de copie des autorisations des destinataires."]},
  pt:{t:"Registos e rastreabilidade",s:"Bons registos protegem-no legalmente, ganham contratos e provam o seu impacto.",b:["Registe cada carga recebida: data, origem, tipo de produto, quantidade ou peso e estado.","Registe o que faz com ela: onde fica, reparação, desmontagem e peso de cada fração obtida.","Registe cada envio: destinatário, número de licença ou registo, documento de transporte, peso e data.","Arquive o recibo ou certificado recebido e guarde tudo junto por carga."],d:["Chama-se cadeia de custódia: um registo escrito de onde veio cada carga e para onde foi cada parte. Reguladores, sistemas de responsabilidade do produtor e financiadores pedem-no cada vez mais.","Alguns sistemas usam um formulário de movimento que acompanha cada carga e é assinado em cada entrega. Pergunte ao regulador se é obrigatório.","Os pesos de entrada e saída devem coincidir aproximadamente. Grandes diferenças indicam perdas, roubo ou despejos não declarados."],a:["Comece hoje um registo simples ou folha de cálculo com estas colunas.","Dê um número a cada carga e escreva-o no recipiente.","Verifique todos os meses que os pesos de entrada e saída coincidem."],env:["A rastreabilidade dificulta o despejo discreto de resíduos ao longo da cadeia.","Pesos exatos mostram a quantidade real de material mantida fora do ambiente."],hs:["Os registos de incidentes, ferimentos e formação mostram se a segurança funciona.","Mantenha a lista de quem tem formação para baterias e desmontagem."],mis:["Escrever os registos no fim do mês de memória.","Não guardar cópias das licenças dos destinatários."]}},
 {k:"workshop",hz:true,cat:"technical",lvl:3,min:6,res:["esmap","gogla_tk"],src:["esmap_tk","who_ew","gogla_tk_s"],fig:["workshop"],
  en:{t:"Setting up a small dismantling workshop",s:"A one-way layout keeps hazardous items contained and work efficient.",b:["Arrange the space in zones that follow the work: intake and weighing, battery store, dismantling benches, sorted fractions, and dispatch.","Put the battery store in a separate, covered, ventilated area with a bunded floor or trays.","Provide a hand-washing point and a clean break area away from the benches.","Place a fire point with an extinguisher and a sand bucket between the battery store and the exit."],d:["Material should move in one direction, from intake to dispatch, so that incoming unsorted items never mix with sorted fractions.","Benches at standing or sitting height, good light and simple hand tools reduce injuries and broken parts. Avoid grinders and torches, which create dust and fumes.","Choose a site away from homes, schools and water sources, with a solid floor and a roof. Check zoning and permit rules before signing a lease."],a:["Draw a plan of your space with the zones before you move anything.","Buy the fire point and washing point equipment first.","Mark the zones on the floor with paint or tape."],env:["A covered site with a solid floor stops rain washing metals and acid into soil and drains.","Separate zones keep hazardous fractions from contaminating clean ones."],hs:["Keeping eating and resting areas away from benches stops lead dust being swallowed.","Clear walkways and exits let people escape quickly in a fire."],mis:["Storing batteries next to the dismantling bench.","Working outdoors on bare ground."]},
  fr:{t:"Aménager un petit atelier de démantèlement",s:"Un parcours à sens unique contient les objets dangereux et rend le travail efficace.",b:["Organisez l’espace en zones qui suivent le travail : réception et pesée, stock de batteries, établis de démantèlement, fractions triées, expédition.","Placez le stock de batteries dans une zone séparée, couverte, aérée, avec sol à rétention ou bacs.","Prévoyez un point de lavage des mains et un espace de pause propre loin des établis.","Installez un point incendie (extincteur et seau de sable) entre le stock de batteries et la sortie."],d:["Les matières doivent avancer dans un seul sens, de la réception à l’expédition, pour que les arrivages non triés ne se mêlent jamais aux fractions triées.","Des établis à bonne hauteur, un bon éclairage et des outils à main simples réduisent blessures et casse. Évitez meuleuses et chalumeaux, qui créent poussières et fumées.","Choisissez un site éloigné des habitations, écoles et points d’eau, avec sol dur et toit. Vérifiez urbanisme et autorisations avant de signer un bail."],a:["Dessinez le plan des zones avant de déplacer quoi que ce soit.","Achetez d’abord l’équipement du point incendie et du point de lavage.","Marquez les zones au sol avec de la peinture ou du ruban."],env:["Un site couvert à sol dur empêche la pluie d’entraîner métaux et acide vers le sol et les égouts.","Des zones séparées empêchent les fractions dangereuses de souiller les propres."],hs:["Éloigner repas et repos des établis évite d’avaler de la poussière de plomb.","Des passages et sorties dégagés permettent de fuir vite en cas de feu."],mis:["Stocker les batteries à côté de l’établi de démantèlement.","Travailler dehors à même le sol."]},
  pt:{t:"Montar uma pequena oficina de desmontagem",s:"Um percurso num só sentido mantém os artigos perigosos contidos e o trabalho eficiente.",b:["Organize o espaço em zonas que seguem o trabalho: receção e pesagem, armazém de baterias, bancadas de desmontagem, frações separadas e expedição.","Ponha o armazém de baterias numa zona separada, coberta, ventilada, com chão de contenção ou tabuleiros.","Tenha um ponto de lavagem das mãos e uma zona de pausa limpa longe das bancadas.","Coloque um ponto de incêndio com extintor e balde de areia entre o armazém de baterias e a saída."],d:["O material deve avançar num só sentido, da receção à expedição, para que o que chega por separar nunca se misture com as frações separadas.","Bancadas à altura certa, boa luz e ferramentas manuais simples reduzem lesões e peças partidas. Evite rebarbadoras e maçaricos, que criam poeiras e fumos.","Escolha um local longe de casas, escolas e fontes de água, com chão firme e telhado. Confirme o ordenamento e as licenças antes de assinar o arrendamento."],a:["Desenhe a planta das zonas antes de mudar qualquer coisa.","Compre primeiro o equipamento do ponto de incêndio e de lavagem.","Marque as zonas no chão com tinta ou fita."],env:["Um local coberto com chão firme impede a chuva de levar metais e ácido para o solo e esgotos.","Zonas separadas evitam que frações perigosas contaminem as limpas."],hs:["Manter refeições e descanso longe das bancadas evita engolir poeira de chumbo.","Passagens e saídas livres permitem fugir depressa num incêndio."],mis:["Guardar baterias ao lado da bancada de desmontagem.","Trabalhar ao ar livre sobre terra."]}},
 {k:"informal",hz:false,cat:"business",lvl:2,min:5,res:["gsdrc","gem"],src:["who_ew","gem_s","sd2025"],
  en:{t:"Working with informal collectors and repairers",s:"Most e-waste in the region passes through informal hands. Working with them, safely and fairly, is often the fastest way to collect more.",b:["Informal collectors and repairers know where e-waste is and already move large volumes.","Offer fair, transparent prices per kilogram or per item, paid promptly.","Buy whole items and batteries intact, not burnt or stripped material, and explain why.","Share protective equipment, basic training and this app’s lessons with partners."],d:["Banning or ignoring the informal sector usually pushes activity out of sight. Bringing collectors into a formal chain lets you control safety and quality while they keep an income.","Simple agreements help: a registered list of collectors, an ID card, agreed prices and a rule that no burnt or acid-drained material is bought.","Women and young people are often part of informal work. Make sure training and equipment reach them, and never accept material collected by children."],a:["List the informal collectors and repairers you already buy from or meet.","Publish a price sheet for whole items and batteries.","Run a short safety session for partners every quarter."],env:["Paying for whole items removes the incentive to burn cables or dump the low-value parts.","Larger formal volumes make proper recycling of hazardous fractions more affordable."],hs:["Informal workers are often exposed to lead, smoke and acid; training and equipment reduce this quickly.","Children must not collect or handle e-waste."],mis:["Buying burnt copper or stripped boards, which rewards burning.","Paying late or changing prices without notice."]},
  fr:{t:"Travailler avec les collecteurs et réparateurs informels",s:"La plupart des e-déchets de la région passent par l’informel. Travailler avec ces acteurs, en sécurité et équitablement, est souvent le moyen le plus rapide de collecter plus.",b:["Collecteurs et réparateurs informels savent où sont les e-déchets et déplacent déjà de gros volumes.","Proposez des prix justes et transparents au kilo ou à l’article, payés rapidement.","Achetez des articles entiers et des batteries intactes, pas de matière brûlée ou dépouillée, et expliquez pourquoi.","Partagez équipements de protection, formation de base et les leçons de cette application."],d:["Interdire ou ignorer l’informel le pousse dans l’ombre. Intégrer les collecteurs dans une chaîne formelle permet de maîtriser sécurité et qualité tout en préservant leurs revenus.","Des accords simples aident : liste de collecteurs enregistrés, carte d’identification, prix convenus et règle de ne jamais acheter de matière brûlée ou vidée de son acide.","Femmes et jeunes travaillent souvent dans l’informel. Assurez-vous que formation et équipement les atteignent, et n’acceptez jamais de matière collectée par des enfants."],a:["Listez les collecteurs et réparateurs informels avec qui vous travaillez déjà.","Publiez une grille de prix pour articles entiers et batteries.","Organisez une courte séance de sécurité chaque trimestre."],env:["Payer les articles entiers supprime l’intérêt de brûler les câbles ou de jeter les parties peu rentables.","Des volumes formels plus grands rendent abordable le recyclage correct des fractions dangereuses."],hs:["Les travailleurs informels sont souvent exposés au plomb, aux fumées et à l’acide ; formation et équipement réduisent vite ces risques.","Les enfants ne doivent ni collecter ni manipuler d’e-déchets."],mis:["Acheter du cuivre brûlé ou des cartes dépouillées, ce qui récompense le brûlage.","Payer en retard ou changer les prix sans prévenir."]},
  pt:{t:"Trabalhar com coletores e reparadores informais",s:"A maior parte dos resíduos eletrónicos da região passa por mãos informais. Trabalhar com eles, com segurança e justiça, é muitas vezes a forma mais rápida de recolher mais.",b:["Coletores e reparadores informais sabem onde estão os resíduos e já movimentam grandes volumes.","Ofereça preços justos e transparentes ao quilo ou por artigo, pagos a tempo.","Compre artigos inteiros e baterias intactas, não material queimado ou desmontado, e explique porquê.","Partilhe equipamento de proteção, formação básica e as lições desta app."],d:["Proibir ou ignorar o setor informal empurra a atividade para a sombra. Integrar os coletores numa cadeia formal permite controlar segurança e qualidade mantendo o seu rendimento.","Acordos simples ajudam: lista de coletores registados, cartão de identificação, preços combinados e a regra de nunca comprar material queimado ou sem ácido.","Mulheres e jovens fazem muitas vezes trabalho informal. Garanta que a formação e o equipamento chegam até eles, e nunca aceite material recolhido por crianças."],a:["Liste os coletores e reparadores informais com quem já trabalha.","Publique uma tabela de preços para artigos inteiros e baterias.","Faça uma pequena sessão de segurança por trimestre."],env:["Pagar artigos inteiros retira o incentivo para queimar cabos ou despejar as partes de pouco valor.","Volumes formais maiores tornam acessível a reciclagem correta das frações perigosas."],hs:["Os trabalhadores informais estão muitas vezes expostos a chumbo, fumo e ácido; formação e equipamento reduzem isto depressa.","As crianças não devem recolher nem manusear resíduos."],mis:["Comprar cobre queimado ou placas desmontadas, o que premeia a queima.","Pagar tarde ou mudar preços sem aviso."]}},
 {k:"awareness",hz:false,cat:"business",lvl:1,min:4,res:["gogla_tk","itu_learn"],src:["gogla_tk_s","who_ew"],
  en:{t:"Raising customer awareness",s:"People bring e-waste back when they know why, where and what they get in return.",b:["Explain the why in one sentence: old batteries and electronics poison soil and water and harm children’s health.","Explain the where and when: a named place, opening days and a phone or WhatsApp number.","Explain the benefit: a discount, airtime, a small payment or simply free, safe disposal.","Use the channels people already use: WhatsApp groups, community radio, markets, churches, mosques and schools."],d:["Short, local messages work better than long explanations. Use local languages, pictures of the actual items you accept, and real people from the community.","Collection days at markets or events, announced a week before and on the day, often collect more than a permanent point nobody knows about.","Thank people publicly, share how much was collected, and repeat regularly. Awareness fades quickly without reminders."],a:["Write a three-line message covering why, where and benefit, and translate it into local languages.","Plan one collection day and announce it on radio and WhatsApp.","Use the Events tab in this app to invite other members."],env:["Every battery returned is one fewer battery broken open, burned or thrown into a river.","Awareness also reduces demand for very cheap, short-lived products."],hs:["Tell people never to open batteries or burn electronics at home.","Ask people to bring swollen or leaking batteries in a plastic bag and to tell staff."],mis:["Long technical messages in a single language.","One-off campaigns with no follow-up."]},
  fr:{t:"Sensibiliser les clients",s:"Les gens rapportent leurs e-déchets quand ils savent pourquoi, où et ce qu’ils y gagnent.",b:["Expliquez le pourquoi en une phrase : vieilles batteries et appareils empoisonnent sol et eau et nuisent à la santé des enfants.","Expliquez le où et le quand : un lieu précis, des jours d’ouverture et un numéro de téléphone ou WhatsApp.","Expliquez l’avantage : une remise, du crédit, un petit paiement ou simplement une élimination gratuite et sûre.","Utilisez les canaux déjà utilisés : groupes WhatsApp, radios communautaires, marchés, églises, mosquées et écoles."],d:["Des messages courts et locaux marchent mieux que de longues explications. Utilisez les langues locales, des photos des articles acceptés et des personnes de la communauté.","Des journées de collecte sur les marchés ou lors d’événements, annoncées une semaine avant et le jour même, collectent souvent plus qu’un point permanent inconnu.","Remerciez publiquement, partagez les quantités collectées et répétez régulièrement : la sensibilisation s’efface vite sans rappel."],a:["Rédigez un message de trois lignes (pourquoi, où, avantage) et traduisez-le en langues locales.","Planifiez une journée de collecte et annoncez-la à la radio et sur WhatsApp.","Utilisez l’onglet Événements de l’application pour inviter les autres membres."],env:["Chaque batterie rapportée est une batterie de moins ouverte, brûlée ou jetée dans une rivière.","La sensibilisation réduit aussi la demande de produits très bon marché à courte durée de vie."],hs:["Dites aux gens de ne jamais ouvrir de batteries ni brûler d’appareils à la maison.","Demandez d’apporter les batteries gonflées ou qui fuient dans un sac plastique et de prévenir le personnel."],mis:["Des messages techniques longs dans une seule langue.","Des campagnes ponctuelles sans suivi."]},
  pt:{t:"Sensibilizar os clientes",s:"As pessoas devolvem os resíduos quando sabem porquê, onde e o que ganham.",b:["Explique o porquê numa frase: baterias e aparelhos velhos envenenam o solo e a água e prejudicam a saúde das crianças.","Explique o onde e o quando: um local concreto, dias de abertura e um número de telefone ou WhatsApp.","Explique o benefício: um desconto, saldo, um pequeno pagamento ou simplesmente eliminação gratuita e segura.","Use os canais que as pessoas já usam: grupos de WhatsApp, rádios comunitárias, mercados, igrejas, mesquitas e escolas."],d:["Mensagens curtas e locais funcionam melhor do que longas explicações. Use as línguas locais, fotos dos artigos aceites e pessoas reais da comunidade.","Dias de recolha em mercados ou eventos, anunciados uma semana antes e no próprio dia, recolhem muitas vezes mais do que um ponto fixo que ninguém conhece.","Agradeça publicamente, partilhe quanto foi recolhido e repita com regularidade; a sensibilização desaparece depressa sem lembretes."],a:["Escreva uma mensagem de três linhas (porquê, onde, benefício) e traduza-a para as línguas locais.","Planeie um dia de recolha e anuncie-o na rádio e no WhatsApp.","Use o separador Eventos desta app para convidar outros membros."],env:["Cada bateria devolvida é menos uma aberta, queimada ou atirada a um rio.","A sensibilização também reduz a procura de produtos muito baratos e de vida curta."],hs:["Diga às pessoas para nunca abrir baterias nem queimar aparelhos em casa.","Peça que tragam baterias inchadas ou com fugas num saco de plástico e avisem a equipa."],mis:["Mensagens técnicas longas numa só língua.","Campanhas pontuais sem continuidade."]}}
];
/* Common mistakes for the existing 20 lessons */
const GUIDE_MIS = {
 what:{en:["Scrapping equipment that still works or could be repaired.","Throwing small items such as phones and lanterns into household waste."],fr:["Mettre au rebut du matériel qui marche encore ou serait réparable.","Jeter les petits objets comme téléphones et lanternes avec les ordures ménagères."],pt:["Deitar fora equipamento que ainda funciona ou podia ser reparado.","Deitar pequenos artigos como telemóveis e lanternas no lixo doméstico."]},
 hazard:{en:["Assuming that small amounts of lead or mercury are harmless.","Letting children help with sorting or dismantling."],fr:["Croire que de petites quantités de plomb ou de mercure sont sans danger.","Laisser des enfants aider au tri ou au démantèlement."],pt:["Achar que pequenas quantidades de chumbo ou mercúrio são inofensivas.","Deixar crianças ajudar na triagem ou na desmontagem."]},
 store:{en:["Stacking batteries on top of each other or on metal shelves.","Storing damaged lithium batteries together with healthy ones."],fr:["Empiler les batteries ou les poser sur des étagères métalliques.","Stocker les batteries lithium abîmées avec les saines."],pt:["Empilhar baterias ou pô-las em prateleiras metálicas.","Guardar baterias de lítio danificadas junto das boas."]},
 panels:{en:["Breaking panels to recover the frame and leaving the glass outdoors.","Assuming a disconnected panel is electrically safe."],fr:["Casser les panneaux pour le cadre et laisser le verre dehors.","Croire qu’un panneau débranché est sans danger électrique."],pt:["Partir painéis para tirar a moldura e deixar o vidro ao ar livre.","Achar que um painel desligado é eletricamente seguro."]},
 repair:{en:["Replacing a whole unit when only the battery or a cable has failed.","Throwing replaced parts into general waste."],fr:["Remplacer tout l’appareil alors que seule la batterie ou un câble est en cause.","Jeter les pièces remplacées avec les déchets ordinaires."],pt:["Trocar a unidade inteira quando só falhou a bateria ou um cabo.","Deitar as peças substituídas no lixo comum."]},
 business:{en:["Accepting all e-waste without a route for the low-value fractions.","Leaving safety equipment and disposal costs out of your prices."],fr:["Accepter tous les e-déchets sans filière pour les fractions peu rentables.","Oublier les équipements de sécurité et l’élimination dans vos prix."],pt:["Aceitar todos os resíduos sem destino para as frações de pouco valor.","Deixar o equipamento de segurança e a eliminação fora dos preços."]},
 partner:{en:["Choosing the buyer who pays most without checking where the waste goes.","Handing over loads without getting a receipt."],fr:["Choisir l’acheteur qui paie le plus sans vérifier où vont les déchets.","Remettre des lots sans obtenir de reçu."],pt:["Escolher o comprador que paga mais sem ver para onde vão os resíduos.","Entregar cargas sem recibo."]},
 rules:{en:["Assuming that no specific e-waste law means no rules apply.","Waiting for an inspection before asking about permits."],fr:["Croire que sans loi spécifique, aucune règle ne s’applique.","Attendre une inspection pour se renseigner sur les autorisations."],pt:["Achar que sem lei própria não se aplicam regras.","Esperar por uma inspeção para perguntar pelas licenças."]},
 batteries:{en:["Mixing old and new cells or different chemistries in one pack.","Selling second-life packs without testing and labelling their capacity."],fr:["Mélanger cellules anciennes et neuves ou chimies différentes dans un bloc.","Vendre des blocs de seconde vie sans tester ni étiqueter leur capacité."],pt:["Misturar células velhas e novas ou químicas diferentes num bloco.","Vender blocos de segunda vida sem testar nem rotular a capacidade."]},
 collect:{en:["Opening a collection point before agreeing who will empty it.","Leaving batteries in open bins exposed to rain and sun."],fr:["Ouvrir un point de collecte sans avoir convenu de qui le vide.","Laisser des batteries dans des bacs ouverts sous la pluie et le soleil."],pt:["Abrir um ponto de recolha sem combinar quem o esvazia.","Deixar baterias em contentores abertos à chuva e ao sol."]},
 ppe:{en:["Wearing protective equipment only when visitors come.","Eating or drinking at the dismantling bench."],fr:["Porter les protections seulement quand il y a des visiteurs.","Manger ou boire à l’établi de démantèlement."],pt:["Usar proteção só quando há visitas.","Comer ou beber na bancada de desmontagem."]},
 data:{en:["Assuming that deleting files removes all data.","Leaving customers’ unwiped devices in an open store."],fr:["Croire que supprimer les fichiers efface toutes les données.","Laisser les appareils non effacés des clients dans un local ouvert."],pt:["Achar que apagar ficheiros remove todos os dados.","Deixar aparelhos de clientes por apagar num armazém aberto."]},
 epr:{en:["Waiting for EPR to become law before tracking sales.","Assuming EPR only applies to large manufacturers."],fr:["Attendre que la REP devienne loi pour suivre les ventes.","Croire que la REP ne concerne que les grands fabricants."],pt:["Esperar que a RAP seja lei para registar as vendas.","Achar que a RAP só se aplica a grandes fabricantes."]},
 takeback:{en:["Collecting returns without a plan to move them on.","Letting returned batteries pile up at agents’ homes."],fr:["Collecter des retours sans plan pour les évacuer.","Laisser les batteries retournées s’accumuler chez les agents."],pt:["Recolher devoluções sem plano para as encaminhar.","Deixar baterias devolvidas acumular em casa dos agentes."]},
 transport:{en:["Declaring e-waste as second-hand goods to avoid paperwork.","Shipping before written consent has arrived."],fr:["Déclarer des e-déchets comme biens d’occasion pour éviter les formalités.","Expédier avant d’avoir reçu l’accord écrit."],pt:["Declarar resíduos como bens usados para evitar papelada.","Enviar antes de chegar o consentimento escrito."]},
 materials:{en:["Burning cables to save time.","Mixing grades of circuit boards in one bag."],fr:["Brûler des câbles pour gagner du temps.","Mélanger les qualités de cartes dans un même sac."],pt:["Queimar cabos para poupar tempo.","Misturar classes de placas no mesmo saco."]},
 dismantle:{en:["Using hammers or force on battery packs.","Skipping the capacitor discharge step."],fr:["Utiliser marteau ou force sur les blocs batteries.","Sauter l’étape de décharge des condensateurs."],pt:["Usar martelo ou força nos blocos de baterias.","Saltar o passo de descarga dos condensadores."]},
 packing:{en:["Packing batteries loose so that terminals can touch.","Carrying waste batteries inside the driver’s cab."],fr:["Emballer les batteries en vrac, bornes pouvant se toucher.","Transporter des batteries usagées dans la cabine."],pt:["Embalar baterias soltas, com terminais a poderem tocar-se.","Levar baterias usadas na cabine do motorista."]},
 lamps:{en:["Throwing fluorescent tubes into a skip where they break.","Vacuuming up a broken lamp."],fr:["Jeter les tubes fluorescents dans une benne où ils cassent.","Passer l’aspirateur sur une lampe cassée."],pt:["Atirar tubos fluorescentes para um contentor onde partem.","Aspirar uma lâmpada partida."]},
 emergency:{en:["Fighting a large fire yourself instead of evacuating.","Putting a burnt lithium battery straight back into storage."],fr:["Combattre soi-même un grand feu au lieu d’évacuer.","Remettre aussitôt une batterie lithium brûlée en stock."],pt:["Combater sozinho um incêndio grande em vez de evacuar.","Voltar a guardar logo uma bateria de lítio queimada."]}
};
NEW_GUIDES3.forEach(g => GUIDES.push(g));
GUIDES.forEach(g => { const m = GUIDE_MIS[g.k]; if (m) ["en","fr","pt"].forEach(l => { g[l].mis = m[l]; }); });
const GUIDE_FIG = {what:["cycle"],business:["chain"],collect:["chain"],batteries:["triage"],store:["triage"],dismantle:["dismantle"],emergency:["emergency"],lamps:["lamp"],epr:["epr"],transport:["consent"],panels:["shs"]};
GUIDES.forEach(g => { if (!g.fig && GUIDE_FIG[g.k]) g.fig = GUIDE_FIG[g.k]; });
/* ===== National directory of organisations and policy library (checked October 2026) ===== */
Object.assign(SOURCES, {
 rea_ng:{org:"Rural Electrification Agency (Nigeria)",t:"REA official website",url:"https://www.rea.gov.ng/",kind:"official"},
 devex_aberme:{org:"Devex (directory)",t:"ABERME: Beninese Agency for Rural Electrification and Energy Management",url:"https://www.devex.com/organizations/beninese-agency-for-rural-electrification-and-energy-management-aberme-137833",kind:"secondary"},
 wb_ne:{org:"World Bank (PAD4519)",t:"Niger: Accelerating Electricity Access project (ANPER, ANERSOL)",url:"https://documents1.worldbank.org/curated/en/509521641922250371/pdf/Niger-First-Phase-of-Accelerating-Electricity-Access-Project.pdf",kind:"official"},
 wb_ml:{org:"World Bank (PAD4772)",t:"Mali: electricity access project (AMADER role)",url:"https://documents1.worldbank.org/curated/en/099092923114511777/pdf/BOSIB-89062c81-3273-4409-adf6-d5bc2b2aae7f.pdf",kind:"official"},
 lg_rogeap:{org:"Lighting Global",t:"ROGEAP overview: 15 ECOWAS countries plus Cameroon, Chad, Mauritania and CAR",url:"https://www.lightingglobal.org/resource/regional-off-grid-electrification-project-rogep-overview/",kind:"official"},
 acetaf_gh:{org:"ACE TAF (2021)",t:"Stand-alone solar market update: Ghana (AGSI, REAG)",url:"https://www.ace-taf.org/wp-content/uploads/2021/03/Stand-Alone-Solar-SAS-Market-Update-Ghana.pdf",kind:"secondary"},
 enn_agsi:{org:"Energy News Network",t:"Association of Ghana Solar Industries (AGSI)",url:"https://energy-news-network.com/networking/west-africa-energy-cooperation-summit/sponsors/association-of-ghana-solar-industries/",kind:"secondary"},
 gsc_rean:{org:"Global Solar Council",t:"Renewable Energy Association of Nigeria (REAN)",url:"https://www.globalsolarcouncil.org/members/renewable-energy-association-of-nigeria/",kind:"secondary"},
 cth_wa:{org:"Clean Technology Hub (2023)",t:"Import duties and VAT on off-grid solar in West Africa (WAREA, REASL, REAN)",url:"https://cleantechnologyhub.com/wp-content/uploads/2023/03/Impact-of-Import-Duties-and-VAT-on-Affordability-and-Uptake-in-WA-FINAL-1.pdf",kind:"secondary"},
 wiki_efo:{org:"Wikipedia",t:"Energy For Opportunity (Sierra Leone)",url:"https://en.wikipedia.org/wiki/Energy_For_Opportunity",kind:"secondary"},
 gem_wiki:{org:"Global Energy Monitor wiki",t:"Power sector institutions in the West African Power Pool",url:"https://www.gem.wiki/Power_Sector_Transition_in_the_West_African_Power_Pool",kind:"secondary"},
 osiris_rk:{org:"OSIRIS (2026)",t:"Babacar Mbengue and RKovera: e-waste traceability in Senegal",url:"https://www.osiris.sn/babacar-mbengue-traque-et-valorise-les-dechets-electroniques-au-senegal.html",kind:"secondary"},
 green_o:{org:"Green O",t:"Green O: sorting, collection and recycling, Senegal",url:"https://green-o.co/",kind:"secondary"},
 ewasas:{org:"EWASAS",t:"E-waste Days 2026 (West Africa)",url:"https://ewasas.com/ewastedays/",kind:"secondary"},
 rg_sn:{org:"ResearchGate (2018)",t:"Gestion des DEEE au Sénégal : acteurs et stratégie d’organisation de la filière",url:"https://www.researchgate.net/publication/322433955_Gestion_des_dechets_d'equipements_electriques_et_electroniques_DEEE_au_Senegal_acteurs_et_strategie_d'organisation_de_la_filiere",kind:"secondary"},
 burkinadoc:{org:"Burkina Doc",t:"Gestion des déchets solides au Burkina Faso (ABPEV, CERVAM, Clic Vert)",url:"https://www.burkinadoc.milecole.org/eco-developpement/article-assainissement-gestions-des-dechets-solides-au-burkina-faso/",kind:"secondary"},
 sidwaya_bf:{org:"Sidwaya",t:"Vente des déchets électroniques au Burkina Faso (ABPEV, CERVAM)",url:"https://www.sidwaya.info/vente-des-dechets-electroniques-un-business-juteux-meconnu/",kind:"secondary"},
 solidatech_cv:{org:"Solidatech",t:"Clic Vert: Orange–Emmaüs International mobile phone recycling workshops in Africa",url:"https://www.solidatech.fr/projets/clic-vert/",kind:"secondary"},
 ecopledge_bj:{org:"Eco-Pledge Africa",t:"Benin e-waste recycling and green jobs (Ericsson–MTN take-back)",url:"https://eco-pledgeafrica.com/eco-innovation/linitiative-du-benin-dans-le-recyclage-des-dechets-electroniques-et-la-creation-demplois-verts-un-modele-pour-lafrique-et-au-dela/",kind:"secondary"},
 sl_swap:{org:"Sierraloaded (Feb 2026)",t:"SWAP and Youth for Circularity projects; UNDP–Samsung e-waste pilot",url:"https://sierraloaded.sl/news/initiative-waste-mgt-circular-econmy-sierra-leone/",kind:"secondary"},
 ceprec_sl:{org:"CEPREC",t:"From e-waste to enterprise: Sierra Leone (EREVETS, proposed Masiaka centre)",url:"https://www.ceprec.co/blog-posts/from-e-waste-to-enterprise-circular-economy-opportunities-in-sierra-leone",kind:"secondary"},
 iclei_awc:{org:"ICLEI Africa",t:"African Waste Centre and Beyond Burning Alliance",url:"https://africa.iclei.org/african-waste-centre/",kind:"official"},
 unosd_lr:{org:"Liberia EPA via UNOSD (2025)",t:"Progress and state of waste management in Liberia (NSWMP 2024)",url:"https://unosd.un.org/sites/unosd.un.org/files/session_2_liberia.pdf",kind:"official"},
 mcc_lr:{org:"Journal of Positive School Psychology (research paper)",t:"Solid waste management in Monrovia, Liberia",url:"https://www.journalppw.com/index.php/jpsp/article/download/1153/611/1341",kind:"secondary"},
 odi_waste:{org:"ODI",t:"Waste management in Africa: Freetown and Kanifing",url:"https://media.odi.org/documents/Waste_management_in_African_cities_FINAL_VERSION.pdf",kind:"secondary"},
 togofirst_gedec:{org:"Togo First (Oct 2024)",t:"GEDEC Togo: communal waste policies",url:"https://www.togofirst.com/fr/gouvernance-economique/2310-15047-gestion-des-dechets-bientot-des-politiques-communales-ambitieuses-dans-cinq-communes",kind:"secondary"},
 actu_togo:{org:"Actu Togo (Feb 2026)",t:"Joint ministerial circular on communal waste management",url:"https://actu-togo.tg/2026/02/12/togo-gestion-des-dechets-et-salubrite-le-gouvernement-renforce-les-actions-communales/",kind:"secondary"},
 faolex_at2er:{org:"FAOLEX (Journal officiel du Togo)",t:"Décret portant création de l’AT2ER (2016)",url:"https://faolex.fao.org/docs/pdf/tog167345.pdf",kind:"official"},
 giz_togo:{org:"GIZ",t:"ProEnergie: rural electrification in Togo",url:"https://www.giz.de/en/projects/promouvoir-lelectrification-rurale-au-togo",kind:"official"},
 un_togo:{org:"UN DESA national report",t:"Togo: waste management (PNHAT, Basel ratification 2004)",url:"https://sustainabledevelopment.un.org/content/documents/dsd/dsd_aofw_ni/ni_pdfs/NationalReports/togo/waste.pdf",kind:"official"},
 un_mali:{org:"UN DESA national report",t:"Mali: Politique nationale d’assainissement, waste management",url:"https://www.un.org/esa/dsd/dsd_aofw_ni/ni_pdfs/NationalReports/mali/GESTION_DES_DECHETS-Waste_managment.pdf",kind:"official"},
 weee_forum:{org:"WEEE Forum",t:"Erion and EPRON twinning programme",url:"https://weee-forum.org/?p=4747",kind:"secondary"},
 wiki_anaged:{org:"Wikipédia",t:"Agence nationale de gestion des déchets (Côte d’Ivoire): décret n° 2017-692",url:"https://fr.wikipedia.org/wiki/Agence_nationale_de_gestion_des_d%C3%A9chets_(C%C3%B4te_d%E2%80%99Ivoire)",kind:"secondary"},
 ehpmp_tor:{org:"Ghana EPA (EHPMP)",t:"ToR: e-waste collection, dismantling and holding centres (National Integrated E-waste Management Scheme 2018)",url:"https://ehpmp.epa.gov.gh/wp-content/uploads/2024/03/03-FINAL_TOR_DESIGN-AND-SUPERVISION_E-WASTE_CC_DC-HOC.pdf",kind:"official"},
 wiki_nesrea:{org:"Wikipedia",t:"NESREA (Act amended in 2018)",url:"https://en.wikipedia.org/wiki/National_Environmental_Standards_and_Regulations_Enforcement_Agency",kind:"secondary"},
 faolex_lr:{org:"FAOLEX",t:"An Act Creating the Environment Protection Agency of the Republic of Liberia",url:"https://faolex.fao.org/docs/pdf/lbr129839.pdf",kind:"official"},
 minepded_a001:{org:"MINEPDED",t:"Arrêté n° 001/MINEPDED du 15 octobre 2012 (permis environnemental, gestion des déchets)",url:"https://minepded.gov.cm/wp-content/uploads/2021/09/Arr%C3%AAt%C3%A9-N%C2%B0001-MINEPDED-du-15-octobre-2012.pdf",kind:"official"}
});
const SECTORS = ["public","private","ngo","research","intl"];
const ROLES = ["policy","management","collection","recycling","repair","outreach","ogs"];
const O = (n, sector, roles, en, fr, pt, extra) => Object.assign({n, sector, roles, d:{en, fr, pt}}, extra || {});
const ORGS = {
 "Regional":[
  O("ECOWAS / ROGEAP","intl",["ogs","policy"],"Regional Off-Grid Electricity Access Project in 19 countries; ECOWAS implements the market-development component.","Projet régional d’accès à l’électricité hors réseau dans 19 pays ; la CEDEAO met en œuvre la composante de développement du marché.","Projeto regional de acesso à eletricidade fora da rede em 19 países; a CEDEAO executa a componente de desenvolvimento de mercado.",{web:"https://rogeap.org",src:["lg_rogeap","ecowas_rogeap"]}),
  O("ROGEAP Project Fund Manager","intl",["ogs"],"Grants, acceleration and environmental and social risk support for off-grid solar companies; ASPIRE installer training.","Subventions, accélération et appui à la gestion des risques E&S pour les entreprises solaires ; formation ASPIRE.","Subvenções, aceleração e apoio à gestão de riscos E&S para empresas solares; formação ASPIRE.",{web:"https://rogeappfm.com",src:["rogeap_pfm_s"]}),
  O("West African Renewable Energy Association (WAREA)","private",["ogs","policy"],"Regional federation of national renewable energy associations.","Fédération régionale des associations nationales d’énergies renouvelables.","Federação regional das associações nacionais de energias renováveis.",{src:["cth_wa"]}),
  O("GOGLA","intl",["ogs","outreach"],"Global off-grid solar association; e-waste toolkit, business blueprints and Solar E-Waste Challenge.","Association mondiale du solaire hors réseau ; boîte à outils e-déchets, modèles d’entreprise et Solar E-Waste Challenge.","Associação mundial do solar fora da rede; kit de resíduos, modelos de negócio e Solar E-Waste Challenge.",{web:"https://gogla.org/climate/circularity-e-waste/e-waste-toolkit/",src:["gogla_tk_s"]}),
  O("ICLEI Africa: African Waste Centre","intl",["management","outreach"],"Supports municipalities on integrated waste systems; leads the Beyond Burning Alliance against open waste burning.","Appuie les communes sur la gestion intégrée des déchets ; anime la Beyond Burning Alliance contre le brûlage à l’air libre.","Apoia municípios em sistemas integrados de resíduos; lidera a Beyond Burning Alliance contra a queima a céu aberto.",{web:"https://africa.iclei.org/african-waste-centre/",src:["iclei_awc"]}),
  O("Basel Convention secretariat","intl",["policy"],"Lists every country’s competent authority and focal point for hazardous waste and e-waste movements.","Liste les autorités compétentes et correspondants de chaque pays pour les mouvements de déchets dangereux et d’e-déchets.","Lista as autoridades competentes e pontos focais de cada país para movimentos de resíduos perigosos.",{web:"https://www.basel.int/Countries/CountryContacts/tabid/1342/Default.aspx",src:["basel_cc"]}),
  O("WEEE Forum","intl",["management","policy"],"International association of e-waste producer responsibility organisations; twinning programme with EPRON (Nigeria).","Association internationale des éco-organismes DEEE ; programme de jumelage avec EPRON (Nigeria).","Associação internacional de organizações de responsabilidade do produtor; geminação com a EPRON (Nigéria).",{src:["weee_forum"]})],
 "Nigeria":[
  O("NESREA","public",["policy","management"],"Federal regulator for e-waste; registers producers, PROs, collectors and recyclers under EPR.","Régulateur fédéral des e-déchets ; enregistre producteurs, éco-organismes, collecteurs et recycleurs.","Regulador federal; regista produtores, ORP, coletores e recicladores no âmbito da RAP.",{addr:"No. 56 Lome Crescent, Wuse Zone 7, Abuja",phone:["+234 915 399 3191"],email:["info@nesrea.gov.ng"],web:"https://nesrea.gov.ng",src:["nesrea_site"]}),
  O("Lagos State Environmental Protection Agency (LASEPA)","public",["management"],"State agency; supported the UNEP project to set up e-waste collection centres in Lagos.","Agence de l’État de Lagos ; a appuyé le projet du PNUE de centres de collecte à Lagos.","Agência do estado de Lagos; apoiou o projeto do PNUA de centros de recolha.",{web:"https://www.lasepa.gov.ng",src:["lasepa_rfp"]}),
  O("Rural Electrification Agency (REA)","public",["ogs"],"Federal agency for rural electrification, including off-grid solar programmes.","Agence fédérale d’électrification rurale, y compris les programmes solaires hors réseau.","Agência federal de eletrificação rural, incluindo programas solares fora da rede.",{addr:"22 Freetown Street, Wuse 2, Abuja",phone:["+234 811 249 4040"],web:"https://www.rea.gov.ng/",src:["rea_ng","devex_aberme"]}),
  O("EPRON","private",["management","collection"],"Producer responsibility organisation for electronics; producers, collection centres and recyclers must register with it.","Éco-organisme de l’électronique ; producteurs, centres de collecte et recycleurs doivent s’y enregistrer.","ORP da eletrónica; produtores, centros de recolha e recicladores têm de se registar.",{addr:"13b Ikorodu–Ososun Road, Maryland, Lagos",src:["unep_ng","epron_dir"]}),
  O("Renewable Energy Association of Nigeria (REAN)","private",["ogs","policy"],"Non-profit industry body of renewable energy companies, founded in 2016.","Organisation professionnelle à but non lucratif des entreprises d’énergies renouvelables, créée en 2016.","Associação sem fins lucrativos das empresas de renováveis, criada em 2016.",{src:["gsc_rean"]}),
  O("Hinckley Recycling","private",["recycling","collection"],"Lagos recycler on the NESREA list; battery recycling investment announced.","Recycleur de Lagos sur la liste NESREA ; investissement annoncé dans le recyclage des batteries.","Reciclador de Lagos na lista da NESREA; investimento anunciado em baterias.",{email:["aclews@hinckley.com.ng"],src:["nesrea_cc","techcabal_ng"]}),
  O("E-Terra Technologies","private",["recycling","collection"],"Lagos e-waste collector and recycler on the NESREA list.","Collecteur et recycleur de Lagos sur la liste NESREA.","Coletor e reciclador de Lagos na lista da NESREA.",{email:["patrick.inoh@eterra.com.ng"],src:["nesrea_cc"]}),
  O("Recycle Points","private",["collection"],"Lagos collection centre on the NESREA list (Festac Town).","Centre de collecte de Lagos sur la liste NESREA (Festac Town).","Centro de recolha de Lagos na lista da NESREA (Festac Town).",{email:["mazi.ukonu@recyclepoints.com"],src:["nesrea_cc"]}),
  O("UNEP / GEF circular electronics project","intl",["policy","management"],"Supported revision of the e-waste regulations, EPR roadmap and collection centres.","A appuyé la révision du règlement, la feuille de route REP et les centres de collecte.","Apoiou a revisão do regulamento, o roteiro de RAP e os centros de recolha.",{src:["unep_ng"]})],
 "Ghana":[
  O("Environmental Protection Authority (EPA)","public",["policy","management"],"Regulator; registers importers and licenses e-waste operators; regional offices nationwide.","Régulateur ; enregistre les importateurs et autorise les opérateurs ; bureaux régionaux.","Regulador; regista importadores e licencia operadores; escritórios regionais.",{addr:"Accra Central (GA-107-1998), P.O. Box M.326",phone:["050 669 4760"],email:["info@epa.gov.gh"],web:"https://www.epa.gov.gh/new/our-offices/",src:["epa_gh_contact"]}),
  O("E-Waste Fund","public",["management","collection"],"Finances collection, recycling and incentives from the advance eco-levy.","Finance collecte, recyclage et incitations grâce à l’écotaxe.","Financia recolha, reciclagem e incentivos com a ecotaxa.",{addr:"No. 1 Rangoon Street, Cantonments, Accra",phone:["0302 984 455","0800 392 783"],email:["info@ewastefund.gov.gh"],web:"https://ewastefund.gov.gh/",src:["ewf_gh"]}),
  O("Ministry of Environment, Science and Technology (MEST)","public",["policy"],"Leads national e-waste policy and the national collection drive.","Pilote la politique nationale e-déchets et la campagne nationale de collecte.","Lidera a política nacional e a campanha nacional de recolha.",{src:["gna_gh_2025"]}),
  O("Association of Ghana Solar Industries (AGSI)","private",["ogs","policy"],"Solar industry association founded in 2006; government’s main channel for solar businesses.","Association du secteur solaire fondée en 2006 ; interlocuteur principal du gouvernement.","Associação do setor solar fundada em 2006; principal interlocutor do governo.",{src:["enn_agsi","acetaf_gh"]}),
  O("Renewable Energy Association of Ghana (REAG)","private",["ogs"],"Renewable energy industry association.","Association professionnelle des énergies renouvelables.","Associação do setor das renováveis.",{src:["acetaf_gh"]}),
  O("City Waste Recycling","private",["recycling"],"Formal recycler handling e-waste and batteries.","Recycleur formel d’e-déchets et de batteries.","Reciclador formal de resíduos eletrónicos e baterias.",{src:["seed_cwr"]}),
  O("Green Advocacy Ghana","private",["collection"],"Collection centre operator in Accra listed by the E-Waste Fund.","Opérateur de centre de collecte à Accra listé par le Fonds.","Operador de centro de recolha em Acra listado pelo Fundo.",{phone:["0558885302"],src:["ewf_gh"]}),
  O("Presank Enterprise / Eco-Partners / Greener Path","private",["collection"],"Collection centre operators in Kumasi, Koforidua and Tamale listed by the E-Waste Fund.","Opérateurs de centres de collecte à Kumasi, Koforidua et Tamale listés par le Fonds.","Operadores de centros em Kumasi, Koforidua e Tamale listados pelo Fundo.",{src:["ewf_gh"]}),
  O("GIZ / Melcom collection drive","intl",["collection","outreach"],"Partners in the national e-waste collection drive with retail collection bins.","Partenaires de la campagne nationale avec bacs de collecte en magasin.","Parceiros da campanha nacional com contentores nas lojas.",{src:["gna_gh_2025"]})],
 "Côte d’Ivoire":[
  O("ANAGED","public",["management"],"National waste regulator, created by decree 2017-692; regional delegations.","Régulateur national des déchets, créé par le décret 2017-692 ; délégations régionales.","Regulador nacional de resíduos, criado pelo decreto 2017-692.",{addr:"Cocody II Plateaux Djibi 8e tranche, lot 34, 08 BP 1043 Abidjan 08",phone:["+225 27 22 40 61 10"],email:["contact@anaged.ci"],web:"https://anaged.net",src:["anaged_ci","wiki_anaged"]}),
  O("MINEDD","public",["policy"],"Ministry responsible for the WEEE decree and operator approval.","Ministère chargé du décret DEEE et de l’agrément des opérateurs.","Ministério responsável pelo decreto REEE e aprovação.",{addr:"Plateau, Cité Administrative, Tour D, 20 BP 650 Abidjan 20",src:["minedd_dir"]}),
  O("Côte d’Ivoire Recyclage (CIREC)","private",["collection","repair"],"Collects and repairs used IT equipment.","Collecte et répare le matériel informatique usagé.","Recolhe e repara equipamento informático usado.",{src:["wb_ci"]}),
  O("MTN, Moov and Orange","private",["collection","outreach"],"Mobile operators that run periodic collection campaigns.","Opérateurs mobiles qui organisent des campagnes de collecte.","Operadoras móveis que fazem campanhas de recolha.",{src:["wb_ci"]}),
  O("Orange–Emmaüs International workshop","ngo",["collection","recycling"],"Mobile phone collection and depollution workshop (Clic Vert programme).","Atelier de collecte et dépollution des mobiles (programme Clic Vert).","Oficina de recolha e despoluição de telemóveis (Clic Vert).",{src:["solidatech_cv"]}),
  O("UNIDO (UPOPSI project)","intl",["management"],"Project on sound management of WEEE and end-of-life vehicles.","Projet de gestion rationnelle des DEEE et véhicules hors d’usage.","Projeto de gestão de REEE e veículos em fim de vida.",{src:["digitalmag_ci"]})],
 "Cameroon":[
  O("MINEPDED","public",["policy","management"],"Issues environmental permits for waste activities including WEEE.","Délivre les permis environnementaux de gestion des déchets, DEEE compris.","Emite licenças ambientais para resíduos, incluindo REEE.",{addr:"Immeuble Ministériel No. 2, P.O. Box 320, Yaoundé",phone:["+237 222 23 34 23"],email:["contacts@minepded.gov.cm"],web:"https://minepded.gov.cm/fr/services/permis-environnementaux/",src:["minepded_permits"]}),
  O("WEEECAM (Solidarité Technologique, La Guilde)","ngo",["collection","recycling","repair"],"WEEE collection and treatment point in Yaoundé.","Point de collecte et de traitement des DEEE à Yaoundé.","Ponto de recolha e tratamento em Iaundé.",{src:["le360_cm"]}),
  O("Orange–Emmaüs International workshop","ngo",["collection","recycling"],"Mobile phone collection and depollution workshop (Clic Vert programme).","Atelier de collecte et dépollution des mobiles (Clic Vert).","Oficina de recolha de telemóveis (Clic Vert).",{src:["solidatech_cv"]})],
 "Senegal":[
  O("DEEC (Ministry of Environment)","public",["policy","management"],"Environment directorate; classified installations and pollution control.","Direction de l’environnement ; installations classées et pollutions.","Direção do ambiente; instalações classificadas e poluição.",{addr:"Parc forestier de Hann, Route des Pères Maristes, BP 4055, Dakar",phone:["+221 33 859 14 59"],src:["deec_job"]}),
  O("SONAGED (Société nationale de gestion intégrée des déchets)","public",["management"],"National integrated waste management company; partner in E-waste Days.","Société nationale de gestion intégrée des déchets ; partenaire des E-waste Days.","Sociedade nacional de gestão integrada de resíduos.",{src:["ewasas"]}),
  O("Sénégal Numérique SA","public",["recycling","repair"],"National digital company with a WEEE dismantling unit employing people with disabilities.","Société nationale du numérique avec une unité de démantèlement de DEEE employant des personnes handicapées.","Empresa nacional digital com unidade de desmontagem que emprega pessoas com deficiência.",{src:["reporterre_sn","osiris_sn"]}),
  O("Cellule Économie circulaire de la Primature","public",["policy"],"Circular economy unit of the Prime Minister’s office.","Cellule économie circulaire du Premier ministre.","Unidade de economia circular do Primeiro-Ministro.",{src:["ewasas"]}),
  O("ANER (National Agency for Renewable Energies)","public",["ogs"],"Promotes renewable energy through policy, studies and regulatory support.","Promeut les énergies renouvelables par les politiques, études et appui réglementaire.","Promove as renováveis através de políticas, estudos e apoio regulatório.",{src:["gem_wiki"]}),
  O("SetTIC","private",["collection","recycling"],"Pioneer in legal collection and recycling of business WEEE.","Pionnier de la collecte et du recyclage légaux des DEEE d’entreprises.","Pioneira na recolha e reciclagem legal de REEE de empresas.",{src:["reporterre_sn","rg_sn"]}),
  O("RKovera","private",["collection","recycling"],"Start-up (2026) offering traceable collection and dismantling of IT and batteries.","Jeune entreprise (2026) de collecte traçable et démantèlement du matériel informatique et des batteries.","Empresa nova (2026) de recolha rastreável e desmontagem.",{src:["osiris_rk"]}),
  O("Green O","private",["collection","recycling"],"Sorting, collection and recycling company that accepts WEEE; Diamniadio industrial zone.","Entreprise de tri, collecte et recyclage acceptant les D3E ; zone industrielle de Diamniadio.","Empresa de triagem e reciclagem que aceita REEE; Diamniadio.",{web:"https://green-o.co/",src:["green_o"]}),
  O("EWASAS / E-waste Days","private",["outreach","policy"],"Organises the E-waste Days multi-stakeholder forum for West Africa.","Organise le forum multi-acteurs E-waste Days pour l’Afrique de l’Ouest.","Organiza o fórum E-waste Days para a África Ocidental.",{web:"https://ewasas.com/ewastedays/",src:["ewasas"]}),
  O("ONG Eau-Vie-Environnement (EVE)","ngo",["outreach"],"NGO active on WEEE awareness and organisation.","ONG active dans la sensibilisation et l’organisation de la filière DEEE.","ONG ativa na sensibilização sobre REEE.",{src:["rg_sn"]}),
  O("Association des récupérateurs de Mbeubeuss","ngo",["collection"],"Association of informal waste pickers at the Mbeubeuss dumpsite.","Association des récupérateurs informels de la décharge de Mbeubeuss.","Associação de catadores informais da lixeira de Mbeubeuss.",{src:["reporterre_sn"]}),
  O("Institut des Sciences de l’Environnement (UCAD)","research",["outreach"],"University institute involved in WEEE research.","Institut universitaire impliqué dans la recherche sur les DEEE.","Instituto universitário de investigação sobre REEE.",{src:["rg_sn"]})],
 "Burkina Faso":[
  O("ABPEV (Association burkinabè pour la promotion des emplois verts)","ngo",["collection"],"Ouagadougou association collecting WEEE since 2010 for export to recyclers.","Association de Ouagadougou qui collecte des DEEE depuis 2010 pour des recycleurs.","Associação de Ouagadougou que recolhe REEE desde 2010.",{src:["burkinadoc","sidwaya_bf"]}),
  O("CERVAM (Université Norbert Zongo)","research",["recycling"],"Research centre on recovering metals from e-waste and solar equipment.","Centre de recherche sur la récupération des métaux des e-déchets et équipements solaires.","Centro de investigação na recuperação de metais de resíduos e equipamento solar.",{email:["cervam@unz.bf"],src:["burkinadoc","sidwaya_bf"]}),
  O("Clic Vert (Orange–Emmaüs International)","ngo",["collection","recycling"],"Mobile phone collection network with repairers and a depollution workshop.","Réseau de collecte des mobiles avec les réparateurs et atelier de dépollution.","Rede de recolha de telemóveis com reparadores e oficina.",{src:["burkinadoc","solidatech_cv"]})],
 "Benin":[
  O("Agence béninoise pour l’Environnement (ABE)","public",["policy"],"Public environment agency; head office in Cotonou.","Agence publique de l’environnement ; siège à Cotonou.","Agência pública do ambiente; sede em Cotonu.",{src:["abe_decree"]}),
  O("ABERME","public",["ogs"],"Rural electrification and energy management agency.","Agence d’électrification rurale et de maîtrise de l’énergie.","Agência de eletrificação rural e gestão de energia.",{web:"https://www.aberme.bj/",src:["devex_aberme"]}),
  O("Orange–Emmaüs International workshop","ngo",["collection","recycling"],"Mobile phone collection and depollution workshop (Clic Vert).","Atelier de collecte et dépollution des mobiles (Clic Vert).","Oficina de telemóveis (Clic Vert).",{src:["solidatech_cv"]}),
  O("MTN Bénin and Ericsson take-back","private",["collection"],"Telecom equipment take-back that recycled about 123 tonnes.","Reprise d’équipements télécoms ayant recyclé environ 123 tonnes.","Retoma de equipamento de telecomunicações (cerca de 123 t).",{src:["ecopledge_bj"]})],
 "Togo":[
  O("ANGE","public",["policy"],"National environment management agency.","Agence nationale de gestion de l’environnement.","Agência nacional de gestão do ambiente.",{addr:"01 BP 2244, Lomé",src:["ange_ocean"]}),
  O("AT2ER","public",["ogs"],"Rural electrification and renewable energy agency created in 2016; runs solar kit programmes.","Agence d’électrification rurale et des énergies renouvelables créée en 2016 ; programmes de kits solaires.","Agência de eletrificação rural e renováveis criada em 2016; programas de kits solares.",{src:["faolex_at2er","giz_togo"]}),
  O("African Global Recycling / Moi Jeu Tri","private",["collection","recycling","repair"],"WEEE collection, repair and recycling programme in Lomé.","Programme de collecte, réparation et recyclage de DEEE à Lomé.","Programa de recolha, reparação e reciclagem em Lomé.",{src:["afrik21_tg"]}),
  O("GEDEC Togo (EU-funded)","intl",["management","policy"],"Supports communal waste policies in five municipalities.","Appuie les politiques communales de gestion des déchets dans cinq communes.","Apoia políticas municipais de resíduos em cinco municípios.",{src:["togofirst_gedec"]}),
  O("GIZ ProEnergie","intl",["ogs"],"Supports AT2ER and local solar businesses.","Appuie l’AT2ER et les entreprises solaires locales.","Apoia a AT2ER e empresas solares locais.",{src:["giz_togo"]})],
 "Niger":[
  O("ANPER","public",["ogs"],"Agency for the promotion of rural electrification.","Agence de promotion de l’électrification rurale.","Agência de promoção da eletrificação rural.",{src:["wb_ne"]}),
  O("ANERSOL","public",["ogs"],"National solar energy agency.","Agence nationale d’énergie solaire.","Agência nacional de energia solar.",{src:["wb_ne"]}),
  O("Orange–Emmaüs International workshop","ngo",["collection","recycling"],"Mobile phone collection and depollution workshop (Clic Vert).","Atelier de collecte des mobiles (Clic Vert).","Oficina de telemóveis (Clic Vert).",{src:["solidatech_cv"]})],
 "Mali":[O("AMADER","public",["ogs"],"Rural electrification and domestic energy agency; oversees rural mini-grids.","Agence d’électrification rurale et d’énergie domestique ; supervise les mini-réseaux.","Agência de eletrificação rural e energia doméstica.",{src:["wb_ml"]})],
 "Sierra Leone":[
  O("EPA Sierra Leone","public",["policy","management"],"Environmental licensing authority; partner in the SWAP zero-waste project.","Autorité d’autorisation environnementale ; partenaire du projet SWAP.","Autoridade de licenciamento ambiental; parceira do projeto SWAP.",{addr:"38 Freetown Road, Wilberforce Village, Freetown",phone:["+232 88 908 951"],email:["info@epa.gov.sl"],web:"https://epa.gov.sl/contact/",src:["epa_sl_contact","sl_swap"]}),
  O("Freetown City Council","public",["management","outreach"],"City waste services and awareness campaigns.","Services municipaux des déchets et campagnes de sensibilisation.","Serviços municipais de resíduos e campanhas.",{src:["sl_swap","odi_waste"]}),
  O("UNDP Sierra Leone (SWAP, Samsung e-waste pilot)","intl",["collection","policy"],"Six-year GEF zero-waste project and a Samsung-funded e-waste collection pilot (2026).","Projet zéro déchet du FEM sur six ans et projet pilote de collecte financé par Samsung (2026).","Projeto de seis anos do GEF e piloto de recolha financiado pela Samsung (2026).",{src:["sl_swap"]}),
  O("Renewable Energy Association of Sierra Leone (REASL)","private",["ogs"],"Trade association for the renewable energy market.","Association professionnelle du marché des renouvelables.","Associação do mercado de renováveis.",{src:["cth_wa"]}),
  O("Energy For Opportunity (EFO)","ngo",["ogs","repair"],"Non-profit providing solar energy to off-grid communities, based in Makeni.","Organisation à but non lucratif d’électrification solaire, basée à Makeni.","Organização sem fins lucrativos de energia solar, sediada em Makeni.",{addr:"26 Aggienold Street, Makama, Makeni",src:["wiki_efo"]}),
  O("EREVETS project","intl",["repair","outreach"],"Renewable energy vocational training, including e-waste skills; a centre in Masiaka is proposed.","Formation professionnelle aux renouvelables, dont les compétences e-déchets ; un centre est proposé à Masiaka.","Formação profissional em renováveis, incluindo resíduos; centro proposto em Masiaka.",{src:["ceprec_sl"]})],
 "Liberia":[
  O("EPA Liberia","public",["policy","management"],"Environmental regulator; led validation of the National Solid Waste Management Policy (2024).","Régulateur environnemental ; a mené la validation de la politique nationale des déchets (2024).","Regulador; validou a política nacional de resíduos (2024).",{addr:"Bright Building 302-A, Old CID Road, Mamba Point, Monrovia",phone:["+231 778 672 788"],email:["info@epa.gov.lr"],web:"https://epa.gov.lr/contact-us/",src:["epa_lr_contact","unosd_lr"]}),
  O("Monrovia City Corporation","public",["management"],"Municipal waste collection in Greater Monrovia.","Collecte municipale des déchets du Grand Monrovia.","Recolha municipal na Grande Monróvia.",{src:["mcc_lr"]}),
  O("Ever Green Recycling Institute / Green Cities","ngo",["recycling","outreach"],"Community-based organisations supported to promote recycling and waste-to-wealth.","Organisations communautaires appuyées pour promouvoir le recyclage.","Organizações comunitárias apoiadas para promover a reciclagem.",{src:["unosd_lr"]})],
 "The Gambia":[
  O("National Environment Agency (NEA)","public",["policy","management"],"Environmental regulator.","Régulateur environnemental.","Regulador ambiental.",{addr:"Jimpex Road, Kanifing Industrial Area, Serrekunda",phone:["+220 439942"],email:["info@nea.gm"],web:"https://www.nea.gm/contact/",src:["nea_gm"]}),
  O("Kanifing Municipal Council","public",["management"],"Municipal waste management in Kanifing.","Gestion municipale des déchets à Kanifing.","Gestão municipal de resíduos em Kanifing.",{src:["odi_waste"]})]
};
/* Policy library: every instrument, with type and status */
const PTYPES = ["law","regulation","decree","policy","guideline","procedure","treaty"];
const PTOPICS = ["ewaste","hazardous","waste","environment","energy"];
const P = (country, n, type, topic, year, status, en, fr, pt, src, url) => ({country, n, type, topic, year, status, d:{en, fr, pt}, src, url});
const POLICIES_EXTRA = [
 P("Regional","Basel Convention e-waste amendments (in force 1 January 2025)","treaty","ewaste",2025,"force","All international e-waste shipments, hazardous or not, need prior informed consent.","Tout envoi international d’e-déchets, dangereux ou non, exige un consentement préalable.","Todos os envios internacionais de resíduos eletrónicos exigem consentimento prévio.",["useepa_basel"]),
 P("Regional","Bamako Convention","treaty","hazardous",1991,"force","Bans imports of hazardous waste into Africa and controls movements within Africa.","Interdit l’importation de déchets dangereux en Afrique et encadre les mouvements intra-africains.","Proíbe a importação de resíduos perigosos para África.",["unep_bamako"]),
 P("Regional","Basel technical guidelines on e-waste and used equipment","guideline","ewaste",2023,"interim","How to distinguish waste from used equipment for reuse in cross-border movements.","Distinguer déchets et équipements usagés pour réemploi lors des mouvements transfrontières.","Distinguir resíduos de equipamento usado nos movimentos transfronteiriços.",["basel_tg"]),
 P("Regional","UN Model Regulations: Special Provision 376 (damaged lithium batteries)","procedure","hazardous",null,"force","Transport conditions and packaging for damaged or defective lithium batteries.","Conditions de transport et emballage des batteries lithium endommagées ou défectueuses.","Condições de transporte e embalagem de baterias de lítio danificadas.",["un_dg","icao_dg"]),
 P("Nigeria","NESREA EPR registration forms (producer, PRO, recycler, collector)","procedure","ewaste",null,"force","Official forms to register under the EPR programme.","Formulaires officiels d’enregistrement au programme REP.","Formulários oficiais de registo no programa de RAP.",["nesrea_forms"],"https://nesrea.gov.ng/download-forms"),
 P("Nigeria","E-waste collection centre requirements and movement form (UNEP/LASEPA)","procedure","ewaste",2021,"force","Storage, security and movement-form requirements for contracted collection centres.","Exigences de stockage, sécurité et bordereau de mouvement pour les centres de collecte.","Requisitos de armazenamento, segurança e formulário de movimento.",["lasepa_rfp"]),
 P("Nigeria","Electricity Act 2023 (s.127: Rural Electrification Agency)","law","energy",2023,"force","Establishes the REA, which runs rural and off-grid electrification programmes.","Crée la REA, chargée de l’électrification rurale et hors réseau.","Cria a REA, responsável pela eletrificação rural e fora da rede.",["rea_ng"]),
 P("Ghana","E-Waste Fund mandate (Act 1124, s.128)","law","ewaste",2025,"force","Fund finances e-waste management and reduces health and environmental impacts.","Le Fonds finance la gestion des e-déchets et réduit leurs impacts.","O Fundo financia a gestão de resíduos e reduz impactos.",["ewf_gh"]),
 P("Côte d’Ivoire","Décret n° 2017-692 du 25 octobre 2017 (création de l’ANAGED)","decree","waste",2017,"force","Creates the national waste management agency.","Crée l’agence nationale de gestion des déchets.","Cria a agência nacional de gestão de resíduos.",["wiki_anaged"]),
 P("Cameroon","Arrêté n° 001/MINEPDED du 15 octobre 2012","regulation","waste",2012,"force","Conditions for obtaining an environmental permit for waste management activities.","Conditions d’obtention du permis environnemental de gestion des déchets.","Condições para obter licença ambiental de gestão de resíduos.",["minepded_a001"],"https://minepded.gov.cm/wp-content/uploads/2021/09/Arr%C3%AAt%C3%A9-N%C2%B0001-MINEPDED-du-15-octobre-2012.pdf"),
 P("Togo","Loi-cadre sur l’environnement (2008)","law","environment",2008,"force","Framework environmental law underpinning waste and pollution rules.","Loi-cadre fondant les règles sur les déchets et pollutions.","Lei-quadro do ambiente.",["actu_togo"]),
 P("Togo","Loi n° 2009-007 portant Code de la santé publique (art. 23)","law","hazardous",2009,"force","Prohibits dumping and burying toxic industrial waste.","Interdit le déversement et l’enfouissement des déchets toxiques industriels.","Proíbe despejar e enterrar resíduos tóxicos industriais.",["actu_togo"]),
 P("Togo","Décrets de juin 2023 et avril 2024 (compétences partagées État–communes)","decree","waste",2024,"force","Define how the State and communes share waste, hygiene and sanitation duties.","Précisent le partage des compétences État–communes en déchets, hygiène et assainissement.","Definem a partilha de competências Estado–municípios.",["actu_togo"]),
 P("Togo","Circulaire conjointe aux autorités communales (février 2026)","procedure","waste",2026,"force","Reminds mayors of their duties for collection, transport, treatment and inspection of waste sites.","Rappelle aux maires leurs obligations de collecte, transport, traitement et contrôle des sites.","Lembra aos presidentes de câmara as suas obrigações sobre resíduos.",["actu_togo"]),
 P("Togo","Politique nationale d’hygiène et d’assainissement (PNHAT)","policy","waste",null,"force","National hygiene and sanitation policy; hazardous waste not addressed specifically.","Politique nationale d’hygiène et d’assainissement ; les déchets dangereux n’y sont pas traités spécifiquement.","Política nacional de higiene e saneamento.",["un_togo"]),
 P("Togo","Politiques communales de gestion des déchets (GEDEC, 5 communes)","policy","waste",2024,"force","Local waste policies validated for Zio 1, Ogou 1, Tchaoudjo 1, Kozah 1 and Tône 1.","Politiques locales validées pour Zio 1, Ogou 1, Tchaoudjo 1, Kozah 1 et Tône 1.","Políticas locais validadas em cinco municípios.",["togofirst_gedec"]),
 P("Togo","Décret de création de l’AT2ER (2016)","decree","energy",2016,"force","Creates the rural electrification and renewable energy agency.","Crée l’agence d’électrification rurale et des énergies renouvelables.","Cria a agência de eletrificação rural e renováveis.",["faolex_at2er"],"https://faolex.fao.org/docs/pdf/tog167345.pdf"),
 P("Mali","Politique nationale d’assainissement","policy","waste",null,"force","Lists e-waste, batteries and other special wastes among the streams to manage.","Range e-déchets, piles et autres déchets spéciaux parmi les flux à gérer.","Inclui resíduos eletrónicos e pilhas entre os fluxos a gerir.",["un_mali"]),
 P("Liberia","National Solid Waste Management Policy (validated October 2024)","policy","waste",2024,"force","First national policy on solid waste, alongside the Environment Protection and Management Law.","Première politique nationale des déchets solides, aux côtés de la loi de 2003.","Primeira política nacional de resíduos sólidos.",["unosd_lr"]),
 P("Sierra Leone","EPA draft scheme: EV battery recycling, reuse, collection and disposal","procedure","hazardous",2025,"draft","Proposed EPR-based options for battery end-of-life management.","Options fondées sur la REP pour la fin de vie des batteries.","Opções baseadas na RAP para baterias em fim de vida.",["epa_sl_ev"],"https://epa.gov.sl/wp-content/uploads/2025/03/EV-Battery-Recycling-Reuse-Recollection-and-Disposal.pdf"),
 P("Ghana","National Integrated E-waste Management Scheme (EPA, 2018)","policy","ewaste",2018,"force","Plans collection, dismantling and holding centres in e-waste hotspots such as Kumasi, Koforidua and Ashaiman.","Prévoit des centres de collecte, démantèlement et stockage dans les zones à e-déchets comme Kumasi, Koforidua et Ashaiman.","Prevê centros de recolha, desmontagem e armazenamento em zonas como Kumasi, Koforidua e Ashaiman.",["ehpmp_tor"],"https://ehpmp.epa.gov.gh/wp-content/uploads/2024/03/03-FINAL_TOR_DESIGN-AND-SUPERVISION_E-WASTE_CC_DC-HOC.pdf"),
 P("Nigeria","NESREA (Establishment) Amendment Act, 2018","law","environment",2018,"force","Amends the NESREA Act, including council appointments and stiffer penalties for defaulters.","Modifie la loi NESREA, notamment les nominations du conseil et des sanctions plus sévères.","Altera a lei da NESREA, incluindo nomeações e sanções mais pesadas.",["wiki_nesrea"]),
 P("Liberia","An Act Creating the Environment Protection Agency (2003)","law","environment",2003,"force","Establishes the EPA as the principal environmental authority.","Crée l’EPA comme principale autorité environnementale.","Cria a EPA como principal autoridade ambiental.",["faolex_lr"],"https://faolex.fao.org/docs/pdf/lbr129839.pdf"),
 P("Togo","Ratification of the Basel Convention (22 July 2004)","treaty","hazardous",2004,"force","Togo is a party to the Basel Convention on transboundary movements of hazardous waste.","Le Togo est partie à la Convention de Bâle.","O Togo é parte da Convenção de Basileia.",["un_togo"]),
 P("Burkina Faso","Plan de gestion des DEEE du projet PHASAO (2026)","procedure","ewaste",2026,"force","Project-level WEEE management plan describing current practice and required measures.","Plan de gestion des DEEE à l’échelle d’un projet, décrivant les pratiques et mesures requises.","Plano de gestão de REEE de um projeto, com práticas e medidas necessárias.",["insd_bf"],"https://www.insd.bf/sites/default/files/2026-03/PGDEEE_PHASAO_VF.pdf"),
 P("Benin","Décret n° 2022-063 (statuts de l’ABE)","decree","environment",2022,"force","Statutes of the Beninese Environment Agency.","Statuts de l’Agence béninoise pour l’environnement.","Estatutos da Agência Beninense do Ambiente.",["abe_decree"])
];
/* Build the full policy library from country profiles + extras */
function inferType(n){ const s = n.toLowerCase(); if (/^(loi|law|act|.*\bact\b)/.test(s) || /\bact\b|\blaw\b|^loi/.test(s)) return "law"; if (/regulation|règlement|^arrêté|arrêté/.test(s)) return "regulation"; if (/^décret|decree|^draft wee|décret/.test(s)) return "decree"; if (/guideline|guidance|technical/.test(s)) return "guideline"; if (/programme|eco-fee|form/.test(s)) return "procedure"; return "law"; }
function buildPolicies(){ const out = [];
  Object.keys(COUNTRIES).forEach(cn => { const c = COUNTRIES[cn]; c.laws.forEach(l => { const y = (l.n.match(/\b(19|20)\d{2}\b/) || [null])[0];
    out.push({country:cn, n:l.n, type:inferType(l.n), topic: c.st === "dedicated" || /DEEE|WEEE|électroniques|electronic|E-Waste|EEE/i.test(l.n) ? "ewaste" : /toxi|hazard|dangereux/i.test(l.n) ? "hazardous" : /environ/i.test(l.n) ? "environment" : "waste", year: y ? +y : null, status: /draft|projet|not yet/i.test(l.n) ? "draft" : "force", d:{en:l.en, fr:l.fr, pt:l.pt}, src:l.src, url:l.url}); }); });
  POLICIES_EXTRA.forEach(p => out.push(p));
  return out.sort((a, b) => (a.country === "Regional" ? -1 : b.country === "Regional" ? 1 : a.country.localeCompare(b.country)) || ((b.year || 0) - (a.year || 0))); }
const POLICIES = buildPolicies();
/* ===== v10: Guinea, Guinea-Bissau, Cabo Verde, Mauritania, Chad, CAR (researched October 2026) ===== */
Object.assign(SOURCES, {
 faolex_gn:{org:"FAOLEX",t:"Guinea: Loi L/2019/0034/AN du 04 juillet 2019 portant Code de l’Environnement",url:"https://www.fao.org/faolex/results/details/en/c/LEX-FAOC207597/",kind:"official"},
 gn_arr2014:{org:"Journal officiel de Guinée (via AMPEID)",t:"Arrêté A/2014/5894/MEEF/CAB/SGG du 9 décembre 2014 fixant la liste des déchets dangereux",url:"https://ampeid.org/static/5cd77327249fd741b183206982bce100/Gui174202..pdf",kind:"official"},
 mediaguinee:{org:"Mediaguinee (2018)",t:"Guinée : radioscopie du droit des déchets",url:"https://mediaguinee.com/2018/02/environnement-guinee-radioscopie-droit-dechets-youssouf-sylla/",kind:"secondary"},
 wb_gn_dbm:{org:"World Bank",t:"Guinée : plan national de gestion des déchets biomédicaux (Basel and Bamako status)",url:"https://documents1.worldbank.org/curated/en/395771468257930658/pdf/E19810v20FRENCH0Guinea0P1136080EA0v2.pdf",kind:"official"},
 wb_gn_compact:{org:"World Bank (2025)",t:"Pacte national de l’énergie pour la Guinée (AGER, loi 061/2013)",url:"https://thedocs.worldbank.org/en/doc/e8d7d425ed2300100ec9574759a5590d-0010012025/original/Guinea-Compact-M300.pdf",kind:"official"},
 asj_gn:{org:"African Scientific Journal",t:"Analyse de la gestion des déchets solides ménagers de Conakry (ANSP)",url:"https://africanscientificjournal.com/index.php/AfricanScientificJournal/article/download/802/722/824",kind:"secondary"},
 ibap_gb:{org:"IBAP Guiné-Bissau (WARDIP ESMF)",t:"Quadro de Gestão Ambiental e Social: Lei 1/2011, Lei 10/2010, AAAC",url:"https://ibapgbissau.org/wp-content/uploads/2023/07/WARDIP_Guinea-Bisssau_ESMF_Final.pdf",kind:"official"},
 iucn_gb:{org:"IUCN",t:"Guinea-Bissau National Committee documents (AAAC created 2004)",url:"https://iucn.org/sites/default/files/2022-06/gcc-docs-compressed-part_3-411-605.pdf",kind:"official"},
 eib_gb:{org:"EIB (2024)",t:"Projeto Conectividade Norte: environmental framework (INE, AAAC, DGE)",url:"https://www.eib.org/attachments/registers/233318680.pdf",kind:"official"},
 cv_dl56:{org:"Boletim Oficial de Cabo Verde (via ANAS)",t:"Decreto-Lei n.º 56/2015: regime geral de prevenção, produção e gestão de resíduos",url:"https://anas.gov.cv/images/PDF/bo_17-10-2015_Regime-geral-de-Residuos.pdf",kind:"official"},
 cv_penger:{org:"Boletim Oficial de Cabo Verde (via ANAS)",t:"Decreto-Lei n.º 32/2016: PENGeR 2015–2030",url:"https://www.anas.gov.cv/images/PDF/bo_21-04-2016_30-PENGeR.pdf",kind:"official"},
 faolex_cv20:{org:"FAOLEX",t:"Cabo Verde: Decreto-Lei n.º 26/2020 (serviços de gestão de resíduos urbanos)",url:"https://faolex.fao.org/docs/pdf/cvi194851.pdf",kind:"official"},
 insp_cv:{org:"INSP Cabo Verde",t:"Plano Nacional de Gestão de Resíduos Hospitalares 2021–2025",url:"https://insp.gov.cv/wp-content/uploads/2024/02/Plano-Nacional-dos-residuos-hospitalares_final.pdf",kind:"official"},
 faolex_mr:{org:"FAOLEX",t:"Mauritania: Loi nº 2000-045 portant loi cadre sur l’environnement",url:"https://www.fao.org/faolex/results/details/en/c/LEX-FAOC028924/",kind:"official"},
 dnb_mr:{org:"Regional waste information network (SWEEP-Net report, via DNB)",t:"Rapport sur la gestion des déchets en Mauritanie (Décret 190-2008, DPUE)",url:"https://d-nb.info/1097637832/34",kind:"secondary"},
 ami_mr:{org:"AMI (2026)",t:"Atelier technique sur les filières de recyclage et de valorisation des déchets solides",url:"https://ami.mr/fr/archives/295567",kind:"official"},
 trustmag_mr:{org:"Trust Mag",t:"Initiative « Zéro déchet » : le ministère de l’Environnement et la Fondation Noura",url:"https://trustmag.net/article/aDOxJXKOh",kind:"secondary"},
 le360_mr:{org:"Le360 Afrique",t:"Littoral de Nouakchott : opération de nettoyage avec l’ONG JSDC",url:"https://afrique.le360.ma/societe/littoral-de-nouakchott-collecteur-de-dechets-vs-incivisme-durable-un-combat-a-armes-inegales_TJ6CC3JD7BGHRI7JYPSD2MWKLM/",kind:"secondary"},
 undp_mr:{org:"UNDP Mauritania (2023)",t:"Les défis de la gestion des déchets solides en Mauritanie",url:"https://www.undp.org/fr/mauritania/blog/les-defis-de-la-gestion-des-dechets-solides-en-mauritanie-nouvelles-donnees-pour-une-planification-efficace",kind:"official"},
 td_loi:{org:"Ministère de l’Environnement, Tchad",t:"Loi n° 014/PR/98 définissant les principes généraux de la protection de l’environnement",url:"https://environnement.gouv.td/sites/default/files/inline-files/17.pdf",kind:"official"},
 faolex_td:{org:"FAOLEX",t:"Tchad : décret d’application de la loi 14/PR/98 (pollutions et nuisances, gestion des déchets)",url:"https://faolex.fao.org/docs/pdf/cha106099.pdf",kind:"official"},
 unhabitat_td:{org:"UN-Habitat (African Clean Cities)",t:"Tchad : profil de gestion des déchets solides",url:"https://unhabitat.org/sites/default/files/2022/07/chad_fr.pdf",kind:"official"},
 mongabay_td:{org:"Mongabay (2025)",t:"Recyclage à N’Djamena (rapport 2021 de l’association Agir pour le développement durable)",url:"https://fr.mongabay.com/2025/05/pour-ghislain-bindah-dingaotabet-le-recyclage-est-une-vocation/",kind:"secondary"},
 car_cges:{org:"World Bank project (P178774)",t:"RCA : cadre de gestion environnementale (Loi 07.018, Arrêté N°4/MEED/DIRCAB 2014)",url:"https://ewsdata.rightsindevelopment.org/files/documents/74/WB-P178774_KnxLVrH.pdf",kind:"official"},
 unhabitat_car:{org:"UN-Habitat (African Clean Cities)",t:"République centrafricaine : profil de gestion des déchets (projet de loi Bâle)",url:"https://unhabitat.org/sites/default/files/2022/07/centralafrica_fr.pdf",kind:"official"},
 unhabitat_bgi:{org:"UN-Habitat (African Clean Cities)",t:"Bangui : profil de gestion des déchets (Code d’hygiène, HYSACA)",url:"https://unhabitat.org/sites/default/files/2022/07/bangui_fr.pdf",kind:"official"},
 santerca:{org:"Ministère de la Santé, RCA (2025)",t:"CGES actualisé : Loi 07.018, article 58",url:"https://sante-rca.org/wp-content/uploads/2025/12/64Cadre-de-Gestion-Environnementale-et-Sociale-CGES-Actualise.pdf",kind:"official"},
 santerca_dbm:{org:"Ministère de la Santé, RCA (2025)",t:"Plan national de gestion des déchets biomédicaux (actualisé)",url:"https://sante-rca.org/wp-content/uploads/2025/12/PLAN-NATIONAL-DE-GESTION-DES-DECHETS-BIOMEDICAUX-EN-REPUBLIQUE-CENTRAFRICAINE-Actualise.pdf",kind:"official"},
 oubangui:{org:"Oubangui Médias (2025)",t:"Gestion des déchets électroniques, un autre défi pour la RCA",url:"https://oubanguimedias.com/2025/03/03/gestion-des-dechets-electroniques-un-autre-defi-pour-la-republique-centrafricaine/",kind:"secondary"}
});
const L3x = (en, fr, pt) => ({en, fr, pt});
const LAW = (n, src, en, fr, pt, extra) => Object.assign({n, src, en, fr, pt}, extra || {});
const UPD = {
 "Guinea":{laws:[
   LAW("Loi L/2019/0034/AN du 4 juillet 2019 portant Code de l’Environnement",["faolex_gn"],"Current Environment Code, replacing the 1987 code. Covers pollution control and waste management, including hazardous and industrial waste.","Code de l’environnement en vigueur, remplaçant celui de 1987. Couvre la lutte contre les pollutions et la gestion des déchets, y compris dangereux et industriels.","Código do Ambiente em vigor, que substitui o de 1987. Abrange o controlo da poluição e a gestão de resíduos, incluindo perigosos e industriais."),
   LAW("Arrêté A/2014/5894/MEEF/CAB/SGG du 9 décembre 2014 fixant la liste des déchets dangereux",["gn_arr2014"],"Official list of hazardous wastes by class, with constituents and hazard characteristics.","Liste officielle des déchets dangereux par classe, avec constituants et caractéristiques de danger.","Lista oficial de resíduos perigosos por classe, com constituintes e características de perigo."),
   LAW("Constitution, article 17 (ban on importing toxic waste, as reported)",["mediaguinee"],"Reported in 2018 to prohibit importing toxic waste and to treat it as a crime against the nation. Check the current constitution text.","Selon un article de 2018, interdit l’importation de déchets toxiques et la qualifie de crime contre la nation. Vérifiez le texte constitutionnel en vigueur.","Segundo um artigo de 2018, proíbe a importação de resíduos tóxicos. Confirme o texto constitucional em vigor.",{conf:"referenced"})],
  auth:["Ministère en charge de l’Environnement (anciennement MEEF)","Agence Nationale de la Salubrité Publique (ANSP), Conakry"], asrc:["gn_arr2014","asj_gn"], nsrc:["faolex_gn","gn_arr2014","wb_gn_dbm"],
  note:L3x("No e-waste-specific instrument was found, but the 2019 Environment Code regulates waste, and a 2014 order lists hazardous wastes by class. Guinea is reported as a signatory to the Basel and Bamako conventions.","Aucun texte spécifique aux e-déchets n’a été trouvé, mais le Code de l’environnement de 2019 encadre les déchets et un arrêté de 2014 liste les déchets dangereux par classe. La Guinée est signalée comme signataire des conventions de Bâle et de Bamako.","Não foi encontrado instrumento específico, mas o Código do Ambiente de 2019 regula os resíduos e uma portaria de 2014 lista os resíduos perigosos por classe. A Guiné é referida como signatária das convenções de Basileia e Bamako.")},
 "Guinea-Bissau":{laws:[
   LAW("Lei n.º 1/2011, de 2 de março (Lei de Bases do Ambiente)",["ibap_gb","eib_gb"],"Framework environmental law; requires waste management in line with standards set by the AAAC.","Loi-cadre sur l’environnement ; exige une gestion des déchets conforme aux normes fixées par l’AAAC.","Lei-quadro do ambiente; exige gestão de resíduos conforme as normas da AAAC."),
   LAW("Lei n.º 10/2010, de 24 de setembro (Lei da Avaliação Ambiental)",["ibap_gb","eib_gb"],"Environmental assessment procedures for projects, plans and policies, including waste management plans.","Procédures d’évaluation environnementale des projets, plans et politiques, y compris les plans de gestion des déchets.","Procedimentos de avaliação ambiental de projetos, planos e políticas, incluindo planos de gestão de resíduos.")],
  auth:["Ministério do Ambiente, da Biodiversidade e da Ação Climática","Autoridade de Avaliação Ambiental Competente (AAAC)","Instituto Nacional do Ambiente (INE)","Direção-Geral do Ambiente (DGE)"], asrc:["eib_gb","iucn_gb"], nsrc:["ibap_gb","informea_gw"],
  note:L3x("No e-waste-specific instrument was found. The 2011 Environment Framework Law and the 2010 Environmental Assessment Law apply, with the AAAC (created in 2004) setting waste management standards for projects.","Aucun texte spécifique n’a été trouvé. La loi-cadre de 2011 et la loi d’évaluation environnementale de 2010 s’appliquent ; l’AAAC (créée en 2004) fixe les normes de gestion des déchets des projets.","Não foi encontrado instrumento específico. Aplicam-se a Lei de Bases do Ambiente de 2011 e a Lei da Avaliação Ambiental de 2010; a AAAC (criada em 2004) fixa as normas de gestão de resíduos dos projetos.")},
 "Cabo Verde":{laws:[
   LAW("Decreto-Lei n.º 56/2015, de 17 de outubro (regime geral de prevenção, produção e gestão de resíduos)",["cv_dl56"],"General waste regime: prevention as first priority, licensing and concession of waste operations, and provision for plans for specific waste streams.","Régime général des déchets : prévention prioritaire, autorisation et concession des opérations, et plans pour des flux spécifiques.","Regime geral dos resíduos: prevenção como prioridade, licenciamento e concessão das operações e planos para fluxos específicos."),
   LAW("Decreto-Lei n.º 32/2016, de 21 de abril (PENGeR 2015–2030)",["cv_penger"],"Approves the national strategic plan for waste prevention and management to 2030.","Approuve le plan stratégique national de prévention et gestion des déchets jusqu’en 2030.","Aprova o plano estratégico nacional de prevenção e gestão de resíduos até 2030."),
   LAW("Decreto-Lei n.º 26/2020 (serviços municipais de gestão de resíduos urbanos)",["faolex_cv20"],"Legal regime for municipal and inter-municipal waste management services.","Régime des services municipaux et intercommunaux de gestion des déchets.","Regime dos serviços municipais e intermunicipais de gestão de resíduos.")],
  auth:["Ministério da Agricultura e Ambiente","Direção Nacional do Ambiente (DNA)","Agência Nacional de Água e Saneamento (ANAS)"], asrc:["cv_penger"], nsrc:["cv_dl56","cv_penger"],
  note:L3x("Cabo Verde has a general waste regime (2015) that licenses waste operations and provides for plans for specific waste streams, plus a national waste plan to 2030. No dedicated e-waste regulation was found; ask the DNA whether e-waste operations need a licence under the 2015 regime.","Le Cabo Verde dispose d’un régime général des déchets (2015) qui autorise les opérations et prévoit des plans pour des flux spécifiques, et d’un plan national jusqu’en 2030. Aucune réglementation spécifique aux e-déchets n’a été trouvée ; demandez à la DNA si une licence est requise.","Cabo Verde tem um regime geral de resíduos (2015) que licencia as operações e prevê planos para fluxos específicos, e um plano nacional até 2030. Não foi encontrada regulamentação própria para resíduos eletrónicos; pergunte à DNA se é necessária licença.")},
 "Mauritania":{laws:[
   LAW("Loi n° 2000-045 du 26 juillet 2000 portant Code de l’environnement",["faolex_mr"],"Framework law: anyone producing or holding waste must ensure its disposal under the law; covers toxic waste and nuisances.","Loi-cadre : tout producteur ou détenteur de déchets doit en assurer l’élimination ; couvre les déchets toxiques et les nuisances.","Lei-quadro: quem produz ou detém resíduos deve assegurar a sua eliminação; abrange resíduos tóxicos e incómodos."),
   LAW("Décret n° 190-2008 (attributions du ministère de l’Environnement)",["dnb_mr"],"Sets the ministry’s duties; its pollution and environmental emergencies directorate oversees waste treatment.","Fixe les attributions du ministère ; sa direction des pollutions et urgences environnementales contrôle le traitement des déchets.","Define as atribuições do ministério; a sua direção de poluição e emergências controla o tratamento de resíduos.",{conf:"referenced"})],
  auth:["Ministère de l’Environnement et du Développement Durable","Direction des Pollutions et des Urgences Environnementales"], asrc:["dnb_mr","ami_mr"], nsrc:["ami_mr","unitar_gem"],
  note:L3x("No e-waste-specific instrument was found. The 2000 Environment Code applies. In 2026 the ministry presented a study on developing recycling and recovery value chains. Mauritania was among the destinations of a large illegal e-waste shipment intercepted in 2023.","Aucun texte spécifique n’a été trouvé. Le Code de l’environnement de 2000 s’applique. En 2026, le ministère a présenté une étude sur le développement des filières de recyclage et de valorisation. La Mauritanie figurait parmi les destinations d’un envoi illégal intercepté en 2023.","Não foi encontrado instrumento específico. Aplica-se o Código do Ambiente de 2000. Em 2026 o ministério apresentou um estudo sobre cadeias de reciclagem e valorização. A Mauritânia foi um dos destinos de um envio ilegal intercetado em 2023.")},
 "Chad":{laws:[
   LAW("Loi n° 014/PR/98 du 17 août 1998 définissant les principes généraux de la protection de l’environnement",["td_loi"],"Framework law with a chapter on waste: regulates collection, storage, transport, import, export, recycling and disposal, and bans imports of foreign toxic or polluting waste.","Loi-cadre avec un chapitre sur les déchets : encadre collecte, stockage, transport, import, export, recyclage et élimination, et interdit l’importation de déchets toxiques ou polluants étrangers.","Lei-quadro com um capítulo sobre resíduos: regula recolha, armazenamento, transporte, importação, exportação, reciclagem e eliminação, e proíbe importar resíduos tóxicos estrangeiros."),
   LAW("Implementing decree of Law 14/PR/98 on pollution and nuisances (title not confirmed)",["faolex_td"],"Text on FAOLEX that covers waste management, including the collection of electronic and IT waste and batteries, and asks institutions to prepare waste management programmes. Its exact title and number were not confirmed.","Texte sur FAOLEX couvrant la gestion des déchets, dont la collecte des déchets électroniques, informatiques et des piles, et demandant aux institutions des programmes de gestion. Titre et numéro exacts non confirmés.","Texto no FAOLEX que abrange a gestão de resíduos, incluindo a recolha de resíduos eletrónicos, informáticos e pilhas. Título e número exatos não confirmados.",{conf:"partial"}),
   LAW("Arrêté n° 104/M/SG/DVA/2012 du 23 avril 2012 (gestion des déchets solides, N’Djamena)",["unhabitat_td"],"General regulation of solid waste management in the city of N’Djamena.","Réglementation générale de la gestion des déchets solides à N’Djamena.","Regulamentação geral dos resíduos sólidos em N’Djamena.",{conf:"referenced"})],
  auth:["Ministère de l’Environnement (Direction de l’Assainissement)","Commune de N’Djamena"], asrc:["unhabitat_td"], nsrc:["td_loi","faolex_td","mdpi2023"],
  note:L3x("No dedicated e-waste law was found. The 1998 environment law has a waste chapter banning imports of foreign toxic waste, and an implementing text on FAOLEX mentions collection of electronic waste and batteries.","Aucune loi spécifique n’a été trouvée. La loi de 1998 comporte un chapitre sur les déchets interdisant l’importation de déchets toxiques étrangers, et un texte d’application sur FAOLEX mentionne la collecte des déchets électroniques et des piles.","Não foi encontrada lei própria. A lei de 1998 tem um capítulo sobre resíduos que proíbe importar resíduos tóxicos estrangeiros, e um texto de aplicação no FAOLEX menciona a recolha de resíduos eletrónicos e pilhas.")},
 "Central African Republic":{laws:[
   LAW("Loi n° 07.018 du 28 décembre 2007 portant Code de l’Environnement",["car_cges","santerca"],"Environment Code; article 58 requires the ministry’s express authorisation for incinerating, burying or otherwise disposing of hazardous waste.","Code de l’environnement ; l’article 58 exige une autorisation expresse du ministère pour incinérer, enfouir ou éliminer des déchets dangereux.","Código do Ambiente; o artigo 58.º exige autorização expressa do ministério para incinerar, enterrar ou eliminar resíduos perigosos."),
   LAW("Loi n° 03.04 du 20 janvier 2003 portant Code d’hygiène",["unhabitat_bgi"],"Hygiene code covering pollution of water, soil and air and management of solid and liquid waste.","Code d’hygiène couvrant la pollution de l’eau, du sol et de l’air et la gestion des déchets solides et liquides.","Código de higiene sobre poluição da água, solo e ar e gestão de resíduos sólidos e líquidos.",{conf:"referenced"}),
   LAW("Projet de loi sur les déchets visés par la Convention de Bâle (draft)",["unhabitat_car"],"Draft waste law prepared under a Basel Convention implementation plan, including a national waste inventory. Not confirmed as adopted.","Projet de loi préparé dans le cadre d’un plan de mise en œuvre de la Convention de Bâle, avec inventaire national des déchets. Adoption non confirmée.","Projeto de lei preparado no âmbito de um plano de aplicação da Convenção de Basileia. Adoção não confirmada.",{conf:"referenced"})],
  auth:["Ministère de l’Environnement et du Développement Durable (MEDD)","Mairie de Bangui"], asrc:["unhabitat_car","unhabitat_bgi"], nsrc:["car_cges","unhabitat_car","oubangui"],
  note:L3x("No e-waste-specific instrument was found. The 2007 Environment Code regulates hazardous waste disposal, and a draft law on Basel-covered wastes has been prepared. Local media report that Bangui has no reliable e-waste management system and few specialised NGOs.","Aucun texte spécifique n’a été trouvé. Le Code de l’environnement de 2007 encadre l’élimination des déchets dangereux, et un projet de loi sur les déchets visés par Bâle a été préparé. La presse locale indique que Bangui n’a pas de système fiable de gestion des e-déchets et peu d’ONG spécialisées.","Não foi encontrado instrumento específico. O Código do Ambiente de 2007 regula a eliminação de resíduos perigosos e foi preparado um projeto de lei sobre resíduos de Basileia. A imprensa local refere que Bangui não tem sistema fiável de gestão de resíduos eletrónicos.")}
};
Object.keys(UPD).forEach(n => { const c = COUNTRIES[n], u = UPD[n]; c.laws = u.laws; c.auth = u.auth; c.asrc = u.asrc; c.nsrc = u.nsrc; c.note = u.note; });
/* Organisations */
const O2 = O;
Object.assign(ORGS, {
 "Guinea":[
  O2("Ministère en charge de l’Environnement (anciennement MEEF)","public",["policy","management"],"Ministry that issued the 2014 hazardous waste list and applies the Environment Code.","Ministère auteur de la liste des déchets dangereux de 2014, chargé du Code de l’environnement.","Ministério que emitiu a lista de resíduos perigosos de 2014.",{src:["gn_arr2014","faolex_gn"],conf:"verified"}),
  O2("Agence Nationale de la Salubrité Publique (ANSP)","public",["management"],"Agency reported to be in charge of waste management for the city of Conakry.","Agence signalée comme chargée de la gestion des déchets de Conakry.","Agência referida como responsável pelos resíduos de Conacri.",{src:["asj_gn"],conf:"referenced"}),
  O2("Agence Guinéenne d’Électrification Rurale (AGER)","public",["ogs"],"Rural electrification agency; implements off-grid rural electrification.","Agence d’électrification rurale ; met en œuvre l’électrification hors réseau.","Agência de eletrificação rural, incluindo fora da rede.",{src:["wb_gn_compact"],conf:"verified"})],
 "Guinea-Bissau":[
  O2("Autoridade de Avaliação Ambiental Competente (AAAC)","public",["policy","management"],"Environmental assessment authority created in 2004; sets waste management standards for projects.","Autorité d’évaluation environnementale créée en 2004 ; fixe les normes de gestion des déchets des projets.","Autoridade de avaliação ambiental criada em 2004; fixa normas de gestão de resíduos.",{src:["ibap_gb","iucn_gb"],conf:"verified"}),
  O2("Instituto Nacional do Ambiente (INE)","public",["policy"],"National environment institute under the Ministry of Environment, Biodiversity and Climate Action.","Institut national de l’environnement rattaché au ministère de l’Environnement.","Instituto nacional do ambiente do Ministério do Ambiente.",{src:["eib_gb"],conf:"verified"}),
  O2("Direção-Geral do Ambiente (DGE)","public",["policy"],"General directorate for the environment.","Direction générale de l’environnement.","Direção-geral do ambiente.",{src:["eib_gb"],conf:"verified"})],
 "Cabo Verde":[
  O2("Direção Nacional do Ambiente (DNA)","public",["policy","management"],"Supports environmental policy and controls waste management under the 2015 regime.","Appuie la politique environnementale et contrôle la gestion des déchets selon le régime de 2015.","Apoia a política ambiental e controla a gestão de resíduos segundo o regime de 2015.",{src:["cv_penger"],conf:"verified"}),
  O2("Agência Nacional de Água e Saneamento (ANAS)","public",["management","policy"],"National water and sanitation agency; publishes the waste regime and national waste plan.","Agence nationale de l’eau et de l’assainissement ; publie le régime et le plan nationaux des déchets.","Agência nacional que publica o regime e o plano nacional de resíduos.",{web:"https://www.anas.gov.cv",src:["cv_dl56","cv_penger"],conf:"verified"}),
  O2("Instituto Nacional de Saúde Pública (INSP)","public",["management"],"Public health institute; author of the national hospital waste plan 2021–2025.","Institut national de santé publique ; auteur du plan national des déchets hospitaliers 2021–2025.","Autor do plano nacional de resíduos hospitalares 2021–2025.",{src:["insp_cv"],conf:"verified"})],
 "Mauritania":[
  O2("Ministère de l’Environnement et du Développement Durable","public",["policy","management"],"Leads the Mauritania Zero Waste initiative and a 2026 study on recycling value chains.","Pilote l’initiative Mauritanie Zéro Déchet et une étude de 2026 sur les filières de recyclage.","Lidera a iniciativa Mauritânia Zero Resíduos e um estudo de 2026 sobre reciclagem.",{src:["ami_mr"],conf:"verified"}),
  O2("Fondation Noura","ngo",["recycling","outreach"],"Foundation that signed an agreement with the ministry on recycling and waste treatment.","Fondation ayant signé un accord avec le ministère sur le recyclage et le traitement des déchets.","Fundação com acordo com o ministério sobre reciclagem.",{src:["trustmag_mr"],conf:"referenced"}),
  O2("ONG Jeunesse, Solidarité, Développement et Culture (JSDC)","ngo",["outreach"],"NGO taking part in coastal clean-ups and public awareness in Nouakchott.","ONG participant aux nettoyages du littoral et à la sensibilisation à Nouakchott.","ONG que participa em limpezas costeiras e sensibilização.",{src:["le360_mr"],conf:"referenced"}),
  O2("UNDP Mauritania","intl",["management","policy"],"Produced a geo-referenced database of waste sites in Nouakchott to support planning.","A produit une base géoréférencée des sites de déchets de Nouakchott.","Produziu uma base georreferenciada dos locais de resíduos em Nouakchott.",{src:["undp_mr"],conf:"verified"})],
 "Chad":[
  O2("Ministère de l’Environnement (Direction de l’Assainissement)","public",["policy","management"],"Applies the 1998 environment law; its sanitation directorate is involved in solid waste management.","Applique la loi de 1998 ; sa direction de l’assainissement intervient dans la gestion des déchets.","Aplica a lei de 1998; a sua direção de saneamento intervém nos resíduos.",{web:"https://environnement.gouv.td",src:["td_loi","unhabitat_td"],conf:"verified"}),
  O2("Commune de N’Djamena","public",["management"],"City authority with its own solid waste regulation (2012).","Commune dotée de sa réglementation des déchets solides (2012).","Município com regulamento próprio de resíduos (2012).",{src:["unhabitat_td"],conf:"referenced"}),
  O2("Agir pour le développement durable","ngo",["outreach"],"Association whose 2021 report estimated plastic waste in N’Djamena.","Association dont le rapport 2021 estime les déchets plastiques de N’Djamena.","Associação cujo relatório de 2021 estimou os plásticos de N’Djamena.",{src:["mongabay_td"],conf:"referenced"})],
 "Central African Republic":[
  O2("Ministère de l’Environnement et du Développement Durable (MEDD)","public",["policy","management"],"Applies the Environment Code and coordinates the Basel Convention implementation plan.","Applique le Code de l’environnement et coordonne le plan de mise en œuvre de la Convention de Bâle.","Aplica o Código do Ambiente e coordena o plano da Convenção de Basileia.",{src:["unhabitat_car","car_cges"],conf:"verified"}),
  O2("Mairie de Bangui","public",["management"],"Municipality responsible for waste management and cleanliness in Bangui.","Municipalité chargée de la gestion des déchets et de la propreté de Bangui.","Município responsável pelos resíduos e limpeza de Bangui.",{src:["unhabitat_bgi"],conf:"verified"}),
  O2("HYSACA","private",["collection"],"Private operator reported to collect waste and operate disposal at the municipal dump in Bangui.","Opérateur privé signalé pour la collecte et l’élimination à la décharge municipale de Bangui.","Operador privado referido na recolha e eliminação em Bangui.",{src:["unhabitat_bgi"],conf:"referenced"}),
  O2("World Bank PURISU project","intl",["management"],"Emergency urban project that financed solid waste treatment in Bangui.","Projet urbain d’urgence ayant financé le traitement des déchets solides à Bangui.","Projeto urbano de emergência que financiou o tratamento de resíduos em Bangui.",{src:["unhabitat_car"],conf:"referenced"})]
});
/* Contacts: authorities with official websites */
Object.assign(CONTACTS, {
 "Chad":{cc:"235",lists:[],auth:[{n:"Ministère de l’Environnement",role:L3x("Applies the 1998 environment law, including its waste chapter.","Applique la loi de 1998, y compris son chapitre déchets.","Aplica a lei de 1998, incluindo o capítulo sobre resíduos."),web:"https://environnement.gouv.td",src:["td_loi"]}],pro:[],take:[]},
 "Mauritania":{cc:"222",lists:[],auth:[{n:"Ministère de l’Environnement et du Développement Durable",role:L3x("Applies the Environment Code; leads the Zero Waste initiative.","Applique le Code de l’environnement ; pilote l’initiative Zéro déchet.","Aplica o Código do Ambiente; lidera a iniciativa Zero Resíduos."),src:["ami_mr"]}],pro:[],take:[]},
 "Cabo Verde":{cc:"238",lists:[],auth:[{n:"Agência Nacional de Água e Saneamento (ANAS)",role:L3x("Publishes the waste regime and national waste plan; contact for waste licensing questions together with the DNA.","Publie le régime et le plan nationaux des déchets ; à contacter avec la DNA pour les licences.","Publica o regime e o plano de resíduos; contacto, com a DNA, para licenças."),web:"https://www.anas.gov.cv",src:["cv_dl56"]}],pro:[],take:[]}
});
/* Additional policy-library entries */
const PX = (country, n, type, topic, year, status, en, fr, pt, src, conf, url) => Object.assign(P(country, n, type, topic, year, status, en, fr, pt, src, url), {conf});
POLICIES_EXTRA.push(
 PX("Guinea","Loi L/2013/061 portant sous-secteur de l’électrification rurale","law","energy",2013,"force","Framework for the rural electrification sub-sector, including off-grid.","Cadre du sous-secteur de l’électrification rurale, y compris hors réseau.","Quadro do subsetor da eletrificação rural, incluindo fora da rede.",["wb_gn_compact"],"verified"),
 PX("Guinea","Basel and Bamako conventions (signatory, as reported)","treaty","hazardous",null,"force","Guinea is reported as a signatory to both conventions on hazardous waste.","La Guinée est signalée comme signataire des deux conventions.","A Guiné é referida como signatária das duas convenções.",["wb_gn_dbm"],"referenced"),
 PX("Cabo Verde","Plano Nacional de Gestão de Resíduos Hospitalares 2021–2025","policy","hazardous",2021,"force","National strategy for hospital waste, based on the PENGeR and the 2015 waste regime.","Stratégie nationale des déchets hospitaliers, fondée sur le PENGeR et le régime de 2015.","Estratégia nacional para resíduos hospitalares, com base no PENGeR e no regime de 2015.",["insp_cv"],"verified","https://insp.gov.cv/wp-content/uploads/2024/02/Plano-Nacional-dos-residuos-hospitalares_final.pdf"),
 PX("Mauritania","Initiative « Mauritanie Zéro Déchet »","policy","waste",2026,"force","National mobilisation initiative on waste and circular economy, launched by the ministry.","Initiative nationale de mobilisation sur les déchets et l’économie circulaire.","Iniciativa nacional de mobilização sobre resíduos e economia circular.",["trustmag_mr"],"referenced"),
 PX("Mauritania","Étude sur le développement des filières de recyclage et de valorisation des déchets solides (2026)","guideline","waste",2026,"force","Study presented by the ministry to build a national vision for recycling and recovery.","Étude présentée par le ministère pour une vision nationale du recyclage et de la valorisation.","Estudo apresentado pelo ministério para uma visão nacional da reciclagem.",["ami_mr"],"verified"),
 PX("Central African Republic","Plan national de gestion des déchets biomédicaux (actualisé, 2025)","policy","hazardous",2025,"force","National plan for health-care waste under the Hygiene Code and Environment Code.","Plan national des déchets de soins selon le Code d’hygiène et le Code de l’environnement.","Plano nacional de resíduos hospitalares segundo os códigos de higiene e ambiente.",["santerca_dbm"],"verified","https://sante-rca.org/wp-content/uploads/2025/12/PLAN-NATIONAL-DE-GESTION-DES-DECHETS-BIOMEDICAUX-EN-REPUBLIQUE-CENTRAFRICAINE-Actualise.pdf"),
 PX("Central African Republic","Arrêté N°4/MEED/DIRCAB du 21 janvier 2014 (application du Code de l’environnement)","regulation","environment",2014,"force","Order applying the Environment Code to environmental assessment of projects; exact scope not confirmed.","Arrêté d’application du Code de l’environnement pour l’évaluation environnementale ; portée exacte non confirmée.","Portaria de aplicação do Código do Ambiente; âmbito exato não confirmado.",["car_cges"],"partial")
);
/* re-derive policy library and verification levels */
POLICIES.length = 0; buildPolicies().forEach(p => POLICIES.push(p));
Object.keys(COUNTRIES).forEach(cn => COUNTRIES[cn].laws.forEach(l => { const p = POLICIES.find(x => x.country === cn && x.n === l.n); if (p && l.conf) p.conf = l.conf; }));
const confOf = o => o.conf || ((o.src || []).some(id => SOURCES[id] && SOURCES[id].kind === "official") ? "verified" : "referenced");
POLICIES.forEach(p => { p.conf = confOf(p); });
Object.keys(ORGS).forEach(c => ORGS[c].forEach(o => { o.conf = confOf(o); }));
/* ===== v13: waste and e-waste marketplace platforms, apps and programmes in ROGEAP countries (researched October 2026) ===== */
Object.assign(SOURCES, {
 ensun_ng:{org:"ensun (directory, 2026)",t:"Plastic recycling companies in Nigeria (Scrapays, Wecyclers)",url:"https://ensun.io/search/plastic-recycling/nigeria",kind:"secondary"},
 ca_scrapays:{org:"Connecting Africa",t:"Hot startup of the month: Nigeria’s Scrapays",url:"https://connectingafrica.com/author.asp?doc_id=775549&section_id=781",kind:"secondary"},
 gp_pakam:{org:"Google Play (developer listing)",t:"Pakam Collector: waste recycling management app (Pakam Technology Limited)",url:"https://play.google.com/store/apps/details?id=com.pakamcollector&hl=en_US",kind:"official"},
 as_pakam:{org:"Apple App Store (developer listing)",t:"Pakam: household recycling app",url:"https://apps.apple.com/app/id1539296957",kind:"official"},
 bluedot_pakam:{org:"Bluedot Living",t:"Got garbage? There’s an app for that (Pakam, Lagos)",url:"https://bluedotliving.com/got-garbage-theres-an-app-for-that/",kind:"secondary"},
 tracxn_ng:{org:"Tracxn (directory)",t:"Solid waste management tech startups in Nigeria (WasteBazaar, RecyclePoints)",url:"https://tracxn.com/d/explore/solid-waste-management-tech-startups-in-nigeria/__4on37SSzqt4O9aLaM6lcDCg8VKRUDJ_uOPojHLcq64k/companies",kind:"secondary"},
 kashgain_ng:{org:"Kashgain",t:"Top recycling companies in Nigeria (Wecyclers, Pakam, RecyclePoints)",url:"https://kashgain.net/blog/top-20-recycling-companies-in-nigeria-and-locations/",kind:"secondary"},
 pakam_web:{org:"Pakam Technology Limited",t:"Pakam: official waste recycling platform (Nigeria)",url:"https://www.pakam.ng/",kind:"official"},
 rs_ng:{org:"recyclingstartups.pro (directory)",t:"Recycling startups in Nigeria (OkwuEco)",url:"https://www.recyclingstartups.pro/country/Nigeria/",kind:"secondary"},
 appcyclers:{org:"AppCyclers Ghana Limited",t:"AppCyclers and the Ayat e-waste marketplace",url:"https://www.appcyclers.com/",kind:"official"},
 sla_appcyclers:{org:"startuplist.africa",t:"AppCyclers profile (Tamale; Ayat marketplace)",url:"https://www.startuplist.africa/startups/appcyclers",kind:"secondary"},
 coliba_gh:{org:"Coliba Ghana Ltd",t:"Coliba Ghana: web, mobile and SMS recycling platform",url:"https://www.coliba.com.gh/",kind:"official"},
 gsma_coliba:{org:"GSMA",t:"Meet our portfolio start-ups: Coliba, Côte d’Ivoire",url:"https://www.gsma.com/solutions-and-impact/connectivity-for-good/mobile-for-development/blog/meet-our-portfolio-start-ups-coliba-cote-divoire/",kind:"secondary"},
 tb_coliba:{org:"TechBuild Africa",t:"Coliba funding and Accra PET washing line",url:"https://techbuild.africa/ivorian-waste-startup-coliba-secures-funding/",kind:"secondary"},
 nv_tg:{org:"Notre Voix",t:"« Zéro Déchet », application mobile contre les déchets ménagers au Togo (Vega Recycling)",url:"https://www.notrevoix.info/info/articles/protection-de-l-environnement-zero-dechet-une-application-mobile-innovante-contre-les-dechets-menagers-au-togo",kind:"secondary"},
 ecofin_dice:{org:"Agence Ecofin (April 2026)",t:"Le Sénégal lance une plateforme pour la gestion des déchets (DICE Africa)",url:"https://www.agenceecofin.com/actualites-numerique/0304-137268-numerique-le-senegal-lance-une-plateforme-pour-la-gestion-des-dechets",kind:"secondary"},
 ecoloop_bf:{org:"EcoLoop (DataTerra Africa)",t:"EcoLoop: B2B IoT waste platform, Ouagadougou",url:"https://ecoloop-plateform.vercel.app/",kind:"secondary"},
 bi_ecollecte:{org:"Bonjour Idée",t:"e-collecte : application mobile pour la pré-collecte des déchets (Bénin)",url:"https://www.bonjouridee.com/ecollecte/",kind:"secondary"},
 gsma_dorti:{org:"GSMA",t:"Digitising waste collection: Freetown Waste Transformers’ DortiBox app",url:"https://www.gsma.com/solutions-and-impact/connectivity-for-good/mobile-for-development/blog/digitising-waste-collection-freetown-waste-transformers-dortibox-app-in-sierra-leone/",kind:"secondary"},
 mit_swe:{org:"MIT Solve",t:"Segregate With Ease (SWE), Liberia",url:"https://solve.mit.edu/challenges/circular-economy/solutions/6469",kind:"secondary"},
 gh_recycleai:{org:"GitHub",t:"RecycleAI: waste management and recycling copilot (Cameroon team)",url:"https://github.com/christian80gabi/RecycleAI",kind:"secondary"}
});
const PKINDS = ["marketplace","pickup","rewards","ewaste","b2b","gov","programme"];
const PSTREAMS = ["ewaste","plastic","mixed","household"];
const PCHANNELS = ["android","ios","web","ussd","sms"];
const PF = (id, n, country, kinds, streams, channels, status, en, fr, pt, src, extra) => Object.assign({id, n, country, kinds, streams, channels, status, d:{en, fr, pt}, src}, extra || {});
const PLATFORMS = [
 PF("pakam","Pakam","Nigeria",["marketplace","pickup","rewards"],["mixed","plastic","household"],["android","ios","web"],"active",
  "Recycling app connecting households and businesses with verified collectors and recyclers in real time. Schedule pickups, earn coins convertible to cash, and report illegal dumping. Separate apps for households and collectors; backed by LASEPA.",
  "Application qui met en relation ménages et entreprises avec des collecteurs et recycleurs vérifiés. Planifier un enlèvement, gagner des points convertibles en argent, signaler les dépôts sauvages. Applications distinctes pour ménages et collecteurs ; soutenue par la LASEPA.",
  "App que liga famílias e empresas a coletores e recicladores verificados. Agendar recolhas, ganhar moedas convertíveis em dinheiro e denunciar despejos ilegais. Apps separadas para famílias e coletores; apoiada pela LASEPA.",
  ["pakam_web","gp_pakam","as_pakam","bluedot_pakam","kashgain_ng"],{city:"Lagos, Abuja",founded:2021,web:"https://www.pakam.ng/",email:"support@pakam.ng",links:[["android","https://play.google.com/store/apps/details?id=com.pakamcollector&hl=en_US"],["ios","https://apps.apple.com/app/id1539296957"]]}),
 PF("scrapays","Scrapays","Nigeria",["marketplace","pickup"],["mixed","plastic"],["android","web","ussd"],"active",
  "Platform where individuals and businesses sell recyclables to localised same-day collectors, using USSD, a mobile app and a web app. Supports informal collectors in the supply chain.",
  "Plateforme où particuliers et entreprises vendent leurs recyclables à des collecteurs de proximité, le jour même, via USSD, application mobile et web. Appuie les collecteurs informels.",
  "Plataforma onde particulares e empresas vendem recicláveis a coletores locais no mesmo dia, por USSD, app e web. Apoia coletores informais.",
  ["ca_scrapays","ensun_ng","tracxn_ng"],{city:"Lagos",founded:2019}),
 PF("recyclepoints","RecyclePoints","Nigeria",["rewards","pickup"],["mixed","ewaste","household"],["web"],"active",
  "Incentive-based recycling: people earn points for recyclables they hand in. Also runs a NESREA-listed e-waste collection centre in Festac Town, Lagos.",
  "Recyclage avec récompenses : on gagne des points pour les recyclables remis. Exploite aussi un centre de collecte d’e-déchets agréé par la NESREA à Festac Town (Lagos).",
  "Reciclagem com incentivos: ganham-se pontos pelos recicláveis entregues. Gere também um centro de recolha de resíduos eletrónicos da lista NESREA em Festac Town.",
  ["tracxn_ng","kashgain_ng","nesrea_cc"],{city:"Lagos, Port Harcourt, Abuja",email:"mazi.ukonu@recyclepoints.com"}),
 PF("wecyclers","Wecyclers","Nigeria",["pickup","rewards"],["plastic","household"],["sms","web"],"active",
  "Household recycling with low-cost cargo bikes in dense neighbourhoods; households earn points for recyclables, using SMS and a mobile app.",
  "Recyclage domestique avec des vélos cargos dans les quartiers denses ; les ménages gagnent des points via SMS et application.",
  "Reciclagem doméstica com bicicletas de carga em bairros densos; as famílias ganham pontos por SMS e app.",
  ["wecyclers_web","ensun_ng","kashgain_ng"],{city:"Lagos",founded:2012,web:"https://wecyclers.com/"}),
 PF("wastebazaar","WasteBazaar","Nigeria",["marketplace","rewards"],["ewaste","plastic","mixed"],["web"],"unclear",
  "Waste marketplace connecting users to neighbourhood recycling stations; users earn Green Credits for plastics, cartons, cans, metals and e-waste.",
  "Place de marché qui relie les usagers à des stations de recyclage de quartier ; on gagne des « Green Credits » pour plastiques, cartons, canettes, métaux et e-déchets.",
  "Mercado de resíduos que liga utilizadores a estações de reciclagem de bairro; ganham-se Green Credits por plásticos, cartão, latas, metais e resíduos eletrónicos.",
  ["tracxn_ng"]),
 PF("ecobarter","Ecobarter","Nigeria",["rewards","marketplace"],["mixed"],["web"],"unclear",
  "Recycling rewards paid as cash, bill payments, airtime and other options; connects individuals, collectors and recycling partners.",
  "Récompenses de recyclage en argent, paiement de factures, crédit téléphonique, etc. ; relie particuliers, collecteurs et recycleurs.",
  "Recompensas de reciclagem em dinheiro, pagamento de contas, saldo, etc.; liga particulares, coletores e recicladores.",
  ["tracxn_ng","kashgain_ng"]),
 PF("okwueco","OkwuEco","Nigeria",["marketplace"],["mixed"],["web"],"unclear",
  "Marketplace platform to ease solid waste disposal and encourage recycling.","Plateforme de marché pour faciliter l’élimination des déchets solides et encourager le recyclage.","Plataforma de mercado para facilitar a eliminação de resíduos e incentivar a reciclagem.",["rs_ng"]),
 PF("ayat","Ayat (AppCyclers)","Ghana",["marketplace","ewaste","pickup"],["ewaste","plastic"],["web"],"active",
  "AI-powered web marketplace to collect, source and trade e-waste, connecting generators, local recyclers and industrial off-takers, with scheduled pickups and GPS tracking. AppCyclers also offers certified data erasure.",
  "Place de marché web à IA pour collecter, approvisionner et échanger des e-déchets, reliant producteurs, recycleurs locaux et acheteurs industriels, avec enlèvements planifiés et suivi GPS. AppCyclers propose aussi l’effacement de données.",
  "Mercado web com IA para recolher, obter e transacionar resíduos eletrónicos, ligando produtores, recicladores e compradores industriais, com recolhas agendadas e GPS. A AppCyclers oferece também apagamento de dados.",
  ["appcyclers","sla_appcyclers"],{city:"Tamale",web:"https://www.appcyclers.com/"}),
 PF("coliba_gh","Coliba Ghana","Ghana",["pickup","rewards"],["plastic"],["web","android","sms"],"active",
  "Plastic recycling platform (web, mobile and SMS) where homes, institutions and communities request pickups; works through a franchise of Coliba Rangers (waste pickers), most of them women.",
  "Plateforme de recyclage du plastique (web, mobile, SMS) pour demander des enlèvements ; fonctionne avec un réseau franchisé de « Coliba Rangers », en majorité des femmes.",
  "Plataforma de reciclagem de plástico (web, móvel, SMS) para pedir recolhas; funciona com uma rede franchisada de Coliba Rangers, maioritariamente mulheres.",
  ["coliba_gh","tb_coliba"],{city:"Accra",founded:2016,email:"info@coliba.com.gh",web:"https://www.coliba.com.gh/"}),
 PF("epa_gh_app","EPA e-waste disposal app","Ghana",["gov","ewaste"],["ewaste"],["web"],"active",
  "Government programme page for safe e-waste disposal under the EPA’s e-waste and hazardous waste project.","Page du programme public d’élimination sûre des e-déchets de l’EPA.","Página do programa público da EPA para eliminação segura de resíduos eletrónicos.",
  ["ehpmp_app"],{web:"https://ehpmp.epa.gov.gh/gh-wasteapp/"}),
 PF("coliba_ci","Coliba Africa","Côte d’Ivoire",["pickup","rewards"],["plastic"],["android","sms"],"active",
  "Abidjan start-up collecting plastic from households and businesses through a mobile app and employed collectors; users earn points convertible into mobile data with MTN; mobile collection kiosks.",
  "Jeune entreprise d’Abidjan qui collecte le plastique des ménages et entreprises via une application et des collecteurs salariés ; points convertibles en données mobiles avec MTN ; kiosques mobiles de collecte.",
  "Empresa de Abidjan que recolhe plástico de famílias e empresas através de uma app e coletores contratados; pontos convertíveis em dados móveis com a MTN; quiosques móveis.",
  ["gsma_coliba","tb_coliba"],{city:"Abidjan",founded:2015}),
 PF("zerodechet_tg","Zéro Déchet (Vega Recycling)","Togo",["pickup"],["household","mixed"],["android"],"active",
  "Mobile app on Play Store that digitises waste collection and sorting in Lomé, maps insanitary sites and connects users with a collection team.",
  "Application sur Play Store qui numérise la collecte et le tri des déchets à Lomé, cartographie l’insalubrité et met en contact avec une équipe de collecte.",
  "App na Play Store que digitaliza a recolha e triagem de resíduos em Lomé, mapeia locais insalubres e liga os utilizadores a uma equipa de recolha.",
  ["nv_tg"],{city:"Lomé"}),
 PF("dice_sn","DICE Africa national platform","Senegal",["programme","b2b"],["mixed"],["web"],"pilot",
  "Digital Innovation for Circular Economy (DICE) Africa, launched in Senegal on 30 March 2026: a regional initiative to support circular-economy SMEs, including a national digital platform for exchanges between them.",
  "Digital Innovation for Circular Economy (DICE) Africa, lancé au Sénégal le 30 mars 2026 : initiative régionale d’appui aux PME de l’économie circulaire, avec une plateforme numérique nationale d’échanges.",
  "Digital Innovation for Circular Economy (DICE) Africa, lançado no Senegal a 30 de março de 2026: iniciativa regional de apoio às PME da economia circular, com uma plataforma digital nacional.",
  ["ecofin_dice"],{founded:2026}),
 PF("ecoloop_bf","EcoLoop (DataTerra Africa)","Burkina Faso",["b2b"],["mixed"],["web"],"pilot",
  "B2B platform with sensors in bins that trigger collection before overflowing, with mobile-money payment and automatic monthly CSR reports; three pilot sites reported.",
  "Plateforme B2B avec capteurs dans les bacs qui déclenchent la collecte avant débordement, paiement mobile et rapport RSE mensuel automatique ; trois sites pilotes annoncés.",
  "Plataforma B2B com sensores nos contentores que acionam a recolha antes de transbordar, pagamento móvel e relatório RSE mensal; três locais-piloto anunciados.",
  ["ecoloop_bf"],{city:"Ouagadougou",web:"https://ecoloop-plateform.vercel.app/"}),
 PF("ecollecte_bj","e-collecte","Benin",["pickup","b2b"],["household"],["android"],"prototype",
  "Mobile app concept for waste pre-collection NGOs: subscriber payments, pickup planning and monthly tonnage tracking, with awareness videos for users.",
  "Concept d’application pour les ONG de pré-collecte : paiements des abonnés, planification des tournées et suivi mensuel des tonnages, avec vidéos de sensibilisation.",
  "Conceito de app para ONG de pré-recolha: pagamentos de assinantes, planeamento de recolhas e acompanhamento mensal de toneladas.",
  ["bi_ecollecte"]),
 PF("dortibox","DortiBox (Freetown Waste Transformers)","Sierra Leone",["pickup"],["household","mixed"],["android"],"active",
  "Waste collection app for Freetown: households and businesses schedule pickups and pay by mobile money (Africell, Orange Money); GPS mapping for collectors; digital partner of Freetown City Council. Over 350 users at launch.",
  "Application de collecte à Freetown : ménages et entreprises planifient des enlèvements et paient par mobile money (Africell, Orange Money) ; cartographie GPS pour les collecteurs ; partenaire numérique de la mairie. Plus de 350 usagers au lancement.",
  "App de recolha em Freetown: famílias e empresas agendam recolhas e pagam por dinheiro móvel (Africell, Orange Money); mapeamento GPS; parceiro digital da Câmara de Freetown. Mais de 350 utilizadores no lançamento.",
  ["gsma_dorti","sla_appcyclers"],{city:"Freetown",founded:2022}),
 PF("swe_lr","Segregate With Ease (SWE)","Liberia",["pickup"],["household","plastic"],["android"],"unclear",
  "Mobile app to request waste pickups, report missed pickups and pay monthly waste bills, with recycling guidance; revenue from collection and sale of recyclable plastic.",
  "Application pour demander un enlèvement, signaler un passage manqué et payer la facture mensuelle, avec conseils de recyclage.",
  "App para pedir recolhas, comunicar falhas e pagar a fatura mensal, com orientações de reciclagem.",
  ["mit_swe"]),
 PF("recycleai_cm","RecycleAI","Cameroon",["pickup"],["mixed"],["web"],"prototype",
  "Hackathon prototype by a Cameroonian team: maps of recycling centres, waste reporting and learning content.",
  "Prototype de hackathon d’une équipe camerounaise : carte des centres de recyclage, signalement de déchets et contenus pédagogiques.",
  "Protótipo de hackathon de uma equipa camaronesa: mapa de centros de reciclagem, denúncias e conteúdos educativos.",
  ["gh_recycleai"]),
 PF("gsma_fund","GSMA Innovation Fund (mobile for waste)","Regional",["programme"],["mixed","plastic"],["web"],"active",
  "Grant programme that has funded mobile-enabled waste platforms in the region, including Coliba (Côte d’Ivoire) and DortiBox (Sierra Leone).",
  "Programme de subventions ayant financé des plateformes de déchets mobiles dans la région, dont Coliba (Côte d’Ivoire) et DortiBox (Sierra Leone).",
  "Programa de subvenções que financiou plataformas móveis de resíduos na região, incluindo a Coliba e a DortiBox.",
  ["gsma_coliba","gsma_dorti"]),
 PF("ewastelink","E-Waste Link (this app)","Regional",["marketplace","ewaste"],["ewaste"],["web"],"active",
  "Marketplace and learning platform for e-waste and off-grid solar products in the 19 ROGEAP countries.","Place de marché et plateforme d’apprentissage pour les e-déchets et produits solaires dans les 19 pays du ROGEAP.","Mercado e plataforma de aprendizagem para resíduos eletrónicos e produtos solares nos 19 países do ROGEAP.",
  ["ewl_review"])
];
PLATFORMS.forEach(p => { p.conf = p.id === "ewastelink" ? "verified" : confOf(p); });
/* ===== v14: treaty status per country, contact enrichment, deeper lesson content (researched October 2026) ===== */
Object.assign(SOURCES, {
 un_basel:{org:"UN Treaty Collection",t:"Basel Convention (XXVII-3): participants and e-waste amendments in force 1 January 2025",url:"https://treaties.un.org/doc/Publication/MTDSG/Volume%20II/Chapter%20XXVII/xxvii-3.en.pdf",kind:"official"},
 un_ban:{org:"UN Treaty Collection",t:"Basel Ban Amendment (XXVII-3-a): participants",url:"https://treaties.un.org/doc/Publication/MTDSG/Volume%20II/Chapter%20XXVII/XXVII-3-a.en.pdf",kind:"official"},
 un_stock:{org:"UN Treaty Collection",t:"Stockholm Convention on POPs (XXVII-15): participants",url:"https://treaties.un.org/doc/Publication/MTDSG/Volume%20II/Chapter%20XXVII/XXVII-15.en.pdf",kind:"official"},
 un_mina:{org:"UN Treaty Collection",t:"Convention de Minamata sur le mercure (XXVII-17): participants",url:"https://treaties.un.org/doc/Publication/MTDSG/Volume%20II/Chapter%20XXVII/XXVII-17.fr.pdf",kind:"official"},
 au_bamako:{org:"African Union (list of 14 January 2019)",t:"Bamako Convention: countries which have signed, ratified or acceded",url:"https://www.african-court.org/wpafc/wp-content/uploads/2020/10/11-SIGNATURE-BAMAKO-CONVENTION-ON-THE-BAN-OF-THE-IMPORT-OF-WASTE.pdf",kind:"official"},
 bamako_2023:{org:"Bamako Convention secretariat (update 14 February 2023)",t:"Status of ratification: 35 signatories and 30 parties",url:"https://www.bamakoconvention.org/countries/Status%20of%20ratification",kind:"official"},
 ilo_global:{org:"ILO",t:"The global impact of e-waste: addressing the challenge",url:"https://www.ilo.org/wcmsp5/groups/public/---ed_dialogue/---sector/documents/publication/wcms_196105.pdf",kind:"official"},
 ilo_coop:{org:"ILO (2014)",t:"Tackling informality in e-waste management: the potential of cooperative enterprises",url:"https://www.ilo.org/publications/tackling-informality-e-waste-management-potential-cooperative-enterprises",kind:"official"},
 step:{org:"StEP Initiative",t:"Solving the E-waste Problem (StEP): research and guidance",url:"https://www.ewasteforum.cedare.int/Presentations/Session_I/STEP.pdf",kind:"secondary"},
 scrapays_web:{org:"Scrapays",t:"Scrapays: households, agents and businesses; materials collected incl. batteries and e-waste",url:"https://www.scrapays.com/household",kind:"official"},
 wecyclers_web:{org:"Wecyclers",t:"Wecyclers: home page and contacts",url:"https://wecyclers.com/",kind:"official"},
 recyclepoints_web:{org:"RecyclePoints Limited",t:"RecyclePoints: contacts and points model",url:"https://recyclepoints.com/",kind:"official"},
 cwr_web:{org:"City Waste Recycling Ltd",t:"City Waste Recycling: contacts",url:"https://cwmcl0.wixsite.com/mysite-1/contacts",kind:"official"},
 cwr_seed:{org:"SEED",t:"City Waste Recycling: e-waste, batteries and fridge degassing",url:"https://seed.uno/enterprise-profiles/city-waste-recycling",kind:"secondary"},
 ama_gh:{org:"Accra Metropolitan Assembly",t:"Waste Management Department",url:"https://ama.gov.gh/department-details.php?d=MTk%3D",kind:"official"},
 gwp_gh:{org:"Ghana Waste Platform",t:"Contact (hosted by UNDP Ghana)",url:"https://ghanawasteplatform.org/contact-us/",kind:"official"},
 wiki_agbo:{org:"Wikipedia",t:"Agbogbloshie (Greater Accra Scrap Dealers Association)",url:"https://en.wikipedia.org/wiki/Agbogbloshie",kind:"secondary"},
 wiki_mbeub:{org:"Wikipedia",t:"Mbeubeuss Landfill (Bokk Diom association)",url:"https://en.wikipedia.org/wiki/Mbeubeuss_Landfill",kind:"secondary"},
 tracxn_coliba:{org:"Tracxn (directory)",t:"Coliba Africa company profile (Abidjan, website)",url:"https://tracxn.com/d/companies/coliba-africa/__MbWMChYkmYqit8U-2MQF_GIVjKlQhm28Io7o_oUs4Rk",kind:"secondary"}
});
/* ---------- international agreements: status per country (dates of ratification, accession or acceptance) ---------- */
const TREATY_KEYS = ["basel","ban","bamako","stockholm","minamata"];
const TREATY_SRC = {basel:["un_basel"], ban:["un_ban"], bamako:["au_bamako","bamako_2023"], stockholm:["un_stock"], minamata:["un_mina"]};
// value: [status, date] where status is "party" | "signed" | "none"
const TR = (b, ban, bam, st, mi) => ({basel:b, ban, bamako:bam, stockholm:st, minamata:mi});
const TREATIES = {
 "Benin":TR(["party","1997-12-04"],["party","2014-01-22"],["party","1998-01-21"],["party","2004-01-05"],["party","2016-11-07"]),
 "Burkina Faso":TR(["party","1999-11-04"],["none"],["party","2009-08-13"],["party","2004-12-31"],["party","2017-04-10"]),
 "Cabo Verde":TR(["party","1999-07-02"],["none"],["none"],["party","2006-03-01"],["none"]),
 "Cameroon":TR(["party","2001-02-09"],["none"],["party","1995-12-21"],["party","2009-05-19"],["party","2021-03-10"]),
 "Central African Republic":TR(["party","2006-02-24"],["none"],["party","2020-09-22"],["party","2008-02-12"],["party","2021-03-31"]),
 "Chad":TR(["party","2004-03-10"],["none"],["party","2013-05-31"],["party","2004-03-10"],["party","2015-09-24"]),
 "Côte d’Ivoire":TR(["party","1994-12-01"],["party","2013-09-24"],["party","1994-09-16"],["party","2004-01-20"],["party","2019-10-01"]),
 "The Gambia":TR(["party","1997-12-15"],["party","2001-03-07"],["party","2000-09-08"],["party","2006-04-28"],["party","2016-11-07"]),
 "Ghana":TR(["party","2003-05-30"],["party","2005-06-09"],["signed","2004-07-02"],["party","2003-05-30"],["party","2017-03-23"]),
 "Guinea":TR(["party","1995-04-26"],["party","2017-02-06"],["signed","1991-01-30"],["party","2007-12-11"],["party","2014-10-21"]),
 "Guinea-Bissau":TR(["party","2005-02-09"],["none"],["signed","1991-03-01"],["party","2008-08-06"],["party","2018-10-22"]),
 "Liberia":TR(["party","2004-09-22"],["party","2005-09-16"],["party","2017-03-07"],["party","2002-05-23"],["party","2024-09-24"]),
 "Mali":TR(["party","2000-12-05"],["none"],["party","1996-02-21"],["party","2003-09-05"],["party","2016-05-27"]),
 "Mauritania":TR(["party","1996-08-16"],["none"],["signed","2011-01-31"],["party","2005-07-22"],["party","2015-08-18"]),
 "Niger":TR(["party","1998-06-17"],["party","2015-11-05"],["party","1996-12-12"],["party","2006-04-12"],["party","2017-06-09"]),
 "Nigeria":TR(["party","1991-03-13"],["party","2004-05-24"],["signed","2008-12-22"],["party","2004-05-24"],["party","2018-02-01"]),
 "Senegal":TR(["party","1992-11-10"],["none"],["party","1994-03-29"],["party","2003-10-08"],["party","2016-03-03"]),
 "Sierra Leone":TR(["party","2016-11-01"],["party","2020-06-15"],["signed","2003-12-09"],["party","2003-09-26"],["party","2016-11-01"]),
 "Togo":TR(["party","2004-07-02"],["none"],["party","1996-08-23"],["party","2004-07-22"],["party","2017-02-03"])
};
/* ---------- contact enrichment for organisations and platforms ---------- */
(function(){
  const findO = (c, re) => (ORGS[c] || []).find(o => re.test(o.n));
  const ng = ORGS["Nigeria"], gh = ORGS["Ghana"];
  const rp = findO("Nigeria", /^Recycle Points/); if (rp) Object.assign(rp, {n:"RecyclePoints", addr:"Plot 102, Lagos Street, off Cemetery Street, Ebute-Metta, Lagos", phone:["+234 809 800 2400","+234 805 324 2182"], email:["irecycle@recyclepoints.com"], web:"https://recyclepoints.com/", src:(rp.src || []).concat("recyclepoints_web")});
  ng.push(O("Scrapays","private",["collection","recycling"],"Recycling platform and network of agents; collects 13 material types including batteries and e-waste; WhatsApp bot 0809 333 3477.","Plateforme de recyclage et réseau d’agents ; collecte 13 types de matières dont batteries et e-déchets ; robot WhatsApp 0809 333 3477.","Plataforma de reciclagem e rede de agentes; recolhe 13 tipos de materiais, incluindo baterias e resíduos eletrónicos; bot WhatsApp 0809 333 3477.",{email:["support@scrapays.com"], phone:["0809 333 3477"], web:"https://www.scrapays.com/", src:["scrapays_web","ca_scrapays"], conf:"verified"}));
  ng.push(O("Wecyclers","private",["collection","outreach"],"Household recycling with cargo bikes and a mobile app; partners include LAWMA.","Recyclage domestique avec vélos cargos et application ; partenaires dont la LAWMA.","Reciclagem doméstica com bicicletas de carga e app; parceiros incluem a LAWMA.",{addr:"149 Bamgbose Street, Lagos Island, Lagos", phone:["+234 909 743 9630"], email:["founders@wecyclers.com"], web:"https://wecyclers.com/", src:["wecyclers_web"], conf:"verified"}));
  const cwr = findO("Ghana", /^City Waste Recycling/); if (cwr) Object.assign(cwr, {d:{en:"Formal recycler of e-waste, batteries and plastics, with a refrigerator degassing plant; trains informal workers.", fr:"Recycleur formel d’e-déchets, batteries et plastiques, avec une unité de dégazage des réfrigérateurs ; forme des travailleurs informels.", pt:"Reciclador formal de resíduos eletrónicos, baterias e plásticos, com unidade de desgaseificação de frigoríficos; forma trabalhadores informais."}, roles:["recycling","collection","outreach"], addr:"P.O. Box AC 464, Accra", phone:["+233 24 431 5069"], email:["cwmcl@gmx.net"], web:"https://cwmcl0.wixsite.com/mysite-1", src:["cwr_web","cwr_seed","seed_cwr"]});
  gh.push(O("Accra Metropolitan Assembly (Waste Management Department)","public",["management"],"City authority for waste management in Accra.","Autorité municipale de gestion des déchets d’Accra.","Autoridade municipal de gestão de resíduos de Acra.",{addr:"H72 Independence Avenue, Kinbu Garden, P.O. Box GP 385, Accra", phone:["+233 243 211 345"], email:["info@ama.gov.gh"], web:"https://ama.gov.gh/department-details.php?d=MTk%3D", src:["ama_gh"], conf:"verified"}));
  gh.push(O("Ghana Waste Platform (UNDP)","intl",["outreach","policy","management"],"Multi-stakeholder platform on waste in Ghana, hosted by UNDP.","Plateforme multi-acteurs sur les déchets au Ghana, hébergée par le PNUD.","Plataforma multissetorial sobre resíduos no Gana, alojada pelo PNUD.",{addr:"UNDP House No. 27 Ring Road East, P.O. Box GP 1423, Accra", email:["info.gh@undp.org"], web:"https://ghanawasteplatform.org/contact-us/", src:["gwp_gh"], conf:"verified"}));
  gh.push(O("Greater Accra Scrap Dealers Association","ngo",["collection","outreach"],"Association formed by scrap and e-waste workers at Agbogbloshie, Accra.","Association formée par les ferrailleurs et travailleurs des e-déchets d’Agbogbloshie (Accra).","Associação de sucateiros e trabalhadores de resíduos eletrónicos de Agbogbloshie (Acra).",{src:["wiki_agbo"], conf:"referenced"}));
  const mb = findO("Senegal", /Mbeubeuss/); if (mb){ mb.n = "Bokk Diom (Association des récupérateurs et recycleurs de Mbeubeuss)"; mb.src = (mb.src || []).concat("wiki_mbeub"); }
  Object.keys(ORGS).forEach(c => ORGS[c].forEach(o => { if (!o.conf) o.conf = confOf(o); }));
  // platforms
  const P_ = id => PLATFORMS.find(p => p.id === id);
  Object.assign(P_("scrapays"), {web:"https://www.scrapays.com/", email:"support@scrapays.com", streams:["mixed","plastic","ewaste"], src:P_("scrapays").src.concat("scrapays_web")});
  Object.assign(P_("wecyclers"), {web:"https://wecyclers.com/", email:"founders@wecyclers.com", channels:["sms","web","android"], src:P_("wecyclers").src.concat("wecyclers_web")});
  Object.assign(P_("recyclepoints"), {web:"https://recyclepoints.com/", email:"irecycle@recyclepoints.com", src:P_("recyclepoints").src.concat("recyclepoints_web")});
  Object.assign(P_("coliba_ci"), {web:"https://colibaafrica.com", src:P_("coliba_ci").src.concat("tracxn_coliba")});
  PLATFORMS.push(PF("gwp_gh","Ghana Waste Platform","Ghana",["programme"],["mixed"],["web"],"active","Multi-stakeholder knowledge and coordination platform on waste in Ghana, hosted by UNDP.","Plateforme de connaissances et de coordination sur les déchets au Ghana, hébergée par le PNUD.","Plataforma de conhecimento e coordenação sobre resíduos no Gana, alojada pelo PNUD.",["gwp_gh"],{city:"Accra", email:"info.gh@undp.org", web:"https://ghanawasteplatform.org/contact-us/"}));
  PLATFORMS.forEach(p => { p.conf = p.id === "ewastelink" ? "verified" : confOf(p); });
})();
/* ---------- deeper lesson content: extra in-depth paragraph and in-depth sources ---------- */
const GUIDE_MORE = {
 what:{src:["gem_s","step","ilo_global"], en:"The Global E-waste Monitor 2024 estimates that the world generated about 62 million tonnes of e-waste in 2022, and that less than a quarter was documented as formally collected and recycled. The rest is stored, dumped, burned or handled informally, which is why local collection and repair businesses matter.", fr:"Selon le Global E-waste Monitor 2024, le monde a produit environ 62 millions de tonnes d’e-déchets en 2022, dont moins d’un quart a été collecté et recyclé de façon documentée. Le reste est stocké, jeté, brûlé ou traité dans l’informel : d’où l’importance des entreprises locales de collecte et de réparation.", pt:"Segundo o Global E-waste Monitor 2024, o mundo gerou cerca de 62 milhões de toneladas de resíduos eletrónicos em 2022, e menos de um quarto foi recolhido e reciclado de forma documentada. O resto é guardado, despejado, queimado ou tratado informalmente, daí a importância das empresas locais de recolha e reparação."},
 hazard:{src:["ilo_global","who_ew","who_child"], en:"The ILO notes that much of the world’s e-waste ends up in developing countries, where informal workers treat it with little protection and little power to negotiate conditions. They recover only a fraction of the valuable material while contaminating themselves and nearby communities.", fr:"L’OIT relève qu’une grande partie des e-déchets mondiaux finit dans des pays en développement, où des travailleurs informels les traitent sans protection ni pouvoir de négociation. Ils ne récupèrent qu’une fraction des matières tout en se contaminant, ainsi que leurs voisins.", pt:"A OIT nota que grande parte dos resíduos eletrónicos do mundo acaba em países em desenvolvimento, onde trabalhadores informais os tratam com pouca proteção e pouco poder negocial. Recuperam só uma fração do material valioso e contaminam-se a si e às comunidades vizinhas."},
 informal:{src:["ilo_coop","ilo_global"], en:"The ILO suggests that cooperatives and other social and solidarity economy organisations can help informal e-waste workers improve safety, skills and incomes, and give them a stronger voice with buyers and authorities. If you work with many independent collectors, helping them form a group can make training, equipment and fair pricing easier to organise.", fr:"L’OIT estime que les coopératives et autres organisations de l’économie sociale et solidaire peuvent aider les travailleurs informels des e-déchets à améliorer sécurité, compétences et revenus, et à mieux se faire entendre. Si vous travaillez avec de nombreux collecteurs, les aider à se regrouper facilite formation, équipement et prix équitables.", pt:"A OIT sugere que cooperativas e outras organizações da economia social e solidária podem ajudar os trabalhadores informais a melhorar segurança, competências e rendimentos, e a ter mais voz. Se trabalha com muitos coletores independentes, ajudá-los a organizar-se facilita a formação, o equipamento e preços justos."},
 rules:{src:["un_basel","un_ban","au_bamako","un_stock","un_mina"], en:"Five international agreements matter most for e-waste: the Basel Convention (control of cross-border waste movements, including e-waste), its Ban Amendment (bans hazardous waste exports from OECD and EU countries to others), the Bamako Convention (bans hazardous waste imports into Africa), the Stockholm Convention (persistent pollutants such as some flame retardants in plastics) and the Minamata Convention (mercury, including in lamps). The Policy library shows which apply in your country.", fr:"Cinq accords internationaux comptent le plus : la Convention de Bâle (contrôle des mouvements transfrontières, e-déchets compris), son Amendement d’interdiction (interdit les exportations de déchets dangereux des pays OCDE et UE vers les autres), la Convention de Bamako (interdit l’importation de déchets dangereux en Afrique), la Convention de Stockholm (polluants persistants, dont certains retardateurs de flamme des plastiques) et la Convention de Minamata (mercure, y compris dans les lampes). La bibliothèque des textes indique ceux qui s’appliquent chez vous.", pt:"Cinco acordos internacionais são os mais importantes: a Convenção de Basileia (controlo dos movimentos transfronteiriços, incluindo resíduos eletrónicos), a sua Emenda de Proibição (proíbe exportações de resíduos perigosos de países da OCDE e UE para outros), a Convenção de Bamako (proíbe importações de resíduos perigosos para África), a Convenção de Estocolmo (poluentes persistentes, como alguns retardadores de chama em plásticos) e a Convenção de Minamata (mercúrio, incluindo em lâmpadas). A biblioteca de legislação mostra quais se aplicam no seu país."},
 transport:{src:["un_basel","useepa_basel"], en:"Since 1 January 2025, the Basel e-waste amendments require prior informed consent for transboundary movements of e-waste, whether hazardous or not, between parties that are bound by them. All 19 ROGEAP countries are parties to the Basel Convention, so exports, imports and transit of e-waste between them need the procedure.", fr:"Depuis le 1er janvier 2025, les amendements « e-déchets » de Bâle exigent un consentement préalable pour tout mouvement transfrontière d’e-déchets, dangereux ou non, entre parties liées. Les 19 pays du ROGEAP étant parties à Bâle, exportations, importations et transits d’e-déchets entre eux suivent cette procédure.", pt:"Desde 1 de janeiro de 2025, as emendas de Basileia sobre resíduos eletrónicos exigem consentimento prévio para movimentos transfronteiriços de resíduos eletrónicos, perigosos ou não, entre partes vinculadas. Os 19 países do ROGEAP são partes de Basileia, por isso exportações, importações e trânsitos entre eles seguem o procedimento."},
 lamps:{src:["un_mina"], en:"The Minamata Convention restricts mercury-added products, and amendments adopted by its parties phase out more types of fluorescent lamps for general lighting. Expect fewer new fluorescent lamps on the market and plan safe collection for the old stock still in use.", fr:"La Convention de Minamata restreint les produits contenant du mercure, et des amendements adoptés par les parties éliminent progressivement d’autres types de lampes fluorescentes d’éclairage général. Attendez-vous à moins de lampes neuves et prévoyez une collecte sûre du parc existant.", pt:"A Convenção de Minamata restringe produtos com mercúrio, e emendas adotadas pelas partes eliminam gradualmente mais tipos de lâmpadas fluorescentes de iluminação geral. Espere menos lâmpadas novas no mercado e planeie a recolha segura das que ainda estão em uso."},
 materials:{src:["un_stock","who_child"], en:"Some plastics in older electronics contain brominated flame retardants listed under the Stockholm Convention, such as certain PBDEs and HBCDD. Keep casings that may contain them separate, do not mix them into ordinary plastic recycling, and never burn them.", fr:"Certains plastiques d’appareils anciens contiennent des retardateurs de flamme bromés inscrits à la Convention de Stockholm, comme certains PBDE et le HBCDD. Gardez à part les boîtiers concernés, ne les mélangez pas au recyclage ordinaire et ne les brûlez jamais.", pt:"Alguns plásticos de aparelhos antigos contêm retardadores de chama bromados listados na Convenção de Estocolmo, como certos PBDE e o HBCDD. Separe as caixas que os possam conter, não as misture na reciclagem comum e nunca as queime."},
 batteries:{src:["un_basel","un_dg"], en:"Waste batteries are covered by the Basel Convention when they are hazardous, and lead-acid batteries have long been listed as hazardous waste. Before any cross-border shipment, check the Basel procedure with your competent authority as well as the dangerous-goods transport rules.", fr:"Les batteries usagées relèvent de la Convention de Bâle lorsqu’elles sont dangereuses, et les batteries plomb-acide figurent depuis longtemps parmi les déchets dangereux. Avant tout envoi transfrontière, vérifiez la procédure de Bâle auprès de l’autorité compétente et les règles de transport des marchandises dangereuses.", pt:"As baterias usadas estão abrangidas pela Convenção de Basileia quando são perigosas, e as de chumbo-ácido há muito que constam como resíduos perigosos. Antes de qualquer envio transfronteiriço, confirme o procedimento de Basileia com a autoridade competente e as regras de transporte de mercadorias perigosas."},
 ppe:{src:["ilo_global","who_ew"], en:"Occupational safety and health is central to decent work in e-waste. Simple measures such as gloves, masks, washing facilities, separate eating areas and regular training reduce exposure significantly and are usually expected by partners and funders.", fr:"La sécurité et la santé au travail sont au cœur d’un travail décent dans les e-déchets. Des mesures simples (gants, masques, lavage, espace repas séparé, formation régulière) réduisent fortement l’exposition et sont généralement attendues par partenaires et bailleurs.", pt:"A segurança e saúde no trabalho são centrais para o trabalho digno nos resíduos eletrónicos. Medidas simples (luvas, máscaras, lavagem, zona de refeições separada, formação regular) reduzem muito a exposição e são normalmente exigidas por parceiros e financiadores."}
};
GUIDES.forEach(g => { const m = GUIDE_MORE[g.k]; if (!m) return; ["en","fr","pt"].forEach(l => { g[l].d = (g[l].d || []).concat(m[l]); }); g.more = m.src; g.src = Array.from(new Set((g.src || []).concat(m.src))); });
/* add the treaty instruments to the policy library as regional entries (once) */
POLICIES_EXTRA.push(P("Regional","Stockholm Convention on Persistent Organic Pollutants (2001)","treaty","hazardous",2001,"force","Restricts persistent pollutants, including some brominated flame retardants found in plastics from older electronics.","Restreint les polluants persistants, dont certains retardateurs de flamme bromés présents dans les plastiques d’appareils anciens.","Restringe poluentes persistentes, incluindo alguns retardadores de chama bromados em plásticos de aparelhos antigos.",["un_stock"]),
  P("Regional","Minamata Convention on Mercury (2013)","treaty","hazardous",2013,"force","Controls mercury, including mercury-added products such as many fluorescent lamps.","Encadre le mercure, y compris les produits qui en contiennent comme de nombreuses lampes fluorescentes.","Controla o mercúrio, incluindo produtos com mercúrio como muitas lâmpadas fluorescentes.",["un_mina"]),
  P("Regional","Basel Ban Amendment (in force 5 December 2019)","treaty","hazardous",2019,"force","Prohibits exports of hazardous waste from OECD and EU countries and Liechtenstein to other countries, for parties that have accepted it.","Interdit l’exportation de déchets dangereux des pays de l’OCDE, de l’UE et du Liechtenstein vers les autres pays, pour les parties qui l’ont accepté.","Proíbe exportações de resíduos perigosos de países da OCDE, da UE e do Listenstaine para outros países, para as partes que a aceitaram.",["un_ban"]));
POLICIES.length = 0; buildPolicies().forEach(p => POLICIES.push(p));
Object.keys(COUNTRIES).forEach(cn => COUNTRIES[cn].laws.forEach(l => { const p = POLICIES.find(x => x.country === cn && x.n === l.n); if (p && l.conf) p.conf = l.conf; }));
POLICIES.forEach(p => { p.conf = p.conf || confOf(p); });
/* ===== v15: sector events and news feeds (verified 10 December 2026; refreshed through the admin importer) ===== */
const FEED_SEED_AT = "2026-12-10";
const FEED_SOURCES = [
 {id:"gogla", n:"GOGLA", kinds:["events","news"], tags:["ogs"], url:"https://gogla.org/", events:"https://gogla.org/", news:"https://newsroom.gogla.org/"},
 {id:"amp", n:"Africa Minigrids Program (UNDP/GEF)", kinds:["events"], tags:["ogs"], url:"https://africaminigrids.org/", events:"https://africaminigrids.org/events/"},
 {id:"ssla", n:"Solar & Storage Live Africa (Terrapinn)", kinds:["events"], tags:["ogs","batteries"], url:"https://www.terrapinn.com/", events:"https://www.terrapinn.com/"},
 {id:"enlit", n:"Enlit Africa (Vuka Group)", kinds:["events"], tags:["ogs","policy","batteries"], url:"https://www.enlit-africa.com/", events:"https://www.enlit-africa.com/"},
 {id:"eera", n:"EERA – European Electronics Recyclers Association", kinds:["events"], tags:["ewaste","recycling"], url:"https://www.eera-recyclers.com/", events:"https://www.eera-recyclers.com/events", ics:true},
 {id:"weeeforum", n:"WEEE Forum", kinds:["events","news"], tags:["ewaste","recycling"], url:"https://www.weee-forum.org/"},
 {id:"itu", n:"ITU Environment (e-waste)", kinds:["events","news"], tags:["ewaste","policy"], url:"https://www.itu.int/en/ITU-D/Environment/Pages/default.aspx", events:"https://www.itu.int/en/ITU-D/Environment/Pages/Events/List.aspx"},
 {id:"ewwe", n:"E-Waste World Expo (Trans-World Events)", kinds:["events"], tags:["ewaste","recycling","batteries"], url:"https://ewaste-expo.com/", events:"https://ewaste-expo.com/"},
 {id:"gen", n:"Geneva Environment Network (BRS Conventions, E-Waste Day)", kinds:["events","news"], tags:["policy","ewaste"], url:"https://www.genevaenvironmentnetwork.org/", events:"https://www.genevaenvironmentnetwork.org/events/"},
 {id:"nesrea", n:"NESREA / FAOLEX", kinds:["news"], tags:["ewaste","policy","batteries"], url:"https://nesrea.gov.ng/"},
 {id:"enn", n:"Energy News Network", kinds:["news"], tags:["ogs"], url:"https://energy-news-network.com/", news:"https://energy-news-network.com/industry-news/"},
 {id:"chn", n:"Climate Home News (via Now.Solar)", kinds:["news"], tags:["ogs","ewaste","policy"], url:"https://now.solar/"},
 {id:"renewafrica", n:"RenewAfrica.biz", kinds:["news"], tags:["ogs"], url:"https://renewafrica.biz/"},
 {id:"wastetrade", n:"WasteTrade", kinds:["news"], tags:["recycling","policy"], url:"https://www.wastetrade.com/"},
 {id:"nnepie", n:"NNEPIE", kinds:["news"], tags:["ogs","policy"], url:"https://www.nnepie.com/"}
];
const FE = (id, src, title, start, end, city, country, url, tags, region, en, fr, pt, extra) => Object.assign({id, kind:"event", src, title, start, end: end || start, city, country, url, tags, region, d:{en, fr, pt}}, extra || {});
const NW = (id, src, date, url, tags, region, title, summary) => ({id, kind:"news", src, date, url, tags, region, title, summary});
const FEED_SEED = [
 FE("gogsfe26","gogla","Global Off-Grid Solar Forum & Expo 2026","2026-10-27","2026-10-29","Kigali","Rwanda","https://members.gogla.org/event/global-off-grid-solar-forum-expo-2026/",["ogs"],"africa",
  "9th edition, organised by GOGLA, World Bank ESMAP and the Government of Rwanda: convened over 1,200 participants from 75 countries and launched the Off-Grid Solar Market Trends Report 2026 alongside Mission 300 discussions.","9e édition, organisée par GOGLA, l’ESMAP de la Banque mondiale et le Rwanda : plus de 1 200 participants de 75 pays et lancement du rapport Off-Grid Solar Market Trends 2026 autour de Mission 300.","9.ª edição, organizada pela GOGLA, ESMAP do Banco Mundial e Governo do Ruanda: reuniu mais de 1 200 participantes de 75 países e lançou o relatório Off-Grid Solar Market Trends 2026 em torno da Missão 300."),
 FE("oseas26","amp","Open Source in Energy Access Symposium (OSEAS) 2026","2026-10-26","2026-10-27","Kigali","Rwanda","https://africaminigrids.org/events/open-source-in-energy-access-symposium-oseas-2026/",["ogs"],"africa","Symposium on open-source tools for energy access, held alongside the off-grid solar forum.","Symposium sur les outils libres pour l’accès à l’énergie, en marge du forum solaire hors réseau.","Simpósio sobre ferramentas abertas para o acesso à energia, junto ao fórum solar fora da rede."),
 FE("escrap26","eera","E-Scrap Conference 2026","2026-10-26","2026-10-28","New Orleans","United States","https://www.eera-recyclers.com/events/event-three-mz467-9slf2-zjnms-a4shc",["ewaste","recycling"],"global","Annual gathering of the electronics recycling and IT asset disposition (ITAD) industry.","Rencontre annuelle du recyclage électronique et de la gestion des actifs informatiques (ITAD).","Encontro anual da reciclagem eletrónica e da gestão de ativos informáticos (ITAD).",{ics:"https://www.eera-recyclers.com/events/event-three-mz467-9slf2-zjnms-a4shc?format=ical"}),
 FE("ecomondo26","eera","ECOMONDO 2026","2026-11-03","2026-11-06","Rimini","Italy","https://www.eera-recyclers.com/events/event-one-rg2bh-mx2wm-3ea3j-3hk84",["recycling"],"global","Trade fair for the green and circular economy, with workshops and panels.","Salon de l’économie verte et circulaire, avec ateliers et tables rondes.","Feira da economia verde e circular, com oficinas e painéis.",{ics:"https://www.eera-recyclers.com/events/event-one-rg2bh-mx2wm-3ea3j-3hk84?format=ical"}),
 FE("cop31","amp","UNFCCC COP 31","2026-11-09","2026-11-20","Antalya","Türkiye","https://africaminigrids.org/events/unfccc-cop31-2026/",["policy","ogs"],"global","UN climate change conference featuring energy access and Mission 300 discussions in side events.","Conférence des Nations Unies sur le climat avec des sessions parallèles sur l’accès à l’énergie et Mission 300.","Conferência das Nações Unidas sobre o clima com sessões paralelas sobre acesso à energia e Missão 300."),
 FE("wrfasia26","eera","World Reuse & Recycling Forum Asia 2026","2026-11-30","2026-12-03","Shanghai","China","https://www.eera-recyclers.com/events/event-five-fknp5-ych4h-3gh48-wpwgz-xyteb",["ewaste","batteries","recycling"],"global","WEEE and battery recycling, resource recovery and regulation in the Asia-Pacific region.","Recyclage des DEEE et des batteries, récupération des ressources et réglementation en Asie-Pacifique.","Reciclagem de REEE e baterias, recuperação de recursos e regulação na Ásia-Pacífico.",{ics:"https://www.eera-recyclers.com/events/event-five-fknp5-ych4h-3gh48-wpwgz-xyteb?format=ical"}),
 FE("care26","eera","Going Green – CARE INNOVATION 2026","2026-12-01","2026-12-03","Vienna","Austria","https://www.eera-recyclers.com/events/event-four-d2wwk-ea5hc-7a86w-kyejw",["ewaste","recycling"],"global","Symposium on eco-design, reverse logistics, refurbishment, reuse and recycling of electronics.","Symposium sur l’écoconception, la logistique inverse, le reconditionnement, le réemploi et le recyclage.","Simpósio sobre ecodesign, logística inversa, recondicionamento, reutilização e reciclagem.",{ics:"https://www.eera-recyclers.com/events/event-four-d2wwk-ea5hc-7a86w-kyejw?format=ical"}),
 FE("ierc27","eera","International Electronics Recycling Congress (IERC) 2027","2027-01-20","2027-01-22","Valencia","Spain","https://www.eera-recyclers.com/events/event-five-fknp5-ych4h-3gh48-wpwgz",["ewaste","recycling"],"global","25th edition of the leading congress on electronics reuse, repair, refurbishment and recycling.","25e édition du grand congrès sur le réemploi, la réparation, le reconditionnement et le recyclage de l’électronique.","25.ª edição do principal congresso sobre reutilização, reparação, recondicionamento e reciclagem de eletrónica.",{ics:"https://www.eera-recyclers.com/events/event-five-fknp5-ych4h-3gh48-wpwgz?format=ical"}),
 FE("ssla27","ssla","Solar & Storage Live Africa 2027","2027-03-16","2027-03-18","Johannesburg","South Africa","https://www.terrapinn.com/",["ogs","batteries"],"africa","Major African exhibition and conference for solar PV, off-grid systems and battery storage technologies, at Gallagher Convention Centre.","Grand salon et conférence africains sur le solaire photovoltaïque, les systèmes hors réseau et le stockage par batteries, au Gallagher Convention Centre.","Grande feira e conferência africana de energia solar, sistemas fora da rede e armazenamento em baterias, no Gallagher Convention Centre."),
 FE("brscops27","gen","2027 Meetings of the BRS Conventions COPs (Basel COP-18, Rotterdam COP-13, Stockholm COP-13)","2027-04-19","2027-04-30","Panama City","Panama","https://www.genevaenvironmentnetwork.org/events/briefing-on-the-2027-meetings-of-the-conferences-of-the-parties-to-the-basel-rotterdam-and-stockholm-conventions/",["policy","ewaste"],"global","Back-to-back conferences of the Parties to the Basel, Rotterdam and Stockholm conventions at the Panama Convention Centre. Observer pre-registration closes 11 December 2026; onsite badge collection opens 18 April 2027.","Conférences des Parties aux conventions de Bâle, Rotterdam et Stockholm au Panama Convention Centre. Préinscription des observateurs jusqu’au 11 décembre 2026 ; retrait des badges sur place dès le 18 avril 2027.","Conferências das Partes das convenções de Basileia, Roterdão e Estocolmo no Panama Convention Centre. Pré-registo de observadores até 11 de dezembro de 2026; acreditação presencial a partir de 18 de abril de 2027."),
 FE("itad27","eera","ITAD Europe 2027","2027-04-21","2027-04-22","Nice","France","https://www.eera-recyclers.com/events/itad-europe-2027",["ewaste"],"global","IT asset disposition, refurbishment and electronics recycling professionals.","Professionnels de la gestion des actifs informatiques, du reconditionnement et du recyclage électronique.","Profissionais de gestão de ativos informáticos, recondicionamento e reciclagem eletrónica.",{ics:"https://www.eera-recyclers.com/events/itad-europe-2027?format=ical"}),
 FE("enlit27","enlit","Enlit Africa 2027","2027-05-11","2027-05-13","Cape Town","South Africa","https://www.enlit-africa.com/",["ogs","policy","batteries"],"africa","Continental gathering on power, distributed renewable energy, energy storage and utility transition across Africa, at Cape Town International Convention Centre.","Rencontre continentale sur l’énergie, les renouvelables décentralisés, le stockage et la transition électrique en Afrique, au CTICC du Cap.","Encontro continental sobre energia, renováveis descentralizadas, armazenamento e transição elétrica em África, no CTICC na Cidade do Cabo."),
 FE("ewwe27","ewwe","E-Waste World Expo 2027","2027-05-12","2027-05-13","Frankfurt","Germany","https://ewaste-expo.com/",["ewaste","batteries","recycling"],"global","Major commercial expo on e-waste, battery and metal recycling and ITAD, organised by Trans-World Events, with free entry to four co-located shows.","Grand salon commercial sur les e-déchets, le recyclage des batteries et métaux et l’ITAD, organisé par Trans-World Events ; entrée gratuite à quatre salons associés.","Grande feira comercial sobre resíduos eletrónicos, reciclagem de baterias e metais e ITAD, organizada pela Trans-World Events; entrada gratuita em quatro feiras associadas.",{ics:"https://www.eera-recyclers.com/events/e-waste-world-expo-2027?format=ical"}),
 FE("prse27","eera","Plastics Recycling Show Europe 2027","2027-06-29","2027-06-30","Amsterdam","Netherlands","https://www.eera-recyclers.com/events/event-five-fknp5-ych4h-3gh48-wpwgz-yfam5",["recycling"],"global","Exhibition and conference on plastics recycling, relevant for plastic fractions from e-waste.","Salon et conférence sur le recyclage des plastiques, utile pour les fractions plastiques des e-déchets.","Feira e conferência sobre reciclagem de plásticos, útil para frações plásticas dos resíduos eletrónicos.",{ics:"https://www.eera-recyclers.com/events/event-five-fknp5-ych4h-3gh48-wpwgz-yfam5?format=ical"}),
 FE("icbr27","eera","ICBR 2027 – International Congress for Battery Recycling","2027-09-08","2027-09-10","Basel","Switzerland","https://www.eera-recyclers.com/events/icbr2027-32nd-international-congress-for-battery-recycling",["batteries","recycling"],"global","Battery recycling technologies, regulation and resource recovery.","Technologies, réglementation et récupération des ressources dans le recyclage des batteries.","Tecnologias, regulação e recuperação de recursos na reciclagem de baterias.",{ics:"https://www.eera-recyclers.com/events/icbr2027-32nd-international-congress-for-battery-recycling?format=ical"}),
 FE("ewday27","weeeforum","International E-Waste Day 2027","2027-10-14","2027-10-14","Worldwide","","https://www.weee-forum.org/",["ewaste","recycling"],"global","Annual global awareness campaign coordinated by the WEEE Forum to boost responsible collection, repair and recycling of electronics.","Campagne mondiale annuelle coordonnée par le WEEE Forum pour promouvoir la collecte, la réparation et le recyclage responsables des équipements électroniques.","Campanha mundial anual coordenada pelo WEEE Forum para promover a recolha, reparação e reciclagem responsáveis de equipamentos eletrónicos."),
 FE("aiewc26","itu","Africa International E-waste Conference","2026-10-15","2026-10-16","Kwale","Kenya","https://africaewasteconference.co.ke/programme/",["ewaste","policy"],"africa","Included ITU presentations on regional harmonisation of e-waste EPR and circularity in the ICT sector.","Avec des présentations de l’UIT sur l’harmonisation régionale de la REP et la circularité dans les TIC.","Com apresentações da UIT sobre harmonização regional da RAP e circularidade nas TIC."),
 FE("wastecon26","itu","WasteCon 2026","2026-10-21","2026-10-21","Johannesburg","South Africa","https://www.iwmsa.co.za/wastecon-20261/wastecon-2026-overview",["ewaste","policy"],"africa","Waste conference with a panel on how producers can take responsibility for WEEE in Africa without an EPR law.","Conférence avec un panel sur la façon dont les producteurs peuvent assumer les DEEE en Afrique sans loi REP.","Conferência com um painel sobre como os produtores podem assumir os REEE em África sem lei de RAP."),
 FE("ewday26","gen","International E-Waste Day 2026: “Fast Tech – Don’t bin it, bring it!”","2026-10-14","2026-10-14","Worldwide","","https://www.genevaenvironmentnetwork.org/events/international-e-waste-day-2026/",["ewaste"],"global","Annual awareness day by the WEEE Forum, this year on small, cheap electronics such as cables, earbuds and chargers.","Journée annuelle du WEEE Forum, cette année sur les petits appareils bon marché : câbles, écouteurs, chargeurs.","Dia anual do WEEE Forum, este ano dedicado a pequenos aparelhos baratos: cabos, auriculares, carregadores."),
 FE("itung26","itu","Co-design workshop: postal service-led e-waste reverse logistics pilot in Nigeria","2026-09-22","2026-09-23","Abuja","Nigeria","https://www.itu.int/en/ITU-D/Environment/Pages/Events/2026/Nigeria-reverse-logistic-workshop.aspx",["ewaste","policy"],"rogeap","ITU workshop to co-design and validate a pilot using the postal network to collect e-waste in Nigeria.","Atelier de l’UIT pour concevoir et valider un pilote de collecte des e-déchets via le réseau postal au Nigeria.","Oficina da UIT para conceber e validar um piloto de recolha de resíduos através da rede postal na Nigéria."),
 FE("weeeforum26","eera","WEEE Forum Conference 2026","2026-09-17","2026-09-18","Dublin","Ireland","https://www.eera-recyclers.com/events/event-two-w7zrh-s4xbg-nypkl-hf2zl",["ewaste","policy"],"global","Producer responsibility organisations, policy makers and industry on collection targets, raw materials and the circular transition.","Éco-organismes, décideurs et industrie sur les objectifs de collecte, les matières premières et la transition circulaire.","Organizações de responsabilidade do produtor, decisores e indústria sobre metas de recolha, matérias-primas e transição circular.",{ics:"https://www.eera-recyclers.com/events/event-two-w7zrh-s4xbg-nypkl-hf2zl?format=ical"}),
 NW("n_ng_bat_reg","nesrea","2026-11-15","https://faolex.fao.org/docs/pdf/nig231729.pdf",["ewaste","policy","batteries"],"rogeap",
  {en:"Nigeria’s Battery Control Regulations reinforce EPR for solar storage and electronics", fr:"Le règlement nigérian sur les batteries renforce la REP pour le stockage solaire et l’électronique", pt:"O regulamento nigeriano de baterias reforça a RAP no armazenamento solar e eletrónica"},
  {en:"Alongside ECOWAS’s regional BESS directive, Nigeria’s National Environmental (Battery Control) Regulations (S.I. 11 of 2024) require importers, distributors and solar project operators to join producer responsibility schemes and route spent lead-acid and lithium-ion batteries to licensed recyclers.", fr:"Aux côtés de la directive régionale CEDEAO sur le stockage par batteries, le règlement nigérian sur le contrôle des batteries (S.I. 11 de 2024) oblige importateurs, distributeurs et opérateurs solaires à adhérer à la REP et orienter les batteries plomb et lithium usagées vers des recycleurs agréés.", pt:"A par da diretiva regional da CEDEAO sobre armazenamento em baterias, o regulamento nigeriano de controlo de baterias (S.I. 11 de 2024) obriga importadores, distribuidores e operadores solares a aderir a esquemas de RAP e encaminhar baterias usadas para recicladores licenciados."}),
 NW("n_gogla_trends26","gogla","2026-10-29","https://gogla.org/",["ogs","policy"],"africa",
  {en:"Off-Grid Solar Market Trends Report 2026 launched at Kigali Forum: 149 million users worldwide", fr:"Rapport Off-Grid Solar Market Trends 2026 lancé à Kigali : 149 millions d’utilisateurs dans le monde", pt:"Relatório Off-Grid Solar Market Trends 2026 lançado em Kigali: 149 milhões de utilizadores no mundo"},
  {en:"Unveiled at the 9th Global Off-Grid Solar Forum & Expo in Kigali (1,200+ participants from 75 countries), the GOGLA/ESMAP report finds off-grid solar use rose 26% over two years to 149 million people, while remaining the least-cost electrification route for 398 million more under Mission 300.", fr:"Présenté au 9e Forum mondial du solaire hors réseau à Kigali (plus de 1 200 participants de 75 pays), le rapport GOGLA/ESMAP montre une hausse de 26 % en deux ans à 149 millions d’utilisateurs, tout en restant la voie la moins coûteuse pour 398 millions d’autres personnes.", pt:"Apresentado no 9.º Fórum Mundial Solar Fora da Rede em Kigali (mais de 1 200 participantes de 75 países), o relatório GOGLA/ESMAP indica um aumento de 26% em dois anos para 149 milhões de utilizadores, continuando a ser a via menos dispendiosa para mais 398 milhões de pessoas."}),
 NW("n_ecowas_bess","chn","2026-10-27","https://now.solar/2026/10/27/african-governments-strengthen-waste-rules-as-solar-and-battery-use-surges-climate-home-news/",["ewaste","ogs","policy","batteries"],"rogeap",
  {en:"ECOWAS adopts battery storage framework; Nigeria prepares producer responsibility for renewable energy equipment", fr:"La CEDEAO adopte un cadre pour le stockage par batteries ; le Nigeria prépare la responsabilité des producteurs pour les équipements renouvelables", pt:"A CEDEAO adota quadro para armazenamento em baterias; a Nigéria prepara a responsabilidade do produtor para equipamentos renováveis"},
  {en:"ECOWAS energy ministers adopted a regional framework on battery energy storage that covers safe management, dismantling, reuse, recycling and disposal of batteries. NESREA says a planned Nigerian policy will make producers, distributors and importers of renewable energy technologies responsible for products until end of life.", fr:"Les ministres de l’énergie de la CEDEAO ont adopté un cadre régional sur le stockage par batteries couvrant gestion sûre, démantèlement, réemploi, recyclage et élimination. Selon la NESREA, une politique nigériane rendra producteurs, distributeurs et importateurs responsables des équipements renouvelables jusqu’à leur fin de vie.", pt:"Os ministros da energia da CEDEAO adotaram um quadro regional sobre armazenamento em baterias que abrange gestão segura, desmontagem, reutilização, reciclagem e eliminação. A NESREA diz que uma política nigeriana tornará produtores, distribuidores e importadores responsáveis pelos equipamentos renováveis até ao fim de vida."}),
 NW("n_ewday","gen","2026-10-14","https://www.genevaenvironmentnetwork.org/events/international-e-waste-day-2026/",["ewaste"],"global",
  {en:"International E-Waste Day 2026 targets “fast tech”", fr:"La Journée internationale des e-déchets 2026 vise la « fast tech »", pt:"O Dia Internacional dos Resíduos Eletrónicos 2026 foca a “fast tech”"},
  {en:"The ninth edition focused on small, inexpensive electronics that are easily thrown away. The WEEE Forum asked people to return them to collection points and asked regulators to make online sellers register as producers.", fr:"La 9e édition portait sur les petits appareils bon marché, vite jetés. Le WEEE Forum appelle à les rapporter aux points de collecte et à obliger les vendeurs en ligne à s’enregistrer comme producteurs.", pt:"A 9.ª edição centrou-se em pequenos aparelhos baratos, facilmente deitados fora. O WEEE Forum pediu que sejam devolvidos aos pontos de recolha e que os vendedores online se registem como produtores."}),
 NW("n_enn_banks","enn","2026-10-13","https://energy-news-network.com/industry-news/off-grid-solar-investment-africa-gogla-laura-fortes/",["ogs"],"africa",
  {en:"Off-grid solar’s performance data is bringing in local banks", fr:"Les données de performance du solaire hors réseau attirent les banques locales", pt:"Os dados de desempenho do solar fora da rede atraem bancos locais"},
  {en:"GOGLA says eighteen new investors, including local banks, entered the sector in 2025 thanks to years of standardised performance data. Investment in locally owned operators, however, fell sharply over two years.", fr:"Selon GOGLA, dix-huit nouveaux investisseurs, dont des banques locales, sont entrés dans le secteur en 2025 grâce à des années de données standardisées. L’investissement dans les opérateurs locaux a toutefois fortement baissé en deux ans.", pt:"Segundo a GOGLA, dezoito novos investidores, incluindo bancos locais, entraram no setor em 2025 graças a anos de dados padronizados. O investimento em operadores locais caiu, porém, fortemente em dois anos."}),
 NW("n_nigeria_plastic","wastetrade","2026-10-14","https://www.wastetrade.com/news/Nigeria-plastic-recycling-revolution",["recycling","policy"],"rogeap",
  {en:"Nigeria’s new plastic waste regulations and PET recycling investment", fr:"Nouveau règlement nigérian sur les déchets plastiques et investissements dans le recyclage du PET", pt:"Novo regulamento nigeriano sobre resíduos plásticos e investimento na reciclagem de PET"},
  {en:"Nigeria’s Plastic Waste Control Regulations 2026 are listed by NESREA alongside the country’s developing EPR framework, and IFC financing has been announced for PET recycling plants in Nigeria and Ghana.", fr:"Le règlement nigérian 2026 sur le contrôle des déchets plastiques figure sur le site de la NESREA avec le cadre REP en préparation ; l’IFC a annoncé un financement d’usines de recyclage du PET au Nigeria et au Ghana.", pt:"O regulamento nigeriano de 2026 sobre resíduos plásticos consta no site da NESREA a par do quadro de RAP em preparação; a IFC anunciou financiamento para fábricas de reciclagem de PET na Nigéria e no Gana."}),
 NW("n_gogsfe","gogla","2026-09-17","https://newsroom.gogla.org/270885-global-off-grid-solar-leaders-to-gather-in-rwanda-with-the-aim-to-scale-investment-innovation-and-energy-access/",["ogs"],"africa",
  {en:"Off-grid solar leaders gather in Kigali for the 9th Global Off-Grid Solar Forum", fr:"Les acteurs du solaire hors réseau se réunissent à Kigali pour le 9e forum mondial", pt:"Líderes do solar fora da rede reúnem-se em Kigali para o 9.º fórum mundial"},
  {en:"GOGLA and ESMAP, hosted by the Government of Rwanda, bring investors, ministers and companies together to scale investment, innovation and energy access.", fr:"GOGLA et l’ESMAP, accueillis par le Rwanda, réunissent investisseurs, ministres et entreprises pour accroître investissements, innovation et accès à l’énergie.", pt:"A GOGLA e o ESMAP, acolhidos pelo Ruanda, reúnem investidores, ministros e empresas para aumentar o investimento, a inovação e o acesso à energia."}),
 NW("n_isa","gogla","2026-08-26","https://newsroom.gogla.org/",["ogs","policy"],"global",
  {en:"GOGLA and the International Solar Alliance renew their cooperation", fr:"GOGLA et l’Alliance solaire internationale renouvellent leur coopération", pt:"A GOGLA e a Aliança Solar Internacional renovam a cooperação"},
  {en:"A renewed memorandum covers standards, market intelligence, policy and mobilising private capital for off-grid solar.", fr:"Le protocole renouvelé couvre normes, connaissance du marché, politiques et mobilisation de capitaux privés.", pt:"O memorando renovado abrange normas, informação de mercado, políticas e mobilização de capital privado."}),
 NW("n_invest","renewafrica","2026-07-10","https://renewafrica.biz/news/solar/off-grid-solar-investment-surges-to-315-million-gogla-report/",["ogs"],"africa",
  {en:"Off-grid solar investment reached $315 million in 2025, with Nigeria the stand-out market", fr:"L’investissement dans le solaire hors réseau a atteint 315 millions de dollars en 2025, le Nigeria en tête", pt:"O investimento no solar fora da rede atingiu 315 milhões de dólares em 2025, com a Nigéria em destaque"},
  {en:"GOGLA’s 2025 Investment Data Report shows a small rise in investment but fewer companies funded, with capital concentrating on established operators. Nigeria accounted for $114 million.", fr:"Le rapport 2025 de GOGLA montre une légère hausse mais moins d’entreprises financées, les capitaux se concentrant sur les opérateurs établis. Le Nigeria représente 114 millions de dollars.", pt:"O relatório de 2025 da GOGLA mostra uma ligeira subida, mas menos empresas financiadas, com o capital concentrado em operadores estabelecidos. A Nigéria representou 114 milhões de dólares."}),
 NW("n_market","gogla","2026-06","https://gogla.org/wp-content/uploads/2026/06/GOGLA_Global-Off-Grid-Solar-Market-Report_2026_DEF3.pdf",["ogs"],"rogeap",
  {en:"GOGLA market report: Nigeria dominates West African solar kit sales", fr:"Rapport de marché GOGLA : le Nigeria domine les ventes de kits solaires en Afrique de l’Ouest", pt:"Relatório de mercado da GOGLA: a Nigéria domina as vendas de kits solares na África Ocidental"},
  {en:"Nigeria represented 78% of West African sales of solar energy kits, with over 1.1 million units sold in 2025. More products sold today means more batteries and electronics reaching end of life in the coming years.", fr:"Le Nigeria représente 78 % des ventes de kits solaires en Afrique de l’Ouest, avec plus de 1,1 million d’unités vendues en 2025. Plus de ventes aujourd’hui signifie plus de batteries et d’appareils en fin de vie demain.", pt:"A Nigéria representou 78% das vendas de kits solares na África Ocidental, com mais de 1,1 milhões de unidades vendidas em 2025. Mais vendas hoje significam mais baterias e aparelhos em fim de vida nos próximos anos."}),
 NW("n_rea_rogeap","nnepie","2026-05","https://www.nnepie.com/nigerias-off-grid-solar-moment-the-2-5-billion-market-the-policy-reset-and-what-smart-investors-are-watching-in-mid-2026/",["ogs","policy"],"rogeap",
  {en:"Nigeria: new mini-grid regulations and an ECOWAS ROGEAP grant to the REA", fr:"Nigeria : nouveau règlement mini-réseaux et subvention ROGEAP de la CEDEAO à la REA", pt:"Nigéria: novas regras para mini-redes e subvenção ROGEAP da CEDEAO à REA"},
  {en:"NERC released updated mini-grid regulations in April 2026, and the Rural Electrification Agency received a grant from the ECOWAS Commission under ROGEAP in February 2026.", fr:"La NERC a publié en avril 2026 un règlement mis à jour sur les mini-réseaux, et la REA a reçu en février 2026 une subvention de la Commission de la CEDEAO au titre du ROGEAP.", pt:"A NERC publicou em abril de 2026 novas regras para mini-redes, e a REA recebeu em fevereiro de 2026 uma subvenção da Comissão da CEDEAO no âmbito do ROGEAP."}),
 NW("n_brs","gen","2026-10-05","https://www.genevaenvironmentnetwork.org/events/briefing-on-the-2027-meetings-of-the-conferences-of-the-parties-to-the-basel-rotterdam-and-stockholm-conventions/",["policy","ewaste"],"global",
  {en:"Road to the 2027 Basel, Rotterdam and Stockholm COPs in Panama", fr:"En route vers les COP 2027 de Bâle, Rotterdam et Stockholm au Panama", pt:"A caminho das COP 2027 de Basileia, Roterdão e Estocolmo no Panamá"},
  {en:"The BRS secretariat briefed Parties on the 19–30 April 2027 meetings in Panama City (BC COP-18, RC COP-13, SC COP-13). Party delegations registered in November 2026; observer registration closes 11 December 2026 and onsite check-in starts 18 April 2027.", fr:"Le secrétariat BRS a informé les Parties sur les réunions du 19 au 30 avril 2027 à Panama (BC COP-18, RC COP-13, SC COP-13). Les délégations nationales se sont inscrites en novembre 2026 ; les observateurs ont jusqu’au 11 décembre 2026.", pt:"O secretariado BRS informou as Partes sobre as reuniões de 19 a 30 de abril de 2027 na Cidade do Panamá (BC COP-18, RC COP-13, SC COP-13). As delegações registaram-se em novembro de 2026; os observadores podem registar-se até 11 de dezembro de 2026."})
];
/* ===== v16: accuracy updates (checked 10 December 2026) ===== */
Object.assign(SOURCES, {
 chn_bess:{org:"Climate Home News (via Now.Solar), 27 Oct 2026",t:"African governments strengthen waste rules as solar and battery use surges",url:"https://now.solar/2026/10/27/african-governments-strengthen-waste-rules-as-solar-and-battery-use-surges-climate-home-news/",kind:"secondary"},
 wt_ng_plastic:{org:"WasteTrade, 14 Oct 2026",t:"Nigeria plastic recycling: Plastic Waste Control Regulations 2026 and EPR",url:"https://www.wastetrade.com/news/Nigeria-plastic-recycling-revolution",kind:"secondary"},
 faolex_ng_bat:{org:"FAOLEX / Federal Republic of Nigeria Official Gazette (2024)",t:"National Environmental (Battery Control) Regulations, 2024 (S.I. No. 11 of 2024)",url:"https://faolex.fao.org/docs/pdf/nig231729.pdf",kind:"official"},
 ewastefund_gh:{org:"Ghana E-Waste Management Fund",t:"Electrical and Electronic Waste Management Fund (Act 917 / Act 1124)",url:"https://ewastefund.gov.gh/",kind:"official"},
 gna_gh_inv:{org:"Ghana News Agency (Oct 2025)",t:"National e-waste collection drive; 2024 National E-Waste Inventory; World Bank-supported hubs; GH-Waste App",url:"https://gna.org.gh/2025/10/ghana-launches-national-e-waste-collection-drive-to-promote-circular-economy/",kind:"secondary"},
 gna_gh_items:{org:"Ghana News Agency (May 2025)",t:"E-waste collection centres in Abossey Okai, Koforidua and Kumasi: accepted items; incentive pilot",url:"https://gna.org.gh/2025/05/ghana-integrating-e-waste-recycling-into-tertiary-education-curriculum/",kind:"secondary"},
 adom_gh:{org:"Adom Online",t:"E-waste incentive collection scheme expands to the Ashanti Region",url:"https://www.adomonline.com/?p=2592726",kind:"secondary"}
});
PTYPES.push("report");
POLICIES_EXTRA.push(
 P("Regional","ECOWAS regional framework on battery energy storage systems (October 2026)","policy","hazardous",2026,"force","Adopted by ECOWAS energy ministers; includes requirements for safe management, dismantling, reuse, recycling and disposal of batteries.","Adopté par les ministres de l’énergie de la CEDEAO ; comprend des exigences de gestion sûre, démantèlement, réemploi, recyclage et élimination des batteries.","Adotado pelos ministros da energia da CEDEAO; inclui requisitos de gestão segura, desmontagem, reutilização, reciclagem e eliminação de baterias.",["chn_bess"]),
 P("Nigeria","National Environmental (Battery Control) Regulations, 2024 (S.I. No. 11 of 2024)","regulation","hazardous",2024,"force","Governs lifecycle management, mandatory EPR take-back, PRO registration and licensed recycling for lead-acid, lithium-ion and portable batteries across solar storage, automotive and electronics sectors.","Encadre le cycle de vie, la reprise REP obligatoire, l’adhésion à un éco-organisme et le recyclage agréé des batteries plomb-acide, lithium-ion et portables dans le solaire, l’automobile et l’électronique.","Regula o ciclo de vida, a retoma RAP obrigatória, o registo numa ORP e a reciclagem licenciada de baterias de chumbo-ácido, iões de lítio e portáteis nos setores solar, automóvel e eletrónico.",["faolex_ng_bat"],{url:"https://faolex.fao.org/docs/pdf/nig231729.pdf"}),
 P("Nigeria","Draft policy on producer responsibility for renewable energy technologies (announced October 2026)","policy","ewaste",2026,"draft","Once approved, producers, distributors and importers of renewable energy technologies would be responsible for products from the beginning to end of life, according to NESREA.","Une fois approuvée, producteurs, distributeurs et importateurs d’équipements renouvelables seraient responsables des produits jusqu’à leur fin de vie, selon la NESREA.","Depois de aprovada, produtores, distribuidores e importadores de tecnologias renováveis seriam responsáveis pelos produtos até ao fim de vida, segundo a NESREA.",["chn_bess"]),
 P("Nigeria","National Environmental (Plastic Waste Control) Regulations, 2026","regulation","waste",2026,"force","Plastic waste regulations listed by NESREA alongside the country’s developing EPR framework.","Règlement sur les déchets plastiques publié par la NESREA, aux côtés du cadre REP en préparation.","Regulamento sobre resíduos plásticos publicado pela NESREA, a par do quadro de RAP em preparação.",["wt_ng_plastic"]),
 P("Ghana","National E-Waste Inventory Report 2024 (EPA)","report","ewaste",2024,"force","Estimates that Ghana generated about 650,000 tonnes of e-waste in 2023, about 19 kg per person, nearly four times the 2009 level.","Estime que le Ghana a produit environ 650 000 tonnes d’e-déchets en 2023, soit environ 19 kg par habitant, près de quatre fois le niveau de 2009.","Estima que o Gana gerou cerca de 650 000 toneladas de resíduos eletrónicos em 2023, cerca de 19 kg por pessoa, quase quatro vezes o nível de 2009.",["gna_gh_inv"])
);
POLICIES.length = 0; buildPolicies().forEach(p => POLICIES.push(p));
Object.keys(COUNTRIES).forEach(cn => COUNTRIES[cn].laws.forEach(l => { const p = POLICIES.find(x => x.country === cn && x.n === l.n); if (p && l.conf) p.conf = l.conf; }));
POLICIES.forEach(p => { p.conf = p.conf || confOf(p); });
(function(){
  const gh = CONTACTS["Ghana"]; if (gh){
    gh.take = (gh.take || []).concat([
      {n:L3("Incentive collection centres (E-Waste Fund)","Centres de collecte incitative (Fonds e-déchets)","Centros de recolha com incentivo (Fundo)"), desc:L3("Incentive-based handover centres in Greater Accra (Abossey Okai), Koforidua and Kumasi (Suame Magazine) compensate collectors for unburned cables, mixed batteries (not car batteries), electronic plastics and CRT televisions under the E-Waste Fund. Confirm current incentive rates and schedules directly with the E-Waste Fund.","Les centres de remise incitative d’Accra (Abossey Okai), Koforidua et Kumasi (Suame Magazine) rémunèrent les collecteurs pour les câbles non brûlés, piles et batteries mélangées (sauf batteries auto), plastiques électroniques et téléviseurs cathodiques via le Fonds e-déchets. Vérifiez les barèmes et horaires actuels auprès du Fonds.","Os centros de entrega com incentivo em Acra (Abossey Okai), Koforidua e Kumasi (Suame Magazine) compensam coletores por cabos não queimados, pilhas e baterias misturadas (exceto de automóvel), plásticos eletrónicos e televisores de tubo no âmbito do Fundo. Confirme as tarifas e horários atuais junto do Fundo."), src:["ewastefund_gh","gna_gh_items","adom_gh"]},
      {n:L3("New regional e-waste hubs (EPA and World Bank)","Nouveaux pôles régionaux (EPA et Banque mondiale)","Novos polos regionais (EPA e Banco Mundial)"), desc:L3("The EPA is establishing collection, dismantling and refurbishment centres in Accra, Koforidua and Tamale as regional hubs for repair, material recovery and safe handling of hazardous parts.","L’EPA met en place des centres de collecte, démantèlement et reconditionnement à Accra, Koforidua et Tamale, pôles régionaux de réparation, récupération et gestion sûre des pièces dangereuses.","A EPA está a criar centros de recolha, desmontagem e recondicionamento em Acra, Koforidua e Tamale, como polos regionais."), src:["gna_gh_inv"]}]);
  }
  const app = PLATFORMS.find(p => p.id === "epa_gh_app"); if (app){ app.n = "GH-Waste App (EPA)"; app.kinds = ["gov","ewaste","pickup"]; app.d = {en:"EPA app for the national e-waste collection drive: drop-off points and a free pickup option for bulky items.", fr:"Application de l’EPA pour la campagne nationale : points de dépôt et enlèvement gratuit des objets volumineux.", pt:"App da EPA para a campanha nacional: pontos de entrega e recolha gratuita de artigos volumosos."}; app.src = app.src.concat("gna_gh_inv"); }
  const gw = ORGS["Ghana"].find(o => /^GIZ \/ Melcom/.test(o.n)); if (gw) gw.src = (gw.src || []).concat("gna_gh_inv");
})();
/* ===== Visual aids: diagrams, flowcharts and charts (all labels translated) ===== */
const DX = {
 en:{fig:"Figure",
  cycle_t:"The 5Rs: keep products and materials in use",cycle:[["Reduce","Buy durable, repairable, good-quality products"],["Reuse","Pass working items to a new user"],["Repair","Fix faults and extend product life"],["Refurbish","Restore, test and resell with a warranty"],["Recycle","Recover materials safely through licensed recyclers"]],cycle_c:"Keep materials in use",
  chain_t:"The e-waste management chain",chain:[["Generation","Households, shops, institutions, solar companies"],["Collection","Collection points, take-back, collection days"],["Storage","Covered, labelled, batteries separated"],["Transport","Packed and documented as dangerous goods"],["Dismantling","Batteries out first, fractions separated"],["Recycling","Licensed recyclers and smelters"],["Residues","Approved disposal for what cannot be recovered"]],
  shs_t:"Parts of a solar home system",shs:[["Solar panel","Generates power; can last many years"],["Charge controller","Protects the battery; may contain the PAYG lock"],["Battery","Stores energy; usually fails first; most hazardous part"],["Appliances","Lamps, phone charger, radio, TV, fan"],["Cables and connectors","Fail often; cheap and easy to replace"]],
  triage_t:"Battery triage: what to do with each battery",triage_q1:"Is it swollen, leaking, hot, burnt or damaged?",yes:"Yes",no:"No",triage_r1:"Isolate it: put it alone in sand or a metal box, outdoors or in a ventilated area. Label it DAMAGED. Pack under the damaged-battery rules.",triage_q2:"What type is it?",triage_lead:"Lead-acid",triage_li:"Lithium",triage_unk:"Not sure",triage_r_lead:"Keep upright on a tray, terminals taped. Send to a licensed lead smelter through an approved collector.",triage_r_li:"Tape terminals, store cool and dry. Test for second life, or send to a lithium battery recycler.",triage_r_unk:"Treat it as lithium until you identify it.",
  dis_t:"Safe dismantling sequence",dis:[["Protect","Gloves, glasses, dust mask, ventilated bench"],["Make safe","Switch off, disconnect, cover the panel"],["Battery out","Remove intact and tape the terminals"],["Discharge","Let capacitors discharge or use a resistor tool"],["Whole parts","Remove lamps and boards without breaking them"],["Separate","Cables, metals, plastics into labelled bins"],["Record","Weigh each fraction and write it down"]],
  em_t:"Emergency response",em_q:"What has happened?",em_fire:"Fire",em_spill:"Acid spill",em_exp:"Exposure or injury",em_r_fire:"Raise the alarm, get everyone out, call the fire service. Small fire only if safe: dry powder or CO₂; for lithium, sand or lots of water.",em_r_spill:"Gloves and glasses. Contain with sand, neutralise with baking soda until fizzing stops, collect into a labelled container.",em_r_exp:"Rinse skin or eyes with clean running water for at least 15 minutes. Move to fresh air. Get medical help.",em_after:"Afterwards: record what happened, why, and what you changed.",
  lamp_t:"If a fluorescent lamp breaks",lamp:[["Air the room","Open windows and leave for at least 15 minutes"],["No vacuum","A vacuum cleaner spreads mercury vapour"],["Collect","Scoop with stiff card; pick up fragments with sticky tape"],["Seal","Put everything in a jar or strong bag and label it"],["Hand over","Send to a lamp recycler with other lamps"]],
  epr_t:"How extended producer responsibility works",epr_money:"Money",epr_goods:"Products and e-waste",epr_m:[["Producers and importers","Register and pay fees or an eco-levy"],["PRO or e-waste fund","Pools the money"],["Collectors and recyclers","Paid to collect and treat e-waste"]],epr_g:[["Producers","Place products on the market"],["Shops and agents","Sell to customers"],["Users","Use the products"],["Collection points","Users return e-waste"],["Recyclers","Recover materials safely"]],epr_reg:"The regulator registers producers, licenses operators and checks the system works.",
  consent_t:"Exporting e-waste: prior written consent",consent:[["Prepare","Identify the waste and your national competent authority"],["Notify","Exporter notifies the importing and transit countries"],["Consent","Wait for written consent from each country"],["Ship","Move the load with the movement document"],["Confirm","Recycler issues a certificate of recovery or disposal"],["Keep","File all documents for every shipment"]],
  grade_t:"Grading used equipment",grade_q1:"Does it power on and work?",grade_q2:"Is it in good condition?",grade_q3:"Can it be repaired at a fair cost?",grade_a:"Grade A: resell",grade_b:"Grade B: resell with discount",grade_c:"Grade C: repair queue",grade_p:"Parts or recycling",
  custody_t:"Chain of custody for each load",custody:[["Receive","Date, source, type, count or weight"],["Store","Location and label with the load number"],["Process","What was done; weight of each fraction"],["Dispatch","Receiver, permit number, transport document"],["File","Receipt or certificate kept with the load"]],
  ws_t:"Example layout of a small dismantling workshop",ws:[["Intake and weighing","Receive, check and weigh loads"],["Battery store","Covered, ventilated, bunded floor or trays"],["Dismantling benches","Hand tools, good light, ventilation"],["Sorted fractions","Labelled bins by material"],["Dispatch","Loads ready with documents"],["Wash and break area","Hand washing; eat only here"],["Fire point","Extinguisher and sand bucket near the exit"]],ws_flow:"One-way flow of material",ws_exit:"Exit",
  ch_deals:"Deals recorded per month",ch_deals_my:"My deals per month",ch_status:"Legal status of e-waste rules in the 19 ROGEAP countries",ch_types:"Active listings by type",ch_none:"No data yet.",ch_month:"Month",ch_count:"Count"},
 fr:{fig:"Figure",
  cycle_t:"Les 5R : garder produits et matières en usage",cycle:[["Réduire","Acheter durable, réparable et de qualité"],["Réemployer","Confier les articles qui marchent à un nouvel usager"],["Réparer","Corriger les pannes et allonger la durée de vie"],["Reconditionner","Remettre en état, tester et revendre avec garantie"],["Recycler","Récupérer les matières chez des recycleurs agréés"]],cycle_c:"Garder les matières en usage",
  chain_t:"La chaîne de gestion des e-déchets",chain:[["Production","Ménages, commerces, institutions, entreprises solaires"],["Collecte","Points de collecte, reprise, journées de collecte"],["Stockage","Couvert, étiqueté, batteries à part"],["Transport","Emballé et documenté comme marchandise dangereuse"],["Démantèlement","Batteries d’abord, fractions séparées"],["Recyclage","Recycleurs et fonderies agréés"],["Résidus","Élimination agréée de ce qui ne se récupère pas"]],
  shs_t:"Les éléments d’un kit solaire domestique",shs:[["Panneau solaire","Produit l’énergie ; peut durer de nombreuses années"],["Régulateur","Protège la batterie ; peut contenir le verrou PAYG"],["Batterie","Stocke l’énergie ; lâche souvent en premier ; la plus dangereuse"],["Appareils","Lampes, chargeur, radio, téléviseur, ventilateur"],["Câbles et connecteurs","Lâchent souvent ; peu chers et faciles à remplacer"]],
  triage_t:"Tri des batteries : que faire de chacune",triage_q1:"Est-elle gonflée, fuit-elle, est-elle chaude, brûlée ou abîmée ?",yes:"Oui",no:"Non",triage_r1:"Isolez-la seule dans du sable ou une boîte métallique, dehors ou dans un lieu aéré. Étiquetez ENDOMMAGÉE. Emballez selon les règles des batteries endommagées.",triage_q2:"De quel type est-elle ?",triage_lead:"Plomb-acide",triage_li:"Lithium",triage_unk:"Je ne sais pas",triage_r_lead:"Debout sur un bac, bornes couvertes. Vers une fonderie de plomb agréée via un collecteur agréé.",triage_r_li:"Bornes couvertes, stockage frais et sec. Tester pour une seconde vie ou envoyer à un recycleur lithium.",triage_r_unk:"Traitez-la comme du lithium jusqu’à identification.",
  dis_t:"Séquence de démantèlement sûr",dis:[["Se protéger","Gants, lunettes, masque, poste aéré"],["Sécuriser","Éteindre, débrancher, couvrir le panneau"],["Batterie","La retirer intacte et couvrir les bornes"],["Décharger","Laisser se décharger les condensateurs ou utiliser un outil à résistance"],["Pièces entières","Retirer lampes et cartes sans les casser"],["Séparer","Câbles, métaux, plastiques dans des bacs étiquetés"],["Noter","Peser chaque fraction et l’inscrire"]],
  em_t:"Réagir en cas d’urgence",em_q:"Que s’est-il passé ?",em_fire:"Feu",em_spill:"Fuite d’acide",em_exp:"Exposition ou blessure",em_r_fire:"Donner l’alerte, évacuer, appeler les pompiers. Petit feu seulement si sans danger : poudre ou CO₂ ; pour le lithium, sable ou beaucoup d’eau.",em_r_spill:"Gants et lunettes. Contenir avec du sable, neutraliser au bicarbonate jusqu’à la fin de l’effervescence, recueillir dans un contenant étiqueté.",em_r_exp:"Rincer peau ou yeux à l’eau courante propre au moins 15 minutes. Mettre à l’air libre. Consulter.",em_after:"Ensuite : noter ce qui s’est passé, pourquoi et ce qui a été changé.",
  lamp_t:"Si une lampe fluorescente casse",lamp:[["Aérer","Ouvrir les fenêtres et sortir au moins 15 minutes"],["Pas d’aspirateur","L’aspirateur disperse la vapeur de mercure"],["Ramasser","Avec un carton rigide ; fragments au ruban adhésif"],["Fermer","Tout mettre dans un bocal ou un sac solide étiqueté"],["Remettre","À un recycleur de lampes avec les autres lampes"]],
  epr_t:"Comment fonctionne la responsabilité élargie du producteur",epr_money:"Argent",epr_goods:"Produits et e-déchets",epr_m:[["Producteurs et importateurs","S’enregistrent et paient une contribution ou écotaxe"],["Éco-organisme ou fonds","Mutualise l’argent"],["Collecteurs et recycleurs","Payés pour collecter et traiter"]],epr_g:[["Producteurs","Mettent les produits sur le marché"],["Commerces et agents","Vendent aux clients"],["Usagers","Utilisent les produits"],["Points de collecte","Les usagers rapportent les e-déchets"],["Recycleurs","Récupèrent les matières en sécurité"]],epr_reg:"Le régulateur enregistre les producteurs, autorise les opérateurs et contrôle le système.",
  consent_t:"Exporter des e-déchets : accord écrit préalable",consent:[["Préparer","Identifier les déchets et l’autorité nationale compétente"],["Notifier","L’exportateur notifie les pays d’importation et de transit"],["Accord","Attendre l’accord écrit de chaque pays"],["Expédier","Avec le document de mouvement"],["Confirmer","Le recycleur délivre un certificat de valorisation ou d’élimination"],["Archiver","Classer tous les documents de chaque envoi"]],
  grade_t:"Classer le matériel d’occasion",grade_q1:"S’allume-t-il et fonctionne-t-il ?",grade_q2:"Est-il en bon état ?",grade_q3:"Est-il réparable à un coût raisonnable ?",grade_a:"Classe A : revendre",grade_b:"Classe B : revendre avec remise",grade_c:"Classe C : file de réparation",grade_p:"Pièces ou recyclage",
  custody_t:"Chaîne de traçabilité de chaque lot",custody:[["Recevoir","Date, origine, type, nombre ou poids"],["Stocker","Emplacement et étiquette avec le numéro du lot"],["Traiter","Ce qui a été fait ; poids de chaque fraction"],["Expédier","Destinataire, numéro d’autorisation, document de transport"],["Archiver","Reçu ou certificat gardé avec le lot"]],
  ws_t:"Exemple de plan d’un petit atelier de démantèlement",ws:[["Réception et pesée","Recevoir, contrôler et peser"],["Stock de batteries","Couvert, aéré, sol à rétention ou bacs"],["Établis","Outils à main, bon éclairage, aération"],["Fractions triées","Bacs étiquetés par matière"],["Expédition","Lots prêts avec documents"],["Lavage et pause","Lavage des mains ; manger seulement ici"],["Point incendie","Extincteur et seau de sable près de la sortie"]],ws_flow:"Circulation à sens unique",ws_exit:"Sortie",
  ch_deals:"Échanges enregistrés par mois",ch_deals_my:"Mes échanges par mois",ch_status:"Statut juridique des règles e-déchets dans les 19 pays du ROGEAP",ch_types:"Annonces actives par type",ch_none:"Pas encore de données.",ch_month:"Mois",ch_count:"Nombre"},
 pt:{fig:"Figura",
  cycle_t:"Os 5R: manter produtos e materiais em uso",cycle:[["Reduzir","Comprar produtos duráveis, reparáveis e de qualidade"],["Reutilizar","Passar artigos que funcionam a um novo utilizador"],["Reparar","Corrigir avarias e prolongar a vida útil"],["Recondicionar","Restaurar, testar e revender com garantia"],["Reciclar","Recuperar materiais em recicladores licenciados"]],cycle_c:"Manter os materiais em uso",
  chain_t:"A cadeia de gestão de resíduos eletrónicos",chain:[["Produção","Famílias, lojas, instituições, empresas solares"],["Recolha","Pontos de recolha, retoma, dias de recolha"],["Armazenamento","Coberto, rotulado, baterias à parte"],["Transporte","Embalado e documentado como mercadoria perigosa"],["Desmontagem","Baterias primeiro, frações separadas"],["Reciclagem","Recicladores e fundições licenciados"],["Resíduos finais","Eliminação aprovada do que não se recupera"]],
  shs_t:"Partes de um kit solar doméstico",shs:[["Painel solar","Produz energia; pode durar muitos anos"],["Regulador","Protege a bateria; pode ter o bloqueio pré-pago"],["Bateria","Guarda energia; costuma avariar primeiro; a mais perigosa"],["Aparelhos","Lâmpadas, carregador, rádio, televisor, ventoinha"],["Cabos e conectores","Avariam muito; baratos e fáceis de trocar"]],
  triage_t:"Triagem de baterias: o que fazer com cada uma",triage_q1:"Está inchada, a verter, quente, queimada ou danificada?",yes:"Sim",no:"Não",triage_r1:"Isole-a sozinha em areia ou caixa metálica, ao ar livre ou num local ventilado. Rotule DANIFICADA. Embale segundo as regras das baterias danificadas.",triage_q2:"De que tipo é?",triage_lead:"Chumbo-ácido",triage_li:"Lítio",triage_unk:"Não sei",triage_r_lead:"De pé num tabuleiro, terminais tapados. Para uma fundição de chumbo licenciada através de um coletor aprovado.",triage_r_li:"Terminais tapados, local fresco e seco. Testar para segunda vida ou enviar a um reciclador de lítio.",triage_r_unk:"Trate-a como lítio até a identificar.",
  dis_t:"Sequência de desmontagem segura",dis:[["Proteger","Luvas, óculos, máscara, bancada ventilada"],["Tornar seguro","Desligar, desconectar, tapar o painel"],["Bateria fora","Retirar inteira e tapar os terminais"],["Descarregar","Deixar descarregar os condensadores ou usar ferramenta de resistência"],["Peças inteiras","Retirar lâmpadas e placas sem as partir"],["Separar","Cabos, metais, plásticos em caixas rotuladas"],["Registar","Pesar cada fração e anotar"]],
  em_t:"Resposta a emergências",em_q:"O que aconteceu?",em_fire:"Incêndio",em_spill:"Derrame de ácido",em_exp:"Exposição ou ferimento",em_r_fire:"Dar o alarme, retirar todos, chamar os bombeiros. Pequeno fogo só se for seguro: pó ou CO₂; no lítio, areia ou muita água.",em_r_spill:"Luvas e óculos. Conter com areia, neutralizar com bicarbonato até parar a efervescência, recolher num recipiente rotulado.",em_r_exp:"Lavar pele ou olhos com água corrente limpa pelo menos 15 minutos. Ir para o ar livre. Procurar ajuda médica.",em_after:"Depois: registar o que aconteceu, porquê e o que mudou.",
  lamp_t:"Se uma lâmpada fluorescente partir",lamp:[["Arejar","Abrir janelas e sair pelo menos 15 minutos"],["Sem aspirador","O aspirador espalha vapor de mercúrio"],["Recolher","Com cartão rígido; fragmentos com fita adesiva"],["Fechar","Tudo num frasco ou saco resistente rotulado"],["Entregar","A um reciclador de lâmpadas com as restantes"]],
  epr_t:"Como funciona a responsabilidade alargada do produtor",epr_money:"Dinheiro",epr_goods:"Produtos e resíduos",epr_m:[["Produtores e importadores","Registam-se e pagam taxa ou ecotaxa"],["ORP ou fundo","Junta o dinheiro"],["Coletores e recicladores","Pagos para recolher e tratar"]],epr_g:[["Produtores","Colocam produtos no mercado"],["Lojas e agentes","Vendem aos clientes"],["Utilizadores","Usam os produtos"],["Pontos de recolha","Os utilizadores devolvem os resíduos"],["Recicladores","Recuperam os materiais com segurança"]],epr_reg:"O regulador regista produtores, licencia operadores e verifica que o sistema funciona.",
  consent_t:"Exportar resíduos: consentimento escrito prévio",consent:[["Preparar","Identificar os resíduos e a autoridade nacional competente"],["Notificar","O exportador notifica os países de importação e trânsito"],["Consentimento","Esperar o consentimento escrito de cada país"],["Enviar","Com o documento de movimento"],["Confirmar","O reciclador emite certificado de valorização ou eliminação"],["Arquivar","Guardar todos os documentos de cada envio"]],
  grade_t:"Classificar equipamento usado",grade_q1:"Liga e funciona?",grade_q2:"Está em bom estado?",grade_q3:"É reparável a um custo razoável?",grade_a:"Classe A: revender",grade_b:"Classe B: revender com desconto",grade_c:"Classe C: fila de reparação",grade_p:"Peças ou reciclagem",
  custody_t:"Cadeia de custódia de cada carga",custody:[["Receber","Data, origem, tipo, quantidade ou peso"],["Armazenar","Local e rótulo com o número da carga"],["Processar","O que foi feito; peso de cada fração"],["Expedir","Destinatário, número de licença, documento de transporte"],["Arquivar","Recibo ou certificado guardado com a carga"]],
  ws_t:"Exemplo de planta de uma pequena oficina de desmontagem",ws:[["Receção e pesagem","Receber, verificar e pesar"],["Armazém de baterias","Coberto, ventilado, chão de contenção ou tabuleiros"],["Bancadas","Ferramentas manuais, boa luz, ventilação"],["Frações separadas","Caixas rotuladas por material"],["Expedição","Cargas prontas com documentos"],["Lavagem e pausa","Lavar as mãos; comer só aqui"],["Ponto de incêndio","Extintor e balde de areia junto à saída"]],ws_flow:"Circulação num só sentido",ws_exit:"Saída",
  ch_deals:"Negócios registados por mês",ch_deals_my:"Os meus negócios por mês",ch_status:"Estado jurídico das regras de resíduos nos 19 países do ROGEAP",ch_types:"Anúncios ativos por tipo",ch_none:"Ainda sem dados.",ch_month:"Mês",ch_count:"Quantidade"}
};
const dx = k => { const a = DX[S.lang] || DX.en; return a[k] !== undefined ? a[k] : DX.en[k]; };
let FIGN = 0, MKN = 0;
function figWrap(id, title, inner, cls){ FIGN++; return `<figure class="fig ${cls || ""}" id="fig-${id}-${FIGN}" aria-labelledby="figc-${id}-${FIGN}">${inner}<figcaption id="figc-${id}-${FIGN}"><b>${esc(dx("fig"))}.</b> ${esc(title)}</figcaption></figure>`; }
function flowHtml(id, title, steps){ return figWrap(id, title, `<ol class="flow">${steps.map((s, i) => `<li><span class="fnum" aria-hidden="true">${i + 1}</span><b>${esc(s[0])}</b><span>${esc(s[1])}</span></li>`).join("")}</ol>`); }
function decisionHtml(id, title, tree){
  const node = n => n.r ? `<div class="dres ${n.tone || ""}">${esc(n.r)}</div>` : `<div class="dq">${esc(n.q)}</div><ul class="dbr">${n.br.map(b => `<li><span class="dlab">${esc(b.c)}</span>${node(b.n)}</li>`).join("")}</ul>`;
  return figWrap(id, title, `<div class="dtree">${node(tree)}</div>`);
}
function svgText(x, y, s, cls, anchor){ return `<text x="${x}" y="${y}" class="${cls || ""}" text-anchor="${anchor || "middle"}">${esc(s)}</text>`; }
function cycleSvg(){ const m = "ah" + (++MKN), it = dx("cycle"), n = it.length, cx = 200, cy = 170, R = 120, pts = it.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
  let arr = ""; for (let i = 0; i < n; i++){ const a1 = -Math.PI / 2 + i * 2 * Math.PI / n + 0.32, a2 = -Math.PI / 2 + (i + 1) * 2 * Math.PI / n - 0.32; arr += `<path d="M${cx + R * Math.cos(a1)} ${cy + R * Math.sin(a1)} A${R} ${R} 0 0 1 ${cx + R * Math.cos(a2)} ${cy + R * Math.sin(a2)}" class="dg-line" marker-end="url(#${m})"/>`; }
  const svg = `<svg viewBox="0 0 400 340" class="dg" role="img" aria-label="${esc(dx("cycle_t"))}: ${esc(it.map(x => x[0]).join(", "))}"><defs><marker id="${m}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="dg-arrow"/></marker></defs>${arr}
    <circle cx="${cx}" cy="${cy}" r="56" class="dg-core"/>${svgText(cx, cy - 4, dx("cycle_c").split(" ").slice(0, 2).join(" "), "dg-core-t")}${svgText(cx, cy + 14, dx("cycle_c").split(" ").slice(2).join(" "), "dg-core-t")}
    ${pts.map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="34" class="dg-node n${i}"/>${svgText(p[0], p[1] + 5, it[i][0], "dg-node-t")}`).join("")}</svg>`;
  return figWrap("cycle", dx("cycle_t"), svg + `<dl class="dg-legend">${it.map(x => `<dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd>`).join("")}</dl>`); }
function shsSvg(){ const m = "ah" + (++MKN), it = dx("shs");
  const svg = `<svg viewBox="0 0 420 260" class="dg" role="img" aria-label="${esc(dx("shs_t"))}"><defs><marker id="${m}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="dg-arrow"/></marker></defs>
    <g><rect x="20" y="20" width="120" height="70" rx="6" class="dg-panel"/>${[0,1,2,3].map(i => `<line x1="${20 + 30 * (i + 1)}" y1="20" x2="${20 + 30 * (i + 1)}" y2="90" class="dg-grid"/>`).join("")}<line x1="20" y1="55" x2="140" y2="55" class="dg-grid"/><circle cx="160" cy="18" r="10" class="dg-sun"/></g>
    <rect x="170" y="110" width="80" height="50" rx="8" class="dg-box"/>${svgText(210, 140, "2", "dg-num")}
    <rect x="170" y="190" width="80" height="50" rx="6" class="dg-batt"/><rect x="190" y="183" width="12" height="7" class="dg-batt"/><rect x="218" y="183" width="12" height="7" class="dg-batt"/>${svgText(210, 222, "3", "dg-num")}
    <g><circle cx="340" cy="60" r="20" class="dg-load"/><rect x="300" y="110" width="80" height="50" rx="6" class="dg-load"/><circle cx="340" cy="210" r="20" class="dg-load"/></g>${svgText(340, 140, "4", "dg-num")}
    <path d="M80 90 V135 H170" class="dg-line" marker-end="url(#${m})"/><path d="M210 160 V190" class="dg-line"/><path d="M250 135 H300" class="dg-line" marker-end="url(#${m})"/><path d="M250 125 C280 100 300 80 320 70" class="dg-line"/><path d="M250 150 C280 170 300 190 320 200" class="dg-line"/>
    ${svgText(80, 60, "1", "dg-num-l")}${svgText(150, 120, "5", "dg-num-s")}</svg>`;
  return figWrap("shs", dx("shs_t"), svg + `<ol class="dg-legend-ol">${it.map(x => `<li><b>${esc(x[0])}</b>: ${esc(x[1])}</li>`).join("")}</ol>`); }
function workshopSvg(){ const m = "ah" + (++MKN), it = dx("ws");
  const Z = [[20,20,110,80],[140,20,110,80],[20,110,230,80],[260,20,120,170],[260,200,120,60],[20,200,110,60],[140,200,110,60]];
  const svg = `<svg viewBox="0 0 400 280" class="dg" role="img" aria-label="${esc(dx("ws_t"))}: ${esc(it.map((x, i) => (i + 1) + " " + x[0]).join(", "))}"><defs><marker id="${m}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="dg-arrow"/></marker></defs>
    <rect x="10" y="10" width="380" height="260" rx="4" class="dg-floor"/>
    ${Z.map((z, i) => `<rect x="${z[0]}" y="${z[1]}" width="${z[2]}" height="${z[3]}" rx="6" class="dg-zone z${i}"/>${svgText(z[0] + z[2] / 2, z[1] + z[3] / 2 + 8, String(i + 1), "dg-num")}`).join("")}
    <path d="M75 100 V125 Q75 150 100 150 H200 Q235 150 255 120 L270 105" class="dg-flow" marker-end="url(#${m})"/><path d="M320 190 V200" class="dg-flow" marker-end="url(#${m})"/>
    <rect x="380" y="215" width="10" height="40" class="dg-exit"/>${svgText(372, 270, dx("ws_exit"), "dg-small", "end")}</svg>`;
  return figWrap("workshop", dx("ws_t"), svg + `<p class="small muted" style="margin-top:4px">→ ${esc(dx("ws_flow"))}</p><ol class="dg-legend-ol">${it.map(x => `<li><b>${esc(x[0])}</b>: ${esc(x[1])}</li>`).join("")}</ol>`); }
function eprHtml(){ const lane = (lbl, arr, cls) => `<div class="lane ${cls}"><div class="lane-h">${esc(lbl)}</div><ol class="flow mini">${arr.map((s, i) => `<li><span class="fnum" aria-hidden="true">${i + 1}</span><b>${esc(s[0])}</b><span>${esc(s[1])}</span></li>`).join("")}</ol></div>`;
  return figWrap("epr", dx("epr_t"), lane(dx("epr_money"), dx("epr_m"), "money") + lane(dx("epr_goods"), dx("epr_g"), "goods") + `<p class="lane-reg">${esc(dx("epr_reg"))}</p>`); }
function figure(id){
  switch(id){
    case "cycle": return cycleSvg();
    case "chain": return flowHtml("chain", dx("chain_t"), dx("chain"));
    case "shs": return shsSvg();
    case "workshop": return workshopSvg();
    case "dismantle": return flowHtml("dismantle", dx("dis_t"), dx("dis"));
    case "lamp": return flowHtml("lamp", dx("lamp_t"), dx("lamp"));
    case "consent": return flowHtml("consent", dx("consent_t"), dx("consent"));
    case "custody": return flowHtml("custody", dx("custody_t"), dx("custody"));
    case "epr": return eprHtml();
    case "triage": return decisionHtml("triage", dx("triage_t"), {q:dx("triage_q1"), br:[{c:dx("yes"), n:{r:dx("triage_r1"), tone:"bad"}}, {c:dx("no"), n:{q:dx("triage_q2"), br:[{c:dx("triage_lead"), n:{r:dx("triage_r_lead")}}, {c:dx("triage_li"), n:{r:dx("triage_r_li")}}, {c:dx("triage_unk"), n:{r:dx("triage_r_unk"), tone:"warn"}}]}}]});
    case "emergency": return decisionHtml("emergency", dx("em_t"), {q:dx("em_q"), br:[{c:dx("em_fire"), n:{r:dx("em_r_fire"), tone:"bad"}}, {c:dx("em_spill"), n:{r:dx("em_r_spill"), tone:"warn"}}, {c:dx("em_exp"), n:{r:dx("em_r_exp")}}]}) + `<p class="small" style="margin-top:-6px"><b>${esc(dx("em_after"))}</b></p>`;
    case "grading": return decisionHtml("grading", dx("grade_t"), {q:dx("grade_q1"), br:[{c:dx("yes"), n:{q:dx("grade_q2"), br:[{c:dx("yes"), n:{r:dx("grade_a"), tone:"ok"}}, {c:dx("no"), n:{r:dx("grade_b")}}]}}, {c:dx("no"), n:{q:dx("grade_q3"), br:[{c:dx("yes"), n:{r:dx("grade_c"), tone:"warn"}}, {c:dx("no"), n:{r:dx("grade_p"), tone:"bad"}}]}}]});
  }
  return "";
}
const FIG_IDS = ["cycle","chain","shs","workshop","dismantle","lamp","consent","custody","epr","triage","emergency","grading"];
/* ---- charts ---- */
function colChart(id, title, data){
  if (!data.length || !data.some(d => d.v > 0)) return figWrap(id, title, `<p class="muted small">${esc(dx("ch_none"))}</p>`);
  const W = 600, H = 220, pad = 30, bw = (W - pad * 2) / data.length, max = Math.max.apply(null, data.map(d => d.v)) || 1;
  const svg = `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="${esc(title)}">
    ${[0, .5, 1].map(f => `<line x1="${pad}" x2="${W - 8}" y1="${H - pad - f * (H - pad * 2)}" y2="${H - pad - f * (H - pad * 2)}" class="ch-grid"/>${svgText(pad - 6, H - pad - f * (H - pad * 2) + 4, fmtNum(Math.round(max * f)), "ch-ax", "end")}`).join("")}
    ${data.map((d, i) => { const h = d.v / max * (H - pad * 2), x = pad + i * bw + bw * .15; return `<rect x="${x}" y="${H - pad - h}" width="${bw * .7}" height="${Math.max(h, d.v ? 2 : 0)}" rx="3" class="ch-bar"><title>${esc(d.l)}: ${d.v}</title></rect>${d.v ? svgText(x + bw * .35, H - pad - h - 4, fmtNum(d.v), "ch-val") : ""}${svgText(x + bw * .35, H - 10, d.l, "ch-ax")}`; }).join("")}</svg>`;
  const tbl = `<table class="sr"><caption>${esc(title)}</caption><tr><th>${esc(dx("ch_month"))}</th><th>${esc(dx("ch_count"))}</th></tr>${data.map(d => `<tr><td>${esc(d.l)}</td><td>${d.v}</td></tr>`).join("")}</table>`;
  return figWrap(id, title, `<div class="chartwrap">${svg}</div>${tbl}`, "figchart"); }
function monthly(ts){ const out = [], now = new Date(); for (let i = 11; i >= 0; i--){ const d = new Date(now.getFullYear(), now.getMonth() - i, 1); out.push({k: d.getFullYear() + "-" + d.getMonth(), l: fmtDate(d, {month:"short"}), v:0}); }
  ts.forEach(x => { const d = new Date(x); const k = d.getFullYear() + "-" + d.getMonth(); const o = out.find(y => y.k === k); if (o) o.v++; }); return out; }
function stackChart(id, title, parts){ const tot = parts.reduce((a, p) => a + p.v, 0) || 1; let x = 0;
  const svg = `<svg viewBox="0 0 600 46" class="chart" role="img" aria-label="${esc(title)}: ${esc(parts.map(p => p.l + " " + p.v).join(", "))}">${parts.map(p => { const w = p.v / tot * 600, r = `<rect x="${x}" y="4" width="${w}" height="38" class="st-${p.c}"><title>${esc(p.l)}: ${p.v}</title></rect>${w > 30 ? svgText(x + w / 2, 29, String(p.v), "st-t") : ""}`; x += w; return r; }).join("")}</svg>`;
  return figWrap(id, title, `<div class="chartwrap">${svg}</div><ul class="st-legend">${parts.map(p => `<li><span class="sw st-${p.c}" aria-hidden="true"></span>${esc(p.l)}: <b>${p.v}</b></li>`).join("")}</ul>`, "figchart"); }

/* ================= constants ================= */
const ART_URL = (typeof window !== "undefined" ? (window.location.origin + window.location.pathname) : "");
const ROGEAP = ["Benin","Burkina Faso","Cabo Verde","Cameroon","Central African Republic","Chad","Côte d’Ivoire","The Gambia","Ghana","Guinea","Guinea-Bissau","Liberia","Mali","Mauritania","Niger","Nigeria","Senegal","Sierra Leone","Togo"];
const CURRENCIES = ["XOF","XAF","NGN","GHS","GMD","GNF","LRD","SLE","CVE","MRU","USD","EUR"];
const CATS = ["solar_panel","battery_lead","battery_lithium","inverter","solar_lantern","shs","phone","computer","appliance","cable","mixed","other"];
const SERVICES = ["collection","repair","refurbish","recycling","battery","transport","training"];
const CONDITIONS = ["working","repairable","parts","scrap"];
const KINDS = ["sme","distributor","collector","repairer","recycler","ngo","individual"];
const UNITS = ["units","kg","t"];
const TOPICS = ["safety","repair","business","policy","other"];
const REASONS = ["scam","hazard","wrong","spam","abuse","other"];
const EXPIRE_DAYS = 90, DAY = 86400000, PAGE = 24, MAX_PHOTOS = 4, MAX_MSGS = 600;
const MODDEF = {hidden:[],verified:[],suspended:[],resolved:[],locked:[],ann:null};
const LANGS = ["en","fr","pt"], LANG_NAMES = {en:"English", fr:"Français", pt:"Português"};
const EV_KINDS = ["collection","training","awareness","market","other"];
const PREFDEF = {saved:[], lastRead:{}, lastSeen:0, searches:[], blocked:[], read:[], res:[], follow:[], archived:[], fseen:{}, quizBest:0};

/* ================= state ================= */
const LS = { get(k,d){ try{ const v = localStorage.getItem("ewl-"+k); return v===null?d:JSON.parse(v); }catch(e){ return d; } },
             set(k,v){ try{ localStorage.setItem("ewl-"+k, JSON.stringify(v)); }catch(e){} },
             del(k){ try{ localStorage.removeItem("ewl-"+k); }catch(e){} } };
const S = {
  lang: (() => { const l = LS.get("lang", null); if (LANGS.indexOf(l) >= 0) return l; const n = (navigator.language || "en").toLowerCase().slice(0, 2); return LANGS.indexOf(n) >= 0 ? n : "en"; })(),
  theme: LS.get("theme","system"), lite: LS.get("lite", false),
  view:"market", mode:"listings", meTab:"overview", adTab:"overview", evMode:"sector", feF:{period:"upcoming", tag:"all", region:"all", q:""}, feedDb:null, fePrev:null, plC:"all", plK:"all", plS:"all", plE:false, plQ:"", adCT:"all", adCQ:"", myFilter:"all",
  uid:null, isAdmin:false, isOwner:false, canWrite:null,
  db:null, assets:null, downloads:null, dbState:"loading",
  loaded:{profiles:false, listings:false, posts:false, prefs:false, msgs:false},
  profiles:{}, listings:[], posts:[], likes:{}, myLiked:[], myMsgs:[], inMsgs:[], reviews:[], reports:[], myReports:[],
  mod: JSON.parse(JSON.stringify(MODDEF)), prefs: JSON.parse(JSON.stringify(PREFDEF)),
  deals:[], confirms:{}, events:[], going:{}, myGoing:[], learnTab:"guides", topics:[], freplies:[], flikes:{}, myFLiked:[], foOpen:null, foF:{q:"", cat:"all", country:"all", sort:"activity", f:"all"}, replyDraft:"", thF:"all", thQ:"", mtool:null, inReads:{}, dCountry:"all", dSector:"all", dRole:"all", dConf:"all", dq:"", lCountry:"all", lType:"all", lTopic:"all", lConf:"all", lq:"", evPast:false, gcat:"all", glvl:"all", guideOpen:null, rType:"all", rAud:"all", rq:"", rSaved:false, quizSet:null, evForm:null, sending:false,
  legacy:{listings:[], posts:[]},
  newSince: Date.now(),
  filters:{type:"all", cat:"all", country:"all", sort:"new", q:"", reserved:false, saved:false},
  bizF:{q:"", kind:"all", country:"all", ver:false},
  feedLimit: PAGE, th:[], thread:null, msgDraft:"",
  form:null, pform:null, tip:{title:"",topic:"safety",body:""},
  quiz:{}, gq:"", topicF:"all", memberQ:"",
  pending:null, gateSig:""
};
window.__missing = new Set();

/* ================= helpers ================= */
const $ = s => document.querySelector(s);
const $$ = s => Array.prototype.slice.call(document.querySelectorAll(s));
function t(k, ...a){ let v = (T[S.lang] || {})[k]; if (v === undefined) v = T.en[k]; if (v === undefined){ window.__missing.add(k); return k; } return typeof v === "function" ? v(...a) : v; }
function tm(g, k){ const a = (T[S.lang] || {})[g], b = T.en[g]; if (a && a[k]) return a[k]; if (b && b[k]) return b[k]; if (k) window.__missing.add(g+"."+k); return k || ""; }
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const clone = o => JSON.parse(JSON.stringify(o == null ? {} : o));
const loc = () => ({fr:"fr-FR", pt:"pt-PT"})[S.lang] || "en-GB";
function fmtNum(n){ try { return new Intl.NumberFormat(loc(), {maximumFractionDigits:2}).format(n); } catch(e){ return String(n); } }
function fmtDate(ts, opts){ try { return new Date(ts).toLocaleDateString(loc(), opts || {day:"numeric", month:"short", year:"numeric"}); } catch(e){ return ""; } }
function fmtTime(ts){ try { return new Date(ts).toLocaleTimeString(loc(), {hour:"2-digit", minute:"2-digit"}); } catch(e){ return ""; } }
function ago(ts){ const m = Math.floor((Date.now() - (ts||0)) / 60000); if (m < 1) return t("just"); if (m < 60) return t("ago_m", m); const h = Math.floor(m/60); if (h < 24) return t("ago_h", h); const d = Math.floor(h/24); return d < 30 ? t("ago_d", d) : fmtDate(ts); }
function rid(){ const a = "abcdefghijklmnopqrstuvwxyz0123456789"; let s = ""; try { const b = new Uint8Array(12); crypto.getRandomValues(b); b.forEach(x => s += a[x % 36]); } catch(e){ for (let i=0;i<12;i++) s += a[Math.floor(Math.random()*36)]; } return s; }
function hash(str){ let h = 5381; for (let i=0;i<str.length;i++) h = ((h << 5) + h + str.charCodeAt(i)) >>> 0; return "h" + h.toString(36); }
function initials(n){ const p = String(n||"?").trim().split(/\s+/); return esc(((p[0]||"?")[0] + (p[1] ? p[1][0] : "")).toUpperCase()); }
function digits(s){ return String(s||"").replace(/\D/g, ""); }
function telHref(p){ const d = String(p||"").replace(/[^\d+]/g, ""); return d ? "tel:" + d : ""; }
function waHref(p, text){ const d = digits(p); if (d.length < 8) return ""; return "https://wa.me/" + d + (text ? "?text=" + encodeURIComponent(text) : ""); }
function safeUrl(u){ return /^https?:\/\/[^\s"<>]+$/i.test(u||"") ? u : ""; }
let toastN = 0;
function toast(msg, bad){ const el = document.createElement("div"); el.className = "toast" + (bad ? " bad" : ""); el.textContent = msg; $("#toastHost").appendChild(el); const id = ++toastN; setTimeout(() => el.remove(), bad ? 5200 : 3200); return id; }
const IMG_PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2788%27 height=%2766%27 viewBox=%270 0 88 66%27%3E%3Crect width=%2788%27 height=%2766%27 fill=%27%23DCEBE2%27/%3E%3C/svg%3E";
function hydrateMediaId(id){
  if (!id || !S.assets || !S.assets.resolveUrl) return;
  S.assets.resolveUrl(id).then(url => {
    if (!url) return;
    document.querySelectorAll("[data-media-id]").forEach(el => {
      if (el.getAttribute("data-media-id") !== id) return;
      if (el.tagName === "IMG") el.setAttribute("src", url);
      else if (el.tagName === "A") el.setAttribute("href", url);
    });
  }).catch(() => {});
}
function blob(id){
  if (!id) return IMG_PLACEHOLDER;
  const cached = S.assets && S.assets.getCachedUrl ? S.assets.getCachedUrl(id) : "";
  if (cached) return cached;
  hydrateMediaId(id);
  return IMG_PLACEHOLDER;
}

const svgI = (d, s=22, extra="") => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}${extra}</svg>`;
const I = {
  grid: s => svgI('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>', s),
  chat: s => svgI('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.4A8 8 0 1 1 21 12z"/>', s),
  plus: s => svgI('<path d="M12 5v14M5 12h14"/>', s),
  book: s => svgI('<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H20v-3"/>', s),
  user: s => svgI('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', s),
  shield: s => svgI('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>', s),
  star: (s, on) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${on?"currentColor":"none"}" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3l2.8 5.8 6.2.8-4.5 4.4 1.1 6.3L12 17.3l-5.6 3 1.1-6.3L3 9.6l6.2-.8z"/></svg>`,
  back: s => svgI('<path d="M15 18l-6-6 6-6"/>', s),
  x: s => svgI('<path d="M6 6l12 12M18 6L6 18"/>', s),
  check: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M7.5 12.5l3 3 6-6.5" stroke="var(--surface)" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  doc: s => svgI('<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>', s)
};
const VER = () => `<span class="verified" title="${esc(t("verified"))}" role="img" aria-label="${esc(t("verified"))}">${I.check(16)}</span>`;

/* ================= derived data ================= */
const lkey = (owner, id) => owner + "|" + id;
const findL = key => S.listings.find(l => l.key === key);
const myP = () => { if (!S.uid || !S.profiles[S.uid]) return null; return Object.assign({}, S.profiles[S.uid], S.privateContact || {}); };
const isSus = u => S.mod.suspended.indexOf(u) >= 0;
const isVer = u => S.mod.verified.indexOf(u) >= 0;
const isHidden = key => S.mod.hidden.indexOf(key) >= 0;
const lHidden = l => isHidden(l.key) || isSus(l.owner);
function stOf(l){ const s = l.status || "active"; if (s === "active" && Date.now() - (l.renewedAt || l.createdAt || 0) > EXPIRE_DAYS * DAY) return "expired"; return s; }
function daysLeft(l){ return Math.max(0, Math.ceil(((l.renewedAt || l.createdAt || 0) + EXPIRE_DAYS * DAY - Date.now()) / DAY)); }
function nameOf(u){ if (!u) return t("deal_outside"); const p = S.profiles[u]; return (p && p.name) || t("someone"); }
function canAct(){ return !!(S.db && S.uid) && S.canWrite !== false && !isSus(S.uid); }
const isBlocked = u => S.prefs.blocked.indexOf(u) >= 0;
function dealFor(r){
  return S.deals.find(d => (r.deal ? d.key === r.deal : lkey(d.owner, d.lid) === r.lk) && ((d.owner === r.about && d.with === r.by) || (d.owner === r.by && d.with === r.about)));
}
function validReviews(u){ return S.reviews.filter(r => r.about === u && !isSus(r.by) && dealFor(r)); }
const isConfirmed = d => !!(d.with && (S.confirms[d.with] || []).indexOf(d.key) >= 0);
function rating(u){ const rs = validReviews(u); if (!rs.length) return {n:0, avg:0}; return {n: rs.length, avg: rs.reduce((a,r) => a + (+r.stars||0), 0) / rs.length}; }
function starsHtml(u, small){ const r = rating(u); if (!r.n) return ""; return `<span class="stars${small?" small":""}" aria-label="${esc(t("stars_n", r.avg.toFixed(1)))}">★ ${fmtNum(Math.round(r.avg*10)/10)} <span class="muted">(${r.n})</span></span>`; }
function catLabel(l){ return l.type === "service" ? tm("svc", l.service) : tm("cat", l.category); }
function priceText(l){
  const n = l.price != null && l.price !== "" ? fmtNum(+l.price) + " " + (l.currency || "") : "";
  if (l.priceType === "free") return t("free");
  if (l.priceType === "sale" && n) return n;
  if (l.priceType === "negotiable") return n ? "≈ " + n : t("negotiable");
  return l.type === "supply" ? t("on_request") : "";
}
function parseNum(v){ if (v === null || v === undefined) return NaN; const s = String(v).trim().replace(/[\s\u00a0\u202f]/g, ""); if (!s) return NaN; const n = s.indexOf(",") >= 0 && s.indexOf(".") < 0 ? s.replace(",", ".") : s.replace(/,/g, ""); return /^-?\d*\.?\d+$/.test(n) ? +n : NaN; }
function qtyText(q, u){ if (q == null || q === "" || isNaN(+q)) return ""; return fmtNum(+q) + " " + tm("unit", u || "units"); }
function tkey(other, lk){ return [S.uid, other].sort().join("|") + "|" + (lk || "general"); }
function derive(){
  const me = S.uid, map = {};
  const all = S.myMsgs.map(m => Object.assign({}, m, {from: me}));
  S.inMsgs.forEach(d => { if (d.from === me) return; (d.items || []).forEach(m => { if (m && m.to === me) all.push(Object.assign({}, m, {from: d.from})); }); });
  all.forEach(m => { if (!m || !m.at) return; const other = m.from === me ? m.to : m.from; if (!other) return; const k = tkey(other, m.lk);
    if (!map[k]) map[k] = {key:k, hk:hash(k), other, lk:m.lk || "", msgs:[]}; map[k].msgs.push(m); });
  S.th = Object.keys(map).map(k => { const th = map[k]; th.msgs.sort((a,b) => a.at - b.at); th.last = th.msgs[th.msgs.length-1];
    const lr = S.prefs.lastRead[th.hk] || 0; th.unread = th.msgs.filter(m => m.from !== me && m.at > lr).length; return th; })
    .sort((a,b) => b.last.at - a.last.at);
}
const unreadN = () => S.th.filter(th => th.unread && !isSus(th.other) && !isBlocked(th.other)).length;
const toConfirm = () => S.uid ? S.deals.filter(d => d.with === S.uid && !isConfirmed(d) && !isSus(d.owner)) : [];
function threadsFor(key){ return S.th.filter(th => th.lk === key); }

/* ================= writes ================= */
const queues = {};
function mutate(path, defaults, fn){
  const run = async () => {
    if (!S.db) throw {code:"not_granted"};
    if (typeof navigator.onLine === "boolean" && !navigator.onLine) throw {code:"offline"};
    const ref = S.db.doc(path);
    const snap = await ref.get();
    const base = snap.exists ? clone(snap.data()) : clone(defaults);
    const out = fn(base); const next = out || base;
    next.updatedAt = Date.now();
    if (JSON.stringify(next).length > 240000) throw {code:"too_big"};
    await ref.set(next);
    return next;
  };
  const p = (queues[path] || Promise.resolve()).catch(() => {}).then(run);
  queues[path] = p;
  return p;
}
function fitItems(d, key, limit){ d[key] = Array.isArray(d[key]) ? d[key] : []; while (d[key].length > 1 && JSON.stringify(d).length > (limit || 200000)) d[key].shift(); return d; }
function errMsg(e){
  const c = e && e.code;
  const msg = String((e && e.message) || "").toLowerCase();
  if (c === "quota_exceeded" || msg.includes("quota exceeded") || msg.includes("resource-exhausted")) return t("err_quota");
  if (c === "too_big") return t("err_big");
  if (c === "offline" || msg.includes("offline")) return t("offline");
  if (c === "permission-denied" || c === "not_granted" || msg.includes("missing or insufficient permissions")) return t("err_perm");
  return t("error");
}
function fail(e){ console.warn("write failed", e); toast(errMsg(e), true); }
const LDEF = {items:[], deals:[]};
const myPath = c => c + "/" + S.uid;
function lDoc(d){ if (!Array.isArray(d.items)) d.items = []; if (!Array.isArray(d.deals)) d.deals = []; return d; }
function upsertListing(item){ return mutate(myPath("listings"), LDEF, d => { d.items = Array.isArray(d.items) ? d.items : []; const i = d.items.findIndex(x => x.id === item.id); if (i >= 0) d.items[i] = item; else d.items.unshift(item); d.items = d.items.slice(0, 100); fitItems(d, "items"); }); }
function patchListing(id, patch){ return mutate(myPath("listings"), LDEF, d => { const x = (d.items || []).find(x => x.id === id); if (!x) throw {code:"gone"}; Object.assign(x, patch, {updatedAt: Date.now()}); }); }
function removeListing(id){ return mutate(myPath("listings"), LDEF, d => { d.items = (d.items || []).filter(x => x.id !== id); }); }
function prefsPath(){ return "prefs/" + S.uid; }
function patchPrefs(fn){
  fn(S.prefs); dirty();
  return mutate(prefsPath(), PREFDEF, d => { ["saved","searches","blocked","read","res","follow","archived"].forEach(k => { if (!Array.isArray(d[k])) d[k] = []; }); d.lastRead = d.lastRead && typeof d.lastRead === "object" ? d.lastRead : {}; d.fseen = d.fseen && typeof d.fseen === "object" ? d.fseen : {}; if (typeof d.quizBest !== "number" || !isFinite(d.quizBest)) d.quizBest = 0; fn(d); d.saved = d.saved.slice(0, 500); d.searches = d.searches.slice(0, 50); d.blocked = d.blocked.slice(-200); d.read = d.read.slice(-100); d.res = d.res.slice(0, 200); d.follow = d.follow.slice(0, 200); d.archived = d.archived.slice(-300); d.quizBest = Math.max(0, Math.min(100, Math.round(Number(d.quizBest) || 0))); });
}
function patchMod(fn){ return mutate("mod/state", MODDEF, d => { Object.keys(MODDEF).forEach(k => { if (k !== "ann" && !Array.isArray(d[k])) d[k] = []; });
  const keys = ["hidden","verified","suspended","resolved","locked"], before = {}; keys.forEach(k => before[k] = d[k].slice()); const ann0 = JSON.stringify(d.ann || null); fn(d);
  keys.forEach(k => { d[k] = (Array.isArray(d[k]) ? d[k] : []).slice(-1000); });
  const log = Array.isArray(d.log) ? d.log : [], now = Date.now(); keys.forEach(k => { (d[k] || []).forEach(v => { if (before[k].indexOf(v) < 0) log.push({at:now, by:S.uid, k, v, on:true}); }); before[k].forEach(v => { if ((d[k] || []).indexOf(v) < 0) log.push({at:now, by:S.uid, k, v, on:false}); }); });
  if (JSON.stringify(d.ann || null) !== ann0) log.push({at:now, by:S.uid, k:"ann", v:"", on:true}); d.log = log.slice(-300); }); }
/* ================= chrome ================= */
const app = $("#app");
function navItems(){
  const it = [{v:"market", i:I.grid, l:t("tab_market"), b:forumNewCount()}, {v:"inbox", i:I.chat, l:t("tab_inbox"), b:unreadN()}, {v:"learn", i:I.book, l:t("tab_learn")}, {v:"me", i:I.user, l:t("tab_me"), s:t("tab_me_short"), b:toConfirm().length}];
  if (S.isAdmin) it.push({v:"admin", i:I.shield, l:t("tab_admin")});
  return it;
}

function authTxt(k){
  const M = {
    en:{signin:"Sign in with Google", signin_s:"Sign in", signin_msg:"Sign in to message", signin_act:"Sign in to participate", signout:"Sign out", signing_in:"Signing in…", signed_out:"Signed out.", sign_err:"Sign-in cancelled or blocked. Allow popups and try again.", verify_h:"Verify your email", verify_p:"Your account email must be verified before posting or messaging."},
    fr:{signin:"Se connecter avec Google", signin_s:"Connexion", signin_msg:"Se connecter pour écrire", signin_act:"Se connecter pour participer", signout:"Déconnexion", signing_in:"Connexion…", signed_out:"Déconnecté.", sign_err:"Connexion annulée ou bloquée. Autorisez les fenêtres contextuelles et réessayez.", verify_h:"Vérifiez votre e-mail", verify_p:"Votre adresse e-mail doit être vérifiée avant de publier ou d’envoyer des messages."},
    pt:{signin:"Iniciar sessão com Google", signin_s:"Entrar", signin_msg:"Iniciar sessão para contactar", signin_act:"Iniciar sessão para participar", signout:"Sair", signing_in:"A iniciar sessão…", signed_out:"Sessão terminada.", sign_err:"Início de sessão cancelado ou bloqueado. Permita janelas pop-up e tente novamente.", verify_h:"Verifique o seu e-mail", verify_p:"O seu e-mail tem de estar verificado antes de publicar ou enviar mensagens."}
  };
  return ((M[S.lang] || M.en)[k]) || M.en[k] || k;
}
function renderAuthSlot(){
  const slot = $("#authSlot"); if (!slot) return;
  if (!S.authReady){ slot.innerHTML = `<span class="muted tiny">…</span>`; return; }
  if (!S.uid){
    slot.innerHTML = `<button class="btn ghost sm" type="button" data-act="signIn">${esc(authTxt("signin_s"))}</button>`;
    return;
  }
  const u = S.authUser || {};
  const label = (myP() && myP().name) || u.displayName || u.email || t("tab_me");
  const av = u.photoURL ? `<img src="${esc(u.photoURL)}" alt="" referrerpolicy="no-referrer">` : `<span class="auth-av" aria-hidden="true">${initials(label)}</span>`;
  slot.innerHTML = `<div class="auth-wrap"><button class="auth-chip" type="button" data-go="me" title="${esc(label)}">${av}<span class="auth-name">${esc(label)}</span></button><button class="btn ghost sm" type="button" data-act="signOut">${esc(authTxt("signout"))}</button></div>`;
}

function renderChrome(){
  const cur = v => S.view === v ? ' aria-current="page"' : "";
  const badge = n => n ? `<span class="badge" aria-label="${n} unread">${n > 9 ? "9+" : n}</span>` : "";
  $("#tabs").innerHTML = navItems().map(x => `<button class="tab" type="button" data-go="${x.v}"${cur(x.v)}>${esc(x.l)}${badge(x.b)}</button>`).join("");
  const bn = navItems().filter(x => x.v !== "admin");
  bn.splice(2, 0, {v:"post", i:I.plus, l:t("tab_post"), post:true});
  $("#bottomnav").innerHTML = bn.map(x => `<button class="tab${x.post?" post-tab":""}" type="button" data-go="${x.v}"${cur(x.v)}><span class="ico">${x.i(22)}</span><span>${esc(x.s || x.l)}</span>${badge(x.b)}</button>`).join("");
  $("#barPost").innerHTML = I.plus(18) + `<span>${esc(t("post_cta"))}</span>`;
  $("#barPost").setAttribute("aria-current", S.view === "post" ? "page" : "false");
  const ls = $("#langSel"); ls.value = S.lang; ls.title = LANG_NAMES[S.lang]; $("#langLbl").textContent = t("lang_label");
  Array.prototype.forEach.call(ls.options, o => o.setAttribute("aria-label", LANG_NAMES[o.value]));
  document.documentElement.lang = S.lang;
  $(".skip").textContent = t("skip");
  $("#foot").innerHTML = `<p>${esc(t("foot"))}</p><p style="margin-top:8px">${esc(t("foot_rogeap"))} <a href="https://rogeap.org" target="_blank" rel="noopener noreferrer">rogeap.org</a> · <a href="https://rogeappfm.com" target="_blank" rel="noopener noreferrer">rogeappfm.com</a></p>`;
  renderAuthSlot();
  const net = $("#net"); const off = typeof navigator.onLine === "boolean" && !navigator.onLine; net.hidden = !off; net.textContent = off ? t("offline") : "";
}
function applyTheme(){ if (S.theme === "light" || S.theme === "dark") document.documentElement.setAttribute("data-theme", S.theme); else document.documentElement.removeAttribute("data-theme"); }

/* ================= dialogs ================= */
const dlg = $("#dlg");
let dlgOpener = null, dlgCtx = null, confirmRes = null;
function openDlg(html, ctx){
  $("#dlgBody").innerHTML = html;
  dlgCtx = ctx || null;
  if (!dlg.open && !dlg.classList.contains("fallback")){
    dlgOpener = document.activeElement;
    let ok = false;
    if (typeof dlg.showModal === "function"){ try { dlg.showModal(); ok = true; } catch(e){} }
    if (!ok){ dlg.classList.add("fallback"); dlg.setAttribute("open", ""); const sc = document.createElement("div"); sc.className = "dlg-scrim"; sc.addEventListener("click", closeDlg); document.body.appendChild(sc); }
  }
  $("#dlgBody").scrollTop = 0;
  const h = $("#dlgTitle"); if (h){ h.setAttribute("tabindex", "-1"); try { h.focus({preventScroll:true}); } catch(e){ h.focus(); } }
}
function closeDlg(){
  if (dlg.classList.contains("fallback")){ dlg.classList.remove("fallback"); dlg.removeAttribute("open"); const sc = $(".dlg-scrim"); if (sc) sc.remove(); afterClose(); }
  else if (dlg.open) dlg.close();
}
function afterClose(){
  $("#dlgBody").innerHTML = ""; dlgCtx = null;
  if (confirmRes){ const r = confirmRes; confirmRes = null; r(false); }
  const o = dlgOpener; dlgOpener = null;
  if (o && document.contains(o) && typeof o.focus === "function") { try { o.focus({preventScroll:true}); } catch(e){} }
}
const onDlgClick = e => { if (e.target === dlg) closeDlg(); };
dlg.addEventListener("close", afterClose);
dlg.addEventListener("click", onDlgClick);
docAdd("keydown", e => { if (e.key === "Escape" && dlg.classList.contains("fallback")) closeDlg(); });
function dlgHead(title, extra){ return `<div class="dlg-top"><div style="min-width:0">${extra||""}<h2 id="dlgTitle" style="font-size:1.45rem;margin-top:6px">${esc(title)}</h2></div><button class="iconbtn" type="button" data-act="closeDlg" aria-label="${esc(t("close"))}">${I.x(22)}</button></div>`; }
function ask(msg, yes, danger){
  return new Promise(res => {
    const prevOpener = dlg.open || dlg.classList.contains("fallback") ? null : document.activeElement;
    openDlg(`${dlgHead(t("confirm_q"))}<p style="margin:12px 0 18px">${esc(msg)}</p><div class="row"><button class="btn ${danger?"danger":""}" type="button" data-act="cyes">${esc(yes || t("yes"))}</button><button class="btn ghost" type="button" data-act="cno">${esc(t("no"))}</button></div>`);
    if (prevOpener) dlgOpener = prevOpener;
    confirmRes = res;
  });
}

/* ================= gates ================= */
function notice(h, p, btn){ return `<div class="empty"><h3>${esc(h)}</h3>${p?`<p class="muted">${esc(p)}</p>`:""}${btn||""}</div>`; }
function gate(need){
  if (S.dbState === "loading") return `<div class="feed">${'<div class="skel"></div>'.repeat(3)}</div>`;
  if (!S.db || !S.uid) return notice(t("signin_h"), t("signin_p"), `<button class="btn" type="button" data-act="signIn">${esc(authTxt("signin"))}</button>`);
  if (S.authUser && S.authUser.emailVerified === false) return notice(authTxt("verify_h"), authTxt("verify_p"));
  if (need === "read") return "";
  if (S.canWrite === false) return `<div class="banner warn"><div class="grow">${esc(t("readonly"))}</div></div>`;
  if (isSus(S.uid)) return `<div class="banner bad"><div class="grow">${esc(t("suspended"))}</div></div>`;
  if (need === "profile" && !myP()) return notice(t("need_profile_h"), t("need_profile_p"), `<button class="btn" type="button" data-act="goProfile">${esc(t("go_profile"))}</button>`);
  return "";
}
function gateSig(){ return [S.dbState, !!S.uid, S.canWrite, !!myP(), isSus(S.uid), S.isAdmin, S.loaded.listings, S.loaded.profiles].join(","); }

/* ================= market ================= */
function countryOpts(sel, withAll){
  const extra = {}; S.listings.forEach(l => { if (l.country && ROGEAP.indexOf(l.country) < 0) extra[l.country] = 1; });
  Object.keys(S.profiles).forEach(u => { const c = S.profiles[u].country; if (c && ROGEAP.indexOf(c) < 0) extra[c] = 1; });
  let h = withAll ? `<option value="all">${esc(t("any_country"))}</option>` : "";
  h += `<optgroup label="ROGEAP">` + ROGEAP.map(c => `<option value="${esc(c)}"${sel===c?" selected":""}>${esc(c)}</option>`).join("") + `</optgroup>`;
  const ex = Object.keys(extra).sort();
  if (withAll){ if (ex.length) h += `<optgroup label="—">` + ex.map(c => `<option value="${esc(c)}"${sel===c?" selected":""}>${esc(c)}</option>`).join("") + `</optgroup>`; }
  else h += `<option value="__other"${sel && ROGEAP.indexOf(sel) < 0 ? " selected" : ""}>${esc(t("other_country"))}</option>`;
  return h;
}
function catOpts(sel, withAll, withSvc){
  let h = withAll ? `<option value="all">${esc(t("any_cat"))}</option>` : "";
  const c = CATS.map(x => `<option value="${x}"${sel===x?" selected":""}>${esc(tm("cat",x))}</option>`).join("");
  if (withSvc) h += `<optgroup label="${esc(t("t_supply"))}">${c}</optgroup><optgroup label="${esc(t("t_service"))}">` + SERVICES.map(x => `<option value="${x}"${sel===x?" selected":""}>${esc(tm("svc",x))}</option>`).join("") + `</optgroup>`;
  else h += c;
  return h;
}
function activeFilterN(){ const f = S.filters; return (f.type!=="all") + (f.cat!=="all") + (f.country!=="all") + (!!f.q.trim()) + f.reserved + f.saved; }
function heroHtml(){
  const n = S.listings.filter(l => !lHidden(l) && stOf(l) === "active").length;
  return `<section class="hero">
    <div><h1>${esc(t("hero_h"))}</h1><p>${esc(t("hero_p"))}</p>
      <div class="row"><button class="btn" type="button" data-act="toFeed">${esc(t("hero_browse"))}</button><button class="btn ghost" type="button" data-go="post">${esc(t("post_cta"))}</button></div></div>
    <svg class="circuit" viewBox="0 0 440 300" role="img" aria-label="${esc(t("c_sup"))} / ${esc(t("c_col"))}">
      <path class="tr" d="M60 70 H150 L190 110 H250 L290 70 H380"/><path class="tr" d="M60 150 H130 L170 190 H270 L310 150 H380"/>
      <path class="tr" d="M60 230 H160 L200 190"/><path class="tr" d="M380 230 H300 L270 190"/><path class="tr" d="M220 110 V190" stroke-dasharray="4 8"/>
      ${[70,150,230].map(y => `<circle class="pad" cx="60" cy="${y}" r="11"/><circle class="pad" cx="380" cy="${y}" r="11"/>`).join("")}
      <rect x="185" y="125" width="70" height="50" rx="8" fill="var(--pcb)"/>
      <path d="M200 150h12l5-10 8 20 5-10h12" stroke="var(--on-pcb)" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <text class="lbl" x="40" y="30">${esc(t("c_sup"))}</text><text class="sub" x="40" y="46">${esc(t("c_sup_s"))}</text>
      <text class="lbl" x="400" y="30" text-anchor="end">${esc(t("c_col"))}</text><text class="sub" x="400" y="46" text-anchor="end">${esc(t("c_col_s"))}</text>
      <text class="sub" id="heroCount" x="220" y="285" text-anchor="middle">${esc(t("n_listings", n))}</text>
      <circle class="spark" r="6"><animateMotion dur="3.6s" repeatCount="indefinite" path="M60 150 H130 L170 190 H270 L310 150 H380"/></circle>
    </svg></section>`;
}
function renderMarket(){
  const f = S.filters, b = S.bizF, listings = S.mode === "listings";
  const wide = window.innerWidth > 760;
  app.innerHTML = `<div id="r-ann"></div><div id="r-onb"></div>${heroHtml()}
  <div id="feedTop"></div>
  <div class="mode" role="group" aria-label="${esc(t("m_listings"))} / ${esc(t("m_biz"))} / ${esc(t("m_forum"))}">
    <button type="button" data-act="mode" data-v="listings" aria-pressed="${listings}">${esc(t("m_listings"))}</button>
    <button type="button" data-act="mode" data-v="biz" aria-pressed="${S.mode === "biz"}">${esc(t("m_biz"))}</button>
    <button type="button" data-act="mode" data-v="forum" aria-pressed="${S.mode === "forum"}">${esc(t("m_forum"))}${forumNewCount() ? ` <span class="nbadge">${forumNewCount()}</span>` : ""}</button>
  </div>
  ${S.mode === "forum" ? `<div id="r-forum"></div>` : listings ? `
  <details class="filterbox" id="fbox"${wide ? " open" : ""}>
    <summary id="fsum">${esc(activeFilterN() ? t("filters_n", activeFilterN()) : t("filters"))}</summary>
    <div class="seg" role="group" aria-label="${esc(t("f_type"))}" style="margin-top:12px" id="typeChips">
      ${["all","supply","service","wanted"].map(v => `<button class="chip" type="button" data-act="ftype" data-v="${v}" aria-pressed="${f.type===v}">${esc(v==="all" ? t("all") : t("t_"+v))}</button>`).join("")}
    </div>
    <div class="filters">
      <div class="field wide"><label for="fq">${esc(t("search"))}</label><input type="search" id="fq" data-f="q" value="${esc(f.q)}" placeholder="${esc(t("search_ph"))}" autocomplete="off" enterkeyhint="search"></div>
      <div class="field"><label for="fcat">${esc(t("f_cat"))}</label><select id="fcat" data-f="cat">${catOpts(f.cat, true, true)}</select></div>
      <div class="field"><label for="fco">${esc(t("f_country"))}</label><select id="fco" data-f="country">${countryOpts(f.country, true)}</select></div>
      <div class="field"><label for="fsort">${esc(t("sort"))}</label><select id="fsort" data-f="sort">${["new","near","pasc","pdesc","free"].map(v => `<option value="${v}"${f.sort===v?" selected":""}>${esc(t("s_"+v))}</option>`).join("")}</select></div>
      <div class="row wide"><label class="check"><input type="checkbox" data-f="reserved"${f.reserved?" checked":""}>${esc(t("inc_reserved"))}</label>${S.uid ? `<label class="check"><input type="checkbox" data-f="saved"${f.saved?" checked":""}>${esc(t("saved_only"))}</label>` : ""}</div>
    </div>
  </details>` : `
  <div class="filterbox"><div class="filters" style="margin-top:0">
    <div class="field wide"><label for="bq">${esc(t("search"))}</label><input type="search" id="bq" data-b="q" value="${esc(b.q)}" placeholder="${esc(t("search_ph"))}" autocomplete="off"></div>
    <div class="field"><label for="bk">${esc(t("p_kind"))}</label><select id="bk" data-b="kind"><option value="all">${esc(t("any_kind"))}</option>${KINDS.map(k => `<option value="${k}"${b.kind===k?" selected":""}>${esc(tm("kind",k))}</option>`).join("")}</select></div>
    <div class="field"><label for="bc">${esc(t("f_country"))}</label><select id="bc" data-b="country">${countryOpts(b.country, true)}</select></div>
    <div class="row wide"><label class="check"><input type="checkbox" data-b="ver"${b.ver?" checked":""}>${esc(t("verified_only"))}</label></div>
  </div></div>`}
  ${S.mode === "forum" ? "" : `<div id="r-feed" aria-live="polite"></div>`}`;
  updateMarket();
}
function annHtml(){
  let h = "";
  const a = S.mod.ann;
  if (a && (a.en || a.fr || a.pt) && LS.get("ann-dismissed", 0) !== a.at){
    const txt = a[S.lang] || a.en || a.fr || a.pt;
    h += `<div class="banner warn" role="note"><div class="grow">${esc(txt)}</div><button class="iconbtn" type="button" data-act="annX" aria-label="${esc(t("close"))}" style="width:36px;height:36px">${I.x(18)}</button></div>`;
  }
  return h;
}
function updateMarket(){
  const ra = $("#r-ann"); if (ra) ra.innerHTML = annHtml();
  const hc = $("#heroCount"); if (hc) hc.textContent = t("n_listings", S.listings.filter(l => !lHidden(l) && stOf(l) === "active").length);
  const ro = $("#r-onb");
  if (ro) ro.innerHTML = (S.uid && S.db && S.loaded.profiles && !myP() && canAct()) ? `<div class="banner"><div class="grow"><b>${esc(t("onb_h"))}</b><br><span class="small">${esc(t("onb_p"))}</span></div><button class="btn sm" type="button" data-act="goProfile">${esc(t("go_profile"))}</button></div>` : "";
  const fs = $("#fsum"); if (fs) fs.textContent = activeFilterN() ? t("filters_n", activeFilterN()) : t("filters");
  $$("#typeChips .chip").forEach(c => c.setAttribute("aria-pressed", String(c.dataset.v === S.filters.type)));
  if (S.mode === "listings") updateFeed(); else if (S.mode === "forum") updateForumRegion(); else updateBiz();
}
function filteredListings(){
  const f = S.filters, words = f.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const saved = S.prefs.saved;
  let list = S.listings.filter(l => !lHidden(l) && !isBlocked(l.owner)).filter(l => { const s = stOf(l); return s === "active" || (f.reserved && s === "reserved"); })
    .filter(l => f.type === "all" || l.type === f.type)
    .filter(l => f.cat === "all" || l.category === f.cat || l.service === f.cat)
    .filter(l => f.country === "all" || l.country === f.country)
    .filter(l => !f.saved || saved.indexOf(l.key) >= 0);
  if (words.length) list = list.filter(l => { const hay = [l.title, l.description, l.city, l.country, l.coverage, catLabel(l), nameOf(l.owner)].join(" ").toLowerCase(); return words.every(w => hay.indexOf(w) >= 0); });
  const pv = l => l.priceType === "free" ? 0 : (l.price != null && l.price !== "" ? +l.price : null);
  if (f.sort === "pasc" || f.sort === "pdesc"){ const dir = f.sort === "pasc" ? 1 : -1; list.sort((a,b) => { const x = pv(a), y = pv(b); if (x === null && y === null) return b.createdAt - a.createdAt; if (x === null) return 1; if (y === null) return -1; return (x - y) * dir; }); }
  else if (f.sort === "near"){ const me = myP() || {}, sc = l => (me.city && l.city && l.city.trim().toLowerCase() === me.city.trim().toLowerCase() ? 2 : 0) + (me.country && l.country === me.country ? 1 : 0); list.sort((a,b) => (sc(b) - sc(a)) || ((b.createdAt||0) - (a.createdAt||0))); }
  else if (f.sort === "free") list.sort((a,b) => ((b.priceType === "free") - (a.priceType === "free")) || (b.createdAt - a.createdAt));
  else list.sort((a,b) => (b.createdAt||0) - (a.createdAt||0));
  return list;
}
function itemRow(l){
  const st = stOf(l), saved = S.prefs.saved.indexOf(l.key) >= 0;
  const img = l.photos[0] && !S.lite ? `<img src="${blob(l.photos[0])}" data-media-id="${esc(l.photos[0])}" alt="" loading="lazy" decoding="async" width="88" height="66">` : I.doc(28);
  const isNew = l.createdAt > S.newSince && l.owner !== S.uid;
  return `<article class="item t-${esc(l.type)}">
    <span class="rail" aria-hidden="true"></span>
    <button class="item-main" type="button" data-act="open" data-k="${esc(l.key)}">
      <span class="thumb">${img}</span>
      <span style="min-width:0"><span class="item-title">${esc(l.title)}</span>
        <span class="meta"><span class="tag ${esc(l.type)}">${esc(t("t_"+l.type+"_s"))}</span>${isNew?`<span class="tag new">${esc(t("new_tag"))}</span>`:""}${st!=="active"?`<span class="tag grey">${esc(tm("st",st))}</span>`:""}<span>${esc(catLabel(l))}</span><span>${esc([l.city,l.country].filter(Boolean).join(", "))}</span><span>${esc(nameOf(l.owner))}${isVer(l.owner)?" "+VER():""}</span><span>${esc(ago(l.createdAt))}</span></span></span>
      <span class="price">${esc(priceText(l))}</span>
    </button>
    ${S.uid && l.owner !== S.uid ? `<button class="iconbtn save" type="button" data-act="save" data-k="${esc(l.key)}" aria-pressed="${saved}" aria-label="${esc(saved ? t("saved") : t("save"))}: ${esc(l.title)}">${I.star(22, saved)}</button>` : `<span></span>`}
  </article>`;
}
function updateFeed(){
  const r = $("#r-feed"); if (!r) return;
  if (!S.loaded.listings){ r.innerHTML = S.dbState === "none" ? notice(t("signin_h"), t("signin_p")) : `<div class="feed">${'<div class="skel"></div>'.repeat(4)}</div>`; return; }
  const list = filteredListings(), shown = list.slice(0, S.feedLimit), n = activeFilterN();
  const canSS = S.uid && S.db && n && !S.prefs.searches.some(x => sameF(x.f, S.filters));
  r.innerHTML = ssChips() + `<div class="resultbar"><span class="muted small">${esc(t("n_listings", list.length))}</span><span class="row">${canSS ? `<button class="btn ghost sm" type="button" data-act="ssSave">${I.star(16)}<span>${esc(t("ss_save"))}</span></button>` : ""}${n ? `<button class="linkbtn small" type="button" data-act="clearF">${esc(t("clear"))}</button>` : ""}</span></div>` +
    (list.length ? `<div class="feed">${shown.map(itemRow).join("")}</div>${list.length > shown.length ? `<div class="more"><button class="btn ghost" type="button" data-act="more">${esc(t("show_more"))} (${list.length - shown.length})</button></div>` : ""}`
      : notice(t("empty_h"), t("empty_p"), `<div class="row" style="justify-content:center">${n?`<button class="btn ghost sm" type="button" data-act="clearF">${esc(t("clear"))}</button>`:""}<button class="btn sm" type="button" data-go="post">${esc(t("post_cta"))}</button></div>`));
}
/* ---- saved searches ---- */
const SSKEYS = ["type","cat","country","q"];
function sameF(a, b){ return SSKEYS.every(k => String(a[k] || "").trim() === String(b[k] || "").trim()); }
function matchF(l, f){ const words = String(f.q || "").trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (lHidden(l) || isBlocked(l.owner) || stOf(l) !== "active") return false;
  if (f.type && f.type !== "all" && l.type !== f.type) return false;
  if (f.cat && f.cat !== "all" && l.category !== f.cat && l.service !== f.cat) return false;
  if (f.country && f.country !== "all" && l.country !== f.country) return false;
  if (words.length){ const hay = [l.title, l.description, l.city, l.country, l.coverage, catLabel(l), nameOf(l.owner)].join(" ").toLowerCase(); if (!words.every(w => hay.indexOf(w) >= 0)) return false; }
  return true; }
function ssLabel(f){ const p = []; if (f.type && f.type !== "all") p.push(t("t_" + f.type + "_s")); if (f.cat && f.cat !== "all") p.push(CATS.indexOf(f.cat) >= 0 ? tm("cat", f.cat) : tm("svc", f.cat)); if (f.country && f.country !== "all") p.push(f.country); if (f.q) p.push("“" + f.q + "”"); return p.join(" · ") || t("ss_default"); }
function ssNew(s){ return S.listings.filter(l => l.owner !== S.uid && l.createdAt > (s.seen || 0) && matchF(l, s.f)).length; }
function ssChips(){ const ss = S.prefs.searches; if (!ss.length) return "";
  return `<div class="seg" style="margin:0 0 10px" aria-label="${esc(t("ss_h"))}" role="group">${ss.map(s => { const n = ssNew(s), on = sameF(s.f, S.filters);
    return `<span class="sschip${on ? " on" : ""}"><button type="button" data-act="ssApply" data-v="${esc(s.id)}" aria-pressed="${on}">${esc(ssLabel(s.f))}${n ? ` <span class="badge" aria-label="${esc(t("ss_new", n))}">${n}</span>` : ""}</button><button type="button" class="ssx" data-act="ssDel" data-v="${esc(s.id)}" aria-label="${esc(t("ss_del"))}: ${esc(ssLabel(s.f))}">×</button></span>`; }).join("")}</div>`; }
/* ---- matching ---- */
const MATCH_SVCS = ["collection","recycling","refurbish","repair","battery"];
function matchesFor(l){
  let pool = S.listings.filter(x => x.owner !== l.owner && !lHidden(x) && !isBlocked(x.owner) && stOf(x) === "active");
  if (l.type === "wanted") pool = pool.filter(x => x.type === "supply" && x.category === l.category);
  else if (l.type === "supply") pool = pool.filter(x => (x.type === "wanted" && x.category === l.category) || (x.type === "service" && MATCH_SVCS.indexOf(x.service) >= 0 && (x.category === l.category || x.country === l.country)));
  else pool = pool.filter(x => x.type === "supply" && (!l.category || x.category === l.category || l.category === "mixed"));
  return pool.sort((a,b) => ((b.country === l.country) - (a.country === l.country)) || (b.createdAt - a.createdAt)).slice(0, 4);
}
function activeCount(u){ return S.listings.filter(l => l.owner === u && !lHidden(l) && stOf(l) === "active").length; }
function updateBiz(){
  const r = $("#r-feed"); if (!r) return;
  if (!S.loaded.profiles){ r.innerHTML = `<div class="feed">${'<div class="skel"></div>'.repeat(3)}</div>`; return; }
  const b = S.bizF, words = b.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let ids = Object.keys(S.profiles).filter(u => S.profiles[u] && S.profiles[u].name && !isSus(u) && !isBlocked(u))
    .filter(u => b.kind === "all" || S.profiles[u].kind === b.kind)
    .filter(u => b.country === "all" || S.profiles[u].country === b.country)
    .filter(u => !b.ver || isVer(u));
  if (words.length) ids = ids.filter(u => { const p = S.profiles[u]; const hay = [p.name, p.city, p.country, p.about, tm("kind", p.kind)].join(" ").toLowerCase(); return words.every(w => hay.indexOf(w) >= 0); });
  ids.sort((a,c) => (isVer(c) - isVer(a)) || (activeCount(c) - activeCount(a)) || String(S.profiles[a].name).localeCompare(String(S.profiles[c].name)));
  const hasBF = !!(b.q.trim() || b.kind !== "all" || b.country !== "all" || b.ver);
  r.innerHTML = `<div class="resultbar"><span class="muted small">${esc(t("n_biz", ids.length))}</span>${hasBF ? `<button class="linkbtn small" type="button" data-act="clearBizF">${esc(t("clear"))}</button>` : ""}</div>` + (ids.length ? `<div class="biz">${ids.map(u => { const p = S.profiles[u], n = activeCount(u);
    return `<button class="bizcard" type="button" data-act="profile" data-u="${esc(u)}"><span class="avatar" aria-hidden="true">${initials(p.name)}</span><span style="min-width:0"><b class="item-title" style="margin:0">${esc(p.name)} ${isVer(u)?VER():""}</b><span class="meta"><span>${esc(tm("kind",p.kind))}</span><span>${esc([p.city,p.country].filter(Boolean).join(", "))}</span></span><span class="meta" style="margin-top:4px">${starsHtml(u,true)}<span>${esc(t("n_listings", n))}</span></span></span></button>`; }).join("")}</div>` : notice(t("empty_biz"), "", hasBF ? `<button class="btn ghost sm" type="button" data-act="clearBizF">${esc(t("clear"))}</button>` : ""));
}

/* ================= listing dialog ================= */
function contactBtns(p, text){
  const tel = telHref(p.phone), wa = waHref(p.whatsapp, text), em = p.email ? "mailto:" + encodeURIComponent(p.email).replace(/%40/g,"@") : "", web = safeUrl(p.web);
  return [tel ? `<a class="btn ghost sm" href="${esc(tel)}">${esc(t("call"))}</a>` : "", wa ? `<a class="btn ghost sm" href="${esc(wa)}" target="_blank" rel="noopener noreferrer">${esc(t("whatsapp"))}</a>` : "",
    em ? `<a class="btn ghost sm" href="${esc(em)}">${esc(t("email"))}</a>` : "", web ? `<a class="btn ghost sm" href="${esc(web)}" target="_blank" rel="noopener noreferrer">${esc(t("website"))}</a>` : ""].join("");
}
function openListing(key){
  const l = findL(key); if (!l){ toast(t("saved_gone")); return; }
  if (lHidden(l) && l.owner !== S.uid && !S.isAdmin){ toast(t("saved_gone")); return; }
  const st = stOf(l), mine = l.owner === S.uid, p = S.profiles[l.owner] || {}, saved = S.prefs.saved.indexOf(l.key) >= 0;
  const photos = S.lite ? [] : l.photos;
  const kv = [
    [t("location"), [l.city, l.country].filter(Boolean).join(", ")],
    [l.type === "service" ? t("f_svc") : t("f_cat"), catLabel(l)],
    l.type === "service" && l.category ? [t("f_items"), tm("cat", l.category)] : null,
    qtyText(l.quantity, l.unit) ? [t("quantity"), qtyText(l.quantity, l.unit)] : null,
    l.condition ? [t("f_cond"), tm("cond", l.condition)] : null,
    l.coverage ? [t("f_cover"), l.coverage] : null,
    dealsOn(l).length ? [t("me_deals"), t("n_deals", dealsOn(l).length)] : null,
    [t("posted"), fmtDate(l.createdAt)],
    l.updatedAt && l.updatedAt - l.createdAt > 60000 ? [t("updated_at"), ago(l.updatedAt)] : null
  ].filter(Boolean).map(r => `<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join("");
  const tags = `<div class="row"><span class="tag ${esc(l.type)}">${esc(t("t_"+l.type))}</span>${st !== "active" ? `<span class="tag grey">${esc(tm("st", st))}</span>` : ""}${lHidden(l) ? `<span class="tag bad">${esc(t("hidden_tag"))}</span>` : ""}${l._legacy ? `<span class="tag grey">${esc(t("legacy"))}</span>` : ""}</div>`;
  let acts = "";
  const K = esc(l.key);
  if (mine && !l._legacy){
    acts = `<div class="banner" style="margin-top:6px"><div class="grow small">${esc(t("own_listing"))} ${st === "active" ? esc(t("expires_in", daysLeft(l))) : st === "expired" ? esc(t("expired_note")) : ""}</div></div>
    <div class="actions">
      <button class="btn sm" type="button" data-act="edit" data-k="${K}">${esc(t("edit"))}</button>
      ${st === "expired" ? `<button class="btn sm" type="button" data-act="renew" data-k="${K}">${esc(t("renew"))}</button>` : ""}
      ${st === "active" ? `<button class="btn ghost sm" type="button" data-act="deal" data-mode="reserve" data-k="${K}">${esc(t("reserve"))}</button>` : ""}
      ${st === "reserved" ? `<button class="btn ghost sm" type="button" data-act="setst" data-v="active" data-k="${K}">${esc(t("unreserve"))}</button>` : ""}
      ${st !== "closed" ? `<button class="btn ghost sm" type="button" data-act="deal" data-mode="complete" data-k="${K}">${esc(t("complete"))}</button>` : ""}
      ${st === "closed" || st === "completed" ? `<button class="btn ghost sm" type="button" data-act="setst" data-v="active" data-k="${K}">${esc(t("reopen"))}</button>` : `<button class="btn ghost sm" type="button" data-act="setst" data-v="closed" data-k="${K}">${esc(t("close_l"))}</button>`}
      <button class="btn ghost sm" type="button" data-act="share" data-k="${K}">${esc(t("share"))}</button>
      <button class="btn danger sm" type="button" data-act="delL" data-k="${K}">${esc(t("del"))}</button>
    </div>`;
  } else if (!mine){
    const can = canAct();
    acts = `<div class="actions">
      ${can && myP() ? `<button class="btn" type="button" data-act="msg" data-u="${esc(l.owner)}" data-k="${K}">${I.chat(18)}<span>${esc(t("message_owner"))}</span></button>` : can ? `<button class="btn" type="button" data-act="goProfile">${esc(t("go_profile"))}</button>` : !S.uid ? `<button class="btn" type="button" data-act="signIn">${I.chat(18)}<span>${esc(authTxt("signin_msg"))}</span></button>` : ""}
      ${contactBtns(p, l.title)}
    </div>
    <div class="actions">
      ${S.uid ? `<button class="btn ghost sm" type="button" data-act="save" data-k="${K}" aria-pressed="${saved}">${I.star(16, saved)}<span>${esc(saved ? t("saved") : t("save"))}</span></button>` : ""}
      <button class="btn ghost sm" type="button" data-act="share" data-k="${K}">${esc(t("share"))}</button>
      ${can ? `<button class="btn ghost sm" type="button" data-act="report" data-type="listing" data-k="${K}" data-u="${esc(l.owner)}">${esc(t("report"))}</button>` : ""}
    </div>`;
  }
  if (l.type !== "service") acts += safetyHtml(l.category, false);
  const kc = CONTACTS[l.country], kn = kc && (kc.lists || []).reduce((a, x) => a + x.items.length, 0);
  if (l.type !== "service" && kn) acts += `<div class="banner" style="margin-top:14px"><div class="grow small">${esc(t("k_in_country", l.country))} · ${esc(t("k_n_entries", kn))}</div><button class="btn ghost sm" type="button" data-act="kOpen" data-v="${esc(l.country)}">${esc(t("k_open_country"))}</button></div>`;
  const mt = lHidden(l) || l._legacy ? [] : matchesFor(l);
  if (mt.length) acts += `<h3 style="margin-top:22px">${esc(t("matches_h"))}</h3><p class="muted small">${esc(t("matches_p"))}</p><div class="feed" style="margin-top:8px">${mt.map(itemRow).join("")}</div>`;
  if (S.isAdmin && !mine) acts += `<div class="actions"><button class="btn danger sm" type="button" data-act="modHide" data-k="${K}">${esc(isHidden(l.key) ? t("a_unhide") : t("a_hide"))}</button></div>`;
  openDlg(`${dlgHead(l.title, tags)}
    ${photos.length ? `<div class="gallery${photos.length > 1 ? " multi" : ""}">${photos.map((id, i) => `<button type="button" class="zoombtn" data-act="zoom" data-k="${esc(l.key)}" data-i="${i}" aria-label="${esc(t("zoom"))} (${esc(t("photo_n", i + 1, photos.length))})"><img src="${blob(id)}" data-media-id="${esc(id)}" alt="" loading="lazy" decoding="async"></button>`).join("")}</div>` : ""}
    <p style="font-family:var(--display);font-weight:800;font-size:1.3rem;margin-top:10px">${esc(priceText(l))}</p>
    ${l.description ? `<p style="white-space:pre-wrap;margin-top:10px">${esc(l.description)}</p>` : ""}
    <dl class="kv">${kv}</dl>
    <div class="ownercard"><span class="avatar" aria-hidden="true">${initials(nameOf(l.owner))}</span><div class="grow"><b>${esc(nameOf(l.owner))}</b> ${isVer(l.owner) ? VER() : ""}<div class="meta">${p.kind ? `<span>${esc(tm("kind", p.kind))}</span>` : ""}${starsHtml(l.owner, true)}</div></div>${S.profiles[l.owner] ? `<button class="btn ghost sm" type="button" data-act="profile" data-u="${esc(l.owner)}">${esc(t("view_biz"))}</button>` : ""}</div>
    ${acts}`, {type:"listing", key});
}

/* ================= profile dialog ================= */
function openProfile(u){
  const mine = u === S.uid;
  const p = mine ? (myP() || S.profiles[u]) : S.profiles[u]; if (!p) return;
  const r = rating(u);
  const ls = S.listings.filter(l => l.owner === u && !lHidden(l) && stOf(l) === "active");
  const svcs = Array.from(new Set(ls.filter(l => l.type === "service").map(l => tm("svc", l.service))));
  const revs = validReviews(u).sort((a,b) => b.at - a.at).slice(0, 20);
  openDlg(`${dlgHead(p.name, `<div class="row">${isVer(u) ? `<span class="tag ok">${I.check(14)} ${esc(t("verified"))}</span>` : ""}<span class="tag grey">${esc(tm("kind", p.kind))}</span></div>`)}
    <div class="meta" style="margin-top:8px"><span>${esc([p.city, p.country].filter(Boolean).join(", "))}</span>${p.createdAt ? `<span>${esc(t("member_since", fmtDate(p.createdAt, {month:"long", year:"numeric"})))}</span>` : ""}${starsHtml(u)}</div>
    ${p.about ? `<p style="white-space:pre-wrap;margin-top:12px">${esc(p.about)}</p>` : ""}
    ${svcs.length ? `<div class="row" style="margin-top:12px">${svcs.map(s => `<span class="tag service">${esc(s)}</span>`).join("")}</div>` : ""}
    <div class="actions">${!mine && canAct() && myP() ? `<button class="btn" type="button" data-act="msg" data-u="${esc(u)}" data-k="">${I.chat(18)}<span>${esc(t("message"))}</span></button>` : !mine && canAct() ? `<button class="btn" type="button" data-act="goProfile">${esc(t("go_profile"))}</button>` : !mine && !S.uid ? `<button class="btn" type="button" data-act="signIn">${I.chat(18)}<span>${esc(authTxt("signin_msg"))}</span></button>` : ""}${contactBtns(p)}${!mine && canAct() ? `<button class="btn ghost sm" type="button" data-act="report" data-type="user" data-k="${esc(u)}" data-u="${esc(u)}">${esc(t("report"))}</button>` : ""}${!mine && S.uid && S.db ? `<button class="btn ghost sm" type="button" data-act="block" data-u="${esc(u)}">${esc(isBlocked(u) ? t("unblock") : t("block"))}</button>` : ""}
      ${S.isAdmin && !mine ? `<button class="btn ghost sm" type="button" data-act="modVer" data-u="${esc(u)}">${esc(isVer(u) ? t("a_unverify") : t("a_verify"))}</button>` : ""}</div>
    <h3 style="margin-top:22px">${esc(t("m_listings"))} <span class="muted small">(${ls.length})</span></h3>
    ${ls.length ? `<div class="feed" style="margin-top:8px">${ls.slice(0, 12).map(itemRow).join("")}</div>` : `<p class="muted small" style="margin-top:6px">${esc(t("my_none"))}</p>`}
    <h3 style="margin-top:22px">${esc(t("reviews"))} ${r.n ? starsHtml(u) : ""}</h3><p class="muted tiny">${esc(t("reviews_note"))}</p>
    ${revs.length ? `<ul class="list">${revs.map(x => `<li><div class="row between"><b>${esc(nameOf(x.by))}</b><span class="stars" aria-label="${esc(t("stars_n", x.stars))}">${"★".repeat(x.stars)}<span class="muted">${"★".repeat(5 - x.stars)}</span></span></div>${x.text ? `<p style="margin-top:4px;white-space:pre-wrap">${esc(x.text)}</p>` : ""}<div class="muted tiny">${esc(fmtDate(x.at))}</div></li>`).join("")}</ul>` : `<p class="muted small" style="margin-top:6px">${esc(t("no_reviews"))}</p>`}
  `, {type:"profile", u});
}
/* ================= share / report / deal / review ================= */
async function shareListing(key){
  const l = findL(key); if (!l) return;
  const url = ART_URL + "#l-" + l.id, text = l.title + " — E-Waste Link";
  if (navigator.share && window.matchMedia && matchMedia("(pointer:coarse)").matches){
    try { await navigator.share({title: l.title, text, url}); return; } catch(e){ if (e && e.name === "AbortError") return; }
  }
  openDlg(`${dlgHead(t("share_h"))}<p class="muted small" style="margin-top:6px">${esc(l.title)}</p>
    <div class="copybox"><label class="sr" for="shareUrl">${esc(t("copy_manual"))}</label><input type="text" id="shareUrl" readonly value="${esc(url)}"><button class="btn" type="button" data-act="copy">${esc(t("copy"))}</button></div>
    <div class="actions"><a class="btn ghost" href="https://wa.me/?text=${encodeURIComponent(text + " " + url)}" target="_blank" rel="noopener noreferrer">${esc(t("share_wa"))}</a></div>`);
}
async function shareUrl(title, url){
  if (navigator.share && window.matchMedia && matchMedia("(pointer:coarse)").matches){ try { await navigator.share({title, url}); return; } catch(e){ if (e && e.name === "AbortError") return; } }
  openDlg(`${dlgHead(t("share"))}<p class="muted small" style="margin-top:6px">${esc(title)}</p>
    <div class="copybox"><label class="sr" for="shareUrl">${esc(t("copy_manual"))}</label><input type="text" id="shareUrl" readonly value="${esc(url)}"><button class="btn" type="button" data-act="copy">${esc(t("copy"))}</button></div>
    <div class="actions"><a class="btn ghost" href="https://wa.me/?text=${encodeURIComponent(title + " " + url)}" target="_blank" rel="noopener noreferrer">${esc(t("share_wa"))}</a></div>`);
}
async function copyLink(){
  const inp = $("#shareUrl"); if (!inp) return;
  let ok = false;
  try { if (navigator.clipboard && navigator.clipboard.writeText){ await navigator.clipboard.writeText(inp.value); ok = true; } } catch(e){}
  if (!ok){ try { inp.focus(); inp.select(); inp.setSelectionRange(0, 9999); ok = document.execCommand("copy"); } catch(e){} }
  if (ok) toast(t("copied")); else { inp.focus(); inp.select(); toast(t("copy_manual")); }
}
function openReport(type, target, owner){
  if (S.myReports.some(r => r.target === target)){ toast(t("rep_already")); return; }
  openDlg(`${dlgHead(t("rep_h"))}${type === "topic" || type === "reply" || type === "listing" ? `<p class="small muted" style="margin-top:6px">${targetLabel(type, target)}</p>` : type === "correction" ? `<p class="small muted" style="margin-top:6px">${esc(t("corr_p"))}<br><b>${esc(target)}</b></p>` : ""}
    <fieldset style="border:0;padding:0;margin:14px 0 0"><legend class="lab">${esc(t("rep_reason"))}</legend>
      ${REASONS.map((r,i) => `<label class="check" style="display:flex"><input type="radio" name="rr" value="${r}"${i===0?" checked":""}> ${esc(tm("rr", r))}</label>`).join("")}</fieldset>
    <div class="field" style="margin-top:12px"><label for="rnote">${esc(t("rep_note"))}</label><textarea id="rnote" maxlength="1000"></textarea></div>
    <div class="actions"><button class="btn" type="button" data-act="repSend" data-type="${esc(type)}" data-k="${esc(target)}" data-u="${esc(owner||"")}">${esc(t("rep_send"))}</button><button class="btn ghost" type="button" data-act="closeDlg">${esc(t("f_cancel"))}</button></div>`);
}
async function sendReport(el){
  const reason = (document.querySelector('input[name="rr"]:checked') || {}).value || "other";
  const item = {id: rid(), type: el.dataset.type, target: el.dataset.k, owner: el.dataset.u || "", reason, note: ($("#rnote").value || "").trim().slice(0, 1000), at: Date.now()};
  el.disabled = true;
  try { await mutate(myPath("reports"), {items:[]}, d => { d.items = (d.items || []).concat(item).slice(-200); fitItems(d, "items"); }); closeDlg(); toast(t("rep_sent")); }
  catch(e){ el.disabled = false; fail(e); }
}
function openDeal(key, mode, preset){
  const l = findL(key); if (!l) return;
  const cands = []; threadsFor(key).forEach(th => { if (cands.indexOf(th.other) < 0 && !isBlocked(th.other)) cands.push(th.other); });
  if (preset && cands.indexOf(preset) < 0) cands.unshift(preset);
  const pre = preset || l.reservedFor || cands[0] || "";
  const complete = mode === "complete";
  openDlg(`${dlgHead(complete ? t("deal_comp_h") : t("deal_res_h"))}<p class="muted small" style="margin-top:6px">${esc(l.title)}</p>
    <fieldset style="border:0;padding:0;margin:14px 0 0"><legend class="lab">${esc(t("deal_with"))}</legend>
      ${cands.map(u => `<label class="check" style="display:flex"><input type="radio" name="dw" value="${esc(u)}"${pre===u?" checked":""}> ${esc(nameOf(u))}</label>`).join("")}
      <label class="check" style="display:flex"><input type="radio" name="dw" value=""${!pre?" checked":""}> ${esc(t("deal_outside"))}</label></fieldset>
    ${complete ? `<div class="field" style="margin-top:12px"><label for="dq">${esc(t("deal_qty"))}</label><div class="inline"><input type="text" id="dq" inputmode="decimal" autocomplete="off" value="${l.quantity != null ? esc(l.quantity) : ""}" aria-describedby="h-dq e-dq"><select id="du" aria-label="${esc(t("f_unit"))}">${UNITS.map(u => `<option value="${u}"${(l.unit||"units")===u?" selected":""}>${esc(tm("unit",u))}</option>`).join("")}</select></div><span class="hint" id="h-dq">${esc(t("deal_qty_h"))}</span><span class="err" id="e-dq" role="alert"></span></div>
      <div style="margin-top:12px"><label class="check"><input type="checkbox" id="dkeep"${l.type !== "supply" ? " checked" : ""}> ${esc(t("deal_keep"))}</label><p class="hint">${esc(t("deal_keep_h"))}</p></div>` : ""}
    <div class="actions"><button class="btn" type="button" data-act="dealSave" data-mode="${mode}" data-k="${esc(key)}">${esc(t("deal_save"))}</button><button class="btn ghost" type="button" data-act="closeDlg">${esc(t("f_cancel"))}</button></div>`);
}
async function saveDeal(el){
  const l = findL(el.dataset.k); if (!l || l.owner !== S.uid) return;
  const w = (document.querySelector('input[name="dw"]:checked') || {}).value || "";
  el.disabled = true;
  try {
    if (el.dataset.mode === "complete"){
      const raw = (($("#dq") || {}).value || "").trim(), q = raw === "" ? null : parseNum(raw);
      if (q !== null && (isNaN(q) || q < 0)){ $("#e-dq").textContent = t("f_price_err"); el.disabled = false; return; }
      const keep = !!($("#dkeep") || {}).checked, unit = ($("#du") || {}).value || "units", now = Date.now();
      const deal = {id: rid(), lid: l.id, title: l.title, type: l.type, category: l.category || "", service: l.service || "", country: l.country || "", with: w, qty: q, unit, at: now};
      await mutate(myPath("listings"), LDEF, d => { lDoc(d); d.deals.push(deal); d.deals = d.deals.slice(-200); fitItems(d, "deals");
        const x = d.items.find(i => i.id === l.id); if (x){ if (keep){ if (x.status === "reserved") x.status = "active"; x.reservedFor = null; } else { x.status = "completed"; x.completedWith = w; x.completedQty = q; x.completedUnit = unit; x.completedAt = now; x.reservedFor = null; } x.updatedAt = now; } });
      closeDlg(); toast(t("deal_done"));
    } else {
      await patchListing(l.id, {status:"reserved", reservedFor:w});
      closeDlg(); toast(t("status_saved"));
    }
  } catch(e){ el.disabled = false; fail(e); }
}
function myReview(about, dk){ return S.reviews.find(r => r.by === S.uid && r.about === about && (r.deal === dk || (!r.deal && dk && r.lk && S.deals.some(d => d.key === dk && lkey(d.owner, d.lid) === r.lk)))); }
function openReview(about, dk){
  const d = S.deals.find(x => x.key === dk); if (!d) return;
  const ex = myReview(about, dk) || {stars:0, text:""};
  openDlg(`${dlgHead(t("review_h", nameOf(about)))}<p class="muted small" style="margin-top:6px">${esc(d.title)}</p>
    <fieldset style="border:0;padding:0;margin:14px 0 0"><legend class="lab">${esc(t("review_stars"))}</legend>
      <div class="starpick">${[5,4,3,2,1].map(n => `<input type="radio" name="rs" id="rs${n}" value="${n}"${ex.stars===n?" checked":""}><label for="rs${n}" aria-label="${esc(t("stars_n", n))}">★</label>`).join("")}</div></fieldset>
    <div class="field" style="margin-top:12px"><label for="rtext">${esc(t("review_text"))}</label><textarea id="rtext" maxlength="1500">${esc(ex.text)}</textarea></div>
    <p class="err" id="e-rs" role="alert"></p>
    <div class="actions"><button class="btn" type="button" data-act="revSend" data-u="${esc(about)}" data-k="${esc(dk)}">${esc(t("review_send"))}</button><button class="btn ghost" type="button" data-act="closeDlg">${esc(t("f_cancel"))}</button></div>`);
}
async function sendReview(el){
  const stars = +((document.querySelector('input[name="rs"]:checked') || {}).value || 0);
  if (!stars){ $("#e-rs").textContent = t("required") + ": " + t("review_stars"); return; }
  const about = el.dataset.u, dk = el.dataset.k, deal = S.deals.find(x => x.key === dk), text = ($("#rtext").value || "").trim().slice(0, 1500);
  if (!deal) return;
  const ex = myReview(about, dk);
  el.disabled = true;
  try {
    await mutate(myPath("reviews"), {items:[], confirms:[]}, d => { d.items = Array.isArray(d.items) ? d.items : []; if (!Array.isArray(d.confirms)) d.confirms = [];
      const i = ex ? d.items.findIndex(r => r.id === ex.id) : -1;
      const item = {id: i >= 0 ? d.items[i].id : rid(), about, deal: dk, lk: lkey(deal.owner, deal.lid), stars, text, at: Date.now()};
      if (i >= 0) d.items[i] = item; else d.items.push(item);
      if (deal.with === S.uid && d.confirms.indexOf(dk) < 0) d.confirms.push(dk);
      d.items = d.items.slice(-200); d.confirms = d.confirms.slice(-500);
      fitItems(d, "items"); });
    closeDlg(); toast(t("review_done"));
  } catch(e){ el.disabled = false; fail(e); }
}
function dealsOn(l){ return S.deals.filter(d => d.owner === l.owner && d.lid === l.id); }
async function confirmDeal(dk){
  try { await mutate(myPath("reviews"), {items:[], confirms:[]}, d => { if (!Array.isArray(d.items)) d.items = []; d.confirms = (Array.isArray(d.confirms) ? d.confirms : []).filter(x => x !== dk).concat(dk).slice(-500); });
    toast(t("deal_confirm_done")); } catch(e){ fail(e); }
}
async function removeDeal(dk){
  const d = S.deals.find(x => x.key === dk); if (!d || d.owner !== S.uid) return;
  if (!(await ask(t("deal_remove_q"), t("deal_remove"), true))) return;
  try { await mutate(myPath("listings"), LDEF, doc => { lDoc(doc); doc.deals = doc.deals.filter(x => x.id !== d.id);
      if (d.synth){ const x = doc.items.find(i => i.id === d.lid); if (x){ x.completedWith = null; x.completedQty = null; x.dealCleared = true; } } });
    toast(t("deal_removed")); } catch(e){ fail(e); }
}
/* ================= post / edit ================= */
function blankForm(type){
  const me = myP() || {};
  return {id:null, type: type || "supply", title:"", category:"solar_panel", service:"collection", quantity:"", unit:"units", condition:"working", priceType: type === "supply" || !type ? "free" : "negotiable", price:"", currency: guessCurrency(me.country) || "XOF",
    country: me.country || "", countryOther:"", city: me.city || "", coverage:"", description:"", photos:[], newPhotos:[], removed:[]};
}
function formFromListing(l){
  const f = blankForm(l.type);
  ["id","type","title","category","service","condition","priceType","currency","country","city","coverage","description","unit"].forEach(k => { if (l[k] != null) f[k] = l[k]; });
  f.quantity = l.quantity != null ? String(l.quantity) : ""; f.price = l.price != null ? String(l.price) : "";
  if (f.country && ROGEAP.indexOf(f.country) < 0){ f.countryOther = f.country; f.country = "__other"; }
  f.photos = (l.photos || []).slice(); f.editing = true;
  return f;
}
function guessCurrency(c){
  if (!c) return null;
  if (["Benin","Burkina Faso","Côte d’Ivoire","Guinea-Bissau","Mali","Niger","Senegal","Togo"].indexOf(c) >= 0) return "XOF";
  if (["Cameroon","Central African Republic","Chad"].indexOf(c) >= 0) return "XAF";
  return {Nigeria:"NGN", Ghana:"GHS", "The Gambia":"GMD", Guinea:"GNF", Liberia:"LRD", "Sierra Leone":"SLE", "Cabo Verde":"CVE", Mauritania:"MRU"}[c] || null;
}
function saveDraft(){ const f = S.form; if (!f || f.editing) return; const d = Object.assign({}, f); delete d.newPhotos; delete d.removed; LS.set("draft", d); }
const saveDraftSoon = (() => { let tm; return () => { clearTimeout(tm); tm = setTimeout(saveDraft, 500); }; })();
function renderPost(){
  const g = gate("profile");
  if (g){ app.innerHTML = `<section class="page"><div class="page-head"><h2 tabindex="-1" id="pageTitle">${esc(t("post_cta"))}</h2></div>${g}</section>`; return; }
  let restored = false;
  if (!S.form){
    const d = LS.get("draft", null);
    if (d && d.title !== undefined && (d.title || d.description)){ S.form = Object.assign(blankForm(d.type), d, {newPhotos:[], removed:[], editing:false}); restored = true; }
    else S.form = blankForm("supply");
  }
  const f = S.form, ty = f.type;
  const sel = (k, opts) => opts.map(o => `<option value="${esc(o[0])}"${String(f[k])===String(o[0])?" selected":""}>${esc(o[1])}</option>`).join("");
  const fld = (id, label, inner, req, full, hint) => `<div class="field${full?" full":""}"><label for="${id}">${esc(label)}${req?` <span class="req" aria-hidden="true">*</span>`:""}</label>${inner}${hint?`<span class="hint" id="h-${id}">${esc(hint)}</span>`:""}<span class="err" id="e-${id}" role="alert"></span></div>`;
  const ptOpts = ty === "supply" ? [["free",t("pt_free")],["sale",t("pt_sale")],["negotiable",t("pt_neg")]] : [["negotiable",t("pt_neg")],["sale",t("pt_sale")],["free",t("pt_free")]];
  app.innerHTML = `<section class="page">
    <div class="page-head"><div><h2 tabindex="-1" id="pageTitle">${esc(f.editing ? t("edit_h") : t("post_cta"))}</h2></div>${f.editing ? `<button class="btn ghost sm" type="button" data-act="cancelEdit">${esc(t("f_cancel"))}</button>` : ""}</div>
    ${!f.editing && ty !== "discussion" ? `<div class="tplbox"><span class="lab small">${esc(t("tpl_h"))}</span><div class="seg" role="group" aria-label="${esc(t("tpl_h"))}" style="margin-top:6px">${TEMPLATES.map(x => `<button class="chip" type="button" data-act="tpl" data-v="${x.id}">${esc(tm("tpl", x.id))}</button>`).join("")}</div></div>` : ""}
    ${restored ? `<div class="banner" style="margin:0 0 16px"><div class="grow small">${esc(t("draft_restored"))}</div><button class="linkbtn small" type="button" data-act="discardDraft">${esc(t("discard_draft"))}</button></div>` : ""}
    <form class="panel" id="postForm" novalidate onsubmit="return false"><div class="form">
      <fieldset class="full" style="border:0;padding:0;margin:0"><legend class="lab">${esc(t("f_type"))}</legend>
        <div class="typepick" style="margin-top:8px">${(f.editing ? ["supply","service","wanted"] : ["supply","service","wanted","discussion"]).map(v => `<button type="button" class="typeopt ${v}" data-act="ptype" data-v="${v}" aria-pressed="${ty===v}"${f.editing?" disabled":""}><b>${esc(t("t_"+v))}</b><span class="muted small">${esc(t("t_"+v+"_d"))}</span></button>`).join("")}</div></fieldset>
      ${ty === "discussion" ? discussionFormHtml(f) : `
      ${fld("fTitle", t("f_title"), `<input type="text" id="fTitle" data-k="title" maxlength="120" value="${esc(f.title)}" placeholder="${esc(t("f_title_ph"))}" aria-describedby="e-fTitle">`, true, true)}
      ${ty === "service"
        ? fld("fSvc", t("f_svc"), `<select id="fSvc" data-k="service">${sel("service", SERVICES.map(s => [s, tm("svc",s)]))}</select>`, true) + fld("fCat", t("f_items"), `<select id="fCat" data-k="category">${sel("category", CATS.map(c => [c, tm("cat",c)]))}</select>`) + fld("fCover", t("f_cover"), `<input type="text" id="fCover" data-k="coverage" maxlength="160" value="${esc(f.coverage)}" placeholder="${esc(t("f_cover_ph"))}">`, false, true)
        : fld("fCat", t("f_cat"), `<select id="fCat" data-k="category">${sel("category", CATS.map(c => [c, tm("cat",c)]))}</select>`, true) +
          fld("fQty", t("f_qty"), `<div class="inline"><input type="text" id="fQty" data-k="quantity" inputmode="decimal" autocomplete="off" value="${esc(f.quantity)}" aria-describedby="e-fQty"><select id="fUnit" data-k="unit" aria-label="${esc(t("f_unit"))}">${sel("unit", UNITS.map(u => [u, tm("unit",u)]))}</select></div>`) +
          (ty === "supply" ? fld("fCond", t("f_cond"), `<select id="fCond" data-k="condition">${sel("condition", CONDITIONS.map(c => [c, tm("cond",c)]))}</select>`) : "")}
      ${fld("fPt", t("f_pt"), `<select id="fPt" data-k="priceType">${sel("priceType", ptOpts)}</select>`)}
      <div class="field" id="amtWrap"${f.priceType==="free"?" hidden":""}><label for="fAmt">${esc(t("f_amount"))}${f.priceType==="sale"?` <span class="req" aria-hidden="true">*</span>`:""}</label><div class="inline"><input type="text" id="fAmt" data-k="price" inputmode="decimal" autocomplete="off" value="${esc(f.price)}" aria-describedby="e-fAmt h-fAmt"><select id="fCur" data-k="currency" aria-label="${esc(t("f_cur"))}">${sel("currency", CURRENCIES.map(c => [c, c]))}</select></div><span class="hint" id="h-fAmt">${esc(t("f_num_hint"))}</span><span class="err" id="e-fAmt" role="alert"></span></div>
      <div class="field"><label for="fCountry">${esc(t("f_country"))} <span class="req" aria-hidden="true">*</span></label><select id="fCountry" data-k="country"><option value="">—</option>${countryOpts(f.country === "__other" ? "__x" : f.country, false)}</select>
        <input type="text" id="fCountryOther" data-k="countryOther" maxlength="60" value="${esc(f.countryOther)}" placeholder="${esc(t("other_country_ph"))}"${f.country==="__other"?"":" hidden"} style="margin-top:6px" aria-label="${esc(t("other_country"))}"><span class="err" id="e-fCountry" role="alert"></span></div>
      ${fld("fCity", t("f_city"), `<input type="text" id="fCity" data-k="city" maxlength="80" value="${esc(f.city)}" autocomplete="address-level2" list="cityList"><datalist id="cityList">${citiesFor(f.country === "__other" ? f.countryOther : f.country).map(c => `<option value="${esc(c)}"></option>`).join("")}</datalist>`, true)}
      ${fld("fDesc", t("f_desc"), `<textarea id="fDesc" data-k="description" maxlength="3000" placeholder="${esc(t("f_desc_ph"))}">${esc(f.description)}</textarea><span class="hint" id="cnt-fDesc" aria-live="off">${t("chars", f.description.length, 3000)}</span>`, false, true)}
      ${S.assets ? `<div class="field full"><span class="lab">${esc(t("f_photos"))}</span><span class="hint">${esc(t("f_photos_h"))}</span><div id="r-photos"></div></div>` : ""}
      <div class="full" id="r-strength"></div>
      <div class="full" id="r-safety"></div>
      <div class="full"><span class="lab small">${esc(t("f_preview"))}</span><div class="feed preview" id="r-preview" style="margin-top:6px"></div></div>
      <div class="full row"><button class="btn" type="button" data-act="submitL" id="pGo">${esc(f.editing ? t("f_update") : t("f_publish"))}</button><span id="pStatus" class="small muted" role="status"></span></div>
`}
    </div></form></section>`;
  if (f.country === "__other"){ const s = $("#fCountry"); if (s) s.value = "__other"; }
  updatePhotos(); updatePostAux();
}
function citiesFor(country){ const set = {}; if (!country) return []; S.listings.forEach(l => { if (l.country === country && l.city) set[l.city.trim()] = 1; }); Object.keys(S.profiles).forEach(u => { const p = S.profiles[u]; if (p.country === country && p.city) set[p.city.trim()] = 1; }); return Object.keys(set).sort().slice(0, 60); }
function safetyHtml(cat, compact){ const ids = (CAT_HZ[cat] || []).filter(id => HAZARDS.some(h => h.id === id)); if (!ids.length) return "";
  return `<div class="safety"><b>⚠ ${esc(t("l_safety"))}</b>${ids.slice(0, 2).map(id => { const h = HAZARDS.find(x => x.id === id), x = h[S.lang] || h.en; return `<p class="small" style="margin-top:4px"><b>${esc(x.n)}:</b> ${esc(compact ? x.handle : x.hs)}</p>`; }).join("")}<button class="linkbtn small" type="button" data-act="hzOpen" data-v="${esc(ids[0])}">${esc(t("l_safety_more"))}</button></div>`; }
function updatePostAux(){ const f = S.form; if (!f) return; const rst = $("#r-strength"); if (rst) rst.innerHTML = strengthHtml(f); const rs = $("#r-safety"); if (rs) rs.innerHTML = safetyHtml(f.category, true);
  const rp = $("#r-preview"); if (rp){ const country = f.country === "__other" ? f.countryOther : f.country; const pv = normL({id:"preview", owner:S.uid || "me", type:f.type, title:f.title || "…", category:f.category, service:f.service, city:f.city, country, priceType:f.priceType, price: String(f.price).trim() === "" ? null : parseNum(f.price), currency:f.currency, quantity: parseNum(f.quantity), unit:f.unit, photos:f.photos.slice(0, 1), status:"active", createdAt:Date.now()});
    let html = itemRow(pv).replace(/data-act="(open|save)"/g, 'data-act="noop"').replace('<button class="item-main"', '<button class="item-main" tabindex="-1" aria-hidden="true"');
    if (!f.photos.length && f.newPhotos && f.newPhotos[0]) html = html.replace(/<span class="thumb">[\s\S]*?<\/span>/, `<span class="thumb"><img src="${esc(f.newPhotos[0].url)}" alt="" width="88" height="66"></span>`);
    rp.innerHTML = html; } }
function applyTemplate(id){ const x = TEMPLATES.find(y => y.id === id); if (!x || !S.form || S.form.editing) return; const f = S.form;
  f.type = x.type; f.category = x.category || f.category; if (x.service) f.service = x.service; if (x.unit) f.unit = x.unit; if (x.condition) f.condition = x.condition;
  f.priceType = x.type === "supply" ? "free" : "negotiable"; if (!f.title || TEMPLATES.some(y => tm("tpl", y.id) === f.title)) f.title = tm("tpl", x.id); saveDraftSoon(); renderPost(); const ti = $("#fTitle"); if (ti) ti.focus(); }
function updatePhotos(){
  const r = $("#r-photos"); if (!r || !S.form) return;
  const f = S.form, total = f.photos.length + f.newPhotos.length;
  r.innerHTML = `<div class="photos" style="margin-top:6px">${f.photos.map((id,i) => `<div class="ph"><img src="${blob(id)}" data-media-id="${esc(id)}" alt=""><button type="button" data-act="rmPhoto" data-i="${i}" aria-label="${esc(t("remove_photo"))}">×</button></div>`).join("")}
    ${f.newPhotos.map((p,i) => `<div class="ph"><img src="${esc(p.url)}" alt=""><button type="button" data-act="rmNew" data-i="${i}" aria-label="${esc(t("remove_photo"))}">×</button></div>`).join("")}
    ${total < MAX_PHOTOS ? `<label class="addph">${I.plus(20)}<span>${esc(t("add_photo"))}</span><input type="file" id="fPhoto" accept="image/*" multiple aria-label="${esc(t("add_photo"))}"></label>` : ""}</div>`;
}
function validateListing(f){
  const e = {};
  const title = f.title.trim(); if (title.length < 5 || title.length > 120) e.fTitle = title ? t("f_title_err") : t("required");
  const country = f.country === "__other" ? f.countryOther.trim() : f.country; if (!country) e.fCountry = t("required");
  if (!f.city.trim()) e.fCity = t("required");
  if (f.priceType !== "free"){ const p = String(f.price).trim() === "" ? null : parseNum(f.price); if ((f.priceType === "sale" && p === null) || (p !== null && (isNaN(p) || p < 0))) e.fAmt = t("f_price_err"); }
  if (String(f.quantity).trim() !== "" && (isNaN(parseNum(f.quantity)) || parseNum(f.quantity) < 0)) e.fQty = t("f_qty_err");
  return e;
}
function showErrors(errs, all){
  all.forEach(id => { const el = $("#" + id), er = $("#e-" + id); if (el) el.removeAttribute("aria-invalid"); if (er) er.textContent = ""; });
  const ids = Object.keys(errs);
  ids.forEach(id => { const el = $("#" + id), er = $("#e-" + id); if (el) el.setAttribute("aria-invalid", "true"); if (er) er.textContent = errs[id]; });
  if (ids.length){ const first = $("#" + ids[0]); if (first){ first.focus(); if (first.scrollIntoView) first.scrollIntoView({block:"center"}); } }
  return ids.length === 0;
}
async function compress(file){
  try {
    if (!/^image\/(jpeg|png|webp|heic|heif)/i.test(file.type || "")) return file;
    const url = URL.createObjectURL(file);
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    const w = img.naturalWidth, h = img.naturalHeight;
    const encodeAt = async (maxDim, quality) => {
      const s = Math.min(1, maxDim / Math.max(w, h));
      const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * s)); c.height = Math.max(1, Math.round(h * s));
      const ctx = c.getContext("2d"); if (!ctx) return null;
      ctx.drawImage(img, 0, 0, c.width, c.height);
      return await new Promise(r => c.toBlob(r, "image/jpeg", quality));
    };
    let b = await encodeAt(640, 0.72);
    if (b && b.size > 210000) b = await encodeAt(480, 0.6);
    if (b && b.size > 240000) b = await encodeAt(360, 0.5);
    URL.revokeObjectURL(url);
    return b || file;
  } catch(e){ return file; }
}
async function submitListing(){
  const f = S.form; if (!f || !canAct()) return;
  const all = ["fTitle","fCountry","fCity","fAmt","fQty"];
  if (!showErrors(validateListing(f), all)){ $("#pStatus").textContent = t("fix_errors"); return; }
  const btn = $("#pGo"); btn.disabled = true; $("#pStatus").textContent = "";
  try {
    const photos = f.photos.slice();
    for (let i = 0; i < f.newPhotos.length; i++){
      $("#pStatus").textContent = t("uploading", i + 1, f.newPhotos.length);
      try { const b = await compress(f.newPhotos[i].file); const r = await S.assets.upload(b); if (r && r.id) photos.push(r.id); }
      catch(e){ toast(t("photo_fail"), true); }
    }
    $("#pStatus").textContent = "";
    const prev = f.id ? S.listings.find(l => l.owner === S.uid && l.id === f.id) : null;
    const now = Date.now();
    const item = {id: f.id || rid(), type: f.type, title: f.title.trim().slice(0,120), category: f.category,
      country: f.country === "__other" ? f.countryOther.trim().slice(0,60) : f.country, city: f.city.trim().slice(0,80), description: f.description.trim().slice(0,3000),
      priceType: f.priceType, price: f.priceType === "free" || String(f.price).trim() === "" ? null : parseNum(f.price), currency: f.priceType === "free" ? null : f.currency,
      photos: photos.slice(0, MAX_PHOTOS), status: prev ? prev.status : "active", createdAt: prev ? prev.createdAt : now, renewedAt: prev ? (prev.renewedAt || prev.createdAt) : now, updatedAt: now};
    if (f.type === "service"){ item.service = f.service; item.coverage = f.coverage.trim().slice(0,160); }
    else { item.quantity = String(f.quantity).trim() === "" ? null : parseNum(f.quantity); item.unit = f.unit; if (f.type === "supply") item.condition = f.condition; }
    if (prev) ["reservedFor","completedWith","completedQty","completedUnit","completedAt"].forEach(k => { if (prev[k] !== undefined) item[k] = prev[k]; });
    await upsertListing(item);
    if (S.assets) f.removed.forEach(id => { S.assets.delete(id).catch(() => {}); });
    f.newPhotos.forEach(p => { try { URL.revokeObjectURL(p.url); } catch(e){} });
    const editing = f.editing; S.form = null; LS.del("draft");
    toast(editing ? t("updated") : t("published"));
    S.pending = {key: lkey(S.uid, item.id)};
    go(editing ? "me" : "market");
  } catch(e){ btn.disabled = false; $("#pStatus").textContent = ""; fail(e); }
}
/* ================= my account ================= */
function pformSig(){ const p = myP(); return p ? JSON.stringify([p.name, p.kind, p.country, p.city, p.phone, p.whatsapp, p.email, p.web, p.about]) : "none"; }
function profileFormFrom(p, isSelf){ const base = p || {}; const priv = isSelf ? (S.privateContact || {}) : {}; const authEmail = isSelf && S.authUser ? (S.authUser.email || "") : ""; const c = base.country || ""; return {name:base.name||"", kind:base.kind||"sme", country: c && ROGEAP.indexOf(c) < 0 ? "__other" : c, countryOther: c && ROGEAP.indexOf(c) < 0 ? c : "", city:base.city||"", phone:base.phone||priv.phone||"", whatsapp:base.whatsapp||priv.whatsapp||"", email:base.email||priv.email||authEmail, web:base.web||"", about:base.about||""}; }
function completeness(f){ const c = [f.name, f.kind, f.country, f.city, f.phone || f.whatsapp, f.email, (f.about||"").length >= 20, f.web]; return Math.round(c.filter(Boolean).length / c.length * 100); }
function publicCompleteness(p){ p = p || {}; const c = [p.name, p.kind, p.country, p.city, (p.about||"").length >= 20, p.web]; return Math.round(c.filter(Boolean).length / c.length * 100); }
function renderMe(){
  const g = gate("write");
  if (g){ app.innerHTML = `<section class="page"><div class="page-head"><h2 tabindex="-1" id="pageTitle">${esc(t("acc_h"))}</h2></div>${g}</section>`; return; }
  if (!S.loaded.profiles){ app.innerHTML = `<section class="page"><div class="page-head"><h2 tabindex="-1" id="pageTitle">${esc(t("acc_h"))}</h2></div><div class="feed">${'<div class="skel"></div>'.repeat(3)}</div></section>`; return; }
  if (!myP() && S.meTab !== "settings") S.meTab = "profile";
  const tabs = ["overview","profile","listings","saved","deals","discussions","settings"];
  app.innerHTML = `<section class="page"><div class="page-head"><div><h2 tabindex="-1" id="pageTitle">${esc(myP() ? myP().name : t("acc_h"))}</h2>${myP() ? `<p class="muted small">${esc(tm("kind", myP().kind))} · ${esc(myP().city)}, ${esc(myP().country)}</p>` : ""}</div></div>
    <div class="seg subtabs" role="tablist" aria-label="${esc(t("acc_h"))}">${tabs.map(x => `<button class="chip" type="button" role="tab" data-act="meTab" data-v="${x}" aria-selected="${S.meTab===x}"${!myP() && x !== "profile" && x !== "settings" ? " disabled" : ""}>${esc(t("me_"+x))}${x === "deals" && toConfirm().length ? ` <span class="badge">${toConfirm().length}</span>` : ""}</button>`).join("")}</div>
    <div id="r-me" role="tabpanel"></div></section>`;
  const r = $("#r-me");
  if (S.meTab === "profile") r.innerHTML = profileFormHtml();
  else if (S.meTab === "settings") r.innerHTML = settingsHtml();
  else if (S.meTab === "overview") r.innerHTML = meOverviewHtml();
  else if (S.meTab === "discussions") r.innerHTML = meDiscussionsHtml();
  updateMe();
}
function profileFormHtml(){
  const sig = pformSig();
  if (!S.pform || (!S.pformDirty && S.pformSig !== sig)){ S.pform = profileFormFrom(myP(), true); S.pformSig = sig; S.pformDirty = false; }
  const f = S.pform;
  const fld = (id, k, label, type, req, extra, full, hint) => `<div class="field${full?" full":""}"><label for="${id}">${esc(label)}${req?` <span class="req" aria-hidden="true">*</span>`:""}</label><input type="${type}" id="${id}" data-pk="${k}" value="${esc(f[k])}" ${extra||""} aria-describedby="e-${id}${hint?" h-"+id:""}">${hint?`<span class="hint" id="h-${id}">${esc(hint)}</span>`:""}<span class="err" id="e-${id}" role="alert"></span></div>`;
  return `<div class="two"><form class="panel" novalidate onsubmit="return false"><p class="muted small" style="margin-bottom:16px">${esc(t("acc_p"))}</p><div class="form">
    ${fld("aName","name",t("p_name"),"text",true,'maxlength="80" autocomplete="organization"',true)}
    <div class="field full"><label for="aKind">${esc(t("p_kind"))}</label><select id="aKind" data-pk="kind">${KINDS.map(k => `<option value="${k}"${f.kind===k?" selected":""}>${esc(tm("kind",k))}</option>`).join("")}</select></div>
    <div class="field"><label for="aCountry">${esc(t("f_country"))} <span class="req" aria-hidden="true">*</span></label><select id="aCountry" data-pk="country"><option value="">—</option>${countryOpts(f.country === "__other" ? "__x" : f.country, false)}</select>
      <input type="text" id="aCountryOther" data-pk="countryOther" maxlength="60" value="${esc(f.countryOther)}" placeholder="${esc(t("other_country_ph"))}"${f.country==="__other"?"":" hidden"} style="margin-top:6px" aria-label="${esc(t("other_country"))}"><span class="err" id="e-aCountry" role="alert"></span></div>
    ${fld("aCity","city",t("f_city"),"text",true,'maxlength="80" autocomplete="address-level2"')}
    ${fld("aPhone","phone",t("p_phone"),"tel",false,`maxlength="24" autocomplete="tel" inputmode="tel" placeholder="${esc(DIAL[f.country] ? t("p_dial", DIAL[f.country]) : "")}"`)}
    ${fld("aWa","whatsapp",t("p_wa"),"tel",false,`maxlength="24" inputmode="tel" placeholder="${esc(DIAL[f.country] ? t("p_dial", DIAL[f.country]) : t("p_wa_ph"))}"`)}
    ${fld("aEmail","email",t("p_email"),"email",false,'maxlength="120" autocomplete="email" inputmode="email"',false)}
    ${fld("aWeb","web",t("p_web"),"url",false,'maxlength="200" inputmode="url" placeholder="https://"',false)}
    <div class="field full"><label for="aAbout">${esc(t("p_about"))}</label><textarea id="aAbout" data-pk="about" maxlength="1000" placeholder="${esc(t("p_about_ph"))}">${esc(f.about)}</textarea></div>
    <p class="err full" id="e-contact" role="alert"></p>
    <div class="full row"><button class="btn" type="button" data-act="saveProfile" id="aSave">${esc(myP() ? t("p_save") : t("p_create"))}</button>${myP() ? `<button class="btn ghost" type="button" data-act="profile" data-u="${esc(S.uid)}">${esc(t("p_preview"))}</button>` : ""}<span class="small muted" id="aStatus" role="status"></span></div>
  </div></form>
  <aside class="panel"><div id="r-meter"></div><div id="r-gs" style="margin-top:20px"></div><h3 style="margin-top:18px">${esc(t("privacy_h"))}</h3><p class="muted small" style="margin-top:6px">${esc(t("privacy_p"))}</p></aside></div>`;
}
function settingsHtml(){
  const bl = S.prefs.blocked;
  return `<div class="panel stack" style="max-width:640px">
    <div><span class="lab" id="setLangLbl">${esc(t("set_lang"))}</span><div class="row" style="margin-top:8px" role="group" aria-labelledby="setLangLbl">${LANGS.map(l => `<button class="chip" type="button" data-act="setLang" data-v="${l}" aria-pressed="${S.lang===l}" lang="${l}">${LANG_NAMES[l]}</button>`).join("")}</div></div>
    <fieldset style="border:0;padding:0;margin:0"><legend class="lab">${esc(t("set_theme"))}</legend><div class="row" style="margin-top:8px">${["system","light","dark"].map(x => `<label class="check"><input type="radio" name="theme" data-set="theme" value="${x}"${S.theme===x?" checked":""}> ${esc(t("th_"+x))}</label>`).join("")}</div></fieldset>
    <div><label class="check"><input type="checkbox" data-set="lite"${S.lite?" checked":""}> ${esc(t("set_lite"))}</label><p class="hint">${esc(t("set_lite_d"))}</p></div>
    ${S.downloads && myP() ? `<div class="row"><button class="btn ghost" type="button" data-act="expMine">${esc(t("export_mine"))}</button><button class="btn ghost" type="button" data-act="expAllMine">${esc(t("my_all"))}</button></div>` : ""}
    ${S.isAdmin ? `<div><button class="btn ghost" type="button" data-go="admin">${I.shield(18)}<span>${esc(t("tab_admin"))}</span></button></div>` : ""}
    ${S.uid ? `<div class="row between" style="padding-top:8px;border-top:1px solid var(--line)"><span class="small muted">${esc((S.authUser && S.authUser.email) || "")}</span><button class="btn ghost sm" type="button" data-act="signOut">${esc(authTxt("signout"))}</button></div>` : ""}
    <div><h3>${esc(t("blocked_h"))}</h3>${bl.length ? `<ul class="list">${bl.map(u => `<li class="row between"><span>${esc(nameOf(u))}</span><button class="btn ghost sm" type="button" data-act="block" data-u="${esc(u)}">${esc(t("unblock"))}</button></li>`).join("")}</ul>` : `<p class="muted small" style="margin-top:6px">${esc(t("blocked_none"))}</p>`}</div>
    <div><h3>${esc(t("privacy_h"))}</h3><p class="muted small" style="margin-top:6px">${esc(t("privacy_p"))}</p></div>
  </div>`;
}
function updateGS(){ const r = $("#r-gs"); if (!r) return; const p = myP() || {};
  const steps = [["gs_profile", !!myP()], ["gs_contact", !!(p.phone || p.whatsapp)], ["gs_listing", S.listings.some(l => l.owner === S.uid)], ["gs_search", S.prefs.searches.length > 0], ["gs_guide", !!LS.get("read-store", false)]];
  r.innerHTML = `<h3>${esc(t("gs_h"))}</h3><ul class="list gs">${steps.map(s => `<li class="${s[1] ? "done" : ""}"><span class="gsdot" aria-hidden="true">${s[1] ? I.check(18) : ""}</span><span>${esc(t(s[0]))}</span><span class="sr">${s[1] ? "✓" : ""}</span></li>`).join("")}</ul>`; }
function updateMeter(){ updateGS(); const r = $("#r-meter"); if (!r || !S.pform) return; const n = completeness(S.pform); r.innerHTML = `<div class="lab">${esc(t("p_complete", n))}</div><div class="meter" style="margin-top:8px" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${n}"><span style="width:${n}%"></span></div>`; }
function myDeals(){ return S.deals.filter(d => d.owner === S.uid || d.with === S.uid); }
function dealRow(d){
  const other = d.owner === S.uid ? d.with : d.owner, conf = isConfirmed(d), l = findL(lkey(d.owner, d.lid)), member = other && S.profiles[other] && other !== S.uid;
  const rv = member ? myReview(other, d.key) : null;
  return `<li><div class="row between"><span>${l ? `<button class="linkbtn" type="button" data-act="open" data-k="${esc(l.key)}">${esc(d.title)}</button>` : `<b>${esc(d.title)}</b>`}</span><span class="muted tiny">${esc(fmtDate(d.at))}</span></div>
    <div class="meta" style="margin-top:4px"><span>${esc(t("deal_line", qtyText(d.qty, d.unit) || t("i_deals"), nameOf(other)))}</span>${d.with ? `<span class="tag ${conf ? "ok" : "grey"}">${esc(conf ? t("deal_confirmed") : t("deal_pending"))}</span>` : ""}</div>
    <div class="row" style="margin-top:8px">${d.with === S.uid && !conf ? `<button class="btn sm" type="button" data-act="dealConfirm" data-k="${esc(d.key)}">${esc(t("deal_confirm"))}</button>` : ""}${member ? `<button class="btn ghost sm" type="button" data-act="review" data-u="${esc(other)}" data-k="${esc(d.key)}">${esc(rv ? t("review_edit") : t("leave_review"))}</button>` : ""}${d.owner === S.uid ? `<button class="btn ghost sm" type="button" data-act="dealRemove" data-k="${esc(d.key)}">${esc(t("deal_remove"))}</button>` : ""}</div></li>`;
}
function updateMe(){
  const r = $("#r-me"); if (!r) return;
  if (S.meTab === "overview"){ r.innerHTML = meOverviewHtml(); return; }
  if (S.meTab === "discussions"){ r.innerHTML = meDiscussionsHtml(); return; }
  if (S.meTab === "profile"){
    const a = document.activeElement, inForm = a && r.contains(a) && /INPUT|TEXTAREA|SELECT/.test(a.tagName);
    if (!S.pformDirty && S.pformSig !== pformSig() && !inForm){ r.innerHTML = profileFormHtml(); }
    updateMeter(); return; }
  if (S.meTab === "settings") return;
  if (S.meTab === "listings"){
    const mine = S.listings.filter(l => l.owner === S.uid);
    const counts = {all: mine.length}; mine.forEach(l => { const s = stOf(l); counts[s] = (counts[s] || 0) + 1; });
    const list = mine.filter(l => S.myFilter === "all" || stOf(l) === S.myFilter).sort((a,b) => (b.updatedAt||b.createdAt) - (a.updatedAt||a.createdAt));
    r.innerHTML = `<div class="seg" style="margin-bottom:10px">${["all","active","reserved","expired","completed","closed"].map(s => `<button class="chip" type="button" data-act="myF" data-v="${s}" aria-pressed="${S.myFilter===s}">${esc(s === "all" ? t("all") : tm("st", s))} (${counts[s]||0})</button>`).join("")}</div>` +
      (list.length ? list.map(l => { const st = stOf(l), K = esc(l.key), conv = threadsFor(l.key).length;
        return `<div class="mine"><div style="min-width:0"><button class="linkbtn" type="button" data-act="open" data-k="${K}" style="font-family:var(--display);font-size:1.05rem;text-align:left">${esc(l.title)}</button>
          <div class="meta" style="margin-top:4px"><span class="tag ${esc(l.type)}">${esc(t("t_"+l.type+"_s"))}</span><span class="tag grey">${esc(tm("st", st))}</span>${lHidden(l) ? `<span class="tag bad">${esc(t("hidden_tag"))}</span>` : ""}<span>${esc(priceText(l))}</span>${st === "active" ? `<span>${esc(t("expires_in", daysLeft(l)))}</span>` : ""}${conv ? `<span>${I.chat(14)} ${conv}</span>` : ""}${dealsOn(l).length ? `<span>${esc(t("n_deals", dealsOn(l).length))}</span>` : ""}${st === "active" && matchesFor(l).length ? `<button class="linkbtn small" type="button" data-act="open" data-k="${K}">${esc(t("matches_h"))}: ${matchesFor(l).length}</button>` : ""}</div></div>
          <div class="acts">${l._legacy ? "" : `<button class="btn ghost sm" type="button" data-act="edit" data-k="${K}">${esc(t("edit"))}</button>
          ${st === "expired" ? `<button class="btn sm" type="button" data-act="renew" data-k="${K}">${esc(t("renew"))}</button>` : ""}
          ${st === "active" || st === "reserved" ? `<button class="btn ghost sm" type="button" data-act="deal" data-mode="complete" data-k="${K}">${esc(t("complete"))}</button>` : ""}
          ${st === "reserved" ? `<button class="btn ghost sm" type="button" data-act="setst" data-v="active" data-k="${K}">${esc(t("unreserve"))}</button>` : ""}
          ${st === "closed" || st === "completed" ? `<button class="btn ghost sm" type="button" data-act="setst" data-v="active" data-k="${K}">${esc(t("reopen"))}</button>` : ""}
          <button class="btn danger sm" type="button" data-act="delL" data-k="${K}" aria-label="${esc(t("del"))}: ${esc(l.title)}">${esc(t("del"))}</button>`}</div></div>`; }).join("")
      : notice(t("my_none"), "", `<button class="btn" type="button" data-go="post">${esc(t("post_cta"))}</button>`));
    return;
  }
  if (S.meTab === "saved"){
    const keys = S.prefs.saved, ss = S.prefs.searches;
    r.innerHTML = `<h3>${esc(t("ss_h"))}</h3>` + (ss.length ? `<ul class="list" style="margin-bottom:24px">${ss.map(s => { const n = ssNew(s); return `<li class="row between"><button class="linkbtn" type="button" data-act="ssApply" data-v="${esc(s.id)}" style="text-align:left">${esc(ssLabel(s.f))}</button><span class="row">${n ? `<span class="tag new">${esc(t("ss_new", n))}</span>` : ""}<button class="iconbtn" type="button" data-act="ssDel" data-v="${esc(s.id)}" aria-label="${esc(t("ss_del"))}: ${esc(ssLabel(s.f))}">${I.x(18)}</button></span></li>`; }).join("")}</ul>` : `<p class="muted small" style="margin:6px 0 24px">${esc(t("ss_none"))}</p>`) + `<h3 style="margin-bottom:8px">${esc(t("ss_listings"))}</h3>` + (keys.length ? `<div class="feed">${keys.map(k => { const l = findL(k); if (l && !lHidden(l)) return itemRow(l); return `<div class="mine"><span class="muted">${esc(t("saved_gone"))}</span><div class="acts"><button class="btn ghost sm" type="button" data-act="unsave" data-k="${esc(k)}">${esc(t("unsave"))}</button></div></div>`; }).join("")}</div>` : notice(t("saved_none"), "", `<button class="btn" type="button" data-go="market">${esc(t("hero_browse"))}</button>`));
    return;
  }
  if (S.meTab === "deals"){
    const deals = myDeals().sort((x,y) => (y.at||0) - (x.at||0)), im = impact(deals), rr = rating(S.uid), pend = toConfirm();
    const recv = validReviews(S.uid).sort((x,y) => y.at - x.at);
    r.innerHTML = `<h3>${esc(t("my_impact"))}</h3><div class="stats" style="margin:10px 0 24px"><div class="stat"><b>${fmtNum(im.deals)}</b><span class="muted small">${esc(t("i_deals"))}</span></div><div class="stat"><b>${fmtNum(im.kg)}</b><span class="muted small">${esc(t("i_kg"))}</span></div><div class="stat"><b>${fmtNum(im.units)}</b><span class="muted small">${esc(t("i_units"))}</span></div><div class="stat"><b>${rr.n ? fmtNum(Math.round(rr.avg*10)/10) : "–"}</b><span class="muted small">${esc(t("reviews"))} (${rr.n})</span></div></div>
      ${deals.length ? colChart("mydeals", dx("ch_deals_my"), monthly(deals.map(d => d.at))) : ""}
      ${pend.length ? `<div class="banner warn" style="margin:0 0 18px"><div class="grow"><b>${esc(t("to_confirm", pend.length))}</b></div></div>` : ""}
      <div class="two"><div><h3>${esc(t("me_deals"))}</h3>${deals.length ? `<ul class="list">${deals.map(dealRow).join("")}</ul>` : `<p class="muted" style="margin-top:8px">${esc(t("deals_none"))}</p>`}</div>
      <div><h3>${esc(t("reviews"))}</h3><p class="muted tiny">${esc(t("reviews_note"))}</p>${recv.length ? `<ul class="list">${recv.map(x => `<li><div class="row between"><b>${esc(nameOf(x.by))}</b><span class="stars" aria-label="${esc(t("stars_n", x.stars))}">${"★".repeat(x.stars)}<span class="muted">${"★".repeat(5-x.stars)}</span></span></div>${x.text ? `<p style="margin-top:4px;white-space:pre-wrap">${esc(x.text)}</p>` : ""}</li>`).join("")}</ul>` : `<p class="muted" style="margin-top:8px">${esc(t("no_reviews"))}</p>`}</div></div>`;
  }
}
function validateProfile(f){
  const e = {};
  if (f.name.trim().length < 2) e.aName = t("required");
  const country = f.country === "__other" ? f.countryOther.trim() : f.country; if (!country) e.aCountry = t("required");
  if (!f.city.trim()) e.aCity = t("required");
  if (f.phone.trim() && (!/^\+?[\d\s().-]{7,24}$/.test(f.phone.trim()) || digits(f.phone).length < 7)) e.aPhone = t("e_phone");
  if (/^\+\d{1,4}\s*$/.test(f.whatsapp.trim())) f.whatsapp = "";
  if (f.whatsapp.trim() && (!/^\+[\d\s().-]{8,24}$/.test(f.whatsapp.trim()) || digits(f.whatsapp).length < 8 || digits(f.whatsapp).length > 15)) e.aWa = t("e_wa");
  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.aEmail = t("e_email");
  if (f.web.trim() && !safeUrl(f.web.trim())) e.aWeb = t("e_web");
  return e;
}
async function saveProfile(){
  const f = S.pform; if (!f || !canAct()) return;
  const errs = validateProfile(f);
  const noContact = !f.phone.trim() && !f.whatsapp.trim() && !f.email.trim();
  $("#e-contact").textContent = noContact ? t("e_contact") : "";
  if (!showErrors(errs, ["aName","aCountry","aCity","aPhone","aWa","aEmail","aWeb"]) || noContact){ if (noContact && !Object.keys(errs).length) $("#aPhone").focus(); return; }
  const btn = $("#aSave"); btn.disabled = true;
  const data = {name:f.name.trim().slice(0,80), kind:f.kind, country: f.country === "__other" ? f.countryOther.trim().slice(0,60) : f.country, city:f.city.trim().slice(0,80),
    phone:f.phone.trim(), whatsapp:f.whatsapp.trim(), email:f.email.trim(), web:f.web.trim(), about:f.about.trim().slice(0,1000)};
  const first = !myP();
  try {
    await mutate(myPath("profiles"), {}, d => Object.assign(d, data, {createdAt: d.createdAt || Date.now()}));
    S.privateContact = { phone: data.phone, whatsapp: data.whatsapp, email: data.email };
    const pub = {name:data.name, kind:data.kind, country:data.country, city:data.city, web:data.web, about:data.about};
    S.profiles[S.uid] = Object.assign({}, S.profiles[S.uid] || {createdAt: Date.now()}, pub);
    S.pform = null; S.pformDirty = false; toast(t("p_saved"));
    if (first){ go("market"); } else renderMe();
  } catch(e){ btn.disabled = false; fail(e); }
}

/* ================= messages ================= */
function curThread(){ if (!S.thread) return null; const k = tkey(S.thread.other, S.thread.lk); return S.th.find(x => x.key === k) || {key:k, hk:hash(k), other:S.thread.other, lk:S.thread.lk || "", msgs:[], unread:0, last:null}; }
function renderInbox(){
  const g = gate("profile");
  if (g){ app.innerHTML = `<section class="page"><div class="page-head"><h2 tabindex="-1" id="pageTitle">${esc(t("inbox_h"))}</h2></div>${g}</section>`; return; }
  app.innerHTML = `<section class="page"><div class="page-head"><h2 tabindex="-1" id="pageTitle">${esc(t("inbox_h"))}</h2><p class="muted tiny" style="margin:0">${esc(t("msg_note"))}</p></div>
    <div class="inbox${S.thread ? " has-thread" : ""}" id="inbox"><div class="threads"><div class="thtools"><label class="sr" for="thq">${esc(t("th_search"))}</label><input type="search" id="thq" placeholder="${esc(t("th_search"))}" value="${esc(S.thQ || "")}" autocomplete="off"><div class="seg" role="group" aria-label="${esc(t("filters"))}" id="thChips">${["all","unread","archived"].map(x => `<button class="chip" type="button" data-act="thF" data-v="${x}" aria-pressed="${(S.thF || "all") === x}">${esc(tm("th_f", x))}</button>`).join("")}</div></div><div id="r-threads" role="list"></div></div><section class="pane" id="r-pane" aria-label="${esc(t("inbox_h"))}"></section></div></section>`;
  renderPane(); updateInbox();
}
function renderPane(){
  const p = $("#r-pane"); if (!p) return;
  const box = $("#inbox"); if (box) box.classList.toggle("has-thread", !!S.thread);
  if (!S.thread){ p.innerHTML = `<div class="pane-empty">${esc(S.th.length ? t("pick_thread") : t("inbox_none"))}</div>`; return; }
  p.innerHTML = `<div class="pane-head" id="r-phead"></div><div id="r-deal"></div><div class="msgs" id="r-msgs" role="log" aria-live="polite"></div>
    <div id="r-qr"></div><div id="r-blk"></div><div id="r-mtools"></div>
    <div class="composer" id="composer"><label class="sr" for="cmp">${esc(t("write_ph"))}</label><div class="grow"><textarea id="cmp" rows="1" maxlength="2000" placeholder="${esc(t("write_ph"))}" enterkeyhint="send" title="${esc(t("send_hint"))}" aria-describedby="cmpCnt">${esc(S.msgDraft)}</textarea><span class="hint" id="cmpCnt" aria-live="polite"></span></div><button class="btn" type="button" data-act="send" id="sendBtn" aria-label="${esc(t("send"))}">${esc(t("send"))}</button></div>`;
  autosize($("#cmp")); renderMTools();
}
function autosize(el){ if (!el) return; el.style.height = "auto"; el.style.height = Math.min(160, el.scrollHeight + 2) + "px"; }
function updateInbox(){
  const rt = $("#r-threads"); if (!rt) return;
  const cur = curThread();
  $$("#thChips .chip").forEach(c => c.setAttribute("aria-pressed", String(c.dataset.v === (S.thF || "all"))));
  const list = threadFilter(S.th.filter(th => (!isSus(th.other) && !isBlocked(th.other)) || (cur && cur.key === th.key)), cur);
  rt.innerHTML = list.length ? list.map(th => { const l = th.lk ? findL(th.lk) : null;
    return `<button class="thr${th.unread ? " unread" : ""}" type="button" role="listitem" data-act="thr" data-u="${esc(th.other)}" data-k="${esc(th.lk)}" aria-current="${cur && cur.key === th.key}"><span class="avatar" aria-hidden="true">${initials(nameOf(th.other))}</span><span class="grow"><span class="row between" style="flex-wrap:nowrap"><b style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(nameOf(th.other))}</b><span class="muted tiny" style="flex:none">${esc(ago(th.last.at))}</span></span><span class="snip">${esc(l ? l.title : th.lk ? t("listing_removed") : t("general"))}</span><span class="snip">${th.last.from === S.uid ? esc(t("you_label")) + ": " : ""}${esc(th.last.text)}</span></span>${th.unread ? `<span class="dot" aria-label="${th.unread} unread"></span>` : ""}</button>`; }).join("")
    : `<div class="pane-empty" style="min-height:200px">${esc(S.th.length ? t("th_none_f") : t("inbox_none"))}</div>`;
  if (!cur) return;
  const ph = $("#r-phead"), rd = $("#r-deal"), rm = $("#r-msgs"); if (!ph || !rm) return;
  const l = cur.lk ? findL(cur.lk) : null, op = S.profiles[cur.other] || {};
  ph.innerHTML = `<button class="iconbtn backbtn" type="button" data-act="thrBack" aria-label="${esc(t("back"))}">${I.back(22)}</button>
    <span class="avatar" aria-hidden="true">${initials(nameOf(cur.other))}</span>
    <div class="grow"><button class="linkbtn" type="button" data-act="profile" data-u="${esc(cur.other)}" style="text-decoration:none;color:var(--ink)"><b>${esc(nameOf(cur.other))}</b></button> ${isVer(cur.other) ? VER() : ""}
      <div class="small muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${l ? `${esc(t("about_listing"))}: <button class="linkbtn" type="button" data-act="open" data-k="${esc(l.key)}">${esc(l.title)}</button>` : esc(cur.lk ? t("listing_removed") : t("general"))}</div></div>
    <div class="row"><button class="btn ghost sm" type="button" data-act="thArch" data-k="${esc(cur.hk)}">${esc((S.prefs.archived || []).indexOf(cur.hk) >= 0 ? t("th_unarchive") : t("th_archive"))}</button>${telHref(op.phone) ? `<a class="btn ghost sm" href="${esc(telHref(op.phone))}">${esc(t("call"))}</a>` : ""}${waHref(op.whatsapp) ? `<a class="btn ghost sm" href="${esc(waHref(op.whatsapp))}" target="_blank" rel="noopener noreferrer">${esc(t("whatsapp"))}</a>` : ""}</div>`;
  if (rd){
    let deal = "";
    const here = S.deals.filter(d => cur.lk && lkey(d.owner, d.lid) === cur.lk && ((d.owner === S.uid && d.with === cur.other) || (d.owner === cur.other && d.with === S.uid))).sort((x,y) => y.at - x.at);
    if (l && !l._legacy && l.owner === S.uid){ const st = stOf(l);
      if (st !== "active") deal += `<span class="tag grey">${esc(tm("st", st))}</span>`;
      if (st !== "closed") deal += `<span class="small">${esc(t("deal_for", nameOf(cur.other)))}</span>${st === "active" ? `<button class="btn ghost sm" type="button" data-act="deal" data-mode="reserve" data-k="${esc(l.key)}" data-u="${esc(cur.other)}">${esc(t("reserve"))}</button>` : ""}<button class="btn sm" type="button" data-act="deal" data-mode="complete" data-k="${esc(l.key)}" data-u="${esc(cur.other)}">${esc(t("complete"))}</button>`;
    }
    else if (l && stOf(l) !== "active") deal += `<span class="tag grey">${esc(tm("st", stOf(l)))}</span>`;
    if (here.length){ const d = here[0], conf = isConfirmed(d);
      deal += `<span class="tag ${conf ? "ok" : "grey"}">${esc(t("n_deals", here.length))} · ${esc(conf ? t("deal_confirmed") : t("deal_pending"))}</span>`;
      if (d.with === S.uid && !conf) deal += `<button class="btn sm" type="button" data-act="dealConfirm" data-k="${esc(d.key)}">${esc(t("deal_confirm"))}</button>`;
      if (S.profiles[cur.other]) deal += `<button class="btn ghost sm" type="button" data-act="review" data-u="${esc(cur.other)}" data-k="${esc(d.key)}">${esc(myReview(cur.other, d.key) ? t("review_edit") : t("leave_review"))}</button>`; }
    rd.innerHTML = deal ? `<div class="dealbar">${deal}</div>` : "";
  }
  const blk = isBlocked(cur.other), rb = $("#r-blk"), comp = $("#composer"), rq = $("#r-qr");
  if (rb) rb.innerHTML = blk ? `<div class="dealbar"><span class="small">${esc(t("blocked_toast"))}</span><button class="btn ghost sm" type="button" data-act="block" data-u="${esc(cur.other)}">${esc(t("unblock"))}</button></div>` : "";
  if (comp) comp.hidden = blk;
  if (rq){ const mineN = cur.msgs.filter(m => m.from === S.uid).length; const ta = $("#cmp");
    rq.innerHTML = !blk && !mineN && cur.lk && !(ta && ta.value) && S.mtool !== "templates" ? `<div class="seg qr" style="padding:8px 12px 0" role="group" aria-label="${esc(t("write_ph"))}">${["avail","price","pickup","photos"].map(k => `<button class="chip" type="button" data-act="qr" data-v="${k}">${esc(qrText(k))}</button>`).join("")}</div>` : ""; }
  const mt = $("#r-mtools"); if (mt) mt.hidden = blk;
  const nearBottom = rm.scrollHeight - rm.scrollTop - rm.clientHeight < 80 || !rm.dataset.init;
  let lastDay = "", h = ""; const myLast = cur.msgs.filter(m => m.from === S.uid && m.k !== "resp").slice(-1)[0], theirRead = (S.inReads[cur.other] || {})[cur.hk] || 0;
  cur.msgs.forEach(m => { const d = new Date(m.at).toDateString(); if (d !== lastDay){ lastDay = d; const td = new Date().toDateString(), yd = new Date(Date.now() - DAY).toDateString(); h += `<div class="daysep">${esc(d === td ? t("today") : d === yd ? t("yesterday") : fmtDate(m.at, {weekday:"short", day:"numeric", month:"short"}))}</div>`; }
    h += bubbleHtml(m, cur, myLast && m.id === myLast.id && theirRead >= m.at); });
  rm.innerHTML = h || `<div class="pane-empty">${esc(t("write_ph"))}</div>`;
  if (nearBottom) rm.scrollTop = rm.scrollHeight;
  rm.dataset.init = "1";
  if (cur.unread && document.visibilityState !== "hidden") markRead(cur);
}
const markRead = (() => {
  let tmr, pend = {}, pendByOther = {};
  return th => {
    const at = th.last ? th.last.at : Date.now();
    if ((S.prefs.lastRead[th.hk] || 0) >= at) return;
    pend[th.hk] = at;
    pendByOther[th.other] = pendByOther[th.other] || {};
    pendByOther[th.other][th.hk] = at;
    S.prefs.lastRead[th.hk] = at;
    th.unread = 0;
    renderChrome();
    clearTimeout(tmr);
    tmr = setTimeout(() => {
      const p = pend, byO = pendByOther;
      pend = {}; pendByOther = {};
      if (!canAct()) return;
      patchPrefs(d => { Object.keys(p).forEach(k => { d.lastRead[k] = Math.max(d.lastRead[k] || 0, p[k]); }); }).catch(e => console.warn(e));
      Object.keys(byO).forEach(otherUid => {
        bridge.db.updateThreadReadReceipt(otherUid, byO[otherUid]).catch(e => console.warn(e));
      });
    }, 700);
  };
})();
async function sendMsg(){
  const ta = $("#cmp"), btn = $("#sendBtn"); if (!ta || !S.thread) return;
  const text = ta.value.trim(); if (!text) { ta.focus(); return; }
  if (!canAct() || S.sending || isBlocked(S.thread.other) || S.thread.other === S.uid || !S.profiles[S.thread.other]) return;
  S.sending = true; btn.disabled = true;
  try {
    await bridge.db.sendDirectMessage({ toUid: S.thread.other, lk: S.thread.lk || "", text: text.slice(0, 2000), k: "" });
    ta.value = ""; S.msgDraft = ""; autosize(ta); ta.focus();
    const rm = $("#r-msgs"); if (rm) rm.dataset.init = "";
  } catch(e){ toast(t("msg_fail"), true); console.warn(e); }
  S.sending = false; btn.disabled = false;
}

/* ================= learn ================= */
function dealCat(d){ return d.type === "service" ? tm("svc", d.service) : tm("cat", d.category); }
function impact(list){ let deals = 0, kg = 0, units = 0, conf = 0; const byCat = {}, byCo = {};
  list.forEach(d => { deals++; if (isConfirmed(d)) conf++; const q = +d.qty || 0, u = d.unit || "units"; if (u === "kg") kg += q; else if (u === "t") kg += q * 1000; else units += q;
    const c = dealCat(d); byCat[c] = (byCat[c] || 0) + 1; if (d.country) byCo[d.country] = (byCo[d.country] || 0) + 1; });
  return {deals, conf, kg: Math.round(kg * 10) / 10, units, byCat, byCo}; }
function bars(obj){ const e = Object.keys(obj).map(k => [k, obj[k]]).sort((a,b) => b[1] - a[1]).slice(0, 8); if (!e.length) return `<p class="muted small">${esc(t("no_data"))}</p>`; const max = e[0][1];
  return `<div class="bars">${e.map(x => `<div class="barrow"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${esc(x[0])}">${esc(x[0])}</span><span class="track" aria-hidden="true"><span style="width:${Math.max(4, x[1]/max*100)}%"></span></span><span class="n">${fmtNum(x[1])}</span></div>`).join("")}</div>`; }
const LTABS = ["guides","hazards","countries","collect","directory","library","platforms","resources","events","comm","quiz","insights","handbook"];
function readSet(){ const s = {}; (LS.get("read", []) || []).forEach(k => { s[k] = 1; }); (S.prefs.read || []).forEach(k => { s[k] = 1; }); return s; }
function markGuide(k, on){
  let a = (LS.get("read", []) || []).filter(x => x !== k); if (on) a.push(k); LS.set("read", a);
  if (S.uid && S.db && canAct()) patchPrefs(d => { d.read = (d.read || []).filter(x => x !== k); if (on) d.read.push(k); }).catch(() => {});
  else { S.prefs.read = (S.prefs.read || []).filter(x => x !== k); if (on) S.prefs.read.push(k); }
}
function renderLearn(){
  if (LTABS.indexOf(S.learnTab) < 0) S.learnTab = "guides";
  app.innerHTML = `<section class="page">
    <div class="page-head"><div><h2 tabindex="-1" id="pageTitle">${esc(t("learn_h"))}</h2><p class="muted">${esc(t("learn_p"))}</p></div><div class="row"><button class="btn ghost sm" type="button" data-act="findRec">${esc(t("find_rec"))}</button><button class="btn sm" type="button" data-act="hbOpen">${esc(t("hb_btn"))}</button></div></div>
    <div class="lt-select"><label for="ltSel" class="lab small">${esc(t("lt_select"))}</label><select id="ltSel" data-lf="ltSel">${LTABS.map(x => `<option value="${x}"${S.learnTab === x ? " selected" : ""}>${esc(t("lt_" + x))}</option>`).join("")}</select></div>
    <div class="seg subtabs lt-tabs" role="tablist" aria-label="${esc(t("learn_h"))}">${LTABS.map(x => `<button class="chip" type="button" role="tab" id="lt-${x}" aria-controls="r-learn" data-act="learnTab" data-v="${x}" aria-selected="${S.learnTab===x}" tabindex="${S.learnTab===x ? 0 : -1}">${esc(t("lt_"+x))}</button>`).join("")}</div>
    <div id="r-learn" role="tabpanel" aria-labelledby="lt-${S.learnTab}"></div></section>`;
  renderLearnTab();
}
function gIcon(g, i){ return g.hz ? "!" : esc((tm("gcat", g.cat) || "?").charAt(0)); }
function renderLearnTab(){
  const r = $("#r-learn"); if (!r) return; const L = S.lang, can = canAct() && myP();
  if (S.learnTab === "guides"){
    if (S.guideOpen && GUIDES.some(g => g.k === S.guideOpen)){ renderGuideDetail(r, S.guideOpen); return; }
    S.guideOpen = null;
    const cats = ["basics","safety","business","policy","technical"];
    r.innerHTML = `<section aria-labelledby="gH"><header class="row between" style="margin-bottom:12px;align-items:flex-end"><div><h2 id="gH" style="font-size:1.5rem">${esc(t("guides_h"))}</h2><div id="r-gprog" style="margin-top:8px;min-width:240px"></div></div></header>
      <div class="filters" style="margin:0 0 14px"><div class="field wide"><label for="gq">${esc(t("guide_search"))}</label><input type="search" id="gq" value="${esc(S.gq)}" placeholder="${esc(t("guide_search"))}" autocomplete="off"></div>
        <div class="field"><label for="gcatSel">${esc(t("g_topic"))}</label><select id="gcatSel" data-lf="gcat"><option value="all">${esc(t("g_all_cats"))}</option>${cats.map(c => `<option value="${c}"${S.gcat===c?" selected":""}>${esc(tm("gcat",c))}</option>`).join("")}</select></div>
        <div class="field"><label for="glvlSel">${esc(t("g_level"))}</label><select id="glvlSel" data-lf="glvl"><option value="all">${esc(t("g_any_lvl"))}</option>${["1","2","3"].map(c => `<option value="${c}"${S.glvl===c?" selected":""}>${esc(tm("glvl",c))}</option>`).join("")}</select></div></div>
      <div id="r-cert" style="margin-bottom:12px">${certCardHtml()}</div><div id="r-guides"></div></section>
    <div class="two section" id="checklist">
      <section class="panel printable" aria-labelledby="ckH"><h2 id="ckH" style="font-size:1.4rem">${esc(t("check_h"))}</h2><p class="muted small" style="margin:6px 0 10px">${esc(t("check_p"))}</p><ul class="checklist">${CHECKLIST[L].map(x => `<li>${esc(x)}</li>`).join("")}</ul><button class="btn ghost sm noprint" type="button" data-act="print" data-target="checklist" style="margin-top:10px">${esc(t("print"))}</button></section>
      <section class="noprint" aria-labelledby="glH"><h2 id="glH" style="font-size:1.4rem">${esc(t("gloss_h"))}</h2><dl class="gloss">${GLOSSARY[L].map(x => `<dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd>`).join("")}</dl></section></div>`;
    updateGuides(); return; }
  if (S.learnTab === "countries"){ renderCountries(r); return; }
  if (S.learnTab === "resources"){ renderResources(r); return; }
  if (S.learnTab === "collect"){ renderCollect(r); return; }
  if (S.learnTab === "hazards"){ renderHazards(r); return; }
  if (S.learnTab === "directory"){ renderDirectory(r); return; }
  if (S.learnTab === "library"){ renderLibrary(r); return; }
  if (S.learnTab === "platforms"){ renderPlatforms(r); return; }
  if (S.learnTab === "handbook"){ renderHandbook(r); return; }
  if (S.learnTab === "quiz"){ r.innerHTML = `<section aria-labelledby="qH" style="max-width:760px"><div class="row between"><h2 id="qH" style="font-size:1.5rem">${esc(t("quiz_h"))}</h2><button class="btn ghost sm" type="button" data-act="quizReset">${esc(t("quiz_new"))}</button></div><p class="muted small" id="qP" style="margin-top:4px"></p><div id="r-quiz"></div></section>`; updateQuiz(); return; }
  if (S.learnTab === "comm"){
    r.innerHTML = `<div class="two"><section aria-labelledby="cH"><h2 id="cH" style="font-size:1.5rem">${esc(t("comm_h"))}</h2><p class="muted small" style="margin-top:6px">${esc(t("comm_p"))}</p>
      <div class="seg" style="margin:12px 0 4px" id="topicChips" role="group" aria-label="${esc(t("c_topic"))}">${["all"].concat(TOPICS).map(x => `<button class="chip" type="button" data-act="topicF" data-v="${x}" aria-pressed="${S.topicF===x}">${esc(x === "all" ? t("all") : tm("topic",x))}</button>`).join("")}</div><div id="r-posts"></div></section>
      <aside>${can ? `<form class="panel" novalidate onsubmit="return false"><h3 style="margin-bottom:10px">${esc(t("c_post"))}</h3><div class="field"><label for="cT">${esc(t("c_title"))} <span class="req" aria-hidden="true">*</span></label><input type="text" id="cT" data-tip="title" maxlength="120" value="${esc(S.tip.title)}" aria-describedby="e-cT"><span class="err" id="e-cT" role="alert"></span></div>
        <div class="field" style="margin-top:10px"><label for="cTopic">${esc(t("c_topic"))}</label><select id="cTopic" data-tip="topic">${TOPICS.map(x => `<option value="${x}"${S.tip.topic===x?" selected":""}>${esc(tm("topic",x))}</option>`).join("")}</select></div>
        <div class="field" style="margin-top:10px"><label for="cB">${esc(t("c_body"))} <span class="req" aria-hidden="true">*</span></label><textarea id="cB" data-tip="body" maxlength="2000" aria-describedby="e-cB">${esc(S.tip.body)}</textarea><span class="err" id="e-cB" role="alert"></span></div>
        <button class="btn" type="button" data-act="tipSend" id="cGo" style="margin-top:12px">${esc(t("c_post"))}</button></form>` : canAct() && S.loaded.profiles ? `<div class="banner"><div class="grow small">${esc(t("need_profile_p"))}</div><button class="btn sm" type="button" data-act="goProfile">${esc(t("go_profile"))}</button></div>` : !S.uid ? `<div class="banner"><div class="grow small">${esc(t("signin_p"))}</div><button class="btn sm" type="button" data-act="signIn">${esc(authTxt("signin_s"))}</button></div>` : ""}</aside></div>`;
    updateLearn(); return; }
  if (S.learnTab === "events"){
    if (S.evMode !== "member"){ renderFeeds(r); return; }
    r.innerHTML = evModeChips() + `<section aria-labelledby="evH"><header class="row between" style="margin-bottom:12px"><div><h2 id="evH" style="font-size:1.5rem">${esc(t("ev_h"))}</h2><p class="muted small" style="margin-top:4px">${esc(t("ev_p"))}</p></div>${can ? `<button class="btn" type="button" data-act="evAdd">${I.plus(18)}<span>${esc(t("ev_add"))}</span></button>` : !S.uid ? `<button class="btn ghost sm" type="button" data-act="signIn">${esc(authTxt("signin_act"))}</button>` : ""}</header>
      <div class="seg" role="group" aria-label="${esc(t("ev_h"))}" style="margin-bottom:10px"><button class="chip" type="button" data-act="evPast" data-v="0" aria-pressed="${!S.evPast}">${esc(t("ev_upcoming"))}</button><button class="chip" type="button" data-act="evPast" data-v="1" aria-pressed="${S.evPast}">${esc(t("ev_past"))}</button></div>
      <div id="r-events"></div></section>`;
    updateLearn(); return; }
  r.innerHTML = `<section aria-labelledby="impH"><header><h2 id="impH" style="font-size:1.5rem">${esc(t("impact_h"))}</h2><p class="muted small" style="margin:4px 0 12px">${esc(t("impact_p"))}</p></header><div id="r-impact"></div></section>
    <section class="section" aria-labelledby="prH"><header><h2 id="prH" style="font-size:1.5rem">${esc(t("pr_h"))}</h2><p class="muted small" style="margin:4px 0 12px">${esc(t("pr_p"))}</p></header><div id="r-prices"></div></section>`;
  updateLearn();
}
function guideHay(g){ const L = S.lang, x = g[L] || g.en; return [x.t, x.s].concat(x.b || [], x.d || [], x.a || [], x.env || [], x.hs || [], x.mis || []).join(" ").toLowerCase(); }
function updateGuides(){
  const r = $("#r-guides"); if (!r) return; const L = S.lang, q = S.gq.trim().toLowerCase(), done = readSet();
  const gs = GUIDES.filter(g => (S.gcat === "all" || g.cat === S.gcat) && (S.glvl === "all" || String(g.lvl) === S.glvl) && (!q || q.split(/\s+/).every(w => guideHay(g).indexOf(w) >= 0)));
  const nDone = GUIDES.filter(g => done[g.k]).length, pct = Math.round(nDone / GUIDES.length * 100);
  const pr = $("#r-gprog"); if (pr) pr.innerHTML = `<div class="small lab">${esc(t("g_progress", nDone, GUIDES.length))}</div><div class="meter" style="margin-top:6px" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${esc(t("g_progress", nDone, GUIDES.length))}"><span style="width:${pct}%"></span></div>`;
  r.innerHTML = gs.length ? `<div class="gcards">${gs.map(g => { const x = g[L] || g.en, isDone = !!done[g.k];
    return `<button type="button" class="gcard${g.hz ? " hazard" : ""}${isDone ? " done" : ""}" data-act="gOpen" data-k="${g.k}"><span class="gi" aria-hidden="true">${isDone ? I.check(20) : gIcon(g)}</span><span class="grow"><span class="item-title">${esc(x.t)}</span><span class="small muted" style="display:block">${esc(x.s)}</span>
      <span class="meta" style="margin-top:8px"><span class="tag grey">${esc(tm("gcat", g.cat))}</span><span>${esc(tm("glvl", String(g.lvl)))}</span><span>${esc(t("g_min", g.min || 3))}</span>${isDone ? `<span class="tag ok">${esc(t("g_done_on"))}</span>` : ""}</span></span></button>`; }).join("")}</div>` : `<p class="muted">${esc(t("no_guides"))}</p>`;
}
function resLink(id){ const x = RESOURCES.find(r => r.id === id); if (!x) return ""; return `<li><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer"><b>${esc(x.t)}</b></a> <span class="muted small">· ${esc(x.org)}</span><span class="sr"> (${esc(t("ext"))})</span><br><span class="small muted">${esc(x[S.lang] || x.en)}</span></li>`; }
function renderGuideDetail(r, k){
  const L = S.lang, i = GUIDES.findIndex(g => g.k === k), g = GUIDES[i], x = g[L] || g.en, done = !!readSet()[k];
  const prev = GUIDES[i - 1], next = GUIDES[i + 1]; if (k === "store") LS.set("read-store", true);
  r.innerHTML = `<article class="gdetail printable" id="gArticle" aria-labelledby="gT">
    <nav class="noprint" style="margin-bottom:12px"><button class="linkbtn" type="button" data-act="gBack">‹ ${esc(t("g_back"))}</button></nav>
    <header><div class="row"><span class="tag ${g.hz ? "supply" : "service"}">${esc(tm("gcat", g.cat))}</span><span class="tag grey">${esc(tm("glvl", String(g.lvl)))}</span><span class="muted small">${esc(t("g_min", g.min || 3))}</span>${done ? `<span class="tag ok">${esc(t("g_done_on"))}</span>` : ""}</div>
      <h2 id="gT" tabindex="-1" style="margin-top:10px;font-size:clamp(1.6rem,3.4vw,2.3rem)">${esc(x.t)}</h2><p class="lead">${esc(x.s)}</p></header>
    <section><h3>${esc(t("g_key"))}</h3><ul class="gpoints">${(x.b || []).map(b => `<li>${esc(b)}</li>`).join("")}</ul></section>
    ${(g.fig || []).length ? `<section class="gfigs">${g.fig.map(figure).join("")}</section>` : ""}
    ${x.d && x.d.length ? `<section><h3>${esc(t("g_depth"))}</h3>${x.d.map(p => `<p class="gpara">${esc(p)}</p>`).join("")}</section>` : ""}
    ${x.env && x.env.length ? `<section class="gehs genv"><h3>${esc(t("g_env"))}</h3><ul class="gpoints">${x.env.map(b => `<li>${esc(b)}</li>`).join("")}</ul></section>` : ""}
    ${x.hs && x.hs.length ? `<section class="gehs ghs"><h3>${esc(t("g_hs"))}</h3><ul class="gpoints">${x.hs.map(b => `<li>${esc(b)}</li>`).join("")}</ul></section>` : ""}
    ${x.mis && x.mis.length ? `<section class="gehs gmis"><h3>${esc(t("g_mis"))}</h3><ul class="gpoints">${x.mis.map(b => `<li>${esc(b)}</li>`).join("")}</ul></section>` : ""}
    ${x.a && x.a.length ? `<section class="panel gacts"><h3>${esc(t("g_actions"))}</h3><ul class="checklist">${x.a.map(a => `<li>${esc(a)}</li>`).join("")}</ul></section>` : ""}
    ${(GUIDE_APP[g.k] || []).length ? `<section class="noprint gpractice"><h3>${esc(t("g_practice"))}</h3><div class="row">${GUIDE_APP[g.k].map((a, i) => `<button class="btn ${i ? "ghost " : ""}sm" type="button" data-act="gApp" data-k="${g.k}" data-i="${i}">${esc(a[0] === "hazard" ? t("pr").hazard + ": " + ((HAZARDS.find(h => h.id === a[1]) || {en:{n:""}})[S.lang] || {}).n : tm("pr", a[0]))}</button>`).join("")}</div></section>` : ""}
    ${moreSourcesHtml(g)}
    ${g.res && g.res.length ? `<section class="noprint"><h3>${esc(t("g_related"))}</h3><ul class="list reslist">${g.res.map(resLink).join("")}</ul></section>` : ""}
    <section class="gsrc"><h3>${esc(t("g_src_h"))}</h3>${srcList(g.src)}<p class="tiny muted" style="margin-top:8px">${esc(t("g_disclaimer"))}</p></section>
    <div class="row noprint" style="margin-top:22px"><button class="btn${done ? " ghost" : ""}" type="button" data-act="gDone" data-k="${g.k}" aria-pressed="${done}">${done ? I.check(18) + `<span>${esc(t("g_undo"))}</span>` : esc(t("g_done"))}</button>
      <button class="btn ghost sm" type="button" data-act="print" data-target="gArticle">${esc(t("g_print"))}</button><button class="btn ghost sm" type="button" data-act="shareLink" data-u="${esc(ART_URL + "#g-" + g.k)}" data-v="${esc(x.t)}">${esc(t("share"))}</button></div>
    <nav class="row between noprint gnav" aria-label="${esc(t("guides_h"))}">${prev ? `<button class="btn ghost sm" type="button" data-act="gOpen" data-k="${prev.k}">‹ ${esc((prev[L] || prev.en).t)}</button>` : "<span></span>"}${next ? `<button class="btn ghost sm" type="button" data-act="gOpen" data-k="${next.k}">${esc((next[L] || next.en).t)} ›</button>` : ""}</nav>
  </article>`;
  const h = $("#gT"); if (h) { try { h.focus({preventScroll:true}); } catch(e){} }
}
/* ---- sources ---- */
function srcKind(s){ return s.kind === "secondary" ? ` <span class="srckind sec">${esc(t("k_secondary"))}</span>` : s.kind === "review" ? ` <span class="srckind">${esc(t("k_review"))}</span>` : ""; }
function srcA(id){ const s = SOURCES[id]; if (!s) return ""; if (!s.url) return `<span>${esc(s.org)}: ${esc(s.t)}</span>${srcKind(s)}`; return `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.org)}</a><span class="sr"> – ${esc(s.t)} (${esc(t("ext"))})</span>${srcKind(s)}`; }
function srcLine(ids){ ids = (ids || []).filter(id => SOURCES[id]); if (!ids.length) return ""; return `<span class="srcline">${esc(t("src_lbl"))}: ${ids.map(srcA).join(", ")}</span>`; }
function srcList(ids){ const u = []; (ids || []).forEach(id => { if (SOURCES[id] && u.indexOf(id) < 0) u.push(id); }); if (!u.length) return "";
  return `<ol class="srclist">${u.map(id => { const s = SOURCES[id]; return `<li>${s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.t)}<span class="sr"> (${esc(t("ext"))})</span></a>` : `<span>${esc(s.t)}</span>`} <span class="muted">· ${esc(s.org)}</span>${srcKind(s)}${id === "ewl_review" ? `<br><span class="tiny muted">${esc(t("src_review"))}</span>` : ""}</li>`; }).join("")}</ol>`; }
const stTag = st => st === "dedicated" ? "ok" : st === "pending" ? "supply" : "grey";
function rogeapPanel(){ return `<aside class="panel rogeap" aria-labelledby="rgH"><h3 id="rgH">${esc(t("rogeap_h"))}</h3><p class="small" style="margin-top:6px">${esc(t("rogeap_p"))}</p>
  <div class="row" style="margin-top:10px"><a class="btn sm" href="https://rogeap.org" target="_blank" rel="noopener noreferrer">${esc(t("rogeap_site"))}<span class="sr"> (${esc(t("ext"))})</span></a><a class="btn ghost sm" href="https://rogeappfm.com" target="_blank" rel="noopener noreferrer">${esc(t("rogeap_pfm_l"))}<span class="sr"> (${esc(t("ext"))})</span></a><a class="btn ghost sm" href="https://rogeappfm.com/aspire/" target="_blank" rel="noopener noreferrer">${esc(t("rogeap_aspire_l"))}<span class="sr"> (${esc(t("ext"))})</span></a></div></aside>`; }
/* ---- countries ---- */
const cName = iso => Object.keys(COUNTRIES).find(n => COUNTRIES[n].iso === iso);
function renderCountries(r){
  const me = myP(), mine = me && COUNTRIES[me.country] ? me.country : null;
  if (S.cSel === undefined) S.cSel = mine || "";
  const names = ROGEAP.filter(n => COUNTRIES[n]);
  r.innerHTML = `<section aria-labelledby="ctH"><header style="margin-bottom:12px"><h2 id="ctH" style="font-size:1.5rem">${esc(t("c_h"))}</h2><p class="muted small" style="margin-top:4px">${esc(t("c_p"))} ${esc(t("c_reviewed", fmtDate(new Date(C_REVIEWED + "-15"), {month:"long", year:"numeric"})))}. ${esc(t("c_disclaimer"))}</p></header>
    <div class="row" style="align-items:flex-end;margin-bottom:14px"><div class="field" style="flex:1 1 260px;max-width:420px"><label for="cSel">${esc(t("c_pick"))}</label><select id="cSel" data-lf="cSel"><option value="">—</option>${["dedicated","pending","general"].map(st => { const g = names.filter(n => COUNTRIES[n].st === st); return g.length ? `<optgroup label="${esc(tm("c_status", st))}">${g.map(n => `<option value="${esc(n)}"${S.cSel===n?" selected":""}>${esc(n)}</option>`).join("")}</optgroup>` : ""; }).join("")}</select></div>
      ${mine && S.cSel !== mine ? `<button class="btn ghost sm" type="button" data-act="cOpen" data-v="${esc(mine)}">${esc(t("c_my"))}: ${esc(mine)}</button>` : ""}</div>
    <div id="r-country"></div>
    <section class="section">${stackChart("status", dx("ch_status"), ["dedicated","pending","general"].map(st => ({l: tm("c_status", st), v: names.filter(n => COUNTRIES[n].st === st).length, c: st})))}</section>
    <section class="section" aria-labelledby="cmpH"><h3 id="cmpH" style="margin-bottom:10px">${esc(t("c_compare"))}</h3>
      <div class="tablewrap"><table><thead><tr><th scope="col">${esc(t("c_country"))}</th><th scope="col">${esc(t("c_status_h"))}</th><th scope="col">${esc(t("c_main"))}</th><th scope="col">${esc(t("c_epr_h"))}</th><th scope="col">${esc(t("c_auth"))}</th></tr></thead><tbody>
      ${names.map(n => { const c = COUNTRIES[n]; return `<tr${S.cSel===n?' class="sel"':""}><th scope="row"><button class="linkbtn" type="button" data-act="cOpen" data-v="${esc(n)}">${esc(n)}</button></th><td><span class="tag ${stTag(c.st)}">${esc(tm("c_status", c.st))}</span></td><td class="small">${c.laws.length ? esc(c.laws[0].n) : "—"}</td><td class="small">${c.st === "dedicated" ? esc(tm("c_epr", c.epr === true ? "yes" : c.epr === false ? "no" : "unk")) : "—"}</td><td class="small">${esc(c.auth[0] || "—")}</td></tr>`; }).join("")}
      </tbody></table></div></section></section>`;
  renderCountryRegion();
}
function renderCountryRegion(){
  const r = $("#r-country"); if (!r) return; const n = S.cSel, c = COUNTRIES[n], L = S.lang;
  if (!c){ r.innerHTML = ""; S._cmemSig = ""; return; }
  const lx = o => o[L] || o.en || "";
  const all = [].concat(c.nsrc || [], c.asrc || []); c.laws.forEach(l => { all.push.apply(all, l.src || []); }); c.fac.forEach(f => { all.push.apply(all, f.src || []); });
  r.innerHTML = `<article class="panel cprof" id="cProf" aria-labelledby="cpT">
    <div class="row between" style="align-items:flex-start"><h3 id="cpT" tabindex="-1" style="font-size:1.5rem;font-family:var(--display);font-weight:800">${esc(n)}</h3><div class="row"><span class="tag ${stTag(c.st)}">${esc(tm("c_status", c.st))}</span>${c.st === "dedicated" ? `<span class="tag service">${esc(tm("c_epr", c.epr === true ? "yes" : c.epr === false ? "no" : "unk"))}</span>` : ""}</div></div>
    <p style="margin-top:8px">${esc(lx(c.note))}</p>${srcLine(c.nsrc)}
    ${c.st !== "dedicated" ? `<div class="banner warn" style="margin-top:12px"><div class="grow small">${esc(t("c_general"))}</div></div>` : ""}
    <div class="two" style="margin-top:18px"><div>
      <h4>${esc(t("c_laws"))}</h4>${c.laws.length ? `<ul class="list">${c.laws.map(l => `<li><b>${esc(l.n)}</b> ${vBadge(confOf(l))}<br><span class="small">${esc(lx(l))}</span>${l.url ? `<br><a class="small" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(t("c_doc"))}<span class="sr"> (${esc(t("ext"))})</span></a>` : ""}<br>${srcLine(l.src)}</li>`).join("")}</ul>` : `<p class="muted small" style="margin-top:6px">${esc(t("c_none_laws"))}</p>`}
      <h4 style="margin-top:16px">${esc(t("c_fac"))}</h4>${c.fac.length ? `<ul class="list">${c.fac.map(f => `<li><b>${esc(f.n)}</b><br><span class="small">${esc(lx(f))}</span>${f.url ? `<br><a class="small" href="${esc(f.url)}" target="_blank" rel="noopener noreferrer">${esc(t("r_open"))}<span class="sr"> (${esc(t("ext"))})</span></a>` : ""}<br>${srcLine(f.src)}</li>`).join("")}</ul>` : `<p class="muted small" style="margin-top:6px">${esc(t("c_fac_none"))}</p>`}
    </div><div>
      <h4>${esc(t("c_auth"))}</h4><ul class="list">${c.auth.map(a => `<li class="small">${esc(a)}</li>`).join("")}</ul>${srcLine(c.asrc)}<p class="tiny muted" style="margin-top:4px">${esc(t("c_auth_note"))}</p>
      <h4 style="margin-top:16px">${esc(t("c_more"))}</h4><ul class="list">
        <li><a href="https://leap.unep.org/en/countries/${c.iso}/national-legislation" target="_blank" rel="noopener noreferrer">${esc(t("c_leap"))}<span class="sr"> (${esc(t("ext"))})</span></a></li>
        <li><a href="https://www.informea.org/en/countries/${c.iso}/party-documents" target="_blank" rel="noopener noreferrer">${esc(t("c_informea"))}<span class="sr"> (${esc(t("ext"))})</span></a></li>
        ${(c.links || []).map(l => `<li><a href="${esc(l[1])}" target="_blank" rel="noopener noreferrer">${esc(l[0])}<span class="sr"> (${esc(t("ext"))})</span></a></li>`).join("")}</ul>
    </div></div>
    ${treatiesCountry(n)}
    <div class="banner" style="margin-top:18px"><div class="grow small"><b>${esc(t("c_orgs_n", (ORGS[n] || []).length))}</b> · ${esc(t("c_pol_n", POLICIES.filter(p => p.country === n).length))}</div><div class="row"><button class="btn ghost sm" type="button" data-act="dirOpen" data-v="${esc(n)}">${esc(t("c_open_dir"))}</button><button class="btn ghost sm" type="button" data-act="libOpen" data-v="${esc(n)}">${esc(t("c_open_lib"))}</button>${PLATFORMS.some(p => p.country === n) ? `<button class="btn ghost sm" type="button" data-act="plOpen" data-v="${esc(n)}">${esc(t("c_plat_n", PLATFORMS.filter(p => p.country === n).length))}</button>` : ""}</div></div>
    <div class="banner" style="margin-top:10px"><div class="grow small"><b>${esc(t("k_open_country"))}</b>${CONTACTS[n] && CONTACTS[n].lists && CONTACTS[n].lists.length ? ` · ${esc(t("k_n_entries", CONTACTS[n].lists.reduce((a, l) => a + l.items.length, 0) || CONTACTS[n].lists.length))}` : ""}</div><button class="btn sm" type="button" data-act="kOpen" data-v="${esc(n)}">${esc(t("k_open_country"))}</button></div>
    <h4 style="margin-top:18px">${esc(t("c_members"))}</h4><div id="r-cmem"></div>
    <h4 style="margin-top:18px">${esc(t("c_events"))}</h4><div id="r-cev"></div>
    <details class="srcbox" style="margin-top:18px"><summary>${esc(t("src_h"))} (${all.filter((v, i, a) => SOURCES[v] && a.indexOf(v) === i).length})</summary>${srcList(all)}</details>
    <div class="row" style="margin-top:14px">${canAct() ? `<button class="btn ghost sm" type="button" data-act="cSuggest" data-v="${esc(n)}">${esc(t("c_suggest"))}</button>` : ""}<button class="btn ghost sm" type="button" data-act="shareLink" data-u="${esc(ART_URL + "#c-" + c.iso)}" data-v="${esc(n)}">${esc(t("share"))}</button><span class="muted tiny">${esc(t("c_reviewed", fmtDate(new Date(C_REVIEWED + "-15"), {month:"long", year:"numeric"})))} · ${esc(t("c_disclaimer"))}</span></div>
  </article>`;
  S._cmemSig = ""; updateCountryLive();
}
const C_KINDS = ["collector","repairer","recycler"];
function updateCountryLive(){
  const rm = $("#r-cmem"), re = $("#r-cev"), n = S.cSel; if (!rm || !COUNTRIES[n]) return;
  const sig = [n, S.lang, Object.keys(S.profiles).length, S.listings.length, S.events.length, S.mod.verified.length, S.mod.suspended.length, S.prefs.blocked.length, S.reviews.length].join("|"); if (sig === S._cmemSig) return; S._cmemSig = sig;
  const svcOwners = {}; S.listings.forEach(l => { if (l.type === "service" && l.country === n && !lHidden(l) && stOf(l) === "active") svcOwners[l.owner] = 1; });
  const ids = Object.keys(S.profiles).filter(u => S.profiles[u].name && !isSus(u) && !isBlocked(u) && (S.profiles[u].country === n && (C_KINDS.indexOf(S.profiles[u].kind) >= 0 || svcOwners[u]))).sort((a,b) => (isVer(b) - isVer(a)) || (rating(b).avg - rating(a).avg));
  rm.innerHTML = ids.length ? `<div class="biz" style="margin-top:8px">${ids.slice(0, 6).map(u => { const p = S.profiles[u]; return `<button class="bizcard" type="button" data-act="profile" data-u="${esc(u)}"><span class="avatar" aria-hidden="true">${initials(p.name)}</span><span style="min-width:0"><b class="item-title" style="margin:0">${esc(p.name)} ${isVer(u)?VER():""}</b><span class="meta"><span>${esc(tm("kind",p.kind))}</span><span>${esc(p.city || "")}</span>${starsHtml(u,true)}</span></span></button>`; }).join("")}</div><div style="margin-top:10px"><button class="btn ghost sm" type="button" data-act="cDir" data-v="${esc(n)}">${esc(t("c_members_all"))}</button></div>`
    : `<p class="muted small" style="margin-top:6px">${esc(t("c_members_none"))}</p>`;
  if (re){ const td = todayStr(); const es = S.events.filter(e => e.country === n && e.date >= td && !isHidden(e.key) && !isSus(e.owner)).sort((a,b) => a.date.localeCompare(b.date)).slice(0, 3);
    re.innerHTML = es.length ? `<ul class="list">${es.map(e => `<li class="row between"><span><b>${esc(e.title)}</b> <span class="muted small">${esc(fmtDate(evDate(e)))} · ${esc(e.city)}</span></span><button class="btn ghost sm" type="button" data-act="learnTab" data-v="events">${esc(t("lt_events"))}</button></li>`).join("")}</ul>` : `<p class="muted small" style="margin-top:6px">${esc(t("ev_none"))}</p>`; }
}
/* ---- hazards library ---- */
function hzRelated(h){ const L = S.lang; return (h.g || []).map(k => GUIDES.find(g => g.k === k)).filter(Boolean).map(g => `<button class="linkbtn small" type="button" data-act="gOpen" data-k="${g.k}">${esc((g[L] || g.en).t)}</button>`).join(" · "); }
function hzCard(h){ const x = h[S.lang] || h.en, F = (k, lbl) => `<div class="hzf"><span class="lab small">${esc(t(lbl))}</span><p class="small">${esc(x[k])}</p></div>`;
  return `<article class="hzcard sev-${h.sev}" id="hz-${h.id}" aria-labelledby="hzT-${h.id}"><div class="row between" style="align-items:flex-start;flex-wrap:nowrap"><h3 id="hzT-${h.id}" style="margin:0">${esc(x.n)}</h3><span class="tag ${h.sev === "high" ? "bad" : h.sev === "med" ? "supply" : "grey"}">${esc(tm("hz_sev", h.sev))}</span></div>
    <div class="meta" style="margin-top:4px"><span>${esc(tm("hz_cat", h.cat))}</span>${h.un ? `<span>${esc(t("hz_un"))}: ${esc(h.un)}</span>` : ""}</div>
    ${F("mat","hz_mat")}<div class="hzgrid">${F("env","hz_env")}${F("hs","hz_hs")}</div>
    <details class="hzmore"><summary>${esc(t("hz_handle"))} · ${esc(t("hz_transport"))} · ${esc(t("hz_dismantle"))} · ${esc(t("hz_recycle"))}</summary><div class="hzgrid">${F("handle","hz_handle")}${F("transport","hz_transport")}${F("dismantle","hz_dismantle")}${F("recycle","hz_recycle")}</div></details>
    <p class="small" style="margin-top:8px"><span class="muted">${esc(t("hz_related"))}:</span> ${hzRelated(h)}</p>
    <div class="row" style="margin-top:8px">${(HZ_CATS2[h.id] || []).length ? `<button class="btn ghost sm" type="button" data-act="hzList" data-v="${h.id}">${esc(t("hz_find_list"))}</button>` : ""}<button class="btn ghost sm" type="button" data-act="hzCol">${esc(t("hz_find_col"))}</button><button class="btn ghost sm" type="button" data-act="shareLink" data-u="${esc(ART_URL + "#hz-" + h.id)}" data-v="${esc(x.n)}">${esc(t("share"))}</button></div>${srcLine(h.src)}</article>`; }
function renderHazards(r){
  r.innerHTML = `<section aria-labelledby="hzH"><header style="margin-bottom:12px"><h2 id="hzH" style="font-size:1.5rem">${esc(t("hz_h"))}</h2><p class="muted small" style="margin-top:4px">${esc(t("hz_p"))}</p></header>
    <div class="row" style="margin-bottom:12px;align-items:flex-end"><div class="field" style="flex:1 1 240px;max-width:380px"><label for="hzq">${esc(t("hz_search"))}</label><input type="search" id="hzq" value="${esc(S.hzq || "")}" autocomplete="off"></div></div>
    <div class="seg" id="hzChips" role="group" aria-label="${esc(t("hz_h"))}" style="margin-bottom:12px">${["all"].concat(HZ_CATS).map(c => `<button class="chip" type="button" data-act="hzCat" data-v="${c}" aria-pressed="${(S.hzCat || "all") === c}">${esc(c === "all" ? t("hz_all") : tm("hz_cat", c))}</button>`).join("")}</div>
    <div id="r-hz"></div></section>`;
  updateHazards();
}
function updateHazards(){ const r = $("#r-hz"); if (!r) return; const q = String(S.hzq || "").toLowerCase().trim(), c = S.hzCat || "all";
  $$("#hzChips .chip").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.v === c)));
  const list = HAZARDS.filter(h => (c === "all" || h.cat === c) && (!q || JSON.stringify(h[S.lang] || h.en).toLowerCase().indexOf(q) >= 0));
  r.innerHTML = list.length ? `<div class="hzcards">${list.map(hzCard).join("")}</div>` : `<p class="muted">${esc(t("r_none"))}</p>`; }
/* ---- printable handbook ---- */
function hbEsc(s){ return esc(s); }

function hbPrint(o){ const d = $("#printDoc"); if (!d) return; d.innerHTML = hbBuild(o); document.body.classList.add("print-hb"); S._hbActive = true;
  try { window.print(); } catch(e){} setTimeout(() => { if (!S._printing){ document.body.classList.remove("print-hb"); S._hbActive = false; d.innerHTML = ""; } }, 1200); }
function openHandbookDlg(){ const me = myP(), cs = ROGEAP.filter(n => CONTACTS[n]);
  openDlg(`${dlgHead(t("hb_h"))}<p class="small muted" style="margin-top:6px">${esc(t("hb_p"))}</p>
    <fieldset style="border:0;padding:0;margin:14px 0 0"><legend class="lab">${esc(t("hb_inc"))}</legend>
      ${[["hbL","hb_inc_lessons"],["hbH","hb_inc_haz"],["hbC","hb_inc_check"],["hbG","hb_inc_gloss"],["hbS","hb_inc_src"]].map(x => `<label class="check" style="display:flex"><input type="checkbox" id="${x[0]}" checked> ${esc(t(x[1]))}</label>`).join("")}
      <div class="field" style="margin-top:10px"><label for="hbK">${esc(t("hb_inc_contacts"))}</label><select id="hbK"><option value="">—</option>${cs.map(n => `<option value="${esc(n)}"${me && me.country === n ? " selected" : ""}>${esc(n)}</option>`).join("")}</select></div></fieldset>
    <p class="err" id="e-hb" role="alert"></p>
    <p class="small muted" style="margin-top:8px">${esc(t("hb_print_tip"))}</p>
    <div class="actions">${S.downloads ? `<button class="btn" type="button" data-act="hbPdfDlg">${esc(t("hb_pdf"))}</button>` : ""}<button class="btn ${S.downloads ? "ghost" : ""}" type="button" data-act="hbGo">${esc(t("hb_go"))}</button><button class="btn ghost" type="button" data-act="closeDlg">${esc(t("f_cancel"))}</button></div>`); }
/* ---- collection points & contacts ---- */
function telFor(p, cc){ const s = String(p || "").trim(); if (!s) return ""; if (s[0] === "+") return "tel:" + s.replace(/[^\d+]/g, ""); const d = s.replace(/\D/g, ""); if (cc && d[0] === "0") return "tel:+" + cc + d.slice(1); return "tel:" + d; }
function mapHref(parts){ return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(parts.filter(Boolean).join(", ")); }
function lxx(o){ return o && typeof o === "object" ? (o[S.lang] || o.en || "") : (o || ""); }
function kMonth(d){ try { return fmtDate(new Date(d + "-15"), {month:"long", year:"numeric"}); } catch(e){ return d; } }
function contactLinks(o, cc, country){ const out = [];
  (o.phone || []).forEach(p => { const h = telFor(p, cc); if (h) out.push(`<a class="btn ghost sm" href="${esc(h)}">${esc(t("k_call"))} <span class="nowrap">${esc(p)}</span></a>`); });
  (o.email || []).forEach(e => out.push(`<a class="btn ghost sm" href="mailto:${esc(e)}">${esc(t("k_email"))}<span class="sr"> ${esc(e)}</span></a>`));
  if (o.web) out.push(`<a class="btn ghost sm" href="${esc(o.web)}" target="_blank" rel="noopener noreferrer">${esc(t("k_web"))}<span class="sr"> (${esc(t("ext"))})</span></a>`);
  if (o.addr && o.addr.length > 8) out.push(`<a class="btn ghost sm" href="${esc(mapHref([o.n && typeof o.n === "string" ? o.n : "", o.addr, o.city, country]))}" target="_blank" rel="noopener noreferrer">${esc(t("k_map"))}<span class="sr"> (${esc(t("ext"))})</span></a>`);
  return out.length ? `<div class="row" style="margin-top:8px">${out.join("")}</div>` : ""; }
function askHref(c, n){ const a = (c.auth || []).find(x => x.email && x.email.length); if (!a) return ""; const p = myP() || {};
  const who = p.name || t("k_ask_who"), place = [p.city, p.country].filter(Boolean).join(", ");
  return "mailto:" + a.email[0] + "?subject=" + encodeURIComponent(t("k_ask_subj") + " (" + n + ")") + "&body=" + encodeURIComponent(t("k_ask_body", who, place) + (p.name ? "\n" + p.name : "") + (p.phone ? "\n" + p.phone : "")); }
function kEntries(list, cc, country, q){ const words = String(q || "").toLowerCase().split(/\s+/).filter(Boolean);
  const its = list.items.filter(it => !words.length || words.every(w => [it.n, it.area, it.city, it.addr].join(" ").toLowerCase().indexOf(w) >= 0));
  if (!list.items.length) return `<p class="small muted" style="margin-top:8px">${esc(t("k_list_pdf_only"))}</p>`;
  if (!its.length) return `<p class="small muted" style="margin-top:8px">${esc(t("k_none_match"))}</p>`;
  return `<ul class="klist">${its.map(it => `<li class="kitem"><b>${esc(it.n)}</b><span class="meta">${it.area ? `<span>${esc(it.area)}</span>` : ""}${it.city ? `<span>${esc(it.city)}</span>` : ""}</span>${it.addr ? `<span class="small" style="display:block;margin-top:2px">${esc(it.addr)}</span>` : ""}${(it.email || []).length ? `<span class="small" style="display:block;overflow-wrap:anywhere">${it.email.map(e => `<a href="mailto:${esc(e)}">${esc(e)}</a>`).join(", ")}</span>` : ""}${contactLinks({n:it.n, addr:it.addr, city:it.city, phone:it.phone}, cc, country)}</li>`).join("")}</ul>`; }
function countryContactsHtml(n, q){ const c = CONTACTS[n] || {}, cc = c.cc, ask = askHref(c, n); const allSrc = [].concat(c.ssrc || [], c.nolsrc || []);
  (c.lists || []).forEach(l => allSrc.push.apply(allSrc, l.src || [])); (c.auth || []).forEach(a => allSrc.push.apply(allSrc, a.src || [])); (c.pro || []).forEach(a => allSrc.push.apply(allSrc, a.src || [])); (c.take || []).forEach(a => allSrc.push.apply(allSrc, a.src || []));
  return `<article class="panel kprof" aria-labelledby="kT-${esc(COUNTRIES[n] ? COUNTRIES[n].iso : "x")}">
    <div class="row between" style="align-items:flex-start"><h3 id="kT-${esc(COUNTRIES[n] ? COUNTRIES[n].iso : "x")}" style="font-size:1.35rem;font-family:var(--display);font-weight:800">${esc(n)}</h3>${ask ? `<a class="btn sm" href="${esc(ask)}">${esc(t("k_ask"))}</a>` : ""}</div>
    <h4 style="margin-top:14px">${esc(t("k_lists"))}</h4>
    ${(c.lists || []).length ? c.lists.map(l => `<section class="klistbox"><div class="row between" style="align-items:flex-start"><div><b>${esc(l.t)}</b><div class="tiny muted">${esc(t("k_list_by", l.org, kMonth(l.date)))} · ${esc(t("k_n_entries", l.items.length))} · <span class="srckind ok">${esc(t("k_official"))}</span></div></div>
        <div class="row"><a class="btn ghost sm" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(t("k_open_list"))}<span class="sr"> (${esc(t("ext"))})</span></a>${S.downloads && l.items.length ? `<button class="btn ghost sm" type="button" data-act="kDl" data-v="${esc(n)}" data-k="${esc(l.id)}">${esc(t("k_dl"))}</button>` : ""}</div></div>
        <p class="small" style="margin-top:6px">${esc(lxx(l.scope))}</p>${kEntries(l, cc, n, q)}</section>`).join("") : `<p class="small muted" style="margin-top:6px">${esc(c.nolist ? lxx(c.nolist) : t("k_nolist"))}</p>${c.nolsrc ? srcLine(c.nolsrc) : ""}`}
    <h4 style="margin-top:18px">${esc(t("k_auth"))}</h4>
    ${(c.auth || []).length ? `<ul class="list">${c.auth.map(a => `<li><b>${esc(a.n)}</b>${a.role ? `<br><span class="small">${esc(lxx(a.role))}</span>` : ""}${a.addr ? `<br><span class="small"><span class="muted">${esc(t("k_addr"))}:</span> ${esc(a.addr)}</span>` : ""}${(a.phone || []).length ? `<br><span class="small">${a.phone.map(p => `<a href="${esc(telFor(p, cc))}" class="nowrap">${esc(p)}</a>`).join(" · ")}</span>` : ""}${(a.email || []).length ? `<br><span class="small">${a.email.map(e => `<a href="mailto:${esc(e)}">${esc(e)}</a>`).join(", ")}</span>` : ""}${a.hours ? `<br><span class="tiny muted">${esc(t("k_hours"))}: ${esc(a.hours)}</span>` : ""}${a.web ? `<br><a class="small" href="${esc(a.web)}" target="_blank" rel="noopener noreferrer">${esc(t("k_web"))}<span class="sr"> (${esc(t("ext"))})</span></a>` : ""}<br>${srcLine(a.src)}</li>`).join("")}</ul>` : ""}
    ${(ORGS[n] || []).length ? `<h4 style="margin-top:18px">${esc(t("hb_annex_orgs"))} <span class="muted small">· ${esc(t("c_orgs_n", ORGS[n].length))}</span></h4><ul class="list">${ORGS[n].slice(0, 6).map(o => `<li class="small"><b>${esc(o.n)}</b> <span class="tag sec-${o.sector}">${esc(tm("sector", o.sector))}</span><br>${esc(lxx(o.d))}</li>`).join("")}</ul><button class="btn ghost sm" type="button" data-act="dirOpen" data-v="${esc(n)}">${esc(t("c_open_dir"))}</button>` : ""}
    ${PLATFORMS.some(p => p.country === n) ? `<h4 style="margin-top:18px">${esc(t("hb_annex_plat"))} <span class="muted small">· ${esc(t("c_plat_n", PLATFORMS.filter(p => p.country === n).length))}</span></h4><ul class="list">${PLATFORMS.filter(p => p.country === n).map(p => `<li class="small"><b>${esc(p.n)}</b> <span class="tag ${p.status === "active" ? "ok" : "grey"}">${esc(tm("pstat", p.status))}</span><br>${esc(lxx(p.d))}</li>`).join("")}</ul><button class="btn ghost sm" type="button" data-act="plOpen" data-v="${esc(n)}">${esc(t("c_open_plat"))}</button>` : ""}
    <div class="kbasel"><b>${esc(t("k_basel"))}</b><p class="small" style="margin-top:2px">${esc(t("k_basel_p"))}</p><a class="small" href="${esc(BASEL_CC)}" target="_blank" rel="noopener noreferrer">basel.int · Country contacts<span class="sr"> (${esc(t("ext"))})</span></a></div>
    <h4 style="margin-top:18px">${esc(t("k_pro"))}</h4>
    ${(c.pro || []).length ? `<ul class="list">${c.pro.map(a => `<li><b>${esc(lxx(a.n))}</b><br><span class="small">${esc(lxx(a.desc))}</span>${a.addr ? `<br><span class="small"><span class="muted">${esc(t("k_addr"))}:</span> ${esc(a.addr)}</span>` : ""}<br>${srcLine(a.src)}</li>`).join("")}</ul>` : `<p class="small muted" style="margin-top:6px">${esc(t("k_pro_none"))}</p>`}
    ${(c.take || []).length ? `<h4 style="margin-top:18px">${esc(t("k_take"))}</h4><ul class="list">${c.take.map(a => `<li><b>${esc(lxx(a.n))}</b><br><span class="small">${esc(lxx(a.desc))}</span>${a.url ? `<br><a class="small" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">${esc(t("r_open"))}<span class="sr"> (${esc(t("ext"))})</span></a>` : ""}<br>${srcLine(a.src)}</li>`).join("")}</ul>` : ""}
    ${(c.forms || []).length ? `<h4 style="margin-top:18px">${esc(t("k_forms"))}</h4><ul class="list">${c.forms.map(f => `<li><a href="${esc(f.url)}" target="_blank" rel="noopener noreferrer">${esc(lxx(f.t))}<span class="sr"> (${esc(t("ext"))})</span></a><br>${srcLine(f.src)}</li>`).join("")}</ul>` : ""}
    ${c.steps ? `<section class="panel gacts" style="margin-top:18px"><h4>${esc(t("k_steps"))}</h4><ol class="ksteps">${(c.steps[S.lang] || c.steps.en).map(s => `<li>${esc(s)}</li>`).join("")}</ol>${srcLine(c.ssrc)}</section>` : ""}
    <details class="srcbox" style="margin-top:16px"><summary>${esc(t("src_h"))} (${allSrc.filter((v, i, a) => SOURCES[v] && a.indexOf(v) === i).length})</summary>${srcList(allSrc)}</details>
  </article>`; }
function renderCollect(r){
  if (S.kSel === undefined){ const me = myP(); S.kSel = me && COUNTRIES[me.country] ? me.country : "all"; }
  const names = ROGEAP.filter(n => COUNTRIES[n]), withList = names.filter(n => CONTACTS[n] && (CONTACTS[n].lists || []).length);
  r.innerHTML = `<section aria-labelledby="kH"><header style="margin-bottom:12px"><h2 id="kH" style="font-size:1.5rem">${esc(t("k_h"))}</h2><p class="muted small" style="margin-top:4px">${esc(t("k_p"))} ${esc(t("k_countries_with", withList.length, names.length))}</p></header>
    <div class="banner warn" style="margin:0 0 14px"><div class="grow small">${esc(t("k_verify"))}</div></div>
    <div class="filters" style="margin:0 0 14px"><div class="field"><label for="kSel">${esc(t("c_pick"))}</label><select id="kSel" data-lf="kSel"><option value="all"${S.kSel==="all"?" selected":""}>${esc(t("k_all"))}</option>${names.map(n => `<option value="${esc(n)}"${S.kSel===n?" selected":""}>${esc(n)}${CONTACTS[n] && (CONTACTS[n].lists || []).length ? " · " + esc(t("k_n_entries", CONTACTS[n].lists.reduce((a, l) => a + (l.items.length || 1), 0))) : ""}</option>`).join("")}</select></div>
      <div class="field wide"><label for="kq">${esc(t("k_filter"))}</label><input type="search" id="kq" value="${esc(S.kq || "")}" placeholder="Ikeja, Kumasi, Tamale…" autocomplete="off"></div></div>
    <div id="r-collect"></div></section>`;
  updateCollect();
}
function updateCollect(){
  const r = $("#r-collect"); if (!r) return;
  const names = ROGEAP.filter(n => COUNTRIES[n]);
  const list = S.kSel && S.kSel !== "all" ? [S.kSel] : names.slice().sort((a, b) => ((CONTACTS[b] && CONTACTS[b].lists ? CONTACTS[b].lists.length : 0) - (CONTACTS[a] && CONTACTS[a].lists ? CONTACTS[a].lists.length : 0)) || (((CONTACTS[b] || {}).auth || []).length - ((CONTACTS[a] || {}).auth || []).length));
  r.innerHTML = list.map(n => S.kSel === "all" ? `<details class="kcountry"${(CONTACTS[n] && (CONTACTS[n].lists || []).length) || S.kq ? " open" : ""}><summary><b>${esc(n)}</b> <span class="muted small">${CONTACTS[n] && (CONTACTS[n].lists || []).length ? esc(t("k_n_entries", CONTACTS[n].lists.reduce((a, l) => a + l.items.length, 0))) : CONTACTS[n] && (CONTACTS[n].auth || []).length ? esc(t("k_auth")) : esc(t("k_basel"))}</span></summary>${countryContactsHtml(n, S.kq)}</details>` : countryContactsHtml(n, S.kq)).join("");
}
function kCSV(n, id){ const c = CONTACTS[n], l = c && (c.lists || []).find(x => x.id === id); if (!l) return; saveFile("official-collection-points-" + (COUNTRIES[n] ? COUNTRIES[n].iso : "x") + ".csv", csv([["name","area","city","address","emails","phones","source","published"]].concat(l.items.map(i => [i.n, i.area, i.city, i.addr, (i.email || []).join("; "), (i.phone || []).join("; "), l.url, l.date])))); }
/* ---- resources ---- */
function renderResources(r){
  r.innerHTML = `${rogeapPanel()}<section aria-labelledby="rsH" style="margin-top:22px"><header style="margin-bottom:12px"><h2 id="rsH" style="font-size:1.5rem">${esc(t("r_h"))}</h2><p class="muted small" style="margin-top:4px">${esc(t("r_p"))} ${esc(t("src_checked", fmtDate(new Date(SRC_CHECKED + "-15"), {month:"long", year:"numeric"})))}.</p></header>
    <div class="filters" style="margin:0 0 14px"><div class="field wide"><label for="rq">${esc(t("search"))}</label><input type="search" id="rq" value="${esc(S.rq)}" placeholder="GOGLA, World Bank, Basel…" autocomplete="off"></div>
      <div class="field"><label for="rType">${esc(t("r_type_lbl"))}</label><select id="rType" data-lf="rType"><option value="all">${esc(t("r_any"))}</option>${RES_TYPES.map(x => `<option value="${x}"${S.rType===x?" selected":""}>${esc(tm("r_type",x))}</option>`).join("")}</select></div>
      <div class="field"><label for="rAud">${esc(t("r_aud_lbl"))}</label><select id="rAud" data-lf="rAud"><option value="all">${esc(t("r_any_aud"))}</option>${["company","government","recycler"].map(x => `<option value="${x}"${S.rAud===x?" selected":""}>${esc(tm("r_aud",x))}</option>`).join("")}</select></div>
      ${S.uid ? `<div class="row wide"><label class="check"><input type="checkbox" data-lf="rSaved"${S.rSaved?" checked":""}> ${esc(t("r_saved_only"))}</label></div>` : ""}</div>
    <div id="r-res"></div></section>`;
  updateRes();
}
function updateRes(){
  const r = $("#r-res"); if (!r) return; const L = S.lang, q = S.rq.trim().toLowerCase(), saved = S.prefs.res || [];
  const sig = [L, q, S.rType, S.rAud, S.rSaved, saved.join(","), !!S.uid].join("|"); if (sig === r.dataset.sig) return; r.dataset.sig = sig;
  const list = RESOURCES.filter(x => (S.rType === "all" || x.type === S.rType) && (S.rAud === "all" || x.aud.indexOf(S.rAud) >= 0) && (!S.rSaved || saved.indexOf(x.id) >= 0) && (!q || [x.t, x.org, x.en, x[L]].join(" ").toLowerCase().indexOf(q) >= 0));
  r.innerHTML = list.length ? `<div class="rescards">${list.map(x => { const sv = saved.indexOf(x.id) >= 0, used = GUIDES.filter(g => (g.res || []).indexOf(x.id) >= 0);
    return `<article class="rescard"><div class="row between" style="flex-wrap:nowrap;align-items:flex-start"><span class="muted small">${esc(x.org)}</span><span class="tag grey">${esc(tm("r_type", x.type))}</span></div>
      <h3 style="margin:6px 0 4px"><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.t)}<span class="sr"> (${esc(t("ext"))})</span> <span aria-hidden="true">↗</span></a></h3>
      <p class="small">${esc(x[L] || x.en)}</p>
      <div class="meta" style="margin-top:8px">${x.aud.map(a => `<span>${esc(tm("r_aud", a))}</span>`).join("")}</div>
      ${used.length ? `<p class="tiny muted" style="margin-top:6px">${esc(t("r_used"))}: ${used.map(g => `<button class="linkbtn tiny" type="button" data-act="gOpenFrom" data-k="${g.k}">${esc((g[L] || g.en).t)}</button>`).join(", ")}</p>` : ""}
      <div class="row" style="margin-top:10px"><a class="btn sm" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(t("r_open"))}<span class="sr"> ${esc(x.t)} (${esc(t("ext"))})</span></a>${S.uid && S.db ? `<button class="btn ghost sm" type="button" data-act="resSave" data-v="${x.id}" aria-pressed="${sv}">${I.star(16, sv)}<span>${esc(sv ? t("r_saved") : t("r_save"))}</span></button>` : ""}</div></article>`; }).join("")}</div>` : `<p class="muted">${esc(t("r_none"))}</p>`;
}
/* ---- quiz with random sets and explanations ---- */
const QUIZ_N = 8;
function newQuizSet(){ const idx = QUIZ.map((q, i) => i); for (let i = idx.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const tmp = idx[i]; idx[i] = idx[j]; idx[j] = tmp; } S.quizSet = idx.slice(0, Math.min(QUIZ_N, idx.length)); S.quiz = {}; }
function updateQuiz(){
  const r = $("#r-quiz"); if (!r) return; const L = S.lang;
  if (!S.quizSet || !S.quizSet.length) newQuizSet();
  const qp = $("#qP"); if (qp) qp.textContent = t("quiz_p", S.quizSet.length, QUIZ.length);
  const answered = S.quizSet.filter(i => S.quiz[i] !== undefined).length, score = S.quizSet.filter(i => S.quiz[i] === QUIZ[i].a).length;
  if (answered === S.quizSet.length && S.quizSet.length){ const pct = Math.round(score * 100 / S.quizSet.length); if (pct > (+LS.get("quizBest", 0) || 0)) LS.set("quizBest", pct); if (canAct() && pct > (+S.prefs.quizBest || 0)){ patchPrefs(d => { d.quizBest = Math.max(+d.quizBest || 0, pct); }).catch(() => {}); } }
  r.innerHTML = S.quizSet.map((i, n) => { const q = QUIZ[i], x = q[L] || q.en, pk = S.quiz[i];
    return `<fieldset style="border:0;padding:0;margin:18px 0 0"><legend><b>${n+1}. ${esc(x.q)}</b></legend>${x.o.map((o, j) => { let cls = ""; if (pk !== undefined){ if (j === q.a) cls = " right"; else if (j === pk) cls = " wrong"; }
      return `<button type="button" class="qopt${cls}" data-act="quiz" data-q="${i}" data-o="${j}"${pk !== undefined ? " disabled" : ""}>${esc(o)}${pk !== undefined && j === q.a ? ` <span class="sr">(${esc(t("quiz_right"))})</span>` : ""}</button>`; }).join("")}
      ${pk !== undefined ? `<p class="small" role="status"><b style="color:${pk === q.a ? "var(--pcb)" : "var(--danger)"}">${esc(pk === q.a ? t("quiz_right") : t("quiz_wrong"))}.</b> ${x.x ? `<span>${esc(x.x)}</span>` : ""}</p>` : ""}</fieldset>`; }).join("") +
    (answered === S.quizSet.length ? `<div class="banner" role="status"><div class="grow"><b>${esc(t("quiz_score", score, S.quizSet.length))}</b></div><button class="btn ghost sm" type="button" data-act="quizReset">${esc(t("quiz_new"))}</button></div>` : "");
}
function todayStr(){ const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0"); }
function median(a){ const s = a.slice().sort((x,y) => x - y), m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m-1] + s[m]) / 2; }
function priceGroups(){ const g = {};
  S.listings.forEach(l => { const st = stOf(l); if (lHidden(l) || (st !== "active" && st !== "reserved") || l.type === "service" || (l.priceType !== "sale" && l.priceType !== "negotiable")) return; const p = +l.price, q = +l.quantity; if (!(p > 0) || !(q > 0) || !l.currency) return;
    const k = [catLabel(l), l.currency, l.unit || "units"].join("|"); (g[k] = g[k] || []).push(p / q); });
  return Object.keys(g).filter(k => g[k].length >= 2).map(k => { const v = g[k], p = k.split("|"); return {cat:p[0], cur:p[1], unit:p[2], n:v.length, med:median(v), min:Math.min.apply(null, v), max:Math.max.apply(null, v)}; }).sort((a,b) => a.cat.localeCompare(b.cat) || b.n - a.n); }
function evDate(e){ try { const p = e.date.split("-"); return new Date(+p[0], +p[1]-1, +p[2]); } catch(x){ return new Date(); } }
function gcalHref(e){ const pad = n => String(n).padStart(2, "0"), ymd = d => d.getFullYear() + pad(d.getMonth()+1) + pad(d.getDate()); let dates;
  if (e.time && /^\d\d:\d\d$/.test(e.time)){ const st = evDate(e); st.setHours(+e.time.slice(0,2), +e.time.slice(3,5), 0, 0); const en = new Date(st.getTime() + 2 * 3600000);
    const f = d => ymd(d) + "T" + pad(d.getHours()) + pad(d.getMinutes()) + "00"; dates = f(st) + "/" + f(en); }
  else { const st = evDate(e), en = evDate(e); en.setDate(en.getDate() + 1); dates = ymd(st) + "/" + ymd(en); }
  return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(e.title) + "&dates=" + dates + "&details=" + encodeURIComponent((e.desc || "") + "\n\nE-Waste Link") + "&location=" + encodeURIComponent([e.venue, e.city, e.country].filter(Boolean).join(", ")); }
function eventCard(e){
  const d = evDate(e), going = S.myGoing.indexOf(e.key) >= 0, n = S.going[e.key] || 0, mine = e.owner === S.uid, K = esc(e.key);
  return `<li class="ev"><div class="evdate" aria-hidden="true"><b>${d.getDate()}</b><span>${esc(fmtDate(d, {month:"short"}))}</span></div>
    <div class="grow"><div class="row"><h3 style="margin:0">${esc(e.title)}</h3><span class="tag service">${esc(tm("ev_kinds", e.kind))}</span></div>
      <div class="meta" style="margin-top:4px"><span>${esc(fmtDate(d, {weekday:"long", day:"numeric", month:"long", year:"numeric"}))}${e.time ? " · " + esc(e.time) : ""}</span><span>${esc([e.venue, e.city, e.country].filter(Boolean).join(", "))}</span></div>
      <div class="meta"><span>${esc(t("ev_by"))} ${esc(nameOf(e.owner))}${isVer(e.owner) ? " " + VER() : ""}</span>${n ? `<span>${esc(t("ev_n_going", n))}</span>` : ""}</div>
      ${e.desc ? `<p class="small" style="margin-top:6px;white-space:pre-wrap">${esc(e.desc)}</p>` : ""}
      <div class="row" style="margin-top:10px">${canAct() && myP() && !mine ? `<button class="btn ${going ? "" : "ghost "}sm" type="button" data-act="evGo" data-k="${K}" aria-pressed="${going}">${esc(going ? t("ev_going_on") : t("ev_going"))}</button>` : ""}
        <a class="btn ghost sm" href="${esc(gcalHref(e))}" target="_blank" rel="noopener noreferrer">${esc(t("ev_cal"))}</a>
        <a class="btn ghost sm" href="https://wa.me/?text=${encodeURIComponent(e.title + " — " + e.date + " " + [e.city, e.country].filter(Boolean).join(", ") + " " + ART_URL + "#e-" + e.id)}" target="_blank" rel="noopener noreferrer">${esc(t("share_wa"))}</a>
        ${mine ? `<button class="btn danger sm" type="button" data-act="evDel" data-k="${esc(e.id)}">${esc(t("del"))}</button>` : canAct() ? `<button class="btn ghost sm" type="button" data-act="report" data-type="event" data-k="${K}" data-u="${esc(e.owner)}">${esc(t("report"))}</button>` : ""}
        ${S.isAdmin && !mine ? `<button class="btn ghost sm" type="button" data-act="modHide" data-k="${K}">${esc(t("a_hide"))}</button>` : ""}</div></div></li>`; }
function updateLearn(){
  updateCountryLive(); if ($("#r-res")) updateRes();
  const ri = $("#r-impact");
  if (ri){ const ds = S.deals.filter(d => !isSus(d.owner)), im = impact(ds);
    const members = Object.keys(S.profiles).filter(u => S.profiles[u] && S.profiles[u].name && !isSus(u)).length;
    const act = S.listings.filter(l => !lHidden(l) && stOf(l) === "active").length;
    ri.innerHTML = colChart("deals", dx("ch_deals"), monthly(ds.map(d => d.at))) + `<div class="stats"><div class="stat"><b>${fmtNum(im.deals)}</b><span class="muted small">${esc(t("i_deals"))}</span></div><div class="stat"><b>${fmtNum(im.conf)}</b><span class="muted small">${esc(t("i_confirmed"))}</span></div><div class="stat"><b>${fmtNum(im.kg)}</b><span class="muted small">${esc(t("i_kg"))}</span></div><div class="stat"><b>${fmtNum(im.units)}</b><span class="muted small">${esc(t("i_units"))}</span></div></div>
      <div class="stats" style="border-top:0"><div class="stat"><b>${fmtNum(members)}</b><span class="muted small">${esc(t("i_members"))}</span></div><div class="stat"><b>${fmtNum(act)}</b><span class="muted small">${esc(t("i_active"))}</span></div></div>
      <div class="two" style="margin-top:18px"><div><h4 style="margin-bottom:10px">${esc(t("by_cat"))}</h4>${bars(im.byCat)}</div><div><h4 style="margin-bottom:10px">${esc(t("by_country"))}</h4>${bars(im.byCo)}</div></div>`; }
  const rpr = $("#r-prices");
  if (rpr){ const g = priceGroups();
    rpr.innerHTML = g.length ? `<div class="tablewrap"><table><thead><tr><th scope="col">${esc(t("pr_cat"))}</th><th scope="col">${esc(t("pr_med"))}</th><th scope="col">${esc(t("pr_range"))}</th><th scope="col">${esc(t("pr_n"))}</th></tr></thead><tbody>${g.map(x => `<tr><td>${esc(x.cat)}</td><td><b>${fmtNum(Math.round(x.med*100)/100)} ${esc(x.cur)}</b> / ${esc(tm("unit", x.unit))}</td><td>${fmtNum(Math.round(x.min*100)/100)} – ${fmtNum(Math.round(x.max*100)/100)}</td><td>${x.n}</td></tr>`).join("")}</tbody></table></div>` : `<p class="muted">${esc(t("pr_none"))}</p>`; }
  const rev = $("#r-events");
  if (rev){ if (!S.loaded.events){ rev.innerHTML = `<div class="feed">${'<div class="skel"></div>'.repeat(3)}</div>`; } else { const td = todayStr();
    const es = S.events.filter(e => !isHidden(e.key) && !isSus(e.owner) && !isBlocked(e.owner) && (S.evPast ? e.date < td : e.date >= td)).sort((a,b) => S.evPast ? (b.date.localeCompare(a.date)) : (a.date.localeCompare(b.date) || String(a.time||"").localeCompare(String(b.time||""))));
    $$('[data-act="evPast"]').forEach(c => c.setAttribute("aria-pressed", String((c.dataset.v === "1") === S.evPast)));
    rev.innerHTML = es.length ? `<ul class="list evlist">${es.slice(0, 60).map(eventCard).join("")}</ul>` : notice(S.evPast ? t("ev_past_none") : t("ev_none"), "", !S.evPast && canAct() && myP() ? `<button class="btn" type="button" data-act="evAdd">${esc(t("ev_add"))}</button>` : ""); } }
  $$("#topicChips .chip").forEach(c => c.setAttribute("aria-pressed", String(c.dataset.v === S.topicF)));
  const rp = $("#r-posts");
  if (rp){ if (!S.loaded.posts){ rp.innerHTML = `<div class="feed">${'<div class="skel"></div>'.repeat(3)}</div>`; } else { const ps = S.posts.filter(p => !isHidden(p.key) && !isSus(p.author) && !isBlocked(p.author)).filter(p => S.topicF === "all" || p.topic === S.topicF).sort((a,b) => b.createdAt - a.createdAt).slice(0, 60);
    rp.innerHTML = ps.length ? ps.map(p => { const liked = S.myLiked.indexOf(p.key) >= 0, n = S.likes[p.key] || 0, mine = p.author === S.uid;
      return `<article class="post"><div class="row between"><h3>${esc(p.title)}</h3>${p.topic ? `<span class="tag grey">${esc(tm("topic", p.topic))}</span>` : ""}</div><div class="muted small">${esc(nameOf(p.author))}${isVer(p.author) ? " " + VER() : ""} · ${esc(ago(p.createdAt))}</div><p>${esc(p.body)}</p>
        <div class="row" style="margin-top:10px">${canAct() && !mine && !p._legacy ? `<button class="btn ghost sm" type="button" data-act="like" data-k="${esc(p.key)}" aria-pressed="${liked}">${I.star(16, liked)}<span>${esc(t("helpful"))}${n ? " · " + n : ""}</span></button>` : n ? `<span class="muted small">${esc(t("helpful"))} · ${n}</span>` : ""}
        ${mine && !p._legacy ? `<button class="btn danger sm" type="button" data-act="delTip" data-k="${esc(p.id)}">${esc(t("del"))}</button>` : ""}${canAct() && !mine ? `<button class="btn ghost sm" type="button" data-act="report" data-type="post" data-k="${esc(p.key)}" data-u="${esc(p.author)}">${esc(t("report"))}</button>` : ""}
        ${S.isAdmin && !mine ? `<button class="btn ghost sm" type="button" data-act="modHide" data-k="${esc(p.key)}">${esc(t("a_hide"))}</button>` : ""}</div></article>`; }).join("") : `<p class="muted" style="margin-top:10px">${esc(t("c_none"))}</p>`; } }
}
function openEventForm(){
  const me = myP() || {}; if (!S.evForm) S.evForm = {title:"", kind:"collection", date:"", time:"", country: me.country || "", countryOther:"", city: me.city || "", venue:"", desc:""};
  const f = S.evForm;
  openDlg(`${dlgHead(t("ev_add"))}<form novalidate onsubmit="return false"><div class="form" style="margin-top:14px">
    <div class="field full"><label for="evT">${esc(t("ev_title"))} <span class="req" aria-hidden="true">*</span></label><input type="text" id="evT" data-ev="title" maxlength="120" value="${esc(f.title)}" aria-describedby="e-evT"><span class="err" id="e-evT" role="alert"></span></div>
    <div class="field"><label for="evK">${esc(t("ev_kind"))}</label><select id="evK" data-ev="kind">${EV_KINDS.map(k => `<option value="${k}"${f.kind===k?" selected":""}>${esc(tm("ev_kinds", k))}</option>`).join("")}</select></div>
    <div class="field"><label for="evD">${esc(t("ev_date"))} <span class="req" aria-hidden="true">*</span></label><input type="date" id="evD" data-ev="date" min="${todayStr()}" value="${esc(f.date)}" placeholder="YYYY-MM-DD" aria-describedby="e-evD"><span class="err" id="e-evD" role="alert"></span></div>
    <div class="field"><label for="evTm">${esc(t("ev_time"))}</label><input type="time" id="evTm" data-ev="time" value="${esc(f.time)}" placeholder="HH:MM"></div>
    <div class="field"><label for="evC">${esc(t("f_country"))} <span class="req" aria-hidden="true">*</span></label><select id="evC" data-ev="country"><option value="">—</option>${countryOpts(f.country && ROGEAP.indexOf(f.country) < 0 && f.country !== "__other" ? "__x" : f.country, false)}</select><input type="text" id="evCo" data-ev="countryOther" maxlength="60" value="${esc(f.countryOther)}" placeholder="${esc(t("other_country_ph"))}" aria-label="${esc(t("other_country"))}"${f.country === "__other" ? "" : " hidden"} style="margin-top:6px"><span class="err" id="e-evC" role="alert"></span></div>
    <div class="field"><label for="evCi">${esc(t("f_city"))} <span class="req" aria-hidden="true">*</span></label><input type="text" id="evCi" data-ev="city" maxlength="80" value="${esc(f.city)}" aria-describedby="e-evCi"><span class="err" id="e-evCi" role="alert"></span></div>
    <div class="field full"><label for="evV">${esc(t("ev_venue"))}</label><input type="text" id="evV" data-ev="venue" maxlength="160" value="${esc(f.venue)}"></div>
    <div class="field full"><label for="evDs">${esc(t("ev_desc"))}</label><textarea id="evDs" data-ev="desc" maxlength="1500">${esc(f.desc)}</textarea></div>
    <div class="full row"><button class="btn" type="button" data-act="evSave" id="evGo">${esc(t("ev_save"))}</button><button class="btn ghost" type="button" data-act="closeDlg">${esc(t("f_cancel"))}</button></div></div></form>`, {type:"evform"});
  if (f.country === "__other"){ const s = $("#evC"); if (s) s.value = "__other"; }
}
async function saveEvent(){
  const f = S.evForm; if (!f) return; const e = {};
  if (f.title.trim().length < 4) e.evT = t("required");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(f.date) || f.date < todayStr()) e.evD = t("ev_date_err");
  const country = f.country === "__other" ? f.countryOther.trim() : f.country; if (!country) e.evC = t("required");
  if (!f.city.trim()) e.evCi = t("required");
  if (!showErrors(e, ["evT","evD","evC","evCi"])) return;
  const btn = $("#evGo"); btn.disabled = true;
  const item = {id: rid(), title: f.title.trim().slice(0,120), kind: f.kind, date: f.date, time: /^\d\d:\d\d$/.test(f.time) ? f.time : "", country: country.slice(0,60), city: f.city.trim().slice(0,80), venue: f.venue.trim().slice(0,160), desc: f.desc.trim().slice(0,1500), createdAt: Date.now()};
  try { await mutate(myPath("events"), {items:[], going:[]}, d => { d.items = (Array.isArray(d.items) ? d.items : []).concat(item).slice(-50); if (!Array.isArray(d.going)) d.going = []; fitItems(d, "items"); });
    S.evForm = null; S.evPast = false; closeDlg(); toast(t("ev_saved")); } catch(err){ btn.disabled = false; fail(err); }
}
async function sendTip(){
  const tp = S.tip, e = {}; if (tp.title.trim().length < 3) e.cT = t("required"); if (tp.body.trim().length < 10) e.cB = t("required");
  if (!showErrors(e, ["cT","cB"])) return;
  const btn = $("#cGo"); btn.disabled = true;
  const item = {id: rid(), title: tp.title.trim().slice(0,120), topic: tp.topic, body: tp.body.trim().slice(0,2000), createdAt: Date.now()};
  try { await mutate(myPath("posts"), {items:[], liked:[]}, d => { d.items = (Array.isArray(d.items) ? d.items : []).concat(item).slice(-100); if (!Array.isArray(d.liked)) d.liked = []; fitItems(d, "items"); });
    S.tip = {title:"", topic: tp.topic, body:""}; $("#cT").value = ""; $("#cB").value = ""; btn.disabled = false; toast(t("c_posted")); }
  catch(err){ btn.disabled = false; fail(err); }
}
/* ================= admin ================= */
function renderAdmin(){
  if (!S.isAdmin){ app.innerHTML = `<section class="page">${notice(t("err_perm"), "")}</section>`; return; }
  const a = S.mod.ann || {};
  app.innerHTML = `<section class="page"><div class="page-head"><div><h2 tabindex="-1" id="pageTitle">${esc(t("admin_h"))}</h2><p class="muted small">${esc(t("admin_p"))}</p></div></div>
    ${adminTabsHtml()}
    <div data-ad="overview"><div id="r-aover"></div><div id="r-astats" hidden></div></div>
    <section class="section" data-ad="content" aria-labelledby="acH"><header class="row between"><h2 id="acH">${esc(tm("ad_tabs", "content"))}</h2></header>
      <div class="filters" style="margin:10px 0"><div class="field"><label for="adCT">${esc(t("r_type_lbl"))}</label><select id="adCT" data-lf="adCT">${["all","listing","topic","reply","post","event"].map(x => `<option value="${x}"${S.adCT===x?" selected":""}>${esc(tm("ad_content_type", x))}</option>`).join("")}</select></div><div class="field wide"><label for="adCQ">${esc(t("ad_content_q"))}</label><input type="search" id="adCQ" value="${esc(S.adCQ || "")}" autocomplete="off"></div></div><div id="r-acontent"></div></section>
    <section class="section" data-ad="feeds" aria-labelledby="afeH"><h2 id="afeH">${esc(t("fe_admin_h"))}</h2><div id="r-afeeds" style="margin-top:10px">${feedAdminHtml()}</div></section>
    <section class="section" data-ad="forum" aria-labelledby="afH"><h2 id="afH">${esc(tm("ad_tabs", "forum"))}</h2><div id="r-aforum" style="margin-top:10px"></div></section>
    <section class="section" data-ad="log" aria-labelledby="alH"><header class="row between"><h2 id="alH">${esc(tm("ad_tabs", "log"))}</h2>${S.downloads ? `<button class="btn ghost sm" type="button" data-act="expLog">${esc(t("ad_exp_log"))}</button>` : ""}</header><div id="r-alog" style="margin-top:10px"></div></section>
    <section class="section" data-ad="reports" aria-labelledby="arH"><h2 id="arH">${esc(t("a_reports"))}</h2><div id="r-reports" style="margin-top:10px"></div></section>
    <section class="section" data-ad="members" aria-labelledby="amH"><header class="row between"><h2 id="amH">${esc(t("a_members"))}</h2><div style="flex:0 1 300px"><label class="sr" for="mq">${esc(t("a_search"))}</label><input type="search" id="mq" value="${esc(S.memberQ)}" placeholder="${esc(t("a_search"))}"></div></header><div id="r-members"></div></section>
    <section class="section" data-ad="hidden" aria-labelledby="ahH"><h2 id="ahH">${esc(t("a_hidden"))}</h2><div id="r-hidden" style="margin-top:10px"></div></section>
    <div class="two section" data-ad="tools">
      <section class="panel" aria-labelledby="aaH"><h2 id="aaH" style="font-size:1.3rem">${esc(t("a_ann"))}</h2><p class="muted small" style="margin:6px 0 12px">${esc(t("a_ann_p"))}</p>
        <div class="field"><label for="annEn">${esc(t("a_ann_en"))}</label><textarea id="annEn" maxlength="400" style="min-height:70px">${esc(a.en || "")}</textarea></div>
        <div class="field" style="margin-top:10px"><label for="annFr">${esc(t("a_ann_fr"))}</label><textarea id="annFr" maxlength="400" style="min-height:70px" lang="fr">${esc(a.fr || "")}</textarea></div>
        <div class="field" style="margin-top:10px"><label for="annPt">${esc(t("a_ann_pt"))}</label><textarea id="annPt" maxlength="400" style="min-height:70px" lang="pt">${esc(a.pt || "")}</textarea></div>
        <div class="row" style="margin-top:12px"><button class="btn" type="button" data-act="annSave">${esc(t("a_ann_save"))}</button>${a.at ? `<button class="btn ghost" type="button" data-act="annClear">${esc(t("a_ann_clear"))}</button>` : ""}</div></section>
      <section class="panel" aria-labelledby="aeH"><h2 id="aeH" style="font-size:1.3rem">${esc(t("a_export"))}</h2>
        ${S.downloads ? `<div class="row" style="margin-top:12px"><button class="btn ghost" type="button" data-act="expForum">${esc(t("ad_exp_forum"))}</button><button class="btn ghost" type="button" data-act="expEvents">${esc(t("ad_exp_events"))}</button><button class="btn ghost" type="button" data-act="expAll">${esc(t("a_exp_l"))}</button><button class="btn ghost" type="button" data-act="expMem">${esc(t("a_exp_m"))}</button><button class="btn ghost" type="button" data-act="expDeals">${esc(t("a_exp_d"))}</button></div>` : `<p class="muted small">${esc(t("export_fail"))}</p>`}
        <div id="r-legacy"></div></section>
    </div></section>`;
  updateAdmin();
}
function targetLabel(type, key){
  if (type === "correction") return esc(t("corr")) + ": " + esc(key);
  if (type === "topic" || type === "reply"){ const tp = type === "topic" ? S.topics.find(x => x.key === key) : (() => { const rp = S.freplies.find(x => x.key === key); return rp ? S.topics.find(x => x.key === rp.t) : null; })();
    return tp ? `<button class="linkbtn" type="button" data-act="foOpen" data-k="${esc(tp.key)}">${esc(tp.title)}</button>` : `<span class="muted">${esc(t("listing_removed"))}</span>`; }
  if (type === "listing"){ const l = findL(key); return l ? `<button class="linkbtn" type="button" data-act="open" data-k="${esc(key)}">${esc(l.title)}</button>` : `<span class="muted">${esc(t("a_target_gone"))}</span>`; }
  if (type === "org") return esc(t("dir_suggest")) + ": " + esc(key);
  if (type === "country") return esc(key) + ` <button class="linkbtn small" type="button" data-act="cOpen" data-v="${esc(key)}">${esc(t("c_open"))}</button>`;
  if (type === "event"){ const e = S.events.find(x => x.key === key); return e ? esc(e.title + " · " + e.date) : `<span class="muted">${esc(t("a_target_gone"))}</span>`; }
  if (type === "post"){ const p = S.posts.find(x => x.key === key); return p ? esc(p.title) : `<span class="muted">${esc(t("a_target_gone"))}</span>`; }
  return S.profiles[key] ? `<button class="linkbtn" type="button" data-act="profile" data-u="${esc(key)}">${esc(nameOf(key))}</button>` : `<span class="muted">${esc(t("a_target_gone"))}</span>`;
}
function updateAdmin(){
  if (!$("#r-reports")) return; updateAdminExtras();
  const members = Object.keys(S.profiles).filter(u => S.profiles[u] && S.profiles[u].name);
  const st = $("#r-astats"); if (st) st.innerHTML = stackChart("ltypes", dx("ch_types"), ["supply","service","wanted"].map(ty => ({l: t("t_" + ty), v: S.listings.filter(l => l.type === ty && stOf(l) === "active" && !lHidden(l)).length, c: ty}))) + `<div class="stats"><div class="stat"><b>${fmtNum(members.length)}</b><span class="muted small">${esc(t("i_members"))}</span></div><div class="stat"><b>${fmtNum(S.listings.filter(l => stOf(l) === "active").length)}</b><span class="muted small">${esc(t("i_active"))}</span></div><div class="stat"><b>${fmtNum(S.deals.length)}</b><span class="muted small">${esc(t("i_deals"))} (${fmtNum(S.deals.filter(isConfirmed).length)} ✓)</span></div><div class="stat"><b>${fmtNum(S.reports.filter(r => S.mod.resolved.indexOf(r.key) < 0).length)}</b><span class="muted small">${esc(t("a_reports"))}</span></div></div>`;
  const open = S.reports.filter(r => S.mod.resolved.indexOf(r.key) < 0).sort((a,b) => b.at - a.at);
  $("#r-reports").innerHTML = open.length ? `<ul class="list">${open.map(r => { const hid = r.type !== "user" && isHidden(r.target);
    return `<li><div class="row between"><div><span class="tag bad">${esc(tm("rr", r.reason))}</span> <span class="tag grey">${esc(rtypeLabel(r.type))}</span> ${targetLabel(r.type, r.target)}</div><span class="muted tiny">${esc(ago(r.at))}</span></div>
      ${r.note ? `<p class="small" style="margin-top:6px;white-space:pre-wrap">${esc(r.note)}</p>` : ""}<div class="muted tiny" style="margin-top:4px">${esc(t("a_reported_by"))}: ${esc(nameOf(r.by))}${r.owner ? " · " + esc(t("posted_by")) + ": " + esc(nameOf(r.owner)) : ""}</div>
      <div class="row" style="margin-top:8px">${r.type !== "user" ? `<button class="btn ghost sm" type="button" data-act="modHide" data-k="${esc(r.target)}">${esc(hid ? t("a_unhide") : t("a_hide"))}</button>` : ""}${r.owner && r.owner !== S.uid ? `<button class="btn ghost sm" type="button" data-act="modSus" data-u="${esc(r.owner)}">${esc(isSus(r.owner) ? t("a_unsuspend") : t("a_suspend"))}</button>` : ""}<button class="btn sm" type="button" data-act="modResolve" data-k="${esc(r.key)}">${esc(t("a_resolve"))}</button></div></li>`; }).join("")}</ul>` : `<p class="muted">${esc(t("a_none"))}</p>`;
  const q = S.memberQ.trim().toLowerCase();
  const ms = members.filter(u => !q || [S.profiles[u].name, S.profiles[u].city, S.profiles[u].country].join(" ").toLowerCase().indexOf(q) >= 0).sort((a,b) => String(S.profiles[a].name).localeCompare(String(S.profiles[b].name)));
  const rmem = $("#r-members"); if (rmem) rmem.innerHTML = ms.length ? `<div class="tablewrap" style="margin-top:10px"><table><thead><tr><th scope="col">${esc(t("p_name"))}</th><th scope="col">${esc(t("p_kind"))}</th><th scope="col">${esc(t("f_country"))}</th><th scope="col">${esc(t("m_listings"))}</th><th scope="col">${esc(t("reviews"))}</th><th scope="col"><span class="sr">Actions</span></th></tr></thead><tbody>${ms.map(u => { const p = S.profiles[u];
    return `<tr><td><button class="linkbtn" type="button" data-act="profile" data-u="${esc(u)}">${esc(p.name)}</button> ${isVer(u) ? VER() : ""}${isSus(u) ? ` <span class="tag bad">${esc(t("a_suspend"))}</span>` : ""}</td><td>${esc(tm("kind", p.kind))}</td><td>${esc(p.country)}</td><td>${S.listings.filter(l => l.owner === u).length}</td><td>${starsHtml(u, true) || "–"}</td>
      <td><div class="row" style="flex-wrap:nowrap"><button class="btn ghost sm" type="button" data-act="modVer" data-u="${esc(u)}">${esc(isVer(u) ? t("a_unverify") : t("a_verify"))}</button>${u !== S.uid ? `<button class="btn ghost sm" type="button" data-act="modSus" data-u="${esc(u)}">${esc(isSus(u) ? t("a_unsuspend") : t("a_suspend"))}</button>` : ""}</div></td></tr>`; }).join("")}</tbody></table></div>` : `<p class="muted">${esc(t("empty_biz"))}</p>`;
  const rh = $("#r-hidden"); if (rh) rh.innerHTML = S.mod.hidden.length ? `<ul class="list">${S.mod.hidden.map(k => { const l = findL(k), p = S.posts.find(x => x.key === k) || S.events.find(x => x.key === k);
    return `<li class="row between"><span>${l ? esc(l.title) : p ? esc(p.title) : `<span class="muted">${esc(t("a_target_gone"))}</span>`}</span><button class="btn ghost sm" type="button" data-act="modHide" data-k="${esc(k)}">${esc(t("a_unhide"))}</button></li>`; }).join("")}</ul>` : `<p class="muted">${esc(t("a_hidden_none"))}</p>`;
  const lg = $("#r-legacy"), n = S.legacy.listings.length + S.legacy.posts.length;
  if (lg) lg.innerHTML = n ? `<h3 style="margin-top:20px">${esc(t("a_legacy"))}</h3><p class="muted small" style="margin:6px 0 10px">${esc(t("a_legacy_p", n))}</p>${S.isOwner ? `<button class="btn danger sm" type="button" data-act="legacyDel">${esc(t("a_legacy_del"))}</button>` : ""}` : "";
}
function modToggle(field, val){ const on = S.mod[field].indexOf(val) < 0; return patchMod(d => { d[field] = d[field].filter(x => x !== val); if (on) d[field].push(val); }).catch(fail); }

/* ================= CSV ================= */
function csv(rows){ return rows.map(r => r.map(v => { v = v == null ? "" : String(v); if (/^[=+\-@\t]/.test(v)) v = "'" + v; return /[",\n\r;]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(",")).join("\r\n"); }
function listingRows(ls){ return [["id","type","title","category_or_service","quantity","unit","condition","pricing","price","currency","country","city","status","owner","owner_phone","owner_whatsapp","created","completed_qty","completed_unit","completed_with"]]
  .concat(ls.map(l => { const p = (l.owner === S.uid ? myP() : S.profiles[l.owner]) || {}; return [l.id, l.type, l.title, catLabel(l), l.quantity, l.unit, l.condition ? tm("cond", l.condition) : "", l.priceType, l.price, l.currency, l.country, l.city, stOf(l), nameOf(l.owner), p.phone, p.whatsapp, new Date(l.createdAt||0).toISOString().slice(0,10), l.completedQty, l.completedUnit, l.completedWith ? nameOf(l.completedWith) : ""]; })); }
async function saveFile(name, text){
  if (!S.downloads){ toast(t("export_fail"), true); return; }
  try { await S.downloads.save({filename: name, data: "\ufeff" + text}); } catch(e){ if (!e || e.code !== "declined") toast(t("export_fail"), true); }
}

/* ================= actions ================= */
const ACT = {
  closeDlg: () => closeDlg(),
  cyes: () => { const r = confirmRes; confirmRes = null; closeDlg(); if (r) r(true); },
  cno: () => closeDlg(),
  goProfile: () => { closeDlg(); S.meTab = "profile"; go("me"); },
  toFeed: () => { const el = $("#feedTop"); if (el) el.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}); },
  mode: el => { S.mode = el.dataset.v; if (S.mode !== "forum") S.foOpen = null; syncHashForView("market"); renderMarket(); },
  foNew: () => { if (!canAct()) return; if (!myP()){ S.meTab = "profile"; go("me"); return; } const keep = S.form && !S.form.editing ? S.form : null; S.form = Object.assign(keep || blankForm("supply"), {type:"discussion", fcat:(keep && keep.fcat) || "other", fcountry:(keep && keep.fcountry) || ((myP() || {}).country || "")}); go("post"); },
  foSubmit: () => submitDiscussion(),
  signIn: async () => {
    try {
      await bridge.signInWithGoogle();
    } catch(e){
      if (e && e.code !== "auth/popup-closed-by-user") toast(authTxt("sign_err"), true);
    }
  },
  signOut: async () => {
    try {
      closeDlg();
      await bridge.signOutUser();
      toast(authTxt("signed_out"));
    } catch(e){ fail(e); }
  },
  foF: el => { S.foF.f = el.dataset.v; updateForum(); },
  foOpen: el => { S.foOpen = el.dataset.k; S.mode = "forum"; S._foFocus = true; closeDlg(); if (S.view !== "market") go("market"); else renderMarket(); window.scrollTo(0, 0); },
  foBack: () => { S.foOpen = null; renderMarket(); },
  foReply: el => postReply(el.dataset.k),
  foFollow: el => { const k = el.dataset.k, on = (S.prefs.follow || []).indexOf(k) < 0; if (!canAct()) return; followTopic(k, on).catch(fail); },
  foLike: el => { const k = el.dataset.k; if (!canAct()) return; forumMutate(d => { const i = d.liked.indexOf(k); if (i >= 0) d.liked.splice(i, 1); else d.liked.push(k); d.liked = d.liked.slice(-500); }).catch(fail); },
  foSol: el => { const rk = el.dataset.k, tk = el.dataset.t, id = tk.split("|")[1]; forumMutate(d => { const it = d.items.find(x => x.id === id); if (it){ it.sol = it.sol === rk ? null : rk; it.updatedAt = Date.now(); } }).catch(fail); },
  foCloseT: el => { const id = el.dataset.k.split("|")[1]; forumMutate(d => { const it = d.items.find(x => x.id === id); if (it){ it.closed = !it.closed; it.updatedAt = Date.now(); } }).then(() => toast(t("fo_saved"))).catch(fail); },
  foDelT: async el => { const id = el.dataset.k.split("|")[1]; if (!(await ask(t("fo_del_q"), t("del"), true))) return; try { await forumMutate(d => { d.items = d.items.filter(x => x.id !== id); }); S.foOpen = null; toast(t("fo_deleted")); renderMarket(); } catch(e){ fail(e); } },
  foDelR: async el => { const id = el.dataset.k; if (!(await ask(t("fo_del_q"), t("del"), true))) return; try { await forumMutate(d => { d.replies = d.replies.filter(x => x.id !== id); }); toast(t("fo_deleted")); } catch(e){ fail(e); } },
  foLock: el => { const k = el.dataset.k; patchMod(d => { const i = d.locked.indexOf(k); if (i >= 0) d.locked.splice(i, 1); else d.locked.push(k); }).catch(fail); },
  thF: el => { S.thF = el.dataset.v; updateInbox(); },
  thArch: el => { const k = el.dataset.k, on = (S.prefs.archived || []).indexOf(k) < 0; patchPrefs(d => { d.archived = (d.archived || []).filter(x => x !== k); if (on) d.archived.push(k); }).catch(fail); if (on){ S.thread = null; renderPane(); } updateInbox(); },
  mTool: el => { S.mtool = el.dataset.v && S.mtool !== el.dataset.v ? el.dataset.v : null; renderMTools(); updateInbox(); const f = $("#r-mtools input, #r-mtools select"); if (f) f.focus(); },
  mSendOffer: async () => { const a = parseNum(($("#mOfA") || {}).value); if (!(a > 0)){ $("#e-mOfA").textContent = t("f_price_err"); $("#mOfA").focus(); return; } const c = $("#mOfC").value, ta = $("#cmp"), note = ta ? ta.value.trim() : "";
    if (await sendRich("offer", {amount:a, currency:c}, note || msgSummary("offer", {amount:a, currency:c})) && ta){ ta.value = ""; S.msgDraft = ""; autosize(ta); } },
  mSendPickup: async () => { const d = ($("#mPkD") || {}).value, tm_ = ($("#mPkT") || {}).value, pl = (($("#mPkP") || {}).value || "").trim(); if (!d){ $("#e-mPkD").textContent = t("pk_date") + " *"; $("#mPkD").focus(); return; } await sendRich("pickup", {date:d, time:tm_, place:pl.slice(0, 160)}); },
  mSendContact: () => { const me = myP() || {}; sendRich("contact", {p:me.phone || "", w:me.whatsapp || "", e:me.email || ""}); },
  mResp: el => sendRich("resp", {ref:el.dataset.k, ok:el.dataset.v === "1", of:el.dataset.o}),
  mDel: async el => { const id = el.dataset.k; if (!(await ask(t("msg_del") + "?", t("del"), true))) return; try { await bridge.db.softDeleteDirectMessage(id); } catch(e){ fail(e); } },
  hbPdf: () => hbDownloadPdf(),
  hbPdfDlg: () => { const o = {lessons:$("#hbL").checked, hazards:$("#hbH").checked, check:$("#hbC").checked, gloss:$("#hbG").checked, src:$("#hbS").checked, contacts:$("#hbK").value}; S.hbOpt = o; closeDlg(); hbDownloadPdf(); },
  ftype: el => { S.filters.type = el.dataset.v; S.feedLimit = PAGE; updateMarket(); },
  clearF: () => { S.filters = {type:"all", cat:"all", country:"all", sort:S.filters.sort, q:"", reserved:false, saved:false}; S.feedLimit = PAGE; renderMarket(); },
  clearBizF: () => { S.bizF = {q:"", kind:"all", country:"all", ver:false}; renderMarket(); },
  clearFoF: () => { S.foF = {q:"", cat:"all", country:"all", f:"all", sort:S.foF.sort}; renderMarket(); },
  clearFeF: () => { S.feF = {period:S.feF.period, tag:"all", region:"all", q:""}; renderLearnTab(); },
  more: () => { S.feedLimit += PAGE; updateFeed(); },
  annX: () => { LS.set("ann-dismissed", S.mod.ann && S.mod.ann.at); updateMarket(); },
  open: el => openListing(el.dataset.k),
  profile: el => openProfile(el.dataset.u),
  save: el => toggleSave(el.dataset.k),
  unsave: el => toggleSave(el.dataset.k),
  share: el => shareListing(el.dataset.k),
  copy: () => copyLink(),
  report: el => openReport(el.dataset.type, el.dataset.k, el.dataset.u),
  repSend: el => sendReport(el),
  deal: el => openDeal(el.dataset.k, el.dataset.mode, el.dataset.u),
  dealSave: el => saveDeal(el),
  review: el => openReview(el.dataset.u, el.dataset.k),
  revSend: el => sendReview(el),
  msg: el => { closeDlg(); if (!myP()){ S.meTab = "profile"; go("me"); return; } S.thread = {other: el.dataset.u, lk: el.dataset.k || ""}; S.msgDraft = ""; go("inbox"); setTimeout(() => { const c = $("#cmp"); if (c) c.focus(); }, 30); },
  thr: el => { S.thread = {other: el.dataset.u, lk: el.dataset.k || ""}; S.msgDraft = ""; renderPane(); updateInbox(); const c = $("#cmp"); if (c && !matchMedia("(pointer:coarse)").matches) c.focus(); },
  thrBack: () => { S.thread = null; renderPane(); updateInbox(); },
  send: () => sendMsg(),
  edit: el => { const l = findL(el.dataset.k); if (!l || l.owner !== S.uid) return; closeDlg(); S.form = formFromListing(l); go("post"); },
  cancelEdit: () => { S.form = null; S.meTab = "listings"; go("me"); },
  discardDraft: () => { LS.del("draft"); S.form = blankForm("supply"); renderPost(); },
  ptype: el => { const f = S.form; if (f.editing) return; f.type = el.dataset.v; f.priceType = f.type === "supply" ? "free" : "negotiable"; if (f.type === "discussion"){ f.fcat = f.fcat || "other"; f.fcountry = f.fcountry || ((myP() || {}).country || ""); } saveDraftSoon(); renderPost(); },
  rmPhoto: el => { const f = S.form, i = +el.dataset.i; f.removed.push(f.photos[i]); f.photos.splice(i, 1); updatePhotos(); updatePostAux(); },
  rmNew: el => { const f = S.form, i = +el.dataset.i; try { URL.revokeObjectURL(f.newPhotos[i].url); } catch(e){} f.newPhotos.splice(i, 1); updatePhotos(); updatePostAux(); },
  submitL: () => submitListing(),
  renew: el => { const l = findL(el.dataset.k); if (!l) return; if (dlgCtx) dlgCtx.refresh = true; patchListing(l.id, {status:"active", renewedAt: Date.now()}).then(() => { toast(t("renewed")); dirty(); }).catch(fail); },
  setst: el => { const l = findL(el.dataset.k); if (!l) return; const v = el.dataset.v; const patch = {status: v}; if (v === "active"){ patch.reservedFor = null; if (stOf(l) === "expired" || l.status !== "active") patch.renewedAt = Date.now(); }
    if (dlgCtx) dlgCtx.refresh = true; patchListing(l.id, patch).then(() => { toast(t("status_saved")); dirty(); }).catch(fail); },
  delL: async el => { const l = findL(el.dataset.k); if (!l) return; const ok = await ask(t("del_q"), t("del"), true); if (!ok) return;
    try { await removeListing(l.id); if (S.assets) l.photos.forEach(id => S.assets.delete(id).catch(() => {})); toast(t("deleted")); } catch(e){ fail(e); } },
  meTab: el => { if (el.disabled) return; S.meTab = el.dataset.v; renderMe(); },
  myF: el => { S.myFilter = el.dataset.v; updateMe(); },
  saveProfile: () => saveProfile(),
  setLang: el => setLang(el.dataset.v),
  expDeals: () => saveFile("e-waste-link-deals.csv", csv([["deal_id","date","listing","type","category_or_service","country","quantity","unit","lister","counterpart","confirmed_by_counterpart"]].concat(S.deals.map(d => [d.id, new Date(d.at||0).toISOString().slice(0,10), d.title, d.type, dealCat(d), d.country, d.qty, d.unit, nameOf(d.owner), d.with ? nameOf(d.with) : t("deal_outside"), isConfirmed(d) ? "yes" : "no"])))),
  dealConfirm: el => confirmDeal(el.dataset.k),
  dealRemove: el => removeDeal(el.dataset.k),
  ssSave: () => { const f = {}; SSKEYS.forEach(k => f[k] = String(S.filters[k] || "").trim()); const id = rid();
    patchPrefs(d => { if (!d.searches.some(x => x.id === id)) d.searches.unshift({id, f, seen: Date.now()}); d.searches = d.searches.slice(0, 20); }).then(() => toast(t("ss_saved"))).catch(fail); },
  ssApply: el => { const s = S.prefs.searches.find(x => x.id === el.dataset.v); if (!s) return; const now = Date.now();
    S.filters = Object.assign({}, S.filters, {type: s.f.type || "all", cat: s.f.cat || "all", country: s.f.country || "all", q: s.f.q || "", saved:false}); S.feedLimit = PAGE; S.mode = "listings";
    patchPrefs(d => { const x = d.searches.find(y => y.id === s.id); if (x) x.seen = now; }).catch(() => {});
    if (S.view !== "market") go("market"); else renderMarket(); },
  ssDel: el => { const id = el.dataset.v; patchPrefs(d => { d.searches = d.searches.filter(x => x.id !== id); }).catch(fail); },
  block: async el => { const u = el.dataset.u, on = !isBlocked(u); if (on && !(await ask(t("block_q"), t("block"), true))) return;
    if (on && S.thread && S.thread.other === u) S.thread = null;
    patchPrefs(d => { d.blocked = d.blocked.filter(x => x !== u); if (on) d.blocked.push(u); }).then(() => { toast(on ? t("blocked_toast") : t("unblocked_toast")); if (dlgCtx && dlgCtx.type === "profile") openProfile(u); }).catch(fail); },
  zoom: el => { const l = findL(el.dataset.k); if (!l) return; const i = +el.dataset.i || 0, n = l.photos.length;
    openDlg(`${dlgHead(t("photo_n", i + 1, n))}<img src="${blob(l.photos[i])}" data-media-id="${esc(l.photos[i])}" alt="" style="width:100%;border-radius:10px;margin-top:12px;background:var(--surface2)">
      <div class="actions">${n > 1 ? `<button class="btn ghost sm" type="button" data-act="zoom" data-k="${esc(l.key)}" data-i="${(i - 1 + n) % n}" aria-label="${esc(t("photo_n", ((i - 1 + n) % n) + 1, n))}">‹</button><button class="btn ghost sm" type="button" data-act="zoom" data-k="${esc(l.key)}" data-i="${(i + 1) % n}" aria-label="${esc(t("photo_n", ((i + 1) % n) + 1, n))}">›</button>` : ""}<button class="btn sm" type="button" data-act="open" data-k="${esc(l.key)}">${esc(t("back_listing"))}</button></div>`, {type:"zoom", key: l.key}); },
  qr: el => { const ta = $("#cmp"); if (!ta) return; ta.value = qrText(el.dataset.v); S.msgDraft = ta.value; autosize(ta); ta.focus(); const rq = $("#r-qr"); if (rq) rq.innerHTML = ""; },
  learnTab: el => { S.learnTab = el.dataset.v; hbReaderClass(); if (S.view !== "learn"){ closeDlg(); go("learn"); return; } if (S.learnTab === "guides") S.guideOpen = null; syncHashForView("learn"); $$('.subtabs [data-act="learnTab"]').forEach(c => { const on = c.dataset.v === S.learnTab; c.setAttribute("aria-selected", String(on)); c.tabIndex = on ? 0 : -1; }); const r = $("#r-learn"); if (r) r.setAttribute("aria-labelledby", "lt-" + S.learnTab); renderLearnTab(); },
  evAdd: () => { if (!canAct() || !myP()) return; openEventForm(); },
  evSave: () => saveEvent(),
  evPast: el => { S.evPast = el.dataset.v === "1"; updateLearn(); },
  evGo: el => { const k = el.dataset.k, on = S.myGoing.indexOf(k) < 0; el.disabled = true;
    mutate(myPath("events"), {items:[], going:[]}, d => { if (!Array.isArray(d.items)) d.items = []; d.going = (Array.isArray(d.going) ? d.going : []).filter(x => x !== k); if (on) d.going.push(k); d.going = d.going.slice(-300); }).catch(fail).then(() => { el.disabled = false; }); },
  evDel: async el => { const id = el.dataset.k; if (!(await ask(t("ev_del_q"), t("del"), true))) return;
    mutate(myPath("events"), {items:[], going:[]}, d => { d.items = (d.items || []).filter(x => x.id !== id); }).then(() => toast(t("ev_deleted"))).catch(fail); },
  expMine: () => saveFile("e-waste-link-my-listings.csv", csv(listingRows(S.listings.filter(l => l.owner === S.uid)))),
  expAll: () => saveFile("e-waste-link-listings.csv", csv(listingRows(S.listings))),
  expMem: () => saveFile("e-waste-link-members.csv", csv([["name","type","country","city","phone","whatsapp","email","website","verified","suspended","listings","rating","reviews","member_since"]].concat(Object.keys(S.profiles).filter(u => S.profiles[u].name).map(u => { const p = S.profiles[u], r = rating(u); return [p.name, tm("kind", p.kind), p.country, p.city, p.phone, p.whatsapp, p.email, p.web, isVer(u) ? "yes" : "no", isSus(u) ? "yes" : "no", S.listings.filter(l => l.owner === u).length, r.n ? r.avg.toFixed(1) : "", r.n, p.createdAt ? new Date(p.createdAt).toISOString().slice(0,10) : ""]; })))),
  findRec: () => { S.mode = "biz"; S.bizF = {q:"", kind:"recycler", country: (myP() && myP().country) || "all", ver:false}; go("market"); },
  print: el => { const tg = el.dataset.target || "checklist"; if (tg === "gArticle" && S.guideOpen) hbPrint({lessons:true, guide:S.guideOpen, src:true}); else hbPrint({check:true}); },
  hbOpen: () => openHandbookDlg(),
  hbGo: () => { const o = {lessons:$("#hbL").checked, hazards:$("#hbH").checked, check:$("#hbC").checked, gloss:$("#hbG").checked, src:$("#hbS").checked, contacts:$("#hbK").value};
    if (!o.lessons && !o.hazards && !o.check && !o.gloss && !o.contacts){ $("#e-hb").textContent = t("hb_none"); return; } closeDlg(); setTimeout(() => hbPrint(o), 60); },
  hzCat: el => { S.hzCat = el.dataset.v; updateHazards(); },
  adTab: el => { S.adTab = el.dataset.v; applyAdTab(); },
  corr: el => openReport("correction", el.dataset.k, ""),
  certDl: () => downloadCert(),
  expAllMine: () => saveFile("e-waste-link-my-data.csv", myAllCsv()),
  evMode: el => { S.evMode = el.dataset.v; renderLearnTab(); },
  feHide: el => { const k = el.dataset.k; feedMutate(d => { if (d.hidden.indexOf(k) < 0) d.hidden.push(k); d.items = d.items.filter(x => x.id !== k); }).then(() => toast(t("fe_removed"))).catch(fail); },
  feParse: () => { const parsed = parseFeedText(($("#feTxt") || {}).value), items = feBuildItems(parsed), r = $("#r-feprev"), st = $("#feStatus"); S.fePrev = items;
    if (!items.length){ if (st) st.textContent = t("fe_bad"); if (r) r.innerHTML = ""; return; } if (st) st.textContent = t("fe_found", items.length);
    r.innerHTML = `<ul class="list">${items.map((x, i) => `<li class="small"><label class="check"><input type="checkbox" data-fi="${i}" checked> <b>${esc(x.title)}</b> · ${esc(x.kind === "event" ? fmtRange(x.start, x.end) : x.date)}</label></li>`).join("")}</ul><button class="btn" type="button" data-act="feImport">${esc(t("fe_import"))}</button>`; },
  feImport: () => { const sel = (S.fePrev || []).filter((x, i) => { const c = $('[data-fi="' + i + '"]'); return c && c.checked; }); if (!sel.length) return;
    feedMutate(d => { sel.forEach(x => { d.items = d.items.filter(y => y.id !== x.id); d.items.push(x); d.hidden = d.hidden.filter(h => h !== x.id); }); }).then(() => { toast(t("fe_imported", sel.length)); S.fePrev = null; const r = $("#r-feprev"); if (r) r.innerHTML = ""; const tx = $("#feTxt"); if (tx) tx.value = ""; }).catch(fail); },
  feManual: () => { const v = id => (($("#" + id) || {}).value || "").trim(), e = $("#e-fm"), kind = v("fmK"), title = v("fmT"), start = v("fmS"), url = v("fmU");
    if (!title){ e.textContent = t("fe_err_title"); return; } if (!/^\d{4}-\d{2}-\d{2}$/.test(start)){ e.textContent = t("fe_err_date"); return; } if (!/^https:\/\/[^\s]+\.[^\s]+/.test(url)){ e.textContent = t("fe_err_url"); return; } e.textContent = "";
    const id = "man_" + hash(url + "|" + title), x = kind === "event" ? {id, kind, src:"other", srcName:new URL(url).hostname, title, start, end: v("fmE") || start, city: v("fmC"), country: v("fmCo"), url, desc: v("fmD"), tags:[($("#feTag") || {}).value || "ewaste"], region:($("#feReg") || {}).value || "global", imported:true}
      : {id, kind, src:"other", srcName:new URL(url).hostname, title, date:start, url, summary: v("fmD"), tags:[($("#feTag") || {}).value || "ewaste"], region:($("#feReg") || {}).value || "global", imported:true};
    feedMutate(d => { d.items = d.items.filter(y => y.id !== id); d.items.push(x); }).then(() => { toast(t("fe_saved")); ["fmT","fmS","fmE","fmC","fmCo","fmU","fmD"].forEach(i => { const el = $("#" + i); if (el) el.value = ""; }); }).catch(fail); },
  plOpen: el => { S.plC = el.dataset.v || "all"; S.plK = "all"; S.plS = "all"; S.plE = false; S.plQ = ""; S.learnTab = "platforms"; closeDlg(); if (S.view !== "learn") go("learn"); else { renderLearn(); window.scrollTo(0, 0); } },
  trDl: () => saveFile("e-waste-treaties-by-country.csv", trCsv()),
  plDl: () => saveFile("e-waste-platforms.csv", plCsv(plFiltered())),
  foList: () => { S.mode = "forum"; S.foOpen = null; go("market"); },
  renewAll: () => renewAll(),
  expForum: () => saveFile("e-waste-link-discussions.csv", csv([["type","title_or_text","author","country","topic","created","replies","solved","hidden","locked"]].concat(S.topics.map(x => ["discussion", x.title, nameOf(x.owner), x.country, tm("fo_cats", x.cat), new Date(x.at).toISOString(), repliesOf(x.key).length, x.sol ? "yes" : "", isHidden(x.key) ? "yes" : "", isLocked(x.key) ? "yes" : ""]), S.freplies.map(x => ["reply", x.body, nameOf(x.by), "", (S.topics.find(y => y.key === x.t) || {}).title || "", new Date(x.at).toISOString(), "", "", isHidden(x.key) ? "yes" : "", ""])))),
  expEvents: () => saveFile("e-waste-link-events.csv", csv([["title","date","time","city","country","organiser","going"]].concat(S.events.map(e => [e.title, e.date, e.time, e.city, e.country, nameOf(e.owner), (S.going[e.key] || 0)])))),
  expLog: () => saveFile("e-waste-link-moderation-log.csv", csv([["when","admin","action","target"]].concat((S.mod.log || []).map(x => [new Date(x.at).toISOString(), nameOf(x.by), tm("ad_act", x.k === "ann" ? "ann" : x.k + (x.on ? "_on" : "_off")), x.v])))),
  dirOpen: el => { S.dCountry = el.dataset.v || "all"; S.dSector = "all"; S.dRole = "all"; S.dq = ""; S.learnTab = "directory"; closeDlg(); if (S.view !== "learn") go("learn"); else { renderLearn(); window.scrollTo(0, 0); } },
  libOpen: el => { S.lCountry = el.dataset.v || "all"; S.lType = "all"; S.lTopic = "all"; S.lq = ""; S.learnTab = "library"; closeDlg(); if (S.view !== "learn") go("learn"); else { renderLearn(); window.scrollTo(0, 0); } },
  dirDl: () => saveFile("e-waste-directory.csv", orgsCsv(dirFiltered())),
  libDl: () => saveFile("e-waste-policy-library.csv", polCsv(libFiltered())),
  dirSuggest: () => openReport("org", S.dCountry && S.dCountry !== "all" ? S.dCountry : "Regional", ""),
  hbReaderPrint: () => { try { window.print(); } catch(e){} },
  hbDlHtml: () => hbDownloadHtml(),
  noop: () => {},
  tpl: el => applyTemplate(el.dataset.v),
  hzOpen: el => { S.learnTab = "hazards"; S.hzCat = "all"; S.hzq = ""; closeDlg(); if (S.view !== "learn") go("learn"); else renderLearn(); const c = $("#hz-" + el.dataset.v); if (c){ c.scrollIntoView({block:"start"}); c.classList.add("flash"); const h = c.querySelector("h3"); if (h){ h.tabIndex = -1; try { h.focus({preventScroll:true}); } catch(e){} } } },
  hzList: el => { const cats = HZ_CATS2[el.dataset.v] || []; S.mode = "listings"; S.filters = Object.assign({}, S.filters, {type:"all", cat: cats[0] || "all", country:"all", q:"", saved:false}); S.feedLimit = PAGE; go("market"); },
  hzCol: () => { const me = myP(); S.mode = "biz"; S.bizF = {q:"", kind:"recycler", country: (me && me.country) || "all", ver:false}; go("market"); },
  gApp: el => { const a = (GUIDE_APP[el.dataset.k] || [])[+el.dataset.i]; if (!a) return; const me = myP(), cty = (me && me.country) || "all";
    if (a[0] === "hazard") return ACT.hzOpen({dataset:{v:a[1]}});
    if (a[0] === "collect"){ S.kSel = COUNTRIES[cty] ? cty : "all"; S.learnTab = "collect"; return renderLearn(); }
    if (a[0] === "countries"){ S.cSel = COUNTRIES[cty] ? cty : ""; S.learnTab = "countries"; return renderLearn(); }
    if (a[0] === "events"){ S.learnTab = "events"; renderLearn(); if (canAct() && myP()) openEventForm(); return; }
    if (a[0] === "comm"){ S.learnTab = "comm"; return renderLearn(); }
    if (a[0] === "handbook") return openHandbookDlg();
    if (a[0] === "market"){ S.mode = "listings"; return go("market"); }
    if (a[0] === "wanted"){ S.mode = "listings"; S.filters = Object.assign({}, S.filters, {type:"wanted", cat:"all", country:"all", q:""}); return go("market"); }
    if (a[0] === "biz"){ S.mode = "biz"; S.bizF = {q:"", kind:a[1] || "all", country:cty, ver:false}; return go("market"); }
    if (a[0] === "service" || a[0] === "supply"){ if (!S.form || S.form.editing) S.form = blankForm(a[0]); S.form.type = a[0]; if (a[1]) S.form.service = a[1]; S.form.priceType = a[0] === "supply" ? "free" : "negotiable"; return go("post"); }
    if (a[0] === "mylist"){ S.meTab = "listings"; return go("me"); } },
  quiz: el => { S.quiz[el.dataset.q] = +el.dataset.o; updateQuiz(); const b = document.querySelector(`.qopt[data-q="${el.dataset.q}"][data-o="${el.dataset.o}"]`); if (b) b.focus(); },
  quizReset: () => { newQuizSet(); updateQuiz(); const h = $("#qH"); if (h) h.scrollIntoView({block:"start"}); },
  gOpen: el => { S.guideOpen = el.dataset.k; S.learnTab = "guides"; if (S.view !== "learn"){ go("learn"); return; } renderLearn(); window.scrollTo(0, 0); const h = $("#gT"); if (h) try { h.focus({preventScroll:true}); } catch(e){} },
  gOpenFrom: el => ACT.gOpen(el),
  gBack: () => { const k = S.guideOpen; S.guideOpen = null; renderLearnTab(); const c = document.querySelector(`.gcard[data-k="${k}"]`); if (c) { c.focus(); c.scrollIntoView({block:"center"}); } },
  gDone: el => { const k = el.dataset.k, on = !readSet()[k]; markGuide(k, on); if (on && k === "store") LS.set("read-store", true); const r = $("#r-learn"); if (r) renderGuideDetail(r, k); const b = $('[data-act="gDone"]'); if (b) b.focus(); },
  cOpen: el => { S.cSel = el.dataset.v; S.learnTab = "countries"; if (S.view !== "learn"){ closeDlg(); go("learn"); } else if (!$("#r-country")) renderLearn(); else { const s = $("#cSel"); if (s) s.value = S.cSel; renderCountries($("#r-learn")); }
    const pr = $("#cProf"); if (pr){ pr.scrollIntoView({block:"start"}); const h = $("#cpT"); if (h) try { h.focus({preventScroll:true}); } catch(e){} } },
  cSuggest: el => openReport("country", el.dataset.v, ""),
  kOpen: el => { S.kSel = el.dataset.v; S.kq = ""; S.learnTab = "collect"; closeDlg(); if (S.view !== "learn") go("learn"); else renderLearn(); window.scrollTo(0, 0); },
  kDl: el => kCSV(el.dataset.v, el.dataset.k),
  cDir: el => { S.mode = "biz"; S.bizF = {q:"", kind:"all", country: el.dataset.v, ver:false}; go("market"); },
  resSave: el => { const id = el.dataset.v, on = (S.prefs.res || []).indexOf(id) < 0; patchPrefs(d => { d.res = (d.res || []).filter(x => x !== id); if (on) d.res.unshift(id); }).then(() => toast(on ? t("saved_toast") : t("unsaved_toast"))).catch(fail); updateRes(); },
  shareLink: el => shareUrl(el.dataset.v, el.dataset.u),
  topicF: el => { S.topicF = el.dataset.v; updateLearn(); },
  tipSend: () => sendTip(),
  like: el => { const k = el.dataset.k, on = S.myLiked.indexOf(k) < 0; el.disabled = true;
    mutate(myPath("posts"), {items:[], liked:[]}, d => { d.liked = (Array.isArray(d.liked) ? d.liked : []).filter(x => x !== k); if (on) d.liked.push(k); d.liked = d.liked.slice(-500); if (!Array.isArray(d.items)) d.items = []; }).catch(fail).then(() => { el.disabled = false; }); },
  delTip: async el => { const id = el.dataset.k; if (!(await ask(t("c_del_q"), t("del"), true))) return; mutate(myPath("posts"), {items:[], liked:[]}, d => { d.items = (d.items || []).filter(x => x.id !== id); }).catch(fail); },
  modHide: el => { modToggle("hidden", el.dataset.k).then(() => { if (dlgCtx && dlgCtx.type === "listing") closeDlg(); }); },
  modVer: el => { if (dlgCtx) dlgCtx.refresh = true; modToggle("verified", el.dataset.u).then(() => dirty()); },
  modSus: async el => { const u = el.dataset.u; if (!isSus(u) && !(await ask(t("a_suspend") + ": " + nameOf(u), t("a_suspend"), true))) return; modToggle("suspended", u); },
  modResolve: el => { const k = el.dataset.k; patchMod(d => { if (d.resolved.indexOf(k) < 0) d.resolved.push(k); d.resolved = d.resolved.slice(-1000); }).catch(fail); },
  annSave: () => { const en = $("#annEn").value.trim().slice(0,400), fr = $("#annFr").value.trim().slice(0,400), pt = $("#annPt").value.trim().slice(0,400); patchMod(d => { d.ann = en || fr || pt ? {en, fr, pt, at: Date.now()} : null; }).then(() => toast(t("a_ann_saved"))).catch(fail); },
  annClear: () => { patchMod(d => { d.ann = null; }).then(() => { toast(t("a_ann_saved")); renderAdmin(); }).catch(fail); },
  legacyDel: async () => { if (!(await ask(t("a_legacy_del"), t("del"), true))) return; try { for (const id of S.legacy.listings) await S.db.doc("listings/" + id).delete(); for (const id of S.legacy.posts) await S.db.doc("posts/" + id).delete(); toast(t("deleted")); } catch(e){ fail(e); } }
};
function toggleSave(k){
  if (!S.uid || !S.db) return;
  const on = S.prefs.saved.indexOf(k) < 0;
  patchPrefs(d => { d.saved = (d.saved || []).filter(x => x !== k); if (on) d.saved.unshift(k); d.saved = d.saved.slice(0, 300); })
    .then(() => toast(on ? t("saved_toast") : t("unsaved_toast"))).catch(fail);
  $$(`[data-act="save"][data-k="${typeof window.CSS !== "undefined" && window.CSS.escape ? window.CSS.escape(k) : k.replace(/["\\]/g, "\\$&")}"]`).forEach(b => { b.setAttribute("aria-pressed", String(on)); b.innerHTML = b.classList.contains("iconbtn") ? I.star(22, on) : I.star(16, on) + `<span>${esc(on ? t("saved") : t("save"))}</span>`; });
}
function setLang(l){ if (LANGS.indexOf(l) < 0) return; S.lang = l; LS.set("lang", l); render(); }

/* ================= events ================= */
docAdd("click", e => {
  const a = e.target.closest("[data-act]");
  if (a && !a.disabled && ACT[a.dataset.act]){ e.preventDefault(); ACT[a.dataset.act](a, e); return; }
  const g = e.target.closest("[data-go]");
  if (g){ e.preventDefault(); closeDlg(); if (g.dataset.go === "post" && S.form && S.form.editing) S.form = null; go(g.dataset.go); }
});
const debounced = {};
function deb(k, fn, ms){ clearTimeout(debounced[k]); debounced[k] = setTimeout(fn, ms); }
function onField(e){
  const el = e.target, d = el.dataset;
  if (d.f){ const k = d.f; S.filters[k] = el.type === "checkbox" ? el.checked : el.value; S.feedLimit = PAGE; if (k === "q" && e.type === "input") deb("fq", updateMarket, 220); else updateMarket(); return; }
  if (d.b){ const k = d.b; S.bizF[k] = el.type === "checkbox" ? el.checked : el.value; if (k === "q" && e.type === "input") deb("bq", updateBiz, 220); else updateBiz(); return; }
  if (d.k && S.form){ S.form[d.k] = el.value; deb("pv", updatePostAux, 120);
    if (d.k === "priceType"){ const w = $("#amtWrap"); if (w) w.hidden = el.value === "free"; }
    if (d.k === "country"){ const dl = $("#cityList"); if (dl) dl.innerHTML = citiesFor(el.value).map(c => `<option value="${esc(c)}"></option>`).join(""); const o = $("#fCountryOther"); if (o) o.hidden = el.value !== "__other"; const c = guessCurrency(el.value); if (c){ S.form.currency = c; const s = $("#fCur"); if (s) s.value = c; } }
    if (d.k === "description"){ const c = $("#cnt-fDesc"); if (c) c.textContent = t("chars", el.value.length, 3000); }
    if (el.getAttribute("aria-invalid")){ el.removeAttribute("aria-invalid"); const er = $("#e-" + el.id); if (er) er.textContent = ""; }
    saveDraftSoon(); return; }
  if (d.pk && S.pform){ S.pform[d.pk] = el.value; S.pformDirty = true; if (d.pk === "country"){ const o = $("#aCountryOther"); if (o) o.hidden = el.value !== "__other"; const cc = DIAL[el.value];
      ["aPhone","aWa"].forEach(id => { const inp = $("#" + id); if (!inp) return; inp.placeholder = cc ? t("p_dial", cc) : (id === "aWa" ? t("p_wa_ph") : ""); });
      const wa = $("#aWa"); if (cc && wa && !wa.value.trim()){ wa.value = "+" + cc + " "; S.pform.whatsapp = wa.value; } }
    if (el.getAttribute("aria-invalid")){ el.removeAttribute("aria-invalid"); const er = $("#e-" + el.id); if (er) er.textContent = ""; }
    if (["phone","whatsapp","email"].indexOf(d.pk) >= 0){ const ec = $("#e-contact"); if (ec) ec.textContent = ""; }
    updateMeter(); return; }
  if (d.tip){ S.tip[d.tip] = el.value; return; }
  if (d.ev && S.evForm){ S.evForm[d.ev] = el.value; if (d.ev === "country"){ const o = $("#evCo"); if (o) o.hidden = el.value !== "__other"; } if (el.getAttribute("aria-invalid")){ el.removeAttribute("aria-invalid"); const er = $("#e-" + el.id); if (er) er.textContent = ""; } return; }
  if (el.id === "langSel"){ if (e.type === "change") setLang(el.value); return; }
  if (d.set === "theme" && el.checked){ S.theme = el.value; LS.set("theme", S.theme); applyTheme(); return; }
  if (d.set === "lite"){ S.lite = el.checked; LS.set("lite", S.lite); return; }
  if (el.id === "gq"){ S.gq = el.value; deb("gq", updateGuides, 200); return; }
  if (el.id === "rq"){ S.rq = el.value; deb("rq", updateRes, 200); return; }
  if (el.id === "kq"){ S.kq = el.value; deb("kq", updateCollect, 200); return; }
  if (el.id === "feQ"){ S.feF.q = el.value; deb("feq", updateFeeds, 200); return; }
  if (d.fe){ S.feF[d.fe] = el.value; updateFeeds(); return; }
  if (el.id === "plQ"){ S.plQ = el.value; deb("plq", updatePlatforms, 200); return; }
  if (el.id === "plE"){ S.plE = el.checked; updatePlatforms(); return; }
  if (el.id === "adCQ"){ S.adCQ = el.value; deb("adcq", updateAdminContent, 200); return; }
  if (el.id === "foq"){ S.foF.q = el.value; deb("foq", updateForum, 200); return; }
  if (el.id === "thq"){ S.thQ = el.value; deb("thq", updateInbox, 200); return; }
  if (el.id === "cmp"){ const left = MSG_MAX - el.value.length, c = $("#cmpCnt"); if (c) c.textContent = left < 300 ? t("chars_left", left) : ""; }
  if (el.id === "foR"){ S.replyDraft = el.value; }
  if (d.fo){ S.foF[d.fo] = el.value; updateForum(); return; }
  if (el.id === "mPhoto" && e.type === "change" && el.files && el.files[0]){ const st = $("#mPhStatus"); if (st) st.textContent = t("uploading", 1, 1); (async () => { try { const b = await compress(el.files[0]); const r = await S.assets.upload(b); if (r && r.id) await sendRich("photo", {a:r.id}); else throw new Error("upload"); } catch(err){ if (st) st.textContent = ""; toast(t("photo_fail"), true); } })(); return; }
  if (el.id === "hzq"){ S.hzq = el.value; deb("hzq", updateHazards, 200); return; }
  if (el.id === "dq"){ S.dq = el.value; deb("dq", updateDirectory, 200); return; }
  if (el.id === "lq"){ S.lq = el.value; deb("lq", updateLibrary, 200); return; }
  if (d.hb){ S.hbOpt = Object.assign(hbOpts(), {[d.hb]: el.type === "checkbox" ? el.checked : el.value}); if (e.type === "change" || el.type !== "checkbox") deb("hb", updateHandbook, 80); return; }
  if (d.lf){ const k = d.lf; S[k] = el.type === "checkbox" ? el.checked : el.value;
    if (k === "kSel"){ updateCollect(); return; }
    if (k === "plC" || k === "plK" || k === "plS"){ updatePlatforms(); return; }
    if (k === "adCT"){ S.adCT = el.value; updateAdminContent(); return; }
    if (k === "ltSel"){ ACT.learnTab({dataset:{v:el.value}}); return; }
    if (k === "dCountry" || k === "dSector" || k === "dRole" || k === "dConf"){ updateDirectory(); return; }
    if (k === "lCountry" || k === "lType" || k === "lTopic" || k === "lConf"){ updateLibrary(); return; }
    if (k === "gcat" || k === "glvl") updateGuides(); else if (k === "cSel"){ if (e.type === "change" || el.tagName !== "SELECT") renderCountryRegion(); const tr = document.querySelectorAll("#r-learn tbody tr"); Array.prototype.forEach.call(tr, row => { const b = row.querySelector("[data-v]"); row.classList.toggle("sel", !!b && b.dataset.v === S.cSel); }); } else updateRes(); return; }
  if (el.id === "mq"){ S.memberQ = el.value; deb("mq", updateAdmin, 200); return; }
  if (el.id === "cmp"){ S.msgDraft = el.value; autosize(el); return; }
}
docAdd("input", onField);
docAdd("change", e => {
  const el = e.target;
  if (el.id === "fPhoto"){ const f = S.form; if (!f) return; const files = Array.prototype.slice.call(el.files || []); const room = Math.max(0, MAX_PHOTOS - f.photos.length - f.newPhotos.length);
    let skipped = false;
    files.forEach((file, idx) => { if (idx >= room || !/^image\//.test(file.type || "")){ skipped = true; return; } f.newPhotos.push({file, url: URL.createObjectURL(file)}); });
    el.value = "";
    if (skipped) toast(t("photo_skip"), true);
    updatePhotos(); updatePostAux(); return; }
  if (el.tagName === "SELECT" || el.type === "checkbox" || el.type === "radio") onField(e);
});
docAdd("keydown", e => {
  if (e.target && e.target.id === "cmp" && e.key === "Enter" && !e.shiftKey && !e.isComposing && !matchMedia("(pointer:coarse)").matches){ e.preventDefault(); sendMsg(); }
  if (e.target && (e.target.id === "fq" || e.target.id === "bq") && e.key === "Enter"){ e.preventDefault(); e.target.blur(); }
  if (e.target && e.target.getAttribute && e.target.getAttribute("role") === "tab" && ["ArrowLeft","ArrowRight","Home","End"].indexOf(e.key) >= 0){
    const tabs = Array.prototype.slice.call(e.target.parentNode.querySelectorAll('[role="tab"]:not([disabled])')); let i = tabs.indexOf(e.target);
    i = e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    e.preventDefault(); const tgt = tabs[i]; tgt.click(); setTimeout(() => { const again = document.querySelector(`[role="tab"][data-v="${tgt.dataset.v}"][data-act="${tgt.dataset.act}"]`); if (again) again.focus(); }, 0); }
  if (e.key === "/" && !e.ctrlKey && !e.metaKey && !/INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || "") && !dlg.open && S.view === "market"){ const q = $("#fq") || $("#bq"); if (q){ e.preventDefault(); const fb = $("#fbox"); if (fb) fb.open = true; q.focus(); } }
});
winAdd("beforeprint", () => { S._printing = true; if (S._hbActive || document.body.classList.contains("hb-reader")) return; if (S.view === "learn"){ const d = $("#printDoc"); if (d){ d.innerHTML = hbBuild(S.guideOpen && S.learnTab === "guides" ? {lessons:true, guide:S.guideOpen, src:true} : {lessons:true, hazards:true, check:true, gloss:true, src:true}); document.body.classList.add("print-hb"); S._hbActive = true; } } });
winAdd("afterprint", () => { S._printing = false; document.body.classList.remove("print-hb"); S._hbActive = false; const d = $("#printDoc"); if (d) d.innerHTML = ""; });
winAdd("online", renderChrome);
winAdd("offline", renderChrome);
docAdd("visibilitychange", () => { if (document.visibilityState === "visible") dirty(); });
let lastW = window.innerWidth;
winAdd("resize", () => { const w = window.innerWidth; if ((lastW > 760) !== (w > 760)){ lastW = w; if (S.view === "inbox") renderPane(), updateInbox(); } lastW = w; });

/* ================= router & refresh ================= */
const VIEWS = {market: renderMarket, post: renderPost, inbox: renderInbox, learn: renderLearn, me: renderMe, admin: renderAdmin};
function syncHashForView(v){
  if (S.pending || typeof history === "undefined" || !history.replaceState) return;
  const learnTabs = ["countries","resources","collect","hazards","directory","library","handbook","platforms","events"];
  const target = v === "inbox" ? "#messages" : v === "market" && S.mode === "biz" ? "#businesses" : v === "market" && S.mode === "forum" ? "#discussions" : v === "learn" && learnTabs.indexOf(S.learnTab) >= 0 ? "#" + S.learnTab : "#" + v;
  try { if (location.hash !== target) history.replaceState(null, "", target); } catch(e){}
}
function go(v, noFocus){
  if (!VIEWS[v]) v = "market";
  if (v === "post" && S.form && !S.form.editing && S.view !== "post"){ /* keep draft */ }
  S.view = v; syncHashForView(v); render();
  window.scrollTo(0, 0);
  if (!noFocus){ const h = $("#pageTitle") || app; try { h.focus({preventScroll:true}); } catch(e){} }
  if (S.pending && S.loaded.listings) flushPending();
}
winAdd("hashchange", () => { initRouteFromHash(); render(); if (S.pending && S.loaded.listings) flushPending(); });
function render(){ ensureHbCss(); renderChrome(); VIEWS[S.view](); S.gateSig = gateSig(); markOverflow(); hbReaderClass(); }
function hbReaderClass(){ document.body.classList.toggle("hb-reader", S.view === "learn" && S.learnTab === "handbook"); }
function markOverflow(){ $$(".seg").forEach(segHint); }
function segHint(s){ const more = s.scrollWidth > s.clientWidth + 4; s.classList.toggle("has-more", more && s.scrollLeft + s.clientWidth < s.scrollWidth - 4); s.classList.toggle("has-less", more && s.scrollLeft > 4); }
docAdd("scroll", e => { const tg = e.target; if (tg && tg.classList && tg.classList.contains("seg")) segHint(tg); }, true);
winAdd("resize", () => deb("ov", markOverflow, 150));
const REGIONS = {market: updateMarket, inbox: updateInbox, learn: () => { updateLearn(); if (S.learnTab === "guides" && !S.guideOpen && !$("#r-guides")) renderLearnTab(); }, me: updateMe, admin: updateAdmin, post: () => {}};
let dirtyT = null;
function dirty(){ if (dirtyT) return; dirtyT = setTimeout(() => { dirtyT = null; derive(); refresh(); }, 60); }
function refresh(){
  const sig = gateSig();
  if (sig !== S.gateSig){ const a = document.activeElement, typing = a && /INPUT|TEXTAREA|SELECT/.test(a.tagName) && app.contains(a);
    if (!typing || S.view === "market" || S.view === "admin"){ const y = window.scrollY; render(); window.scrollTo(0, y); if (S.pending && S.loaded.listings) flushPending(); return; } }
  renderChrome(); REGIONS[S.view]();
  if (dlgCtx && dlgCtx.type === "listing" && !findL(dlgCtx.key)) closeDlg();
  else if (dlgCtx && dlgCtx.refresh){ const c = dlgCtx; if (c.type === "listing") openListing(c.key); else if (c.type === "profile") openProfile(c.u); }
  if (S.pending && S.loaded.listings) flushPending();
}
function flushPending(){
  const p = S.pending; S.pending = null;
  if (p.key) return openListing(p.key);
  if (p.topic){ const tp = S.topics.find(x => x.id === p.topic); if (tp){ S.foOpen = tp.key; renderMarket(); } else if (!S.loaded.forum){ S.pending = p; } return; }
  if (p.hz){ const c = $("#hz-" + p.hz); if (c){ c.scrollIntoView({block:"start"}); c.classList.add("flash"); } return; }
  if (p.lid && !S.loaded.listings){ S.pending = p; return; }
  if (p.lid){ const l = S.listings.find(x => x.id === p.lid); if (l) openListing(l.key); else toast(t("saved_gone")); }
  if (p.uid){ if (S.loaded.profiles){ if (S.profiles[p.uid]) openProfile(p.uid); else toast(t("a_target_gone")); } else S.pending = p; }
  if (p.eid){ S.view = "learn"; S.learnTab = "events"; const e = S.events.find(x => x.id === p.eid); if (!S.loaded.events){ S.pending = p; return; } render(); if (e && e.date < todayStr()){ S.evPast = true; updateLearn(); } }
}

/* ================= data subscriptions ================= */
function normL(l){ l.key = lkey(l.owner, l.id); l.photos = Array.isArray(l.photos) ? l.photos.filter(x => typeof x === "string") : (l.photoId ? [l.photoId] : []); l.status = l.status || "active"; l.createdAt = +l.createdAt || 0; l.type = ["supply","service","wanted"].indexOf(l.type) >= 0 ? l.type : "supply"; return l; }
function subscribe(db){
  bridge.clearSubscriptions();
  const err = name => e => { console.warn("subscription", name, e); };
  db.subscribePublicCollection("profiles", 500, docs => {
    const m = {};
    docs.forEach(d => { const v = d.data(); if (v && v.name) m[d.id] = v; });
    S.profiles = m; S.loaded.profiles = true; dirty();
  }, err("profiles"));

  db.subscribePublicCollection("listings", 500, docs => {
    const out = [], leg = [], deals = [];
    docs.forEach(d => {
      const v = d.data() || {};
      if (Array.isArray(v.deals)) v.deals.forEach(x => { if (x && x.id && x.lid) deals.push(Object.assign({}, x, {owner: d.id, key: d.id + "|" + x.id, with: x.with || "", qty: x.qty == null || isNaN(+x.qty) ? null : +x.qty, at: +x.at || 0})); });
      if (Array.isArray(v.items)) v.items.forEach(it => {
        if (!it || !it.id || !it.title) return;
        out.push(normL(Object.assign({}, it, {owner: d.id})));
        if (it.status === "completed" && it.completedAt && !it.dealCleared && !(v.deals || []).some(x => x && x.lid === it.id))
          deals.push({id: "c-" + it.id, synth: true, lid: it.id, title: it.title, type: it.type, category: it.category || "", service: it.service || "", country: it.country || "", with: it.completedWith || "", qty: it.completedQty == null ? null : +it.completedQty, unit: it.completedUnit || it.unit || "units", at: +it.completedAt, owner: d.id, key: d.id + "|c-" + it.id});
      });
    });
    S.listings = out.sort((a,b) => b.createdAt - a.createdAt); S.deals = deals.filter(x => x.with !== x.owner); S.legacy.listings = leg; S.loaded.listings = true; dirty();
  }, err("listings"));

  db.subscribePublicCollection("events", 500, docs => {
    const out = [], going = {}; let mine = [];
    docs.forEach(d => {
      const v = d.data() || {};
      (v.items || []).forEach(e => { if (e && e.id && e.title && /^\d{4}-\d{2}-\d{2}$/.test(e.date || "")) out.push(Object.assign({}, e, {owner: d.id, key: d.id + "|" + e.id, kind: EV_KINDS.indexOf(e.kind) >= 0 ? e.kind : "other"})); });
      (v.going || []).forEach(k => { going[k] = (going[k] || 0) + 1; });
      if (d.id === S.uid) mine = v.going || [];
    });
    S.events = out; S.going = going; S.myGoing = mine; S.loaded.events = true; dirty();
  }, err("events"));

  db.subscribePublicCollection("posts", 500, docs => {
    const out = [], likes = {}, leg = []; let mine = [];
    docs.forEach(d => {
      const v = d.data() || {};
      (v.items || []).forEach(p => { if (p && p.id && p.title) out.push(Object.assign({}, p, {author: d.id, owner: d.id, key: d.id + "|" + p.id})); });
      (v.liked || []).forEach(k => { likes[k] = (likes[k] || 0) + 1; });
      if (d.id === S.uid) mine = v.liked || [];
    });
    S.posts = out; S.likes = likes; S.myLiked = mine; S.legacy.posts = leg; S.loaded.posts = true; dirty();
  }, err("posts"));

  db.subscribePublicCollection("reviews", 500, docs => {
    const out = [], conf = {};
    docs.forEach(d => {
      const v = d.data() || {};
      conf[d.id] = Array.isArray(v.confirms) ? v.confirms : [];
      (v.items || []).forEach(r => { if (r && r.about && r.about !== d.id) out.push(Object.assign({}, r, {by: d.id, stars: Math.max(1, Math.min(5, +r.stars || 0))})); });
    });
    S.reviews = out; S.confirms = conf; dirty();
  }, err("reviews"));

  db.subscribePublicCollection("forum", 500, docs => {
    const tps = [], rps = [], likes = {}; let mine = [];
    docs.forEach(d => {
      const v = d.data() || {}, o = d.id;
      (Array.isArray(v.items) ? v.items : []).forEach(x => { if (x && x.id && x.title) tps.push(Object.assign({}, x, {owner:o, key:fKey(o, x.id)})); });
      (Array.isArray(v.replies) ? v.replies : []).forEach(r => { if (r && r.id && r.t && r.body) rps.push(Object.assign({}, r, {by:o, key:rKey(o, r.id)})); });
      const lk = Array.isArray(v.liked) ? v.liked : []; lk.forEach(k => { likes[k] = (likes[k] || 0) + 1; }); if (o === S.uid) mine = lk;
    });
    S.topics = tps; S.freplies = rps; S.flikes = likes; S.myFLiked = mine; S.loaded.forum = true; dirty();
  }, err("forum"));

  db.doc("mod/state").onSnapshot(d => {
    const v = d.exists ? d.data() || {} : {};
    S.mod = {hidden: v.hidden || [], verified: v.verified || [], suspended: v.suspended || [], resolved: v.resolved || [], locked: v.locked || [], log: Array.isArray(v.log) ? v.log : [], ann: v.ann || null};
    dirty();
  }, err("mod"));

  db.doc("feeds/state").onSnapshot(s => {
    S.feedDb = s.exists ? Object.assign({}, FEEDDEF, s.data()) : null;
    if (S.view === "learn" && S.learnTab === "events" && S.evMode !== "member") updateFeeds();
    const fa = $("#r-afeeds"); if (fa && !fa.contains(document.activeElement)) fa.innerHTML = feedAdminHtml();
  }, () => {});

  if (!S.uid || (S.authUser && S.authUser.emailVerified === false)) {
    S.myMsgs = []; S.inMsgs = []; S.inReads = {}; S.reports = []; S.myReports = [];
    S.prefs = clone(PREFDEF); S.loaded.msgs = true; S.loaded.prefs = true;
    dirty();
    return;
  }

  db.subscribeDirectMessages(S.uid, msgs => {
    const mine = [];
    const byFrom = {};
    msgs.forEach(m => {
      if (!m || !m.id) return;
      if (m.fromUid === S.uid) {
        mine.push(Object.assign({}, m, { to: m.toUid }));
      } else if (m.toUid === S.uid) {
        (byFrom[m.fromUid] = byFrom[m.fromUid] || []).push(Object.assign({}, m, { to: m.toUid }));
      }
    });
    S.myMsgs = mine;
    S.inMsgs = Object.keys(byFrom).map(from => ({ from, items: byFrom[from] }));
    S.loaded.msgs = true;
    dirty();
  }, err("directMessages"));

  db.subscribeThreadReads(S.uid, readsMap => {
    S.inReads = readsMap || {};
    dirty();
  }, err("threadReads"));

  let firstPrefs = true;
  db.doc(prefsPath()).onSnapshot(d => {
    const v = d.exists ? d.data() || {} : {};
    const remoteQuiz = typeof v.quizBest === "number" && isFinite(v.quizBest) ? Math.max(0, Math.min(100, Math.round(v.quizBest))) : 0;
    S.prefs = {saved: Array.isArray(v.saved) ? v.saved : [], searches: Array.isArray(v.searches) ? v.searches.filter(x => x && x.id && x.f) : [], blocked: Array.isArray(v.blocked) ? v.blocked : [], read: Array.isArray(v.read) ? v.read : [], res: Array.isArray(v.res) ? v.res : [], follow: Array.isArray(v.follow) ? v.follow : [], archived: Array.isArray(v.archived) ? v.archived : [], fseen: Object.assign({}, v.fseen || {}, S.prefs.fseen || {}), lastRead: Object.assign({}, v.lastRead || {}, S.prefs.lastRead), lastSeen: v.lastSeen || 0, quizBest: remoteQuiz};
    if (remoteQuiz > (+LS.get("quizBest", 0) || 0)) LS.set("quizBest", remoteQuiz);
    Object.keys(S.prefs.lastRead).forEach(k => { if (v.lastRead && v.lastRead[k] > S.prefs.lastRead[k]) S.prefs.lastRead[k] = v.lastRead[k]; });
    if (firstPrefs){ firstPrefs = false; S.newSince = v.lastSeen || Date.now(); S.loaded.prefs = true;
      const localRead = (LS.get("read", []) || []).filter(k => typeof k === "string" && S.prefs.read.indexOf(k) < 0);
      const localQuiz = Math.max(0, Math.min(100, Math.round(+LS.get("quizBest", 0) || 0)));
      const needProgressSync = localRead.length > 0 || localQuiz > remoteQuiz;
      setTimeout(() => { if (canAct()) patchPrefs(p => { p.lastSeen = Date.now(); if (needProgressSync){ localRead.forEach(k => { if (p.read.indexOf(k) < 0) p.read.push(k); }); p.quizBest = Math.max(+p.quizBest || 0, localQuiz); } }).catch(() => {}); }, needProgressSync ? 1200 : 6000); }
    dirty();
  }, err("prefs"));

  if (S.isAdmin) {
    db.subscribeAdminCollection("reports", 500, docs => {
      const out = [];
      docs.forEach(d => { ((d.data() || {}).items || []).forEach(r => out.push(Object.assign({}, r, {by: d.id, key: d.id + "|" + r.id}))); });
      S.reports = out; S.myReports = out.filter(r => r.by === S.uid); dirty();
    }, err("reports"));
  } else {
    db.doc("reports/" + S.uid).onSnapshot(d => {
      S.myReports = d.exists ? ((d.data() || {}).items || []) : [];
      dirty();
    }, err("myReports"));
  }
}

/* ================= boot & auth bridge ================= */
let booted = false;
function initRouteFromHash(){
  const h = (location.hash || "").replace(/^#/, "");
  const map = {market:"market", businesses:"market", post:"post", messages:"inbox", learn:"learn", events:"learn", me:"me", account:"me", admin:"admin"};
  if (map[h]){ S.view = map[h]; if (h === "market") S.mode = "listings"; if (h === "businesses") S.mode = "biz"; if (h === "events") S.learnTab = "events"; if (h === "learn") S.learnTab = "guides"; }
  else if (/^e-[a-z0-9]{6,20}$/.test(h)) S.pending = {eid: h.slice(2)};
  else if (/^g-[a-z]{2,20}$/.test(h) && GUIDES.some(g => g.k === h.slice(2))){ S.view = "learn"; S.learnTab = "guides"; S.guideOpen = h.slice(2); }
  else if (/^c-[a-z]{2}$/.test(h) && cName(h.slice(2))){ S.view = "learn"; S.learnTab = "countries"; S.cSel = cName(h.slice(2)); }
  else if (h === "countries" || h === "resources"){ S.view = "learn"; S.learnTab = h; }
  else if (["collect","hazards","directory","library","handbook","platforms"].indexOf(h) >= 0){ S.view = "learn"; S.learnTab = h; }
  else if (h === "discussions"){ S.view = "market"; S.mode = "forum"; }
  else if (/^t-[a-z0-9]{6,20}$/.test(h)){ S.view = "market"; S.mode = "forum"; S.pending = {topic: h.slice(2)}; }
  else if (/^hz-[a-z_]{2,20}$/.test(h) && HAZARDS.some(x => x.id === h.slice(3))){ S.view = "learn"; S.learnTab = "hazards"; S.pending = {hz: h.slice(3)}; }
  else if (/^k-[a-z]{2}$/.test(h) && cName(h.slice(2))){ S.view = "learn"; S.learnTab = "collect"; S.kSel = cName(h.slice(2)); }
  else if (/^l-[a-z0-9]{6,20}$/.test(h)) S.pending = {lid: h.slice(2)};
  else if (/^u-[\w~.-]{4,200}$/.test(h)) S.pending = {uid: h.slice(2)};
}

function boot(){
  if (booted) return;
  booted = true;
  applyTheme();
  S.assets = bridge.assets;
  S.downloads = bridge.downloads;
  S.db = bridge.db;
  S.dbState = "loading";
  S.authReady = false;
  S.authUser = null;
  S.privateContact = null;
  initRouteFromHash();
  render();
}

async function setAuth(authSnap){
  S.authReady = !!authSnap.ready;
  S.authUser = authSnap.user ? {
    uid: authSnap.uid,
    email: authSnap.email,
    displayName: authSnap.displayName,
    photoURL: authSnap.photoURL,
    emailVerified: authSnap.emailVerified
  } : null;
  S.uid = authSnap.uid || null;
  S.isAdmin = !!authSnap.isAdmin;
  S.isOwner = !!authSnap.isAdmin;
  S.canWrite = authSnap.uid && authSnap.emailVerified ? true : null;
  S.dbState = authSnap.ready ? "ready" : "loading";
  S.pform = null;
  S.pformDirty = false;
  S.privateContact = null;
  if (!authSnap.uid) {
    S.thread = null;
    S.mtool = null;
    S.form = null;
    if (S.view === "admin") S.view = "market";
  }

  if (authSnap.ready) {
    if (authSnap.user && authSnap.emailVerified) {
      const priv = await bridge.ensurePrivateUserDoc(authSnap.user);
      S.privateContact = {
        phone: String(priv.phone || ""),
        whatsapp: String(priv.whatsapp || ""),
        email: String(priv.email || authSnap.email || "")
      };
    }
    subscribe(bridge.db);
  }
  render();
}

/* ================= v9: directory, policy library, handbook reader ================= */
const DIR_COUNTRIES = () => ["Regional"].concat(ROGEAP.filter(n => COUNTRIES[n]));
function orgsAll(){ const out = []; Object.keys(ORGS).forEach(c => ORGS[c].forEach(o => out.push(Object.assign({country:c}, o)))); return out; }
function cLabel(c){ return c === "Regional" ? t("dir_regional") : c; }
function vBadge(conf){ const c = conf || "referenced"; return `<span class="vbadge v-${c}" title="${esc(tm("v_desc", c))}">${c === "verified" ? "✓ " : c === "partial" ? "◐ " : "△ "}${esc(tm("v_label", c))}<span class="sr">: ${esc(tm("v_desc", c))}</span></span>`; }
function vLegend(){ return `<div class="vlegend" role="note">${["verified","partial","referenced"].map(c => `<p class="small">${vBadge(c)} ${esc(tm("v_desc", c))}</p>`).join("")}</div>`; }
function vSelect(id, cur){ return `<div class="field"><label for="${id}">${esc(t("v_filter"))}</label><select id="${id}" data-lf="${id}"><option value="all">${esc(t("v_any"))}</option>${["verified","partial","referenced"].map(c => `<option value="${c}"${cur===c?" selected":""}>${esc(tm("v_label", c))}</option>`).join("")}</select></div>`; }
function orgCard(o){ const cc = CONTACTS[o.country] ? CONTACTS[o.country].cc : DIAL[o.country];
  return `<article class="orgcard sec-${o.sector}"><div class="row between" style="align-items:flex-start;flex-wrap:nowrap"><h3 style="margin:0;font-size:1.05rem">${esc(o.n)}</h3><span class="tag sec-${o.sector}">${esc(tm("sector", o.sector))}</span></div><div style="margin-top:4px">${vBadge(o.conf)}</div>
    <div class="meta" style="margin-top:4px">${o.roles.map(r => `<span class="rolechip">${esc(tm("role", r))}</span>`).join("")}</div>
    <p class="small" style="margin-top:6px">${esc(lxx(o.d))}</p>
    ${o.addr ? `<p class="small" style="margin-top:4px"><span class="muted">${esc(t("k_addr"))}:</span> ${esc(o.addr)}</p>` : ""}
    ${(o.email || []).length ? `<p class="small" style="overflow-wrap:anywhere">${o.email.map(e => `<a href="mailto:${esc(e)}">${esc(e)}</a>`).join(", ")}</p>` : ""}
    ${contactLinks({n:o.n, addr:o.addr, phone:o.phone, web:o.web}, cc, o.country === "Regional" ? "" : o.country)}${srcLine(o.src)}${corrBtn(o.country, o.n)}</article>`; }
function renderDirectory(r){
  const cs = DIR_COUNTRIES();
  r.innerHTML = `<section aria-labelledby="dirH"><header style="margin-bottom:12px"><h2 id="dirH" style="font-size:1.5rem">${esc(t("dir_h"))}</h2><p class="muted small" style="margin-top:4px">${esc(t("dir_p"))}</p></header>
    <div class="banner warn" style="margin:0 0 10px"><div class="grow small">${esc(t("dir_note"))}</div></div>${vLegend()}
    <div class="filters" style="margin:0 0 12px">
      <div class="field"><label for="dCountry">${esc(t("c_pick"))}</label><select id="dCountry" data-lf="dCountry"><option value="all">${esc(t("k_all"))}</option>${cs.map(c => `<option value="${esc(c)}"${S.dCountry===c?" selected":""}>${esc(cLabel(c))}${ORGS[c] ? " (" + ORGS[c].length + ")" : ""}</option>`).join("")}</select></div>
      <div class="field"><label for="dSector">${esc(t("r_type_lbl"))}</label><select id="dSector" data-lf="dSector"><option value="all">${esc(t("dir_any_sector"))}</option>${SECTORS.map(s => `<option value="${s}"${S.dSector===s?" selected":""}>${esc(tm("sector", s))}</option>`).join("")}</select></div>
      <div class="field"><label for="dRole">${esc(t("c_main"))}</label><select id="dRole" data-lf="dRole"><option value="all">${esc(t("dir_any_role"))}</option>${ROLES.map(s => `<option value="${s}"${S.dRole===s?" selected":""}>${esc(tm("role", s))}</option>`).join("")}</select></div>
      ${vSelect("dConf", S.dConf)}<div class="field"><label for="dq">${esc(t("search"))}</label><input type="search" id="dq" value="${esc(S.dq || "")}" autocomplete="off"></div></div>
    <div class="row" style="margin-bottom:10px">${S.downloads ? `<button class="btn ghost sm" type="button" data-act="dirDl">${esc(t("dir_dl"))}</button>` : ""}${canAct() ? `<button class="btn ghost sm" type="button" data-act="dirSuggest">${esc(t("dir_suggest"))}</button>` : ""}</div>
    <div id="r-dirchart"></div><div id="r-dir"></div></section>`;
  updateDirectory();
}
function dirFiltered(){ const q = String(S.dq || "").toLowerCase().trim();
  return orgsAll().filter(o => (!S.dConf || S.dConf === "all" || o.conf === S.dConf) && (S.dCountry === "all" || o.country === S.dCountry) && (S.dSector === "all" || o.sector === S.dSector) && (S.dRole === "all" || o.roles.indexOf(S.dRole) >= 0) && (!q || [o.n, o.country, lxx(o.d), o.addr, (o.roles || []).map(x => tm("role", x)).join(" ")].join(" ").toLowerCase().indexOf(q) >= 0)); }
function updateDirectory(){ const r = $("#r-dir"); if (!r) return; const list = dirFiltered();
  const ch = $("#r-dirchart"); if (ch) ch.innerHTML = stackChart("sectors", dx("ch_status") && t("ch_sectors") + " · " + t("dir_n", list.length), SECTORS.map(s => ({l: tm("sector", s), v: list.filter(o => o.sector === s).length, c: "sec-" + s})).filter(p => p.v));
  if (!list.length){ r.innerHTML = `<p class="muted">${esc(t("dir_none"))}</p>`; return; }
  const groups = {}; list.forEach(o => { (groups[o.country] = groups[o.country] || []).push(o); });
  r.innerHTML = DIR_COUNTRIES().filter(c => groups[c]).map(c => `<section class="dirgroup"><h3 class="dirh">${esc(cLabel(c))} <span class="muted small">· ${esc(t("dir_n", groups[c].length))}</span></h3><div class="orgcards">${groups[c].sort((a, b) => SECTORS.indexOf(a.sector) - SECTORS.indexOf(b.sector)).map(orgCard).join("")}</div></section>`).join(""); }
function renderLibrary(r){
  const cs = ["Regional"].concat(ROGEAP.filter(n => COUNTRIES[n]));
  r.innerHTML = `<section aria-labelledby="libH"><header style="margin-bottom:12px"><h2 id="libH" style="font-size:1.5rem">${esc(t("lib_h"))}</h2><p class="muted small" style="margin-top:4px">${esc(t("lib_p"))} ${esc(t("c_reviewed", fmtDate(new Date(C_REVIEWED + "-15"), {month:"long", year:"numeric"})))}. ${esc(t("c_disclaimer"))}</p></header>
    <div class="filters" style="margin:0 0 12px">
      <div class="field"><label for="lCountry">${esc(t("c_pick"))}</label><select id="lCountry" data-lf="lCountry"><option value="all">${esc(t("k_all"))}</option>${cs.map(c => `<option value="${esc(c)}"${S.lCountry===c?" selected":""}>${esc(cLabel(c))} (${POLICIES.filter(p => p.country === c).length})</option>`).join("")}</select></div>
      <div class="field"><label for="lType">${esc(t("r_type_lbl"))}</label><select id="lType" data-lf="lType"><option value="all">${esc(t("lib_any_type"))}</option>${PTYPES.map(s => `<option value="${s}"${S.lType===s?" selected":""}>${esc(tm("ptype", s))}</option>`).join("")}</select></div>
      <div class="field"><label for="lTopic">${esc(t("g_topic"))}</label><select id="lTopic" data-lf="lTopic"><option value="all">${esc(t("lib_any_topic"))}</option>${PTOPICS.map(s => `<option value="${s}"${S.lTopic===s?" selected":""}>${esc(tm("ptopic", s))}</option>`).join("")}</select></div>
      ${vSelect("lConf", S.lConf)}<div class="field"><label for="lq">${esc(t("search"))}</label><input type="search" id="lq" value="${esc(S.lq || "")}" autocomplete="off"></div></div>${vLegend()}
    ${treatiesSection()}
    ${S.downloads ? `<div class="row" style="margin-bottom:10px"><button class="btn ghost sm" type="button" data-act="libDl">${esc(t("lib_dl"))}</button></div>` : ""}
    <div id="r-libchart"></div><div id="r-lib"></div></section>`;
  updateLibrary();
}
function libFiltered(){ const q = String(S.lq || "").toLowerCase().trim();
  return POLICIES.filter(p => (!S.lConf || S.lConf === "all" || p.conf === S.lConf) && (S.lCountry === "all" || p.country === S.lCountry) && (S.lType === "all" || p.type === S.lType) && (S.lTopic === "all" || p.topic === S.lTopic) && (!q || [p.n, p.country, lxx(p.d)].join(" ").toLowerCase().indexOf(q) >= 0)); }
function polRow(p){ return `<li class="polrow"><div class="row between" style="align-items:flex-start;flex-wrap:nowrap"><b>${esc(p.n)}</b>${p.year ? `<span class="tag grey">${p.year}</span>` : ""}</div>
  <div class="meta" style="margin-top:4px"><span>${esc(cLabel(p.country))}</span><span class="tag service">${esc(tm("ptype", p.type))}</span><span>${esc(tm("ptopic", p.topic))}</span><span class="tag ${p.status === "force" ? "ok" : "supply"}">${esc(tm("pstatus", p.status))}</span>${vBadge(p.conf)}</div>
  <p class="small" style="margin-top:4px">${esc(lxx(p.d))}</p>${p.url ? `<a class="small" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(t("lib_doc"))}<span class="sr"> (${esc(t("ext"))})</span></a>` : ""}${srcLine(p.src)}${corrBtn(p.country, p.n)}</li>`; }
function updateLibrary(){ const r = $("#r-lib"); if (!r) return; const list = libFiltered();
  const ch = $("#r-libchart"); if (ch) ch.innerHTML = stackChart("ptypes", t("ch_ptypes") + " · " + t("lib_n", list.length), PTYPES.map((s, i) => ({l: tm("ptype", s), v: list.filter(p => p.type === s).length, c: "pt" + i})).filter(p => p.v));
  r.innerHTML = list.length ? `<ul class="list pollist">${list.map(polRow).join("")}</ul>` : `<p class="muted">${esc(t("lib_none"))}</p>`; }
/* ---------- handbook: redesigned document ---------- */
const HB_CSS = `
.hb-doc{--pcb:#1E5B44;--on-pcb:#fff;--pcb-soft:#e3efe8;--solar:#F2B705;--on-solar:#2A2000;--solar-soft:#fbefc4;--solar-ink:#5a4300;--wanted:#2F5D8A;--wanted-soft:#e1eaf4;--danger:#B3261E;--danger-soft:#fbe4e2;--ink:#17231D;--muted:#55645B;--line:#d5ddd7;--surface:#fff;--surface2:#eef2ee;--hover:transparent;color:#17231D;font-family:"Atkinson Hyperlegible","Segoe UI",Arial,sans-serif;font-size:15px;line-height:1.6;-webkit-print-color-adjust:exact;print-color-adjust:exact;color-scheme:light}
.hb-doc h1,.hb-doc h2,.hb-doc h3,.hb-doc h4{font-family:"Bricolage Grotesque","Segoe UI",Arial,sans-serif;color:#123d2e;line-height:1.15;margin:0;letter-spacing:-.01em}
.hb-doc p{margin:6px 0}.hb-doc ul,.hb-doc ol{margin:6px 0 8px;padding-left:22px}.hb-doc li{margin:4px 0}
.hb-doc a{color:#1E5B44}
.hb-page{background:#fff;max-width:210mm;margin:0 auto 18px;padding:16mm 16mm 14mm;box-shadow:0 2px 16px rgba(0,0,0,.14);border-radius:4px;box-sizing:border-box;position:relative}
.hb-cover{padding:0!important;overflow:hidden;min-height:270mm;display:flex;flex-direction:column}
.hb-cover-band{background:#1E5B44;color:#fff;padding:20mm 16mm 14mm;position:relative}
.hb-cover-band::after{content:"";position:absolute;left:0;right:0;bottom:0;height:5mm;background:#F2B705}
.hb-brand{display:flex;align-items:center;gap:10px;font-weight:800;font-size:15px;margin-bottom:22mm;font-family:"Bricolage Grotesque",Arial,sans-serif}
.hb-cover h1{color:#fff;font-size:44px;line-height:1.02}
.hb-subtitle{font-size:18px;margin-top:10px;max-width:150mm;color:#e3efe8}
.hb-cover-body{padding:12mm 16mm;flex:1;display:flex;flex-direction:column}
.hb-meta p{margin:2px 0;font-size:14px}
.hb-whats{margin-top:10mm;display:grid;grid-template-columns:repeat(2,1fr);gap:4mm}
.hb-whats div{border:1.5px solid #d5ddd7;border-radius:6px;padding:4mm}.hb-whats b{display:block;font-family:"Bricolage Grotesque",Arial,sans-serif;color:#1E5B44;font-size:20px}
.hb-disc{margin-top:auto;font-size:11.5px;color:#55645B;border-top:1px solid #d5ddd7;padding-top:4mm}
.hb-toc h2,.hb-sec-h{font-size:28px;border-bottom:3px solid #F2B705;padding-bottom:6px;margin-bottom:10px!important}
.hb-toclist{list-style:none;padding:0!important}.hb-toclist>li{margin:10px 0;break-inside:avoid}.hb-toclist>li>b{font-size:16px}
.hb-toclist ol{columns:2;column-gap:10mm;list-style:none;padding-left:0!important;font-size:13px;color:#333;margin-top:4px}.hb-toclist ol li{margin:2px 0;break-inside:avoid}
.hb-tocn{display:inline-block;min-width:22mm;color:#1E5B44;font-weight:800}
.hb-box{border:1.5px solid #bfcfc5;border-radius:6px;padding:4mm 5mm;margin-top:5mm;break-inside:avoid;page-break-inside:avoid}
.hb-box h3{font-size:17px;margin-bottom:4px}
.hb-divider{min-height:240mm;display:flex;flex-direction:column;justify-content:center;border-left:12mm solid #F2B705}
.hb-bignum{font-family:"Bricolage Grotesque",Arial,sans-serif;font-size:120px;font-weight:800;color:#1E5B44;line-height:.9}
.hb-divider h2{font-size:38px;margin-top:6px!important}.hb-divider .hb-intro{font-size:16px;color:#333;max-width:140mm;margin-top:8px}
.hb-divider ol{columns:2;column-gap:10mm;margin-top:8mm;font-size:13px}
.hb-lhead{display:flex;gap:12px;align-items:center;border-bottom:3px solid #1E5B44;padding-bottom:8px;margin-bottom:10px}
.hb-lnum{background:#1E5B44;color:#fff;font-weight:800;border-radius:8px;padding:6px 10px;font-size:18px;font-family:"Bricolage Grotesque",Arial,sans-serif;white-space:nowrap}
.hb-kicker{font-size:11.5px;text-transform:uppercase;letter-spacing:.06em;color:#55645B;margin:0!important}
.hb-lesson h3{font-size:26px}
.hb-lead{font-size:17px;color:#333;border-left:4px solid #F2B705;padding-left:10px;margin:8px 0 10px!important}
.hb-doc h4{font-size:15px;margin:12px 0 4px;color:#1E5B44;text-transform:uppercase;letter-spacing:.04em}
.hb-glance{background:#e3efe8;border-radius:6px;padding:3mm 5mm;break-inside:avoid}.hb-glance h4{margin-top:2px}
.hb-two{display:grid;grid-template-columns:1fr 1fr;gap:4mm;margin-top:4mm}
.hb-call{border-radius:6px;padding:3mm 5mm;break-inside:avoid;page-break-inside:avoid}.hb-call h4{margin-top:2px}
.hb-env{background:#e7f1eb;border-left:5px solid #1E5B44}.hb-hs{background:#fdf3d4;border-left:5px solid #c79400}.hb-mis{background:#fbe4e2;border-left:5px solid #B3261E;margin-top:4mm}.hb-mis h4{color:#8a1c15}.hb-hs h4{color:#6b5000}
.hb-actions{border:1.5px solid #1E5B44;border-radius:6px;padding:3mm 5mm;margin-top:4mm;break-inside:avoid}
.hb-check{list-style:none!important;padding-left:0!important}.hb-check li{padding-left:8mm;position:relative}.hb-check li::before{content:"";position:absolute;left:0;top:.3em;width:4mm;height:4mm;border:1.5px solid #1E5B44;border-radius:1mm}
.hb-further li{font-size:13px}.hb-url{word-break:break-all;color:#55645B;font-size:12px}
.hb-cite{font-size:11.5px;color:#666;margin-top:4mm!important}
.hb-table{width:100%;border-collapse:collapse;font-size:12.5px;margin-top:3mm}.hb-table th,.hb-table td{border:1px solid #c9d4cd;padding:2mm 2.5mm;vertical-align:top;text-align:left}
.hb-table thead th{background:#1E5B44;color:#fff}.hb-table tbody tr:nth-child(even) td{background:#f5f8f6}.hb-table tr{break-inside:avoid;page-break-inside:avoid}
.hb-sheet{border:1.5px solid #c9d4cd;border-radius:6px;overflow:hidden;margin-top:6mm;break-inside:avoid;page-break-inside:avoid}
.hb-sheet-h{padding:3mm 5mm;background:#e3efe8;border-bottom:3px solid #1E5B44}.hb-sheet.sev-high .hb-sheet-h{background:#fbe4e2;border-color:#B3261E}.hb-sheet.sev-med .hb-sheet-h{background:#fbefc4;border-color:#c79400}
.hb-sheet h3{font-size:18px}.hb-sheet-b{padding:2mm 5mm 4mm}
.hb-kv{width:100%;border-collapse:collapse;font-size:13px}.hb-kv th{width:42mm;text-align:left;vertical-align:top;color:#123d2e;padding:1.6mm 3mm 1.6mm 0;border-bottom:1px solid #e3e9e5}.hb-kv td{padding:1.6mm 0;border-bottom:1px solid #e3e9e5;vertical-align:top}
.hb-sev{font-weight:700;font-size:11px;padding:0 5px;border-radius:3px}.hb-sev.high{background:#f6d5d2;color:#8a1c15}.hb-sev.med{background:#fbefc4;color:#5a4300}.hb-sev.low{background:#dcebe2;color:#1E5B44}
.hb-small{font-size:12px;color:#55645B}
.hb-emergency{border:2px solid #B3261E}.hb-emergency h3{color:#B3261E}.hb-fill{margin-top:4mm;font-size:15px}
.hb-gloss dt{font-weight:700;margin-top:3mm}.hb-gloss dd{margin:0 0 0 5mm}
.hb-refs{font-size:12px}.hb-refs li{margin:1.5mm 0;break-inside:avoid}
.hb-back{min-height:120mm;display:flex;flex-direction:column;justify-content:flex-end;background:#1E5B44;color:#fff}.hb-back h2{color:#fff}.hb-back p{color:#e3efe8}
.hb-doc .fig{border:1px solid #c9d4cd;background:#fff;border-radius:6px;padding:3mm;margin:4mm 0;break-inside:avoid;page-break-inside:avoid}
.hb-doc .dg{max-width:130mm}
.hb-doc .sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media (max-width:760px){.hb-page{padding:7mm 5mm;margin-bottom:10px}.hb-cover h1{font-size:32px}.hb-two,.hb-whats{grid-template-columns:1fr}.hb-toclist ol,.hb-divider ol{columns:1}.hb-bignum{font-size:80px}.hb-cover{min-height:0}.hb-divider{min-height:0;padding-top:12mm;padding-bottom:12mm}}
@media print{
  @page{size:A4;margin:16mm 15mm 16mm 15mm}
  .hb-doc{font-size:10.5pt}
  .hb-page{box-shadow:none;margin:0;padding:0;max-width:none;border-radius:0;break-after:page;page-break-after:always}
  .hb-page:last-child{break-after:auto;page-break-after:auto}
  .hb-cover{min-height:262mm}.hb-cover-band{padding:22mm 14mm 14mm}.hb-cover-body{padding:10mm 14mm}
  .hb-divider{min-height:255mm;padding-left:10mm}
  .hb-lesson h3{font-size:20pt}.hb-cover h1{font-size:34pt}.hb-bignum{font-size:96pt}
  .hb-doc h4{break-after:avoid;page-break-after:avoid}.hb-doc h3{break-after:avoid}
  .hb-doc p{orphans:3;widows:3}
  .hb-back{min-height:100mm}
}`;
function hbBuild(o){
  const L = S.lang, me = myP(), refs = [], refN = id => { if (!SOURCES[id]) return ""; let i = refs.indexOf(id); if (i < 0){ refs.push(id); i = refs.length - 1; } return i + 1; };
  const cite = ids => { const n = (ids || []).map(refN).filter(Boolean); return n.length ? `<p class="hb-cite">${esc(t("src_h"))}: [${n.join("], [")}]</p>` : ""; };
  const ed = fmtDate(Date.now(), {month:"long", year:"numeric"});
  const guides = o.guide ? GUIDES.filter(g => g.k === o.guide) : GUIDES.slice().sort((a, b) => (a.lvl - b.lvl));
  const annexC = !o.contacts ? [] : o.contacts === "all" ? ROGEAP.filter(n => COUNTRIES[n]) : [o.contacts].filter(n => COUNTRIES[n]);
  const parts = [], toc = []; let pn = 0;
  const one = !!o.guide;
  const whats = [o.lessons ? [guides.length, t("hb_contents_lessons")] : null, o.hazards ? [HAZARDS.length, t("hb_p2")] : null, o.check ? [4, t("hb_p3")] : null, annexC.length ? [annexC.length, t("hb_annex_opt")] : null].filter(Boolean);
  const cover = `<section class="hb-cover hb-page"><div class="hb-cover-band"><div class="hb-brand"><svg width="44" height="44" viewBox="0 0 30 30" aria-hidden="true"><rect x="2" y="2" width="26" height="26" rx="7" fill="#fff"/><path d="M8 20h5l3-10h6" stroke="#1E5B44" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8" cy="20" r="2.4" fill="#F2B705"/><circle cx="22" cy="10" r="2.4" fill="#F2B705"/></svg><span>E-Waste Link</span></div>
    <h1>${esc(one ? (guides[0][L] || guides[0].en).t : t("hb_title"))}</h1><p class="hb-subtitle">${esc(one ? (guides[0][L] || guides[0].en).s : t("hb_sub"))}</p></div>
    <div class="hb-cover-body"><div class="hb-meta"><p><b>${esc(t("hb_region"))}</b></p><p>${esc(t("hb_edition", ed))} · ${esc(t("hb_lang"))}</p>${me && me.name ? `<p>${esc(t("hb_prepared", me.name))}${me.city ? ", " + esc(me.city) : ""}${me.country ? ", " + esc(me.country) : ""}</p>` : ""}</div>
    ${!one && whats.length ? `<h3 style="margin-top:10mm;font-size:16px">${esc(t("hb_whats"))}</h3><div class="hb-whats">${whats.map(w => `<div><b>${w[0]}</b>${esc(w[1])}</div>`).join("")}</div>` : ""}
    <p class="hb-disc">${esc(t("hb_disc"))}</p></div></section>`;
  const divider = (n, title, intro, items) => `<section class="hb-divider hb-page"><span class="hb-bignum">${n}</span><p class="hb-partno" style="margin:0;color:#8a6a00;font-weight:700;letter-spacing:.08em;text-transform:uppercase">${esc(t("hb_part", n))}</p><h2>${esc(title)}</h2><p class="hb-intro">${esc(intro)}</p>${items && items.length ? `<ol>${items.map(s => `<li>${esc(s)}</li>`).join("")}</ol>` : ""}</section>`;
  if (o.lessons){ pn++; const items = guides.map((g, i) => pn + "." + (i + 1) + " " + (g[L] || g.en).t); toc.push([pn, t("hb_p1"), items]);
    if (!one) parts.push(divider(pn, t("hb_p1"), t("hb_p1_i"), []) + `<section class="hb-page"><div class="hb-box" style="margin-top:0"><h3>${esc(t("hb_rules_h"))}</h3><ol class="hb-rules">${t("hb_rules").map(x => `<li>${esc(x)}</li>`).join("")}</ol></div><div class="hb-box"><h3>${esc(t("hb_use_h"))}</h3>${t("hb_use_p").map(p => `<p>${esc(p)}</p>`).join("")}</div></section>`);
    guides.forEach((g, i) => { const x = g[L] || g.en, rs = (g.res || []).map(id => RESOURCES.find(r => r.id === id)).filter(Boolean);
      parts.push(`<article class="hb-lesson hb-page"><div class="hb-lhead"><span class="hb-lnum">${pn}.${i + 1}</span><div><p class="hb-kicker">${esc(t("hb_lesson", pn + "." + (i + 1)))} · ${esc(tm("gcat", g.cat))} · ${esc(tm("glvl", String(g.lvl)))} · ${esc(t("g_min", g.min || 3))}</p><h3>${esc(x.t)}</h3></div></div>
        <p class="hb-lead">${esc(x.s)}</p>
        <div class="hb-glance"><h4>${esc(t("hb_glance"))}</h4><ul>${(x.b || []).map(b => `<li>${esc(b)}</li>`).join("")}</ul></div>
        ${(g.fig || []).length ? `<div class="hb-figs">${g.fig.map(figure).join("")}</div>` : ""}
        ${(x.d || []).length ? `<h4>${esc(t("g_depth"))}</h4>${x.d.map(p => `<p>${esc(p)}</p>`).join("")}` : ""}
        ${(x.env || []).length || (x.hs || []).length ? `<div class="hb-two">${(x.env || []).length ? `<div class="hb-call hb-env"><h4>${esc(t("g_env"))}</h4><ul>${x.env.map(b => `<li>${esc(b)}</li>`).join("")}</ul></div>` : ""}${(x.hs || []).length ? `<div class="hb-call hb-hs"><h4>${esc(t("g_hs"))}</h4><ul>${x.hs.map(b => `<li>${esc(b)}</li>`).join("")}</ul></div>` : ""}</div>` : ""}
        ${(x.mis || []).length ? `<div class="hb-call hb-mis"><h4>${esc(t("g_mis"))}</h4><ul>${x.mis.map(b => `<li>${esc(b)}</li>`).join("")}</ul></div>` : ""}
        ${(x.a || []).length ? `<div class="hb-actions"><h4>${esc(t("g_actions"))}</h4><ul class="hb-check">${x.a.map(a => `<li>${esc(a)}</li>`).join("")}</ul></div>` : ""}
        ${rs.length || (g.more || []).length ? `<h4>${esc(t("hb_further"))}</h4><ul class="hb-further">${rs.map(r => `<li><b>${esc(r.t)}</b> · ${esc(r.org)}<br><span class="hb-url">${esc(r.url)}</span></li>`).join("")}${(g.more || []).filter(id => SOURCES[id]).map(id => `<li><b>${esc(SOURCES[id].t)}</b> · ${esc(SOURCES[id].org)}<br><span class="hb-url">${esc(SOURCES[id].url)}</span></li>`).join("")}</ul>` : ""}${cite(g.src)}</article>`); }); }
  if (o.hazards){ pn++; toc.push([pn, t("hb_p2"), HAZARDS.map((h, i) => pn + "." + (i + 1) + " " + (h[L] || h.en).n)]);
    parts.push(divider(pn, t("hb_p2"), t("hb_p2_i"), []) + `<section class="hb-page"><h2 class="hb-sec-h">${esc(t("hb_summary"))}</h2><table class="hb-table"><thead><tr><th>${esc(t("hb_component"))}</th><th>${esc(t("hz_mat"))}</th><th>${esc(t("hb_main"))}</th><th>${esc(t("hb_route"))}</th></tr></thead><tbody>${HAZARDS.map(h => { const x = h[L] || h.en; return `<tr><td><b>${esc(x.n)}</b><br><span class="hb-sev ${h.sev}">${esc(tm("hz_sev", h.sev))}</span>${h.un ? `<br><span class="hb-small">${esc(h.un)}</span>` : ""}</td><td>${esc(x.mat)}</td><td>${esc(x.hs)}</td><td>${esc(x.recycle)}</td></tr>`; }).join("")}</tbody></table></section>
      <section class="hb-page">${HAZARDS.map((h, i) => { const x = h[L] || h.en; const R = (k, l) => `<tr><th>${esc(t(l))}</th><td>${esc(x[k])}</td></tr>`;
        return `<article class="hb-sheet sev-${h.sev}"><div class="hb-sheet-h"><p class="hb-kicker">${pn}.${i + 1} · ${esc(tm("hz_cat", h.cat))} · <span class="hb-sev ${h.sev}">${esc(tm("hz_sev", h.sev))}</span>${h.un ? " · " + esc(h.un) : ""}</p><h3>${esc(x.n)}</h3></div><div class="hb-sheet-b"><table class="hb-kv">${R("mat","hz_mat")}${R("env","hz_env")}${R("hs","hz_hs")}${R("handle","hz_handle")}${R("transport","hz_transport")}${R("dismantle","hz_dismantle")}${R("recycle","hz_recycle")}</table>${cite(h.src)}</div></article>`; }).join("")}</section>`); }
  if (o.check){ pn++; const gx = k => { const g = GUIDES.find(y => y.k === k); return g ? (g[L] || g.en) : {b:[]}; };
    toc.push([pn, t("hb_p3"), [t("check_h"), t("hb_dis_h"), t("hb_pack_h"), t("hb_em_h")]]);
    parts.push(divider(pn, t("hb_p3"), t("hb_p3_i"), []) + `<section class="hb-page hb-checks"><div class="hb-box" style="margin-top:0"><h3>${esc(t("check_h"))}</h3><ul class="hb-check">${CHECKLIST[L].map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
      <div class="hb-box"><h3>${esc(t("hb_dis_h"))}</h3><ul class="hb-check">${gx("dismantle").b.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
      <div class="hb-box"><h3>${esc(t("hb_pack_h"))}</h3><ul class="hb-check">${gx("packing").b.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div></section>
      <section class="hb-page"><div class="hb-box hb-emergency" style="margin-top:0"><h3>${esc(t("hb_em_h"))}</h3>${figure("emergency")}<ol>${gx("emergency").b.map(x => `<li>${esc(x)}</li>`).join("")}</ol><p class="hb-fill">☎ ________________________ &nbsp; ✚ ________________________</p></div></section>`); }
  if (o.gloss){ pn++; toc.push([pn, t("hb_p4"), []]); parts.push(`<section class="hb-page hb-gloss"><h2 class="hb-sec-h">${esc(t("hb_part", pn))}. ${esc(t("hb_p4"))}</h2><p class="hb-small">${esc(t("hb_p4_i"))}</p><dl>${GLOSSARY[L].map(x => `<dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd>`).join("")}</dl></section>`); }
  annexC.forEach(cn => { const c = CONTACTS[cn] || {}, orgs = ORGS[cn] || [], pols = POLICIES.filter(p => p.country === cn); toc.push(["A", t("hb_annex", cn), []]);
    parts.push(`<section class="hb-page hb-annex"><h2 class="hb-sec-h">${esc(t("hb_annex", cn))}</h2><p class="hb-small">${esc(t("hb_contacts_note"))}</p>
      <p class="hb-small">${["verified","partial","referenced"].map(v => `<b>${esc(tm("v_label", v))}</b>: ${esc(tm("v_desc", v))}`).join(" ")}</p>
      ${(c.auth || []).length ? `<h3 style="margin-top:4mm">${esc(t("k_auth"))}</h3><table class="hb-table"><tbody>${c.auth.map(a => `<tr><td style="width:40%"><b>${esc(a.n)}</b><br>${esc(lxx(a.role))}</td><td>${esc(a.addr || "")}${(a.phone || []).length ? "<br>" + a.phone.map(esc).join(" · ") : ""}${(a.email || []).length ? "<br>" + a.email.map(esc).join(", ") : ""}${a.web ? "<br>" + esc(a.web) : ""}</td></tr>`).join("")}</tbody></table>` : ""}
      ${(c.lists || []).map(l => `<h3 style="margin-top:4mm">${esc(t("hb_annex_lists"))}: ${esc(l.t)}</h3><p class="hb-small">${esc(t("k_list_by", l.org, kMonth(l.date)))} · ${esc(l.url)}</p>${l.items.length ? `<table class="hb-table"><thead><tr><th>${esc(t("p_name"))}</th><th>${esc(t("k_addr"))}</th><th>${esc(t("contact"))}</th></tr></thead><tbody>${l.items.map(i => `<tr><td>${esc(i.n)}${i.area ? "<br><span class=\"hb-small\">" + esc(i.area) + "</span>" : ""}</td><td>${esc(i.addr)}${i.city ? ", " + esc(i.city) : ""}</td><td>${(i.email || []).map(esc).join("<br>")}${(i.phone || []).map(esc).join("<br>")}</td></tr>`).join("")}</tbody></table>` : ""}`).join("")}
      ${orgs.length ? `<h3 style="margin-top:4mm">${esc(t("hb_annex_orgs"))}</h3><table class="hb-table"><thead><tr><th>${esc(t("p_name"))}</th><th>${esc(t("r_type_lbl"))}</th><th>${esc(t("contact"))}</th></tr></thead><tbody>${orgs.map(x => `<tr><td><b>${esc(x.n)}</b><br><span class="hb-small">${esc(lxx(x.d))}</span></td><td>${esc(tm("sector", x.sector))}<br><span class="hb-small">${x.roles.map(r => esc(tm("role", r))).join(", ")}</span><br><span class="hb-small"><b>${esc(tm("v_label", x.conf || "referenced"))}</b></span></td><td>${esc(x.addr || "")}${(x.phone || []).length ? "<br>" + x.phone.map(esc).join(" · ") : ""}${(x.email || []).length ? "<br>" + x.email.map(esc).join(", ") : ""}${x.web ? "<br><span class=\"hb-url\">" + esc(x.web) + "</span>" : ""}</td></tr>`).join("")}</tbody></table>` : ""}
      ${PLATFORMS.some(x => x.country === cn) ? `<h3 style="margin-top:4mm">${esc(t("hb_annex_plat"))}</h3><table class="hb-table"><thead><tr><th>${esc(t("p_name"))}</th><th>${esc(t("r_type_lbl"))}</th><th>${esc(t("contact"))}</th></tr></thead><tbody>${PLATFORMS.filter(x => x.country === cn).map(x => `<tr><td><b>${esc(x.n)}</b><br><span class="hb-small">${esc(lxx(x.d))}</span></td><td>${x.kinds.map(k => esc(tm("pkind", k))).join(", ")}<br><span class="hb-small">${esc(tm("pstat", x.status))} · ${esc(tm("v_label", x.conf))}</span></td><td>${x.email ? esc(x.email) + "<br>" : ""}<span class="hb-url">${esc(x.web || ((x.links || [])[0] || [])[1] || "")}</span></td></tr>`).join("")}</tbody></table>` : ""}
      ${pols.length ? `<h3 style="margin-top:4mm">${esc(t("hb_annex_pol"))}</h3><table class="hb-table"><thead><tr><th>${esc(t("lib_doc"))}</th><th>${esc(t("r_type_lbl"))}</th><th>${esc(t("lib_year"))}</th></tr></thead><tbody>${pols.map(p => `<tr><td><b>${esc(p.n)}</b><br><span class="hb-small">${esc(lxx(p.d))}</span></td><td>${esc(tm("ptype", p.type))}<br><span class="hb-small">${esc(tm("pstatus", p.status))} · ${esc(tm("v_label", p.conf || "referenced"))}</span></td><td>${p.year || "—"}</td></tr>`).join("")}</tbody></table>` : ""}
      ${TREATIES[cn] ? `<h3 style="margin-top:4mm">${esc(t("tr_in_country"))}</h3><table class="hb-table"><tbody>${TREATY_KEYS.map(k => { const v = TREATIES[cn][k]; return `<tr><td style="width:38%"><b>${esc(tm("tr_names", k))}</b><br><span class="hb-small">${esc(tm("tr_what", k))}</span></td><td>${esc(tm("tr_st", v[0]))}${v[1] ? " — " + esc(v[1]) : ""}</td></tr>`; }).join("")}</tbody></table>` : ""}
      ${c.steps ? `<h3 style="margin-top:4mm">${esc(t("k_steps"))}</h3><ol>${(c.steps[L] || c.steps.en).map(s => `<li>${esc(s)}</li>`).join("")}</ol>` : ""}
      <p class="hb-small">${esc(t("k_basel"))}: ${esc(BASEL_CC)}</p></section>`);
    [].concat(c.ssrc || [], ...(c.auth || []).map(a => a.src || []), ...(c.lists || []).map(l => l.src || []), ...orgs.map(x => x.src || []), ...pols.map(p => p.src || []), ...PLATFORMS.filter(x => x.country === cn).map(x => x.src || []), ...(TREATIES[cn] ? TREATY_KEYS.map(k => TREATY_SRC[k]) : [])).forEach(refN); });
  if (o.src && refs.length){ toc.push(["", t("hb_src"), []]);
    parts.push(`<section class="hb-page hb-sources"><h2 class="hb-sec-h">${esc(t("hb_src"))}</h2><ol class="hb-refs">${refs.map(id => { const s = SOURCES[id]; return `<li><b>${esc(s.org)}</b>. ${esc(s.t)}.${s.url ? ` <span class="hb-url">${esc(s.url)}</span>` : ` ${esc(t("src_review"))}`}</li>`; }).join("")}</ol></section>`); }
  const tocHtml = one ? "" : `<section class="hb-toc hb-page"><h2>${esc(t("hb_toc"))}</h2><ol class="hb-toclist">${toc.map(x => `<li><span class="hb-tocn">${esc(x[0] === "" ? "" : (typeof x[0] === "number" ? t("hb_part", x[0]) : x[0]))}</span> <b>${esc(x[1])}</b>${x[2].length ? `<ol>${x[2].map(s => `<li>${esc(s)}</li>`).join("")}</ol>` : ""}</li>`).join("")}</ol></section>`;
  const back = one ? "" : `<section class="hb-back hb-page"><h2>${esc(t("hb_about_h"))}</h2><p>${esc(t("hb_about_p"))}</p><p class="hb-end">E-Waste Link · ${esc(t("hb_edition", ed))}</p></section>`;
  return `<div class="hb-doc" lang="${L}">${cover}${tocHtml}${parts.join("")}${back}</div>`;
}
function hbOpts(){ return Object.assign({lessons:true, hazards:true, check:true, gloss:true, src:true, contacts:""}, S.hbOpt || {}); }
function renderHandbook(r){
  const o = hbOpts(), me = myP(); if (S.hbOpt === undefined){ S.hbOpt = Object.assign(o, {contacts: me && COUNTRIES[me.country] ? me.country : ""}); }
  const oo = hbOpts();
  r.innerHTML = `<section class="hb-toolbar noprint" aria-labelledby="hbrH"><h2 id="hbrH" style="font-size:1.5rem">${esc(t("hb_reader_h"))}</h2><p class="muted small" style="margin-top:4px">${esc(t("hb_reader_p"))}</p>
    <div class="row" style="margin-top:10px;align-items:flex-end">${[["lessons","hb_inc_lessons"],["hazards","hb_inc_haz"],["check","hb_inc_check"],["gloss","hb_inc_gloss"],["src","hb_inc_src"]].map(x => `<label class="check"><input type="checkbox" data-hb="${x[0]}"${oo[x[0]] ? " checked" : ""}> ${esc(t(x[1]))}</label>`).join("")}
      <div class="field" style="min-width:200px"><label for="hbAnnex">${esc(t("hb_annex_opt"))}</label><select id="hbAnnex" data-hb="contacts"><option value="">${esc(t("hb_annex_none"))}</option><option value="all"${oo.contacts === "all" ? " selected" : ""}>${esc(t("hb_annex_all"))}</option>${ROGEAP.filter(n => COUNTRIES[n]).map(n => `<option value="${esc(n)}"${oo.contacts === n ? " selected" : ""}>${esc(n)}</option>`).join("")}</select></div></div>
    <div class="row" style="margin-top:10px">${S.downloads ? `<button class="btn" type="button" data-act="hbPdf">${esc(t("hb_pdf"))}</button>` : ""}<button class="btn ${S.downloads ? "ghost" : ""}" type="button" data-act="hbReaderPrint">${esc(t("hb_btn_s"))}</button>${S.downloads ? `<button class="btn ghost" type="button" data-act="hbDlHtml">${esc(t("hb_dl_html"))}</button>` : ""}</div>
    <p class="small muted" style="margin-top:8px">${esc(t("hb_print_tip"))}</p></section>
    <div id="r-hbdoc" class="hb-reader-wrap"></div>`;
  updateHandbook();
}
function updateHandbook(){ const d = $("#r-hbdoc"); if (!d) return; d.innerHTML = hbBuild(hbOpts()); }
function ensureHbCss(){ if (!document.getElementById("hbcss")){ const s = document.createElement("style"); s.id = "hbcss"; s.textContent = HB_CSS; document.head.appendChild(s); } }
const HB_BASE_VARS = `:root{--bg:#F6F8F5;--surface:#FFFFFF;--surface2:#EEF3ED;--ink:#17231D;--muted:#52635A;--line:#D4DFD6;--pcb:#1B5E42;--pcb-hover:#144932;--on-pcb:#FFFFFF;--pcb-soft:#E2F0E8;--amber:#F2B705;--danger:#B83227;--danger-soft:#FBE9E7;--font:"Source Sans 3",system-ui,-apple-system,sans-serif;--display:"Outfit",system-ui,-apple-system,sans-serif}*,*::before,*::after{box-sizing:border-box}body{font-family:var(--font);color:var(--ink);line-height:1.55}`;
function hbStandalone(o){ ensureHbCss(); const css = HB_BASE_VARS + "\n" + HB_CSS;
  return `<!doctype html><html lang="${S.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(t("hb_title"))} · E-Waste Link</title><style>${css}\nbody.hb-standalone{background:#e9ece8;margin:0;padding:18px 10px}body.hb-standalone::before{display:none}@media print{body.hb-standalone{background:#fff;padding:0}}</style></head><body class="hb-standalone">${hbBuild(o)}</body></html>`; }
async function hbDownloadHtml(){ if (!S.downloads){ toast(t("export_fail"), true); return; }
  try { await S.downloads.save({filename: "e-waste-handbook-" + S.lang + ".html", data: hbStandalone(hbOpts())}); } catch(e){ if (!e || e.code !== "declined") toast(t("export_fail"), true); } }
function orgsCsv(list){ return csv([["country","name","sector","roles","description","address","phones","emails","website","sources","verification"]].concat(list.map(o => [o.country, o.n, tm("sector", o.sector), o.roles.map(r => tm("role", r)).join("; "), lxx(o.d), o.addr, (o.phone || []).join("; "), (o.email || []).join("; "), o.web, (o.src || []).map(id => SOURCES[id] ? SOURCES[id].url : "").filter(Boolean).join(" "), tm("v_label", o.conf)]))); }
function polCsv(list){ return csv([["country","instrument","type","topic","year","status","description","document","sources","verification"]].concat(list.map(p => [p.country, p.n, tm("ptype", p.type), tm("ptopic", p.topic), p.year, tm("pstatus", p.status), lxx(p.d), p.url, (p.src || []).map(id => SOURCES[id] ? SOURCES[id].url : "").filter(Boolean).join(" "), tm("v_label", p.conf)]))); }


/* ================= v11: discussion board ================= */
const FDEF = {items:[], replies:[], liked:[]};
const fKey = (o, id) => "f:" + o + "|" + id, rKey = (o, id) => "r:" + o + "|" + id;
const isLocked = k => (S.mod.locked || []).indexOf(k) >= 0;
function topicVisible(tp){ return tp && (!isHidden(tp.key) || tp.owner === S.uid || S.isAdmin) && !isSus(tp.owner) && !isBlocked(tp.owner); }
function repliesOf(tk){ return S.freplies.filter(r => r.t === tk && !isSus(r.by) && !isBlocked(r.by) && (!isHidden(r.key) || r.by === S.uid || S.isAdmin)).sort((a, b) => a.at - b.at); }
function lastAct(tp){ const rs = repliesOf(tp.key); return Math.max(tp.updatedAt || tp.at, rs.length ? rs[rs.length - 1].at : 0); }
function newRepliesFor(tp){ const seen = (S.prefs.fseen || {})[hash(tp.key)] || 0; return repliesOf(tp.key).filter(r => r.by !== S.uid && r.at > seen).length; }
function forumNewCount(){ if (!S.uid) return 0; return (S.prefs.follow || []).map(k => S.topics.find(x => x.key === k)).filter(topicVisible).reduce((a, tp) => a + (newRepliesFor(tp) ? 1 : 0), 0); }
function forumDoc(d){ ["items","replies","liked"].forEach(k => { if (!Array.isArray(d[k])) d[k] = []; }); return d; }
function forumMutate(fn){ return mutate(myPath("forum"), FDEF, d => { forumDoc(d); fn(d); fitItems(d, "replies", 180000); fitItems(d, "items", 220000); }); }
function followTopic(k, on){ return patchPrefs(d => { d.follow = (d.follow || []).filter(x => x !== k); if (on) d.follow.unshift(k); d.follow = d.follow.slice(0, 200); }); }
function markTopicSeen(tp){ const h = hash(tp.key), now = Date.now(); if (((S.prefs.fseen || {})[h] || 0) >= lastAct(tp)) return; S.prefs.fseen = S.prefs.fseen || {}; S.prefs.fseen[h] = now;
  deb("fseen", () => { if (canAct()) patchPrefs(d => { d.fseen = d.fseen && typeof d.fseen === "object" ? d.fseen : {}; d.fseen[h] = now; const ks = Object.keys(d.fseen); if (ks.length > 300) ks.sort((a, b) => d.fseen[a] - d.fseen[b]).slice(0, ks.length - 300).forEach(k => delete d.fseen[k]); }).catch(() => {}); }, 600); }
function linkCount(s){ return (String(s || "").match(/https?:\/\/|www\./gi) || []).length; }
function renderForum(r){
  if (S.foOpen){ const tp = S.topics.find(x => x.key === S.foOpen); if (tp && topicVisible(tp)){ renderTopic(r, tp); return; }
    if (S._foJust === S.foOpen && Date.now() - (S._foJustAt || 0) < 15000){ r.innerHTML = '<div class="feed"><div class="skel"></div><div class="skel"></div></div>'; return; } S.foOpen = null; }
  const f = S.foF, cs = ROGEAP.filter(n => COUNTRIES[n]);
  r.innerHTML = `<section aria-labelledby="foH"><div class="row between" style="align-items:flex-end;margin-bottom:10px"><div><h2 id="foH" style="font-size:1.4rem">${esc(t("fo_h"))}</h2><p class="muted small" style="margin-top:4px">${esc(t("fo_p"))}</p></div>${canAct() ? `<button class="btn" type="button" data-act="foNew">${I.plus(18)}<span>${esc(t("fo_new"))}</span></button>` : !S.uid ? `<button class="btn ghost sm" type="button" data-act="signIn">${esc(authTxt("signin_act"))}</button>` : ""}</div>
    <details class="fo-rules"><summary>${esc(t("fo_rules_h"))}</summary><ul>${t("fo_rules").map(x => `<li>${esc(x)}</li>`).join("")}</ul></details>
    <div class="seg" role="group" aria-label="${esc(t("filters"))}" id="foChips" style="margin:10px 0">${["all","unanswered","solved","following","mine"].filter(x => S.uid || (x !== "following" && x !== "mine")).map(x => `<button class="chip" type="button" data-act="foF" data-v="${x}" aria-pressed="${f.f === x}">${esc(tm("fo_f", x))}</button>`).join("")}</div>
    <div class="filters" style="margin:0 0 12px">
      <div class="field wide"><label for="foq">${esc(t("search"))}</label><input type="search" id="foq" value="${esc(f.q)}" autocomplete="off"></div>
      <div class="field"><label for="foCat">${esc(t("fo_cat"))}</label><select id="foCat" data-fo="cat"><option value="all">${esc(t("fo_any_cat"))}</option>${FORUM_CATS.map(c => `<option value="${c}"${f.cat===c?" selected":""}>${esc(tm("fo_cats", c))}</option>`).join("")}</select></div>
      <div class="field"><label for="foCo">${esc(t("f_country"))}</label><select id="foCo" data-fo="country"><option value="all">${esc(t("fo_any_country"))}</option>${cs.map(c => `<option value="${esc(c)}"${f.country===c?" selected":""}>${esc(c)}</option>`).join("")}</select></div>
      <div class="field"><label for="foSort">${esc(t("fo_sort_l"))}</label><select id="foSort" data-fo="sort">${["activity","new","replies"].map(c => `<option value="${c}"${f.sort===c?" selected":""}>${esc(tm("fo_sort", c))}</option>`).join("")}</select></div></div>
    <div id="r-folist" aria-live="polite"></div></section>`;
  updateForum();
}
function forumFiltered(){ const f = S.foF, q = f.q.trim().toLowerCase(), fol = S.prefs.follow || [];
  let list = S.topics.filter(topicVisible).filter(tp => (f.cat === "all" || tp.cat === f.cat) && (f.country === "all" || tp.country === f.country)
    && (f.f === "all" || (f.f === "unanswered" && !repliesOf(tp.key).length) || (f.f === "solved" && tp.sol) || (f.f === "following" && fol.indexOf(tp.key) >= 0) || (f.f === "mine" && tp.owner === S.uid))
    && (!q || [tp.title, tp.body, nameOf(tp.owner)].join(" ").toLowerCase().indexOf(q) >= 0));
  const cmp = f.sort === "new" ? (a, b) => b.at - a.at : f.sort === "replies" ? (a, b) => repliesOf(b.key).length - repliesOf(a.key).length || lastAct(b) - lastAct(a) : (a, b) => lastAct(b) - lastAct(a);
  return list.sort(cmp); }
function updateForum(){
  $$("#foChips .chip").forEach(c => c.setAttribute("aria-pressed", String(c.dataset.v === S.foF.f)));
  const r = $("#r-folist"); if (!r) return;
  if (!S.loaded.forum){ r.innerHTML = `<div class="feed">${'<div class="skel"></div>'.repeat(3)}</div>`; return; }
  const list = forumFiltered(), f = S.foF, hasF = !!(f.q.trim() || f.cat !== "all" || f.country !== "all" || f.f !== "all");
  if (!list.length){ r.innerHTML = `<div class="empty"><p class="muted">${esc(S.topics.length ? t("fo_none_match") : t("fo_none"))}</p><div class="row" style="justify-content:center">${hasF ? `<button class="btn ghost sm" type="button" data-act="clearFoF">${esc(t("clear"))}</button>` : ""}${canAct() ? `<button class="btn" type="button" data-act="foNew">${esc(t("fo_new"))}</button>` : ""}</div></div>`; return; }
  r.innerHTML = `<div class="resultbar"><span class="muted small">${esc(t("fo_n", list.length))}</span>${hasF ? `<button class="linkbtn small" type="button" data-act="clearFoF">${esc(t("clear"))}</button>` : ""}</div><ul class="folist">${list.slice(0, 100).map(tp => { const n = repliesOf(tp.key).length, nn = newRepliesFor(tp), fol = (S.prefs.follow || []).indexOf(tp.key) >= 0;
    return `<li><button class="fotopic" type="button" data-act="foOpen" data-k="${esc(tp.key)}"><span class="fo-count${n ? "" : " zero"}" aria-hidden="true"><b>${n}</b><span>${esc(t("fo_replies", n).replace(/^\d+\s*/, ""))}</span></span>
      <span class="grow"><span class="item-title">${esc(tp.title)}</span><span class="meta"><span class="tag grey">${esc(tm("fo_cats", tp.cat))}</span>${tp.sol ? `<span class="tag ok">✓ ${esc(t("fo_solved"))}</span>` : ""}${isLocked(tp.key) ? `<span class="tag bad">${esc(t("fo_locked"))}</span>` : ""}${isHidden(tp.key) ? `<span class="tag bad">${esc(t("fo_hidden"))}</span>` : ""}${tp.country ? `<span>${esc(tp.country)}</span>` : ""}<span>${esc(nameOf(tp.owner))}${isVer(tp.owner) ? " " + VER() : ""}</span><span>${esc(t("fo_last", ago(lastAct(tp))))}</span>${fol ? `<span>★ ${esc(t("fo_following"))}</span>` : ""}${nn ? `<span class="tag new">${esc(t("fo_new_replies", nn))}</span>` : ""}</span></span></button></li>`; }).join("")}</ul>`;
}
function renderTopic(r, tp){
  const mine = tp.owner === S.uid, locked = isLocked(tp.key), closed = !!tp.closed, rs = repliesOf(tp.key), fol = (S.prefs.follow || []).indexOf(tp.key) >= 0, K = esc(tp.key);
  r.innerHTML = `<article class="fothread" aria-labelledby="foT"><button class="linkbtn" type="button" data-act="foBack">‹ ${esc(t("fo_back"))}</button>
    <header style="margin-top:10px"><div class="meta"><span class="tag grey">${esc(tm("fo_cats", tp.cat))}</span>${tp.country ? `<span>${esc(tp.country)}</span>` : ""}${tp.sol ? `<span class="tag ok">✓ ${esc(t("fo_solved"))}</span>` : ""}${locked ? `<span class="tag bad">${esc(t("fo_locked"))}</span>` : ""}${closed ? `<span class="tag grey">${esc(t("fo_closed"))}</span>` : ""}${isHidden(tp.key) ? `<span class="tag bad">${esc(t("fo_hidden"))}</span>` : ""}</div>
      <h2 id="foT" tabindex="-1" style="font-size:1.5rem;margin-top:6px">${esc(tp.title)}</h2>
      <p class="small muted" style="margin-top:4px">${esc(t("fo_by"))} <button class="linkbtn" type="button" data-act="profile" data-u="${esc(tp.owner)}">${esc(nameOf(tp.owner))}</button> ${isVer(tp.owner) ? VER() : ""} · ${esc(ago(tp.at))}</p></header>
    <div class="fobody">${esc(tp.body).replace(/\n/g, "<br>")}</div>
    <div class="row" style="margin-top:10px">${S.uid && S.db ? `<button class="btn ghost sm" type="button" data-act="foFollow" data-k="${K}" aria-pressed="${fol}">${fol ? "★ " + esc(t("fo_following")) : "☆ " + esc(t("fo_follow"))}</button>` : ""}
      <button class="btn ghost sm" type="button" data-act="shareLink" data-u="${esc(ART_URL + "#t-" + tp.id)}" data-v="${esc(tp.title)}">${esc(t("share"))}</button>
      ${mine && !locked ? `<button class="btn ghost sm" type="button" data-act="foCloseT" data-k="${K}">${esc(closed ? t("fo_reopen") : t("fo_close"))}</button><button class="btn danger sm" type="button" data-act="foDelT" data-k="${K}">${esc(t("del"))}</button>` : ""}
      ${!mine && canAct() ? `<button class="btn ghost sm" type="button" data-act="report" data-type="topic" data-k="${K}" data-u="${esc(tp.owner)}">${esc(t("report"))}</button>` : ""}
      ${S.isAdmin ? `<button class="btn ghost sm" type="button" data-act="foLock" data-k="${K}">${esc(locked ? t("fo_unlock") : t("fo_lock"))}</button><button class="btn ghost sm" type="button" data-act="modHide" data-k="${K}">${esc(isHidden(tp.key) ? t("a_unhide") : t("a_hide"))}</button>` : ""}</div>
    <h3 style="margin-top:22px">${esc(t("fo_replies", rs.length))}</h3>
    ${rs.length ? `<ol class="foreplies">${rs.map(rp => { const sol = tp.sol === rp.key, mineR = rp.by === S.uid, liked = S.myFLiked.indexOf(rp.key) >= 0, n = S.flikes[rp.key] || 0, RK = esc(rp.key);
      return `<li class="foreply${sol ? " sol" : ""}" id="rp-${esc(rp.id)}">${sol ? `<p class="tag ok" style="margin-bottom:6px">✓ ${esc(t("fo_solution"))}</p>` : ""}<div class="row between"><b><button class="linkbtn" type="button" data-act="profile" data-u="${esc(rp.by)}" style="text-decoration:none;color:var(--ink)">${esc(nameOf(rp.by))}</button> ${isVer(rp.by) ? VER() : ""}</b><span class="muted tiny">${esc(ago(rp.at))}</span></div>
        <div class="fobody small" style="margin-top:4px">${esc(rp.body).replace(/\n/g, "<br>")}</div>${isHidden(rp.key) ? `<p class="tag bad">${esc(t("fo_hidden"))}</p>` : ""}
        <div class="row" style="margin-top:6px">${canAct() && !mineR ? `<button class="btn ghost sm" type="button" data-act="foLike" data-k="${RK}" aria-pressed="${liked}">${I.star(14, liked)}<span>${esc(t("fo_helpful"))}${n ? " · " + n : ""}</span></button>` : n ? `<span class="muted small">${esc(t("fo_helpful"))} · ${n}</span>` : ""}
          ${mine && !locked ? `<button class="btn ghost sm" type="button" data-act="foSol" data-k="${RK}" data-t="${K}">${esc(sol ? t("fo_unmark_sol") : t("fo_mark_sol"))}</button>` : ""}
          ${mineR ? `<button class="btn danger sm" type="button" data-act="foDelR" data-k="${esc(rp.id)}">${esc(t("del"))}</button>` : canAct() ? `<button class="btn ghost sm" type="button" data-act="report" data-type="reply" data-k="${RK}" data-u="${esc(rp.by)}">${esc(t("report"))}</button>` : ""}
          ${S.isAdmin && !mineR ? `<button class="btn ghost sm" type="button" data-act="modHide" data-k="${RK}">${esc(isHidden(rp.key) ? t("a_unhide") : t("a_hide"))}</button>` : ""}</div></li>`; }).join("")}</ol>` : `<p class="muted">${esc(t("fo_none_replies"))}</p>`}
    <div class="foreplybox">${locked || closed ? `<p class="banner warn small">${esc(locked ? t("fo_read_only") : t("fo_closed"))}</p>` : canAct() && myP() ? `<label class="lab" for="foR">${esc(t("fo_post_reply"))}</label><textarea id="foR" maxlength="3000" placeholder="${esc(t("fo_reply_ph"))}">${esc(S.replyDraft || "")}</textarea><span class="err" id="e-foR" role="alert"></span><div class="row" style="margin-top:8px"><button class="btn" type="button" data-act="foReply" data-k="${K}" id="foRGo">${esc(t("fo_post_reply"))}</button></div>` : canAct() ? `<div class="banner"><div class="grow small">${esc(t("need_profile_p"))}</div><button class="btn sm" type="button" data-act="goProfile">${esc(t("go_profile"))}</button></div>` : `<div class="banner"><div class="grow small">${esc(t("fo_login"))}</div>${!S.uid ? `<button class="btn sm" type="button" data-act="signIn">${esc(authTxt("signin_s"))}</button>` : ""}</div>`}</div>
  </article>`;
  markTopicSeen(tp);
  const h = $("#foT"); if (h && S._foFocus){ S._foFocus = false; try { h.focus({preventScroll:true}); } catch(e){} }
}
function discussionFormHtml(f){
  const fld = (id, label, inner, req, full) => `<div class="field${full ? " full" : ""}"><label for="${id}">${esc(label)}${req ? ` <span class="req" aria-hidden="true">*</span>` : ""}</label>${inner}<span class="err" id="e-${id}" role="alert"></span></div>`;
  return `${fld("fTitle", t("fo_title"), `<input type="text" id="fTitle" data-k="title" maxlength="140" value="${esc(f.title)}" placeholder="${esc(t("fo_title_ph"))}" aria-describedby="e-fTitle">`, true, true)}
    ${fld("fFcat", t("fo_cat"), `<select id="fFcat" data-k="fcat">${FORUM_CATS.map(c => `<option value="${c}"${f.fcat===c?" selected":""}>${esc(tm("fo_cats", c))}</option>`).join("")}</select>`)}
    ${fld("fFco", t("fo_country"), `<select id="fFco" data-k="fcountry"><option value="">—</option>${ROGEAP.filter(n => COUNTRIES[n]).map(n => `<option value="${esc(n)}"${f.fcountry===n?" selected":""}>${esc(n)}</option>`).join("")}</select>`)}
    ${fld("fDesc", t("fo_body"), `<textarea id="fDesc" data-k="description" maxlength="3000" placeholder="${esc(t("fo_body_ph"))}" aria-describedby="e-fDesc">${esc(f.description)}</textarea><span class="hint" id="cnt-fDesc">${t("chars", f.description.length, 3000)}</span>`, true, true)}
    <div class="full"><details class="fo-rules" open><summary>${esc(t("fo_rules_h"))}</summary><ul>${t("fo_rules").map(x => `<li>${esc(x)}</li>`).join("")}</ul></details>${linkCount(f.description) > 2 ? `<p class="banner warn small">${esc(t("fo_links_warn"))}</p>` : ""}</div>
    <div class="full row"><button class="btn" type="button" data-act="foSubmit" id="pGo">${esc(t("fo_new"))}</button><span id="pStatus" class="small muted" role="status"></span></div>`;
}
async function submitDiscussion(){
  const f = S.form; if (!f || !canAct()) return;
  const e = {}, title = f.title.trim(), body = f.description.trim();
  if (title.length < 10 || title.length > 140) e.fTitle = t("fo_title_err"); if (body.length < 20) e.fDesc = t("fo_body_err");
  if (!showErrors(e, ["fTitle","fDesc"])) return;
  const today = S.topics.filter(x => x.owner === S.uid && Date.now() - x.at < DAY).length; if (today >= 5){ toast(t("fo_limit"), true); return; }
  const btn = $("#pGo"); btn.disabled = true;
  const item = {id: rid(), title: title.slice(0, 140), body: body.slice(0, 3000), cat: f.fcat || "other", country: f.fcountry || "", at: Date.now(), updatedAt: Date.now()};
  try { await forumMutate(d => { d.items.push(item); d.items = d.items.slice(-100); }); const k = fKey(S.uid, item.id); followTopic(k, true).catch(() => {});
    S.form = null; LS.del("draft"); toast(t("fo_published")); S.mode = "forum"; S.foOpen = k; S._foJust = k; S._foJustAt = Date.now(); S._foFocus = true; go("market"); }
  catch(err){ btn.disabled = false; fail(err); }
}
async function postReply(tk){
  const ta = $("#foR"); if (!ta) return; const body = ta.value.trim(); if (body.length < 2){ ta.focus(); return; }
  if (isLocked(tk)) return; const btn = $("#foRGo"); btn.disabled = true;
  const rp = {id: rid(), t: tk, body: body.slice(0, 3000), at: Date.now()};
  try { await forumMutate(d => { d.replies.push(rp); d.replies = d.replies.slice(-300); }); S.replyDraft = ""; if ((S.prefs.follow || []).indexOf(tk) < 0) followTopic(tk, true).catch(() => {}); toast(t("fo_replied")); }
  catch(err){ btn.disabled = false; fail(err); }
}
/* ================= v11: messaging ================= */
const MSG_MAX = 2000;
function msgSummary(k, d){ if (k === "offer") return t("of_card") + ": " + fmtNum(d.amount) + " " + (d.currency || ""); if (k === "pickup") return t("pk_card") + ": " + [d.date, d.time, d.place].filter(Boolean).join(" · ");
  if (k === "photo") return "📷 " + t("ph_card"); if (k === "contact") return t("ct_card"); if (k === "resp") return d.of === "offer" ? (d.ok ? t("of_accepted") : t("of_declined")) : (d.ok ? t("pk_confirmed") : t("pk_declined")); return ""; }
async function sendRich(k, d, text){
  if (!S.thread || !canAct() || S.sending || isBlocked(S.thread.other) || S.thread.other === S.uid || !S.profiles[S.thread.other]) return false;
  S.sending = true; const btn = $("#sendBtn"); if (btn) btn.disabled = true;
  try {
    await bridge.db.sendDirectMessage({ toUid: S.thread.other, lk: S.thread.lk || "", text: String(text || msgSummary(k, d || {})).slice(0, MSG_MAX), k: k || "", d: d || undefined });
    const rm = $("#r-msgs"); if (rm) rm.dataset.init = ""; S.mtool = null; renderMTools(); S.sending = false; if (btn) btn.disabled = false; return true;
  }
  catch(e){ toast(t("msg_fail"), true); S.sending = false; if (btn) btn.disabled = false; return false; }
}
function respFor(cur, id){ return cur.msgs.find(x => x.k === "resp" && x.d && x.d.ref === id); }
function bubbleHtml(m, cur, seen){
  const me = m.from === S.uid; let body;
  if (m.del) body = `<i class="muted">${esc(t("msg_deleted"))}</i>`;
  else if (m.k === "offer" || m.k === "pickup"){ const r = respFor(cur, m.id), d = m.d || {};
    body = `<div class="mcard"><b>${esc(m.k === "offer" ? t("of_card") : t("pk_card"))}</b>${m.k === "offer" ? `<div class="mcard-big">${esc(fmtNum(d.amount))} ${esc(d.currency || "")}</div>` : `<div>${esc([d.date ? fmtDate(new Date(d.date + "T12:00:00"), {weekday:"short", day:"numeric", month:"short"}) : "", d.time].filter(Boolean).join(" · "))}</div>${d.place ? `<div class="small">${esc(d.place)}</div>` : ""}`}
      ${r ? `<div class="tag ${r.d.ok ? "ok" : "grey"}" style="margin-top:6px">${esc(msgSummary("resp", r.d))}</div>` : !me && canAct() ? `<div class="row" style="margin-top:8px"><button class="btn sm" type="button" data-act="mResp" data-k="${esc(m.id)}" data-v="1" data-o="${m.k}">${esc(m.k === "offer" ? t("of_accept") : t("pk_accept"))}</button><button class="btn ghost sm" type="button" data-act="mResp" data-k="${esc(m.id)}" data-v="0" data-o="${m.k}">${esc(m.k === "offer" ? t("of_decline") : t("pk_decline"))}</button></div>` : ""}</div>${m.text && m.text !== msgSummary(m.k, d) ? `<div style="margin-top:4px">${esc(m.text)}</div>` : ""}`; }
  else if (m.k === "photo" && m.d && m.d.a) body = S.lite ? `<span>📷 ${esc(t("ph_card"))}</span>` : `<a href="${blob(m.d.a)}" data-media-id="${esc(m.d.a)}" target="_blank" rel="noopener"><img class="mphoto" src="${blob(m.d.a)}" data-media-id="${esc(m.d.a)}" alt="${esc(t("ph_card"))}" loading="lazy"></a>`;
  else if (m.k === "contact" && m.d){ const d = m.d; body = `<div class="mcard"><b>${esc(t("ct_card"))}</b>${d.p ? `<div><a href="${esc(telHref(d.p))}">${esc(d.p)}</a></div>` : ""}${d.w && waHref(d.w) ? `<div><a href="${esc(waHref(d.w))}" target="_blank" rel="noopener noreferrer">WhatsApp ${esc(d.w)}</a></div>` : ""}${d.e ? `<div><a href="mailto:${esc(d.e)}">${esc(d.e)}</a></div>` : ""}</div>`; }
  else if (m.k === "resp") body = `<i>${esc(msgSummary("resp", m.d || {}))}</i>`;
  else body = esc(m.text);
  return `<div class="bub${me ? " me" : ""}${m.k ? " rich" : ""}">${body}<time datetime="${new Date(m.at).toISOString()}">${esc(fmtTime(m.at))}${me && seen ? " · " + esc(t("seen")) : ""}</time>${me && !m.del ? `<button class="mdel" type="button" data-act="mDel" data-k="${esc(m.id)}" aria-label="${esc(t("msg_del"))}">×</button>` : ""}</div>`;
}
function renderMTools(){ const r = $("#r-mtools"); if (!r || !S.thread) return; const tool = S.mtool, me = myP() || {}, l = S.thread.lk ? findL(S.thread.lk) : null;
  const bar = `<div class="mtools" role="toolbar" aria-label="${esc(t("msg_tools"))}">${[["templates","mt_templates"],["offer","mt_offer"],["pickup","mt_pickup"],["photo","mt_photo"],["contact","mt_contact"]].filter(x => x[0] !== "photo" || S.assets).map(x => `<button class="chip" type="button" data-act="mTool" data-v="${x[0]}" aria-pressed="${tool === x[0]}">${esc(t(x[1]))}</button>`).join("")}</div>`;
  let panel = "";
  if (tool === "templates") panel = `<div class="seg qr" role="group" aria-label="${esc(t("mt_templates"))}">${QR_ALL.map(k => `<button class="chip" type="button" data-act="qr" data-v="${k}">${esc(qrText(k))}</button>`).join("")}</div>`;
  if (tool === "offer") panel = `<div class="mpanel"><div class="inline"><label class="sr" for="mOfA">${esc(t("of_amount"))}</label><input type="text" id="mOfA" inputmode="decimal" placeholder="${esc(t("of_amount"))}" value="${l && l.price ? esc(l.price) : ""}"><label class="sr" for="mOfC">${esc(t("f_cur"))}</label><select id="mOfC">${CURRENCIES.map(c => `<option${(l && l.currency === c) || (!l && guessCurrency(me.country) === c) ? " selected" : ""}>${c}</option>`).join("")}</select></div><span class="err" id="e-mOfA" role="alert"></span><div class="row" style="margin-top:6px"><button class="btn sm" type="button" data-act="mSendOffer">${esc(t("mt_send"))}</button><button class="btn ghost sm" type="button" data-act="mTool" data-v="">${esc(t("mt_cancel"))}</button></div></div>`;
  if (tool === "pickup") panel = `<div class="mpanel"><div class="row"><div class="field"><label for="mPkD">${esc(t("pk_date"))}</label><input type="date" id="mPkD" min="${todayStr()}"></div><div class="field"><label for="mPkT">${esc(t("pk_time"))}</label><input type="time" id="mPkT"></div></div><div class="field" style="margin-top:6px"><label for="mPkP">${esc(t("pk_place"))}</label><input type="text" id="mPkP" maxlength="160" value="${esc(me.city || "")}"></div><span class="err" id="e-mPkD" role="alert"></span><div class="row" style="margin-top:6px"><button class="btn sm" type="button" data-act="mSendPickup">${esc(t("mt_send"))}</button><button class="btn ghost sm" type="button" data-act="mTool" data-v="">${esc(t("mt_cancel"))}</button></div></div>`;
  if (tool === "photo") panel = `<div class="mpanel"><label class="lab" for="mPhoto">${esc(t("mt_photo"))}</label><input type="file" id="mPhoto" accept="image/*"><p class="hint" id="mPhStatus" role="status"></p></div>`;
  if (tool === "contact") panel = `<div class="mpanel">${me.phone || me.whatsapp || me.email ? `<p class="small">${esc([me.phone, me.whatsapp, me.email].filter(Boolean).join(" · "))}</p><div class="row" style="margin-top:6px"><button class="btn sm" type="button" data-act="mSendContact">${esc(t("mt_send"))}</button><button class="btn ghost sm" type="button" data-act="mTool" data-v="">${esc(t("mt_cancel"))}</button></div>` : `<p class="small">${esc(t("ct_none"))}</p>`}</div>`;
  r.innerHTML = bar + panel; }
function threadFilter(list, cur){ const f = S.thF || "all", q = String(S.thQ || "").toLowerCase().trim(), arch = S.prefs.archived || [];
  return list.filter(th => (cur && cur.key === th.key) || ((f === "archived" ? arch.indexOf(th.hk) >= 0 : arch.indexOf(th.hk) < 0) && (f !== "unread" || th.unread) && (!q || [nameOf(th.other), th.lk ? (findL(th.lk) || {}).title : "", th.msgs.map(m => m.text).join(" ")].join(" ").toLowerCase().indexOf(q) >= 0))); }
/* ================= v11: professional PDF handbook (jsPDF) ================= */
function loadJsPDF(){ return Promise.resolve({ jsPDF: bridge.jsPDF }); }
const CP1252_X = "€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ";
function pdfSafe(s){ s = String(s == null ? "" : s).replace(/[₂]/g, "2").replace(/≈/g, "~").replace(/[→⟶]/g, "->").replace(/[←]/g, "<-").replace(/[✓✔]/g, "").replace(/[★☆]/g, "*").replace(/[◐△●○■□◆]/g, "").replace(/[☎]/g, "Tel.").replace(/[✚]/g, "+").replace(/[\u202f\u2009]/g, " ").replace(/[‐‑‒]/g, "-");
  let o = ""; for (const ch of s){ const c = ch.codePointAt(0); o += (c >= 32 && c <= 126) || (c >= 160 && c <= 255) || CP1252_X.indexOf(ch) >= 0 || c === 10 ? ch : (c === 9 ? " " : ""); } return o.replace(/ {2,}/g, " "); }
const PC = {green:[30,91,68], amber:[242,183,5], amberInk:[107,80,0], red:[179,38,30], ink:[23,35,29], muted:[85,100,91], white:[255,255,255], sGreen:[227,239,232], sAmber:[251,239,196], sRed:[251,228,226], line:[213,221,215], sBlue:[225,234,244], blue:[47,93,138], zebra:[245,248,246]};
function figRows(id){ const fl = k => dx(k).map((s, i) => (i + 1) + ". " + s[0] + ": " + s[1]);
  switch(id){ case "cycle": return [dx("cycle_t"), fl("cycle")]; case "chain": return [dx("chain_t"), fl("chain")]; case "shs": return [dx("shs_t"), fl("shs")]; case "workshop": return [dx("ws_t"), fl("ws")];
    case "dismantle": return [dx("dis_t"), fl("dis")]; case "lamp": return [dx("lamp_t"), fl("lamp")]; case "consent": return [dx("consent_t"), fl("consent")]; case "custody": return [dx("custody_t"), fl("custody")];
    case "epr": return [dx("epr_t"), [dx("epr_money") + ": " + dx("epr_m").map(x => x[0]).join(" -> "), dx("epr_goods") + ": " + dx("epr_g").map(x => x[0]).join(" -> "), dx("epr_reg")]];
    case "triage": return [dx("triage_t"), [dx("triage_q1"), dx("yes") + ": " + dx("triage_r1"), dx("no") + " -> " + dx("triage_q2"), dx("triage_lead") + ": " + dx("triage_r_lead"), dx("triage_li") + ": " + dx("triage_r_li"), dx("triage_unk") + ": " + dx("triage_r_unk")]];
    case "emergency": return [dx("em_t"), [dx("em_q"), dx("em_fire") + ": " + dx("em_r_fire"), dx("em_spill") + ": " + dx("em_r_spill"), dx("em_exp") + ": " + dx("em_r_exp"), dx("em_after")]];
    case "grading": return [dx("grade_t"), [dx("grade_q1") + " " + dx("yes") + " -> " + dx("grade_q2") + " " + dx("yes") + ": " + dx("grade_a") + "; " + dx("no") + ": " + dx("grade_b"), dx("grade_q1") + " " + dx("no") + " -> " + dx("grade_q3") + " " + dx("yes") + ": " + dx("grade_c") + "; " + dx("no") + ": " + dx("grade_p")]]; }
  return null; }
function buildPdf(jsPDF, o){
  const L = S.lang, doc = new jsPDF({unit:"mm", format:"a4"}), me = myP(), ed = fmtDate(Date.now(), {month:"long", year:"numeric"});
  const P = {W:210, H:297, L:18, R:18, T:20, B:20, y:20, sec:"", pageSec:{}, toc:[], skip:{}};
  P.cw = P.W - P.L - P.R;
  const lh = sz => sz * 0.3528 * 1.42;
  const font = (sz, st, col) => { doc.setFont("helvetica", st || "normal"); doc.setFontSize(sz); doc.setTextColor.apply(doc, col || PC.ink); };
  const split = (s, w) => doc.splitTextToSize(pdfSafe(s), w);
  const np = () => { doc.addPage(); P.y = P.T + 4; P.pageSec[doc.getNumberOfPages()] = P.sec; };
  const need = h => { if (P.y + h > P.H - P.B) np(); };
  const txt = (s, x, y, opt) => doc.text(s, x, y, Object.assign({baseline:"top"}, opt || {}));
  const para = (s, op) => { op = op || {}; const sz = op.size || 10.5, x = P.L + (op.indent || 0); font(sz, op.style, op.col); split(s, P.cw - (op.indent || 0)).forEach(l => { need(lh(sz)); font(sz, op.style, op.col); txt(l, x, P.y); P.y += lh(sz); }); P.y += op.gap == null ? 2 : op.gap; };
  const head = (s, sz, col, gap) => { need(lh(sz) + 10); font(sz, "bold", col || PC.green); split(s, P.cw).forEach(l => { txt(l, P.L, P.y); P.y += sz * 0.3528 * 1.25; }); P.y += gap == null ? 2.5 : gap; };
  const marker = (kind, i, x, y, sz, col) => { const c = col || PC.green; if (kind === "dot"){ doc.setFillColor.apply(doc, c); doc.circle(x + 1.4, y + lh(sz) / 2 - 0.4, 0.75, "F"); } else if (kind === "num"){ font(sz, "bold", c); txt((i + 1) + ".", x, y); } else if (kind === "box"){ doc.setDrawColor.apply(doc, c); doc.setLineWidth(0.35); doc.rect(x, y + 0.6, 3, 3, "S"); } else if (kind === "x"){ font(sz, "bold", PC.red); txt("x", x + 0.4, y); } };
  const box = (title, items, op) => { op = op || {}; const sz = op.size || 10, pad = 3.5, ind = op.marker ? 6 : 0, iw = P.cw - pad * 2 - 3 - ind, rows = [];
    if (title){ font(10.5, "bold"); split(title, P.cw - pad * 2 - 3).forEach(l => rows.push({k:"t", h:5.6, s:l})); rows.push({k:"g", h:1}); }
    items.forEach((it, i) => { font(op.bold ? 10 : sz, "normal"); split(it, iw).forEach((l, j) => rows.push({k:"l", h:lh(sz), s:l, first:j === 0, i})); rows.push({k:"g", h:0.9}); });
    let idx = 0, guard = 0;
    while (idx < rows.length && guard++ < 500){ const avail = P.H - P.B - P.y - pad * 2; if (avail < lh(sz) * 2.2){ np(); continue; }
      let h = 0, n = 0; while (idx + n < rows.length && h + rows[idx + n].h <= avail){ h += rows[idx + n].h; n++; } if (!n){ np(); continue; }
      doc.setFillColor.apply(doc, op.fill || PC.sGreen); doc.rect(P.L, P.y, P.cw, h + pad * 2, "F"); doc.setFillColor.apply(doc, op.bar || PC.green); doc.rect(P.L, P.y, 1.8, h + pad * 2, "F");
      if (op.border){ doc.setDrawColor.apply(doc, op.bar || PC.green); doc.setLineWidth(0.4); doc.rect(P.L, P.y, P.cw, h + pad * 2, "S"); }
      let y = P.y + pad; for (let k = 0; k < n; k++){ const r = rows[idx + k]; if (r.k === "t"){ font(10.5, "bold", op.tcol || op.bar || PC.green); txt(r.s, P.L + pad + 2.5, y); } else if (r.k === "l"){ if (r.first && op.marker) marker(op.marker, r.i, P.L + pad + 2.5, y, sz, op.bar); font(sz, "normal", PC.ink); txt(r.s, P.L + pad + 2.5 + ind, y); } y += r.h; }
      P.y = y + pad + 3; idx += n; if (idx < rows.length) np(); } };
  const table = (hdr, rows, wf, op) => { op = op || {}; const sz = op.size || 8.6, l = lh(sz) * 0.95, ws = wf.map(f => f * P.cw), pad = 1.6;
    const drawHdr = () => { font(sz, "bold", PC.white); const hs = hdr.map((h, i) => split(h, ws[i] - pad * 2)); const hh = Math.max.apply(null, hs.map(x => x.length)) * l + pad * 2; need(hh + l * 2); doc.setFillColor.apply(doc, PC.green); doc.rect(P.L, P.y, P.cw, hh, "F"); let x = P.L; hs.forEach((ls, i) => { ls.forEach((s, j) => { font(sz, "bold", PC.white); txt(s, x + pad, P.y + pad + j * l); }); x += ws[i]; }); P.y += hh; };
    if (hdr) drawHdr();
    rows.forEach((row, ri) => { const cs = row.map((c, i) => { font(sz, i === 0 && op.firstBold ? "bold" : "normal"); return split(c, ws[i] - pad * 2); }); const rh = Math.max.apply(null, cs.map(x => x.length)) * l + pad * 2;
      if (P.y + rh > P.H - P.B){ np(); if (hdr) drawHdr(); }
      if (ri % 2){ doc.setFillColor.apply(doc, PC.zebra); doc.rect(P.L, P.y, P.cw, rh, "F"); } doc.setDrawColor.apply(doc, PC.line); doc.setLineWidth(0.2); doc.line(P.L, P.y + rh, P.L + P.cw, P.y + rh);
      let x = P.L; cs.forEach((ls, i) => { ls.forEach((s, j) => { font(sz, i === 0 && op.firstBold ? "bold" : "normal", PC.ink); txt(s, x + pad, P.y + pad + j * l); }); x += ws[i]; }); P.y += rh; }); P.y += 4; };
  const refs = [], refN = id => { if (!SOURCES[id]) return 0; let i = refs.indexOf(id); if (i < 0){ refs.push(id); i = refs.length - 1; } return i + 1; };
  const cite = ids => { const n = (ids || []).map(refN).filter(Boolean); if (n.length) para(t("src_h") + ": [" + n.join("], [") + "]", {size:8, col:PC.muted}); };
  const tocAdd = (lvl, label) => P.toc.push({lvl, label, page: doc.getNumberOfPages()});
  const divider = (n, title, intro) => { P.sec = t("hb_part", n) + ". " + title; np(); doc.setFillColor.apply(doc, PC.amber); doc.rect(0, 0, 12, P.H, "F");
    font(96, "bold", PC.green); txt(String(n), P.L + 4, 78); font(11, "bold", PC.amberInk); txt(pdfSafe(t("hb_part", n)).toUpperCase(), P.L + 4, 118); P.y = 126; font(26, "bold", PC.green); split(title, P.cw - 4).forEach(l => { txt(l, P.L + 4, P.y); P.y += 11; }); P.y += 4; para(intro, {size:12, col:PC.muted, indent:4}); tocAdd(0, t("hb_part", n) + ". " + title); };
  const guides = GUIDES.slice().sort((a, b) => a.lvl - b.lvl), annexC = !o.contacts ? [] : o.contacts === "all" ? ROGEAP.filter(n => COUNTRIES[n]) : [o.contacts].filter(n => COUNTRIES[n]);
  /* cover */
  doc.setFillColor.apply(doc, PC.green); doc.rect(0, 0, P.W, 128, "F"); doc.setFillColor.apply(doc, PC.amber); doc.rect(0, 128, P.W, 5, "F");
  doc.setFillColor.apply(doc, PC.white); doc.roundedRect(P.L, 22, 12, 12, 2.5, 2.5, "F"); doc.setFillColor.apply(doc, PC.amber); doc.circle(P.L + 3.5, 30.5, 1.3, "F"); doc.circle(P.L + 8.5, 25.5, 1.3, "F");
  font(14, "bold", PC.white); txt("E-Waste Link", P.L + 16, 24.5);
  P.y = 52; font(32, "bold", PC.white); split(t("hb_title"), P.cw).forEach(l => { txt(l, P.L, P.y); P.y += 13; }); P.y += 3; font(13, "normal", PC.sGreen); split(t("hb_sub"), P.cw - 20).forEach(l => { txt(l, P.L, P.y); P.y += 6.2; });
  P.y = 144; font(12, "bold"); txt(pdfSafe(t("hb_region")), P.L, P.y); P.y += 7; font(10.5, "normal", PC.muted); txt(pdfSafe(t("hb_edition", ed) + " · " + t("hb_lang")), P.L, P.y); P.y += 6;
  if (me && me.name){ font(10.5, "normal"); txt(pdfSafe(t("hb_prepared", me.name) + [me.city, me.country].filter(Boolean).map(x => ", " + x).join("")), P.L, P.y); P.y += 6; }
  P.y += 8; font(12, "bold", PC.green); txt(pdfSafe(t("hb_whats")), P.L, P.y); P.y += 8;
  const whats = [o.lessons ? [guides.length, t("hb_contents_lessons")] : null, o.hazards ? [HAZARDS.length, t("hb_p2")] : null, o.check ? [4, t("hb_p3")] : null, o.gloss ? [GLOSSARY[L].length, t("hb_p4")] : null, annexC.length ? [annexC.length, t("hb_annex_opt")] : null].filter(Boolean);
  whats.forEach((w, i) => { const cx = P.L + (i % 2) * (P.cw / 2 + 2), cy = P.y + Math.floor(i / 2) * 22; doc.setDrawColor.apply(doc, PC.line); doc.setLineWidth(0.4); doc.roundedRect(cx, cy, P.cw / 2 - 2, 19, 2, 2, "S"); font(18, "bold", PC.green); txt(String(w[0]), cx + 4, cy + 3); font(9.5, "normal", PC.ink); split(w[1], P.cw / 2 - 10).slice(0, 2).forEach((l, j) => txt(l, cx + 4, cy + 11 + j * 4)); });
  font(8.5, "normal", PC.muted); split(t("hb_disc"), P.cw).forEach((l, j, a) => txt(l, P.L, P.H - 16 - (a.length - j) * 4.2)); P.skip[1] = true;
  /* reserve contents pages */
  const nEntries = (o.lessons ? guides.length + 2 : 0) + (o.hazards ? HAZARDS.length + 1 : 0) + (o.check ? 1 : 0) + (o.gloss ? 1 : 0) + annexC.length + 2;
  const tocPages = Math.max(1, Math.ceil(nEntries * 6.6 / (P.H - P.T - P.B - 18))), tocStart = 2;
  for (let i = 0; i < tocPages; i++){ doc.addPage(); P.pageSec[doc.getNumberOfPages()] = t("hb_toc"); }
  /* how to use */
  P.sec = t("hb_use_h"); np(); head(t("hb_use_h"), 20); t("hb_use_p").forEach(p => para(p, {size:11})); P.y += 3;
  box(t("hb_rules_h"), t("hb_rules"), {marker:"num", fill:PC.sAmber, bar:PC.amberInk, size:10.5}); tocAdd(0, t("hb_use_h"));
  if (o.lessons){ divider(1, t("hb_p1"), t("hb_p1_i"));
    guides.forEach((g, i) => { const x = g[L] || g.en; P.sec = "1." + (i + 1) + "  " + x.t; np(); tocAdd(1, "1." + (i + 1) + "  " + x.t);
      doc.setFillColor.apply(doc, PC.green); doc.rect(P.L, P.y, P.cw, 13, "F"); font(15, "bold", PC.white); txt("1." + (i + 1), P.L + 4, P.y + 3.6); font(8.5, "normal", PC.sGreen); txt(pdfSafe([tm("gcat", g.cat), tm("glvl", String(g.lvl)), t("g_min", g.min || 3)].join("  ·  ")).toUpperCase(), P.L + 24, P.y + 5); P.y += 18;
      head(x.t, 18, PC.green, 3);
      const ll = (font(11.5, "italic"), split(x.s, P.cw - 6)); need(ll.length * lh(11.5) + 2); doc.setFillColor.apply(doc, PC.amber); doc.rect(P.L, P.y, 1.4, ll.length * lh(11.5), "F"); ll.forEach(l => { font(11.5, "italic", PC.muted); txt(l, P.L + 5, P.y); P.y += lh(11.5); }); P.y += 4;
      box(t("hb_glance"), x.b || [], {marker:"dot", fill:PC.sGreen, bar:PC.green});
      (g.fig || []).forEach(fid => { const fr = figRows(fid); if (fr) box(t("hb_figure") + ": " + fr[0], fr[1], {fill:PC.sBlue, bar:PC.blue, size:9.5}); });
      if ((x.d || []).length){ head(pdfSafe(t("g_depth")).toUpperCase(), 10.5, PC.green, 1.5); x.d.forEach(p => para(p, {size:10.5, gap:2.5})); P.y += 1; }
      if ((x.env || []).length) box(t("g_env"), x.env, {marker:"dot", fill:PC.sGreen, bar:PC.green});
      if ((x.hs || []).length) box(t("g_hs"), x.hs, {marker:"dot", fill:PC.sAmber, bar:PC.amberInk});
      if ((x.mis || []).length) box(t("g_mis"), x.mis, {marker:"x", fill:PC.sRed, bar:PC.red});
      if ((x.a || []).length) box(t("g_actions"), x.a, {marker:"box", fill:PC.white, bar:PC.green, border:true});
      const rs = (g.res || []).map(id => RESOURCES.find(r => r.id === id)).filter(Boolean);
      const ms = (g.more || []).filter(id => SOURCES[id]).map(id => SOURCES[id]);
      if (rs.length || ms.length){ head(pdfSafe(t("hb_further")).toUpperCase(), 10, PC.green, 1); rs.concat(ms).forEach(r => { para(r.t + " · " + r.org, {size:9.5, style:"bold", gap:0}); para(r.url, {size:8, col:PC.muted, gap:1.5}); }); }
      cite(g.src); }); }
  if (o.hazards){ divider(2, t("hb_p2"), t("hb_p2_i")); P.sec = t("hb_p2"); np(); head(t("hb_summary"), 16);
    table([t("hb_component"), t("hz_mat"), t("hb_main"), t("hb_route")], HAZARDS.map(h => { const x = h[L] || h.en; return [x.n + "\n" + tm("hz_sev", h.sev) + (h.un ? "\n" + h.un : ""), x.mat, x.hs, x.recycle]; }), [0.22, 0.26, 0.28, 0.24], {firstBold:true});
    HAZARDS.forEach((h, i) => { const x = h[L] || h.en, col = h.sev === "high" ? PC.red : h.sev === "med" ? PC.amberInk : PC.green; need(40);
      tocAdd(1, "2." + (i + 1) + "  " + x.n); doc.setFillColor.apply(doc, h.sev === "high" ? PC.sRed : h.sev === "med" ? PC.sAmber : PC.sGreen); doc.rect(P.L, P.y, P.cw, 12, "F"); doc.setFillColor.apply(doc, col); doc.rect(P.L, P.y + 11, P.cw, 1, "F");
      font(8, "bold", col); txt(pdfSafe("2." + (i + 1) + "  ·  " + tm("hz_cat", h.cat) + "  ·  " + tm("hz_sev", h.sev) + (h.un ? "  ·  " + h.un : "")).toUpperCase(), P.L + 3, P.y + 1.8); font(12.5, "bold", PC.ink); txt(pdfSafe(x.n), P.L + 3, P.y + 5.6); P.y += 14;
      table(null, [["mat","hz_mat"],["env","hz_env"],["hs","hz_hs"],["handle","hz_handle"],["transport","hz_transport"],["dismantle","hz_dismantle"],["recycle","hz_recycle"]].map(k => [t(k[1]), x[k[0]]]), [0.26, 0.74], {firstBold:true, size:9}); cite(h.src); }); }
  if (o.check){ divider(3, t("hb_p3"), t("hb_p3_i")); P.sec = t("hb_p3"); np(); const gx = k => { const g = GUIDES.find(y => y.k === k); return g ? (g[L] || g.en) : {b:[]}; };
    box(t("check_h"), CHECKLIST[L], {marker:"box", fill:PC.white, bar:PC.green, border:true, size:10.5}); box(t("hb_dis_h"), gx("dismantle").b, {marker:"box", fill:PC.white, bar:PC.green, border:true}); box(t("hb_pack_h"), gx("packing").b, {marker:"box", fill:PC.white, bar:PC.green, border:true});
    np(); const em = figRows("emergency"); box(t("hb_em_h"), em[1].concat(gx("emergency").b), {marker:"dot", fill:PC.sRed, bar:PC.red, size:10.5}); para("Tel. ____________________________     + ____________________________", {size:12, gap:4}); }
  if (o.gloss){ P.sec = t("hb_p4"); np(); tocAdd(0, t("hb_part", 4) + ". " + t("hb_p4")); head(t("hb_part", 4) + ". " + t("hb_p4"), 20); para(t("hb_p4_i"), {col:PC.muted}); GLOSSARY[L].forEach(gl => { need(12); para(gl[0], {style:"bold", gap:0.5}); para(gl[1], {indent:4, gap:2.5}); }); }
  annexC.forEach(cn => { const c = CONTACTS[cn] || {}, orgs = ORGS[cn] || [], pols = POLICIES.filter(p => p.country === cn); P.sec = t("hb_annex", cn); np(); tocAdd(0, t("hb_annex", cn)); head(t("hb_annex", cn), 17); para(t("hb_contacts_note"), {size:9, col:PC.muted});
    para(["verified","partial","referenced"].map(v => tm("v_label", v) + ": " + tm("v_desc", v)).join("  "), {size:8, col:PC.muted});
    if ((c.auth || []).length){ head(t("k_auth"), 12); table([t("p_name"), t("contact")], c.auth.map(a => [a.n + "\n" + lxx(a.role), [a.addr, (a.phone || []).join(" · "), (a.email || []).join(", "), a.web].filter(Boolean).join("\n")]), [0.45, 0.55], {firstBold:true}); }
    (c.lists || []).forEach(l => { head(t("hb_annex_lists") + ": " + l.t, 12); para(t("k_list_by", l.org, kMonth(l.date)) + " · " + l.url, {size:8, col:PC.muted}); if (l.items.length) table([t("p_name"), t("k_addr"), t("contact")], l.items.map(i => [i.n + (i.area ? "\n" + i.area : ""), i.addr + (i.city ? ", " + i.city : ""), (i.email || []).concat(i.phone || []).join("\n")]), [0.32, 0.4, 0.28], {firstBold:true}); });
    if (orgs.length){ head(t("hb_annex_orgs"), 12); table([t("p_name"), t("r_type_lbl"), t("contact")], orgs.map(x => [x.n + "\n" + lxx(x.d), tm("sector", x.sector) + "\n" + x.roles.map(r => tm("role", r)).join(", ") + "\n" + tm("v_label", x.conf || "referenced"), [x.addr, (x.phone || []).join(" · "), (x.email || []).join(", "), x.web].filter(Boolean).join("\n")]), [0.46, 0.24, 0.30], {firstBold:true}); }
    const plats = PLATFORMS.filter(x => x.country === cn); if (plats.length){ head(t("hb_annex_plat"), 12); table([t("p_name"), t("r_type_lbl"), t("contact")], plats.map(x => [x.n + "\n" + lxx(x.d), x.kinds.map(k => tm("pkind", k)).join(", ") + "\n" + tm("pstat", x.status) + "\n" + tm("v_label", x.conf), [x.email, x.web || ((x.links || [])[0] || [])[1]].filter(Boolean).join("\n")]), [0.5, 0.25, 0.25], {firstBold:true}); plats.forEach(x => (x.src || []).forEach(refN)); }
    if (pols.length){ head(t("hb_annex_pol"), 12); table([t("lib_doc"), t("r_type_lbl"), t("lib_year")], pols.map(p => [p.n + "\n" + lxx(p.d), tm("ptype", p.type) + "\n" + tm("pstatus", p.status) + "\n" + tm("v_label", p.conf || "referenced"), p.year ? String(p.year) : "-"]), [0.62, 0.26, 0.12], {firstBold:true}); }
    if (TREATIES[cn]){ head(t("tr_in_country"), 12); table([t("lib_doc"), t("r_type_lbl")], TREATY_KEYS.map(k => { const v = TREATIES[cn][k]; return [tm("tr_names", k) + "\n" + tm("tr_what", k), tm("tr_st", v[0]) + (v[1] ? "\n" + v[1] : "")]; }), [0.7, 0.3], {firstBold:true}); TREATY_KEYS.forEach(k => TREATY_SRC[k].forEach(refN)); }
    if (c.steps){ head(t("k_steps"), 12); box(null, c.steps[L] || c.steps.en, {marker:"num", fill:PC.sGreen, bar:PC.green}); }
    para(t("k_basel") + ": " + BASEL_CC, {size:8, col:PC.muted});
    [].concat(c.ssrc || [], ...(c.auth || []).map(a => a.src || []), ...orgs.map(x => x.src || []), ...pols.map(p => p.src || [])).forEach(refN); });
  if (o.src && refs.length){ P.sec = t("hb_src"); np(); tocAdd(0, t("hb_src")); head(t("hb_src"), 18); refs.forEach((id, i) => { const s = SOURCES[id]; need(10); para("[" + (i + 1) + "] " + s.org + ". " + s.t + ".", {size:8.6, style:"bold", gap:0}); para(s.url || t("src_review"), {size:7.8, col:PC.muted, indent:6, gap:1.6}); }); }
  /* back page */
  doc.addPage(); const last = doc.getNumberOfPages(); P.skip[last] = true; doc.setFillColor.apply(doc, PC.green); doc.rect(0, 0, P.W, P.H, "F"); doc.setFillColor.apply(doc, PC.amber); doc.rect(0, P.H - 8, P.W, 8, "F");
  font(20, "bold", PC.white); txt(pdfSafe(t("hb_about_h")), P.L, 200); font(11, "normal", PC.sGreen); split(t("hb_about_p"), P.cw).forEach((l, j) => txt(l, P.L, 212 + j * 6)); font(9, "normal", PC.sGreen); txt(pdfSafe("E-Waste Link · " + t("hb_edition", ed)), P.L, 260);
  /* contents */
  let tp = tocStart, ty = P.T + 4; doc.setPage(tp); font(22, "bold", PC.green); txt(pdfSafe(t("hb_toc")), P.L, ty); ty += 14; doc.setFillColor.apply(doc, PC.amber); doc.rect(P.L, ty - 4, 30, 1.2, "F");
  P.toc.forEach(e => { const sz = e.lvl ? 9.8 : 11.2, rowH = e.lvl ? 5.6 : 8; if (ty + rowH > P.H - P.B){ tp++; if (tp >= tocStart + tocPages) return; doc.setPage(tp); ty = P.T + 4; }
    font(sz, e.lvl ? "normal" : "bold", e.lvl ? PC.ink : PC.green); const x = P.L + (e.lvl ? 6 : 0), lab = split(e.label, P.cw - 24 - (e.lvl ? 6 : 0))[0]; txt(lab, x, ty); txt(String(e.page), P.L + P.cw, ty, {align:"right"});
    if (doc.link) doc.link(x, ty - 0.5, P.cw - (e.lvl ? 6 : 0), rowH - 1, {pageNumber: e.page}); ty += rowH; });
  /* running headers and footers */
  const N = doc.getNumberOfPages();
  for (let p = 2; p <= N; p++){ if (P.skip[p]) continue; doc.setPage(p); doc.setDrawColor.apply(doc, PC.line); doc.setLineWidth(0.25); doc.line(P.L, 12.5, P.W - P.R, 12.5); doc.line(P.L, P.H - 12.5, P.W - P.R, P.H - 12.5);
    font(7.8, "normal", PC.muted); txt(pdfSafe(split(P.pageSec[p] || t("hb_title"), P.cw - 40)[0] || ""), P.L, 8.2); txt("E-Waste Link", P.W - P.R, 8.2, {align:"right"});
    txt(pdfSafe(t("hb_title") + " · " + t("hb_edition", ed)), P.L, P.H - 10.5); txt(pdfSafe(t("hb_page")) + " " + p + " / " + N, P.W - P.R, P.H - 10.5, {align:"right"}); }
  return {doc, pages:N, toc:P.toc};
}
async function hbDownloadPdf(){
  if (!S.downloads){ toast(t("export_fail"), true); return; }
  toast(t("hb_pdf_busy"));
  try { const lib = await loadJsPDF(); const res = buildPdf(lib.jsPDF, hbOpts()); const data = res.doc.output("blob");
    await S.downloads.save({filename: "e-waste-handbook-" + S.lang + ".pdf", data}); toast(t("hb_pdf_done")); return res; }
  catch(e){ if (!e || e.code !== "declined"){ console.warn(e); toast(t("hb_pdf_fail"), true); } }
}

function updateForumRegion(){ const r = $("#r-forum"); if (!r) return;
  if (!r.dataset.init){ r.dataset.init = "1"; renderForum(r); return; }
  if (S.foOpen){ const ta = $("#foR"); if (ta){ S.replyDraft = ta.value; if (document.activeElement === ta) return; } const sy = window.scrollY; renderForum(r); window.scrollTo(0, sy); return; }
  updateForum(); }

/* ================= v12: My account overview & discussions ================= */
const SOON = 14 * DAY;
function myLists(){ return S.listings.filter(l => l.owner === S.uid && !l._legacy); }
function expiresIn(l){ return (l.renewedAt || l.createdAt || 0) + EXPIRE_DAYS * DAY - Date.now(); }
function missingFields(p){ if (!p) return []; const m = []; if (!p.name) m.push("name"); if (!p.kind) m.push("kind"); if (!p.country) m.push("country"); if (!p.city) m.push("city"); if (!p.phone && !p.whatsapp) m.push("contact"); if (!p.email) m.push("email"); if ((p.about || "").length < 20) m.push("about"); if (!p.web) m.push("web"); return m; }
function meStats(){ const ls = myLists(), act = ls.filter(l => stOf(l) === "active"), soon = act.filter(l => expiresIn(l) <= SOON), expd = ls.filter(l => stOf(l) === "expired"), ds = myDeals(), rr = rating(S.uid);
  const done = readSet(), read = GUIDES.filter(g => done[g.k]).length;
  return {ls, act, soon, expd, ds, conf: ds.filter(isConfirmed).length, rr, unread: unreadN(), pend: toConfirm(), fnew: forumNewCount(), topics: S.topics.filter(x => x.owner === S.uid).length, replies: S.freplies.filter(x => x.by === S.uid).length, read, saved: (S.prefs.saved || []).filter(k => findL(k)).length}; }
function meOverviewHtml(){
  const p = myP() || {}, s = meStats(), miss = missingFields(p), pct = completeness(profileFormFrom(p, true)), done = readSet(), next = GUIDES.slice().sort((a, b) => a.lvl - b.lvl).find(g => !done[g.k]);
  const todo = [];
  if (miss.length) todo.push([t("ov_t_profile", miss.length), `<button class="btn ghost sm" type="button" data-act="meTab" data-v="profile">${esc(t("ov_complete"))}</button>`, "warn"]);
  if (s.pend.length) todo.push([t("ov_t_confirm", s.pend.length), `<button class="btn ghost sm" type="button" data-act="meTab" data-v="deals">${esc(t("ov_open"))}</button>`, "warn"]);
  if (s.unread) todo.push([t("ov_t_unread", s.unread), `<button class="btn ghost sm" type="button" data-go="inbox">${esc(t("ov_open"))}</button>`, ""]);
  if (s.soon.length || s.expd.length) todo.push([[s.soon.length ? t("ov_t_expiring", s.soon.length) : "", s.expd.length ? t("ov_t_expired", s.expd.length) : ""].filter(Boolean).join(" · "), `<button class="btn sm" type="button" data-act="renewAll">${esc(t("ov_renew_all"))}</button>`, "warn"]);
  if (s.fnew) todo.push([t("ov_t_replies", s.fnew), `<button class="btn ghost sm" type="button" data-act="meTab" data-v="discussions">${esc(t("ov_open"))}</button>`, ""]);
  if (next) todo.push([t("ov_t_learn", (next[S.lang] || next.en).t), `<button class="btn ghost sm" type="button" data-act="gOpen" data-k="${next.k}">${esc(t("ov_open"))}</button>`, ""]);
  const K = (k, v, sub) => `<div class="stat"><b>${v}</b><span class="muted small">${esc(tm("ov_kpi", k))}</span>${sub ? `<span class="tiny muted">${esc(sub)}</span>` : ""}</div>`;
  return `<section aria-labelledby="ovH"><h3 id="ovH" style="font-size:1.25rem">${esc(t("ov_hello", p.name || ""))}</h3>
    <div class="ovgrid">
      <div class="panel"><div class="row between"><b>${esc(t("ov_profile"))}</b><b>${pct}%</b></div><div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${esc(t("ov_profile"))}"><span style="width:${pct}%"></span></div>
        ${miss.length ? `<p class="small muted" style="margin-top:8px">${esc(t("ov_missing"))}: ${miss.map(m => esc(tm("ov_fields", m))).join(", ")}</p>` : ""}</div>
      <div class="panel"><b>${esc(t("ov_quick"))}</b><div class="row" style="margin-top:8px"><button class="btn sm" type="button" data-go="post">${esc(tm("ov_q", "post"))}</button><button class="btn ghost sm" type="button" data-go="inbox">${esc(tm("ov_q", "inbox"))}</button><button class="btn ghost sm" type="button" data-act="foList">${esc(tm("ov_q", "forum"))}</button><button class="btn ghost sm" type="button" data-go="learn">${esc(tm("ov_q", "learn"))}</button><button class="btn ghost sm" type="button" data-act="learnTab" data-v="handbook">${esc(tm("ov_q", "handbook"))}</button></div></div>
    </div>
    <h3 style="margin-top:18px">${esc(t("ov_todo"))}</h3>
    ${todo.length ? `<ul class="list todo">${todo.map(x => `<li class="row between${x[2] ? " " + x[2] : ""}"><span class="grow">${esc(x[0])}</span>${x[1]}</li>`).join("")}</ul>` : `<p class="muted" style="margin-top:6px">${esc(t("ov_todo_none"))}</p>`}
    <div class="stats" style="margin-top:18px">${K("active", fmtNum(s.act.length))}${K("expiring", fmtNum(s.soon.length))}${K("unread", fmtNum(s.unread))}${K("deals", fmtNum(s.ds.length))}${K("confirmed", fmtNum(s.conf))}${K("rating", s.rr.n ? fmtNum(Math.round(s.rr.avg * 10) / 10) + " ★" : "–", s.rr.n ? t("n_reviews", s.rr.n) : "")}${K("saved", fmtNum(s.saved))}${K("topics", fmtNum(s.topics))}${K("replies", fmtNum(s.replies))}${K("lessons", fmtNum(s.read) + " / " + GUIDES.length)}</div>
    ${s.ds.length ? colChart("ovdeals", dx("ch_deals_my"), monthly(s.ds.map(d => d.at))) : ""}<div style="margin-top:16px">${certCardHtml()}</div></section>`;
}
function meDiscussionsHtml(){ const mine = S.topics.filter(x => x.owner === S.uid).sort((a, b) => lastAct(b) - lastAct(a)), rk = {}; S.freplies.filter(r => r.by === S.uid).forEach(r => rk[r.t] = 1);
  const replied = S.topics.filter(x => rk[x.key] && x.owner !== S.uid && topicVisible(x)).sort((a, b) => lastAct(b) - lastAct(a));
  const row = tp => { const n = repliesOf(tp.key).length, nn = newRepliesFor(tp); return `<li class="row between"><span class="grow"><button class="linkbtn" type="button" data-act="foOpen" data-k="${esc(tp.key)}"><b>${esc(tp.title)}</b></button><br><span class="meta"><span>${esc(t("fo_replies", n))}</span>${tp.sol ? `<span class="tag ok">✓ ${esc(t("fo_solved"))}</span>` : ""}${isHidden(tp.key) ? `<span class="tag bad">${esc(t("fo_hidden"))}</span>` : ""}${nn ? `<span class="tag new">${esc(t("fo_new_replies", nn))}</span>` : ""}<span>${esc(t("fo_last", ago(lastAct(tp))))}</span></span></span></li>`; };
  return `<div class="row between"><h3>${esc(t("md_started"))}</h3><button class="btn sm" type="button" data-act="foNew">${esc(t("fo_new"))}</button></div>${mine.length ? `<ul class="list">${mine.map(row).join("")}</ul>` : `<p class="muted" style="margin-top:6px">${esc(t("md_none"))}</p>`}
    <h3 style="margin-top:20px">${esc(t("md_replied"))}</h3>${replied.length ? `<ul class="list">${replied.map(row).join("")}</ul>` : `<p class="muted" style="margin-top:6px">${esc(t("md_none"))}</p>`}`; }
async function renewAll(){ const ids = myLists().filter(l => { const st = stOf(l); return st === "expired" || (st === "active" && expiresIn(l) <= SOON); }).map(l => l.id); if (!ids.length) return;
  try { await mutate(myPath("listings"), LDEF, d => { const now = Date.now(); (d.items || []).forEach(x => { if (ids.indexOf(x.id) >= 0){ x.renewedAt = now; if (!x.status || x.status === "active" || x.status === "expired") x.status = "active"; x.updatedAt = now; } }); }); toast(t("ov_renewed", ids.length)); }
  catch(e){ fail(e); } }
/* ================= v12: admin ================= */
const AD_TABS = ["overview","reports","members","content","forum","feeds","hidden","tools","log"];
function rtypeLabel(ty){ if (ty === "correction") return t("corr");
  const m = {listing:"listing", topic:"topic", reply:"reply", post:"post", event:"event"}; return m[ty] ? tm("ad_content_type", m[ty]) : ty === "user" ? t("a_members") : ty === "country" ? t("f_country") : ty === "org" ? t("dir_suggest") : ty; }
function adminTabsHtml(){ const open = S.reports.filter(r => S.mod.resolved.indexOf(r.key) < 0).length;
  return `<div class="seg subtabs ad-tabs" role="tablist" aria-label="${esc(t("admin_h"))}">${AD_TABS.map(x => `<button class="chip" type="button" role="tab" data-act="adTab" data-v="${x}" aria-selected="${S.adTab === x}">${esc(tm("ad_tabs", x))}${x === "reports" && open ? ` <span class="nbadge">${open}</span>` : ""}</button>`).join("")}</div>`; }
function applyAdTab(){ $$("[data-ad]").forEach(el => { el.hidden = el.dataset.ad !== S.adTab; }); $$(".ad-tabs [data-act=adTab]").forEach(b => b.setAttribute("aria-selected", String(b.dataset.v === S.adTab))); }
function updateAdminOverview(){ const r = $("#r-aover"); if (!r) return; const now = Date.now(), M = Object.keys(S.profiles).filter(u => S.profiles[u] && S.profiles[u].name);
  const act = S.listings.filter(l => !lHidden(l) && stOf(l) === "active"), expd = S.listings.filter(l => stOf(l) === "expired"), up = S.events.filter(e => evDate(e).getTime() >= new Date(new Date().toDateString()).getTime());
  const open = S.reports.filter(x => S.mod.resolved.indexOf(x.key) < 0).length, ds = S.deals.filter(d => !isSus(d.owner));
  const K = (k, v, sub) => `<div class="stat"><b>${fmtNum(v)}</b><span class="muted small">${esc(tm("ad_kpi", k))}</span>${sub ? `<span class="tiny muted">${esc(sub)}</span>` : ""}</div>`;
  const byC = {}, byK = {}; act.forEach(l => { const c = l.country || "—"; byC[c] = (byC[c] || 0) + 1; }); M.forEach(u => { const k = tm("kind", S.profiles[u].kind || "other"); byK[k] = (byK[k] || 0) + 1; });
  r.innerHTML = `<div class="stats">${K("members", M.length, t("ad_new30", M.filter(u => now - (S.profiles[u].createdAt || 0) < 30 * DAY).length))}${K("verified", S.mod.verified.length)}${K("suspended", S.mod.suspended.length)}${K("listings", act.length, t("ad_new30", S.listings.filter(l => now - (l.createdAt || 0) < 30 * DAY).length))}${K("expired", expd.length)}${K("deals", ds.length, t("ad_new30", ds.filter(d => now - (d.at || 0) < 30 * DAY).length))}${K("confirmed", ds.filter(isConfirmed).length)}${K("topics", S.topics.length)}${K("replies", S.freplies.length)}${K("openrep", open)}${K("events", up.length)}${K("posts", S.posts.length)}</div>
    ${stackChart("ltypes", dx("ch_types"), ["supply","service","wanted"].map(ty => ({l: t("t_" + ty), v: act.filter(l => l.type === ty).length, c: ty})))}
    <div class="two">${colChart("newmem", t("ch_members"), monthly(M.map(u => S.profiles[u].createdAt || 0)))}${colChart("newlist", t("ch_listings"), monthly(S.listings.map(l => l.createdAt || 0)))}</div>
    ${colChart("adeals", dx("ch_deals"), monthly(ds.map(d => d.at)))}
    <div class="two"><section><h3>${esc(t("ad_by_country"))}</h3>${bars(byC)}</section><section><h3>${esc(t("ad_by_kind"))}</h3>${bars(byK)}</section></div>${dataHealthHtml()}`; }
function adContentItems(){ const ty = S.adCT || "all", q = String(S.adCQ || "").toLowerCase().trim(), out = [];
  if (ty === "all" || ty === "listing") S.listings.filter(l => !l._legacy).forEach(l => out.push({ty:"listing", key:l.key, title:l.title, by:l.owner, at:l.createdAt, extra:tm("st", stOf(l)) + " · " + (l.country || "")}));
  if (ty === "all" || ty === "topic") S.topics.forEach(x => out.push({ty:"topic", key:x.key, title:x.title, by:x.owner, at:x.at, extra:t("fo_replies", repliesOf(x.key).length) + (isLocked(x.key) ? " · " + t("fo_locked") : "")}));
  if (ty === "all" || ty === "reply") S.freplies.forEach(x => { const tp = S.topics.find(y => y.key === x.t); out.push({ty:"reply", key:x.key, title:x.body.slice(0, 120), by:x.by, at:x.at, extra: tp ? tp.title : ""}); });
  if (ty === "all" || ty === "post") S.posts.forEach(x => out.push({ty:"post", key:x.key, title:x.title, by:x.owner || x.author, at:x.createdAt || x.at || 0}));
  if (ty === "all" || ty === "event") S.events.forEach(x => out.push({ty:"event", key:x.key, title:x.title, by:x.owner, at:x.at || evDate(x).getTime(), extra:x.date + " · " + (x.city || "")}));
  return out.filter(x => !q || [x.title, nameOf(x.by), x.extra].join(" ").toLowerCase().indexOf(q) >= 0).sort((a, b) => (b.at || 0) - (a.at || 0)); }
function adOpenBtn(x){ return x.ty === "listing" ? `<button class="btn ghost sm" type="button" data-act="open" data-k="${esc(x.key)}">${esc(t("ov_open"))}</button>` : x.ty === "topic" ? `<button class="btn ghost sm" type="button" data-act="foOpen" data-k="${esc(x.key)}">${esc(t("ov_open"))}</button>` : x.ty === "reply" ? (() => { const rp = S.freplies.find(r => r.key === x.key); return rp ? `<button class="btn ghost sm" type="button" data-act="foOpen" data-k="${esc(rp.t)}">${esc(t("ov_open"))}</button>` : ""; })() : ""; }
function updateAdminContent(){ const r = $("#r-acontent"); if (!r) return; const list = adContentItems();
  r.innerHTML = list.length ? `<p class="muted small">${fmtNum(list.length)}</p><ul class="list">${list.slice(0, 150).map(x => { const hid = isHidden(x.key); return `<li><div class="row between" style="align-items:flex-start"><div class="grow" style="min-width:0"><span class="tag grey">${esc(rtypeLabel(x.ty))}</span>${hid ? ` <span class="tag bad">${esc(t("fo_hidden"))}</span>` : ""} <b style="overflow-wrap:anywhere">${esc(x.title)}</b><div class="muted tiny" style="margin-top:2px">${esc(nameOf(x.by))} · ${esc(ago(x.at || Date.now()))}${x.extra ? " · " + esc(x.extra) : ""}</div></div>
      <div class="row">${adOpenBtn(x)}${x.ty === "topic" ? `<button class="btn ghost sm" type="button" data-act="foLock" data-k="${esc(x.key)}">${esc(isLocked(x.key) ? t("fo_unlock") : t("fo_lock"))}</button>` : ""}${x.by !== S.uid ? `<button class="btn ${hid ? "ghost" : "danger"} sm" type="button" data-act="modHide" data-k="${esc(x.key)}">${esc(hid ? t("a_unhide") : t("a_hide"))}</button>` : ""}</div></div></li>`; }).join("")}</ul>` : `<p class="muted">${esc(t("ad_content_none"))}</p>`; }
function updateAdminForum(){ const r = $("#r-aforum"); if (!r) return; const tps = S.topics.slice().sort((a, b) => lastAct(b) - lastAct(a)).slice(0, 30), rps = S.freplies.slice().sort((a, b) => b.at - a.at).slice(0, 30);
  r.innerHTML = `<div class="two"><section><h3>${esc(t("ad_recent_topics"))}</h3>${tps.length ? `<ul class="list">${tps.map(x => `<li><button class="linkbtn" type="button" data-act="foOpen" data-k="${esc(x.key)}"><b>${esc(x.title)}</b></button><div class="meta"><span>${esc(nameOf(x.owner))}</span><span>${esc(t("fo_replies", repliesOf(x.key).length))}</span>${isLocked(x.key) ? `<span class="tag bad">${esc(t("fo_locked"))}</span>` : ""}${isHidden(x.key) ? `<span class="tag bad">${esc(t("fo_hidden"))}</span>` : ""}</div><div class="row" style="margin-top:6px"><button class="btn ghost sm" type="button" data-act="foLock" data-k="${esc(x.key)}">${esc(isLocked(x.key) ? t("fo_unlock") : t("fo_lock"))}</button><button class="btn ghost sm" type="button" data-act="modHide" data-k="${esc(x.key)}">${esc(isHidden(x.key) ? t("a_unhide") : t("a_hide"))}</button></div></li>`).join("")}</ul>` : `<p class="muted">${esc(t("fo_none"))}</p>`}</section>
    <section><h3>${esc(t("ad_recent_replies"))}</h3>${rps.length ? `<ul class="list">${rps.map(x => { const tp = S.topics.find(y => y.key === x.t); return `<li><p class="small" style="overflow-wrap:anywhere">${esc(x.body.slice(0, 240))}</p><div class="meta"><span>${esc(nameOf(x.by))}</span><span>${esc(ago(x.at))}</span>${tp ? `<button class="linkbtn tiny" type="button" data-act="foOpen" data-k="${esc(tp.key)}">${esc(tp.title)}</button>` : ""}</div><div class="row" style="margin-top:6px"><button class="btn ghost sm" type="button" data-act="modHide" data-k="${esc(x.key)}">${esc(isHidden(x.key) ? t("a_unhide") : t("a_hide"))}</button></div></li>`; }).join("")}</ul>` : `<p class="muted">${esc(t("fo_none_replies"))}</p>`}</section></div>`; }
function logTarget(k, v){ if (k === "verified" || k === "suspended") return S.profiles[v] ? `<button class="linkbtn" type="button" data-act="profile" data-u="${esc(v)}">${esc(nameOf(v))}</button>` : esc(v);
  if (k === "resolved"){ const rp = S.reports.find(x => x.key === v); return rp ? esc(rtypeLabel(rp.type)) + ": " + targetLabel(rp.type, rp.target) : esc(v); }
  if (/^f:/.test(v)) return targetLabel("topic", v); if (/^r:/.test(v)) return targetLabel("reply", v); if (findL(v)) return targetLabel("listing", v); if (S.posts.some(x => x.key === v)) return targetLabel("post", v); if (S.events.some(x => x.key === v)) return targetLabel("event", v); return esc(v); }
function updateAdminLog(){ const r = $("#r-alog"); if (!r) return; const lg = (S.mod.log || []).slice().sort((a, b) => b.at - a.at);
  r.innerHTML = lg.length ? `<ul class="list">${lg.slice(0, 200).map(x => `<li class="row between" style="align-items:flex-start"><span class="grow"><b>${esc(tm("ad_act", x.k === "ann" ? "ann" : x.k + (x.on ? "_on" : "_off")))}</b> · ${x.k === "ann" ? "" : logTarget(x.k, x.v)}<br><span class="muted tiny">${esc(t("ad_by"))} ${esc(nameOf(x.by))}</span></span><span class="muted tiny">${esc(fmtDate(x.at, {day:"numeric", month:"short", hour:"2-digit", minute:"2-digit"}))}</span></li>`).join("")}</ul>` : `<p class="muted">${esc(t("ad_log_none"))}</p>`; }
function updateAdminExtras(){ updateAdminOverview(); updateAdminContent(); updateAdminForum(); updateAdminLog(); const tb = $(".ad-tabs"); if (tb){ const open = S.reports.filter(r => S.mod.resolved.indexOf(r.key) < 0).length, b = tb.querySelector('[data-v="reports"]'); if (b) b.innerHTML = esc(tm("ad_tabs", "reports")) + (open ? ` <span class="nbadge">${open}</span>` : ""); } applyAdTab(); }

/* ================= v13: apps & platforms ================= */
function plFiltered(){ const q = String(S.plQ || "").toLowerCase().trim();
  return PLATFORMS.filter(p => (S.plC === "all" || p.country === S.plC) && (S.plK === "all" || p.kinds.indexOf(S.plK) >= 0) && (S.plS === "all" || p.streams.indexOf(S.plS) >= 0) && (!S.plE || p.streams.indexOf("ewaste") >= 0 || p.kinds.indexOf("ewaste") >= 0)
    && (!q || [p.n, p.country, p.city, lxx(p.d)].join(" ").toLowerCase().indexOf(q) >= 0)); }
function plCard(p){ const lk = (p.links || []).map(l => `<a class="btn ghost sm" href="${esc(l[1])}" target="_blank" rel="noopener noreferrer">${esc(t("pl_get"))}: ${esc(tm("pchan", l[0]))}<span class="sr"> (${esc(t("ext"))})</span></a>`).join("");
  return `<article class="orgcard plcard st-${p.status}" id="pl-${p.id}"><div class="row between" style="align-items:flex-start;flex-wrap:nowrap"><h3 style="margin:0;font-size:1.05rem">${esc(p.n)}</h3><span class="tag ${p.status === "active" ? "ok" : p.status === "unclear" ? "grey" : "supply"}">${esc(tm("pstat", p.status))}</span></div>
    <div class="meta" style="margin-top:4px"><span>${esc(cLabel(p.country))}${p.city ? " · " + esc(p.city) : ""}</span>${p.founded ? `<span>${esc(t("pl_founded", p.founded))}</span>` : ""}${vBadge(p.conf)}</div>
    <div class="meta" style="margin-top:4px">${p.kinds.map(k => `<span class="rolechip">${esc(tm("pkind", k))}</span>`).join("")}</div>
    <p class="small" style="margin-top:6px">${esc(lxx(p.d))}</p>
    <p class="tiny muted" style="margin-top:4px">${p.streams.map(s => esc(tm("pstream", s))).join(" · ")} — ${p.channels.map(c => esc(tm("pchan", c))).join(", ")}</p>
    ${p.email ? `<p class="small"><a href="mailto:${esc(p.email)}">${esc(p.email)}</a></p>` : ""}
    <div class="row" style="margin-top:6px">${p.web ? `<a class="btn ghost sm" href="${esc(p.web)}" target="_blank" rel="noopener noreferrer">${esc(t("k_web"))}<span class="sr"> (${esc(t("ext"))})</span></a>` : ""}${lk}</div>${srcLine(p.src)}${corrBtn(p.country, p.n)}</article>`; }
function renderPlatforms(r){ const cs = ["Regional"].concat(ROGEAP.filter(n => COUNTRIES[n]));
  r.innerHTML = `<section aria-labelledby="plH"><header style="margin-bottom:12px"><h2 id="plH" style="font-size:1.5rem">${esc(t("pl_h"))}</h2><p class="muted small" style="margin-top:4px">${esc(t("pl_p"))}</p></header>
    <div class="banner warn" style="margin:0 0 10px"><div class="grow small">${esc(t("pl_note"))}</div></div>${vLegend()}
    <div class="filters" style="margin:0 0 12px">
      <div class="field"><label for="plC">${esc(t("c_pick"))}</label><select id="plC" data-lf="plC"><option value="all">${esc(t("k_all"))}</option>${cs.map(c => { const n = PLATFORMS.filter(p => p.country === c).length; return `<option value="${esc(c)}"${S.plC===c?" selected":""}>${esc(cLabel(c))}${n ? " (" + n + ")" : ""}</option>`; }).join("")}</select></div>
      <div class="field"><label for="plK">${esc(t("r_type_lbl"))}</label><select id="plK" data-lf="plK"><option value="all">${esc(t("pl_any_kind"))}</option>${PKINDS.map(k => `<option value="${k}"${S.plK===k?" selected":""}>${esc(tm("pkind", k))}</option>`).join("")}</select></div>
      <div class="field"><label for="plS">${esc(t("g_topic"))}</label><select id="plS" data-lf="plS"><option value="all">${esc(t("pl_any_stream"))}</option>${PSTREAMS.map(k => `<option value="${k}"${S.plS===k?" selected":""}>${esc(tm("pstream", k))}</option>`).join("")}</select></div>
      <div class="field"><label for="plQ">${esc(t("search"))}</label><input type="search" id="plQ" value="${esc(S.plQ || "")}" autocomplete="off"></div>
      <div class="row wide"><label class="check"><input type="checkbox" id="plE"${S.plE ? " checked" : ""}> ${esc(t("pl_ewaste_only"))}</label></div></div>
    ${S.downloads ? `<div class="row" style="margin-bottom:10px"><button class="btn ghost sm" type="button" data-act="plDl">${esc(t("pl_dl"))}</button></div>` : ""}
    <div id="r-plchart"></div><div id="r-pl"></div></section>`;
  updatePlatforms(); }
function updatePlatforms(){ const r = $("#r-pl"); if (!r) return; const list = plFiltered();
  const ch = $("#r-plchart"); if (ch){ const by = {}; list.forEach(p => { const c = cLabel(p.country); by[c] = (by[c] || 0) + 1; }); ch.innerHTML = list.length ? `<h3 style="font-size:1rem;margin-bottom:6px">${esc(t("ch_platforms"))} · ${esc(t("pl_n", list.length))}</h3>${bars(by)}` : ""; }
  r.innerHTML = list.length ? `<div class="orgcards" style="margin-top:12px">${list.map(plCard).join("")}</div>` : `<p class="muted">${esc(t("pl_none"))}</p>`; }
function plCsv(list){ return csv([["country","name","city","types","waste_streams","channels","status","founded","description","website","email","verification","sources"]].concat(list.map(p => [p.country, p.n, p.city, p.kinds.map(k => tm("pkind", k)).join("; "), p.streams.map(s => tm("pstream", s)).join("; "), p.channels.map(c => tm("pchan", c)).join("; "), tm("pstat", p.status), p.founded, lxx(p.d), p.web || ((p.links || [])[0] || [])[1], p.email, tm("v_label", p.conf), (p.src || []).map(id => SOURCES[id] ? SOURCES[id].url : "").filter(Boolean).join(" ")]))); }

/* ================= v14: international agreements and in-depth sources ================= */
function trCell(c, k){ const v = (TREATIES[c] || {})[k] || ["none"], y = v[1] ? v[1].slice(0, 4) : "";
  return `<span class="trc tr-${v[0]}" title="${esc(tm("tr_names", k))}: ${esc(tm("tr_st", v[0]))}${v[1] ? " (" + esc(fmtDate(new Date(v[1] + "T12:00:00"), {day:"numeric", month:"short", year:"numeric"})) + ")" : ""}">${v[0] === "party" ? "✓" : v[0] === "signed" ? "◐" : "–"}${y ? " " + y : ""}<span class="sr"> ${esc(tm("tr_st", v[0]))}</span></span>`; }
function treatiesTable(list){ list = list || ROGEAP.filter(n => TREATIES[n]);
  return `<div class="trwrap"><table class="trtable"><caption class="sr">${esc(t("tr_h"))}</caption><thead><tr><th scope="col">${esc(t("tr_country"))}</th>${TREATY_KEYS.map(k => `<th scope="col" title="${esc(tm("tr_names", k))}">${esc(tm("tr_short", k))}</th>`).join("")}</tr></thead>
    <tbody>${list.map(c => `<tr><th scope="row">${esc(c)}</th>${TREATY_KEYS.map(k => `<td>${trCell(c, k)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`; }
function treatiesSection(){ const n = k => ROGEAP.filter(c => TREATIES[c] && TREATIES[c][k][0] === "party").length;
  return `<details class="trbox" open><summary><b>${esc(t("tr_h"))}</b></summary><p class="small muted" style="margin-top:6px">${esc(t("tr_p"))}</p>
    <ul class="trlegend">${TREATY_KEYS.map(k => `<li><b>${esc(tm("tr_names", k))}</b> · ${n(k)}/19 — ${esc(tm("tr_what", k))} ${srcLine(TREATY_SRC[k])}</li>`).join("")}</ul>
    <p class="small"><span class="trc tr-party">✓</span> ${esc(tm("tr_st", "party"))} &nbsp; <span class="trc tr-signed">◐</span> ${esc(tm("tr_st", "signed"))} &nbsp; <span class="trc tr-none">–</span> ${esc(tm("tr_st", "none"))}</p>
    ${treatiesTable()}<p class="tiny muted" style="margin-top:6px">${esc(t("tr_note"))}</p>
    ${S.downloads ? `<button class="btn ghost sm" type="button" data-act="trDl">${esc(t("tr_dl"))}</button>` : ""}</details>`; }
function treatiesCountry(n){ if (!TREATIES[n]) return "";
  return `<h4 style="margin-top:18px">${esc(t("tr_in_country"))}</h4><ul class="list">${TREATY_KEYS.map(k => { const v = TREATIES[n][k]; return `<li class="small"><span class="trc tr-${v[0]}">${v[0] === "party" ? "✓" : v[0] === "signed" ? "◐" : "–"}</span> <b>${esc(tm("tr_names", k))}</b> — ${esc(tm("tr_st", v[0]))}${v[1] ? ", " + esc(fmtDate(new Date(v[1] + "T12:00:00"), {day:"numeric", month:"long", year:"numeric"})) : ""}<br><span class="muted">${esc(tm("tr_what", k))}</span> ${srcLine(TREATY_SRC[k])}</li>`; }).join("")}</ul>`; }
function trCsv(){ return csv([["country"].concat(TREATY_KEYS.map(k => tm("tr_names", k)))].concat(ROGEAP.filter(n => TREATIES[n]).map(n => [n].concat(TREATY_KEYS.map(k => { const v = TREATIES[n][k]; return tm("tr_st", v[0]) + (v[1] ? " (" + v[1] + ")" : ""); }))))); }
function moreSourcesHtml(g){ const ids = (g.more || []).filter(id => SOURCES[id]); if (!ids.length) return "";
  return `<section class="noprint"><h3>${esc(t("g_more"))}</h3><ul class="list">${ids.map(id => { const s = SOURCES[id]; return `<li class="small"><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer"><b>${esc(s.t)}</b><span class="sr"> (${esc(t("ext"))})</span></a> · ${esc(s.org)}${srcKind(s)}</li>`; }).join("")}</ul></section>`; }

/* ================= v15: sector events and news feeds ================= */
const FEEDDEF = {items:[], hidden:[], updatedAt:0, by:""};
function feedItems(){ const db = S.feedDb || FEEDDEF, hid = db.hidden || [], map = {};
  FEED_SEED.forEach(x => { map[x.id] = x; }); (db.items || []).forEach(x => { if (x && x.id && x.title && /^https:\/\//.test(x.url || "")) map[x.id] = x; });
  return Object.keys(map).map(k => map[k]).filter(x => hid.indexOf(x.id) < 0); }
function feedUpdatedAt(){ const db = S.feedDb || {}; const seed = new Date(FEED_SEED_AT + "T12:00:00").getTime(); return Math.max(seed, db.updatedAt || 0); }
function fTitle(x){ return typeof x.title === "object" ? lxx(x.title) : x.title; }
function fText(x){ return x.kind === "news" ? (typeof x.summary === "object" ? lxx(x.summary) : (x.summary || "")) : (x.d ? lxx(x.d) : (x.desc || "")); }
function fSrc(x){ return FEED_SOURCES.find(s => s.id === x.src) || {n: x.srcName || x.src || "", url: ""}; }
function dOnly(s){ return s ? new Date((s.length === 7 ? s + "-15" : s.slice(0, 10)) + "T12:00:00") : null; }
function todayD(){ const d = new Date(); d.setHours(12, 0, 0, 0); return d; }
function fmtRange(a, b){ const s = dOnly(a), e = dOnly(b || a); if (!s) return ""; const o = {day:"numeric", month:"short", year:"numeric"};
  if (!e || e.getTime() === s.getTime()) return fmtDate(s, o); if (s.getFullYear() === e.getFullYear() && s.getMonth() === e.getMonth()) return s.getDate() + "–" + fmtDate(e, o); return fmtDate(s, {day:"numeric", month:"short"}) + " – " + fmtDate(e, o); }
function gcalHref2(x){ const f = s => s.replace(/-/g, ""), end = dOnly(x.end || x.start); end.setDate(end.getDate() + 1); const e = end.getFullYear() + String(end.getMonth() + 1).padStart(2, "0") + String(end.getDate()).padStart(2, "0");
  return "https://www.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(fTitle(x)) + "&dates=" + f(x.start.slice(0, 10)) + "/" + e + "&location=" + encodeURIComponent([x.city, x.country].filter(Boolean).join(", ")) + "&details=" + encodeURIComponent(x.url); }
function evModeChips(){ return `<div class="seg evmodes" role="tablist" aria-label="${esc(t("ev_h"))}" style="margin-bottom:14px">${["sector","news","member"].map(m => `<button class="chip" type="button" role="tab" data-act="evMode" data-v="${m}" aria-selected="${S.evMode === m}">${esc(tm("ev_modes", m))}</button>`).join("")}</div>`; }
function feedFilters(kind){ const f = S.feF;
  return `<div class="filters" style="margin:0 0 12px">${kind === "event" ? `<div class="field"><label for="feP">${esc(t("fe_period_l"))}</label><select id="feP" data-fe="period">${["upcoming","past"].map(p => `<option value="${p}"${f.period===p?" selected":""}>${esc(tm("fe_period", p))}</option>`).join("")}</select></div>` : ""}
    <div class="field"><label for="feT">${esc(t("g_topic"))}</label><select id="feT" data-fe="tag"><option value="all">${esc(t("fe_any_tag"))}</option>${Object.keys(T.en.fe_tags).map(k => `<option value="${k}"${f.tag===k?" selected":""}>${esc(tm("fe_tags", k))}</option>`).join("")}</select></div>
    <div class="field"><label for="feR">${esc(t("fe_region_l"))}</label><select id="feR" data-fe="region"><option value="all">${esc(t("fe_any_region"))}</option>${["rogeap","africa","global"].map(k => `<option value="${k}"${f.region===k?" selected":""}>${esc(tm("fe_region", k))}</option>`).join("")}</select></div>
    <div class="field wide"><label for="feQ">${esc(t("search"))}</label><input type="search" id="feQ" value="${esc(f.q || "")}" autocomplete="off"></div></div>`; }
function feedList(kind){ const f = S.feF, q = String(f.q || "").toLowerCase().trim(), td = todayD().getTime();
  let list = feedItems().filter(x => x.kind === kind && (f.tag === "all" || (x.tags || []).indexOf(f.tag) >= 0) && (f.region === "all" || x.region === f.region || (f.region === "africa" && x.region === "rogeap")) && (!q || [fTitle(x), fText(x), x.city, x.country, fSrc(x).n].join(" ").toLowerCase().indexOf(q) >= 0));
  if (kind === "event"){ list = list.filter(x => { const e = dOnly(x.end || x.start); return f.period === "past" ? e.getTime() < td && td - e.getTime() < 180 * DAY : e.getTime() >= td; });
    list.sort((a, b) => f.period === "past" ? dOnly(b.start) - dOnly(a.start) : dOnly(a.start) - dOnly(b.start)); }
  else list.sort((a, b) => dOnly(b.date) - dOnly(a.date));
  return list; }
function feEventCard(x){ const s = dOnly(x.start), e = dOnly(x.end || x.start), td = todayD().getTime(), now = s.getTime() <= td && td <= e.getTime(), src = fSrc(x);
  return `<li class="fecard${now ? " now" : ""}"><div class="fedate" aria-hidden="true"><b>${s.getDate()}</b><span>${esc(fmtDate(s, {month:"short"}))}</span><span class="tiny">${s.getFullYear()}</span></div>
    <div class="grow" style="min-width:0"><div class="meta">${now ? `<span class="tag new">● ${esc(t("fe_now"))}</span>` : ""}${(x.tags || []).map(k => `<span class="rolechip">${esc(tm("fe_tags", k))}</span>`).join("")}<span class="tag grey">${esc(tm("fe_region", x.region || "global"))}</span></div>
      <h3 class="fetitle">${esc(fTitle(x))}</h3><p class="small muted">${esc(fmtRange(x.start, x.end))}${x.city || x.country ? " · " + esc([x.city, x.country].filter(Boolean).join(", ")) : ""} · ${esc(src.n)}</p>
      ${fText(x) ? `<p class="small" style="margin-top:4px">${esc(fText(x))}</p>` : ""}${x.imported ? `<p class="tiny muted">${esc(t("fe_src_lang"))}</p>` : ""}
      <div class="row" style="margin-top:8px"><a class="btn ghost sm" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(t("fe_site"))}<span class="sr"> (${esc(t("ext"))})</span></a>${x.ics ? `<a class="btn ghost sm" href="${esc(x.ics)}" target="_blank" rel="noopener noreferrer">${esc(t("fe_ics"))}<span class="sr"> (${esc(t("ext"))})</span></a>` : ""}${e.getTime() >= td ? `<a class="btn ghost sm" href="${esc(gcalHref2(x))}" target="_blank" rel="noopener noreferrer">${esc(t("fe_gcal"))}<span class="sr"> (${esc(t("ext"))})</span></a>` : ""}${S.isAdmin ? `<button class="btn ghost sm" type="button" data-act="feHide" data-k="${esc(x.id)}">${esc(t("fe_remove"))}</button>` : ""}</div></div></li>`; }
function feNewsCard(x){ const d = dOnly(x.date), src = fSrc(x);
  return `<li class="fenews"><div class="meta"><span>${esc(x.date && x.date.length === 7 ? fmtDate(d, {month:"long", year:"numeric"}) : fmtDate(d, {day:"numeric", month:"short", year:"numeric"}))}</span><span>${esc(src.n)}</span>${(x.tags || []).map(k => `<span class="rolechip">${esc(tm("fe_tags", k))}</span>`).join("")}<span class="tag grey">${esc(tm("fe_region", x.region || "global"))}</span></div>
    <h3 class="fetitle">${esc(fTitle(x))}</h3>${fText(x) ? `<p class="small" style="margin-top:4px">${esc(fText(x))}</p>` : ""}${x.imported ? `<p class="tiny muted">${esc(t("fe_src_lang"))}</p>` : ""}
    <div class="row" style="margin-top:8px"><a class="btn ghost sm" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(t("nw_read"))}<span class="sr"> (${esc(t("ext"))})</span></a>${S.isAdmin ? `<button class="btn ghost sm" type="button" data-act="feHide" data-k="${esc(x.id)}">${esc(t("fe_remove"))}</button>` : ""}</div></li>`; }
function feedSourcesHtml(kind){ const ss = FEED_SOURCES.filter(s => s.kinds.indexOf(kind === "event" ? "events" : "news") >= 0);
  return `<details class="trbox" style="margin-top:16px"><summary><b>${esc(t("fe_src_h"))}</b></summary><p class="small muted" style="margin-top:6px">${esc(t("fe_auto"))}</p><ul class="list">${ss.map(s => `<li class="small"><b>${esc(s.n)}</b> ${(s.tags || []).map(k => `<span class="rolechip">${esc(tm("fe_tags", k))}</span>`).join("")}<div class="row" style="margin-top:4px"><a class="linkbtn small" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(t("fe_src_site"))}</a>${s.events ? ` · <a class="linkbtn small" href="${esc(s.events)}" target="_blank" rel="noopener noreferrer">${esc(t("fe_src_events"))}</a>` : ""}${s.news ? ` · <a class="linkbtn small" href="${esc(s.news)}" target="_blank" rel="noopener noreferrer">${esc(t("fe_src_news"))}</a>` : ""}${s.ics ? ` · <span class="muted">ICS</span>` : ""}</div></li>`).join("")}</ul></details>`; }
function renderFeeds(r){ const kind = S.evMode === "news" ? "news" : "event";
  r.innerHTML = `<section aria-labelledby="feH">${evModeChips()}<header style="margin-bottom:10px"><h2 id="feH" style="font-size:1.5rem">${esc(kind === "news" ? t("nw_h") : t("fe_h"))}</h2><p class="muted small" style="margin-top:4px">${esc(kind === "news" ? t("nw_p") : t("fe_p"))}</p>
    <p class="tiny muted" style="margin-top:4px">${esc(t("fe_updated", fmtDate(feedUpdatedAt(), {day:"numeric", month:"long", year:"numeric"})))}</p></header>
    ${feedFilters(kind)}<div id="r-feed2" aria-live="polite"></div>${feedSourcesHtml(kind)}</section>`;
  updateFeeds(); }
function updateFeeds(){ const r = $("#r-feed2"); if (!r) return; const kind = S.evMode === "news" ? "news" : "event", list = feedList(kind), f = S.feF, hasF = !!(f.tag !== "all" || f.region !== "all" || String(f.q || "").trim());
  r.innerHTML = list.length ? `<div class="resultbar"><span class="muted small">${fmtNum(list.length)}</span>${hasF ? `<button class="linkbtn small" type="button" data-act="clearFeF">${esc(t("clear"))}</button>` : ""}</div><ul class="list felist">${list.map(kind === "news" ? feNewsCard : feEventCard).join("")}</ul>` : `<div class="empty"><p class="muted">${esc(kind === "news" ? t("nw_none") : t("fe_none"))}</p>${hasF ? `<button class="btn ghost sm" type="button" data-act="clearFeF">${esc(t("clear"))}</button>` : ""}</div>`; }
/* ---- feed parsing (RSS 2.0, Atom, iCalendar) ---- */
function stripHtml(s){ try { return (new DOMParser().parseFromString("<body>" + String(s || "") + "</body>", "text/html").body.textContent || "").replace(/\s+/g, " ").trim(); } catch(e){ return String(s || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim(); } }
function isoDate(v){ if (!v) return ""; const m = String(v).match(/^(\d{4})(\d{2})(\d{2})/); if (m) return m[1] + "-" + m[2] + "-" + m[3]; const d = new Date(v); return isNaN(d) ? "" : d.toISOString().slice(0, 10); }
function parseFeedText(txt){ const s = String(txt || "").trim(), out = [];
  if (/BEGIN:VCALENDAR/i.test(s)){ const un = s.replace(/\r?\n[ \t]/g, ""); (un.split(/BEGIN:VEVENT/i).slice(1)).forEach(blk => { const g = k => { const m = blk.match(new RegExp("^" + k + "(?:;[^:\\r\\n]*)?:(.*)$", "mi")); return m ? m[1].trim().replace(/\\n/g, " ").replace(/\\,/g, ",").replace(/\\;/g, ";") : ""; };
      const start = isoDate(g("DTSTART")); let end = isoDate(g("DTEND")); if (end && /VALUE=DATE/i.test(blk.match(/^DTEND[^\r\n]*/mi) || "")){ const d = new Date(end + "T12:00:00"); d.setDate(d.getDate() - 1); end = d.toISOString().slice(0, 10); }
      const loc = g("LOCATION"), url = g("URL") || ((g("DESCRIPTION").match(/https:\/\/[^\s"<>]+/) || [""])[0]);
      if (g("SUMMARY") && start) out.push({kind:"event", title:g("SUMMARY").slice(0, 200), start, end: end || start, city: loc.split(",")[0].slice(0, 80), country: loc.split(",").slice(-1)[0].trim().slice(0, 60), url, desc: stripHtml(g("DESCRIPTION")).slice(0, 400), uid: g("UID")}); });
    return out; }
  let doc; try { doc = new DOMParser().parseFromString(s, "application/xml"); } catch(e){ return out; }
  if (!doc || doc.getElementsByTagName("parsererror").length) return out;
  const items = Array.prototype.slice.call(doc.getElementsByTagName("item")), entries = Array.prototype.slice.call(doc.getElementsByTagName("entry"));
  const tx = (el, n) => { const c = el.getElementsByTagName(n)[0]; return c ? (c.textContent || "").trim() : ""; };
  items.forEach(it => { const date = isoDate(tx(it, "pubDate") || tx(it, "dc:date")); out.push({kind:"news", title: stripHtml(tx(it, "title")).slice(0, 200), url: tx(it, "link") || tx(it, "guid"), date, summary: stripHtml(tx(it, "description")).slice(0, 400), uid: tx(it, "guid")}); });
  entries.forEach(it => { const ln = Array.prototype.slice.call(it.getElementsByTagName("link")).find(l => !l.getAttribute("rel") || l.getAttribute("rel") === "alternate"); out.push({kind:"news", title: stripHtml(tx(it, "title")).slice(0, 200), url: ln ? ln.getAttribute("href") : "", date: isoDate(tx(it, "updated") || tx(it, "published")), summary: stripHtml(tx(it, "summary") || tx(it, "content")).slice(0, 400), uid: tx(it, "id")}); });
  return out.filter(x => x.title); }
function feedMutate(fn){ return mutate("feeds/state", FEEDDEF, d => { if (!Array.isArray(d.items)) d.items = []; if (!Array.isArray(d.hidden)) d.hidden = []; fn(d); d.items = d.items.slice(-400); d.hidden = d.hidden.slice(-400); d.updatedAt = Date.now(); d.by = S.uid; fitItems(d, "items", 230000); }); }
function feedAdminHtml(){ const n = ((S.feedDb || {}).items || []).length;
  return `<p class="muted small">${esc(t("fe_admin_p"))}</p><p class="tiny muted" style="margin-top:4px">${esc(t("fe_updated", fmtDate(feedUpdatedAt(), {day:"numeric", month:"long", year:"numeric"})))} · ${esc(t("fe_db_items", n))}</p>
    <div class="filters" style="margin:10px 0"><div class="field"><label for="feSrc">${esc(t("fe_src_pick"))}</label><select id="feSrc">${FEED_SOURCES.map(s => `<option value="${s.id}">${esc(s.n)}</option>`).join("")}<option value="other">—</option></select></div>
      <div class="field"><label for="feKind">${esc(t("fe_kind_l"))}</label><select id="feKind"><option value="auto">ICS → ${esc(tm("fe_kinds", "event"))} · RSS → ${esc(tm("fe_kinds", "news"))}</option><option value="event">${esc(tm("fe_kinds", "event"))}</option><option value="news">${esc(tm("fe_kinds", "news"))}</option></select></div>
      <div class="field"><label for="feTag">${esc(t("g_topic"))}</label><select id="feTag">${Object.keys(T.en.fe_tags).map(k => `<option value="${k}">${esc(tm("fe_tags", k))}</option>`).join("")}</select></div>
      <div class="field"><label for="feReg">${esc(t("fe_region_l"))}</label><select id="feReg">${["global","africa","rogeap"].map(k => `<option value="${k}">${esc(tm("fe_region", k))}</option>`).join("")}</select></div></div>
    <div class="field"><label for="feTxt">${esc(t("fe_paste"))}</label><textarea id="feTxt" style="min-height:140px;font-family:monospace;font-size:.85rem" spellcheck="false"></textarea></div>
    <div class="row" style="margin-top:8px"><button class="btn" type="button" data-act="feParse">${esc(t("fe_parse"))}</button><span class="small muted" id="feStatus" role="status"></span></div>
    <div id="r-feprev" style="margin-top:10px"></div>
    <details class="trbox" style="margin-top:16px"><summary><b>${esc(t("fe_manual"))}</b></summary>
      <div class="filters" style="margin-top:10px"><div class="field wide"><label for="fmT">${esc(t("fe_f_title"))}</label><input type="text" id="fmT" maxlength="200"></div>
        <div class="field"><label for="fmK">${esc(t("fe_kind_l"))}</label><select id="fmK"><option value="event">${esc(tm("fe_kinds", "event"))}</option><option value="news">${esc(tm("fe_kinds", "news"))}</option></select></div>
        <div class="field"><label for="fmS">${esc(t("fe_f_start"))}</label><input type="date" id="fmS"></div><div class="field"><label for="fmE">${esc(t("fe_f_end"))}</label><input type="date" id="fmE"></div>
        <div class="field"><label for="fmC">${esc(t("fe_f_city"))}</label><input type="text" id="fmC" maxlength="80"></div><div class="field"><label for="fmCo">${esc(t("fe_f_country"))}</label><input type="text" id="fmCo" maxlength="60"></div>
        <div class="field wide"><label for="fmU">${esc(t("fe_f_url"))}</label><input type="url" id="fmU" maxlength="500" inputmode="url"></div><div class="field wide"><label for="fmD">${esc(t("fe_f_summary"))}</label><textarea id="fmD" maxlength="400" style="min-height:70px"></textarea></div></div>
      <p class="err" id="e-fm" role="alert"></p><button class="btn" type="button" data-act="feManual">${esc(t("fe_save"))}</button></details>`; }
function feBuildItems(parsed){ const src = ($("#feSrc") || {}).value || "other", kindSel = ($("#feKind") || {}).value || "auto", tag = ($("#feTag") || {}).value || "ewaste", reg = ($("#feReg") || {}).value || "global";
  return parsed.filter(p => /^https:\/\//.test(p.url || "")).map(p => { const kind = kindSel === "auto" ? p.kind : kindSel, id = "imp_" + hash((p.uid || "") + "|" + p.url + "|" + p.title);
    return kind === "event" ? {id, kind:"event", src, title:p.title, start:p.start || p.date, end:p.end || p.start || p.date, city:p.city || "", country:p.country || "", url:p.url, desc:p.desc || p.summary || "", tags:[tag], region:reg, imported:true}
      : {id, kind:"news", src, title:p.title, date:p.date || p.start || isoDate(Date.now()), url:p.url, summary:p.summary || p.desc || "", tags:[tag], region:reg, imported:true}; }).filter(x => (x.kind === "event" ? x.start : x.date)); }

/* ================= v16: enrichments ================= */
function listingStrength(f){ const c = {title: String(f.title || "").trim().length >= 10, desc: String(f.description || "").trim().length >= 60, photo: ((f.photos || []).length + (f.newPhotos || []).length) > 0, price: f.type !== "supply" || f.priceType === "free" || String(f.price).trim() !== "", qty: f.type === "service" || String(f.quantity).trim() !== "", city: String(f.city || "").trim().length > 0};
  const ks = Object.keys(c), n = ks.filter(k => c[k]).length; return {pct: Math.round(n * 100 / ks.length), miss: ks.filter(k => !c[k])}; }
function strengthHtml(f){ if (!f || f.type === "discussion") return ""; const s = listingStrength(f);
  return `<div class="lstrength"><div class="row between"><b class="small">${esc(t("ls_h"))}</b><b class="small">${s.pct}%</b></div><div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${s.pct}" aria-label="${esc(t("ls_h"))}"><span style="width:${s.pct}%"></span></div>
    ${s.miss.length ? `<ul class="small" style="margin:6px 0 0;padding-left:18px">${s.miss.map(k => `<li>${esc(tm("ls_tips", k))}</li>`).join("")}</ul>` : `<p class="small" style="margin-top:6px">✓ ${esc(t("ls_ok"))}</p>`}</div>`; }
function certState(){ const done = readSet(), read = GUIDES.filter(g => done[g.k]).length, best = Math.max(+S.prefs.quizBest || 0, +LS.get("quizBest", 0) || 0); return {read, total: GUIDES.length, best, ok: read >= GUIDES.length && best >= 75}; }
function certCardHtml(){ const c = certState();
  return `<div class="panel certcard"><div class="row between" style="align-items:flex-start"><div><b>🎓 ${esc(t("cert_h"))}</b><p class="small muted" style="margin-top:4px">${esc(t("cert_p"))}</p></div></div>
    <div class="meter" style="margin-top:8px" role="progressbar" aria-valuemin="0" aria-valuemax="${c.total}" aria-valuenow="${c.read}" aria-label="${esc(t("cert_lessons", c.read, c.total))}"><span style="width:${Math.round(c.read * 100 / c.total)}%"></span></div>
    <p class="small" style="margin-top:6px">${esc(t("cert_lessons", c.read, c.total))} · ${esc(t("cert_quiz", c.best))}</p>
    ${c.ok && S.downloads ? `<button class="btn sm" type="button" data-act="certDl" style="margin-top:8px">${esc(t("cert_dl"))}</button>` : ""}</div>`; }
async function downloadCert(){ const c = certState(); if (!c.ok || !S.downloads) return; const me = myP() || {}, name = me.name || t("cert_member");
  try { const lib = await loadJsPDF(); const doc = new lib.jsPDF({orientation:"landscape", unit:"mm", format:"a4"}); const W = 297, H = 210, g = [30,91,68], a = [242,183,5];
    doc.setFillColor.apply(doc, g); doc.rect(0, 0, W, H, "F"); doc.setFillColor(255, 255, 255); doc.rect(10, 10, W - 20, H - 20, "F"); doc.setDrawColor.apply(doc, a); doc.setLineWidth(1.5); doc.rect(15, 15, W - 30, H - 30, "S");
    const ctr = (s, y, sz, st, col) => { doc.setFont("helvetica", st || "normal"); doc.setFontSize(sz); doc.setTextColor.apply(doc, col || [23,35,29]); doc.splitTextToSize(pdfSafe(s), W - 70).forEach((l, i) => doc.text(l, W / 2, y + i * sz * 0.45, {align:"center"})); };
    ctr("E-Waste Link", 36, 14, "bold", g); ctr(t("cert_title"), 58, 30, "bold", g); ctr(name, 88, 24, "bold"); ctr(t("cert_body"), 104, 13, "normal", [85,100,91]);
    ctr(t("cert_lessons", c.read, c.total) + "  ·  " + t("cert_score", c.best), 132, 12); ctr(t("cert_date", fmtDate(Date.now(), {day:"numeric", month:"long", year:"numeric"})), 150, 11, "normal", [85,100,91]);
    const code = "EWL-" + hash((S.uid || "") + "|" + name + "|" + new Date().toISOString().slice(0, 10)).toUpperCase(); ctr(t("cert_code", code), 178, 9, "normal", [85,100,91]);
    await S.downloads.save({filename: "e-waste-link-certificate.pdf", data: doc.output("blob")}); toast(t("export_done")); }
  catch(e){ if (!e || e.code !== "declined") toast(t("hb_pdf_fail"), true); } }
function corrBtn(country, name){ return canAct() ? `<button class="linkbtn tiny" type="button" data-act="corr" data-k="${esc(country + ": " + name)}">${esc(t("corr"))}</button>` : ""; }
function myAllCsv(){ const rows = [["record","title_or_text","date","status_or_detail","country","link_or_counterparty"]];
  S.listings.filter(l => l.owner === S.uid && !l._legacy).forEach(l => rows.push(["listing", l.title, new Date(l.createdAt || 0).toISOString(), tm("st", stOf(l)), l.country, ART_URL + "#l-" + l.id]));
  myDeals().forEach(d => rows.push(["deal", (findL(d.owner + "|" + d.lid) || {}).title || d.lid, new Date(d.at).toISOString(), (d.qty || "") + " " + (d.unit || "") + (isConfirmed(d) ? " · confirmed" : ""), d.country || "", nameOf(d.owner === S.uid ? d.with : d.owner)]));
  S.topics.filter(x => x.owner === S.uid).forEach(x => rows.push(["discussion", x.title, new Date(x.at).toISOString(), t("fo_replies", repliesOf(x.key).length), x.country || "", ART_URL + "#t-" + x.id]));
  S.freplies.filter(x => x.by === S.uid).forEach(x => rows.push(["reply", x.body, new Date(x.at).toISOString(), (S.topics.find(y => y.key === x.t) || {}).title || "", "", ""]));
  S.events.filter(e => e.owner === S.uid).forEach(e => rows.push(["event", e.title, e.date, e.time || "", e.country || "", e.city || ""]));
  return csv(rows); }
function dataHealthHtml(){ const now = Date.now(), act = S.listings.filter(l => !lHidden(l) && stOf(l) === "active");
  const v = {nophoto: act.filter(l => !(l.photos || []).length).length, expiring: act.filter(l => (l.renewedAt || l.createdAt || 0) + EXPIRE_DAYS * DAY - now <= 14 * DAY).length,
    weakprof: Object.keys(S.profiles).filter(u => S.profiles[u] && S.profiles[u].name && publicCompleteness(S.profiles[u]) < 60).length,
    oldrep: S.reports.filter(r => S.mod.resolved.indexOf(r.key) < 0 && now - (r.at || now) > 7 * DAY).length, feedage: Math.floor((now - feedUpdatedAt()) / DAY), unans: S.topics.filter(x => !repliesOf(x.key).length && !isHidden(x.key)).length};
  const warn = k => k === "feedage" ? v[k] > 30 : k === "oldrep" ? v[k] > 0 : false;
  return `<section class="section"><h3>${esc(t("dh_h"))}</h3><div class="stats">${Object.keys(v).map(k => `<div class="stat${warn(k) ? " warn" : ""}"><b>${fmtNum(v[k])}</b><span class="muted small">${esc(tm("dh", k))}</span><span class="tiny ${warn(k) ? "bad" : "muted"}">${esc(warn(k) ? t("dh_warn") : t("dh_ok"))}</span></div>`).join("")}</div></section>`; }

  boot();
  return {
    setAuth,
    unmount() {
      bridge.clearSubscriptions();
      if (dirtyT) { clearTimeout(dirtyT); dirtyT = null; }
      Object.keys(debounced).forEach(k => clearTimeout(debounced[k]));
      dlg.removeEventListener("close", afterClose);
      dlg.removeEventListener("click", onDlgClick);
      _docListeners.forEach(([type, fn, opts]) => document.removeEventListener(type, fn, opts));
      _winListeners.forEach(([type, fn, opts]) => window.removeEventListener(type, fn, opts));
      const sc = document.querySelector(".dlg-scrim");
      if (sc) sc.remove();
    }
  };
}
