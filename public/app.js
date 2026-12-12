'use strict';
/* ============================================================
   Beauty & Me — standalone shop frontend (vanilla JS, no deps)
   API contract: same origin, /api prefix (see task spec).
   Customer views NEVER show stock quantities — only the
   in_stock boolean ("Stock ရှိပါတယ်" / "ကုန်ပြီ").
   Stock quantities appear ONLY in the Manage catalog.
   ============================================================ */

/* ---------------- i18n ---------------- */
const I18N = {
  my: {
    nav_home: 'Home', nav_shop: 'ဆိုင်', nav_orders: 'အော်ဒါများ', nav_manage: 'Manage',
    nav_cart: 'ခြင်းတောင်း', nav_wishlist: 'အကြိုက်ဆုံး',
    nav_checkout: 'ငွေချေ',
    mtab_dashboard: 'Dashboard', mtab_orders: 'အော်ဒါများ', mtab_users: 'အသုံးပြုသူများ',
    mtab_catalog: 'ပစ္စည်းများ', mtab_coupons: 'Coupon များ', mtab_vip: 'VIP',
    mtab_banner: 'Banner', mtab_payments: 'ငွေပေးချေမှု', mtab_applink: 'App link',
    mtab_woocommerce: 'WooCommerce', mtab_activity: 'လှုပ်ရှားမှု', mtab_devices: 'စက်ပစ္စည်းများ',
    // Daily Check-in (fix-batch-93): weekly 1,000 Ks coupon for a 7-day streak.
    checkin_title: 'Daily Check-in',
    checkin_row_hint: '၇ ရက် ပြည့်ရင် 1,000 Ks Coupon ရမယ်',
    checkin_days_streak: 'ရက် ဆက်တိုက်',
    checkin_done_today: 'ဒီနေ့ လုပ်ပြီးပြီ',
    checkin_coupon_many: 'စောင်',
    checkin_subtitle: 'နေ့တိုင်း ဝင်ပြီး Check-in လုပ်ပါ',
    checkin_reward_line: '၇ ရက် ပြည့်ရင် 1,000 Ks Coupon — တခြား discount တွေနဲ့လည်း ပေါင်းသုံးလို့ရတယ်',
    checkin_do: 'Check-in လုပ်မယ်',
    checkin_done_btn: 'ဒီနေ့ လုပ်ပြီးပါပြီ',
    checkin_earned: 'Coupon ရပြီ!',
    checkin_my_coupons: 'ငါ့ Coupon တွေ',
    checkin_no_coupons: 'Coupon မရှိသေးပါ — ၇ ရက် ဆက်တိုက် လုပ်ရင် ရမယ်',
    checkin_min_note: 'Coupon သုံးရန် order အနည်းဆုံး 50,000 Ks ရှိရမယ်',
    checkin_next_reward: 'နောက် Coupon ရဖို့',
    checkin_days: 'ရက်',
    checkin_use_title: 'Daily Check-in Coupon များ',
    checkin_use_hint: 'Order 50,000 Ks ပြည့်မှ သုံးလို့ရမယ်',
    checkin_more_needed: 'Ks လိုသေးတယ်',
    checkin_discount: 'Check-in လျှော့ဈေး', promo_discount: 'Medicube လျှော့ဈေး', revlon_discount: 'Revlon လျှော့ဈေး',
    mega_sale_discount: 'Mega Sale လျှော့ဈေး', mega_sale_badge: 'Mega Sale −12%', mega_sale_live: 'SALE LIVE',
    mega_sale_starts_in: 'Sale စရန် ကျန်ချိန်', mega_sale_ends_in: 'Sale ပြီးရန် ကျန်ချိန်',
    mega_sale_terms: 'VIP discount နဲ့ တခြား promotion တွေနဲ့ တွဲသုံးလို့ မရပါ', mega_sale_details: 'အသေးစိတ်',
    mega_sale_view_sale: 'Sale ပစ္စည်းတွေ ကြည့်မယ်', mega_sale_starts_at: 'Dec 11 ည 8 နာရီမှာ စမယ်',
    // fb117: sale limit qty
    sale_limit_remaining: 'Sale ဈေးနဲ့ {n} ခုပဲ ကျန်တယ်', sale_limit_qty: 'Sale limit qty',
    sale_limit_hint: 'ဗလာထားရင် ကန့်သတ်ချက် မရှိ — sale ဈေးနဲ့ ရောင်းမယ့် အရေအတွက်ပဲ ကန့်သတ်တယ်',
    sale_sold_of: 'Sale: {s}/{l} ခု ရောင်းပြီးသား', invalid_sale_limit: 'Sale limit qty မမှန်ပါ — 1 ဒါမှမဟုတ် ပိုကြီးတဲ့ ဂဏန်းပဲ ထည့်ပါ',
    medicube_promo_note: 'Promotion: Medicube ၁ ခု 10% · ၂ ခု 15% · ၃ ခုအထက် 20% off — cart ထဲမှာ အလိုအလျောက် လျှော့ပေးမယ် (ရောဝယ်လို့ရတယ်)',
    sale_limit_opt_hint: 'Option ပါတဲ့ ပစ္စည်းမှာ limit ကို option တစ်ခုချင်းစီမှာ ထားပါတယ် — Catalog ဇယားမှာ option ဘေးက အကွက်မှာ ထည့်ပါ',
    split_sale_units: '{d} ခု sale ဈေး + {f} ခု full ဈေး', split_mega_units: '{d} ခု Mega Sale ဈေး + {f} ခု full ဈေး', split_promo_units: '{d} ခု လျှော့ဈေး + {f} ခု full ဈေး',
    mega_sale_window: 'Dec 11 ည 8:00 → Dec 12 ည 24:00',
    checkin_invalid: 'Check-in coupon သုံးလို့ မရပါ — ထပ်စစ်ကြည့်ပါ',
    checkin_only_msg: 'Check-in coupon ကို Checkout မှာ ရွေးသုံးပါ',
    checkin_wd_mon: 'လာ', checkin_wd_tue: 'ဂါ', checkin_wd_wed: 'ဟူး', checkin_wd_thu: 'တေး',
    checkin_wd_fri: 'ကြာ', checkin_wd_sat: 'နေ', checkin_wd_sun: 'နွေ',
    checkout_empty: 'ခြင်းတောင်းထဲ ပစ္စည်း မရှိသေးပါ — အရင် ပစ္စည်း ရွေးပါ',
    account_title: 'ကျွန်ုပ်၏ အကောင့်', my_orders: 'ကျွန်ုပ်၏ အော်ဒါများ',
    change_password: 'Password ပြောင်းမယ်', current_password: 'လက်ရှိ Password',
    new_password: 'Password အသစ်', confirm_password: 'Password အသစ် (ထပ်ရိုက်ပါ)',
    password_changed: 'Password ပြောင်းပြီးပါပြီ', password_mismatch: 'Password အသစ်တွေ မတူပါ',
    wrong_password: 'လက်ရှိ Password မမှန်ပါ',
    forgot_password: 'Password မေ့သွားလား?', show_password: 'Password ကို ပြမယ်', hide_password: 'Password ကို ဖျုံးမယ်',
    forgot_help: 'ဆိုင်ကို Messenger (သို့) ဖုန်း 09765117366 နဲ့ ဆက်သွယ်ပါ — ဝန်ထမ်းက Password အသစ် ပြန်ပေးပါမယ်။',
    forgot_step1_title: 'Password ပြန်ယူမယ်',
    forgot_step1_hint: 'အကောင့် ဖွင့်ထားတဲ့ ဖုန်း နဲ့ နာမည် ရိုက်ပါ',
    forgot_continue: 'ဆက်သွားမယ်',
    forgot_no_match: 'ဖုန်း နဲ့ နာမည် မကိုက်ညီပါ — ဆိုင်ကို ဆက်သွယ်ပြီး Password ပြန်ချိန်းပေးပါမယ်။',
    forgot_call_shop: 'ဆိုင်ကို ဖုန်းဆက်မယ်',
    forgot_send_link: 'Reset link ပို့မယ်',
    forgot_send_to: 'ဒီ email ကို link ပို့ပေးပါမယ်:',
    forgot_enter_email: 'Reset link ပို့ဖို့ email ရိုက်ပါ',
    forgot_sent: 'Reset link ပို့ပေးပါပြီ — inbox (နဲ့ spam) စစ်ပါ။ Link က ၁ နာရီပဲ ခံပါတယ်။',
    forgot_mail_off: 'Email ပို့တဲ့ စနစ် မချိတ်ရသေးပါ — Messenger (သို့) ဖုန်းနဲ့ ဆိုင်ကို ဆက်သွယ်ပါ။',
    forgot_back: 'Login ပြန်သွားမယ်',
    email_optional: 'Email (မဖြစ်မနေ မဟုတ်ပါ)',
    email_saved: 'Email မှတ်ပေးပြီးပါပြီ',
    invalid_email: 'Email မမှန်ပါ',
    email_registered: 'ဒီ email ကို အကောင့် တစ်ခု သုံးထားပြီးပါပြီ',
    phone_registered: 'ဒီ ဖုန်းနံပါတ်နဲ့ အကောင့် ဖွင့်ပြီးသားပါ',
    too_many_attempts: 'အကြိမ်ရေ များနေပါတယ် — ခဏနေ ပြန်စမ်းပါ',
    view_coupons: 'Coupon များ ကြည့်မယ်', coupons_title: 'Coupon များ',
    use_coupon: 'သုံးမယ်', no_coupons_active: 'Coupon မရှိသေးပါ',
    percent_off: '% လျှော့', amount_off: 'Ks လျှော့',
    password_too_short: 'Password အနည်းဆုံး ၄ လုံး ရှိရပါမယ်',
    wishlist_title: 'အကြိုက်ဆုံး ပစ္စည်းများ', wishlist_empty: 'အကြိုက်ဆုံး ပစ္စည်းထဲ ပစ္စည်း မရှိသေးပါ',
    wish_add: 'အကြိုက်ဆုံး ထဲ ထည့်မယ်', wish_remove: 'အကြိုက်ဆုံး ကနေ ဖယ်မယ်',
    wish_added: 'အကြိုက်ဆုံး ထဲ ထည့်ပြီးပါပြီ', wish_removed: 'အကြိုက်ဆုံး ကနေ ဖယ်ပြီးပါပြီ',
    clear_filters: 'ဖယ်မယ်',
    search_ph: 'ရှာဖွေမည်…', search_btn: 'ရှာမယ်', search_all_for: '“{q}” ကို အကုန်ရှာမယ်',
    cart: 'ခြင်းတောင်း', login: 'အကောင့် ဝင်မယ်', logout: 'ထွက်မယ်', account: 'အကောင့်',
    delete_account: 'အကောင့်ဖျက်မယ်',
    delete_account_hint: 'အကောင့်ဖျက်လိုက်ရင် သင့်အမည်၊ ဖုန်း၊ လိပ်စာ၊ VIP နှင့် coupon များ အားလုံး ဖျက်သွားပါမည်။ မှာယူမှုမှတ်တမ်းများကိုမူ ဆိုင်မှတ်တမ်းအတွက် ကိုယ်ရေးအချက်အလက် မပါဘဲ သိမ်းထားပါမည်။ ဖျက်ပြီးရင် ပြန်ယူလို့မရပါ။',
    delete_account_confirm: 'အကောင့်ကို တကယ် ဖျက်မှာလား? အကောင့်၊ VIP နဲ့ coupon တွေ အားလုံး ပျောက်သွားမယ်။ ပြန်ယူလို့မရပါ။',
    delete_account_done: 'အကောင့်ဖျက်ပြီးပါပြီ',
    hero_tag: 'အလှအပ ပစ္စည်းများ — စိတ်ချယုံကြည်ရသော K-Beauty ဆိုင်',
    hero_banner: 'Hero banner ပုံ', hero_banner_hint: 'Home အပေါ်ဆုံး box မှာ ပြမယ့် ပုံ — promotion ပုံ တင်လို့ရတယ်။ ပုံ မရှိရင် စာပဲ ပြမယ်။', hero_upload: 'ပုံ တင်မယ်', hero_change: 'ပုံ ပြောင်းမယ်', hero_remove: 'ပုံ ဖြုတ်မယ်', hero_no_image: 'ပုံ မရှိသေးပါ', hero_saved: 'သိမ်းပြီးပါပြီ',
    best: 'အရောင်းရဆုံး', sale: 'လျှော့ဈေး', new: 'ပစ္စည်းအသစ်', all: 'ပစ္စည်းအားလုံး',
    view_all: 'အားလုံးကြည့်မယ်', more: 'နောက်ထပ် ပြမယ်',
    in_stock: 'Stock ရှိပါတယ်', out_stock: 'ကုန်ပြီ',
    no_image: 'ပုံ မရှိသေးပါ',
    add_cart: 'Cart ထဲ ထည့်မယ်', added: 'ခြင်းတောင်းထဲ ထည့်ပြီးပါပြီ', in_cart: 'ခြင်းထဲ ထည့်ပြီးပါပြီ', view_cart: 'ခြင်းထဲ ကြည့်မယ်',
    loading: 'တင်နေပါတယ်…', empty: 'ပစ္စည်းမရှိသေးပါ', error_load: 'တင်မရပါ။ ပြန်ကြိုးစားကြည့်ပါ။', server_waking: 'ဆာဗာ နိုးနေပါတယ် — ခဏစောင့်ပါ…',
    subtotal: 'Subtotal', discount: 'လျှော့ဈေး', total: 'Total',
    checkout: 'ငွေချေမယ်', cart_empty: 'ခြင်းတောင်းထဲ ပစ္စည်း မရှိသေးပါ',
    coupon_applied: 'Coupon သုံးပြီးပါပြီ', coupon_invalid: 'Coupon မမှန်ပါ',
    checkout_title: 'ငွေချေမည်',
    name: 'နာမည်', phone: 'ဖုန်း', phone2: 'ဒုတိယ ဖုန်း', phone2_hint: 'Rider ဆက်ဖို့ ဒုတိယ ဖုန်း (မရှိရင် ချန်ထားလို့ ရပါတယ်)', phone2_registered: 'ဒီဖုန်းနံပါတ်က တခြား account မှာ သုံးနေပါတယ်', phone2_same_as_primary: 'ဒုတိယ ဖုန်းက အဓိက ဖုန်းနဲ့ တူလို့ မရပါ', delivery_phone_pick: 'Rider ဆက်ရမယ့် ဖုန်း ရွေးပါ', address: 'လိပ်စာ', address_placeholder: 'အိမ်လိပ်စာ ဖြည့်ပါ',
    order_note: 'မှတ်ချက် (မလိုအပ်ပါ)', order_note_placeholder: 'ဥပမာ — ဘယ်နေ့ ပို့ပေးပါ၊ voucher မထည့်ပါနဲ့၊ ရုံးချိန်အတွင်း ပို့ပေးပါ', order_note_has: 'မှတ်ချက် ရှိပါတယ်', invalid_note: 'မှတ်ချက် အရမ်းရှည်နေပါတယ်',
    customer_info: 'ဝယ်သူ အချက်အလက်', delivery: 'ပို့ဆောင်မှု', payment: 'ငွေပေးချေမှု',
    delivery_inner: 'ရန်ကုန်', delivery_outer: 'မန္တလေး',
    delivery_outside: 'ရန်ကုန် အပြင် နှင့် မန္တလေး', delivery_pickup: 'ဆိုင်မှာ လာယူမယ်',
    fee_inner: 'ပို့ခ 4000 - 4500 Ks — ပစ္စည်းရောက်မှ ပေးပါ',
    fee_outer: 'ပို့ခ 4000 - 4500 Ks — ပစ္စည်းရောက်မှ ပေးပါ',
    fee_outside: 'ပို့ခ — ဆိုင်က ဖုန်းဆက်ပြီး အတည်ပြုပေးပါမယ်',
    fee_pickup: 'ဆိုင်မှာ လာယူ — ၃ ရက်အတွင်း Cash on Collection',
    cod: 'Cash on Delivery (COD)', transfer: 'Bank / Pay လွှဲမယ်',
    choose_account: 'ငွေလွှဲမည့် အကောင့် ရွေးပါ', copy: 'Copy', copied: 'ကူးပြီးပါပြီ',
    screenshot: 'ငွေလွှဲပြေစာ Screenshot တင်ပါ',
    screenshot_hint: 'ငွေလွှဲပြီးရင် Screenshot တင်မှ အော်ဒါ တင်လို့ရပါမယ်။ Screenshot မတင်ဘဲ အော်ဒါ တင်လို့မရပါ။',
    shot_upload_title: 'ငွေလွှဲပြီးရင် Screenshot ဒီမှာ တင်ပါ',
    shot_upload_sub: 'လွှဲပြီးသား Screenshot ပုံကို ရွေးပါ',
    shot_uploaded: 'Screenshot တင်ပြီးပါပြီ',
    shot_add_more: '+ နောက်တစ်ပုံ ထည့်မယ်',
    shot_hint_max: 'ငွေ ၂ ခါ ခွဲလွှဲထားရင် screenshot ၂ ပုံအထိ တင်လို့ရတယ်',
    shot_remove: 'ပုံ ဖျက်မယ်',
    shot_too_many: 'Screenshot ၂ ပုံအထိပဲ တင်လို့ရပါတယ်',
    place_order: 'အော်ဒါ တင်မယ်',
    order_success: 'အော်ဒါ တင်ပြီးပါပြီ!', order_id: 'အော်ဒါ နံပါတ်',
    transfer_note: 'လွှဲငွေသည် ပစ္စည်းဖိုး Total သာ ဖြစ်ပါတယ်။ ပို့ခကို ပစ္စည်းရောက်မှ ပေးပါ။',
    screenshot_required_err: 'Screenshot တင်ဖို့ လိုပါတယ်။ ငွေလွှဲ Screenshot တင်ပြီးမှ အော်ဒါ တင်ပါ။',
    screenshot_too_big: 'ပုံ file ကြီးလွန်းလို့ အော်ဒါ တင်မရပါ — ပုံကို ပြန်ရိုက်ပြီး တင်ပေးပါ။',
    order_failed: 'အော်ဒါ တင်မရပါ။ ပြန်ကြိုးစားကြည့်ပါ။',
    insufficient_stock: 'ပစ္စည်း stock မလုံလောက်ပါ။ အရေအတွက် လျှော့ပြီး ပြန်ကြိုးစားပါ။',
    orders_title: 'ကျွန်ုပ်၏ အော်ဒါများ', login_needed: 'အော်ဒါများ ကြည့်ဖို့ အကောင့် ဝင်ပါ။',
    no_orders: 'အော်ဒါမရှိသေးပါ', order_detail: 'အော်ဒါ အသေးစိတ်',
    register: 'Register', password: 'Password', auth_fail: 'ဖုန်း (သို့) Password မမှန်ပါ', too_many_registrations: 'ခဏစောင့်ပြီး ပြန်ဖွင့်ပေးပါ — ဒီ WiFi/လိုင်းကနေ တစ်နာရီမှာ account ၅ ခုထိ ဖွင့်လို့ရပါတယ်',
    coming_soon: 'App မကြာခင် လာပါမယ်',
    close: 'ပိတ်မယ်', remove: 'ဖယ်မယ်', save: 'သိမ်းမယ်', add: 'ထည့်မယ်', del: 'ဖျက်မယ်',
    saved: 'သိမ်းပြီးပါပြီ', deleted: 'ဖျက်ပြီးပါပြီ', confirm_delete: 'ဖျက်မှာ သေချာလား?',
    test: 'Test connection', preview: 'Preview', import: 'Import', confirm_import: 'Import လုပ်မှာ သေချာလား?',
    woo_disconnect: 'WooCommerce ဖြုတ်မယ်', confirm_disconnect: 'WooCommerce ချိတ်ဆက်မှုကို ဖြုတ်မှာ သေချာလား? ပြီးရင် Preview/Import လုပ်လို့ မရတော့ဘူး။', disconnected: 'WooCommerce ဖြုတ်ပြီးပါပြီ',
    qty: 'အရေအတွက်', stock_qty: 'Stock အရေအတွက်', price: 'ဈေး', sale_price: 'လျှော့ဈေး',
    filter_all: 'အကုန်', filter_in_stock: 'Stock ရှိ', filter_out_stock: 'ကုန်ပြီ', filter_sale: 'လျှော့ဈေး', filter_paused: 'ရပ်ထားတယ်', filter_all_brands: 'Brand အကုန်', selling: 'ရောင်းမယ်', paused: 'ရပ်ထားတယ်',
    add_product: 'ပစ္စည်း အသစ် ထည့်မယ်', product_name: 'ပစ္စည်း နာမည်', new_brand: 'Brand အသစ်…', new_category: 'Category အသစ်…', category: 'Category', edit_product: 'ပစ္စည်း ပြင်မယ်', description: 'ဖော်ပြချက်',
    excel_export: 'Excel ထုတ်မယ်', excel_import: 'Excel သွင်းမယ်', excel_preview: 'Preview — ပြောင်းမယ့် အချက်တွေ', excel_apply: 'အပ်မယ်', excel_cancel: 'မလုပ်တော့ဘူး', excel_imported: 'Excel သွင်းပြီးပါပြီ', excel_no_changes: 'ပြောင်းစရာ မရှိပါ', excel_to_change: 'ပြောင်းမယ်', excel_skipped: 'ကျော်သွားတယ်', excel_reason_no_id: 'ID မရှိပါ', excel_reason_unknown_id: 'ID မသိပါ', excel_reason_invalid_price: 'ဈေး မမှန်ပါ', excel_reason_invalid_sale_price: 'လျှော့ဈေး မမှန်ပါ', excel_reason_invalid_stock: 'Stock မမှန်ပါ', excel_reason_option_price: 'Option ဈေး — app ထဲမှာ ပြင်ပါ', excel_reason_option_stock: 'Option stock — app ထဲမှာ ပြင်ပါ',
    add_option: 'Option ထည့်မယ်', option_label: 'Size / Shade', product_added: 'ပစ္စည်း အသစ် ထည့်ပြီးပြီ',
    duplicate_product: 'ဒီ နာမည်နဲ့ ပစ္စည်း ရှိပြီးသားပါ', action_product_create: 'ပစ္စည်း အသစ် ထည့်တယ်',
    sale_staff: 'Sale Staff', make_staff: 'Sale Staff လုပ်မယ်', remove_staff: 'Sale Staff ဖြုတ်မယ်', staff_title: 'Sale Staff',
    staff_hint: 'Sale Staff က order ပဲ ကြည့်ရ/ပြင်ရ တယ် — Catalog, Coupon, Users တွေ မမြင်ရပါ',
    action_staff_add: 'Sale Staff ထည့်တယ်', action_staff_remove: 'Sale Staff ဖြုတ်တယ်', action_order_create: 'Order တင်တယ်',
    view_history: 'History ကြည့်မယ်',
    is_new: 'အသစ်', sale_featured: 'Sale ★', best_seller: 'အရောင်းရဆုံး', brand: 'Brand',
    manage_no_access: 'Manage ကို Manager အကောင့်နဲ့သာ သုံးနိုင်ပါတယ်။',
    wc_warn: 'key ကို chat မှာ ဘယ်တော့မှ မပို့ပါနဲ့',
    wc_configured: 'WooCommerce ချိတ်ပြီးပါပြီ', wc_not_configured: 'WooCommerce မချိတ်ရသေးပါ',
    wc_test_ok: 'ချိတ်ဆက်မှု အောင်မြင်ပါတယ်', wc_test_fail: 'ချိတ်ဆက်မှု မအောင်မြင်ပါ',
    woo_preview_first: 'အရင် Preview နှိပ်ပါ', woo_browser_blocked: 'ဘရောင်ဇာက WooCommerce ကို ဆက်သွယ်လို့ မရပါ',
    new_key: 'အသစ် key (ပြောင်းချင်မှ ဖြည့်ပါ)', new_secret: 'အသစ် secret (ပြောင်းချင်မှ ဖြည့်ပါ)',
    site_url: 'Site URL', consumer_key: 'Consumer Key', consumer_secret: 'Consumer Secret',
    matched: 'ကိုက်ညီသော ပစ္စည်း', pos_only: 'POS မှာသာ ရှိသော ပစ္စည်း', wc_only: 'WooCommerce မှာသာ ရှိသော ပစ္စည်း',
    mig_title: 'ပုံတွေ ဆိုင်ထဲ ရွှေ့မယ်',
    mig_intro: 'အခု ပုံတွေက အဟောင်း website မှာ ရှိနေတယ် — အဟောင်း site ကျသွားရင် ပုံတွေ မပေါ်ဘူး။ ဒီမှာ ရွှေ့လိုက်ရင် ပုံတွေ ဆိုင်ကိုယ်ပိုင် ဖြစ်သွားမယ်။',
    mig_status: 'WP ပုံ', mig_moved: 'ရွှေ့ပြီး', mig_noimg: 'ပုံမရှိ',
    mig_check: 'စစ်မယ်', mig_check_ok: 'ရတယ် — browser ကနေ ပုံဆွဲလို့ရတယ်။ အောက်က "ရွှေ့မယ်" နှိပ်ပါ။',
    mig_check_fail: 'browser ကနေ တိုက်ရိုက်ဆွဲမရဘူး — အောက်က ZIP နည်းနဲ့ ရွှေ့ပါ။',
    mig_move: 'ရွှေ့မယ်', mig_stop: 'ရပ်မယ်', mig_moving: 'ရွှေ့နေတယ်…',
    mig_done: 'ပြီးပါပြီ', mig_failed: 'မရတဲ့ ပုံများ',
    mig_zip_title: 'ZIP နဲ့ ရွှေ့မယ်',
    mig_zip_hint: 'WP admin ကနေ wp-content/uploads folder ကို ZIP နဲ့ ဒေါင်းပြီး ဒီမှာ တင်ပါ။',
    mig_zip_btn: 'ZIP တင်ပြီး ရွှေ့မယ်',
    mig_zip_done: 'ZIP ကနေ ရွှေ့ပြီးပါပြီ',
    mig_remove_title: 'WP ပုံတွေ အကုန် ဖြုတ်မယ်',
    mig_remove_hint: 'အဟောင်း website က ပုံတွေ (link တွေ) ကို ပစ္စည်းတွေကနေ အကုန် ဖြုတ်မယ်။ ပုံမရှိတဲ့ ပစ္စည်းတွေက "ပုံ မရှိသေးပါ" လို့ ပြမယ် — ဝန်ထမ်းတွေ ဘယ်ဟာ ပြန်ထည့်ရမလဲ သိရမယ်။ shop ထဲမှာ သိမ်းပြီးသား ပုံတွေကို မထိဘူး။',
    mig_remove_btn: 'WP ပုံတွေ အကုန် ဖြုတ်မယ်',
    confirm_remove_external: 'WP ပုံတွေ အကုန် ဖြုတ်မှာ သေချာလား? ပုံဖြုတ်လိုက်တဲ့ ပစ္စည်းတွေက "ပုံ မရှိသေးပါ" လို့ ပြမယ် — ဝန်ထမ်းတွေ ပြန်ထည့်မှ ပုံပြန်ပေါ်မယ်။',
    mig_removed: 'ဖြုတ်ပြီးပါပြီ',
    cleanup_orders_btn: 'စမ်းသပ် order တွေ အကုန် ဖျက်မယ်', cleanup_orders_hint: 'ဆိုင်ဖွင့်ခါနီး စမ်းသပ် order တွေကို တစ်ခါတည်း ရှင်းဖို့ — တစ်ကြိမ်သာ သုံးလို့ရတယ်', cleanup_orders_now: 'ခု ရှိတဲ့ order', cleanup_orders_confirm: 'order တွေ အကုန် ဖျက်မှာ သေချာလား? ပြန်မရဘူး။ User၊ VIP၊ coupon၊ ပစ္စည်း တွေ မထိပါဘူး။', cleanup_orders_done: 'ဖျက်ပြီးပါပြီ', action_orders_cleanup: 'စမ်းသပ် order တွေ ဖျက်တယ်', order_delete: 'ဖျက်မယ်', order_delete_confirm: 'ဒီ order ကို ဖျက်မှာ သေချာလား? ပြန်မရဘူး။', order_delete_done: 'Order ဖျက်လိုက်ပါပြီ', order_delete_delivered: 'ပို့ပြီးသား order ကို ဖျက်လို့မရပါ', action_order_delete: 'Order ဖျက်တယ်',
    action_image_migrate: 'ပုံတွေ ဆိုင်ထဲ ရွှေ့တယ်',
    products: 'ပစ္စည်းများ', orders: 'အော်ဒါများ', sales: 'ရောင်းအား', customers: 'ဝယ်သူများ',
    rename_title: 'Brand / Category ပြင်မယ်', rename_new_name: 'နာမည် အသစ်', rename_btn: 'ပြင်မယ်', rename_done: 'ပြင်ပြီးပါပြီ',
    period_today: 'ဒီနေ့', period_week: 'ဒီအပတ်', period_month: 'ဒီလ', period_all: 'အားလုံး',
    avg_order: 'တစ်အော်ဒါ ပျမ်းမျှ', pending_orders: 'စောင့်နေတဲ့ အော်ဒါ',
    fill_all: 'အချက်အလက် အကုန် ဖြည့်ပါ', fill_name: 'နာမည် ဖြည့်ပေးပါ', fill_phone: 'ဖုန်း နံပါတ် ဖြည့်ပေးပါ', fill_address: 'လိပ်စာ ဖြည့်ပေးပါ', invalid_phone: 'ဖုန်း နံပါတ် မမှန်ပါ', invalid_address: 'လိပ်စာ အရမ်းရှည်နေပါတယ်',
    coupon_code: 'Coupon code', coupon_type: 'အမျိုးအစား', coupon_value: 'တန်ဖိုး',
    percent: 'ရာခိုင်နှုန်း (%)', fixed: 'သတ်မှတ် ငွေ (Ks)',
    no_coupons: 'Coupon မရှိသေးပါ', account_name: 'အကောင့်နာမည်', account_number: 'အကောင့်နံပါတ်',
    note: 'မှတ်ချက်', play_store: 'Play Store လင့်', app_store: 'App Store လင့်',
    delivery_fee: 'ပို့ခ', pay_on_delivery: 'ပစ္စည်းရောက်မှ ပေးပါ',
    status: 'အခြေအနေ', date: 'ရက်စွဲ', items: 'ပစ္စည်းများ',
    status_pending: 'စောင့်ဆိုင်းနေတယ်', status_confirmed: 'အတည်ပြုပြီး', status_delivering: 'ပို့နေတယ်', status_delivered: 'ပို့ပြီးပြီ', status_cancelled: 'ပယ်ဖျက်ပြီး',
    search_orders: 'အော်ဒါ နံပါတ် / POS voucher / နာမည် / ဖုန်း ရှာမယ်…', search_users: 'နာမည် / ဖုန်း ရှာမယ်…',
    pos_voucher: 'POS voucher နံပါတ်', pos_voucher_hint: 'POS က ဖြတ်ထားတဲ့ voucher နံပါတ်', pos_voucher_missing: 'POS မဖြတ်ရသေးပါ', action_order_pos_voucher: 'POS voucher နံပါတ် ထည့်တယ်',
    all_statuses: 'Status အားလုံး', change_status: 'Status ပြောင်းမယ်', status_changed: 'Status ပြောင်းပြီးပါပြီ',
    screenshot: 'ငွေလွှဲ Screenshot', no_screenshot: 'Screenshot မရှိပါ',
    admin_note: 'Admin မှတ်ချက်', admin_note_hint: 'Customer က မြင်ရမယ် — ဥပမာ ပို့ခင် ဖုန်းဆက်ပါ၊ လက်ဆောင်ထုပ်ပေးပါ', admin_note_placeholder: 'Customer အတွက် မှတ်ချက် ရေးပါ…', admin_note_too_long: 'မှတ်ချက် အရမ်းရှည်နေပါတယ် (အက္ခရာ ၅၀၀ အတွင်း)',
    action_order_admin_note: 'Admin မှတ်ချက် ရေးတယ်', action_order_screenshot: 'ငွေလွှဲ Screenshot ထည့်တယ်', action_order_transfer: 'ငွေလွှဲ အခြေအနေ ပြောင်းတယ်', action_order_print: 'Voucher print ထုတ်တယ်',
    upload_screenshot: 'Screenshot တင်မယ်', screenshot_upload_hint: 'Messenger ကနေ ရထားတဲ့ screenshot ကို ရွေးပြီး တင်ပါ — ပြီးရင် အောက်က ငွေလွှဲပြီးပြီ ကို ရွေးပါ',
    transfer_paid: 'ငွေလွှဲပြီးပြီ', transfer_pending: 'ငွေလွှဲဖို့ ကျန်သေးတယ်', not_transfer_order: 'ဒီ order က Bank / Pay လွှဲတာ မဟုတ်ပါ',
    print_voucher: 'Print ထုတ်မယ်', print_hint: 'ဆိုင်က thermal printer ကို browser print ကနေ ထုတ်မယ် (80mm စာရွက်)',
    new_password: 'Password အသစ်', set_password: 'Password ချိန်းမယ်', password_changed: 'Password အသစ် ချိန်းပြီးပါပြီ — customer ကို အသစ်ကို ပြောပေးပါ',
    manager: 'Manager', owner: 'Owner', make_manager: 'Manager ပေးမယ်', remove_manager: 'Manager ဖြုတ်မယ်',
    managers_title: 'Manager များ', add_manager_ph: 'ဖုန်းနံပါတ် ထည့်ပါ (အရင် register လုပ်ထားရမယ်)',
    user_not_found: 'ဒီဖုန်းနဲ့ အကောင့် မရှိသေးပါ — အရင် register လုပ်ခိုင်းပါ',
    owner_only: 'Owner (095117366) ပဲ လုပ်နိုင်ပါတယ်', no_users: 'User မရှိသေးပါ',
    pw_reset_hint: 'ချိန်းပြီးရင် customer ကို Messenger / ဖုန်း နဲ့ password အသစ်ကို ပြောပေးပါ — customer က အသစ်နဲ့ ပြန်ဝင်ရမယ်',
    activity: 'လုပ်ဆောင်ချက် မှတ်တမ်း', search_activity: 'ရှာမယ် (voucher နံပါတ် / လူ / ပစ္စည်း)…', all_actions: 'လုပ်ဆောင်ချက် အားလုံး', no_activity: 'မှတ်တမ်း မရှိသေးပါ',
    action_order_status: 'Order status ပြောင်းတယ်', action_password_reset: 'Password ချိန်းပေးတယ်', action_manager_add: 'Manager ထည့်တယ်', action_manager_remove: 'Manager ဖြုတ်တယ်', action_product_update: 'ပစ္စည်း ပြင်တယ်', action_product_photo_add: 'ပစ္စည်း ပုံ ထည့်တယ်', action_product_photo_remove: 'ပစ္စည်း ပုံ ဖျက်တယ်', action_coupon_create: 'Coupon လုပ်တယ်', action_coupon_delete: 'Coupon ဖျက်တယ်', action_payments_update: 'Payment အကောင့် ပြင်တယ်', action_app_links_update: 'App link ပြင်တယ်', action_woocommerce_settings: 'WooCommerce setting ပြင်တယ်', action_woocommerce_import: 'WooCommerce ပုံ တင်တယ်', action_order_edit: 'Order ပစ္စည်း ပြင်တယ်', action_hero_banner_update: 'Hero banner ပုံ ပြောင်းတယ်',
    edit_items: 'ပစ္စည်း ပြင်မယ်', save_changes: 'သိမ်းမယ်', cancel: 'မလုပ်တော့ဘူး', no_items: 'ပစ္စည်း မရှိသေးပါ', order_locked: 'ပို့ပြီးသား / ပယ်ဖျက်ထားတဲ့ order ကို ပြင်လို့မရပါ', total_changed: 'Total ပြောင်းသွားတယ်', total_diff_hint: 'customer လွှဲထားတဲ့ ငွေ ကွာရင် Messenger နဲ့ ပြောပေးပါ',
    coupon: 'Coupon', apply: 'သုံးမယ်', remove_coupon: 'Coupon ဖြုတ်မယ်', coupon_invalid: 'Coupon မမှန်ပါ', action_order_coupon: 'Order coupon ပြင်တယ်',
    manager_hint: 'ဝန်ထမ်းက ဆိုင်မှာ အရင် register လုပ်ထားရမယ် (နာမည် + ဖုန်း) — ပြီးမှ ဒီမှာ ဖုန်းနံပါတ် ရိုက်ပြီး Add လုပ်ပါ',
    add_photo: 'ပုံထည့်မယ်', change_photo: 'ပုံပြောင်းမယ်', remove_photo: 'ပုံဖျက်မယ်',
    coupon_scope: 'Coupon သက်ရောက်မယ့် အရာ (မရွေးရင် ပစ္စည်းအားလုံးအတွက်)',
    scope_brands: 'Brand များ', scope_products: 'ပစ္စည်းများ', scope_customers: 'Customer များ (ဖုန်း)',
    scope_customers_hint: 'ဖုန်းနံပါတ် ရိုက်ပြီး Add လုပ်ပါ — မထည့်ရင် customer အားလုံးအတွက်',
    coupon_for_brands: 'ဒီ brand တွေအတွက်သာ', coupon_for_products: 'ဒီ ပစ္စည်းတွေအတွက်သာ',
    coupon_for_customers: 'သတ်မှတ်ထားတဲ့ customer တွေအတွက်သာ', coupon_for_all: 'ပစ္စည်းအားလုံးအတွက်',
    coupon_not_for_customer: 'ဒီ coupon က သတ်မှတ်ထားတဲ့ customer တွေအတွက်ပဲ သုံးလို့ရပါတယ်', coupon_not_yet_valid: 'ဒီ coupon က မစသေးပါ', coupon_expired: 'ဒီ coupon သက်တမ်းကုန်သွားပါပြီ',
    coupon_validity: 'သက်တမ်း', coupon_valid_from: 'စတင်မယ့် ရက်', coupon_valid_until: 'ပြီးဆုံးမယ့် ရက်', coupon_validity_hint: 'မဖြည့်ရင် ကန့်သတ်ချက် မရှိဘူး — ရက်က ရန်ကုန် အချိန်နဲ့', coupon_upcoming: 'မစသေးပါ', coupon_expired_tag: 'သက်တမ်းကုန်ပြီ', coupon_active_tag: 'အလုပ်လုပ်နေတယ်', coupon_inactive_tag: 'ပိတ်ထားတယ်', coupon_no_limit: 'ကန့်သတ်ချက် မရှိ', coupon_until: 'ထိ အကျိုးဝင်တယ်',
    coupon_usage_limit: 'လူ limit (ယောက်)', coupon_usage_limit_hint: 'မဖြည့်ရင် ကန့်သတ်ချက် မရှိ', coupon_new_customer_only: 'Customer အသစ်တွေအတွက်ပဲ', coupon_limit_reached: 'ဒီ coupon limit ပြည့်သွားပါပြီ', coupon_not_new_customer: 'ဒီ coupon က customer အသစ်တွေအတွက်ပဲ သုံးလို့ရပါတယ်', coupon_phone_required: 'ဖုန်း နံပါတ် ထည့်ပြီးမှ ဒီ coupon သုံးလို့ရပါတယ်', coupon_limit_prefix: 'လူ', coupon_limit_suffix: 'ယောက်ပဲ သုံးလို့ရတယ်', coupon_new_only_tag: 'Customer အသစ်တွေအတွက်ပဲ', coupon_used_label: 'သုံးထားတာ', coupon_vouchers: 'စောင်', coupon_discount_given: 'လျှော့ပေးပြီးသား', coupon_edit: 'ပြင်မယ်', action_coupon_update: 'Coupon ပြင်တယ်',
    coupon_product_qty: 'Qty limit', coupon_product_qty_hint: 'ပစ္စည်း တစ်ခု ချင်းစီ ဘေးက box မှာ အရေအတွက် ထည့်လို့ရတယ် — မဖြည့်ရင် ကန့်သတ်ချက် မရှိ', coupon_qty_cap_suffix: 'ခုထိပဲ', coupon_qty_sold: 'ခု ရောင်းပြီးသား',
    coupon_stackable: 'Sale ပစ္စည်းနဲ့ ထပ်သုံးလို့ရတယ်', coupon_stackable_hint: 'ပိတ်ထားရင် sale ဈေး ရှိနေတဲ့ ပစ္စည်းတွေကို coupon လျှော့မပေးဘူး', coupon_not_stackable: 'Sale ပစ္စည်းတွေ မပါဘူး',
    vip: 'VIP', vip_member: 'VIP Member', vip_card: 'VIP Card', vip_valid_until: 'သက်တမ်း', vip_expired: 'သက်တမ်း ကုန်သွားပါပြီ', vip_expiring_soon: 'သက်တမ်း ကုန်တော့မယ် — 200,000 ဖိုး ဝယ်ရင် သက်တမ်း တိုးမယ်', vip_discount: 'VIP လျှော့ဈေး', vip_birthday: 'မွေးနေ့', vip_birthday_once_hint: 'မွေးနေ့ တစ်ခါပဲ ထည့်လို့ရတယ် — မှားထည့်မိရင် ပြင်လို့မရပါ', vip_birthday_confirm: 'မွေးနေ့ {d} — သေချာလား? တစ်ခါပဲ ထည့်လို့ရတယ်, မှားရင် ပြင်လို့မရပါ', vip_birthday_already_set: 'မွေးနေ့ ထည့်ပြီးသားပါ — ပြင်လို့မရပါ', vip_birthday_month: 'မွေးနေ့လ အပို လျှော့ဈေး', vip_grant: 'VIP ပေးမယ်', vip_revoke: 'VIP ဖြုတ်မယ်', vip_extend: 'သက်တမ်း +၁ နှစ် တိုးမယ်', vip_expiry_date: 'သက်တမ်းကုန်ဆုံးရက်', vip_expiry_edit: 'သက်တမ်း ပြင်မယ်', vip_expiry_updated: 'သက်တမ်း ပြင်လိုက်ပါပြီ', vip_expiry_hint: 'ကတ်ပေါ်က သက်တမ်းကုန်ရက်ကို ရွေးပါ', vip_chip_6mo: '+၆ လ', vip_chip_1yr: '+၁ နှစ်', vip_chip_2yr: '+၂ နှစ်', vip_chip_from_current: 'လက်ရှိရက်ကနေ + ၁ နှစ်', vip_invalid_date: 'ရက် မမှန်ပါ', vip_settings: 'VIP Settings', vip_lifetime: 'စုစုပေါင်း ဝယ်ထားတာ', vip_grant_threshold: 'VIP ဖြစ်ဖို့ amount', vip_renewal_threshold: 'သက်တမ်း တိုးဖို့ amount', vip_validity_months: 'သက်တမ်း (လ)', vip_birthday_extra: 'မွေးနေ့ အပို %', vip_enabled: 'VIP အစီအစဉ် ဖွင့်ထားတယ်', vip_days_left: 'ရက် ကျန်တယ်', vip_days_left_pill: 'ရက် ကျန်သေးတယ်', vip_granted: 'VIP ပေးလိုက်ပါပြီ', vip_extended: 'သက်တမ်း တိုးလိုက်ပါပြီ', vip_not_vip: 'VIP မဟုတ်ပါ', vip_code: 'VIP Code', vip_scan_code: 'VIP Scan Code', vip_qr_tap: 'QR ကို နှိပ်ရင် barcode အကြီး ပွင့်တယ်', vip_scan_view: 'Barcode — Scan View', vip_scan_view_btn: 'Counter scanner အတွက် barcode အကြီး ဖွင့်မယ်', vip_scan_view_hint: 'Counter laser scanner အတွက် — laser scanner က QR ကို မဖတ်နိုင်ပါ။', vip_welcome_hi: 'မင်္ဂလာပါ', vip_welcome_save: 'VIP ဝယ်တိုင်း 5%–10% လျှော့ဈေး ရပါတယ်', vip_flip_hint: 'နိပ်ပြီး အကျိုးခံစားခွင့်တွေ ကြည့်ပါ · QR နိပ်ရင် barcode အကြီး ပွင့်တယ်', vip_benefits_title: 'VIP အကျိုးခံစားခွင့်များ', vip_every_order: 'ဝယ်တိုင်း', vip_above: 'ဖိုး အထက်', vip_pct_off: 'လျှော့', vip_benefit_sale: 'Sale ပစ္စည်း မပါ', vip_benefit_no_coupon: 'Coupon နဲ့ တွဲသုံးလို့ မရ', vip_benefit_show_code: 'ဆိုင်မှာ ဝယ်ရင် VIP Code ပြပါ', vip_once_only: 'တကြိမ်သာ', vip_birthday_used: 'ဒီနှစ် သုံးပြီးပါပြီ', vip_flip_back: 'ထပ်နိပ်ရင် အရှေ့ ပြန်လှည့်မယ်', filter_all: 'အားလုံး', filter_vip: 'VIP သီးသန့်', filter_expiring: 'သက်တမ်းနီးနေသူ', vip_tier_hint: 'Tier 1 က အမြဲ 0 Ks ကစတယ် — amount ကြီးလာတိုင်း % များလာရမယ်', action_vip_grant: 'VIP ပေးတယ်', action_vip_revoke: 'VIP ဖြုတ်တယ်', action_vip_extend: 'VIP သက်တမ်း တိုးတယ်', action_vip_expiry_update: 'VIP သက်တမ်း ပြင်တယ်', action_vip_birthday_update: 'VIP မွေးနေ့ ထည့်တယ်', action_vip_settings_update: 'VIP settings ပြင်တယ်', edit_name: 'နာမည် ပြင်မယ်', name_updated: 'နာမည် ပြင်လိုက်ပါပြီ', name_empty: 'နာမည် အလွတ် မဖြစ်ရပါ', action_user_name_update: 'Customer နာမည် ပြင်တယ်', user_delete: 'ဖျက်မယ်', user_delete_confirm: 'ဒီ user ကို ဖျက်မှာ သေချာလား?', user_deleted: 'User ဖျက်လိုက်ပါပြီ', product_delete: 'ဖျက်မယ်', product_delete_confirm: 'ဒီပစ္စည်းကို ဖျက်မှာ သေချာလား? ရောင်းပြီးသား voucher တွေက မပျက်ဘူး၊ မပြောင်းဘူး။', product_deleted: 'ပစ္စည်း ဖျက်လိုက်ပါပြီ', user_delete_has_orders: 'ဒီ user မှာ order ရှိသေးလို့ ဖျက်လို့မရပါ', user_delete_is_vip: 'VIP user ကို ဖျက်လို့မရပါ — အရင် VIP ဖြုတ်ပါ', user_delete_cannot_owner: 'Owner ကို ဖျက်လို့မရပါ', user_delete_cannot_self: 'ကိုယ့်အကောင့်ကို ဖျက်လို့မရပါ', action_user_delete: 'User ဖျက်တယ်', action_product_delete: 'ပစ္စည်း ဖျက်တယ်',
    sku: 'SKU / Barcode', scan: 'Scan', scan_title: 'Barcode စကင်ဖတ်မယ်', scan_hint: 'Barcode ကို ကင်မရာ ဘောင်ထဲ ထည့်ပြပါ', scan_failed: 'ဖတ်မရပါ — လက်နဲ့ ရိုက်ထည့်ပါ', duplicate_sku: 'ဒီ barcode ရှိပြီးသား ဖြစ်နေပါတယ်',
    coupon_no_eligible_items: 'ဒီ coupon က သတ်မှတ်ထားတဲ့ ပစ္စည်း / brand တွေအတွက်ပဲ သုံးလို့ရပါတယ် — cart ထဲမှာ အဲဒါတွေ မရှိသေးပါ',
    search_products_ph: 'ပစ္စည်း ရှာပါ…', no_products_found: 'ပစ္စည်း မတွေ့ပါ',
    shop_phone: 'ဖုန်း', shop_hours: 'ဖွင့်ချိန် — နေ့စဉ် မနက် ၉ နာရီ မှ ညနေ ၆ နာရီ',
    continue_shopping: 'ဆက်ပြီး ဈေးဝယ်မယ်', back_home: 'Home ပြန်မယ်',
    select_option: 'Option ရွေးပါ', search_products: 'ပစ္စည်း ရှာမယ်…',
    results: 'ခု တွေ့ပါတယ်', code: 'ကုဒ်',
    notif_title: 'အသိပေးချက်များ', notif_empty: 'အသိပေးချက် မရှိသေးပါ', notif_mark_all: 'အကုန် ဖတ်ပြီးပြီ လို့ မှတ်မယ်',
    devices_title: 'Device များ', devices_none: 'Device မရှိသေးပါ — staff တွေ app ကနေ အရင် login ဝင်ဖို့ လိုပါတယ်',
    devices_test: 'Test push ပို့မယ်', devices_testing: 'ပို့နေပါတယ်…',
    devices_test_ok: 'Test push ပို့ပြီးပါပြီ', devices_test_fail: 'Test push ပို့မရပါ',
    devices_status: 'Push အခြေအနေ', devices_this_device: 'ဒီဖုန်း',
    devices_apns: 'Apple push', devices_apns_ok: 'Apple push ချိတ်ပြီးပါပြီ', devices_apns_missing: 'Apple push မချိတ်ရသေးပါ — Render env APNS_KEY / APNS_KEY_ID / APNS_TEAM_ID လိုပါတယ်',
    devices_status_ok: 'Push ချိတ်ပြီးပါပြီ', devices_status_unknown: 'မစစ်ရသေးပါ — Test push နှိပ်ပြီး စစ်ပါ',
    devices_reason_not_configured: 'Push မချိတ်ရသေးပါ — service-account key မရှိပါ (Render env FIREBASE_SERVICE_ACCOUNT)',
    devices_reason_invalid_config: 'Push key မမှန်ပါ — Render env ထဲက service-account JSON စစ်ပါ',
    devices_reason_no_tokens: 'Staff device မရှိသေးပါ',
    devices_reason_send_failed: 'Push ပို့မရပါ',
    devices_staff: 'Staff', devices_last_seen: 'နောက်ဆုံး တွေ့တာ',
    mail_title: 'Email စနစ်', mail_status: 'Email အခြေအနေ', mail_from: 'ပို့တဲ့ mail',
    mail_last_send: 'နောက်ဆုံး ပို့တာ', mail_never_sent: 'ဆာဗာ စတင်ပြီးကတည်းက မပို့ရသေးပါ',
    mail_configured: 'ချိတ်ထားပြီးပါပြီ', mail_not_configured: 'မချိတ်ရသေးပါ',
    mail_test: 'Test mail ပို့မယ်', mail_testing: 'ပို့နေပါတယ်…',
    mail_test_ok: 'Test mail ပို့ပြီးပါပြီ — ဆိုင် Gmail inbox စစ်ပါ', mail_test_fail: 'Test mail ပို့မရပါ',
    mail_reason_timeout: 'Mail ဆာဗာ တုံ့ပြန်တာ ကြာနေပါတယ် (20 စက္ကန့်ကျော်) — connection တန်းလန်းဖြစ်နေတယ်',
    mail_reason_send_failed: 'Mail ပို့မရပါ — Gmail က လက်မခံပါ',
    mail_reason_not_configured: 'Email မချိတ်ရသေးပါ',
    in_store: 'ဆိုင်မှာ ငွေချေ',
    new_order: 'Order အသစ်',
    admin_created: 'Admin ဖွင့်ပေးတာ',
    mo_step_customer: '၁ · Customer',
    mo_step_products: '၂ · ပစ္စည်း',
    mo_step_delivery: '၃ · ပို့ဆောင် + ငွေချေ',
    mo_step_review: '၄ · စစ်ဆေး',
    mo_search_customer: 'ဖုန်းနံပါတ် (သို့) နာမည်နဲ့ ရှာပါ',
    mo_search_hint: 'account ရှိတဲ့ customer ကို ဖုန်း/နာမည်နဲ့ ရှာပါ — မတွေ့ရင် အောက်မှာ Customer အသစ် ဖွင့်ပေးနိုင်ပါတယ်',
    mo_no_customer: 'ဒီဖုန်း/နာမည်နဲ့ account မတွေ့ပါ',
    mo_new_customer: 'Customer အသစ် ဖွင့်မယ်',
    mo_new_customer_hint: 'ဖုန်း + နာမည်နဲ့ account အသစ် ဖွင့်ပေးမယ်။ Temp password ကို တစ်ခါပဲ ပြမယ် — customer ကို ပြောပေးပါ။',
    mo_use_customer: 'ဒီအကောင့်နဲ့ ဆက်မယ်',
    mo_vip_member: '💎 VIP Member',
    mo_search_products: 'ပစ္စည်း ရှာပါ (နာမည် / barcode)',
    mo_added_items: 'ရွေးထားတဲ့ ပစ္စည်းများ',
    mo_no_items: 'ပစ္စည်း မရွေးရသေးပါ',
    mo_no_products: 'ပစ္စည်း မတွေ့ပါ',
    mo_paused_tag: 'ရပ်ထားတယ်',
    mo_create_voucher: 'Voucher ဖွင့်မယ်',
    mo_created: 'Voucher ဖွင့်ပြီးပါပြီ',
    mo_temp_password: 'Temp Password (တစ်ခါပဲ ပြမယ်)',
    mo_temp_hint: 'Customer ကို ဒီ password နဲ့ login ဝင်ပြီး Account → Change Password မှာ ပြောင်းခိုင်းပါ',
    mo_in_my_orders: 'ဒီ order က customer ရဲ့ My Orders ထဲမှာ ပေါ်ပါပြီ',
    mo_another: 'နောက် Order ဖွင့်မယ်',
    mo_back_orders: 'Orders ကို ပြန်သွားမယ်',
    mo_back: '← နောက်သို့',
    mo_next: 'ရှေ့သို့ →',
    mo_address_required: 'လိပ်စာ ဖြည့်ပါ (သို့) ဆိုင်လာယူ ရွေးပါ',
    mo_name_required: 'နာမည် ဖြည့်ပါ',
    mo_phone_invalid: 'ဖုန်းနံပါတ် မမှန်ပါ (09xxxxxxxxx)',
    mo_created_by: 'ဖွင့်ပေးသူ', printed_by: 'ထုတ်ပေးသူ',
    mo_add: 'ထည့်မယ်',
    mo_transfer_paid: 'ငွေလွှဲပြီးပြီ',
    mo_transfer_pending: 'ငွေလွှဲဖို့ ကျန်သေးတယ်',
    mo_transfer_hint: 'Screenshot မလိုပါ — admin ကိုယ်တိုင် စစ်ပြီးသား။ လိုရင် ၂ ပုံအထိ တင်ထားလို့ရတယ်',
    push_banner_close: 'ပိတ်မယ်',
    // fb129: AI chat assistant
    mtab_aichat: 'AI Chat',
    chat_bubble_label: 'AI အကူအညီ',
    chat_greeting_pill: 'ဘာကူညီပေးရမလဲ? 💗',
    chat_title: 'Beauty & Me Assistant',
    chat_subtitle: 'အမြဲ ဖြေပေးနေပါတယ်',
    chat_greeting: 'မင်္ဂလာပါရှင့် 💗 Beauty & Me မှ ကြိုဆိုပါတယ်။ ဘာကူညီပေးရမလဲရှင့်?',
    chat_chip_find: 'ပစ္စည်းရှာချင်တယ်',
    chat_chip_delivery: 'ပို့ခ သိချင်တယ်',
    chat_chip_address: 'ဆိုင်လိပ်စာ',
    chat_chip_find_msg: 'ပစ္စည်း ရှာချင်ပါတယ်ရှင့်',
    chat_chip_delivery_msg: 'ပို့ခ ဘယ်လောက် ကျမလဲ သိချင်ပါတယ်ရှင့်',
    chat_chip_address_msg: 'ဆိုင်လိပ်စာ နဲ့ ဖွင့်ချိန် သိချင်ပါတယ်ရှင့်',
    chat_placeholder: 'မေးချင်တာ ရေးပါ…',
    chat_send: 'ပို့မယ်',
    chat_view: 'ကြည့်မယ်',
    chat_typing: 'ဖြေနေပါတယ်…',
    chat_error: 'တောင်းပန်ပါတယ်ရှင့် — အခု ဖြေလို့ မရသေးပါ။ Messenger မှာ မေးပေးပါနော်။',
    chat_messenger_btn: 'Messenger မှာ မေးမယ်',
    chat_too_long: 'စာ အရမ်းရှည်နေပါတယ် — တိုတိုလေး ရေးပေးပါနော်',
    chat_guest_limit: 'ဒီနေ့အတွက် အခမဲ့ မေးခွန်းတွေ ကုန်သွားပါပြီရှင့် 💗 Log in ဝင်ရင် တစ်နေ့ကို ပိုမေးလို့ရပါတယ် — ခဏလေးပဲ ကြာပါတယ်။',
    chat_member_limit: 'ဒီနေ့အတွက် မေးခွန်း အကန့်အသတ် ပြည့်သွားပါပြီရှင့် 💗 မနက်ဖြန် ထပ်မေးလို့ရပါတယ်။ အရေးကြီးရင် Messenger မှာ မေးပေးပါနော်။',
    chat_login_required: 'AI ကို မေးဖို့ Log in အရင် ဝင်ပေးပါရှင့် 💗 Log in ဝင်ရင် တစ်နေ့ကို မေးခွန်း ပိုများများ မေးလို့ရပါတယ်။',
    chat_login_btn: 'Log in ဝင်မယ်',
    ai_chat_title: 'AI Chat Assistant',
    ai_chat_hint: 'Website / App မှာ customer မေးတာတွေ AI က ဖြေပေးမယ်။ API key ကို Render Environment မှာ ANTHROPIC_API_KEY ဆိုပြီး ထည့်ရမယ် — key မရှိရင် chat ခလုတ် မပေါ်ပါ။',
    ai_chat_enabled: 'Chat ဖွင့်ထားမယ်',
    ai_chat_daily_cap: 'တစ်နေ့ message အကန့်အသတ် (အားလုံးပေါင်း)',
    ai_chat_guest_limit: 'Login မဝင်သူ တစ်ယောက် တစ်နေ့ မေးနိုင်တာ',
    ai_chat_member_limit: 'Login ဝင်ထားသူ တစ်ယောက် တစ်နေ့ မေးနိုင်တာ',
    ai_chat_login_only: 'Login ဝင်ထားမှပဲ မေးလို့ရအောင် လုပ်မယ်',
    ai_chat_used_today: 'ဒီနေ့ သုံးပြီးသား',
    ai_chat_key_ok: 'API key ချိတ်ပြီးပြီ ✓',
    ai_chat_key_missing: 'API key မချိတ်ရသေးပါ — Render မှာ ANTHROPIC_API_KEY ထည့်ပါ',
    ai_chat_invalid_cap: 'အကန့်အသတ် မမှန်ပါ — 1 နဲ့ အထက် ဂဏန်း ထည့်ပါ',
    action_ai_chat_update: 'AI Chat setting ပြင်တယ်',
  },
  en: {
    nav_home: 'Home', nav_shop: 'Shop', nav_orders: 'Orders', nav_manage: 'Manage',
    nav_cart: 'Cart', nav_wishlist: 'Wishlist',
    nav_checkout: 'Checkout',
    mtab_dashboard: 'Dashboard', mtab_orders: 'Orders', mtab_users: 'Users',
    mtab_catalog: 'Catalog', mtab_coupons: 'Coupons', mtab_vip: 'VIP',
    mtab_banner: 'Banner', mtab_payments: 'Payments', mtab_applink: 'App link',
    mtab_woocommerce: 'WooCommerce', mtab_activity: 'Activity', mtab_devices: 'Devices',
    // Daily Check-in (fix-batch-93): weekly 1,000 Ks coupon for a 7-day streak.
    checkin_title: 'Daily Check-in',
    checkin_row_hint: 'Get a 1,000 Ks coupon every 7 days in a row',
    checkin_days_streak: 'days in a row',
    checkin_done_today: 'Done today',
    checkin_coupon_many: 'coupons',
    checkin_subtitle: 'Check in every day to build your streak',
    checkin_reward_line: 'Every 7 days in a row earns a 1,000 Ks coupon — it stacks with other discounts, including VIP',
    checkin_do: 'Check in now',
    checkin_done_btn: 'Already checked in today',
    checkin_earned: 'Coupon earned!',
    checkin_my_coupons: 'My coupons',
    checkin_no_coupons: 'No coupons yet — check in 7 days in a row to earn one',
    checkin_min_note: 'Check-in coupons need an order of at least 50,000 Ks',
    checkin_next_reward: 'Next coupon in',
    checkin_days: 'days',
    checkin_use_title: 'Daily Check-in coupons',
    checkin_use_hint: 'Usable on orders of 50,000 Ks or more',
    checkin_more_needed: 'Ks more needed',
    checkin_discount: 'Check-in discount', promo_discount: 'Medicube discount', revlon_discount: 'Revlon discount',
    mega_sale_discount: 'Mega Sale discount', mega_sale_badge: 'Mega Sale −12%', mega_sale_live: 'SALE LIVE',
    mega_sale_starts_in: 'Starts in', mega_sale_ends_in: 'Ends in',
    mega_sale_terms: 'Does not stack with VIP discount or other promotions', mega_sale_details: 'Details',
    mega_sale_view_sale: 'See sale items', mega_sale_starts_at: 'Starts Dec 11 at 8:00 PM',
    // fb117: sale limit qty
    sale_limit_remaining: 'Only {n} left at the sale price', sale_limit_qty: 'Sale limit qty',
    sale_limit_hint: 'Leave blank for no limit — caps how many units sell at the sale price',
    sale_sold_of: 'Sale: {s}/{l} sold', invalid_sale_limit: 'Invalid sale limit — enter 1 or more',
    medicube_promo_note: 'Promotion: Medicube 1 item 10% off · 2 items 15% off · 3+ items 20% off — applied automatically in cart (mix & match)',
    sale_limit_opt_hint: 'For products with options, set the limit per option in the catalog table, next to each option.',
    split_sale_units: '{d} × sale price + {f} × full price', split_mega_units: '{d} × Mega Sale price + {f} × full price', split_promo_units: '{d} × discounted + {f} × full price',
    mega_sale_window: 'Dec 11 8:00 PM → Dec 12 12:00 AM',
    checkin_invalid: 'Check-in coupon could not be applied — please try again',
    checkin_only_msg: 'Use check-in coupons at checkout',
    checkin_wd_mon: 'Mo', checkin_wd_tue: 'Tu', checkin_wd_wed: 'We', checkin_wd_thu: 'Th',
    checkin_wd_fri: 'Fr', checkin_wd_sat: 'Sa', checkin_wd_sun: 'Su',
    checkout_empty: 'Your cart is empty — please add products first',
    account_title: 'My Account', my_orders: 'My Orders',
    change_password: 'Change password', current_password: 'Current password',
    new_password: 'New password', confirm_password: 'Confirm new password',
    password_changed: 'Password changed', password_mismatch: 'New passwords do not match',
    wrong_password: 'Current password is incorrect',
    forgot_password: 'Forgot your password?', show_password: 'Show password', hide_password: 'Hide password',
    forgot_help: 'Contact the shop via Messenger or phone 09765117366 — staff will help you set a new password.',
    forgot_step1_title: 'Reset your password',
    forgot_step1_hint: 'Enter the phone and name on your account',
    forgot_continue: 'Continue',
    forgot_no_match: 'Phone and name do not match — contact the shop to reset your password.',
    forgot_call_shop: 'Call the shop',
    forgot_send_link: 'Send reset link',
    forgot_send_to: 'We will send the link to this email:',
    forgot_enter_email: 'Enter an email to receive the reset link',
    forgot_sent: 'Reset link sent — check your inbox (and spam). The link expires in 1 hour.',
    forgot_mail_off: 'Email sending is not set up yet — contact the shop via Messenger or phone.',
    forgot_back: 'Back to login',
    email_optional: 'Email (optional)',
    email_saved: 'Email saved',
    invalid_email: 'Invalid email',
    email_registered: 'This email is already used by another account',
    phone_registered: 'An account with this phone number already exists',
    too_many_attempts: 'Too many attempts — try again later',
    view_coupons: 'View coupons', coupons_title: 'Coupons',
    use_coupon: 'Use', no_coupons_active: 'No coupons available',
    percent_off: '% off', amount_off: 'Ks off',
    password_too_short: 'Password must be at least 4 characters',
    wishlist_title: 'My Wishlist', wishlist_empty: 'Your wishlist is empty',
    wish_add: 'Add to Wishlist', wish_remove: 'Remove from Wishlist',
    wish_added: 'Added to wishlist', wish_removed: 'Removed from wishlist',
    clear_filters: 'Clear',
    search_ph: 'Search…', search_btn: 'Search', search_all_for: 'Search all for “{q}”',
    cart: 'Cart', login: 'Log in', logout: 'Log out', account: 'Account',
    delete_account: 'Delete my account',
    delete_account_hint: 'Deleting your account removes your name, phone, address, VIP membership and coupons. Order records are kept for shop records without your personal details. This cannot be undone.',
    delete_account_confirm: 'Really delete your account? Your account, VIP membership and coupons will be gone. This cannot be undone.',
    delete_account_done: 'Your account has been deleted',
    hero_tag: 'Trusted K-Beauty shop — beauty products you can rely on',
    hero_banner: 'Hero banner image', hero_banner_hint: 'Image shown in the top box on Home — use it for promotions. Without an image, the text shows instead.', hero_upload: 'Upload image', hero_change: 'Change image', hero_remove: 'Remove image', hero_no_image: 'No image yet', hero_saved: 'Saved',
    best: 'Best Sellers', sale: 'Sale', new: 'New Arrivals', all: 'All Products',
    view_all: 'View all', more: 'Show more',
    in_stock: 'In Stock', out_stock: 'Sold Out',
    no_image: 'No photo yet',
    add_cart: 'Add to Cart', added: 'Added to cart', in_cart: 'In your cart', view_cart: 'View cart',
    loading: 'Loading…', empty: 'No products yet', error_load: 'Could not load. Please try again.', server_waking: 'Waking up the server — please wait…',
    subtotal: 'Subtotal', discount: 'Discount', total: 'Total',
    checkout: 'Checkout', cart_empty: 'Your cart is empty',
    coupon_applied: 'Coupon applied', coupon_invalid: 'Invalid coupon',
    checkout_title: 'Checkout',
    name: 'Name', phone: 'Phone', phone2: 'Second phone', phone2_hint: 'Second number for the rider to call (optional)', phone2_registered: 'This number is already used by another account', phone2_same_as_primary: 'Second phone must be different from your main phone', delivery_phone_pick: 'Choose which number the rider should call', address: 'Address', address_placeholder: 'Enter your home address',
    order_note: 'Note (optional)', order_note_placeholder: 'e.g. deliver on a certain day, no voucher please, office hours only', order_note_has: 'Has a note', invalid_note: 'Note is too long',
    customer_info: 'Customer details', delivery: 'Delivery', payment: 'Payment',
    delivery_inner: 'Yangon', delivery_outer: 'Mandalay',
    delivery_outside: 'Outside Yangon & Mandalay', delivery_pickup: 'Store pickup',
    fee_inner: 'Delivery 4000 - 4500 Ks - Pay On Delivery',
    fee_outer: 'Delivery 4000 - 4500 Ks - Pay On Delivery',
    fee_outside: 'Delivery fee — the shop will call to confirm',
    fee_pickup: 'Pick up at the shop — Cash on Collection within 3 days',
    cod: 'Cash on Delivery (COD)', transfer: 'Bank / Pay transfer',
    choose_account: 'Choose a transfer account', copy: 'Copy', copied: 'Copied',
    screenshot: 'Upload transfer receipt screenshot',
    screenshot_hint: 'Please upload your transfer screenshot before placing the order. You cannot place a transfer order without it.',
    shot_upload_title: 'After transferring, upload your screenshot here',
    shot_upload_sub: 'Choose the screenshot of your completed transfer',
    shot_uploaded: 'Screenshot uploaded',
    shot_add_more: '+ Add another screenshot',
    shot_hint_max: 'Split your payment into two transfers? You can attach up to 2 screenshots.',
    shot_remove: 'Remove screenshot',
    shot_too_many: 'You can attach up to 2 screenshots.',
    place_order: 'Place Order',
    order_success: 'Order placed!', order_id: 'Order ID',
    transfer_note: 'Your transfer covers the products Total only. Please pay the delivery fee to the courier on delivery.',
    screenshot_required_err: 'A screenshot is required. Please upload your transfer screenshot, then place the order.',
    screenshot_too_big: 'The screenshot file is too large — please take the photo again and upload it.',
    order_failed: 'Could not place the order. Please try again.',
    insufficient_stock: 'Not enough stock for one of the items. Please reduce the quantity and try again.',
    orders_title: 'My Orders', login_needed: 'Please log in to see your orders.',
    no_orders: 'No orders yet', order_detail: 'Order Details',
    register: 'Register', password: 'Password', auth_fail: 'Phone or password is incorrect', too_many_registrations: 'Please wait a little and try again — up to 5 accounts per hour from this connection.',
    coming_soon: 'App coming soon',
    close: 'Close', remove: 'Remove', save: 'Save', add: 'Add', del: 'Delete',
    saved: 'Saved', deleted: 'Deleted', confirm_delete: 'Are you sure you want to delete this?',
    test: 'Test connection', preview: 'Preview', import: 'Import', confirm_import: 'Are you sure you want to run the import?',
    woo_disconnect: 'Disconnect WooCommerce', confirm_disconnect: 'Disconnect WooCommerce? Preview/Import will no longer work after this.', disconnected: 'WooCommerce disconnected',
    qty: 'Quantity', stock_qty: 'Stock qty', price: 'Price', sale_price: 'Sale price',
    filter_all: 'All', filter_in_stock: 'In Stock', filter_out_stock: 'Sold Out', filter_sale: 'On Sale', filter_paused: 'Paused', filter_all_brands: 'All brands', selling: 'Selling', paused: 'Paused',
    add_product: 'Add Product', product_name: 'Product name', new_brand: 'New brand…', new_category: 'New category…', category: 'Category', edit_product: 'Edit product', description: 'Description',
    excel_export: 'Export Excel', excel_import: 'Import Excel', excel_preview: 'Preview — changes to apply', excel_apply: 'Apply', excel_cancel: 'Cancel', excel_imported: 'Excel import done', excel_no_changes: 'Nothing to change', excel_to_change: 'To change', excel_skipped: 'Skipped', excel_reason_no_id: 'No ID', excel_reason_unknown_id: 'Unknown ID', excel_reason_invalid_price: 'Invalid price', excel_reason_invalid_sale_price: 'Invalid sale price', excel_reason_invalid_stock: 'Invalid stock', excel_reason_option_price: 'Option price — change in the app', excel_reason_option_stock: 'Option stock — change in the app',
    add_option: 'Add option', option_label: 'Size / Shade', product_added: 'Product added',
    duplicate_product: 'A product with this name already exists', action_product_create: 'Added a product',
    sale_staff: 'Sale Staff', make_staff: 'Make sale staff', remove_staff: 'Remove sale staff', staff_title: 'Sale Staff',
    staff_hint: 'Sale staff can only view and edit orders — no Catalog, Coupons or Users',
    action_staff_add: 'Added sale staff', action_staff_remove: 'Removed sale staff', action_order_create: 'Placed an order',
    view_history: 'View history',
    is_new: 'New', sale_featured: 'Sale ★', best_seller: 'Best seller', brand: 'Brand',
    manage_no_access: 'Manage is only available to the manager account.',
    wc_warn: 'Never send your key in chat',
    wc_configured: 'WooCommerce connected', wc_not_configured: 'WooCommerce not connected yet',
    wc_test_ok: 'Connection successful', wc_test_fail: 'Connection failed',
    woo_preview_first: 'Run Preview first', woo_browser_blocked: 'Browser could not reach WooCommerce',
    new_key: 'New key (only if changing)', new_secret: 'New secret (only if changing)',
    site_url: 'Site URL', consumer_key: 'Consumer Key', consumer_secret: 'Consumer Secret',
    matched: 'Matched products', pos_only: 'POS-only products', wc_only: 'WooCommerce-only products',
    mig_title: 'Move photos into the shop',
    mig_intro: 'Photos still live on the old website — if the old site goes down, the photos break. Move them here and they belong to the shop.',
    mig_status: 'WP photos', mig_moved: 'Moved', mig_noimg: 'No photo',
    mig_check: 'Check', mig_check_ok: 'Works — this browser can fetch the photos. Tap "Move" below.',
    mig_check_fail: 'This browser cannot fetch them directly — use the ZIP method below.',
    mig_move: 'Move', mig_stop: 'Stop', mig_moving: 'Moving…',
    mig_done: 'Done', mig_failed: 'Photos that failed',
    mig_zip_title: 'Move with a ZIP',
    mig_zip_hint: 'Download the wp-content/uploads folder as a ZIP from WP admin and upload it here.',
    mig_zip_btn: 'Upload ZIP and move',
    mig_zip_done: 'Moved from ZIP',
    mig_remove_title: 'Remove all WP photos',
    mig_remove_hint: 'Remove the old-website photo links from all products. Products without a photo will show "No photo yet" — so staff can see which ones still need a photo. Photos already stored in the shop are left untouched.',
    mig_remove_btn: 'Remove all WP photos',
    confirm_remove_external: 'Remove all WP photos? Those products will show "No photo yet" until staff re-add their photos.',
    mig_removed: 'Removed',
    cleanup_orders_btn: 'Delete all test orders', cleanup_orders_hint: 'One-time cleanup before go-live — removes every test order. Can only be used once.', cleanup_orders_now: 'Orders now', cleanup_orders_confirm: 'Delete ALL orders? This cannot be undone. Users, VIPs, coupons and products are not touched.', cleanup_orders_done: 'Deleted', action_orders_cleanup: 'Deleted test orders', order_delete: 'Delete', order_delete_confirm: 'Delete this order? This cannot be undone.', order_delete_done: 'Order deleted', order_delete_delivered: 'A delivered order cannot be deleted', action_order_delete: 'Deleted an order',
    action_image_migrate: 'Moved photos into the shop',
    products: 'Products', orders: 'Orders', sales: 'Sales', customers: 'Customers',
    rename_title: 'Rename brand / category', rename_new_name: 'New name', rename_btn: 'Rename', rename_done: 'Renamed',
    period_today: 'Today', period_week: 'This week', period_month: 'This month', period_all: 'All',
    avg_order: 'Avg per order', pending_orders: 'Pending orders',
    fill_all: 'Please fill in all fields', fill_name: 'Please fill in your name', fill_phone: 'Please fill in your phone number', fill_address: 'Please fill in your address', invalid_phone: 'Invalid phone number', invalid_address: 'Address is too long',
    coupon_code: 'Coupon code', coupon_type: 'Type', coupon_value: 'Value',
    percent: 'Percent (%)', fixed: 'Fixed amount (Ks)',
    no_coupons: 'No coupons yet', account_name: 'Account name', account_number: 'Account number',
    note: 'Note', play_store: 'Play Store link', app_store: 'App Store link',
    delivery_fee: 'Delivery fee', pay_on_delivery: 'Pay on delivery',
    status: 'Status', date: 'Date', items: 'Items',
    status_pending: 'Pending', status_confirmed: 'Confirmed', status_delivering: 'Delivering', status_delivered: 'Delivered', status_cancelled: 'Cancelled',
    search_orders: 'Search order no. / POS voucher / name / phone…', search_users: 'Search name / phone…',
    pos_voucher: 'POS voucher no.', pos_voucher_hint: 'Voucher no. from the POS', pos_voucher_missing: 'POS not yet', action_order_pos_voucher: 'Set the POS voucher no.',
    all_statuses: 'All statuses', change_status: 'Change status', status_changed: 'Status updated',
    screenshot: 'Payment screenshot', no_screenshot: 'No screenshot',
    admin_note: 'Admin note', admin_note_hint: 'The customer will see this — e.g. call before delivery, gift wrap', admin_note_placeholder: 'Write a note for the customer…', admin_note_too_long: 'Note is too long (max 500 characters)',
    action_order_admin_note: 'Wrote an admin note', action_order_screenshot: 'Attached a transfer screenshot', action_order_transfer: 'Changed transfer status', action_order_print: 'Printed a voucher',
    upload_screenshot: 'Upload screenshot', screenshot_upload_hint: 'Pick the screenshot from Messenger and upload it — then mark the transfer as paid below',
    transfer_paid: 'Transfer received', transfer_pending: 'Transfer pending', not_transfer_order: 'This order is not a bank / pay transfer',
    print_voucher: 'Print voucher', print_hint: 'Prints to the shop thermal printer via the browser print dialog (80mm paper)',
    new_password: 'New password', set_password: 'Set password', password_changed: 'Password changed — tell the customer the new one',
    manager: 'Manager', owner: 'Owner', make_manager: 'Make manager', remove_manager: 'Remove manager',
    managers_title: 'Managers', add_manager_ph: 'Enter phone number (must be registered first)',
    user_not_found: 'No account with this phone — ask them to register first',
    owner_only: 'Only the owner (095117366) can do this', no_users: 'No users yet',
    pw_reset_hint: 'After changing, tell the customer the new password by Messenger / phone — they will sign in again with it',
    activity: 'Activity log', search_activity: 'Search (voucher no. / person / product)…', all_actions: 'All actions', no_activity: 'No activity yet',
    action_order_status: 'Changed order status', action_password_reset: 'Reset a password', action_manager_add: 'Added a manager', action_manager_remove: 'Removed a manager', action_product_update: 'Edited a product', action_product_photo_add: 'Added a product photo', action_product_photo_remove: 'Removed a product photo', action_coupon_create: 'Created a coupon', action_coupon_delete: 'Deleted a coupon', action_payments_update: 'Edited payment accounts', action_app_links_update: 'Edited app links', action_woocommerce_settings: 'Edited WooCommerce settings', action_woocommerce_import: 'Imported WooCommerce photos', action_order_edit: 'Edited order items', action_hero_banner_update: 'Changed the hero banner',
    edit_items: 'Edit items', save_changes: 'Save changes', cancel: 'Cancel', no_items: 'No items yet', order_locked: 'A delivered or cancelled order cannot be edited', total_changed: 'Total changed', total_diff_hint: 'If the customer already transferred, tell them the difference by Messenger',
    coupon: 'Coupon', apply: 'Apply', remove_coupon: 'Remove coupon', coupon_invalid: 'Invalid coupon', action_order_coupon: 'Edited order coupon',
    manager_hint: 'Staff must register in the shop first (name + phone) — then type their phone here and tap Add',
    add_photo: 'Add photo', change_photo: 'Change photo', remove_photo: 'Remove photo',
    coupon_scope: 'What this coupon applies to (leave empty = all products)',
    scope_brands: 'Brands', scope_products: 'Products', scope_customers: 'Customers (phone)',
    scope_customers_hint: 'Type a phone number and tap Add — leave empty for all customers',
    coupon_for_brands: 'For these brands only', coupon_for_products: 'For these products only',
    coupon_for_customers: 'For selected customers only', coupon_for_all: 'For all products',
    coupon_not_for_customer: 'This coupon is only for selected customers', coupon_not_yet_valid: 'This coupon is not valid yet', coupon_expired: 'This coupon has expired',
    coupon_validity: 'Validity period', coupon_valid_from: 'Valid from', coupon_valid_until: 'Valid until', coupon_validity_hint: 'Leave blank for no limit — dates are Yangon time', coupon_upcoming: 'Upcoming', coupon_expired_tag: 'Expired', coupon_active_tag: 'Active', coupon_inactive_tag: 'Disabled', coupon_no_limit: 'No limit', coupon_until: 'valid until',
    coupon_usage_limit: 'People limit', coupon_usage_limit_hint: 'Leave blank for no limit', coupon_new_customer_only: 'New customers only', coupon_limit_reached: 'This coupon has reached its usage limit', coupon_not_new_customer: 'This coupon is only for new customers', coupon_phone_required: 'Enter your phone number to use this coupon', coupon_limit_prefix: 'First', coupon_limit_suffix: 'people only', coupon_new_only_tag: 'New customers only', coupon_used_label: 'Used', coupon_vouchers: 'vouchers', coupon_discount_given: 'Discount given', coupon_edit: 'Edit', action_coupon_update: 'Updated a coupon',
    coupon_product_qty: 'Qty limit', coupon_product_qty_hint: 'Set a qty per product in the box beside it — leave blank for no limit', coupon_qty_cap_suffix: 'units max', coupon_qty_sold: 'sold',
    coupon_stackable: 'Stacks with sale items', coupon_stackable_hint: 'When off, items already on sale get no coupon discount', coupon_not_stackable: 'Sale items excluded',
    vip: 'VIP', vip_member: 'VIP Member', vip_card: 'VIP Card', vip_valid_until: 'Valid until', vip_expired: 'Membership expired', vip_expiring_soon: 'Expiring soon — spend 200,000 Ks to renew', vip_discount: 'VIP discount', vip_birthday: 'Birthday', vip_birthday_once_hint: 'You can only enter your birthday once — if you enter it wrong, it cannot be changed', vip_birthday_confirm: 'Is your birthday {d}? You can only enter it once — if it is wrong, it cannot be changed', vip_birthday_already_set: 'Birthday already set — it cannot be changed', vip_birthday_month: 'Birthday month extra', vip_grant: 'Make VIP', vip_revoke: 'Remove VIP', vip_extend: 'Extend 1 year', vip_expiry_date: 'Expiry date', vip_expiry_edit: 'Edit expiry', vip_expiry_updated: 'Expiry updated', vip_expiry_hint: 'Pick the expiry date printed on the card', vip_chip_6mo: '+6 mo', vip_chip_1yr: '+1 yr', vip_chip_2yr: '+2 yr', vip_chip_from_current: '+1 yr from current date', vip_invalid_date: 'Invalid date', vip_settings: 'VIP Settings', vip_lifetime: 'Lifetime total', vip_grant_threshold: 'VIP grant amount', vip_renewal_threshold: 'Renewal amount', vip_validity_months: 'Validity (months)', vip_birthday_extra: 'Birthday extra %', vip_enabled: 'VIP program enabled', vip_days_left: 'days left', vip_days_left_pill: 'days left', vip_granted: 'VIP granted', vip_extended: 'Validity extended', vip_not_vip: 'Not VIP', vip_code: 'VIP Code', vip_scan_code: 'VIP Scan Code', vip_qr_tap: 'Tap the QR to open the big barcode', vip_scan_view: 'Barcode — Scan View', vip_scan_view_btn: 'Open the big barcode for the counter scanner', vip_scan_view_hint: 'For the counter laser scanner — it cannot read QR codes.', vip_welcome_hi: 'Welcome back', vip_welcome_save: 'VIPs save 5%–10% on every order', vip_flip_hint: 'Tap to see your benefits · Tap the QR for the big barcode', vip_benefits_title: 'VIP benefits', vip_every_order: 'Every order', vip_above: 'and above', vip_pct_off: 'off', vip_benefit_sale: 'Sale items excluded', vip_benefit_no_coupon: 'No stacking with coupons', vip_benefit_show_code: 'Show your VIP Code in store', vip_once_only: 'once only', vip_birthday_used: 'already used this year', vip_flip_back: 'Tap again to flip back', filter_all: 'All', filter_vip: 'VIP only', filter_expiring: 'Expiring soon', vip_tier_hint: 'Tier 1 always starts at 0 Ks — % should grow with the amount', action_vip_grant: 'Granted VIP', action_vip_revoke: 'Revoked VIP', action_vip_extend: 'Extended VIP', action_vip_expiry_update: 'Updated VIP expiry', action_vip_birthday_update: 'Set VIP birthday', action_vip_settings_update: 'Updated VIP settings', edit_name: 'Edit name', name_updated: 'Name updated', name_empty: 'Name cannot be empty', action_user_name_update: 'Updated customer name', user_delete: 'Delete', user_delete_confirm: 'Delete this user?', user_deleted: 'User deleted', product_delete: 'Delete', product_delete_confirm: 'Delete this product? Already-sold vouchers will not change.', product_deleted: 'Product deleted', user_delete_has_orders: 'This user still has orders — cannot delete', user_delete_is_vip: 'Cannot delete a VIP user — remove VIP first', user_delete_cannot_owner: 'Cannot delete the owner', user_delete_cannot_self: 'Cannot delete your own account', action_user_delete: 'Deleted user', action_product_delete: 'Deleted product',
    sku: 'SKU / Barcode', scan: 'Scan', scan_title: 'Scan barcode', scan_hint: 'Point the camera at the barcode', scan_failed: "Couldn't read it — type it in", duplicate_sku: 'This barcode is already used',
    coupon_no_eligible_items: 'This coupon only applies to selected products / brands — none are in your cart yet',
    search_products_ph: 'Search products…', no_products_found: 'No products found',
    shop_phone: 'Phone', shop_hours: 'Open daily 9 AM – 6 PM',
    continue_shopping: 'Continue shopping', back_home: 'Back to Home',
    select_option: 'Choose an option', search_products: 'Search products…',
    results: 'found', code: 'Code',
    notif_title: 'Notifications', notif_empty: 'No notifications yet', notif_mark_all: 'Mark all read',
    devices_title: 'Devices', devices_none: 'No devices yet — staff need to log in from the app first',
    devices_test: 'Send test push', devices_testing: 'Sending…',
    devices_test_ok: 'Test push sent', devices_test_fail: 'Test push failed',
    devices_status: 'Push status', devices_this_device: 'This device',
    devices_apns: 'Apple push', devices_apns_ok: 'Apple push is set up', devices_apns_missing: 'Apple push is not set up — Render env APNS_KEY / APNS_KEY_ID / APNS_TEAM_ID needed',
    devices_status_ok: 'Push is set up', devices_status_unknown: 'Not checked yet — send a test push',
    devices_reason_not_configured: 'Push is not set up — the service-account key is missing (Render env FIREBASE_SERVICE_ACCOUNT)',
    devices_reason_invalid_config: 'Push key is invalid — check the service-account JSON in Render env',
    devices_reason_no_tokens: 'No staff devices registered',
    devices_reason_send_failed: 'Push send failed',
    devices_staff: 'Staff', devices_last_seen: 'Last seen',
    mail_title: 'Email system', mail_status: 'Email status', mail_from: 'Sending from',
    mail_last_send: 'Last send', mail_never_sent: 'Nothing sent since the server started',
    mail_configured: 'Connected', mail_not_configured: 'Not connected',
    mail_test: 'Send test mail', mail_testing: 'Sending…',
    mail_test_ok: 'Test mail sent — check the shop Gmail inbox', mail_test_fail: 'Test mail failed',
    mail_reason_timeout: 'Mail server is taking too long (over 20s) — the connection is hanging',
    mail_reason_send_failed: 'Mail not accepted by Gmail',
    mail_reason_not_configured: 'Email is not connected',
    in_store: 'Pay in store',
    new_order: 'New order',
    admin_created: 'Created by admin',
    mo_step_customer: '1 · Customer',
    mo_step_products: '2 · Products',
    mo_step_delivery: '3 · Delivery & payment',
    mo_step_review: '4 · Review',
    mo_search_customer: 'Search by phone or name',
    mo_search_hint: 'Find a customer with an account by phone/name — if none is found, create a new customer below',
    mo_no_customer: 'No account found for this phone/name',
    mo_new_customer: 'Create new customer',
    mo_new_customer_hint: 'Creates an account with phone + name. The temp password is shown only once — tell it to the customer.',
    mo_use_customer: 'Continue with this account',
    mo_vip_member: '💎 VIP Member',
    mo_search_products: 'Search products (name / barcode)',
    mo_added_items: 'Selected items',
    mo_no_items: 'No items selected yet',
    mo_no_products: 'No products found',
    mo_paused_tag: 'Paused',
    mo_create_voucher: 'Create voucher',
    mo_created: 'Voucher created',
    mo_temp_password: 'Temp Password (shown once)',
    mo_temp_hint: 'Ask the customer to log in with this password and change it in Account → Change Password',
    mo_in_my_orders: 'This order now appears in the customer’s My Orders',
    mo_another: 'Create another order',
    mo_back_orders: 'Back to Orders',
    mo_back: '← Back',
    mo_next: 'Next →',
    mo_address_required: 'Please enter an address or choose pickup',
    mo_name_required: 'Please enter a name',
    mo_phone_invalid: 'Invalid phone number (09xxxxxxxxx)',
    mo_created_by: 'Created by', printed_by: 'Printed by',
    mo_add: 'Add',
    mo_transfer_paid: 'Already transferred',
    mo_transfer_pending: 'Transfer pending',
    mo_transfer_hint: 'No screenshot needed — the admin already verified the payment. Attach up to 2 if you want them on record.',
    push_banner_close: 'Dismiss',
    // fb129: AI chat assistant
    mtab_aichat: 'AI Chat',
    chat_bubble_label: 'AI assistant',
    chat_greeting_pill: 'How can I help? 💗',
    chat_title: 'Beauty & Me Assistant',
    chat_subtitle: 'Always here to help',
    chat_greeting: 'Hello 💗 Welcome to Beauty & Me. How can I help you?',
    chat_chip_find: 'Find a product',
    chat_chip_delivery: 'Delivery fee',
    chat_chip_address: 'Shop address',
    chat_chip_find_msg: 'I am looking for a product',
    chat_chip_delivery_msg: 'How much is the delivery fee?',
    chat_chip_address_msg: 'What is the shop address and opening hours?',
    chat_placeholder: 'Type your question…',
    chat_send: 'Send',
    chat_view: 'View',
    chat_typing: 'Typing…',
    chat_error: 'Sorry — I cannot answer right now. Please ask us on Messenger.',
    chat_messenger_btn: 'Ask on Messenger',
    chat_too_long: 'That message is too long — please keep it shorter',
    chat_guest_limit: "Today's free questions are used up 💗 Log in to ask more each day — it only takes a moment.",
    chat_member_limit: "You've reached today's question limit 💗 Please ask again tomorrow, or message us on Messenger if it's urgent.",
    chat_login_required: 'Please log in first to ask the AI 💗 Logged-in customers can ask more questions each day.',
    chat_login_btn: 'Log in',
    ai_chat_title: 'AI Chat Assistant',
    ai_chat_hint: 'The AI answers customer questions on the website / app. Set the API key in Render Environment as ANTHROPIC_API_KEY — without a key the chat bubble stays hidden.',
    ai_chat_enabled: 'Chat enabled',
    ai_chat_daily_cap: 'Daily message cap (everyone combined)',
    ai_chat_guest_limit: 'Questions per day — guest (not logged in)',
    ai_chat_member_limit: 'Questions per day — logged-in customer',
    ai_chat_login_only: 'Only logged-in customers can ask',
    ai_chat_used_today: 'Used today',
    ai_chat_key_ok: 'API key connected ✓',
    ai_chat_key_missing: 'API key not set yet — add ANTHROPIC_API_KEY in Render',
    ai_chat_invalid_cap: 'Invalid cap — enter a number of 1 or more',
    action_ai_chat_update: 'Edited AI chat settings',
  },
};
let lang = localStorage.getItem('bm_lang') || 'my';
const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;

/* fix-batch-79 item 1: password eye icons — inline SVG (no emoji).
   PW_EYE_OPEN is shown while the password is hidden (tap to show);
   PW_EYE_OFF while it is visible (tap to hide). */
const PW_EYE_OPEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
const PW_EYE_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';

/* ---------------- state ---------------- */
const state = {
  token: localStorage.getItem('bm_token') || null,
  user: null,
  cart: JSON.parse(localStorage.getItem('bm_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('bm_wishlist') || '[]'),
  sectionFilter: '',
  coupon: JSON.parse(localStorage.getItem('bm_coupon') || 'null'),
  vipPreview: null,
  megaSale: null, // fb115: /api/mega-sale result (server time offset) + loaded flag
  megaPreview: null, // fb115: server-computed cart mega discount
  vip: null, // own VIP status from /api/vip (fix-batch-58: header badge + Home strip)
  checkin: null, // /api/checkin/status result (fix-batch-93: streak + coupons)
  checkinSelected: [], // check-in coupon codes picked at checkout (fb93)
  brands: [],
  brandFilter: '',
  types: [],
  typeFilter: '',
  searchQuery: '',
  shopInfo: null,
  payments: null,
  homeOffset: 0,
  detail: null,          // current product in detail modal
  detailOption: null,    // selected option label
  detailQty: 1,
  cardOpt: {},           // card option pick: product id -> selected option label
  cardProducts: {},      // fb96: product id -> last rendered product (for stepper repaints)
  co: { delivery: 'yangon_inner', payment: 'cod', account: null, screenshots: [] },
  coForm: { name: '', phone: '', address: '', note: '' },
  manageTab: 'dashboard',
  manageLoaded: {},
  currentView: 'home', // fb129: chat bubble hides on checkout/manage
  chatAvailable: false, chatLoginOnly: false, chatOpen: false, chatBusy: false, chatMessages: [],
};
const PAGE = 24;
// fb128: payment screenshots per order (split transfers). Pyae set the
// cap at 2 for now (server storage) — raise this AND MAX_SCREENSHOTS in
// server.js to allow more later; also update the shot_hint_max /
// shot_too_many strings, which name the number.
const MAX_SCREENSHOTS = 2;

/* ---------------- helpers ---------------- */
const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n) => Number(n || 0).toLocaleString('en-US') + ' Ks';
const money = (n) => fmt(n);
function fmtDate(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleString('en-GB', { timeZone: 'Asia/Yangon', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });
  } catch (e) { return String(iso); }
}
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { el.hidden = true; }, 2600);
}
function saveCart() { localStorage.setItem('bm_cart', JSON.stringify(state.cart)); }
function saveCoupon() {
  if (state.coupon) localStorage.setItem('bm_coupon', JSON.stringify(state.coupon));
  else localStorage.removeItem('bm_coupon');
}
// fix-batch-28: Render free tier sleeps after 15 min idle. The first request
// after sleep either gets a 502/503 from the proxy or hangs while the
// instance boots, so the old single-fetch api() failed with "Could not load"
// and Pyae had to tap twice. api() now retries transient failures itself:
// up to 4 attempts, 25s per attempt, backoff 3s/6s/10s. It retries network
// errors and 502/503/504 only — never 4xx (400/401/429 are real answers).
// fix-batch-83: POSTs were never retried after a timeout abort, so an order
// could never be placed twice. That caution is right for orders — but it
// left every other mutation (DELETE, PUT/PATCH edits) failing on the first
// tap whenever the server was asleep. So a call may now pass
// { idempotent: true } when re-applying the exact same request is harmless
// (a DELETE, a PUT/POST that sets explicit values, a pure computation, or
// an upsert keyed on the same token). Idempotent calls also retry after a
// timeout abort. A DELETE that re-runs returns 404 (already gone) — for an
// idempotent DELETE that IS the desired end state, so it is returned as
// success instead of an error. Calls that create a new record, send mail /
// a push, extend a counter (VIP extend), or consume a rate-limit attempt
// must NEVER be marked idempotent. While retrying, a toast tells the user
// the server is waking up instead of showing an error.
const API_RETRY = { attempts: 4, timeoutMs: 25000, delays: [3000, 6000, 10000] };
async function api(path, opts) {
  const o = Object.assign({ headers: {} }, opts || {});
  o.headers['Content-Type'] = 'application/json';
  if (state.token) o.headers['Authorization'] = 'Bearer ' + state.token;
  const method = (o.method || 'GET').toUpperCase();
  const idempotent = o.idempotent === true;
  const timeoutMs = o.timeoutMs || API_RETRY.timeoutMs;
  const delays = o.retryDelays || API_RETRY.delays;
  const maxAttempts = o.retryAttempts || API_RETRY.attempts;
  const fo = Object.assign({}, o);
  delete fo.timeoutMs; delete fo.retryDelays; delete fo.retryAttempts; delete fo.idempotent;
  let lastErr = null;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const started = Date.now();
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch('/api' + path, Object.assign({}, fo, { signal: ctrl.signal }));
      clearTimeout(timer);
      let data = null;
      try { data = await res.json(); } catch (e) { data = null; }
      if (!res.ok) {
        // fix-batch-83: an idempotent DELETE that finds nothing left to
        // delete means the delete already happened (e.g. the first attempt
        // ran, then the response was lost while the server woke up) — the
        // record is gone, which is exactly what the user asked for.
        if (idempotent && method === 'DELETE' && res.status === 404) {
          return { ok: true, already_gone: true };
        }
        const err = new Error((data && data.error) || ('HTTP ' + res.status));
        err.status = res.status;
        err.data = data;
        if ((res.status === 502 || res.status === 503 || res.status === 504) && attempt < maxAttempts) {
          toast(t('server_waking'));
          await new Promise((r) => setTimeout(r, delays[attempt - 1] || 10000));
          continue;
        }
        throw err;
      }
      return data;
    } catch (e) {
      clearTimeout(timer);
      if (e.status) throw e; // real HTTP error (4xx, or 5xx after last attempt)
      // Network error / abort: retry unless this was a non-idempotent
      // mutation that may already have reached the server, or attempts are
      // exhausted. A timeout abort means we waited the whole attempt with
      // no response — the request may have run — so non-idempotent POSTs
      // never retry after an abort, however short the timeout was. A fast
      // connection failure (refused/reset before any data could be sent) is
      // safe to retry even for them. Idempotent calls are safe to retry
      // after any abort: re-applying the same request changes nothing.
      const elapsed = Date.now() - started;
      const timedOut = e.name === 'AbortError';
      const fastFail = !timedOut && elapsed < 3000;
      const safeToRetry = method === 'GET' || fastFail || idempotent;
      lastErr = e;
      if (!safeToRetry || attempt >= maxAttempts) throw e;
      toast(t('server_waking'));
      await new Promise((r) => setTimeout(r, delays[attempt - 1] || 10000));
    }
  }
  throw lastErr;
}
function unitPrice(p) {
  // fb117: once the sale limit is used up the product is not on sale at
  // all — full price, no sale badge (the server charges full too).
  if (p.sale_price != null && p.sale_price !== '' && saleLimitActive(p)) return Number(p.sale_price);
  return Number(p.price);
}
// fb111: an option's own sale price (set and below its price), else null.
// fb117: pass the product — once its sale limit is used up the option
// sale is dead too (full price, no badge). Without the product the plain
// catalog check applies (mega exclusion, admin rows).
// fb118: the limit is per OPTION now — the option's own sale_remaining
// rules; the product-level limit is ignored for option products.
function optionSaleLimitRemaining(opt) {
  if (!opt || opt.sale_limit_qty == null) return null;
  return opt.sale_remaining != null ? Math.max(0, Number(opt.sale_remaining)) : null;
}
function optionSaleLimitActive(opt) {
  const rem = optionSaleLimitRemaining(opt);
  return rem == null || rem > 0;
}
function optionSalePrice(opt, p) {
  if (!opt || opt.sale_price == null || opt.sale_price === '') return null;
  if (p && !optionSaleLimitActive(opt)) return null;
  const s = Number(opt.sale_price);
  return Number.isFinite(s) && s >= 0 && s < Number(opt.price) ? s : null;
}
// fb111: the price a customer actually pays for an option — its sale
// price when set, else its price. addToCart, the card, the detail page
// and the sticky bar all read through here, so a per-option sale shows
// (and charges) everywhere at once.
function optionPrice(opt, p) {
  const s = optionSalePrice(opt, p);
  return s != null ? s : Number(opt.price);
}
// fb111: where an old product-level sale price shows in the catalog
// table — on the cheapest option, and only while no option carries its
// own sale price. Saving any option sale persists the prefilled value
// (the save sends the full map) and clears the product-level value.
function optionSalePrefillIdx(p) {
  if (!p.options || !p.options.length || p.sale_price == null) return -1;
  if (p.options.some((o) => o.sale_price != null)) return -1;
  return p.options.findIndex((o) => Number(o.price) === Number(p.price));
}
function displayPrice(p) {
  if (p.options && p.options.length) return Math.min.apply(null, p.options.map((o) => optionPrice(o, p)));
  return unitPrice(p);
}
// ---------- Sale limit qty (fb117) ----------
// The limit is per product — the first `sale_remaining` units get the
// discount, the rest pay full price. sale_remaining comes from the server
// (publicProduct); a product without a limit (sale_limit_qty null) is
// unaffected. A cached product with no remaining info is treated as live
// — the server is the truth at checkout.
function saleLimitRemaining(p) {
  if (!p || p.sale_limit_qty == null) return null;
  return p.sale_remaining != null ? Math.max(0, Number(p.sale_remaining)) : null;
}
function saleLimitActive(p) {
  const rem = saleLimitRemaining(p);
  return rem == null || rem > 0;
}
// "Sale ဈေးနဲ့ {n} ခုပဲ ကျန်တယ်" — only while the sale is live and at
// least one discounted unit is left. This is a SALE-remaining count
// (website orders only), never a stock quantity.
// fb118: pass the selected option for option products — the line follows
// THAT option's remaining; without an option the product-level line
// applies (single-price products).
function saleRemainingHTML(p, opt) {
  if (opt) {
    const rem = optionSaleLimitRemaining(opt);
    if (rem == null || rem <= 0) return '';
    return '<span class="sale-remaining">' + esc(t('sale_limit_remaining').replace('{n}', String(rem))) + '</span>';
  }
  if (!p || p.sale_limit_qty == null) return '';
  const rem = saleLimitRemaining(p);
  if (rem == null || rem <= 0) return '';
  return '<span class="sale-remaining">' + esc(t('sale_limit_remaining').replace('{n}', String(rem))) + '</span>';
}
// Is this product currently discounted on the customer side — sale price,
// Mega 12%, Medicube tier or Revlon bundle? The remaining line only
// makes sense while a discount is actually live.
function productDiscountedNow(p) {
  if (!p) return false;
  if (p.sale_price != null && p.sale_price !== '' && Number(p.sale_price) < Number(p.price)) return true;
  if (Array.isArray(p.options) && p.options.some((o) => optionSalePrice(o) != null)) return true;
  if (p.sale_featured && p.sale_price != null && p.sale_price !== '') return true;
  if (p.revlon_bundle) return true;
  if (megaNormBrand(p.brand) === 'medicube') return true;
  if (Array.isArray(p.options) ? p.options.some((o) => megaDisplayPrice(p, o) != null) : megaDisplayPrice(p, null) != null) return true;
  return false;
}
function saleRemainingVisible(p) {
  return !!p && p.sale_limit_qty != null && (saleLimitRemaining(p) || 0) > 0 && productDiscountedNow(p);
}
// fb118: is THIS option currently discounted — sale price, Mega 12%,
// Medicube tier or Revlon bundle? The remaining line only makes sense
// while a discount is actually live on that option.
function optionDiscountedNow(p, opt) {
  if (!p || !opt) return false;
  if (optionSalePrice(opt, p) != null) return true;
  if (megaDisplayPrice(p, opt) != null) return true;
  if (p.sale_featured && p.sale_price != null && p.sale_price !== '') return true;
  if (megaNormBrand(p.brand) === 'medicube') return true;
  if (p.revlon_bundle) return true;
  return false;
}
// fb118: the remaining line for the SELECTED option (or the product
// line for single-price products, when opt is null).
function saleRemainingVisibleForOption(p, opt) {
  if (opt) {
    if (opt.sale_limit_qty == null) return false;
    const rem = optionSaleLimitRemaining(opt);
    return rem != null && rem > 0 && optionDiscountedNow(p, opt);
  }
  return saleRemainingVisible(p);
}
function cartCount() { return state.cart.reduce((a, i) => a + i.qty, 0); }
// fb117: resolve the cached catalog product for a cart line (grid/detail
// cache, same pattern as isMegaSaleCartLine). Uncached lines fall back
// to today's behaviour — the server is the truth at checkout.
function cartProductFor(i) {
  if (!i) return null;
  return (state.cardProducts && state.cardProducts[i.product_id]) ||
    (state.detail && String(state.detail.id) === String(i.product_id) ? state.detail : null);
}
// Client mirror of the server priority (saleDiscountSource): a sale price
// first, then Medicube tier, Revlon bundle (2+ total sticks), then Mega.
function cartDiscountSource(p, i, revlonTotal) {
  let onSale = false;
  if (i.option_label) {
    const opt = (p.options || []).find((o) => o.label === i.option_label);
    if (opt && optionSalePrice(opt) != null) onSale = true;
    else if (p.sale_featured && p.sale_price != null && p.sale_price !== '') onSale = true; // fb99 flag case
  } else if (p.sale_price != null && p.sale_price !== '' && Number(p.sale_price) < Number(p.price)) onSale = true;
  if (onSale) return 'sale';
  if (megaNormBrand(p.brand) === 'medicube') return 'medicube';
  if (p.revlon_bundle && revlonTotal >= 2) return 'revlon';
  const opt = i.option_label ? (p.options || []).find((o) => o.label === i.option_label) : null;
  if (megaSaleLinePrice(p, opt) != null) return 'mega';
  return null;
}
// Allocate the sale limit across the cart (in cart order): the first
// `remaining` units of each limited product get the discount, the rest
// pay full price. Returns a Map keyed by cart-line key. Recomputed on
// every render — the cart is small.
// fb118: option products split per OPTION — each option's own remaining,
// keyed product + option label, so one option hitting 0 never affects
// another. Non-option products keep the fb117 per-product counter.
function cartSplitAlloc() {
  const out = new Map();
  const revlonTotal = state.cart.reduce((a, i) => {
    const p = cartProductFor(i);
    return a + (p && p.revlon_bundle ? (Number(i.qty) || 0) : 0);
  }, 0);
  const remaining = {};
  for (const i of state.cart) {
    const p = cartProductFor(i);
    if (!p) { out.set(i.key, null); continue; }
    const hasOpts = Array.isArray(p.options) && p.options.length;
    const opt = hasOpts && i.option_label ? (p.options || []).find((o) => o.label === i.option_label) : null;
    const limQty = hasOpts ? (opt ? opt.sale_limit_qty : null) : p.sale_limit_qty;
    if (limQty == null) { out.set(i.key, null); continue; }
    const source = cartDiscountSource(p, i, revlonTotal);
    if (!source) { out.set(i.key, null); continue; }
    const key = hasOpts ? String(p.id) + '|' + (i.option_label || '') : String(p.id);
    if (remaining[key] == null) {
      const rem = hasOpts ? optionSaleLimitRemaining(opt) : saleLimitRemaining(p);
      remaining[key] = rem == null ? Infinity : rem;
    }
    const dq = Math.min(Number(i.qty) || 0, Math.max(0, remaining[key]));
    remaining[key] -= dq;
    out.set(i.key, { discounted: dq, full: Math.max(0, (Number(i.qty) || 0) - dq), source });
  }
  return out;
}
// The regular (full) price of one cart line — stored at add time, else
// the cached product's regular price, else the stored price.
function cartFullPrice(i) {
  if (i.full_price != null) return Number(i.full_price);
  const p = cartProductFor(i);
  if (p) {
    if (i.option_label) {
      const opt = (p.options || []).find((o) => o.label === i.option_label);
      if (opt) return Number(opt.price);
    }
    return Number(p.price);
  }
  return Number(i.price);
}
// The line total the customer actually pays: sale lines blend discounted
// units at the sale price with the rest at full price; Mega/Medicube/
// Revlon lines pay full price on the line (their discount is a separate
// server-computed row).
function cartLineTotal(i, alloc) {
  const split = alloc ? alloc.get(i.key) : null;
  if (split && split.source === 'sale') return split.discounted * Number(i.price) + split.full * cartFullPrice(i);
  return Number(i.price) * (Number(i.qty) || 0);
}
// "2 × sale price + 1 × full price" under a mixed cart line (or the Mega /
// promo wording for those sources). Only when a line is actually split.
function cartSplitNote(i, alloc) {
  const split = alloc ? alloc.get(i.key) : null;
  if (!split || split.discounted <= 0 || split.full <= 0) return '';
  const key = split.source === 'mega' ? 'split_mega_units' : (split.source === 'sale' ? 'split_sale_units' : 'split_promo_units');
  return t(key).replace('{d}', String(split.discounted)).replace('{f}', String(split.full));
}
// Split note for a STORED order line (order detail / admin detail /
// voucher print) — the allocation frozen at order time rides on the
// line, so no cart allocation is needed.
function orderLineSplitNote(it) {
  if (!it || it.discounted_qty == null) return '';
  const dq = Number(it.discounted_qty) || 0;
  const fq = Math.max(0, (Number(it.qty) || 0) - dq);
  if (dq <= 0 || fq <= 0) return '';
  const key = it.discount_source === 'mega' ? 'split_mega_units' : (it.discount_source === 'sale' ? 'split_sale_units' : 'split_promo_units');
  return t(key).replace('{d}', String(dq)).replace('{f}', String(fq));
}
function cartSubtotal() {
  const alloc = cartSplitAlloc();
  return state.cart.reduce((a, i) => a + cartLineTotal(i, alloc), 0);
}
function couponDiscount() {
  if (!state.coupon) return 0;
  // A scoped coupon discounts only its matching items, never the whole cart.
  const c = state.coupon;
  const alloc = cartSplitAlloc();
  const base = state.cart.reduce((a, i) => {
    const brandOk = !c.brands || !c.brands.length || c.brands.includes(i.brand);
    const prodOk = !c.products || !c.products.length || c.products.includes(i.product_id);
    if (!brandOk || !prodOk) return a;
    const split = alloc.get(i.key);
    if (split) {
      // fb117: the server counts only the full-price units of a split
      // line for a non-stackable coupon; a stackable coupon takes the
      // blended line total.
      if (c.stackable === false) return a + split.full * cartFullPrice(i);
      return a + cartLineTotal(i, alloc);
    }
    if (isMegaSaleCartLine(i)) return a; // fb115: no coupon on mega-sale lines
    return a + i.price * i.qty;
  }, 0);
  if (base <= 0) return 0;
  if (c.type === 'percent') return Math.round(base * Number(c.value) / 100);
  return Math.min(Number(c.value) || 0, base);
}
// fb115: is this cart line a Mega Sale line? The line stores brand +
// option, but not the product's sale state — resolve it from the cached
// product (grid/detail) when available. Uncached lines fall back to
// included (the server still excludes them at order time).
function isMegaSaleCartLine(i) {
  if (!megaSaleActive() || !i) return false;
  if (MEGA_OFFICIAL_BRANDS.indexOf(String(i.brand || '').toLowerCase().replace(/\s+/g, ' ').trim()) < 0) return false;
  const p = (state.cardProducts && state.cardProducts[i.product_id]) || (state.detail && String(state.detail.id) === String(i.product_id) ? state.detail : null);
  if (!p) return false;
  if (p.revlon_bundle) return false;
  if (i.option_label) {
    const opt = (p.options || []).find((o) => o.label === i.option_label);
    if (!opt) return false;
    if (optionSalePrice(opt) != null) return false;
    if (p.sale_featured && p.sale_price != null && p.sale_price !== '') return false;
    return true;
  }
  if (p.sale_price != null && p.sale_price !== '' && Number(p.sale_price) < Number(p.price)) return false;
  return true;
}
function couponScopeText(c) {
  const parts = [];
  if (c.brands && c.brands.length) parts.push(t('coupon_for_brands') + ': ' + c.brands.join(', '));
  if (c.products && c.products.length) parts.push(t('coupon_for_products') + ': ' + ((c.product_names && c.product_names.length ? c.product_names : c.products).join(', ')));
  if ((c.customers && c.customers.length) || c.customers_only) parts.push(t('coupon_for_customers') + (c.customers && c.customers.length ? ' (' + c.customers.length + ')' : ''));
  return parts.length ? parts.join(' • ') : t('coupon_for_all');
}
// Client mirror of the server validity check (fix-batch-47/48/49): a coupon
// is usable only while active AND inside [valid_from, valid_until] AND under
// its usage limit (usage_count comes from the manage list) AND with at least
// one scoped product still having discounted units left.
function couponIsUsableClient(c) {
  if (!c || c.active === false) return false;
  const now = Date.now();
  if (c.valid_from && new Date(c.valid_from).getTime() > now) return false;
  if (c.valid_until && new Date(c.valid_until).getTime() < now) return false;
  if (c.usage_limit != null && (c.usage_count || 0) >= c.usage_limit) return false;
  if (c.product_qtys && Object.keys(c.product_qtys).length && Array.isArray(c.products) && c.products.length) {
    const anyLeft = c.products.some((id) => c.product_qtys[id] == null || couponProductRemainingClient(c, id) > 0);
    if (!anyLeft) return false;
  }
  return true;
}
// Client mirror of the server qty-cap check (fix-batch-49): remaining
// discounted units for one product (null = no cap). product_usage comes
// from the manage list.
function couponProductRemainingClient(c, productId) {
  if (!c || !c.product_qtys || c.product_qtys[productId] == null) return null;
  const used = (c.product_usage && c.product_usage[productId]) || 0;
  return Math.max(0, c.product_qtys[productId] - used);
}
// "• Name: 1/2 ခု ရောင်းပြီးသား" per capped product (Manage list).
function couponProductQtyText(c) {
  if (!c || !c.product_qtys || !Object.keys(c.product_qtys).length) return '';
  const out = [];
  (c.products || []).forEach((id, i) => {
    if (c.product_qtys[id] == null) return;
    const name = (c.product_names && c.product_names[i]) || id;
    const used = (c.product_usage && c.product_usage[id]) || 0;
    out.push('• ' + name + ': ' + used + '/' + c.product_qtys[id] + ' ' + t('coupon_qty_sold'));
  });
  return out.join('  ');
}
// ISO instant -> datetime-local value in Yangon time (for the edit form).
function isoToYangonInput(iso) {
  if (!iso) return '';
  const d = new Date(new Date(iso).getTime() + 6.5 * 60 * 60 * 1000);
  return Number.isNaN(d.getTime()) ? '' : d.toISOString().slice(0, 16);
}
// Manage list usage line: "သုံးထားတာ 3/10 စောင် • လျှော့ပေးပြီးသား 45,000 Ks".
function couponUsageText(c) {
  const used = c.usage_count || 0;
  const lim = c.usage_limit != null ? '/' + c.usage_limit : '';
  return t('coupon_used_label') + ' ' + used + lim + ' ' + t('coupon_vouchers') + ' • ' + t('coupon_discount_given') + ' ' + fmt(c.total_discount || 0);
}
// Map a server coupon error to its message key (admin apply path).
function couponErrorKey(e) {
  const m = e && e.message;
  if (m === 'no_eligible_items') return 'coupon_no_eligible_items';
  if (m === 'order_locked') return 'order_locked';
  if (m === 'coupon_limit_reached') return 'coupon_limit_reached';
  if (m === 'coupon_not_new_customer') return 'coupon_not_new_customer';
  if (m === 'coupon_expired') return 'coupon_expired';
  if (m === 'coupon_not_yet_valid') return 'coupon_not_yet_valid';
  return 'coupon_invalid';
}
function couponValidityText(c) {
  if (!c.valid_from && !c.valid_until) return t('coupon_no_limit');
  const f = c.valid_from ? fmtDate(c.valid_from) : '—';
  const u = c.valid_until ? fmtDate(c.valid_until) : '—';
  return f + ' → ' + u;
}
function couponValidityTag(c) {
  if (c.active === false) return t('coupon_inactive_tag');
  if (c.valid_from && new Date(c.valid_from).getTime() > Date.now()) return t('coupon_upcoming');
  if (c.valid_until && new Date(c.valid_until).getTime() < Date.now()) return t('coupon_expired_tag');
  return t('coupon_active_tag');
}
// datetime-local gives Yangon wall time with no zone — treat it as Yangon
// time (+06:30) and convert to an ISO instant for the server.
function yangonInputToISO(v) {
  if (!v) return null;
  const d = new Date(String(v).trim() + ':00+06:30');
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}
function cartTotal() { return Math.max(0, cartSubtotal() - couponDiscount() - vipDiscount() - promoDiscount() - revlonDiscount() - megaDiscount() - checkinDiscount()); }
// Daily Check-in discount (fix-batch-93): the picked check-in coupons,
// each a fixed amount, stacking with each other AND with the VIP discount
// or one regular coupon. Only when the subtotal reaches 50,000 Ks; the
// discount can never push the total below 0. The server re-checks every
// rule at order time — this is the display math only.
const CHECKIN_MIN_SUBTOTAL = 50000;
function checkinSelectedCoupons() {
  if (!state.checkin || !Array.isArray(state.checkin.coupons)) return [];
  const byCode = new Map(state.checkin.coupons.map((c) => [c.code, c]));
  return (state.checkinSelected || []).map((code) => byCode.get(code)).filter(Boolean);
}
function checkinDiscount() {
  const sel = checkinSelectedCoupons();
  if (!sel.length) return 0;
  if (cartSubtotal() < CHECKIN_MIN_SUBTOTAL) return 0;
  const room = cartSubtotal() - couponDiscount() - vipDiscount() - promoDiscount() - revlonDiscount() - megaDiscount();
  const sum = sel.reduce((a, c) => a + (Number(c.value) || 0), 0);
  return Math.min(sum, Math.max(0, room));
}
// VIP discount (fix-batch-52): server-computed preview; a coupon always
// wins over VIP, so the VIP line is 0 while a coupon is applied.
function vipDiscount() {
  if (state.coupon) return 0;
  return (state.vipPreview && state.vipPreview.discount) || 0;
}
let vipPreviewTimer = null;
let vipPreviewSeq = 0;
function refreshVipPreview() {
  clearTimeout(vipPreviewTimer);
  vipPreviewTimer = setTimeout(doRefreshVipPreview, 350);
}
async function doRefreshVipPreview() {
  const seq = ++vipPreviewSeq;
  if (!state.user || state.coupon || !state.cart.length) { state.vipPreview = null; paintVipRow(); return; }
  try {
    const res = await api('/vip/preview', { method: 'POST', body: JSON.stringify({ items: state.cart.map((i) => ({ product_id: i.product_id, qty: i.qty, option_label: i.option_label || undefined })) }), idempotent: true });
    if (seq !== vipPreviewSeq) return;
    state.vipPreview = (res && res.valid) ? { discount: res.discount, pct: res.pct } : null;
  } catch (e) { if (seq === vipPreviewSeq) state.vipPreview = null; }
  paintVipRow();
}
function paintVipRow() {
  const row = $('#cartVipRow');
  if (!row) return;
  const d = vipDiscount();
  row.hidden = d <= 0;
  $('#cartVipDiscount').textContent = '−' + fmt(d);
  const lbl = $('#lblVipDiscount');
  if (lbl) lbl.textContent = t('vip_discount') + (state.vipPreview && state.vipPreview.pct ? ' ' + state.vipPreview.pct + '%' : '');
  const total = $('#cartTotal');
  if (total) total.textContent = fmt(cartTotal());
}
// fb100: Medicube tier promotion preview — server-computed, public (no
// login). Runs on every cart change like the VIP preview; the server
// re-computes it at order time, so this is display math only.
let promoPreviewTimer = null;
let promoPreviewSeq = 0;
function promoDiscount() { return (state.promoPreview && state.promoPreview.discount) || 0; }
function refreshPromoPreview() {
  clearTimeout(promoPreviewTimer);
  promoPreviewTimer = setTimeout(doRefreshPromoPreview, 350);
}
async function doRefreshPromoPreview() {
  const seq = ++promoPreviewSeq;
  if (!state.cart.length) { state.promoPreview = null; paintPromoRow(); return; }
  try {
    const res = await api('/promo/medicube-preview', { method: 'POST', body: JSON.stringify({ items: state.cart.map((i) => ({ product_id: i.product_id, qty: i.qty, option_label: i.option_label || undefined })) }), idempotent: true });
    if (seq !== promoPreviewSeq) return;
    state.promoPreview = (res && res.discount > 0) ? { discount: res.discount, pct: res.pct, qty: res.qty } : null;
  } catch (e) { if (seq === promoPreviewSeq) state.promoPreview = null; }
  paintPromoRow();
}
function paintPromoRow() {
  const row = $('#cartPromoRow');
  if (!row) return;
  const d = promoDiscount();
  row.hidden = d <= 0;
  $('#cartPromoDiscount').textContent = '−' + fmt(d);
  const lbl = $('#lblPromoDiscount');
  if (lbl) lbl.textContent = t('promo_discount') + (state.promoPreview && state.promoPreview.pct ? ' ' + state.promoPreview.pct + '%' : '');
  const total = $('#cartTotal');
  if (total) total.textContent = fmt(cartTotal());
}
// fb112: Revlon bundle preview — same pattern as the Medicube preview
// (server-computed, public, display math only; the server re-computes
// it at order time). Runs on every cart change alongside the Medicube
// preview; both rows show when both discounts apply.
let revlonPreviewTimer = null;
let revlonPreviewSeq = 0;
function revlonDiscount() { return (state.revlonPreview && state.revlonPreview.discount) || 0; }
function refreshRevlonPreview() {
  clearTimeout(revlonPreviewTimer);
  revlonPreviewTimer = setTimeout(doRefreshRevlonPreview, 350);
}
async function doRefreshRevlonPreview() {
  const seq = ++revlonPreviewSeq;
  if (!state.cart.length) { state.revlonPreview = null; paintRevlonRow(); return; }
  try {
    const res = await api('/promo/revlon-preview', { method: 'POST', body: JSON.stringify({ items: state.cart.map((i) => ({ product_id: i.product_id, qty: i.qty, option_label: i.option_label || undefined })) }), idempotent: true });
    if (seq !== revlonPreviewSeq) return;
    state.revlonPreview = (res && res.discount > 0) ? { discount: res.discount, qty: res.qty } : null;
  } catch (e) { if (seq === revlonPreviewSeq) state.revlonPreview = null; }
  paintRevlonRow();
}
function paintRevlonRow() {
  const row = $('#cartRevlonRow');
  if (!row) return;
  const d = revlonDiscount();
  row.hidden = d <= 0;
  $('#cartRevlonDiscount').textContent = '−' + fmt(d);
  const lbl = $('#lblRevlonDiscount');
  if (lbl) lbl.textContent = t('revlon_discount');
  const total = $('#cartTotal');
  if (total) total.textContent = fmt(cartTotal());
}

// fb115: Mega Sale — 12% off the 5 official brands, Dec 11 20:00 →
// Dec 12 24:00 Yangon only. The window is fixed UTC instants (Yangon is
// +06:30): start Dec 11 13:30 UTC, end Dec 12 17:30 UTC. Server time wins
// over the device clock — /api/mega-sale returns the server's now and the
// offset is applied to every countdown/pricing check, so a wrong phone
// clock cannot fake the sale.
const MEGA_SALE_PCT = 12;
const MEGA_SALE_START_MS = Date.UTC(2026, 11, 11, 13, 30, 0);
const MEGA_SALE_END_MS = Date.UTC(2026, 11, 12, 17, 30, 0);
const MEGA_OFFICIAL_BRANDS = ['cosrx', 'anua', 'kundal', 'p.calm', 'bebreeze'];
function megaNow() { return Date.now() + ((state.megaSale && state.megaSale.offsetMs) || 0); }
function megaSaleActive() {
  if (!state.megaSale || !state.megaSale.loaded) return false;
  const t = megaNow();
  return t >= MEGA_SALE_START_MS && t < MEGA_SALE_END_MS;
}
function megaStripState() {
  const t = megaNow();
  if (t >= MEGA_SALE_END_MS) return 'ended';
  if (t >= MEGA_SALE_START_MS) return 'live';
  return 'teaser';
}
function megaNormBrand(s) { return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim(); }
function megaIsBrand(p) { return !!p && MEGA_OFFICIAL_BRANDS.indexOf(megaNormBrand(p.brand)) >= 0; }
// The 12%-off price for one line (product + selected option), or null when
// the line is not eligible — client mirror of the server rule
// (isMegaSaleLine): official brand + in window + not already discounted
// (option/product sale, Medicube tier, Revlon bundle). Display only; the
// cart/checkout totals come from the server preview, never from this.
function megaSaleLinePrice(p, opt) {
  if (!megaSaleActive() || !megaIsBrand(p) || p.revlon_bundle) return null;
  if (megaNormBrand(p.brand) === 'medicube') return null;
  if (opt) {
    if (optionSalePrice(opt) != null) return null;
    if (p.sale_featured && p.sale_price != null && p.sale_price !== '') return null;
    return Math.round(Number(opt.price) * (100 - MEGA_SALE_PCT) / 100);
  }
  if (p.sale_price != null && p.sale_price !== '' && Number(p.sale_price) < Number(p.price)) return null;
  return Math.round(Number(p.price) * (100 - MEGA_SALE_PCT) / 100);
}
// fb117: the 12%-off DISPLAY price — null once the product's sale limit
// is used up (the server gives no mega discount then). megaSaleLinePrice
// itself stays catalog-based: the discount-source detection
// (cartDiscountSource) and the coupon exclusion must still see a mega
// line as a mega line.
// fb118: the gate is the SELECTED option's own limit for option
// products (or the product limit for single-price products).
function megaDisplayPrice(p, opt) {
  if (opt) { if (!optionSaleLimitActive(opt)) return null; }
  else if (!saleLimitActive(p)) return null;
  return megaSaleLinePrice(p, opt);
}
function fmtCountdown(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = s % 60;
  const p2 = (n) => String(n).padStart(2, '0');
  return p2(h) + ':' + p2(m) + ':' + p2(ss);
}
// Countdown strip (Home, between Daily Check-in and the hero banner).
// One 1-second ticker drives the strip AND the detail sheet — a single
// clock, so the two can never drift apart. A phase flip (teaser → live)
// rebuilds the strip and repaints the product prices.
let megaStripTimer = null;
let megaStripPhase = null;
function megaStripHtml(st) {
  const live = st === 'live';
  const head = live
    ? '<span class="ms-live-dot"></span>' + esc(t('mega_sale_live')) + ' <span class="ms-off">• 12% OFF</span>'
    : 'MEGA SALE <span class="ms-off">• 12% OFF</span>';
  return '<div class="ms-main">' +
    '<div class="ms-head">' + head + '</div>' +
    '<div class="ms-sub">COSRX • ANUA • KUNDAL • P.CALM • BeBreeze</div>' +
    '<div class="ms-sub">' + esc(t('mega_sale_terms')) + '</div>' +
    '</div>' +
    '<div class="ms-timer"><div class="ms-time" id="megaSaleTime">--:--:--</div>' +
    '<div class="ms-cap">' + esc(live ? t('mega_sale_ends_in') : t('mega_sale_starts_in')) + '</div>' +
    '<div class="ms-hint">' + esc(t('mega_sale_details')) + ' ›</div></div>';
}
function paintMegaStrip() {
  const el = $('#megaSaleStrip');
  if (!el) return;
  if (!state.megaSale || !state.megaSale.loaded) { el.hidden = true; return; }
  const st = megaStripState();
  if (st === 'ended') { el.hidden = true; megaStripPhase = 'ended'; return; }
  if (st !== megaStripPhase) {
    megaStripPhase = st;
    el.hidden = false;
    el.dataset.phase = st;
    el.innerHTML = megaStripHtml(st);
    // Prices change with the phase — repaint the grids (Home only).
    if (!$('#view-home').hidden) {
      loadHomeGrid(true);
      loadSection('best', '#rowBest', null);
      loadSection('sale', '#rowSale', '#saleSectionHead');
    }
    // The detail sheet is open: its button/teaser text follows the phase.
    if (!$('#megaModal').hidden) renderMegaSheet();
  }
  const target = st === 'live' ? MEGA_SALE_END_MS : MEGA_SALE_START_MS;
  const timeEl = $('#megaSaleTime');
  if (timeEl) timeEl.textContent = fmtCountdown(target - megaNow());
  // Same clock as the strip — the sheet timer ticks from here.
  const sheetTime = $('#megaSheetTime');
  if (sheetTime && !$('#megaModal').hidden) sheetTime.textContent = fmtCountdown(target - megaNow());
}
function repaintMegaStrip() { megaStripPhase = null; paintMegaStrip(); }
async function refreshMegaSale() {
  try {
    const r = await api('/mega-sale');
    state.megaSale = { active: !!r.active, offsetMs: (r.now || Date.now()) - Date.now(), loaded: true };
  } catch (e) {
    state.megaSale = { active: false, offsetMs: 0, loaded: false };
  }
  repaintMegaStrip();
}
// Mega Sale detail sheet — same modal pattern as the Daily Check-in sheet
// (openOverlay/closeOverlay, ✕ top-right, backdrop tap closes). Opens
// from the strip tap; unreachable after Dec 12 24:00 because the strip
// is gone by then.
function openMegaSheet() {
  if (!state.megaSale || !state.megaSale.loaded) return;
  if (megaStripState() === 'ended') return;
  renderMegaSheet();
  openOverlay('#megaOverlay', '#megaModal');
}
function renderMegaSheet() {
  const st = megaStripState();
  const live = st === 'live';
  const target = live ? MEGA_SALE_END_MS : MEGA_SALE_START_MS;
  $('#megaBody').innerHTML =
    '<div class="mega-sheet-title">MEGA SALE</div>' +
    '<div class="mega-sheet-off">12% OFF</div>' +
    '<div class="mega-sheet-timer" id="megaSheetTime">' + fmtCountdown(target - megaNow()) + '</div>' +
    '<div class="mega-sheet-cap">' + esc(live ? t('mega_sale_ends_in') : t('mega_sale_starts_in')) + '</div>' +
    '<div class="mega-sheet-brands"><span>COSRX</span><span>ANUA</span><span>KUNDAL</span><span>P.CALM</span><span>BeBreeze</span></div>' +
    '<div class="mega-sheet-window">' + esc(t('mega_sale_window')) + '</div>' +
    '<div class="mega-sheet-terms">' + esc(t('mega_sale_terms')) + '</div>' +
    (live
      ? '<button type="button" class="btn btn-primary btn-block" id="megaSheetGoSale">' + esc(t('mega_sale_view_sale')) + '</button>'
      : '<div class="mega-sheet-teaser">' + esc(t('mega_sale_starts_at')) + '</div>');
  const go = $('#megaSheetGoSale');
  if (go) go.addEventListener('click', () => {
    closeOverlay('#megaOverlay', '#megaModal');
    // Official-brand products (the Mega Sale items) in the shop grid.
    state.brandFilter = '';
    state.typeFilter = '';
    state.sectionFilter = 'mega';
    state.searchQuery = '';
    $('#searchInput').value = '';
    renderChips($('#brandChips'));
    renderTypeChips($('#typeChips'));
    showView('home');
    loadHomeGrid(true);
    const g = $('#gridHome');
    if (g) g.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}
// fb115: Mega Sale preview — same pattern as the Medicube/Revlon previews
// (server-computed, public, display math only; the server re-computes it
// at order time). Runs on every cart change alongside the other previews.
let megaPreviewTimer = null;
let megaPreviewSeq = 0;
function megaDiscount() { return (state.megaPreview && state.megaPreview.discount) || 0; }
function refreshMegaPreview() {
  clearTimeout(megaPreviewTimer);
  megaPreviewTimer = setTimeout(doRefreshMegaPreview, 350);
}
async function doRefreshMegaPreview() {
  const seq = ++megaPreviewSeq;
  if (!state.cart.length) { state.megaPreview = null; paintMegaRow(); return; }
  try {
    const res = await api('/promo/mega-sale-preview', { method: 'POST', body: JSON.stringify({ items: state.cart.map((i) => ({ product_id: i.product_id, qty: i.qty, option_label: i.option_label || undefined })) }), idempotent: true });
    if (seq !== megaPreviewSeq) return;
    state.megaPreview = (res && res.discount > 0) ? { discount: res.discount, pct: res.pct, qty: res.qty } : null;
  } catch (e) { if (seq === megaPreviewSeq) state.megaPreview = null; }
  paintMegaRow();
}
function paintMegaRow() {
  const row = $('#cartMegaRow');
  if (!row) return;
  const d = megaDiscount();
  row.hidden = d <= 0;
  $('#cartMegaDiscount').textContent = '−' + fmt(d);
  const lbl = $('#lblMegaDiscount');
  if (lbl) lbl.textContent = t('mega_sale_discount') + (state.megaPreview && state.megaPreview.pct ? ' ' + state.megaPreview.pct + '%' : '');
  const total = $('#cartTotal');
  if (total) total.textContent = fmt(cartTotal());
}
function updateCartBadge() {
  const n = cartCount();
  const badge = $('#navCartCount');
  if (!badge) return;
  const changed = badge.textContent !== String(n);
  badge.hidden = n === 0;
  badge.textContent = n;
  // fb96: pop the badge when the count changes so the eye catches it.
  if (changed && n > 0) {
    badge.classList.remove('pop');
    void badge.offsetWidth;
    badge.classList.add('pop');
  }
}

/* ---------------- i18n apply ---------------- */
function applyI18n() {
  document.documentElement.lang = lang === 'my' ? 'my' : 'en';
  $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $('#searchInput').placeholder = t('search_ph');
  $('#searchBtn').textContent = t('search_btn');
  $('#heroTagline').textContent = t('hero_tag');
  $('#bestTitle').textContent = t('best');
  $('#saleTitle').textContent = t('sale');
  $('#allTitle').textContent = t('all');
  $('#ordersTitle').textContent = t('orders_title');
  $('#accountTitle').textContent = t('account_title');
  $('#couponTitle').textContent = t('coupons_title');
  $('#wishlistTitle').textContent = t('wishlist_title');
  $('#checkoutTitle').textContent = t('checkout_title');
  $('#manageTitle').textContent = t('nav_manage');
  $('#cartTitle').textContent = t('cart');
  $('#lblSubtotal').textContent = t('subtotal');
  $('#lblDiscount').textContent = t('discount');
  $('#lblCheckinDiscount').textContent = t('checkin_discount');
  $('#lblPromoDiscount').textContent = t('promo_discount');
  $('#lblRevlonDiscount').textContent = t('revlon_discount');
  $('#lblMegaDiscount').textContent = t('mega_sale_discount');
  $('#lblTotal').textContent = t('total');
  $('#checkoutBtn').textContent = t('checkout');
  $('#homeMoreBtn').textContent = t('more');
  $('#homeClearBtn').textContent = '✕ ' + t('clear_filters');
  $('#footerPhoneLabel').textContent = t('shop_phone');
  $('#footerHours').textContent = t('shop_hours');
  $('#langToggle').textContent = lang === 'my' ? 'EN' : 'မြန်မာ';
  $$('[data-viewall]').forEach((b) => { b.textContent = t('view_all'); });
  refreshAuthUI();
  renderCart();
  repaintMegaStrip(); // fb115: strip + sheet copy follow the language
}

/* ---------------- views / nav ---------------- */
function showView(name) {
  state.currentView = name; // fb129
  // fb122: Manage gets a wider desktop container (~1280px, styles.css
  // body.mg-wide) so the catalog table is not squeezed into the shop's
  // 1024px column on wide monitors. Customer views keep 1024px; phones
  // are unaffected (the widening is inside a min-width:641px query).
  document.body.classList.toggle('mg-wide', name === 'manage');
  ['home', 'orders', 'checkout', 'manage', 'wishlist', 'account'].forEach((v) => {
    const el = $('#view-' + v);
    if (el) el.hidden = v !== name;
  });
  $$('.nav-item').forEach((b) => b.classList.toggle('active', b.dataset.view === name));
  if (name === 'orders') loadOrders();
  if (name === 'manage') loadManage(state.manageTab);
  if (name === 'wishlist') loadWishlist();
  if (name === 'account') renderAccount();
  if (name === 'home') { paintVipStrip(); refreshCheckinStatus(); }
  updateChatVisibility(); // fb129
  window.scrollTo({ top: 0 });
}

/* ---------------- shop info / footer ---------------- */
async function loadShopInfo() {
  try {
    state.shopInfo = await api('/shop-info');
  } catch (e) { state.shopInfo = null; }
  const info = state.shopInfo;
  const msgUrl = (info && info.messenger_url) || 'https://m.me/beautyandme117';
  $('#messengerLink').href = msgUrl;
  const fab = $('#msgFabLink');
  if (fab) fab.href = msgUrl;
}
function appLinkUrl(kind) {
  if (!state.shopInfo || !state.shopInfo.app_links) return '';
  return state.shopInfo.app_links[kind] || '';
}

// fb116 (Apple Guideline 2.3.10): the App Store reviewer saw the footer
// "Google Play" button inside the iOS app and rejected v1.0 build 5.
// Inside the Capacitor iOS app there is no other store, so hide the whole
// footer store-button row there. The App Store button is dead inside the
// iOS app too: app_store_url is blank, so it would only toast
// "coming soon" while the reviewer is already in the App Store app.
// Web browsers and the Android app are untouched — both buttons stay.
function isIOSApp() {
  const cap = window.Capacitor;
  return !!(cap && cap.getPlatform && cap.getPlatform() === 'ios');
}
function hideStoreButtonsOnIOSApp() {
  if (!isIOSApp()) return;
  const fa = document.querySelector('.footer-apps');
  if (fa) fa.hidden = true;
}

// Open the Beauty & Me Page chat in the Messenger APP when it is installed.
// A plain m.me link opens messenger.com inside an in-app browser (Muse,
// Facebook, ...) instead of the app, because those webviews do not hand
// universal links to the app. The fb-messenger:// deep link IS handed to
// the app by the OS even from a webview.
// History: the first version set window.location.href to the deep link and
// fell back with window.location.href = m.me — on iOS the fallback fired
// while Safari was still visible and the SHOP TAB itself navigated to
// messenger.com. Fix-batch-45 tried a hidden iframe + blank tab, but iOS
// Safari never fires a custom scheme from a display:none iframe, and
// window.close() does nothing on iOS, so the user was left staring at a
// stuck about:blank tab. Fix-batch-45b went back to window.location.href
// = deepLink (proven to open the app) with a 2000ms new-tab fallback plus
// a "Could not open" banner when the popup blocker stopped it — the app
// opened directly, but the banner still appeared as a FALSE POSITIVE when
// the app switch took longer than 2s, and Pyae found it messy (2026-11-28
// 11:06). Fix-batch-45c (current): the banner is REMOVED — the fallback
// only ever opens a new tab, and the wait is 3500ms so a slow app switch
// (cold start) does not trigger it. If the popup blocker stops the
// fallback, nothing visible happens at all — the shop tab is never
// navigated away from, in any branch.
// fix-batch-104: cancel the web fallback as soon as the page hides (the
// Messenger app opened). The old 3500ms document.hidden check raced a slow
// cold-start app switch: the timer fired while the shop was still visible
// and the fallback opened messenger.com in an in-app browser sheet — that
// sheet is what Pyae saw when pressing Back from Messenger.
function openMessenger(ev) {
  if (ev) ev.preventDefault();
  const webUrl = (state.shopInfo && state.shopInfo.messenger_url) || 'https://m.me/beautyandme117';
  const deepLink = 'fb-messenger://user-thread/492402784161579';
  const capBrowser = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Browser;
  let fallbackTimer = null;
  const cancelFallback = () => {
    if (fallbackTimer) { clearTimeout(fallbackTimer); fallbackTimer = null; }
    document.removeEventListener('visibilitychange', onHide);
    window.removeEventListener('pagehide', cancelFallback);
  };
  const onHide = () => { if (document.hidden) cancelFallback(); };
  document.addEventListener('visibilitychange', onHide);
  window.addEventListener('pagehide', cancelFallback);
  // Inside the Capacitor app the web fallback opens in the system browser
  // via the Browser plugin, so the app itself never navigates away.
  if (capBrowser && capBrowser.open) {
    window.location.href = deepLink;
    fallbackTimer = setTimeout(() => { cancelFallback(); capBrowser.open({ url: webUrl }); }, 3500);
    return;
  }
  window.location.href = deepLink;
  fallbackTimer = setTimeout(() => {
    cancelFallback();
    try { window.open(webUrl, '_blank', 'noopener'); } catch (e) {}
  }, 3500);
}
async function onAppButton(kind) {
  let url = appLinkUrl(kind);
  if (url) { window.open(url, '_blank', 'noopener'); return; }
  // fb135: shopInfo is fetched async at load — a tap before it resolves
  // (or after that fetch failed) toasted a false "coming soon" even
  // though the link is set (Pyae 2026-12-12). Fetch on click first and
  // only toast if the link is genuinely empty. The blank tab is opened
  // synchronously inside the tap so popup blockers don't eat the open
  // that happens after the await.
  const win = window.open('', '_blank');
  await loadShopInfo();
  url = appLinkUrl(kind);
  if (url) {
    if (win) { win.opener = null; win.location.href = url; }
    else window.open(url, '_blank', 'noopener');
  } else {
    if (win) win.close();
    toast(t('coming_soon'));
  }
}

/* ---------------- product types ---------------- */
async function loadTypes() {
  try {
    state.types = await api('/types');
  } catch (e) { state.types = []; }
  renderTypeChips($('#typeChips'));
}
function typeLabel(t) {
  const e = (state.types || []).find((x) => x.type === t);
  return e ? e.label : t;
}
function renderTypeChips(container) {
  if (!container) return;
  const all = [{ type: '', label: t('all'), count: null }];
  const list = all.concat(state.types || []);
  container.innerHTML = list.map((x) => {
    const active = state.typeFilter === x.type;
    return '<button type="button" class="chip' + (active ? ' active' : '') + '" data-type="' + esc(x.type) + '">' +
      esc(x.label) + (x.count != null ? ' (' + x.count + ')' : '') + '</button>';
  }).join('');
  $$('.chip', container).forEach((btn) => {
    btn.addEventListener('click', () => {
      state.typeFilter = btn.dataset.type;
      state.homeOffset = 0;
      renderTypeChips($('#typeChips'));
      loadHomeGrid(true);
    });
  });
}

/* ---------------- brands ---------------- */
async function loadBrands() {
  try {
    state.brands = await api('/brands');
  } catch (e) { state.brands = []; }
  renderChips($('#brandChips'));
}
function renderChips(container) {
  if (!container) return;
  const all = [{ name: '', count: null }];
  const list = all.concat(state.brands || []);
  container.innerHTML = list.map((b) => {
    const label = b.name === '' ? t('all') : b.name;
    const active = state.brandFilter === b.name;
    return '<button type="button" class="chip' + (active ? ' active' : '') + '" data-brand="' + esc(b.name) + '">' +
      esc(label) + (b.count != null ? ' (' + b.count + ')' : '') + '</button>';
  }).join('');
  $$('.chip', container).forEach((btn) => {
    btn.addEventListener('click', () => {
      state.brandFilter = btn.dataset.brand;
      state.homeOffset = 0;
      renderChips($('#brandChips'));
      loadHomeGrid(true);
    });
  });
}

/* ---------------- product cards ---------------- */
// If a product photo fails to load (dead WooCommerce link, or the tablet
// cannot reach the old site right now), show the "no image" placeholder
// instead of the browser's broken-image icon. Called from inline onerror.
function imgFallback(el) {
  el.style.display = 'none';
  const wrap = el.parentElement;
  if (wrap && !wrap.querySelector('.img-placeholder')) {
    const s = document.createElement('span');
    s.className = 'img-placeholder';
    s.textContent = t('no_image');
    wrap.appendChild(s);
  }
}
// Selected option on a grid card: the customer's pick if still in stock,
// else the first in-stock option, else the first option. Shared by cardHTML
// and the fb96 card stepper so both always agree on the selected option.
function cardSelOpt(p) {
  if (!p.options || !p.options.length) return null;
  return p.options.find((o) => o.label === state.cardOpt[p.id] && o.in_stock) || p.options.find((o) => o.in_stock) || p.options[0];
}
function cardHTML(p) {
  // Variation products: show every size/shade as a tappable chip on the card
  // so customers see the other options (and their prices) without opening the
  // detail page. The first option is selected by default (highlighted).
  const hasOpts = Array.isArray(p.options) && p.options.length > 0;
  // Default to the first option that is actually in stock (a sold-out first
  // option must not be the pre-selected one).
  const selOpt = cardSelOpt(p);
  const price = displayPrice(p);
  state.cardProducts[p.id] = p; // fb96: keep for stepper repaints
  // fb111: per-option sale prices — the badge/strike follow the SELECTED
  // option (a Mild sale shows while Mild is picked, not while Intensive
  // is). A product with any option on sale (or the fb99 flag case) still
  // gets a plain Sale badge.
  // fb117: the sale is dead once the limit is used up (full price, no
  // badge, no remaining line) — optionSalePrice/unitPrice read the
  // product's sale_remaining through the passed product.
  const selSale = hasOpts ? optionSalePrice(selOpt, p) : null;
  // fb115: Mega Sale — 12% off the selected option (or the single price)
  // for official brands in the window, unless another promo already
  // discounts the line. The badge + struck price follow the mega price.
  const selMega = hasOpts ? megaDisplayPrice(p, selOpt) : megaDisplayPrice(p, null); // fb117: limit-aware
  const hasSale = hasOpts
    ? selSale != null
    : (p.sale_price != null && p.sale_price !== '' && Number(p.sale_price) < Number(p.price) && saleLimitActive(p));
  const salePct = hasSale ? Math.round((1 - (hasOpts ? selSale : Number(p.sale_price)) / (hasOpts ? Number(selOpt.price) : Number(p.price))) * 100) : 0;
  // fb99: a Sale ★ product with a sale price set but no computable % (its
  // discount lives in an option price, e.g. Cleansing Oil 20 ml) still gets a
  // plain Sale badge so customers can see it is on sale.
  // fb113: Revlon bundle products have no sale_price either (the discount is
  // bundle-only, 2+ sticks) — same plain badge, never a % badge.
  const hasSaleFlag = !hasSale && ((hasOpts && p.options.some((o) => optionSalePrice(o, p) != null)) || (p.sale_featured && p.sale_price != null && p.sale_price !== '' && saleLimitActive(p)) || (p.revlon_bundle && saleLimitActive(p)) || p.medicube_tier || (hasOpts && p.options.some((o) => megaDisplayPrice(p, o) != null))); // fb117: no badge once the limit is used up; fb125: Medicube plain badge
  const img = p.image_url
    ? '<img src="' + esc(p.image_url) + '" alt="' + esc(p.name) + '" loading="lazy" onerror="imgFallback(this)">'
    : '<span class="img-placeholder">' + esc(t('no_image')) + '</span>';
  const priceHTML = hasOpts
    ? (selSale != null
      ? '<span class="was">' + fmt(selOpt.price) + '</span><span class="price-now">' + fmt(selSale) + '</span>'
      : (selMega != null
        ? '<span class="was">' + fmt(selOpt.price) + '</span><span class="price-now">' + fmt(selMega) + '</span>'
        : '<span class="price-now">' + fmt(optionPrice(selOpt, p)) + '</span>'))
    : (hasSale
      ? '<span class="was">' + fmt(p.price) + '</span><span class="price-now">' + fmt(p.sale_price) + '</span>'
      : (selMega != null
        ? '<span class="was">' + fmt(p.price) + '</span><span class="price-now">' + fmt(selMega) + '</span>'
        : '<span class="price-now">' + fmt(price) + '</span>'));
  const wished = isWished(p.id);
  return '<article class="card' + (p.in_stock ? '' : ' soldout') + '">' +
    '<div class="card-img-wrap"><button type="button" class="card-img" data-open="' + esc(String(p.id)) + '" aria-label="' + esc(p.name) + '">' + img + '</button>' +
    (selMega != null ? '<span class="sale-badge">' + esc(t('mega_sale_badge')) + '</span>' : (hasSale ? '<span class="sale-badge">−' + salePct + '%</span>' : (hasSaleFlag ? '<span class="sale-badge">' + esc(t('sale')) + '</span>' : ''))) +
    '<button type="button" class="wish-btn' + (wished ? ' active' : '') + '" data-wish="' + esc(String(p.id)) + '" aria-label="' + esc(t(wished ? 'wish_remove' : 'wish_add')) + '">' + (wished ? '♥' : '♡') + '</button></div>' +
    '<div class="card-body">' +
    '<span class="card-brand">' + esc(p.brand || '') + '</span>' +
    '<button type="button" class="card-name" data-open="' + esc(String(p.id)) + '" style="background:none;border:none;padding:0;text-align:left;font:inherit;color:inherit"><span>' + esc(p.name) + '</span></button>' +
    '<span class="card-price" data-cardprice="' + esc(String(p.id)) + '">' + priceHTML + '</span>' +
    (saleRemainingVisibleForOption(p, hasOpts ? selOpt : null) ? saleRemainingHTML(p, hasOpts ? selOpt : null) : '') +
    (hasOpts ? '<div class="card-opts">' + p.options.map((o) => '<button type="button" class="chip' + (o.label === selOpt.label ? ' active' : '') + '" data-opt="' + esc(String(p.id)) + '" data-label="' + esc(o.label) + '" data-price="' + (megaDisplayPrice(p, o) != null ? megaDisplayPrice(p, o) : optionPrice(o, p)) + '"' + (o.in_stock ? '' : ' disabled') + '>' + esc(o.label) + '</button>').join('') + '</div>' : '') +
    '<span class="badge ' + (p.in_stock ? 'in' : 'out') + '">' + esc(p.in_stock ? t('in_stock') : t('out_stock')) + '</span>' +
    '<div class="card-action" data-action="' + esc(String(p.id)) + '">' + cardActionHTML(p) + '</div>' +
    '</div></article>';
}
// fix-batch-96: the grid card shows a stepper once its selected option is
// in the cart, so the customer can see the item is added without opening
// the cart — and change the qty in place. The stepper replaces the Add
// button; − at qty 1 removes the line and the Add button comes back.
function cartQtyFor(pid, optLabel) {
  const it = state.cart.find((i) => i.key === String(pid) + '|' + (optLabel || ''));
  return it ? it.qty : 0;
}
function cardActionHTML(p) {
  const opt = cardSelOpt(p);
  const q = p.in_stock ? cartQtyFor(p.id, opt ? opt.label : null) : 0;
  if (q > 0) {
    const key = String(p.id) + '|' + (opt ? opt.label : '');
    return '<div class="card-stepper"><button type="button" data-cdec="' + esc(key) + '" aria-label="−">−</button><span>' + q + '</span><button type="button" data-cinc="' + esc(key) + '" aria-label="+">+</button></div>' +
      '<div class="card-added">✓ ' + esc(t('in_cart')) + '</div>';
  }
  return '<button type="button" class="btn btn-primary card-add" data-add="' + esc(String(p.id)) + '"' + (p.in_stock ? '' : ' disabled') + '>' + esc(t('add_cart')) + '</button>';
}
function bindCardAction(wrap) {
  $$('[data-add]', wrap).forEach((b) => b.addEventListener('click', () => quickAdd(b.dataset.add, state.cardOpt[b.dataset.add])));
  $$('[data-cinc]', wrap).forEach((b) => b.addEventListener('click', () => changeQty(b.dataset.cinc, 1)));
  $$('[data-cdec]', wrap).forEach((b) => b.addEventListener('click', () => changeQty(b.dataset.cdec, -1)));
}
function paintCardAction(pid) {
  const p = state.cardProducts[pid];
  if (!p) return;
  $$('.card-action[data-action="' + pid + '"]').forEach((wrap) => {
    wrap.innerHTML = cardActionHTML(p);
    bindCardAction(wrap);
  });
}
function paintCardActions() { Object.keys(state.cardProducts).forEach((pid) => paintCardAction(pid)); }
// Card option pick: remember the choice, show its price on the card, and
// highlight the tapped chip — without re-rendering the grid (keeps scroll).
// fb111: the sale badge follows the picked option too (price + strike +
// badge all recomputed from the option object).
function applyCardOption(card, pid, label, price) {
  state.cardOpt[pid] = label;
  const p = state.cardProducts[pid];
  if (card && p) {
    const opt = (p.options || []).find((o) => o.label === label) || null;
    const sale = opt ? optionSalePrice(opt, p) : null; // fb117: limit-aware
    const mega = opt ? megaDisplayPrice(p, opt) : null; // fb115, fb117: limit-aware
    const pe = card.querySelector('[data-cardprice]');
    if (pe) pe.innerHTML = sale != null
      ? '<span class="was">' + fmt(opt.price) + '</span><span class="price-now">' + fmt(sale) + '</span>'
      : (mega != null
        ? '<span class="was">' + fmt(opt.price) + '</span><span class="price-now">' + fmt(mega) + '</span>'
        : '<span class="price-now">' + fmt(price) + '</span>');
    // fb117: the remaining line follows the picked option too — it only
    // shows while the picked option (or another discount on the product)
    // is live and units are left.
    // fb118: per-option remaining — the picked option's own count.
    const oldRem = card.querySelector('.sale-remaining');
    if (oldRem) oldRem.remove();
    if (pe && saleRemainingVisibleForOption(p, opt)) {
      const remEl = document.createElement('span');
      remEl.className = 'sale-remaining';
      remEl.textContent = t('sale_limit_remaining').replace('{n}', String(opt ? optionSaleLimitRemaining(opt) : saleLimitRemaining(p)));
      pe.insertAdjacentElement('afterend', remEl);
    }
    const wrap = card.querySelector('.card-img-wrap');
    const oldBadge = wrap ? wrap.querySelector('.sale-badge') : null;
    if (oldBadge) oldBadge.remove();
    if (wrap && p.options && p.options.length) {
      let badge = null;
      if (mega != null) badge = t('mega_sale_badge');
      else if (sale != null) badge = '−' + Math.round((1 - sale / Number(opt.price)) * 100) + '%';
      else if (p.options.some((o) => optionSalePrice(o, p) != null) || (p.sale_featured && p.sale_price != null && p.sale_price !== '' && saleLimitActive(p)) || p.options.some((o) => megaDisplayPrice(p, o) != null)) badge = t('sale'); // fb117
      if (badge) {
        const el = document.createElement('span');
        el.className = 'sale-badge';
        el.textContent = badge;
        wrap.appendChild(el);
      }
    }
    $$('.chip', card).forEach((c) => c.classList.toggle('active', c.dataset.label === label));
  }
  paintCardAction(pid); // fb96: the stepper follows the newly picked option
}
function bindCards(container) {
  $$('[data-open]', container).forEach((b) => b.addEventListener('click', () => openProduct(b.dataset.open)));
  $$('.card-action', container).forEach((w) => bindCardAction(w));
  $$('[data-opt]', container).forEach((b) => b.addEventListener('click', (ev) => {
    ev.stopPropagation();
    applyCardOption(b.closest('.card'), b.dataset.opt, b.dataset.label, Number(b.dataset.price));
  }));
  $$('[data-wish]', container).forEach((b) => b.addEventListener('click', (ev) => {
    ev.stopPropagation();
    toggleWishlist(b.dataset.wish, b);
  }));
}
/* ---------------- wishlist (saved on this device, like the cart) ---------------- */
function isWished(id) { return (state.wishlist || []).some((w) => String(w.id) === String(id)); }
function saveWishlist() { localStorage.setItem('bm_wishlist', JSON.stringify(state.wishlist || [])); }
function updateWishlistBadge() {
  const n = (state.wishlist || []).length;
  const badge = $('#navWishCount');
  if (!badge) return;
  badge.hidden = n === 0;
  badge.textContent = n;
}
async function toggleWishlist(id, btn) {
  const idx = (state.wishlist || []).findIndex((w) => String(w.id) === String(id));
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    saveWishlist(); updateWishlistBadge();
    if (btn) { btn.classList.remove('active'); btn.textContent = '♡'; btn.setAttribute('aria-label', t('wish_add')); }
    toast(t('wish_removed'));
  } else {
    try {
      const p = await api('/products/' + encodeURIComponent(id));
      state.wishlist.push({ id: p.id, name: p.name, brand: p.brand, price: unitPrice(p), image_url: p.image_url || null, in_stock: p.in_stock });
      saveWishlist(); updateWishlistBadge();
      if (btn) { btn.classList.add('active'); btn.textContent = '♥'; btn.setAttribute('aria-label', t('wish_remove')); }
      toast(t('wish_added'));
    } catch (e) { toast(t('error_load')); }
  }
  if (!$('#view-wishlist').hidden) loadWishlist();
  if (state.detail && String(state.detail.id) === String(id)) renderDetailWish();
}
async function loadWishlist() {
  const grid = $('#gridWish');
  if (!grid) return;
  const items = state.wishlist || [];
  updateWishlistBadge();
  if (!items.length) {
    grid.innerHTML = '<div class="empty">' + esc(t('wishlist_empty')) + '</div>';
    return;
  }
  grid.innerHTML = '<div class="loading">' + esc(t('loading')) + '</div>';
  const fresh = [];
  for (const w of items) {
    try {
      const p = await api('/products/' + encodeURIComponent(w.id));
      fresh.push(p);
    } catch (e) { /* product gone — drop it */ }
  }
  state.wishlist = fresh.map((p) => ({ id: p.id, name: p.name, brand: p.brand, price: unitPrice(p), image_url: p.image_url || null, in_stock: p.in_stock }));
  saveWishlist(); updateWishlistBadge();
  if (!fresh.length) { grid.innerHTML = '<div class="empty">' + esc(t('wishlist_empty')) + '</div>'; return; }
  grid.innerHTML = fresh.map(cardHTML).join('');
  bindCards(grid);
}
async function quickAdd(id, optLabel) {
  try {
    const p = await api('/products/' + encodeURIComponent(id));
    if (p.options && p.options.length) {
      if (optLabel) {
        const opt = p.options.find((o) => o.label === optLabel);
        // A sold-out pick (stale card state) falls through to the detail page.
        if (opt && opt.in_stock) { addToCart(p, optLabel, 1); return; }
      }
      openProduct(id); return;
    }
    if (!p.in_stock) return;
    addToCart(p, null, 1);
  } catch (e) { toast(t('error_load')); }
}
function addToCart(p, optionLabel, qty) {
  const opt = optionLabel ? (p.options.find((o) => o.label === optionLabel) || p.options[0]) : null;
  const price = opt ? optionPrice(opt, p) : unitPrice(p);
  // fb117: keep the regular price alongside the effective price — the
  // cart split (first N units at the sale price, the rest full) is
  // computed from it at render time.
  const fullPrice = opt ? Number(opt.price) : Number(p.price);
  const key = String(p.id) + '|' + (optionLabel || '');
  const ex = state.cart.find((i) => i.key === key);
  if (ex) ex.qty += qty;
  else state.cart.push({
    key: key, product_id: p.id, option_label: optionLabel || null,
    name: p.name, brand: p.brand, price: price, full_price: fullPrice, image_url: p.image_url || null, qty: qty,
  });
  saveCart();
  updateCartBadge();
  renderCart();
  toast(t('added'));
  paintCardAction(p.id); // fb96: the grid card swaps to its stepper
}

/* ---------------- home ---------------- */
async function loadSection(section, elId, headId) {
  const el = $(elId);
  el.innerHTML = '<div class="loading">' + esc(t('loading')) + '</div>';
  try {
    const data = await api('/products?section=' + section + '&limit=12');
    const items = data.items || [];
    if (headId) $(headId).hidden = items.length === 0;
    if (!items.length) { el.innerHTML = ''; return; }
    el.innerHTML = items.map(cardHTML).join('');
    bindCards(el);
  } catch (e) {
    el.innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>';
  }
}
async function loadHomeGrid(reset) {
  if (reset) { state.homeOffset = 0; $('#gridHome').innerHTML = ''; }
  const grid = $('#gridHome');
  if (reset) grid.innerHTML = '<div class="skel"></div><div class="skel"></div><div class="skel"></div><div class="skel"></div>';
  const params = new URLSearchParams({ limit: String(PAGE), offset: String(state.homeOffset) });
  if (state.brandFilter) params.set('brand', state.brandFilter);
  if (state.typeFilter) params.set('type', state.typeFilter);
  if (state.sectionFilter) params.set('section', state.sectionFilter);
  if (state.searchQuery) params.set('q', state.searchQuery);
  try {
    const data = await api('/products?' + params.toString());
    if (reset) grid.innerHTML = '';
    const items = data.items || [];
    if (!items.length && state.homeOffset === 0) {
      grid.innerHTML = '<div class="empty">' + esc(t('empty')) + '</div>';
    } else {
      grid.insertAdjacentHTML('beforeend', items.map(cardHTML).join(''));
      bindCards(grid);
    }
    state.homeOffset += items.length;
    $('#homeMoreBtn').style.display = (data.total != null && state.homeOffset < data.total) ? '' : 'none';
    $('#homeMoreWrap').style.display = $('#homeMoreBtn').style.display === 'none' ? 'none' : '';
    updateHomeMeta(data.total != null ? data.total : items.length);
    hideSplash();
  } catch (e) {
    if (reset) grid.innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>';
    hideSplash();
  }
}
function homeFiltered() {
  return Boolean(state.brandFilter || state.typeFilter || state.sectionFilter || state.searchQuery);
}
function updateHomeMeta(total) {
  // When any filter is active, hide the curated section rows so the grid
  // is the only list; show a meta line with a clear button instead.
  const filtered = homeFiltered();
  const secs = $('#homeSections');
  if (secs) secs.hidden = filtered;
  const meta = $('#homeMeta');
  const clearBtn = $('#homeClearBtn');
  if (!meta) return;
  if (!filtered) { meta.textContent = ''; if (clearBtn) clearBtn.hidden = true; return; }
  const parts = [total + ' ' + t('results')];
  if (state.brandFilter) parts.push(state.brandFilter);
  if (state.typeFilter) parts.push(typeLabel(state.typeFilter));
  if (state.sectionFilter) parts.push(state.sectionFilter === 'mega' ? 'MEGA SALE' : t(state.sectionFilter === 'best' ? 'best' : 'sale'));
  if (state.searchQuery) parts.push('“' + state.searchQuery + '”');
  meta.textContent = parts.join(' — ');
  if (clearBtn) clearBtn.hidden = false;
}
function clearHomeFilters() {
  state.brandFilter = ''; state.typeFilter = ''; state.sectionFilter = ''; state.searchQuery = '';
  $('#searchInput').value = '';
  renderChips($('#brandChips'));
  renderTypeChips($('#typeChips'));
  loadHomeGrid(true);
}
async function loadHome() {
  loadHero();
  loadSection('best', '#rowBest', null);
  loadSection('sale', '#rowSale', '#saleSectionHead');
  loadHomeGrid(true);
}

// Home hero banner (fix-batch-44): one promo image in the top box, set from
// Manage → Banner. Without an image the text hero shows. Tapping the image
// scrolls to the Sale section (or Best Sellers when there is no sale).
let heroWired = false;
async function loadHero() {
  const box = $('#heroBox');
  const img = $('#heroImg');
  const text = $('#heroText');
  if (!box || !img || !text) return;
  if (!heroWired) {
    heroWired = true;
    box.addEventListener('click', () => {
      if (img.hidden) return;
      const target = !$('#saleSectionHead').hidden ? $('#saleSectionHead') : $('#homeSections');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }
  try {
    const data = await api('/hero');
    if (data && data.image_url) {
      img.src = data.image_url;
      img.hidden = false;
      text.hidden = true;
      box.classList.add('has-img');
    } else {
      img.hidden = true;
      text.hidden = false;
      box.classList.remove('has-img');
    }
  } catch (e) {
    img.hidden = true;
    text.hidden = false;
    box.classList.remove('has-img');
  }
}

/* ---------------- product detail ---------------- */
let layerZ = 100;
const openLayers = []; // [{ov, modal}] — topmost layer is last
function openOverlay(ov, modal) {
  if (ov === '#cartOverlay') {
    // Cart drawer stays BELOW the bottom nav (z 40) so the nav stays
    // visible and tappable while the cart is open.
    $(ov).style.zIndex = 35;
    $(modal).style.zIndex = 36;
  } else {
    layerZ += 2;
    $(ov).style.zIndex = layerZ;
    $(modal).style.zIndex = layerZ + 1;
  }
  $(ov).hidden = false; $(modal).hidden = false;
  openLayers.push({ ov, modal });
}
function closeOverlay(ov, modal) {
  $(ov).hidden = true; $(modal).hidden = true;
  $(ov).style.zIndex = ''; $(modal).style.zIndex = '';
  const i = openLayers.findIndex((l) => l.ov === ov);
  if (i >= 0) openLayers.splice(i, 1);
}
function closeTopLayer() {
  const top = openLayers[openLayers.length - 1];
  if (top) closeOverlay(top.ov, top.modal);
}

async function openProduct(id) {
  openOverlay('#detailOverlay', '#detailModal');
  $('#detailBody').innerHTML = '<div class="loading">' + esc(t('loading')) + '</div>';
  $('#detailStickyBar').innerHTML = '';
  try {
    const p = await api('/products/' + encodeURIComponent(id));
    state.detail = p;
    state.detailQty = 1;
    state.detailOption = (p.options && p.options.length) ? (p.options.find((o) => o.in_stock) || p.options[0]).label : null;
    renderDetail();
  } catch (e) {
    $('#detailBody').innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>';
  }
}
function selectedOptionObj() {
  const p = state.detail;
  if (!p || !p.options || !p.options.length) return null;
  return p.options.find((o) => o.label === state.detailOption && o.in_stock) || p.options.find((o) => o.in_stock) || p.options[0];
}
function renderDetail() {
  const p = state.detail;
  if (!p) return;
  const img = p.image_url
    ? '<img src="' + esc(p.image_url) + '" alt="' + esc(p.name) + '" onerror="imgFallback(this)">'
    : '<span class="img-placeholder">' + esc(t('no_image')) + '</span>';
  let optsHTML = '';
  if (p.options && p.options.length) {
    optsHTML = '<div class="field"><label>' + esc(t('select_option')) + '</label><div class="opt-row">' +
      p.options.map((o) => {
        // fb115: show the 12%-off price (with the original struck through)
        // while the sale is live; an option already on sale keeps its sale.
        // fb117: optionSalePrice reads the product's sale limit.
        const oMega = megaDisplayPrice(p, o); // fb117: limit-aware
        const oPrice = optionSalePrice(o, p) != null
          ? '<span class="was">' + fmt(o.price) + '</span> ' + fmt(optionSalePrice(o, p))
          : (oMega != null ? '<span class="was">' + fmt(o.price) + '</span> ' + fmt(oMega) : fmt(o.price));
        return '<button type="button" class="opt-btn' + (state.detailOption === o.label ? ' active' : '') + '" data-opt="' + esc(o.label) + '"' + (o.in_stock ? '' : ' disabled') + '>' +
        esc(o.label) + ' — ' + oPrice + '</button>';
      }).join('') +
      '</div></div>';
  }
  // fb99: same plain-Sale fallback as the card — a Sale ★ product whose
  // discount lives in an option price has no computable %, so show "Sale"
  // without a % instead of no badge at all.
  // fb111: the badge follows the SELECTED option (renderDetail re-runs on
  // every option tap) — a Mild sale shows its % while Mild is picked.
  // fb113: Revlon bundle products (no sale_price, bundle-only discount) get
  // the same plain badge.
  const dOpt = selectedOptionObj();
  const dSale = dOpt ? optionSalePrice(dOpt, p) : null; // fb117: limit-aware
  const dMega = dOpt ? megaDisplayPrice(p, dOpt) : megaDisplayPrice(p, null); // fb115, fb117: limit-aware
  const dAnyOptSale = Array.isArray(p.options) && p.options.some((o) => optionSalePrice(o, p) != null);
  const dAnyMega = Array.isArray(p.options) ? p.options.some((o) => megaDisplayPrice(p, o) != null) : (megaDisplayPrice(p, null) != null); // fb115, fb117
  const dProdSale = p.sale_price != null && p.sale_price !== '' && Number(p.sale_price) < Number(p.price) && saleLimitActive(p); // fb117
  const dProdPct = dProdSale ? Math.round((1 - Number(p.sale_price) / Number(p.price)) * 100) : 0;
  const detailSaleBadge = (dMega != null)
    ? '<span class="badge" style="background:#FDE7F0;color:var(--pink)">' + esc(t('mega_sale_badge')) + '</span>'
    : ((dSale != null || (!dOpt && dProdSale))
    ? '<span class="badge" style="background:#FDE7F0;color:var(--pink)">−' + (dSale != null ? Math.round((1 - dSale / Number(dOpt.price)) * 100) : dProdPct) + '% ' + esc(t('sale')) + '</span>'
    : ((dAnyOptSale || dAnyMega || (p.sale_featured && p.sale_price != null && p.sale_price !== '' && saleLimitActive(p)) || (p.revlon_bundle && saleLimitActive(p)) || p.medicube_tier) ? '<span class="badge" style="background:#FDE7F0;color:var(--pink)">' + esc(t('sale')) + '</span>' : '')); // fb117, fb125 Medicube
  $('#detailBody').innerHTML =
    '<div class="card-img">' + img + '</div>' +
    '<div class="detail-brand">' + esc(p.brand || '') + '</div>' +
    '<h2>' + esc(p.name) + '</h2>' +
    '<div style="margin:8px 0;display:flex;gap:8px;flex-wrap:wrap;align-items:center"><span class="badge ' + (p.in_stock ? 'in' : 'out') + '">' + esc(p.in_stock ? t('in_stock') : t('out_stock')) + '</span>' +
    detailSaleBadge + '</div>' +
    (saleRemainingVisibleForOption(p, dOpt) ? '<div style="margin:0 0 8px">' + saleRemainingHTML(p, dOpt) + '</div>' : '') +
    '<div style="margin:4px 0 10px"><button type="button" class="btn btn-outline" id="detailWishBtn"></button></div>' +
    (p.note ? '<div class="detail-note">' + esc(p.note) + '</div>' : '') +
    // fb125: Medicube tier rule on the detail page (discount is automatic
    // in cart, so the card price stays full — say so plainly).
    (p.medicube_tier ? '<div class="detail-note">' + esc(t('medicube_promo_note')) + '</div>' : '') +
    optsHTML;
  renderDetailWish();
  $('#detailWishBtn').addEventListener('click', () => toggleWishlist(p.id, null));
  $$('[data-opt]', $('#detailBody')).forEach((b) => {
    b.addEventListener('click', () => { state.detailOption = b.dataset.opt; renderDetail(); });
  });
  renderStickyBar();
}
function renderDetailWish() {
  const btn = $('#detailWishBtn');
  const p = state.detail;
  if (!btn || !p) return;
  const wished = isWished(p.id);
  btn.textContent = (wished ? '♥ ' : '♡ ') + t(wished ? 'wish_remove' : 'wish_add');
}
function renderStickyBar() {
  const p = state.detail;
  const bar = $('#detailStickyBar');
  if (!p) { bar.innerHTML = ''; return; }
  const opt = selectedOptionObj();
  // fb115: show the 12%-off price (with the original struck through) while
  // the sale is live; the cart line still takes the effective price and the
  // mega discount comes off as its own row (like Medicube/Revlon).
  // fb117: optionPrice/unitPrice read the product's sale limit.
  const mega = opt ? megaDisplayPrice(p, opt) : megaDisplayPrice(p, null); // fb117: limit-aware
  const price = mega != null ? mega : (opt ? optionPrice(opt, p) : unitPrice(p));
  const available = opt ? opt.in_stock : p.in_stock;
  // No options + a sale price: show the original price struck through.
  // fb111: strike the original OPTION price too when that option is on sale.
  const origPrice = opt
    ? (optionSalePrice(opt, p) != null ? Number(opt.price) : (mega != null ? Number(opt.price) : null))
    : (p.sale_price != null && p.sale_price !== '' && Number(p.sale_price) < Number(p.price) && saleLimitActive(p) ? Number(p.price) : (mega != null ? Number(p.price) : null));
  const inCart = cartQtyFor(p.id, state.detailOption);
  if (inCart > 0) {
    // fb96: this option is already in the cart — show the cart qty stepper
    // (same look as the grid card) and a View-cart button instead of Add.
    const key = String(p.id) + '|' + (state.detailOption || '');
    bar.innerHTML =
      '<div class="sb-price"><div class="amt">' + (origPrice ? '<span class="was">' + fmt(origPrice) + '</span>' : '') + fmt(price) + '</div>' +
      '<div class="st"><span class="badge ' + (available ? 'in' : 'out') + '">' + esc(available ? t('in_stock') : t('out_stock')) + '</span></div></div>' +
      '<div class="card-stepper"><button type="button" data-sdec="' + esc(key) + '" aria-label="−">−</button><span>' + inCart + '</span><button type="button" data-sinc="' + esc(key) + '" aria-label="+">+</button></div>' +
      '<button type="button" class="btn btn-primary" id="detailViewCart">' + esc(t('view_cart')) + '</button>';
    $$('[data-sinc]', bar).forEach((b) => b.addEventListener('click', () => { changeQty(b.dataset.sinc, 1); renderStickyBar(); }));
    $$('[data-sdec]', bar).forEach((b) => b.addEventListener('click', () => { changeQty(b.dataset.sdec, -1); renderStickyBar(); }));
    $('#detailViewCart').addEventListener('click', () => { closeOverlay('#detailOverlay', '#detailModal'); openCart(); });
    return;
  }
  bar.innerHTML =
    '<div class="sb-price"><div class="amt">' + (origPrice ? '<span class="was">' + fmt(origPrice) + '</span>' : '') + fmt(price) + '</div>' +
    '<div class="st"><span class="badge ' + (available ? 'in' : 'out') + '">' + esc(available ? t('in_stock') : t('out_stock')) + '</span></div></div>' +
    '<div class="qty-stepper"><button type="button" id="qtyMinus" aria-label="−">−</button><span id="qtyVal">' + state.detailQty + '</span><button type="button" id="qtyPlus" aria-label="+">+</button></div>' +
    '<button type="button" class="btn btn-primary" id="detailAdd"' + (available ? '' : ' disabled') + '>' + esc(t('add_cart')) + '</button>';
  $('#qtyMinus').addEventListener('click', () => {
    if (state.detailQty > 1) { state.detailQty -= 1; renderStickyBar(); }
  });
  $('#qtyPlus').addEventListener('click', () => { state.detailQty += 1; renderStickyBar(); });
  $('#detailAdd').addEventListener('click', () => {
    addToCart(p, state.detailOption, state.detailQty);
    closeOverlay('#detailOverlay', '#detailModal');
  });
}

/* ---------------- cart drawer ---------------- */
// A deleted product must vanish from the cart (fix-batch-82): check each
// cart line against the live catalog and drop only the ones the server says
// are gone (404). Any other failure (offline, server waking) keeps the cart
// untouched — a network error must never empty a customer's cart.
async function purgeGoneCartItems() {
  if (!state.cart.length) return;
  const checks = await Promise.all(state.cart.map(async (i) => {
    try { await api('/products/' + encodeURIComponent(i.product_id)); return true; }
    catch (e) { return e && e.status === 404 ? false : true; }
  }));
  const before = state.cart.length;
  state.cart = state.cart.filter((_, idx) => checks[idx]);
  if (state.cart.length !== before) { saveCart(); updateCartBadge(); paintCardActions(); } // fb96
}
async function openCart() { await purgeGoneCartItems(); renderCart(); openOverlay('#cartOverlay', '#cartDrawer'); }
function closeCart() { closeOverlay('#cartOverlay', '#cartDrawer'); }

function renderCart() {
  const wrap = $('#cartItems');
  if (!state.cart.length) {
    wrap.innerHTML = '<div class="empty">' + esc(t('cart_empty')) + '</div>';
  } else {
    // fb117: one allocation pass for the whole cart — the first
    // `remaining` units of each limited product get the discount, the
    // rest pay full price (shared across same-product lines, in order).
    const alloc = cartSplitAlloc();
    wrap.innerHTML = state.cart.map((i) => {
      const thumb = i.image_url
        ? '<img src="' + esc(i.image_url) + '" alt="" onerror="this.style.display=\'none\'">'
        : esc(t('no_image'));
      const splitNote = cartSplitNote(i, alloc);
      return '<div class="cart-line">' +
        '<div class="thumb">' + thumb + '</div>' +
        '<div class="info">' +
        '<div class="name">' + esc(i.name) + '</div>' +
        (i.option_label ? '<div class="opt">' + esc(i.option_label) + '</div>' : '') +
        (splitNote ? '<div class="cart-split">' + esc(splitNote) + '</div>' : '') +
        '<div class="row">' +
        '<div class="qty-stepper"><button type="button" data-dec="' + esc(i.key) + '">−</button><span>' + i.qty + '</span><button type="button" data-inc="' + esc(i.key) + '">+</button></div>' +
        '<span class="price">' + fmt(cartLineTotal(i, alloc)) + '</span>' +
        '</div>' +
        '<div style="margin-top:6px"><button type="button" class="link-btn" data-rm="' + esc(i.key) + '">' + esc(t('remove')) + '</button></div>' +
        '</div></div>';
    }).join('');
    $$('[data-inc]', wrap).forEach((b) => b.addEventListener('click', () => changeQty(b.dataset.inc, 1)));
    $$('[data-dec]', wrap).forEach((b) => b.addEventListener('click', () => changeQty(b.dataset.dec, -1)));
    $$('[data-rm]', wrap).forEach((b) => b.addEventListener('click', () => {
      state.cart = state.cart.filter((i) => i.key !== b.dataset.rm);
      saveCart(); updateCartBadge(); renderCart(); paintCardActions(); // fb96
    }));
  }
  $('#cartSubtotal').textContent = fmt(cartSubtotal());
  const disc = couponDiscount();
  $('#cartDiscountRow').hidden = disc <= 0;
  $('#cartDiscount').textContent = '−' + fmt(disc);
  paintVipRow();
  paintPromoRow(); // fb100
  paintMegaRow(); // fb115
  // fix-batch-93: check-in discount row (only when coupons are picked).
  const chk = checkinDiscount();
  const chkRow = $('#cartCheckinRow');
  if (chkRow) {
    chkRow.hidden = chk <= 0;
    $('#cartCheckinDiscount').textContent = '−' + fmt(chk);
  }
  refreshVipPreview();
  refreshPromoPreview(); // fb100
  refreshRevlonPreview(); // fb112
  refreshMegaPreview(); // fb115
  $('#cartTotal').textContent = fmt(cartTotal());
  $('#checkoutBtn').disabled = state.cart.length === 0;
  const cm = $('#couponMsg');
  if (state.coupon) {
    cm.textContent = '✓ ' + state.coupon.code + ' — ' + t('coupon_applied');
    cm.style.color = 'var(--green)';
  } else { cm.textContent = ''; }
}
function changeQty(key, d) {
  const item = state.cart.find((i) => i.key === key);
  if (!item) return;
  item.qty += d;
  if (item.qty <= 0) state.cart = state.cart.filter((i) => i.key !== key);
  saveCart(); updateCartBadge(); renderCart();
  paintCardActions(); // fb96: grid steppers stay in sync with the drawer
}
async function applyCoupon() {
  const code = $('#couponInput').value.trim().toUpperCase();
  const msg = $('#couponMsg');
  if (!code) return;
  const fail = (key) => {
    state.coupon = null; saveCoupon(); renderCart();
    msg.textContent = t(key || 'coupon_invalid');
    msg.style.color = '#B3261E';
  };
  try {
    const phone = (state.user && state.user.phone) || (state.coForm && state.coForm.phone) || '';
    const res = await api('/coupons/validate', { method: 'POST', body: JSON.stringify({ code: code, items: state.cart.map((i) => ({ product_id: i.product_id, qty: i.qty })), phone: phone }), idempotent: true });
    if (res.valid) {
      state.coupon = { code: res.code || code, type: res.type, value: res.value, brands: res.brands || [], products: res.products || [], stackable: res.stackable !== false }; // fb117: stackable decides the split-line base
      saveCoupon();
      renderCart();
    } else if (res.reason === 'checkin_only') fail('checkin_only_msg');
    else if (res.reason === 'not_for_customer') fail('coupon_not_for_customer');
    else if (res.reason === 'not_yet_valid') fail('coupon_not_yet_valid');
    else if (res.reason === 'expired') fail('coupon_expired');
    else if (res.reason === 'limit_reached') fail('coupon_limit_reached');
    else if (res.reason === 'not_new_customer') fail('coupon_not_new_customer');
    else if (res.reason === 'phone_required') fail('coupon_phone_required');
    else if (res.reason === 'no_eligible_items') fail('coupon_no_eligible_items');
    else fail('coupon_invalid');
  } catch (e) {
    fail('coupon_invalid');
  }
}

/* ---------------- coupons (customer picker) ---------------- */
async function openCouponList() {
  openOverlay('#couponOverlay', '#couponModal');
  const body = $('#couponBody');
  body.innerHTML = '<div class="loading">' + esc(t('loading')) + '</div>';
  try {
    const phone = (state.user && state.user.phone) || '';
    const list = await api('/coupons' + (phone ? '?phone=' + encodeURIComponent(phone) : ''));
    if (!list.length) { body.innerHTML = '<div class="empty">' + esc(t('no_coupons_active')) + '</div>'; return; }
    body.innerHTML = list.map((c) => {
      const val = c.type === 'fixed'
        ? fmt(c.value).replace(' Ks', '') + ' ' + t('amount_off')
        : c.value + t('percent_off');
      const scope = couponScopeText(c);
      const untilLine = c.valid_until ? '<div class="pa-name" style="font-size:12px;color:var(--muted)">' + esc(fmtDate(c.valid_until)) + ' ' + esc(t('coupon_until')) + '</div>' : '';
      const limitLine = c.usage_limit != null ? '<div class="pa-name" style="font-size:12px;color:var(--muted)">' + esc(t('coupon_limit_prefix')) + ' ' + esc(String(c.usage_limit)) + ' ' + esc(t('coupon_limit_suffix')) + '</div>' : '';
      const newLine = c.new_customer_only ? '<div class="pa-name" style="font-size:12px;color:var(--muted)">' + esc(t('coupon_new_only_tag')) + '</div>' : '';
      const stackLine = c.stackable === false ? '<div class="pa-name" style="font-size:12px;color:var(--muted)">' + esc(t('coupon_not_stackable')) + '</div>' : '';
      const qtyLines = (c.product_qtys && c.products) ? c.products.filter((id) => c.product_qtys[id] != null).map((id) => {
        const name = (c.product_names && c.product_names[c.products.indexOf(id)]) || id;
        return '<div class="pa-name" style="font-size:12px;color:var(--muted)">• ' + esc(name) + ': ' + esc(String(c.product_qtys[id])) + ' ' + esc(t('coupon_qty_cap_suffix')) + '</div>';
      }).join('') : '';
      return '<div class="pay-account"><div class="pa-info"><div class="pa-method">' + esc(c.code) + '</div>' +
        '<div class="pa-name">' + esc(val) + '</div><div class="pa-name" style="font-size:12px;color:var(--muted)">' + esc(scope) + '</div>' + untilLine + limitLine + newLine + stackLine + qtyLines + '</div>' +
        '<button type="button" class="copy-btn" data-use="' + esc(c.code) + '">' + esc(t('use_coupon')) + '</button></div>';
    }).join('');
    $$('[data-use]', body).forEach((b) => b.addEventListener('click', () => {
      $('#couponInput').value = b.dataset.use;
      closeOverlay('#couponOverlay', '#couponModal');
      applyCoupon();
    }));
  } catch (e) {
    body.innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>';
  }
}

/* ---------------- checkout ---------------- */
const DELIVERY = {
  yangon_inner: { fee: 4000, noteKey: 'fee_inner' },
  yangon_outer: { fee: 4500, noteKey: 'fee_outer' },
  outside_yangon: { fee: null, noteKey: 'fee_outside' },
  pickup: { fee: 0, noteKey: 'fee_pickup' },
};
function deliveryLabel(method) {
  // Stored orders use 'outside' (server normalises 'outside_yangon');
  // the checkout form uses 'outside_yangon' — accept both.
  if (method === 'yangon_inner') return t('delivery_inner');
  if (method === 'yangon_outer') return t('delivery_outer');
  if (method === 'outside_yangon' || method === 'outside') return t('delivery_outside');
  return t('delivery_pickup');
}
function lastCustomer() {
  try { return JSON.parse(localStorage.getItem('bm_last_order') || 'null'); } catch (e) { return null; }
}
async function openCheckout() {
  closeCart();
  showView('checkout');
  const body = $('#checkoutBody');
  // fix-batch-82: drop cart lines whose product was deleted, before the
  // empty-cart check — a deleted product can no longer be ordered.
  await purgeGoneCartItems();
  // Empty cart: nothing to check out — show a hint instead of the form.
  if (!state.cart.length) {
    body.innerHTML = '<div class="checkout-card"><div class="empty">' + esc(t('checkout_empty')) + '</div>' +
      '<div class="center"><button class="btn btn-primary" type="button" id="coEmptyShopBtn">' + esc(t('continue_shopping')) + '</button></div></div>';
    $('#coEmptyShopBtn').addEventListener('click', () => showView('home'));
    return;
  }
  body.innerHTML = '<div class="loading">' + esc(t('loading')) + '</div>';
  if (!state.payments) {
    try { state.payments = await api('/payments'); } catch (e) { state.payments = []; }
  }
  // fix-batch-93: check-in coupons for the checkout picker (logged in
  // only). A failed fetch keeps whatever was cached — checkout still works.
  if (state.user) {
    try { state.checkin = await api('/checkin/status'); } catch (e) { /* keep cached */ }
    const valid = new Set(((state.checkin && state.checkin.coupons) || []).map((c) => c.code));
    state.checkinSelected = (state.checkinSelected || []).filter((code) => valid.has(code));
  } else { state.checkin = null; state.checkinSelected = []; }
  const checkinCardHtml = checkinSelectHtml();
  // Restore what the customer already filled — the form survives leaving
  // the checkout page and coming back (Home, Cart, anywhere).
  const last = lastCustomer();
  const name = state.coForm.name || (state.user && state.user.name) || (last && last.name) || '';
  const phone = state.coForm.phone || (state.user && state.user.phone) || (last && last.phone) || '';
  const address = state.coForm.address || (state.user && state.user.address) || (last && last.address) || '';
  // fix-batch-79 item 3: per-order note — session only (never saved to
  // the account); survives leaving checkout like the rest of the form.
  const note = state.coForm.note || '';
  body.innerHTML =
    '<div class="checkout-card"><h3>' + esc(t('customer_info')) + '</h3>' +
    '<div class="field"><label>' + esc(t('name')) + ' <span class="req">*</span></label><input id="coName" type="text" value="' + esc(name) + '"></div>' +
    '<div class="field"><label>' + esc(t('phone')) + ' <span class="req">*</span></label><input id="coPhone" type="tel" value="' + esc(phone) + '" placeholder="09xxxxxxxxx"></div>' +
    // fix-batch-103: when the customer saved a second phone, two chips let
    // them pick which number the rider should call — tap fills the field.
    ((state.user && state.user.phone2) ? '<div class="field"><label>' + esc(t('delivery_phone_pick')) + '</label><div class="chips" id="coPhonePick">' +
      '<button type="button" class="chip' + (phone === state.user.phone ? ' active' : '') + '" data-cophone="' + esc(state.user.phone) + '">' + esc(t('phone')) + ' · ' + esc(state.user.phone) + '</button>' +
      '<button type="button" class="chip' + (phone === state.user.phone2 ? ' active' : '') + '" data-cophone="' + esc(state.user.phone2) + '">' + esc(t('phone2')) + ' · ' + esc(state.user.phone2) + '</button>' +
      '</div></div>' : '') +
    '<div class="field"><label>' + esc(t('address')) + ' <span class="req">*</span></label><textarea id="coAddress" rows="2">' + esc(address) + '</textarea></div>' +
    '<div class="field"><label>' + esc(t('order_note')) + '</label><textarea id="coNote" rows="2" maxlength="200" placeholder="' + esc(t('order_note_placeholder')) + '">' + esc(note) + '</textarea></div>' +
    '</div>' +

    '<div class="checkout-card"><h3>' + esc(t('delivery')) + '</h3>' +
    Object.keys(DELIVERY).map((k) =>
      '<label class="radio-line"><input type="radio" name="delivery" value="' + k + '"' + (k === state.co.delivery ? ' checked' : '') + '>' +
      '<span><span class="rl-title">' + esc(t('delivery_' + (k === 'yangon_inner' ? 'inner' : k === 'yangon_outer' ? 'outer' : k === 'outside_yangon' ? 'outside' : 'pickup'))) + '</span><br>' +
      '<span class="rl-note">' + esc(t(DELIVERY[k].noteKey)) + '</span></span></label>').join('') +
    '</div>' +

    '<div class="checkout-card"><h3>' + esc(t('payment')) + '</h3>' +
    '<label class="radio-line"><input type="radio" name="payment" value="cod"' + (state.co.payment === 'cod' ? ' checked' : '') + '><span><span class="rl-title">' + esc(t('cod')) + '</span></span></label>' +
    '<label class="radio-line"><input type="radio" name="payment" value="transfer"' + (state.co.payment === 'transfer' ? ' checked' : '') + '><span><span class="rl-title">' + esc(t('transfer')) + '</span></span></label>' +
    '<div id="transferBox"' + (state.co.payment === 'transfer' ? '' : ' hidden') + '>' +
    '<div class="field" style="margin-top:12px"><label>' + esc(t('choose_account')) + '</label><div id="payAccounts"></div></div>' +
    '<div id="shotBox"' + (state.co.account || state.co.screenshots.length ? '' : ' hidden') + '>' +
    '<label class="shot-drop" id="shotDrop" for="shotInput"><span class="shot-drop-icon">📷</span>' +
    '<span class="shot-drop-title">' + esc(t('shot_upload_title')) + '</span>' +
    '<span class="shot-drop-sub">' + esc(t('shot_upload_sub')) + '</span></label>' +
    '<input id="shotInput" class="shot-input" type="file" accept="image/*">' +
    '<div id="shotThumbs" class="shot-thumbs"></div>' +
    '<div class="shot-hint">' + esc(t('shot_hint_max')) + '</div>' +
    '<div id="shotDone" class="shot-done" hidden>✓ ' + esc(t('shot_uploaded')) + '</div>' +
    '</div></div></div>' +

    (checkinCardHtml ? '<div class="checkout-card" id="coCheckinCard">' + checkinCardHtml + '</div>' : '') +
    '<div id="coTotals">' + checkoutTotalsHtml() + '</div>' +

    '<div id="coError" class="error-text" hidden></div>' +
    '<div id="coHint" class="hint" hidden></div>' +
    '<button id="placeOrderBtn" class="btn btn-primary btn-block" type="button">' + esc(t('place_order')) + '</button>';
  renderPayAccounts();
  paintShotBox();
  wireCheckout();
  updatePlaceButton();
}
function renderPayAccounts() {
  const box = $('#payAccounts');
  if (!box) return;
  const list = state.payments || [];
  if (!list.length) { box.innerHTML = '<div class="empty">' + esc(t('error_load')) + '</div>'; return; }
  box.innerHTML = list.map((a, idx) =>
    '<div class="pay-account" data-acc="' + idx + '">' +
    '<div class="pa-info"><div class="pa-method">' + esc(a.method) + '</div>' +
    '<div class="pa-num">' + esc(a.account_number) + '</div>' +
    '<div class="pa-name">' + esc(a.account_name) + (a.note ? ' — ' + esc(a.note) : '') + '</div></div>' +
    '<button type="button" class="copy-btn" data-copy="' + esc(a.account_number) + '">' + esc(t('copy')) + '</button>' +
    '</div>').join('');
  $$('.pay-account', box).forEach((el) => {
    el.addEventListener('click', (ev) => {
      if (ev.target.closest('[data-copy]')) return;
      state.co.account = list[Number(el.dataset.acc)];
      $$('.pay-account', box).forEach((x) => x.classList.remove('sel'));
      el.classList.add('sel');
      $('#shotBox').hidden = false;
      updatePlaceButton();
    });
  });
  // Restore the previously chosen account (survives leaving checkout).
  if (state.co && state.co.account) {
    const idx = list.findIndex((a) => a.method === state.co.account.method && String(a.account_number) === String(state.co.account.account_number));
    if (idx >= 0) $$('.pay-account', box)[idx].classList.add('sel');
  }
  $$('[data-copy]', box).forEach((b) => {
    b.addEventListener('click', (ev) => {
      ev.stopPropagation();
      const val = b.dataset.copy;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(() => toast(t('copied'))).catch(() => toast(val));
      } else toast(val);
    });
  });
}
function wireCheckout() {
  // Keep what the customer types — the form is rebuilt from state.coForm
  // whenever they return to checkout, so nothing they typed is lost.
  const saveForm = () => {
    state.coForm = {
      name: ($('#coName') ? $('#coName').value : '') || '',
      phone: ($('#coPhone') ? $('#coPhone').value : '') || '',
      address: ($('#coAddress') ? $('#coAddress').value : '') || '',
      note: ($('#coNote') ? $('#coNote').value : '') || '',
    };
  };
  ['coName', 'coPhone', 'coAddress', 'coNote'].forEach((id) => {
    const el = $('#' + id);
    if (el) el.addEventListener('input', () => {
      saveForm();
      // fix-batch-61: typing in a field clears its red highlight and the
      // stale error line, so a fixed field never stays red.
      const f = el.closest('.field');
      if (f) f.classList.remove('field-error');
      const err = $('#coError');
      if (err) err.hidden = true;
    });
  });
  // fix-batch-103: second-phone picker — tap a chip to use that number as
  // the delivery contact; firing 'input' saves it into state.coForm exactly
  // like typing, so the choice survives leaving checkout.
  $$('#coPhonePick .chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const el = $('#coPhone');
      if (el) { el.value = chip.dataset.cophone || ''; el.dispatchEvent(new Event('input', { bubbles: true })); }
      $$('#coPhonePick .chip').forEach((x) => x.classList.toggle('active', x === chip));
    });
  });
  $$('input[name="delivery"]').forEach((r) => {
    r.addEventListener('change', () => {
      state.co.delivery = r.value;
      $('#coDeliveryLine').textContent = t(DELIVERY[r.value].noteKey);
    });
  });
  $$('input[name="payment"]').forEach((r) => {
    r.addEventListener('change', () => {
      state.co.payment = r.value;
      $('#transferBox').hidden = r.value !== 'transfer';
      if (r.value !== 'transfer') { state.co.account = null; state.co.screenshots = []; }
      paintShotBox();
      updatePlaceButton();
    });
  });
  $('#shotInput').addEventListener('change', async (ev) => {
    const file = ev.target.files && ev.target.files[0];
    ev.target.value = ''; // fb128: allow re-picking the same file after a remove
    if (!file) return;
    if (state.co.screenshots.length >= MAX_SCREENSHOTS) return;
    if (!file.type || file.type.indexOf('image/') !== 0) { toast(t('screenshot')); return; }
    const dataUrl = await screenshotFileToDataUrl(file);
    if (state.co.screenshots.length < MAX_SCREENSHOTS) state.co.screenshots.push(dataUrl);
    paintShotBox();
    updatePlaceButton();
  });
  // fix-batch-93: check-in coupon checkboxes — picking one re-renders the
  // totals (and the cart drawer) but never rebuilds the form inputs.
  $$('[data-checkin-code]').forEach((cb) => cb.addEventListener('change', () => {
    const code = cb.dataset.checkinCode;
    state.checkinSelected = state.checkinSelected || [];
    if (cb.checked && !state.checkinSelected.includes(code)) state.checkinSelected.push(code);
    if (!cb.checked) state.checkinSelected = state.checkinSelected.filter((c) => c !== code);
    refreshCheckoutTotals();
    renderCart();
  }));
  $('#placeOrderBtn').addEventListener('click', placeOrder);
}
// fb128: one attached-screenshot thumbnail with its ✕ remove button.
function shotThumbHtml(src, i, removeAttr) {
  return '<div class="shot-thumb"><img src="' + esc(src) + '" alt="screenshot">' +
    '<button type="button" class="shot-remove" ' + removeAttr + '="' + i + '" aria-label="' + esc(t('shot_remove')) + '" title="' + esc(t('shot_remove')) + '">✕</button></div>';
}
// fix-batch-81: a full-resolution phone photo sent raw as a base64 data
// URL is ~1.37x the file size — a 3MB camera shot blew the server's old
// 3mb JSON limit and the order failed with 413 "request entity too
// large" (Pyae's Android screenshot, 92,500 Ks order). Compress first
// with the same downscaleImage() the product photos already use: max
// 1280px JPEG 0.82 stays readable for staff verifying the transfer,
// lands well under the limit, and keeps stored size small (fb128: two
// screenshots per order). If compression itself fails, fall back to
// the raw file (old behaviour) — the server then answers 413 and the
// friendly message is shown instead of the raw error.
async function screenshotFileToDataUrl(file) {
  try {
    return await downscaleImage(file, 1280);
  } catch (e) {
    const reader = new FileReader();
    return new Promise((resolve, reject) => {
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('bad_image'));
      reader.readAsDataURL(file);
    });
  }
}
// fb128: tap a screenshot in an order detail to see it full-screen.
function enlargeScreenshot(src) {
  const ov = document.createElement('div');
  ov.className = 'shot-lightbox';
  ov.innerHTML = '<img src="' + esc(src) + '" alt="">';
  ov.addEventListener('click', () => ov.remove());
  document.body.appendChild(ov);
}
// fb128: load every screenshot of an order into a container (indexed
// endpoints /screenshot/1, /screenshot/2, ...), each tappable to
// enlarge. A recorded-but-missing image leaves the "no screenshot"
// note, exactly as the single-image loaders did before.
async function loadOrderScreenshots(containerId, urlBase, count) {
  const box = document.getElementById(containerId);
  if (!box) return;
  box.innerHTML = '';
  for (let n = 1; n <= count; n++) {
    try {
      const res = await fetch(urlBase + '/' + n, { headers: { 'Authorization': 'Bearer ' + state.token } });
      if (!res.ok) continue;
      const blob = await res.blob();
      const img = document.createElement('img');
      img.className = 'shot-detail-img';
      img.alt = '';
      img.src = URL.createObjectURL(blob);
      img.addEventListener('click', () => enlargeScreenshot(img.src));
      box.appendChild(img);
    } catch (e) { /* no screenshot to show */ }
  }
  if (!box.children.length) box.innerHTML = '<div class="empty">' + esc(t('no_screenshot')) + '</div>';
}
// fix-batch-98 + fb128: paint the screenshot box — big upload drop zone
// when empty; thumbnails with ✕ remove buttons once attached, plus a
// dashed "+ နောက်တစ်ပုံ ထည့်မယ်" add button until MAX_SCREENSHOTS.
function paintShotBox() {
  const box = $('#shotBox');
  if (!box) return;
  const shots = state.co.screenshots;
  const drop = $('#shotDrop');
  if (drop) drop.hidden = shots.length > 0;
  const thumbs = $('#shotThumbs');
  if (thumbs) {
    thumbs.innerHTML = shots.map((src, i) => shotThumbHtml(src, i, 'data-shot-remove')).join('') +
      (shots.length && shots.length < MAX_SCREENSHOTS
        ? '<label class="shot-add" for="shotInput">' + esc(t('shot_add_more')) + '</label>' : '');
    $$('[data-shot-remove]', thumbs).forEach((b) => b.addEventListener('click', () => {
      state.co.screenshots.splice(Number(b.dataset.shotRemove), 1);
      paintShotBox();
      updatePlaceButton();
    }));
  }
  const done = $('#shotDone');
  if (done) done.hidden = shots.length === 0;
}
function updatePlaceButton() {
  // fix-batch-98: the button is NEVER disabled for a missing screenshot —
  // a dead button tells the customer nothing. It stays tappable and the tap
  // itself scrolls to the screenshot box and pulses it (placeOrder below).
  // The amber hint above the button still warns while it is missing.
  const hint = $('#coHint');
  if (!hint) return;
  if (state.co.payment === 'transfer' && state.co.screenshots.length === 0) {
    hint.hidden = false;
    hint.className = 'hint warn';
    hint.textContent = t('screenshot_hint');
  } else {
    hint.hidden = true;
  }
}
async function placeOrder() {
  const err = $('#coError');
  err.hidden = true;
  const name = $('#coName').value.trim();
  const phone = $('#coPhone').value.trim();
  const address = $('#coAddress').value.trim();
  // fix-batch-79 item 3: per-order note (optional, max 200 chars).
  const note = ($('#coNote') ? $('#coNote').value.trim() : '');
  // fix-batch-61: name the missing field, highlight it in red, scroll to
  // it and focus it — the customer sees at once what to fill in.
  const showFieldError = (id, key) => {
    const el = $('#' + id);
    const f = el ? el.closest('.field') : null;
    if (f) f.classList.add('field-error');
    err.textContent = t(key);
    err.hidden = false;
    if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.focus(); }
  };
  if (!name || !phone || !address) {
    if (!name) showFieldError('coName', 'fill_name');
    else if (!phone) showFieldError('coPhone', 'fill_phone');
    else showFieldError('coAddress', 'fill_address');
    return;
  }
  if (!/^0\d{7,11}$/.test(phone.replace(/[\s-]/g, ''))) { showFieldError('coPhone', 'invalid_phone'); return; }
  if (state.co.payment === 'transfer' && state.co.screenshots.length === 0) {
    err.textContent = t('screenshot_required_err'); err.hidden = false;
    // fix-batch-98: point at the exact missing step — reveal the box, scroll
    // to it and pulse it, so the tap always answers "what is missing?".
    const sb = $('#shotBox');
    if (sb) {
      sb.hidden = false;
      sb.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const drop = sb.querySelector('.shot-drop');
      if (drop) { drop.classList.add('attn'); setTimeout(() => drop.classList.remove('attn'), 2600); }
    }
    return;
  }
  const btn = $('#placeOrderBtn');
  btn.disabled = true;
  const payload = {
    items: state.cart.map((i) => ({ product_id: i.product_id, option_label: i.option_label || undefined, qty: i.qty })),
    customer: { name: name, phone: phone, address: address },
    delivery: { method: state.co.delivery },
    payment: { method: state.co.payment },
    note: note,
  };
  if (state.co.payment === 'transfer') {
    payload.payment.account = state.co.account ? (state.co.account.method + ' ' + state.co.account.account_number) : undefined;
    payload.payment.screenshot_datas = state.co.screenshots.slice(); // fb128: up to MAX_SCREENSHOTS
  }
  if (state.coupon) payload.coupon_code = state.coupon.code;
  // fix-batch-93: picked check-in coupons ride along — the server
  // re-validates each one (owner, validity, one-time use, 50,000 minimum).
  if (state.checkinSelected && state.checkinSelected.length) payload.checkin_codes = state.checkinSelected.slice();
  try {
    const res = await api('/orders', { method: 'POST', body: JSON.stringify(payload) });
    const order = res.order || res;
    localStorage.setItem('bm_last_order', JSON.stringify({ name: name, phone: phone, address: address }));
    // fix-batch-79 item 2: keep the current session in sync — the server
    // also saves this address to the account (same phone only), so the
    // next checkout pre-fills it even on another device.
    if (state.user && state.user.phone && phone.replace(/[\s-]/g, '') === String(state.user.phone).replace(/[\s-]/g, '')) state.user.address = address;
    const payMethod = state.co.payment;
    const delMethod = state.co.delivery;
    state.cart = []; state.coupon = null;
    // fix-batch-93: the used check-in coupons are spent — clear the picks
    // and refresh the Home row + coupon balance.
    state.checkinSelected = [];
    refreshCheckinStatus();
    // Fresh checkout next time — the saved form is cleared only after a
    // successful order, never when the customer just navigates away.
    state.co = { delivery: 'yangon_inner', payment: 'cod', account: null, screenshots: [] };
    state.coForm = { name: '', phone: '', address: '', note: '' };
    saveCart(); saveCoupon(); updateCartBadge(); renderCart();
    const feeLine = order.delivery_note
      ? order.delivery_note
      : (order.delivery_fee != null && order.delivery_fee > 0
        ? t('delivery_fee') + ' ' + fmt(order.delivery_fee) + ' — ' + t('pay_on_delivery')
        : t(DELIVERY[delMethod].noteKey));
    $('#checkoutBody').innerHTML =
      '<div class="checkout-card success-box">' +
      '<div class="big">✓</div>' +
      '<h3>' + esc(t('order_success')) + '</h3>' +
      '<p>' + esc(t('order_id')) + ': <strong>' + esc(order.id) + '</strong></p>' +
      '<p>' + esc(t('total')) + ': <strong>' + fmt(order.total != null ? order.total : cartTotal()) + '</strong></p>' +
      '<p class="delivery-line">' + esc(feeLine) + '</p>' +
      (payMethod === 'transfer' ? '<p>' + esc(t('transfer_note')) + '</p>' : '') +
      '<div style="margin-top:16px"><button class="btn btn-primary btn-block" type="button" id="backHomeBtn">' + esc(t('continue_shopping')) + '</button></div>' +
      '</div>';
    $('#backHomeBtn').addEventListener('click', () => { showView('home'); loadHomeGrid(true); });
  } catch (e) {
    btn.disabled = false;
    if (e.status === 400 && e.data && e.data.error === 'screenshot_required') {
      err.textContent = t('screenshot_required_err');
    } else if (e.data && e.data.error === 'too_many_screenshots') {
      err.textContent = t('shot_too_many');
    } else if (e.status === 413 || (e.data && (e.data.error === 'payload_too_large' || e.data.error === 'screenshot_too_large'))) {
      // fix-batch-81: never show the raw "request entity too large" or
      // "screenshot_too_large" — the screenshot was too big (e.g. an
      // uncompressed camera photo). The server rejects decoded screenshots
      // over 2MB with 400 screenshot_too_large, and oversized JSON bodies
      // with 413 payload_too_large — both mean the same thing to the
      // customer: retake the photo and upload it again.
      err.textContent = t('screenshot_too_big');
    } else if (e.data && e.data.error === 'invalid_note') {
      err.textContent = t('invalid_note');
    } else if (e.data && (e.data.error === 'insufficient_stock' || e.data.error === 'out_of_stock')) {
      err.textContent = t('insufficient_stock');
    } else if (e.data && (e.data.error === 'invalid_checkin_coupon' || e.data.error === 'checkin_min_order')) {
      err.textContent = t('checkin_invalid');
    } else if (e.data && e.data.error) {
      err.textContent = e.data.error;
    } else {
      err.textContent = t('order_failed');
    }
    err.hidden = false;
    updatePlaceButton();
  }
}

/* ---------------- auth ---------------- */
let authMode = 'login';
function openAuth() {
  authMode = 'login';
  hideForgotPanel();
  setAuthTab('login');
  $('#authError').hidden = true;
  openOverlay('#authOverlay', '#authModal');
}
function closeAuth() { closeOverlay('#authOverlay', '#authModal'); }
function setAuthTab(mode) {
  authMode = mode;
  $$('#authTabs .tab').forEach((b) => b.classList.toggle('active', b.dataset.atab === mode));
  $('#authNameRow').hidden = mode !== 'register';
  $('#authEmailRow').hidden = mode !== 'register';
  $('#authForgotRow').hidden = mode !== 'login';
  $('#authTitle').textContent = mode === 'register' ? t('register') : t('login');
  $('#authSubmit').textContent = mode === 'register' ? t('register') : t('login');
}
async function submitAuth() {
  const err = $('#authError');
  err.hidden = true;
  const phone = $('#authPhone').value.trim();
  const password = $('#authPass').value;
  const name = $('#authName').value.trim();
  const email = ($('#authEmail').value || '').trim();
  if (!phone || !password || (authMode === 'register' && !name)) {
    err.textContent = t('fill_all'); err.hidden = false; return;
  }
  if (authMode === 'register' && email && email.indexOf('@') === -1) {
    err.textContent = t('invalid_email'); err.hidden = false; return;
  }
  const btn = $('#authSubmit');
  btn.disabled = true;
  try {
    const path = authMode === 'register' ? '/auth/register' : '/auth/login';
    const body = authMode === 'register'
      ? { name: name, phone: phone, password: password, email: email || null, bm_hp: ($('#authHp') ? $('#authHp').value : '') }
      : { phone: phone, password: password };
    const res = await api(path, { method: 'POST', body: JSON.stringify(body), idempotent: authMode === 'login' });
    if (res.token) {
      state.token = res.token;
      localStorage.setItem('bm_token', res.token);
    }
    state.user = res.user || null;
    if (!state.user && state.token) {
      try { const me = await api('/me'); state.user = me.user || me; } catch (e) { /* keep null */ }
    }
    closeAuth();
    refreshAuthUI();
    refreshVipStatus();
    refreshCheckinStatus();
    registerPushToken();
    loadNotifications();
    startNotifPolling();
    toast(t('login') + ' ✓');
  } catch (e) {
    const code = e.data && e.data.error;
    if (authMode === 'register' && code === 'email_registered') err.textContent = t('email_registered');
    else if (authMode === 'register' && code === 'invalid_email') err.textContent = t('invalid_email');
    else if (authMode === 'register' && code === 'phone_registered') err.textContent = t('phone_registered');
    else if (authMode === 'register' && code === 'invalid_phone') err.textContent = t('invalid_phone');
    else if (authMode === 'register' && code === 'too_many_registrations') err.textContent = t('too_many_registrations');
    else err.textContent = t('auth_fail');
    err.hidden = false;
  } finally { btn.disabled = false; }
}

/* ---------------- forgot password (fix-batch-26) ----------------
   Flow (Pyae's design): step 1 verifies the registered phone + name.
   Step 2 sends the reset link — ONLY to the email already on the account
   (shown masked), or to a typed-in email when the account has none (which
   is then saved to the account). A mismatch never reaches step 2; the
   customer gets the call-the-shop / Messenger fallback instead. */
let forgotState = null; // {phone, name, has_email, masked_email}
function showForgotPanel() {
  $$('#authModal .field').forEach((el) => { el.hidden = true; });
  $('#authTabs').hidden = true;
  $('#authSubmit').hidden = true;
  $('#authForgotRow').hidden = true;
  $('#authError').hidden = true;
  $('#forgotPanel').hidden = false;
  renderForgotStep1();
}
function hideForgotPanel() {
  const panel = $('#forgotPanel');
  if (panel) { panel.hidden = true; panel.innerHTML = ''; }
  const tabs = $('#authTabs');
  if (tabs) tabs.hidden = false;
  $$('#authModal .field').forEach((el) => { el.hidden = false; });
  const submit = $('#authSubmit');
  if (submit) submit.hidden = false;
  forgotState = null;
  setAuthTab(authMode);
}
function renderForgotStep1() {
  const p = $('#forgotPanel');
  p.innerHTML =
    '<h3 style="margin:4px 0 6px">' + esc(t('forgot_step1_title')) + '</h3>' +
    '<p class="hint">' + esc(t('forgot_step1_hint')) + '</p>' +
    '<div class="field"><label>' + esc(t('phone')) + '</label><input id="fgPhone" type="tel" autocomplete="tel" placeholder="09xxxxxxxxx"></div>' +
    '<div class="field"><label>' + esc(t('name')) + '</label><input id="fgName" type="text" autocomplete="name"></div>' +
    '<div id="fgErr" class="error-text" hidden></div>' +
    '<button class="btn btn-primary btn-block" type="button" id="fgNextBtn">' + esc(t('forgot_continue')) + '</button>' +
    '<div class="center" style="margin-top:12px"><button class="btn btn-ghost" type="button" id="fgBackBtn">' + esc(t('forgot_back')) + '</button></div>';
  $('#fgBackBtn').addEventListener('click', hideForgotPanel);
  $('#fgNextBtn').addEventListener('click', submitForgotVerify);
}
async function submitForgotVerify() {
  const err = $('#fgErr');
  err.hidden = true;
  const phone = $('#fgPhone').value.trim();
  const name = $('#fgName').value.trim();
  if (!phone || !name) { err.textContent = t('fill_all'); err.hidden = false; return; }
  const btn = $('#fgNextBtn');
  btn.disabled = true;
  try {
    const res = await api('/auth/forgot-verify', { method: 'POST', body: JSON.stringify({ phone, name }) });
    if (!res.ok) { renderForgotNoMatch(); return; }
    forgotState = { phone, name, has_email: res.has_email, masked_email: res.masked_email };
    renderForgotStep2();
  } catch (e) {
    err.textContent = (e.status === 429) ? t('too_many_attempts') : t('error_load');
    err.hidden = false;
  } finally { btn.disabled = false; }
}
function forgotFallbackHtml() {
  return '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">' +
    '<a class="btn btn-primary" href="tel:09765117366">' + esc(t('forgot_call_shop')) + '</a>' +
    '<a class="btn btn-outline" href="https://m.me/beautyandme117" target="_blank" rel="noopener">Messenger</a>' +
    '</div>';
}
function renderForgotNoMatch() {
  const p = $('#forgotPanel');
  p.innerHTML =
    '<p class="hint">' + esc(t('forgot_no_match')) + '</p>' +
    forgotFallbackHtml() +
    '<div class="center" style="margin-top:12px"><button class="btn btn-ghost" type="button" id="fgBackBtn2">' + esc(t('forgot_back')) + '</button></div>';
  $('#fgBackBtn2').addEventListener('click', hideForgotPanel);
}
function renderForgotStep2() {
  const p = $('#forgotPanel');
  const st = forgotState;
  let body = '';
  if (st.has_email) {
    body = '<p class="hint">' + esc(t('forgot_send_to')) + '</p>' +
      '<p style="font-weight:bold;text-align:center">' + esc(st.masked_email) + '</p>';
  } else {
    body = '<p class="hint">' + esc(t('forgot_enter_email')) + '</p>' +
      '<div class="field"><label>Email</label><input id="fgEmail" type="email" autocomplete="email" placeholder="example@gmail.com"></div>';
  }
  p.innerHTML =
    '<h3 style="margin:4px 0 6px">' + esc(t('forgot_step1_title')) + '</h3>' + body +
    '<div id="fgErr2" class="error-text" hidden></div>' +
    '<button class="btn btn-primary btn-block" type="button" id="fgSendBtn">' + esc(t('forgot_send_link')) + '</button>' +
    '<div class="center" style="margin-top:12px"><button class="btn btn-ghost" type="button" id="fgBackBtn3">' + esc(t('forgot_back')) + '</button></div>';
  $('#fgBackBtn3').addEventListener('click', hideForgotPanel);
  $('#fgSendBtn').addEventListener('click', submitForgotSend);
}
async function submitForgotSend() {
  const err = $('#fgErr2');
  err.hidden = true;
  const st = forgotState;
  let email = null;
  if (!st.has_email) {
    email = ($('#fgEmail').value || '').trim();
    if (!email || email.indexOf('@') === -1) { err.textContent = t('invalid_email'); err.hidden = false; return; }
  }
  const btn = $('#fgSendBtn');
  btn.disabled = true;
  try {
    const res = await api('/auth/forgot-send', { method: 'POST', body: JSON.stringify({ phone: st.phone, name: st.name, email }) });
    if (!res.mail_configured) { renderForgotMailOff(); return; }
    renderForgotSent(res.masked_email);
  } catch (e) {
    const code = e.data && e.data.error;
    if (e.status === 429) err.textContent = t('too_many_attempts');
    else if (code === 'email_registered') err.textContent = t('email_registered');
    else if (code === 'invalid_email') err.textContent = t('invalid_email');
    else err.textContent = t('error_load');
    err.hidden = false;
  } finally { btn.disabled = false; }
}
function renderForgotSent(masked) {
  const p = $('#forgotPanel');
  p.innerHTML =
    '<p class="hint">' + esc(t('forgot_sent')) + '</p>' +
    (masked ? '<p style="font-weight:bold;text-align:center">' + esc(masked) + '</p>' : '') +
    '<div class="center" style="margin-top:12px"><button class="btn btn-ghost" type="button" id="fgBackBtn4">' + esc(t('forgot_back')) + '</button></div>';
  $('#fgBackBtn4').addEventListener('click', hideForgotPanel);
}
function renderForgotMailOff() {
  const p = $('#forgotPanel');
  p.innerHTML =
    '<p class="hint">' + esc(t('forgot_mail_off')) + '</p>' +
    forgotFallbackHtml() +
    '<div class="center" style="margin-top:12px"><button class="btn btn-ghost" type="button" id="fgBackBtn5">' + esc(t('forgot_back')) + '</button></div>';
  $('#fgBackBtn5').addEventListener('click', hideForgotPanel);
}
function logout() {
  state.token = null;
  state.user = null;
  state.vip = null;
  state.checkin = null;
  state.checkinSelected = [];
  localStorage.removeItem('bm_token');
  state.manageLoaded = {};
  stopNotifPolling();
  notifUnread = 0;
  updateNotifBadge();
  refreshAuthUI();
  showView('home');
}
function refreshAuthUI() {
  paintVipBadge();
  paintVipStrip();
  paintCheckinRow();
  const isMgr = !!(state.user && (state.user.is_manager || state.user.is_sale_staff));
  $('#navManage').hidden = !isMgr;
  if (!isMgr && !$('#view-manage').hidden) showView('home');
  updateNotifBadge();
}
// VIP badge + Home welcome strip (fix-batch-58): the header name pill
// carries a gold VIP badge on every page, and Home shows a gold welcome
// strip with the member's discount. Both read state.vip, fetched once
// after login and refreshed whenever the Account VIP card loads.
function paintVipBadge() {
  const btn = $('#authBtn');
  if (!btn) return;
  if (!state.user) { btn.textContent = t('login'); return; }
  // fb95: long names truncate with … so the pill can never squeeze the logo.
  // Full name stays on the VIP card / Account page / welcome strip.
  btn.innerHTML = '<span class="auth-name" title="' + esc(state.user.name || '') + '">' + esc(state.user.name || '') + '</span>' +
    (state.vip && state.vip.is_vip ? ' <span class="vip-badge">💎 VIP</span>' : '');
}
function paintVipStrip() {
  const strip = $('#vipStrip');
  if (!strip) return;
  if (state.user && state.vip && state.vip.is_vip) {
    strip.hidden = false;
    strip.innerHTML = '<span>💎</span><span style="flex:1">' + esc(t('vip_welcome_hi')) + ' <b>' + esc(state.user.name || '') + '</b> — ' + esc(t('vip_welcome_save')) + '</span><span>›</span>';
  } else {
    strip.hidden = true;
  }
}
async function refreshVipStatus() {
  if (!state.user) { state.vip = null; paintVipBadge(); paintVipStrip(); return; }
  try { state.vip = await api('/vip'); } catch (e) { state.vip = null; }
  paintVipBadge();
  paintVipStrip();
}

/* ---------------- daily check-in (fix-batch-93) ---------------- */
// Home shows only a compact entry row (gift icon + streak + coupon
// balance); tapping it opens the full panel (calendar, progress, check-in
// button, coupon list). Guests never see the row. All data comes from
// /api/checkin/status — the server owns streaks, rewards and validity.
function paintCheckinRow() {
  const row = $('#checkinRow');
  if (!row) return;
  const s = state.checkin;
  if (!state.user || !s) { row.hidden = true; return; }
  const n = (s.coupons || []).length;
  const status = s.today_done ? t('checkin_done_today') : (s.streak + '/7 ' + t('checkin_days_streak'));
  const count = n === 1 ? '1 ' + t('coupon').toLowerCase() : n + ' ' + t('checkin_coupon_many');
  row.innerHTML = '<span class="ci-ico">🎁</span>' +
    '<span class="ci-main"><span class="ci-title">' + esc(t('checkin_title')) + '</span><br>' +
    '<span class="ci-sub">' + esc(t('checkin_row_hint')) + '</span></span>' +
    '<span class="ci-right">' + esc(status) + '<small>' + esc(count) + '</small></span>' +
    '<span>›</span>';
  row.hidden = false;
}
async function refreshCheckinStatus() {
  if (!state.user) { state.checkin = null; state.checkinSelected = []; paintCheckinRow(); return; }
  try { state.checkin = await api('/checkin/status'); } catch (e) { state.checkin = null; }
  // Drop picked coupons that are no longer valid (used / expired since).
  if (state.checkin) {
    const valid = new Set((state.checkin.coupons || []).map((c) => c.code));
    state.checkinSelected = (state.checkinSelected || []).filter((code) => valid.has(code));
  } else state.checkinSelected = [];
  paintCheckinRow();
}
async function openCheckin() {
  if (!state.user) { openAuth(); return; }
  openOverlay('#checkinOverlay', '#checkinModal');
  await renderCheckinPanel();
}
function checkinMonthName(monthStr) {
  const parts = String(monthStr || '').split('-').map(Number);
  if (!parts[0] || !parts[1]) return '';
  try {
    return new Date(Date.UTC(parts[0], parts[1] - 1, 1)).toLocaleString(lang === 'my' ? 'my' : 'en-GB', { month: 'long', year: 'numeric', timeZone: 'Asia/Yangon' });
  } catch (e) { return monthStr; }
}
function checkinCalendarHtml(s) {
  const parts = String(s.month || '').split('-').map(Number);
  const daysInMonth = new Date(Date.UTC(parts[0], parts[1], 0)).getUTCDate();
  // Monday first, like a wall calendar.
  const firstDow = (new Date(Date.UTC(parts[0], parts[1] - 1, 1)).getUTCDay() + 6) % 7;
  const checked = new Set(s.checked || []);
  const todayDay = (s.today && s.today.slice(0, 7) === s.month) ? Number(s.today.slice(8, 10)) : 0;
  const wds = ['checkin_wd_mon', 'checkin_wd_tue', 'checkin_wd_wed', 'checkin_wd_thu', 'checkin_wd_fri', 'checkin_wd_sat', 'checkin_wd_sun'];
  let h = '<div class="checkin-cal">';
  wds.forEach((k) => { h += '<div class="ci-wd">' + esc(t(k)) + '</div>'; });
  for (let i = 0; i < firstDow; i++) h += '<div class="ci-day blank"></div>';
  for (let d = 1; d <= daysInMonth; d++) {
    const ds = s.month + '-' + String(d).padStart(2, '0');
    const cls = ['ci-day'];
    if (checked.has(ds)) cls.push('done');
    if (d === todayDay) cls.push('today');
    if (todayDay > 0 && d > todayDay) cls.push('future');
    h += '<div class="' + cls.join(' ') + '">' + (checked.has(ds) ? '✓' : d) + '</div>';
  }
  return h + '</div>';
}
async function renderCheckinPanel() {
  const body = $('#checkinBody');
  if (!body) return;
  body.innerHTML = '<div class="loading">' + esc(t('loading')) + '</div>';
  try { state.checkin = await api('/checkin/status'); } catch (e) {
    body.innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>';
    return;
  }
  paintCheckinRow();
  const s = state.checkin;
  const prog = s.streak % 7; // 0..6 — 0 right after a reward (new cycle)
  let dots = '';
  for (let i = 0; i < 7; i++) dots += '<span class="dot' + (i < prog ? ' on' : '') + '"></span>';
  const coupons = s.coupons || [];
  const couponList = coupons.length
    ? coupons.map((c) => '<div class="pay-account"><div class="pa-info"><div class="pa-method">' + esc(c.code) + '</div>' +
      '<div class="pa-name">' + fmt(c.value) + '</div>' +
      '<div class="pa-name" style="font-size:12px;color:var(--muted)">' + esc(fmtDate(c.valid_until)) + ' ' + esc(t('coupon_until')) + '</div></div></div>').join('')
    : '<div class="empty">' + esc(t('checkin_no_coupons')) + '</div>';
  body.innerHTML =
    '<div style="text-align:center;margin-bottom:6px"><div style="font-size:26px">🎁</div>' +
    '<div style="font-weight:800;font-size:17px">' + esc(t('checkin_title')) + '</div>' +
    '<div class="meta-line">' + esc(t('checkin_subtitle')) + '</div></div>' +
    '<div class="order-summary-line"><span>' + esc(s.streak + ' ' + t('checkin_days_streak')) + '</span><span>' + esc(prog + '/7') + '</span></div>' +
    '<div class="checkin-dots">' + dots + '</div>' +
    '<div class="meta-line">' + esc(t('checkin_reward_line')) + '</div>' +
    '<div class="meta-line">' + esc(t('checkin_next_reward')) + ': ' + esc(s.next_reward_in + ' ' + t('checkin_days')) + '</div>' +
    '<h3 style="margin:12px 0 4px">' + esc(checkinMonthName(s.month)) + '</h3>' +
    checkinCalendarHtml(s) +
    '<div style="margin-top:14px"><button id="checkinDoBtn" class="btn btn-primary btn-block" type="button"' + (s.today_done ? ' disabled' : '') + '>' + esc(s.today_done ? t('checkin_done_btn') : t('checkin_do')) + '</button></div>' +
    '<div id="checkinMsg" class="meta-line" style="text-align:center;margin-top:8px"></div>' +
    '<hr><h3 style="margin-bottom:8px">' + esc(t('checkin_my_coupons')) + '</h3>' +
    couponList +
    '<div class="meta-line" style="margin-top:8px">' + esc(t('checkin_min_note')) + '</div>';
  const btn = $('#checkinDoBtn');
  if (btn && !s.today_done) btn.addEventListener('click', doCheckin);
}
async function doCheckin() {
  const btn = $('#checkinDoBtn');
  const msg = $('#checkinMsg');
  if (btn) btn.disabled = true;
  try {
    // fb94: idempotent — the server returns already_done if today is already
    // recorded, so a retry after a timeout can never double-issue a coupon.
    const res = await api('/checkin', { method: 'POST', body: JSON.stringify({}), idempotent: true });
    state.checkin = res;
    paintCheckinRow();
    if (msg) {
      msg.textContent = res.coupon_issued
        ? t('checkin_earned') + ' ' + res.coupon_issued.code + ' — ' + fmt(res.coupon_issued.value)
        : t('checkin_done_today');
      msg.style.color = 'var(--green)';
    }
    // Re-render after a beat so the calendar + streak + coupon list update.
    setTimeout(() => { renderCheckinPanel(); }, 900);
  } catch (e) {
    if (msg) { msg.textContent = t('error_load'); msg.style.color = '#B3261E'; }
    if (btn) btn.disabled = false;
  }
}
// Checkout checkbox list (fix-batch-93): the customer picks any number of
// their valid check-in coupons. Disabled below the 50,000 Ks minimum.
function checkinSelectHtml() {
  const s = state.checkin;
  if (!s || !Array.isArray(s.coupons) || !s.coupons.length) return '';
  const ok = cartSubtotal() >= CHECKIN_MIN_SUBTOTAL;
  const rows = s.coupons.map((c) => {
    const sel = (state.checkinSelected || []).includes(c.code);
    return '<label class="checkin-pick"><input type="checkbox" data-checkin-code="' + esc(c.code) + '"' + (sel ? ' checked' : '') + (ok ? '' : ' disabled') + '>' +
      '<span><strong>' + esc(c.code) + '</strong> — ' + fmt(c.value) + '<br>' +
      '<span class="muted">' + esc(fmtDate(c.valid_until)) + ' ' + esc(t('coupon_until')) + '</span></span></label>';
  }).join('');
  const hint = ok ? esc(t('checkin_use_hint'))
    : esc(fmt(CHECKIN_MIN_SUBTOTAL - cartSubtotal())) + ' ' + esc(t('checkin_more_needed'));
  return '<h3>' + esc(t('checkin_use_title')) + '</h3>' + rows + '<div class="meta-line">' + hint + '</div>';
}
// Checkout totals card, extracted so a check-in pick re-renders only the
// totals (the form inputs must never be rebuilt under the customer's
// fingers). The delivery line keeps its id so wireCheckout still finds it.
function checkoutTotalsHtml() {
  return '<div class="checkout-card"><h3>' + esc(t('total')) + '</h3>' +
    '<div class="order-summary-line"><span>' + esc(t('subtotal')) + '</span><span>' + fmt(cartSubtotal()) + '</span></div>' +
    (couponDiscount() > 0 ? '<div class="order-summary-line"><span>' + esc(t('discount')) + ' (' + esc(state.coupon.code) + ')</span><span>−' + fmt(couponDiscount()) + '</span></div>' : '') +
    (vipDiscount() > 0 ? '<div class="order-summary-line"><span>' + esc(t('vip_discount')) + (state.vipPreview && state.vipPreview.pct ? ' ' + state.vipPreview.pct + '%' : '') + '</span><span>−' + fmt(vipDiscount()) + '</span></div>' : '') +
    (promoDiscount() > 0 ? '<div class="order-summary-line"><span>' + esc(t('promo_discount')) + (state.promoPreview && state.promoPreview.pct ? ' ' + state.promoPreview.pct + '%' : '') + '</span><span>−' + fmt(promoDiscount()) + '</span></div>' : '') +
    (revlonDiscount() > 0 ? '<div class="order-summary-line"><span>' + esc(t('revlon_discount')) + '</span><span>−' + fmt(revlonDiscount()) + '</span></div>' : '') +
    (megaDiscount() > 0 ? '<div class="order-summary-line"><span>' + esc(t('mega_sale_discount')) + (state.megaPreview && state.megaPreview.pct ? ' ' + state.megaPreview.pct + '%' : '') + '</span><span>−' + fmt(megaDiscount()) + '</span></div>' : '') +
    (checkinDiscount() > 0 ? '<div class="order-summary-line"><span>' + esc(t('checkin_discount')) + '</span><span>−' + fmt(checkinDiscount()) + '</span></div>' : '') +
    '<div class="order-summary-line grand"><span>' + esc(t('total')) + '</span><span>' + fmt(cartTotal()) + '</span></div>' +
    '<div class="delivery-line" id="coDeliveryLine">' + esc(t(DELIVERY[state.co.delivery].noteKey)) + '</div>' +
    '</div>';
}
function refreshCheckoutTotals() {
  const el = $('#coTotals');
  if (el) el.innerHTML = checkoutTotalsHtml();
}
async function restoreSession() {
  if (!state.token) return;
  try {
    const me = await api('/me');
    state.user = me.user || me;
  } catch (e) {
    state.token = null;
    state.user = null;
    localStorage.removeItem('bm_token');
  }
  refreshAuthUI();
  refreshVipStatus();
  refreshCheckinStatus();
}

/* ---------------- account ---------------- */
function renderAccount() {
  const body = $('#accountBody');
  if (!state.user) {
    body.innerHTML = '<div class="empty">' + esc(t('login_needed')) + '</div>' +
      '<div class="center"><button class="btn btn-primary" type="button" id="accountLoginBtn">' + esc(t('login')) + '</button></div>';
    $('#accountLoginBtn').addEventListener('click', openAuth);
    return;
  }
  const u = state.user;
  body.innerHTML =
    '<div id="vipCardWrap"></div>' +
    '<div class="checkout-card acct-card">' +
    '<div class="kv-row"><span>' + esc(t('name')) + '</span><strong>' + esc(u.name || '') + '</strong></div>' +
    '<div class="kv-row"><span>' + esc(t('phone')) + '</span><strong>' + esc(u.phone || '') + '</strong></div>' +
    '<div class="kv-row"><span>' + esc(t('phone2')) + '</span><strong>' + esc(u.phone2 || '—') + '</strong></div>' +
    '<div class="kv-row"><span>Email</span><strong>' + esc(u.email || '—') + '</strong></div>' +
    '<div class="field" style="margin-top:12px"><label>Email (' + esc(t('email_optional')) + ')</label><input id="acctEmail" type="email" value="' + esc(u.email || '') + '" placeholder="example@gmail.com"></div>' +
    '<div class="field" style="margin-top:12px"><label>' + esc(t('phone2')) + '</label><input id="acctPhone2" type="tel" value="' + esc(u.phone2 || '') + '" placeholder="09xxxxxxxxx"><div class="hint">' + esc(t('phone2_hint')) + '</div></div>' +
    '<div class="field" style="margin-top:12px"><label>' + esc(t('address')) + '</label><textarea id="acctAddress" rows="4" placeholder="' + esc(t('address_placeholder')) + '">' + esc(u.address || '') + '</textarea></div>' +
    '<div id="acctEmailMsg" class="error-text" hidden></div>' +
    '<button class="btn btn-outline" type="button" id="acctEmailBtn">' + esc(t('save')) + '</button>' +
    '<div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap">' +
    '<button class="btn btn-outline" type="button" id="accountOrdersBtn">' + esc(t('my_orders')) + '</button>' +
    '<button class="btn btn-outline" type="button" id="accountLogoutBtn">' + esc(t('logout')) + '</button>' +
    '</div></div>' +
    '<div class="checkout-card acct-card"><h3>' + esc(t('change_password')) + '</h3>' +
    '<div class="field"><label>' + esc(t('current_password')) + '</label><div class="pw-field"><input id="pwCurrent" type="password"><button type="button" class="pw-eye" data-pw-eye="pwCurrent" aria-label="' + esc(t('show_password')) + '">' + PW_EYE_OPEN + '</button></div></div>' +
    '<div class="field"><label>' + esc(t('new_password')) + '</label><div class="pw-field"><input id="pwNew" type="password"><button type="button" class="pw-eye" data-pw-eye="pwNew" aria-label="' + esc(t('show_password')) + '">' + PW_EYE_OPEN + '</button></div></div>' +
    '<div class="field"><label>' + esc(t('confirm_password')) + '</label><div class="pw-field"><input id="pwConfirm" type="password"><button type="button" class="pw-eye" data-pw-eye="pwConfirm" aria-label="' + esc(t('show_password')) + '">' + PW_EYE_OPEN + '</button></div></div>' +
    '<div id="pwMsg" class="error-text" hidden></div>' +
    '<button class="btn btn-primary" type="button" id="pwChangeBtn">' + esc(t('change_password')) + '</button>' +
    '</div>' +
    '<div class="checkout-card"><h3>' + esc(t('forgot_password')) + '</h3>' +
    '<p class="hint">' + esc(t('forgot_help')) + '</p>' +
    '<div style="margin-top:10px"><a class="btn btn-outline" href="https://m.me/beautyandme117" target="_blank" rel="noopener">Messenger</a></div>' +
    '</div>' +
    // fix-batch-114: in-app account deletion (Apple Guideline 5.1.1(v)).
    // Danger zone at the bottom of My Account, with a confirm dialog.
    '<div class="checkout-card acct-card"><h3>' + esc(t('delete_account')) + '</h3>' +
    '<p class="hint">' + esc(t('delete_account_hint')) + '</p>' +
    '<div style="margin-top:10px"><button class="btn btn-outline" type="button" id="acctDeleteBtn" style="color:#c0392b;border-color:#e5b8b8">' + esc(t('delete_account')) + '</button></div>' +
    '</div>';
  $('#accountOrdersBtn').addEventListener('click', () => showView('orders'));
  $('#accountLogoutBtn').addEventListener('click', () => { if (window.confirm(t('logout') + '?')) logout(); });
  $('#acctEmailBtn').addEventListener('click', saveAccount);
  $('#pwChangeBtn').addEventListener('click', changePassword);
  $('#acctDeleteBtn').addEventListener('click', async () => {
    if (!window.confirm(t('delete_account_confirm'))) return;
    try {
      await api('/me', { method: 'DELETE', idempotent: true });
      toast(t('delete_account_done'));
      logout();
    } catch (e) { toast((e && e.data && e.data.error) || t('error_load')); }
  });
  loadVipCard();
}
// VIP card on My Account (fix-batch-52): pink-purple card with the member
// name, validity end + days left, an expiring-soon warning (30 days), and
// the birthday-month extra. Shown only for members (or expired members).
// fix-batch-75: front is the approved QR preview (Pyae 2026-11-30) —
// Beauty & Me + gold VIP MEMBER pill, name/code/valid, days-left pill, and
// a real QR code on a small white chip (72px desktop / 64px mobile).
// Tapping the QR opens the big CODE 128 barcode Scan View below the card
// for the counter laser scanner. The BACK face is untouched.
/* fix-batch-75: QR Code generator — Kazuhiko Arase qrcode-generator 1.4.4
   (MIT License), inlined verbatim from the approved 'VIP Barcode Preview'
   so the shop needs no network fetch. Used by vipQrSVG() below. */

/* QR Code Generator for JavaScript — Copyright (c) 2009 Kazuhiko Arase, MIT License (d-project/qrcode-generator). Inlined so the preview works without a network fetch. */
/**
 * Minified by jsDelivr using Terser v5.37.0.
 * Original file: /npm/qrcode-generator@1.4.4/qrcode.js
 *
 * Do NOT use SRI with dynamically generated files! More information: https://www.jsdelivr.com/using-sri-with-dynamic-files
 */
var qrcode=function(){var t=function(t,r){var e=t,n=g[r],o=null,i=0,a=null,u=[],f={},c=function(t,r){o=function(t){for(var r=new Array(t),e=0;e<t;e+=1){r[e]=new Array(t);for(var n=0;n<t;n+=1)r[e][n]=null}return r}(i=4*e+17),l(0,0),l(i-7,0),l(0,i-7),s(),h(),d(t,r),e>=7&&v(t),null==a&&(a=p(e,n,u)),w(a,r)},l=function(t,r){for(var e=-1;e<=7;e+=1)if(!(t+e<=-1||i<=t+e))for(var n=-1;n<=7;n+=1)r+n<=-1||i<=r+n||(o[t+e][r+n]=0<=e&&e<=6&&(0==n||6==n)||0<=n&&n<=6&&(0==e||6==e)||2<=e&&e<=4&&2<=n&&n<=4)},h=function(){for(var t=8;t<i-8;t+=1)null==o[t][6]&&(o[t][6]=t%2==0);for(var r=8;r<i-8;r+=1)null==o[6][r]&&(o[6][r]=r%2==0)},s=function(){for(var t=B.getPatternPosition(e),r=0;r<t.length;r+=1)for(var n=0;n<t.length;n+=1){var i=t[r],a=t[n];if(null==o[i][a])for(var u=-2;u<=2;u+=1)for(var f=-2;f<=2;f+=1)o[i+u][a+f]=-2==u||2==u||-2==f||2==f||0==u&&0==f}},v=function(t){for(var r=B.getBCHTypeNumber(e),n=0;n<18;n+=1){var a=!t&&1==(r>>n&1);o[Math.floor(n/3)][n%3+i-8-3]=a}for(n=0;n<18;n+=1){a=!t&&1==(r>>n&1);o[n%3+i-8-3][Math.floor(n/3)]=a}},d=function(t,r){for(var e=n<<3|r,a=B.getBCHTypeInfo(e),u=0;u<15;u+=1){var f=!t&&1==(a>>u&1);u<6?o[u][8]=f:u<8?o[u+1][8]=f:o[i-15+u][8]=f}for(u=0;u<15;u+=1){f=!t&&1==(a>>u&1);u<8?o[8][i-u-1]=f:u<9?o[8][15-u-1+1]=f:o[8][15-u-1]=f}o[i-8][8]=!t},w=function(t,r){for(var e=-1,n=i-1,a=7,u=0,f=B.getMaskFunction(r),c=i-1;c>0;c-=2)for(6==c&&(c-=1);;){for(var g=0;g<2;g+=1)if(null==o[n][c-g]){var l=!1;u<t.length&&(l=1==(t[u]>>>a&1)),f(n,c-g)&&(l=!l),o[n][c-g]=l,-1==(a-=1)&&(u+=1,a=7)}if((n+=e)<0||i<=n){n-=e,e=-e;break}}},p=function(t,r,e){for(var n=A.getRSBlocks(t,r),o=b(),i=0;i<e.length;i+=1){var a=e[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var u=0;for(i=0;i<n.length;i+=1)u+=n[i].dataCount;if(o.getLengthInBits()>8*u)throw"code length overflow. ("+o.getLengthInBits()+">"+8*u+")";for(o.getLengthInBits()+4<=8*u&&o.put(0,4);o.getLengthInBits()%8!=0;)o.putBit(!1);for(;!(o.getLengthInBits()>=8*u||(o.put(236,8),o.getLengthInBits()>=8*u));)o.put(17,8);return function(t,r){for(var e=0,n=0,o=0,i=new Array(r.length),a=new Array(r.length),u=0;u<r.length;u+=1){var f=r[u].dataCount,c=r[u].totalCount-f;n=Math.max(n,f),o=Math.max(o,c),i[u]=new Array(f);for(var g=0;g<i[u].length;g+=1)i[u][g]=255&t.getBuffer()[g+e];e+=f;var l=B.getErrorCorrectPolynomial(c),h=k(i[u],l.getLength()-1).mod(l);for(a[u]=new Array(l.getLength()-1),g=0;g<a[u].length;g+=1){var s=g+h.getLength()-a[u].length;a[u][g]=s>=0?h.getAt(s):0}}var v=0;for(g=0;g<r.length;g+=1)v+=r[g].totalCount;var d=new Array(v),w=0;for(g=0;g<n;g+=1)for(u=0;u<r.length;u+=1)g<i[u].length&&(d[w]=i[u][g],w+=1);for(g=0;g<o;g+=1)for(u=0;u<r.length;u+=1)g<a[u].length&&(d[w]=a[u][g],w+=1);return d}(o,n)};f.addData=function(t,r){var e=null;switch(r=r||"Byte"){case"Numeric":e=M(t);break;case"Alphanumeric":e=x(t);break;case"Byte":e=m(t);break;case"Kanji":e=L(t);break;default:throw"mode:"+r}u.push(e),a=null},f.isDark=function(t,r){if(t<0||i<=t||r<0||i<=r)throw t+","+r;return o[t][r]},f.getModuleCount=function(){return i},f.make=function(){if(e<1){for(var t=1;t<40;t++){for(var r=A.getRSBlocks(t,n),o=b(),i=0;i<u.length;i++){var a=u[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var g=0;for(i=0;i<r.length;i++)g+=r[i].dataCount;if(o.getLengthInBits()<=8*g)break}e=t}c(!1,function(){for(var t=0,r=0,e=0;e<8;e+=1){c(!0,e);var n=B.getLostPoint(f);(0==e||t>n)&&(t=n,r=e)}return r}())},f.createTableTag=function(t,r){t=t||2;var e="";e+='<table style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: "+(r=void 0===r?4*t:r)+"px;",e+='">',e+="<tbody>";for(var n=0;n<f.getModuleCount();n+=1){e+="<tr>";for(var o=0;o<f.getModuleCount();o+=1)e+='<td style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: 0px;",e+=" width: "+t+"px;",e+=" height: "+t+"px;",e+=" background-color: ",e+=f.isDark(n,o)?"#000000":"#ffffff",e+=";",e+='"/>';e+="</tr>"}return e+="</tbody>",e+="</table>"},f.createSvgTag=function(t,r,e,n){var o={};"object"==typeof arguments[0]&&(t=(o=arguments[0]).cellSize,r=o.margin,e=o.alt,n=o.title),t=t||2,r=void 0===r?4*t:r,(e="string"==typeof e?{text:e}:e||{}).text=e.text||null,e.id=e.text?e.id||"qrcode-description":null,(n="string"==typeof n?{text:n}:n||{}).text=n.text||null,n.id=n.text?n.id||"qrcode-title":null;var i,a,u,c,g=f.getModuleCount()*t+2*r,l="";for(c="l"+t+",0 0,"+t+" -"+t+",0 0,-"+t+"z ",l+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',l+=o.scalable?"":' width="'+g+'px" height="'+g+'px"',l+=' viewBox="0 0 '+g+" "+g+'" ',l+=' preserveAspectRatio="xMinYMin meet"',l+=n.text||e.text?' role="img" aria-labelledby="'+y([n.id,e.id].join(" ").trim())+'"':"",l+=">",l+=n.text?'<title id="'+y(n.id)+'">'+y(n.text)+"</title>":"",l+=e.text?'<description id="'+y(e.id)+'">'+y(e.text)+"</description>":"",l+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',l+='<path d="',a=0;a<f.getModuleCount();a+=1)for(u=a*t+r,i=0;i<f.getModuleCount();i+=1)f.isDark(a,i)&&(l+="M"+(i*t+r)+","+u+c);return l+='" stroke="transparent" fill="black"/>',l+="</svg>"},f.createDataURL=function(t,r){t=t||2,r=void 0===r?4*t:r;var e=f.getModuleCount()*t+2*r,n=r,o=e-r;return I(e,e,(function(r,e){if(n<=r&&r<o&&n<=e&&e<o){var i=Math.floor((r-n)/t),a=Math.floor((e-n)/t);return f.isDark(a,i)?0:1}return 1}))},f.createImgTag=function(t,r,e){t=t||2,r=void 0===r?4*t:r;var n=f.getModuleCount()*t+2*r,o="";return o+="<img",o+=' src="',o+=f.createDataURL(t,r),o+='"',o+=' width="',o+=n,o+='"',o+=' height="',o+=n,o+='"',e&&(o+=' alt="',o+=y(e),o+='"'),o+="/>"};var y=function(t){for(var r="",e=0;e<t.length;e+=1){var n=t.charAt(e);switch(n){case"<":r+="&lt;";break;case">":r+="&gt;";break;case"&":r+="&amp;";break;case'"':r+="&quot;";break;default:r+=n}}return r};return f.createASCII=function(t,r){if((t=t||1)<2)return function(t){t=void 0===t?2:t;var r,e,n,o,i,a=1*f.getModuleCount()+2*t,u=t,c=a-t,g={"██":"█","█ ":"▀"," █":"▄","  ":" "},l={"██":"▀","█ ":"▀"," █":" ","  ":" "},h="";for(r=0;r<a;r+=2){for(n=Math.floor((r-u)/1),o=Math.floor((r+1-u)/1),e=0;e<a;e+=1)i="█",u<=e&&e<c&&u<=r&&r<c&&f.isDark(n,Math.floor((e-u)/1))&&(i=" "),u<=e&&e<c&&u<=r+1&&r+1<c&&f.isDark(o,Math.floor((e-u)/1))?i+=" ":i+="█",h+=t<1&&r+1>=c?l[i]:g[i];h+="\n"}return a%2&&t>0?h.substring(0,h.length-a-1)+Array(a+1).join("▀"):h.substring(0,h.length-1)}(r);t-=1,r=void 0===r?2*t:r;var e,n,o,i,a=f.getModuleCount()*t+2*r,u=r,c=a-r,g=Array(t+1).join("██"),l=Array(t+1).join("  "),h="",s="";for(e=0;e<a;e+=1){for(o=Math.floor((e-u)/t),s="",n=0;n<a;n+=1)i=1,u<=n&&n<c&&u<=e&&e<c&&f.isDark(o,Math.floor((n-u)/t))&&(i=0),s+=i?g:l;for(o=0;o<t;o+=1)h+=s+"\n"}return h.substring(0,h.length-1)},f.renderTo2dContext=function(t,r){r=r||2;for(var e=f.getModuleCount(),n=0;n<e;n++)for(var o=0;o<e;o++)t.fillStyle=f.isDark(n,o)?"black":"white",t.fillRect(n*r,o*r,r,r)},f};t.stringToBytes=(t.stringToBytesFuncs={default:function(t){for(var r=[],e=0;e<t.length;e+=1){var n=t.charCodeAt(e);r.push(255&n)}return r}}).default,t.createStringToBytes=function(t,r){var e=function(){for(var e=S(t),n=function(){var t=e.read();if(-1==t)throw"eof";return t},o=0,i={};;){var a=e.read();if(-1==a)break;var u=n(),f=n()<<8|n();i[String.fromCharCode(a<<8|u)]=f,o+=1}if(o!=r)throw o+" != "+r;return i}(),n="?".charCodeAt(0);return function(t){for(var r=[],o=0;o<t.length;o+=1){var i=t.charCodeAt(o);if(i<128)r.push(i);else{var a=e[t.charAt(o)];"number"==typeof a?(255&a)==a?r.push(a):(r.push(a>>>8),r.push(255&a)):r.push(n)}}return r}};var r,e,n,o,i,a=1,u=2,f=4,c=8,g={L:1,M:0,Q:3,H:2},l=0,h=1,s=2,v=3,d=4,w=5,p=6,y=7,B=(r=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,n=7973,i=function(t){for(var r=0;0!=t;)r+=1,t>>>=1;return r},(o={}).getBCHTypeInfo=function(t){for(var r=t<<10;i(r)-i(e)>=0;)r^=e<<i(r)-i(e);return 21522^(t<<10|r)},o.getBCHTypeNumber=function(t){for(var r=t<<12;i(r)-i(n)>=0;)r^=n<<i(r)-i(n);return t<<12|r},o.getPatternPosition=function(t){return r[t-1]},o.getMaskFunction=function(t){switch(t){case l:return function(t,r){return(t+r)%2==0};case h:return function(t,r){return t%2==0};case s:return function(t,r){return r%3==0};case v:return function(t,r){return(t+r)%3==0};case d:return function(t,r){return(Math.floor(t/2)+Math.floor(r/3))%2==0};case w:return function(t,r){return t*r%2+t*r%3==0};case p:return function(t,r){return(t*r%2+t*r%3)%2==0};case y:return function(t,r){return(t*r%3+(t+r)%2)%2==0};default:throw"bad maskPattern:"+t}},o.getErrorCorrectPolynomial=function(t){for(var r=k([1],0),e=0;e<t;e+=1)r=r.multiply(k([1,C.gexp(e)],0));return r},o.getLengthInBits=function(t,r){if(1<=r&&r<10)switch(t){case a:return 10;case u:return 9;case f:case c:return 8;default:throw"mode:"+t}else if(r<27)switch(t){case a:return 12;case u:return 11;case f:return 16;case c:return 10;default:throw"mode:"+t}else{if(!(r<41))throw"type:"+r;switch(t){case a:return 14;case u:return 13;case f:return 16;case c:return 12;default:throw"mode:"+t}}},o.getLostPoint=function(t){for(var r=t.getModuleCount(),e=0,n=0;n<r;n+=1)for(var o=0;o<r;o+=1){for(var i=0,a=t.isDark(n,o),u=-1;u<=1;u+=1)if(!(n+u<0||r<=n+u))for(var f=-1;f<=1;f+=1)o+f<0||r<=o+f||0==u&&0==f||a==t.isDark(n+u,o+f)&&(i+=1);i>5&&(e+=3+i-5)}for(n=0;n<r-1;n+=1)for(o=0;o<r-1;o+=1){var c=0;t.isDark(n,o)&&(c+=1),t.isDark(n+1,o)&&(c+=1),t.isDark(n,o+1)&&(c+=1),t.isDark(n+1,o+1)&&(c+=1),0!=c&&4!=c||(e+=3)}for(n=0;n<r;n+=1)for(o=0;o<r-6;o+=1)t.isDark(n,o)&&!t.isDark(n,o+1)&&t.isDark(n,o+2)&&t.isDark(n,o+3)&&t.isDark(n,o+4)&&!t.isDark(n,o+5)&&t.isDark(n,o+6)&&(e+=40);for(o=0;o<r;o+=1)for(n=0;n<r-6;n+=1)t.isDark(n,o)&&!t.isDark(n+1,o)&&t.isDark(n+2,o)&&t.isDark(n+3,o)&&t.isDark(n+4,o)&&!t.isDark(n+5,o)&&t.isDark(n+6,o)&&(e+=40);var g=0;for(o=0;o<r;o+=1)for(n=0;n<r;n+=1)t.isDark(n,o)&&(g+=1);return e+=Math.abs(100*g/r/r-50)/5*10},o),C=function(){for(var t=new Array(256),r=new Array(256),e=0;e<8;e+=1)t[e]=1<<e;for(e=8;e<256;e+=1)t[e]=t[e-4]^t[e-5]^t[e-6]^t[e-8];for(e=0;e<255;e+=1)r[t[e]]=e;var n={glog:function(t){if(t<1)throw"glog("+t+")";return r[t]},gexp:function(r){for(;r<0;)r+=255;for(;r>=256;)r-=255;return t[r]}};return n}();function k(t,r){if(void 0===t.length)throw t.length+"/"+r;var e=function(){for(var e=0;e<t.length&&0==t[e];)e+=1;for(var n=new Array(t.length-e+r),o=0;o<t.length-e;o+=1)n[o]=t[o+e];return n}(),n={getAt:function(t){return e[t]},getLength:function(){return e.length},multiply:function(t){for(var r=new Array(n.getLength()+t.getLength()-1),e=0;e<n.getLength();e+=1)for(var o=0;o<t.getLength();o+=1)r[e+o]^=C.gexp(C.glog(n.getAt(e))+C.glog(t.getAt(o)));return k(r,0)},mod:function(t){if(n.getLength()-t.getLength()<0)return n;for(var r=C.glog(n.getAt(0))-C.glog(t.getAt(0)),e=new Array(n.getLength()),o=0;o<n.getLength();o+=1)e[o]=n.getAt(o);for(o=0;o<t.getLength();o+=1)e[o]^=C.gexp(C.glog(t.getAt(o))+r);return k(e,0).mod(t)}};return n}var A=function(){var t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],r=function(t,r){var e={};return e.totalCount=t,e.dataCount=r,e},e={};return e.getRSBlocks=function(e,n){var o=function(r,e){switch(e){case g.L:return t[4*(r-1)+0];case g.M:return t[4*(r-1)+1];case g.Q:return t[4*(r-1)+2];case g.H:return t[4*(r-1)+3];default:return}}(e,n);if(void 0===o)throw"bad rs block @ typeNumber:"+e+"/errorCorrectionLevel:"+n;for(var i=o.length/3,a=[],u=0;u<i;u+=1)for(var f=o[3*u+0],c=o[3*u+1],l=o[3*u+2],h=0;h<f;h+=1)a.push(r(c,l));return a},e}(),b=function(){var t=[],r=0,e={getBuffer:function(){return t},getAt:function(r){var e=Math.floor(r/8);return 1==(t[e]>>>7-r%8&1)},put:function(t,r){for(var n=0;n<r;n+=1)e.putBit(1==(t>>>r-n-1&1))},getLengthInBits:function(){return r},putBit:function(e){var n=Math.floor(r/8);t.length<=n&&t.push(0),e&&(t[n]|=128>>>r%8),r+=1}};return e},M=function(t){var r=a,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+2<r.length;)t.put(o(r.substring(n,n+3)),10),n+=3;n<r.length&&(r.length-n==1?t.put(o(r.substring(n,n+1)),4):r.length-n==2&&t.put(o(r.substring(n,n+2)),7))}},o=function(t){for(var r=0,e=0;e<t.length;e+=1)r=10*r+i(t.charAt(e));return r},i=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);throw"illegal char :"+t};return n},x=function(t){var r=u,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+1<r.length;)t.put(45*o(r.charAt(n))+o(r.charAt(n+1)),11),n+=2;n<r.length&&t.put(o(r.charAt(n)),6)}},o=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);if("A"<=t&&t<="Z")return t.charCodeAt(0)-"A".charCodeAt(0)+10;switch(t){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+t}};return n},m=function(r){var e=f,n=t.stringToBytes(r),o={getMode:function(){return e},getLength:function(t){return n.length},write:function(t){for(var r=0;r<n.length;r+=1)t.put(n[r],8)}};return o},L=function(r){var e=c,n=t.stringToBytesFuncs.SJIS;if(!n)throw"sjis not supported.";!function(){var t=n("友");if(2!=t.length||38726!=(t[0]<<8|t[1]))throw"sjis not supported."}();var o=n(r),i={getMode:function(){return e},getLength:function(t){return~~(o.length/2)},write:function(t){for(var r=o,e=0;e+1<r.length;){var n=(255&r[e])<<8|255&r[e+1];if(33088<=n&&n<=40956)n-=33088;else{if(!(57408<=n&&n<=60351))throw"illegal char at "+(e+1)+"/"+n;n-=49472}n=192*(n>>>8&255)+(255&n),t.put(n,13),e+=2}if(e<r.length)throw"illegal char at "+(e+1)}};return i},D=function(){var t=[],r={writeByte:function(r){t.push(255&r)},writeShort:function(t){r.writeByte(t),r.writeByte(t>>>8)},writeBytes:function(t,e,n){e=e||0,n=n||t.length;for(var o=0;o<n;o+=1)r.writeByte(t[o+e])},writeString:function(t){for(var e=0;e<t.length;e+=1)r.writeByte(t.charCodeAt(e))},toByteArray:function(){return t},toString:function(){var r="";r+="[";for(var e=0;e<t.length;e+=1)e>0&&(r+=","),r+=t[e];return r+="]"}};return r},S=function(t){var r=t,e=0,n=0,o=0,i={read:function(){for(;o<8;){if(e>=r.length){if(0==o)return-1;throw"unexpected end of file./"+o}var t=r.charAt(e);if(e+=1,"="==t)return o=0,-1;t.match(/^\s$/)||(n=n<<6|a(t.charCodeAt(0)),o+=6)}var i=n>>>o-8&255;return o-=8,i}},a=function(t){if(65<=t&&t<=90)return t-65;if(97<=t&&t<=122)return t-97+26;if(48<=t&&t<=57)return t-48+52;if(43==t)return 62;if(47==t)return 63;throw"c:"+t};return i},I=function(t,r,e){for(var n=function(t,r){var e=t,n=r,o=new Array(t*r),i={setPixel:function(t,r,n){o[r*e+t]=n},write:function(t){t.writeString("GIF87a"),t.writeShort(e),t.writeShort(n),t.writeByte(128),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(255),t.writeByte(255),t.writeByte(255),t.writeString(","),t.writeShort(0),t.writeShort(0),t.writeShort(e),t.writeShort(n),t.writeByte(0);var r=a(2);t.writeByte(2);for(var o=0;r.length-o>255;)t.writeByte(255),t.writeBytes(r,o,255),o+=255;t.writeByte(r.length-o),t.writeBytes(r,o,r.length-o),t.writeByte(0),t.writeString(";")}},a=function(t){for(var r=1<<t,e=1+(1<<t),n=t+1,i=u(),a=0;a<r;a+=1)i.add(String.fromCharCode(a));i.add(String.fromCharCode(r)),i.add(String.fromCharCode(e));var f,c,g,l=D(),h=(f=l,c=0,g=0,{write:function(t,r){if(t>>>r!=0)throw"length over";for(;c+r>=8;)f.writeByte(255&(t<<c|g)),r-=8-c,t>>>=8-c,g=0,c=0;g|=t<<c,c+=r},flush:function(){c>0&&f.writeByte(g)}});h.write(r,n);var s=0,v=String.fromCharCode(o[s]);for(s+=1;s<o.length;){var d=String.fromCharCode(o[s]);s+=1,i.contains(v+d)?v+=d:(h.write(i.indexOf(v),n),i.size()<4095&&(i.size()==1<<n&&(n+=1),i.add(v+d)),v=d)}return h.write(i.indexOf(v),n),h.write(e,n),h.flush(),l.toByteArray()},u=function(){var t={},r=0,e={add:function(n){if(e.contains(n))throw"dup key:"+n;t[n]=r,r+=1},size:function(){return r},indexOf:function(r){return t[r]},contains:function(r){return void 0!==t[r]}};return e};return i}(t,r),o=0;o<r;o+=1)for(var i=0;i<t;i+=1)n.setPixel(i,o,e(i,o));var a=D();n.write(a);for(var u=function(){var t=0,r=0,e=0,n="",o={},i=function(t){n+=String.fromCharCode(a(63&t))},a=function(t){if(t<0);else{if(t<26)return 65+t;if(t<52)return t-26+97;if(t<62)return t-52+48;if(62==t)return 43;if(63==t)return 47}throw"n:"+t};return o.writeByte=function(n){for(t=t<<8|255&n,r+=8,e+=1;r>=6;)i(t>>>r-6),r-=6},o.flush=function(){if(r>0&&(i(t<<6-r),t=0,r=0),e%3!=0)for(var o=3-e%3,a=0;a<o;a+=1)n+="="},o.toString=function(){return n},o}(),f=a.toByteArray(),c=0;c<f.length;c+=1)u.writeByte(f[c]);return u.flush(),"data:image/gif;base64,"+u};return t}();qrcode.stringToBytesFuncs["UTF-8"]=function(t){return function(t){for(var r=[],e=0;e<t.length;e++){var n=t.charCodeAt(e);n<128?r.push(n):n<2048?r.push(192|n>>6,128|63&n):n<55296||n>=57344?r.push(224|n>>12,128|n>>6&63,128|63&n):(e++,n=65536+((1023&n)<<10|1023&t.charCodeAt(e)),r.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|63&n))}return r}(t)},function(t){"function"==typeof define&&define.amd?define([],t):"object"==typeof exports&&(module.exports=t())}((function(){return qrcode}));
// fix-batch-75: QR + barcode payload = member code without the dash (VIP001)
// + '-' + expiry as DDMMYY (VIP001-281127 for VIP-001 expiring 28 Nov
// 2027). It is derived LIVE from the member's vip code + vip_until, so
// renewing the VIP re-issues both codes automatically — no new card, no
// reprint. The QR generator (qrcode-generator 1.4.4, MIT) is inlined above;
// the CODE 128 renderer is self-contained (no library): subset B, correct
// checksum, 10-module quiet zones each side, black bars on the white chip
// so laser POS scanners and phone camera apps can read it. QR verified
// 2026-11-30 with a real ZXing decode: "VIP001-281127" at the shipped chip
// size on a DPR-3 phone screen.
const VIP_BARCODE_PATTERNS = ['212222','222122','222221','121223','121322','131222','122213','122312','132212','221213','221312','231212','112232','122132','122231','113222','123122','123221','223211','221132','221231','213212','223112','312131','311222','321122','321221','312212','322112','322211','212123','212321','232121','111323','131123','131321','112313','132113','132311','211313','231113','231311','112133','112331','132131','113123','113321','133121','313121','211331','231131','213113','213311','213131','311123','311321','331121','312113','312311','332111','314111','221411','431111','111224','111422','121124','121421','141122','141221','112214','112412','122114','122411','142112','142211','241211','221114','413111','241112','134111','111242','121142','121241','114212','124112','124211','411212','421112','421211','212141','214121','412121','111143','111341','131141','114113','114311','411113','411311','113141','114131','311141','411131','211412','211214','211232','2331112'];
function vipBarcodeSVG(text, height) {
  const codes = [104]; // Start B
  let sum = 104;
  for (let i = 0; i < text.length; i++) {
    let v = text.charCodeAt(i) - 32;
    if (v < 0 || v > 94) v = 0;
    codes.push(v); sum += v * (i + 1);
  }
  codes.push(sum % 103); codes.push(106); // checksum + stop
  const quiet = 10;
  let x = quiet, rects = '';
  codes.forEach((c) => {
    const p = VIP_BARCODE_PATTERNS[c];
    let bar = true;
    for (let j = 0; j < p.length; j++) {
      const w = parseInt(p.charAt(j), 10);
      if (bar) rects += '<rect x="' + x + '" y="0" width="' + w + '" height="' + height + '"/>';
      x += w; bar = !bar;
    }
  });
  const total = x + quiet;
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + total + ' ' + height + '" preserveAspectRatio="none" role="img" aria-label="Barcode ' + esc(text) + '">' + rects + '</svg>';
}
// fix-batch-75: real QR Code rendered as SVG (qrcode-generator library
// inlined above). A 2-module quiet zone is drawn inside the white chip's
// padding — ported verbatim from the approved preview.
function vipQrSVG(text) {
  const qr = qrcode(0, 'M');
  qr.addData(text, 'Byte');
  qr.make();
  const n = qr.getModuleCount(), q = 2, total = n + q * 2;
  let rects = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    if (qr.isDark(r, c)) rects += '<rect x="' + (c + q) + '" y="' + (r + q) + '" width="1.04" height="1.04"/>';
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + total + ' ' + total + '" role="img" aria-label="QR ' + esc(text) + '">' + rects + '</svg>';
}
// Member code without the dash, upper-cased, letters/digits only — e.g.
// VIP-001 -> VIP001. Returns null when there is no code or no expiry.
function vipBarcodePayload(code, untilISO) {
  const member = String(code || '').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  const parts = String(untilISO || '').slice(0, 10).split('-');
  if (!member || parts.length !== 3) return null;
  const yy = parts[0].slice(2), mm = parts[1], dd = parts[2];
  if (!/^\d{2}$/.test(yy) || !/^\d{2}$/.test(mm) || !/^\d{2}$/.test(dd)) return null;
  // fix-batch-76: DDMMYY per Pyae 2026-11-30 (was YYMMDD).
  return member + '-' + dd + mm + yy;
}
// Card-face date, as on the approved preview: "28 Nov 2027". Parsed by
// hand (no Date object) so no timezone can shift the day.
const VIP_MONTHS_SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function fmtVipDay(iso) {
  const p = String(iso || '').slice(0, 10).split('-');
  if (p.length !== 3) return iso || '—';
  const m = VIP_MONTHS_SHORT[parseInt(p[1], 10) - 1];
  if (!m) return iso || '—';
  return parseInt(p[2], 10) + ' ' + m + ' ' + p[0];
}
async function loadVipCard() {
  const wrap = $('#vipCardWrap');
  if (!wrap || !state.user) return;
  let v = null;
  try { v = await api('/vip'); } catch (e) { wrap.innerHTML = ''; return; }
  if (!v || (!v.is_vip && !v.vip_until)) { wrap.innerHTML = ''; return; }
  // Keep the header badge + Home strip in sync with the card.
  state.vip = v; paintVipBadge(); paintVipStrip();
  const until = v.vip_until ? fmtVipDay(v.vip_until) : '—';
  const daysLeft = v.vip_until ? Math.ceil((new Date(v.vip_until).getTime() - Date.now()) / 86400000) : null;
  const expired = !v.is_vip;
  const soon = v.is_vip && daysLeft != null && daysLeft <= 30;
  // Back face (fix-batch-65): the live VIP rules, read from /api/vip (not
  // typed text) — when Pyae changes the VIP settings in Manage, the back
  // updates itself. The birthday extra is once per birthday month.
  const tierRows = (v.tiers || []).map((tier) => {
    const pct = Number(tier.pct) || 0;
    const min = Number(tier.min) || 0;
    const label = min <= 0
      ? t('vip_every_order') + ' ' + pct + '% ' + t('vip_pct_off')
      : fmt(min) + ' ' + t('vip_above') + ' — ' + pct + '% ' + t('vip_pct_off');
    return '<div class="vip-benefit">✓ ' + esc(label) + '</div>';
  }).join('');
  const bdayRow = '<div class="vip-benefit' + (v.birthday_bonus_used ? ' vip-used' : '') + '">🎂 ' + esc(t('vip_birthday_month')) + ' +' + (v.birthday_extra_pct || 0) + '% (' + esc(t('vip_once_only')) + ')' + (v.birthday_bonus_used ? ' — ' + esc(t('vip_birthday_used')) : '') + '</div>';
  // fix-batch-75: QR on the front (approved preview) — same payload as the
  // barcode. The big CODE 128 barcode lives in the Scan View panel below
  // the card (tap the QR or the button) for the counter laser scanner.
  const barcodePayload = vipBarcodePayload(v.vip_code, v.vip_until);
  const qrSvg = (v.is_vip && barcodePayload) ? vipQrSVG(barcodePayload) : '';
  const barcodeSvg = (v.is_vip && barcodePayload) ? vipBarcodeSVG(barcodePayload, 96) : '';
  const codeBlock = (v.is_vip && v.vip_code) ? '<div><div class="vip-lbl">MEMBER CODE</div><div class="vip-mcode">' + esc(v.vip_code) + '</div></div>' : '';
  // fix-batch-77: left sparkle moved up (58% → 38%) — on the shorter
  // card it would have sat on the MEMBER NAME label; now it floats in
  // the middle gap with clear breathing room.
  wrap.innerHTML = '<div class="vip-flip" id="vipFlip">' +
    '<div class="vip-flip-inner">' +
    '<div class="vip-face vip-front vip-card">' +
    '<span class="vip-spark" style="top:16%;left:58%;font-size:15px">✦</span>' +
    '<span class="vip-spark" style="top:38%;left:8%;font-size:11px;animation-delay:.7s">✦</span>' +
    '<span class="vip-spark" style="top:30%;left:88%;font-size:12px;animation-delay:1.3s">✦</span>' +
    '<div class="vip-front-pad">' +
    '<div class="vip-brandrow">' +
    '<div class="vip-brand">Beauty &amp; Me<small>SINCE 2013 · YANGON</small></div>' +
    '<div class="vip-member-badge">💎 VIP MEMBER</div>' +
    '</div>' +
    '<div class="vip-member">' +
    '<div class="vip-mleft">' +
    '<div class="vip-lbl">MEMBER NAME</div>' +
    '<div class="vip-mname">' + esc(state.user.name || '') + '</div>' +
    '<div class="vip-meta">' +
    codeBlock +
    '<div class="vip-mvalid">VALID UNTIL<br><b>' + esc(until) + '</b></div>' +
    '</div>' +
    (v.is_vip && daysLeft != null ? '<div><span class="vip-days">⏳ ' + esc(t('vip_valid_until')) + ' ' + daysLeft + ' ' + esc(t('vip_days_left_pill')) + '</span></div>' : '') +
    '</div>' +
    (qrSvg ? '<div class="vip-qr-chip" id="vipQrChip" role="button" tabindex="0" aria-label="' + esc(t('vip_qr_tap')) + '"><div class="vip-qrbox">' + qrSvg + '</div><span class="vip-qr-tap">TAP · SCAN</span></div>' : '') +
    '</div>' +
    (expired ? '<div class="vip-note" style="font-weight:700">' + esc(t('vip_expired')) + '</div>' : '') +
    (soon ? '<div class="vip-note" style="font-weight:700">' + esc(t('vip_expiring_soon')) + '</div>' : '') +
    (v.birthday_month && v.is_vip ? '<div class="vip-note">🎂 ' + esc(t('vip_birthday_month')) + ' +' + (v.birthday_extra_pct || 0) + '%</div>' : '') +
    '</div>' +
    '</div>' +
    '<div class="vip-face vip-back vip-card">' +
    '<span class="vip-spark" style="top:8%;right:10%;font-size:14px">✦</span>' +
    '<span class="vip-spark" style="top:82%;right:12%;font-size:11px;animation-delay:1.1s">✦</span>' +
    '<div class="vip-back-title">💎 ' + esc(t('vip_benefits_title')) + '</div>' +
    tierRows +
    bdayRow +
    '<div class="vip-benefit">✓ ' + esc(t('vip_benefit_sale')) + '</div>' +
    '<div class="vip-benefit">✓ ' + esc(t('vip_benefit_no_coupon')) + '</div>' +
    '<div class="vip-benefit">✓ ' + esc(t('vip_benefit_show_code')) + '</div>' +
    '<div class="vip-flip-hint">↩ ' + esc(t('vip_flip_back')) + '</div>' +
    '</div>' +
    '</div></div>' +
    // fix-batch-76: the flip hint lives BELOW the card now (Pyae
    // 2026-11-30) — same text, same i18n key, outside the flip container
    // so it never intercepts card or QR taps.
    '<div class="vip-flip-hint vip-flip-hint-below">👆 ' + esc(t('vip_flip_hint')) + '</div>' +
    (qrSvg ? '<button type="button" class="btn btn-outline btn-block" id="vipScanOpenBtn" style="margin-top:10px">🔍 ' + esc(t('vip_scan_view_btn')) + '</button>' : '') +
    (barcodeSvg ? '<div class="vip-scan-panel" id="vipScanPanel" hidden><div class="vip-scan-title">' + esc(t('vip_scan_view')) + '</div><div class="vip-scan-bc">' + barcodeSvg + '</div><div class="vip-scan-hint">' + esc(t('vip_scan_view_hint')) + '</div></div>' : '') +
    // fb110: customer self-sets their birthday ONCE (active VIP, no
    // birthday yet) — the one-time warning shows under the field, and
    // saving asks to confirm the date first (Pyae: a wrong entry cannot
    // be fixed by the customer). Once set, the date shows read-only.
    (v.is_vip && !v.vip_birthday ?
      '<div style="margin-top:12px"><div class="row-flex"><label class="bday-field">🎂 ' + esc(t('vip_birthday')) + ' <input type="date" id="vipSelfBday"></label>' +
      '<button type="button" class="btn btn-primary btn-sm" id="vipSelfBdaySave">' + esc(t('save')) + '</button></div>' +
      '<div style="font-size:13px;color:var(--muted);margin-top:6px">⚠️ ' + esc(t('vip_birthday_once_hint')) + '</div></div>' : '') +
    (v.is_vip && v.vip_birthday ?
      '<div style="font-size:13px;color:var(--muted);margin-top:12px">🎂 ' + esc(t('vip_birthday')) + ': ' + esc(v.vip_birthday.slice(0, 10)) + '</div>' : '');
  const flip = $('#vipFlip');
  if (flip) flip.addEventListener('click', () => flip.classList.toggle('flipped'));
  // fix-batch-75: tapping the QR (or the button) opens the big barcode
  // Scan View for the counter laser scanner — stopPropagation so the tap
  // does not flip the card.
  const scanPanel = $('#vipScanPanel');
  const toggleScanPanel = () => {
    if (!scanPanel) return;
    const willOpen = scanPanel.hidden;
    scanPanel.hidden = !willOpen;
    if (willOpen) scanPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
  const qrChip = $('#vipQrChip');
  if (qrChip) {
    qrChip.addEventListener('click', (e) => { e.stopPropagation(); toggleScanPanel(); });
    qrChip.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); toggleScanPanel(); } });
  }
  const scanBtn = $('#vipScanOpenBtn');
  if (scanBtn) scanBtn.addEventListener('click', toggleScanPanel);
  // fb110: customer birthday self-set (once only) — confirm shows the
  // chosen date + the one-time warning before anything is saved.
  const selfBdayBtn = $('#vipSelfBdaySave');
  if (selfBdayBtn) selfBdayBtn.addEventListener('click', async () => {
    const inp = $('#vipSelfBday');
    const val = inp ? inp.value.trim() : '';
    if (!val || !vipValidDateStr(val)) { toast(t('vip_invalid_date')); return; }
    if (!window.confirm(t('vip_birthday_confirm').replace('{d}', val))) return;
    try {
      await api('/vip/birthday', { method: 'POST', body: JSON.stringify({ vip_birthday: val }) });
      toast(t('saved'));
      loadVipCard();
    } catch (e) {
      const code = e.data && e.data.error;
      toast(code === 'birthday_already_set' ? t('vip_birthday_already_set') : code === 'not_vip' ? t('vip_not_vip') : t('error_load'));
    }
  });
}
async function saveAccount() {
  const msg = $('#acctEmailMsg');
  msg.hidden = true;
  const email = ($('#acctEmail').value || '').trim();
  const addrEl = $('#acctAddress');
  const address = addrEl ? (addrEl.value || '').trim() : '';
  const btn = $('#acctEmailBtn');
  btn.disabled = true;
  try {
    // Email first (same rules as before); if it fails, the address is not
    // saved either, so one tap has one clear outcome.
    const res = await api('/me/email', { method: 'POST', body: JSON.stringify({ email }), idempotent: true });
    state.user = res.user || state.user;
  } catch (e) {
    const code = e.data && e.data.error;
    msg.style.color = '';
    msg.textContent = code === 'email_registered' ? t('email_registered') : code === 'invalid_email' ? t('invalid_email') : t('error_load');
    msg.hidden = false;
    btn.disabled = false;
    return;
  }
  try {
    const res2 = await api('/me/address', { method: 'POST', body: JSON.stringify({ address }), idempotent: true });
    state.user = res2.user || state.user;
  } catch (e) {
    const code = e.data && e.data.error;
    msg.style.color = '';
    msg.textContent = code === 'invalid_address' ? t('invalid_address') : t('error_load');
    msg.hidden = false;
    btn.disabled = false;
    return;
  }
  // fix-batch-103: second phone, same one-tap flow — a failure here leaves
  // the email + address already saved, so the message names the phone only.
  try {
    const phone2 = ($('#acctPhone2') ? ($('#acctPhone2').value || '').trim() : '');
    const res3 = await api('/me/phone2', { method: 'POST', body: JSON.stringify({ phone2 }), idempotent: true });
    state.user = res3.user || state.user;
  } catch (e) {
    const code = e.data && e.data.error;
    msg.style.color = '';
    msg.textContent = code === 'phone2_registered' ? t('phone2_registered') : code === 'phone2_same_as_primary' ? t('phone2_same_as_primary') : code === 'invalid_phone' ? t('invalid_phone') : t('error_load');
    msg.hidden = false;
    btn.disabled = false;
    return;
  }
  msg.hidden = false; msg.style.color = 'var(--green)'; msg.textContent = t('saved');
  toast(t('saved'));
  btn.disabled = false;
}
async function changePassword() {
  const msg = $('#pwMsg');
  msg.hidden = true;
  const cur = $('#pwCurrent').value;
  const nw = $('#pwNew').value;
  const cf = $('#pwConfirm').value;
  if (!cur || !nw || !cf) { msg.textContent = t('fill_all'); msg.hidden = false; return; }
  if (nw !== cf) { msg.textContent = t('password_mismatch'); msg.hidden = false; return; }
  if (nw.length < 4) { msg.textContent = t('password_too_short'); msg.hidden = false; return; }
  const btn = $('#pwChangeBtn');
  btn.disabled = true;
  try {
    await api('/auth/change-password', { method: 'POST', body: JSON.stringify({ current_password: cur, new_password: nw }) });
    $('#pwCurrent').value = ''; $('#pwNew').value = ''; $('#pwConfirm').value = '';
    msg.hidden = false; msg.style.color = 'var(--green)'; msg.textContent = t('password_changed');
    toast(t('password_changed'));
  } catch (e) {
    msg.style.color = '';
    msg.textContent = (e.status === 401) ? t('wrong_password') : t('error_load');
    msg.hidden = false;
  } finally { btn.disabled = false; }
}

/* ---------------- orders ---------------- */
const ORDER_STATUSES = ['pending', 'confirmed', 'delivering', 'delivered', 'cancelled'];
function statusLabel(status) {
  return t('status_' + (ORDER_STATUSES.includes(status) ? status : 'pending'));
}
async function loadOrders() {
  const list = $('#ordersList');
  if (!state.user) {
    list.innerHTML = '<div class="empty">' + esc(t('login_needed')) + '</div>' +
      '<div class="center"><button class="btn btn-primary" type="button" id="ordersLoginBtn">' + esc(t('login')) + '</button></div>';
    $('#ordersLoginBtn').addEventListener('click', openAuth);
    return;
  }
  list.innerHTML = '<div class="loading">' + esc(t('loading')) + '</div>';
  try {
    const data = await api('/orders');
    const orders = data.orders || data.items || (Array.isArray(data) ? data : []);
    if (!orders.length) { list.innerHTML = '<div class="empty">' + esc(t('no_orders')) + '</div>'; return; }
    list.innerHTML = orders.map((o) =>
      '<button type="button" class="order-card" data-order="' + esc(String(o.id)) + '">' +
      '<span class="oc-top"><span>' + esc(o.id) + '</span><span class="status-pill">' + esc(statusLabel(o.status)) + '</span></span>' +
      '<div class="oc-meta">' + esc(fmtDate(o.created_at)) + ' • ' + esc(t('total')) + ': ' + fmt(o.total) + '</div>' +
      (o.delivery_note ? '<div class="oc-meta">' + esc(o.delivery_note) + '</div>' : '') +
      '</button>').join('');
    $$('[data-order]', list).forEach((b) => b.addEventListener('click', () => openOrderDetail(b.dataset.order)));
  } catch (e) {
    list.innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>';
  }
}
async function openOrderDetail(id) {
  openOverlay('#orderOverlay', '#orderModal');
  $('#orderBody').innerHTML = '<div class="loading">' + esc(t('loading')) + '</div>';
  try {
    const data = await api('/orders/' + encodeURIComponent(id));
    const o = data.order || data;
    const items = o.items || [];
    const c = o.customer || {};
    // fix-batch-75: VIP scan code on the voucher — the member's own
    // VIPxxx-DDMMYY code, so staff can copy it into the POS voucher.
    // Shown only when this order used a VIP discount or the buyer is
    // currently a VIP member; everyone else sees nothing extra.
    let vipScan = null;
    try {
      const vipRec = await api('/vip');
      const scan = vipBarcodePayload(vipRec && vipRec.vip_code, vipRec && vipRec.vip_until);
      if (scan && ((o.vip_discount || 0) > 0 || (vipRec && vipRec.is_vip))) vipScan = scan;
    } catch (e) { vipScan = null; }
    $('#orderBody').innerHTML =
      '<div class="line"><span>' + esc(t('order_id')) + '</span><strong>' + esc(o.id) + '</strong></div>' +
      (o.created_by_admin ? '<div style="margin:6px 0"><span class="status-pill">' + esc(t('admin_created')) + '</span></div>' : '') +
      '<div class="line"><span>' + esc(t('status')) + '</span><span class="status-pill">' + esc(statusLabel(o.status)) + '</span></div>' +
      (vipScan ? '<div class="line"><span>' + esc(t('vip_scan_code')) + '</span><span><strong>' + esc(vipScan) + '</strong> <button type="button" class="copy-btn" data-copy="' + esc(vipScan) + '">' + esc(t('copy')) + '</button></span></div>' : '') +
      '<div class="line"><span>' + esc(t('date')) + '</span><span>' + esc(fmtDate(o.created_at)) + '</span></div>' +
      ((c.name || c.phone || c.address) ?
        '<hr>' +
        (c.name ? '<div class="line"><span>' + esc(t('name')) + '</span><strong>' + esc(c.name) + '</strong></div>' : '') +
        (c.phone ? '<div class="line"><span>' + esc(t('phone')) + '</span><span>' + esc(c.phone) + '</span></div>' : '') +
        (c.address ? '<div class="line"><span>' + esc(t('address')) + '</span><span>' + esc(c.address) + '</span></div>' : '') : '') +
      // fix-batch-79 item 3: the customer's own note, highlighted.
      (o.note ? '<div class="order-note"><div class="order-note-label">' + esc(t('order_note')) + '</div>' + esc(o.note) + '</div>' : '') +
      // fix-batch-87 (1): the admin's remark on this order — the customer
      // reads it here (and the admin writes it in the Manage detail).
      (o.admin_note ? '<div class="order-note"><div class="order-note-label">' + esc(t('admin_note')) + '</div>' + esc(o.admin_note) + '</div>' : '') +
      (o.delivery && o.delivery.method ? '<div class="line"><span>' + esc(t('delivery')) + '</span><strong>' + esc(deliveryLabel(o.delivery.method)) + '</strong></div>' : '') +
      '<hr>' +
      items.map((it) => {
        const lineTotal = it.line_total != null ? it.line_total : (it.unit_price != null ? it.unit_price : (it.price || 0)) * (it.qty || 1);
        const splitNote = orderLineSplitNote(it); // fb117
        return '<div class="line"><span>' + esc(it.product_name || it.name || it.product_id) + (it.option_label ? ' (' + esc(it.option_label) + ')' : '') + ' × ' + (it.qty || 1) + (splitNote ? '<br><span class="cart-split">' + esc(splitNote) + '</span>' : '') + '</span><span>' + fmt(lineTotal) + '</span></div>';
      }).join('') +
      '<hr>' +
      '<div class="line"><span>' + esc(t('subtotal')) + '</span><span>' + fmt(o.subtotal) + '</span></div>' +
      ((o.vip_discount || 0) > 0 ? '<div class="line"><span>' + esc(t('vip_discount')) + (o.vip_pct ? ' ' + o.vip_pct + '%' : '') + '</span><span>−' + fmt(o.vip_discount) + '</span></div>' : '') +
      (o.discount ? '<div class="line"><span>' + esc(t('discount')) + '</span><span>−' + fmt(o.discount) + '</span></div>' : '') +
      ((o.checkin_discount || 0) > 0 ? '<div class="line"><span>' + esc(t('checkin_discount')) + '</span><span>−' + fmt(o.checkin_discount) + '</span></div>' : '') +
      ((o.promo_discount || 0) > 0 ? '<div class="line"><span>' + esc(t('promo_discount')) + (o.promo_pct ? ' ' + o.promo_pct + '%' : '') + '</span><span>−' + fmt(o.promo_discount) + '</span></div>' : '') +
      ((o.revlon_discount || 0) > 0 ? '<div class="line"><span>' + esc(t('revlon_discount')) + '</span><span>−' + fmt(o.revlon_discount) + '</span></div>' : '') +
      ((o.mega_sale_discount || 0) > 0 ? '<div class="line"><span>' + esc(t('mega_sale_discount')) + (o.mega_sale_pct ? ' ' + o.mega_sale_pct + '%' : '') + '</span><span>−' + fmt(o.mega_sale_discount) + '</span></div>' : '') +
      '<div class="line"><strong>' + esc(t('total')) + '</strong><strong>' + fmt(o.total) + '</strong></div>' +
      '<div class="delivery-line">' + esc(o.delivery_note || (o.delivery_fee != null && o.delivery_fee > 0 ? t('delivery_fee') + ' ' + fmt(o.delivery_fee) + ' — ' + t('pay_on_delivery') : '')) + '</div>' +
      // fix-batch-87 (2): the transfer screenshot — uploaded at checkout,
      // or attached later by the admin. Fetched from the customer
      // screenshot endpoint (ownership-checked), never inlined.
      (o.has_screenshot ? '<hr><div style="font-weight:700;margin-bottom:8px">' + esc(t('screenshot')) + '</div><div id="custShots"></div>' : '');
    if (o.has_screenshot) loadCustomerScreenshot(o.id, o.screenshot_count || 1);
  } catch (e) {
    $('#orderBody').innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>';
  }
}

/* ---------------- manage ---------------- */
// Payments and App link are OWNER-ONLY — managers must not
// see them (a wrong payment account or API key there breaks the whole shop).
// fix-batch-80 item 1: VIP and Devices are owner-only too — managers must
// not grant VIP or see staff push devices. (The VIP tab and the Devices
// tab are hidden for managers, and the server enforces it as well.)
// fix-batch-104: WooCommerce tab removed — the old-site import is superseded
// (products came via POS sync, photos migrated, customers clean-start).
const OWNER_TABS = ['payments', 'applink', 'activity', 'vip', 'devices', 'aichat']; // fb129: AI chat settings owner-only
function loadManage(tab) {
  const isOwner = state.user && (state.user.is_owner || state.user.phone === '095117366');
  const isManager = !!(state.user && state.user.is_manager);
  const isStaff = !!(state.user && state.user.is_sale_staff);
  $$('#manageTabs .tab').forEach((b) => {
    const mtab = b.dataset.mtab;
    let show = true;
    if (!isOwner && OWNER_TABS.indexOf(mtab) !== -1) show = false;
    // Sale staff see ONLY the Orders tab — nothing else in Manage.
    if (isStaff && !isManager && mtab !== 'orders') show = false;
    b.style.display = show ? '' : 'none';
  });
  if (!isOwner && OWNER_TABS.indexOf(tab) !== -1) tab = 'dashboard';
  if (isStaff && !isManager && tab !== 'orders') tab = 'orders';
  state.manageTab = tab;
  $$('#manageTabs .tab').forEach((b) => b.classList.toggle('active', b.dataset.mtab === tab));
  const body = $('#manageBody');
  if (!state.user || (!state.user.is_manager && !state.user.is_sale_staff)) {
    body.innerHTML = '<div class="error-box">' + esc(t('manage_no_access')) + '</div>';
    return;
  }
  if (tab === 'dashboard') renderManageDashboard(body);
  else if (tab === 'orders') renderManageOrders(body);
  else if (tab === 'users') renderManageUsers(body);
  else if (tab === 'catalog') renderManageCatalog(body);
  else if (tab === 'coupons') renderManageCoupons(body);
  else if (tab === 'vip') renderManageVip(body);
  else if (tab === 'banner') renderManageBanner(body);
  else if (tab === 'payments') renderManagePayments(body);
  else if (tab === 'applink') renderManageAppLinks(body);
  else if (tab === 'activity') renderManageActivity(body);
  else if (tab === 'devices') renderManageDevices(body);
  else if (tab === 'aichat') renderManageAiChat(body);
}
/* ---------------- manage: orders ---------------- */
let mgOrders = { q: '', status: '', offset: 0, items: [] };
async function renderManageOrders(body) {
  // One-time test-orders cleanup (fix-batch-70): owner only — managers
  // and sale staff never see the card (the server also refuses them).
  const isOwner = state.user && (state.user.is_owner || state.user.phone === '095117366');
  // fix-batch-85: manual order — owner/manager only (sale staff see the
  // Orders tab but never this button; the server enforces it too).
  const isManager = !!(state.user && state.user.is_manager);
  body.innerHTML =
    '<div class="mg-card"><div class="row-flex">' +
    '<input id="mgOrderSearch" type="search" placeholder="' + esc(t('search_orders')) + '" style="flex:1;padding:10px 12px;border:1.5px solid var(--line);border-radius:10px;min-width:160px">' +
    '<select id="mgOrderStatus" style="padding:10px 12px;border:1.5px solid var(--line);border-radius:10px">' +
    '<option value="">' + esc(t('all_statuses')) + '</option>' +
    ORDER_STATUSES.map((s) => '<option value="' + s + '">' + esc(statusLabel(s)) + '</option>').join('') +
    '</select>' +
    '<button class="btn btn-primary" type="button" id="mgOrderSearchBtn">' + esc(t('search_btn')) + '</button>' +
    '</div>' +
    (isManager ? '<div style="margin-top:10px"><button class="btn btn-primary" type="button" id="mgNewOrderBtn">+ ' + esc(t('new_order')) + '</button></div>' : '') +
    '<div id="mgOrderWrap" style="margin-top:12px"></div>' +
    '<div class="center" style="margin-top:12px"><button class="btn btn-outline" type="button" id="mgOrderMoreBtn">' + esc(t('more')) + '</button></div></div>' +
    (isOwner ?
      '<div class="mg-card" id="mgCleanupCard" style="margin-top:12px;border:1.5px solid #C0392B">' +
      '<div style="font-weight:700;color:#C0392B">' + esc(t('cleanup_orders_btn')) + '</div>' +
      '<div class="muted" style="margin:6px 0">' + esc(t('cleanup_orders_hint')) + '</div>' +
      '<div id="mgCleanupPreview" class="muted">' + esc(t('loading')) + '</div>' +
      '<button class="btn btn-danger" type="button" id="mgCleanupBtn" style="margin-top:8px" disabled>' + esc(t('cleanup_orders_btn')) + '</button>' +
      '<div id="mgCleanupMsg" class="muted" style="margin-top:8px"></div></div>' : '');
  mgOrders = { q: '', status: '', offset: 0, items: [] };
  const doSearch = () => {
    mgOrders.q = $('#mgOrderSearch').value.trim();
    mgOrders.status = $('#mgOrderStatus').value;
    mgOrders.offset = 0; mgOrders.items = [];
    loadMgOrders(true);
  };
  $('#mgOrderSearchBtn').addEventListener('click', doSearch);
  $('#mgOrderSearch').addEventListener('keydown', (e) => { if (e.key === 'Enter') doSearch(); });
  $('#mgOrderStatus').addEventListener('change', doSearch);
  $('#mgOrderMoreBtn').addEventListener('click', () => loadMgOrders(false));
  loadMgOrders(true);
  const newOrderBtn = $('#mgNewOrderBtn');
  if (newOrderBtn) newOrderBtn.addEventListener('click', () => { mgManualReset(); renderManualOrder(body); });
  if (isOwner) loadCleanupPreview();
}
// One-time test-orders cleanup (fix-batch-70): the preview (count + total)
// comes from the server so the owner sees exactly what will be deleted.
// Cancelling the confirm leaves everything untouched and the button stays.
// After a confirmed wipe the card removes itself; the server also refuses
// a second wipe, so the button can never come back.
let mgCleanupPreview = null;
async function loadCleanupPreview() {
  const card = $('#mgCleanupCard');
  if (!card) return;
  try {
    const p = await api('/manage/orders/cleanup-preview');
    if (p.already_cleaned) { card.remove(); return; }
    mgCleanupPreview = p;
    $('#mgCleanupPreview').textContent = t('cleanup_orders_now') + ': ' + p.count + ' • ' + fmt(p.total);
    const btn = $('#mgCleanupBtn');
    btn.disabled = false;
    btn.addEventListener('click', async () => {
      const prev = mgCleanupPreview;
      if (!prev) return;
      if (!window.confirm(prev.count + ' orders — ' + fmt(prev.total) + '\n' + t('cleanup_orders_confirm'))) return;
      $('#mgCleanupMsg').textContent = t('loading');
      try {
        const r = await api('/manage/orders/cleanup', { method: 'POST', body: JSON.stringify({ confirm: true }) });
        $('#mgCleanupMsg').textContent = t('cleanup_orders_done') + ' — ' + r.deleted_orders;
        card.remove();
        loadMgOrders(true);
      } catch (e) { $('#mgCleanupMsg').textContent = t('error_load') + (e && e.message ? ' (' + e.message + ')' : ''); }
    });
  } catch (e) { card.remove(); }
}
async function loadMgOrders(reset) {
  const wrap = $('#mgOrderWrap');
  if (!wrap) return;
  if (reset) { mgOrders.offset = 0; mgOrders.items = []; wrap.innerHTML = '<div class="loading">' + esc(t('loading')) + '</div>'; }
  const params = new URLSearchParams({ limit: String(PAGE), offset: String(mgOrders.offset) });
  if (mgOrders.q) params.set('q', mgOrders.q);
  if (mgOrders.status) params.set('status', mgOrders.status);
  try {
    const data = await api('/manage/orders?' + params.toString());
    const items = data.orders || [];
    if (reset) mgOrders.items = items; else mgOrders.items = mgOrders.items.concat(items);
    mgOrders.offset += items.length;
    const moreBtn = $('#mgOrderMoreBtn');
    if (moreBtn) moreBtn.style.display = (data.total != null && mgOrders.offset < data.total) ? '' : 'none';
    if (!mgOrders.items.length) { wrap.innerHTML = '<div class="empty">' + esc(t('no_orders')) + '</div>'; return; }
    wrap.innerHTML = mgOrders.items.map((o) =>
      '<button type="button" class="order-card" data-mgorder="' + esc(String(o.id)) + '">' +
      '<span class="oc-top"><span>' + esc(o.id) + '</span><span class="status-pill">' + esc(statusLabel(o.status)) + '</span></span>' +
      '<div class="oc-meta">' + esc(fmtDate(o.created_at)) + ' • ' + esc((o.customer && o.customer.name) || '') + ' • ' + esc((o.customer && o.customer.phone) || '') + '</div>' +
      '<div class="oc-meta">' + esc(t('total')) + ': ' + fmt(o.total) + (o.payment && o.payment.method ? ' • ' + esc(t(o.payment.method)) : '') + (o.has_screenshot ? ' • ' + esc(t('screenshot')) : '') + ' • ' + (o.pos_voucher ? 'POS ' + esc(o.pos_voucher) : esc(t('pos_voucher_missing'))) + (o.created_by_admin ? ' • ' + esc(t('admin_created')) : '') + '</div>' +
      // fix-batch-79 item 3: flag orders with a customer note in the list,
      // so the voucher cutter spots them before opening the detail.
      (o.note ? '<div class="oc-meta">📝 ' + esc(t('order_note_has')) + '</div>' : '') +
      '</button>').join('');
    $$('[data-mgorder]', wrap).forEach((b) => b.addEventListener('click', () => openAdminOrder(b.dataset.mgorder)));
  } catch (e) {
    wrap.innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>';
  }
}
/* ---------------- manage: manual order (fix-batch-85) ---------------- */
// Admin (owner/manager only) creates an order/voucher under a customer's
// name — a Messenger/phone order, or a walk-in at the shop. 4 steps:
// customer → products → delivery + payment → review → voucher.
// New-customer path: phone + name creates the account on the spot; the
// server returns a one-time temp password, shown ONCE on the success
// screen (never stored, never logged). Totals always come from the server
// preview endpoint — the client never computes the VIP discount itself.
let mgManual = null;
function mgManualReset() {
  mgManual = {
    step: 1,
    customer: null,      // {name, phone, is_vip, vipActive, vip_code, address}
    isNew: false,
    items: [],           // {product_id, product_name, option_label, qty, unit_price}
    delivery: 'yangon_inner',
    address: '',
    payment: 'cod',
    transferStatus: 'pending',
    screenshots: [],     // fb128: optional, up to MAX_SCREENSHOTS
    note: '',
    preview: null,       // {subtotal, vip_discount, vip_pct, total, delivery_fee}
    created: null,       // {order, new_customer, temp_password}
  };
}
function mgManualSteps() {
  const steps = [t('mo_step_customer'), t('mo_step_products'), t('mo_step_delivery'), t('mo_step_review')];
  return '<div class="mo-steps">' + steps.map((s, i) =>
    '<div class="mo-step' + (mgManual.step === i + 1 ? ' on' : (mgManual.step > i + 1 ? ' done' : '')) + '">' + esc(s) + '</div>').join('') + '</div>';
}
function mgManualSubtotal() {
  return mgManual.items.reduce((a, i) => a + i.unit_price * i.qty, 0);
}
// fb128: manual-order screenshot picker — same thumbnails as checkout,
// but the add button shows from the start (attaching is optional here).
function paintMoShots() {
  const box = $('#moShotThumbs');
  if (!box || !mgManual) return;
  const shots = mgManual.screenshots;
  box.innerHTML = shots.map((src, i) => shotThumbHtml(src, i, 'data-mo-shot-remove')).join('') +
    (shots.length < MAX_SCREENSHOTS
      ? '<label class="shot-add" for="moShotInput">' + esc(shots.length ? t('shot_add_more') : '+ ' + t('upload_screenshot')) + '</label>' : '');
  $$('[data-mo-shot-remove]', box).forEach((b) => b.addEventListener('click', () => {
    mgManual.screenshots.splice(Number(b.dataset.moShotRemove), 1);
    paintMoShots();
  }));
}
// Server-side totals (VIP discount included) — compute-only, so it is
// safe to retry after a wake-up timeout (fix-batch-83 pattern).
async function mgManualRefreshPreview() {
  const m = mgManual;
  if (!m.customer || !m.items.length) { m.preview = null; return; }
  try {
    m.preview = await api('/manage/orders/preview', { method: 'POST', body: JSON.stringify({
      customer_phone: m.customer.phone,
      items: m.items.map((i) => ({ product_id: i.product_id, option_label: i.option_label, qty: i.qty })),
      delivery_method: m.delivery,
    }), idempotent: true });
  } catch (e) { m.preview = null; }
}
function mgManualPickRender() {
  const box = $('#moPicked');
  if (!box) return;
  const m = mgManual;
  if (!m.items.length) {
    box.innerHTML = '<div class="empty">' + esc(t('mo_no_items')) + '</div>';
  } else {
    box.innerHTML = m.items.map((it, idx) =>
      '<div class="mo-prod"><div class="mo-prod-info"><div class="mo-prod-name">' + esc(it.product_name) + (it.option_label ? ' (' + esc(it.option_label) + ')' : '') + '</div>' +
      '<div class="mo-prod-meta">' + fmt(it.unit_price) + ' × ' + it.qty + ' = ' + fmt(it.unit_price * it.qty) + '</div></div>' +
      '<div class="mo-qty"><button type="button" data-mo-act="dec" data-mo-idx="' + idx + '">−</button><span>' + it.qty + '</span><button type="button" data-mo-act="inc" data-mo-idx="' + idx + '">+</button>' +
      '<button type="button" class="btn btn-outline" data-mo-act="del" data-mo-idx="' + idx + '" style="padding:4px 8px">×</button></div></div>').join('');
    $$('#moPicked [data-mo-act]').forEach((b) => b.addEventListener('click', () => {
      const idx = Number(b.dataset.moIdx);
      const act = b.dataset.moAct;
      if (act === 'inc') mgManual.items[idx].qty = Math.min(99, mgManual.items[idx].qty + 1);
      else if (act === 'dec') { mgManual.items[idx].qty -= 1; if (mgManual.items[idx].qty <= 0) mgManual.items.splice(idx, 1); }
      else mgManual.items.splice(idx, 1);
      mgManual.preview = null;
      mgManualPickRender();
    }));
  }
  const total = $('#moPickedTotal');
  if (total) total.textContent = fmt(mgManualSubtotal());
  const next = $('#moNextBtn');
  if (next) next.disabled = !mgManual.items.length;
}
async function renderManualOrder(body) {
  if (!mgManual) mgManualReset();
  const m = mgManual;
  let inner = '<button class="btn btn-outline" type="button" id="moBackBtn">← ' + esc(t('mo_back_orders')) + '</button>' + mgManualSteps();
  if (m.created) {
    const o = m.created.order;
    inner += '<div class="mg-card" style="text-align:center">' +
      '<div style="font-size:26px">✅</div>' +
      '<div style="font-weight:700;font-size:18px">' + esc(t('mo_created')) + '</div>' +
      '<div class="mo-big" style="margin:10px 0 4px">' + esc(o.id) + '</div>' +
      '<div class="muted">' + esc(t('total')) + ': ' + fmt(o.total) + '</div>' +
      '<div style="margin-top:6px"><button type="button" class="copy-btn" data-mo-copy="' + esc(o.id) + '">' + esc(t('copy')) + '</button></div>' +
      (m.created.new_customer && m.created.temp_password ?
        '<div class="mo-temp"><div style="font-weight:700">' + esc(t('mo_temp_password')) + '</div>' +
        '<div class="mo-big">' + esc(m.created.temp_password) + '</div>' +
        '<div><button type="button" class="copy-btn" data-mo-copy="' + esc(m.created.temp_password) + '">' + esc(t('copy')) + '</button></div>' +
        '<div class="muted" style="margin-top:6px">' + esc(t('mo_temp_hint')) + '</div></div>' : '') +
      '<div class="muted" style="margin-top:10px">' + esc(m.customer.name) + ' • ' + esc(m.customer.phone) + '</div>' +
      '<div class="muted">' + esc(t('mo_in_my_orders')) + '</div>' +
      '<div class="row-flex" style="margin-top:14px"><button class="btn btn-outline" type="button" id="moAgainBtn" style="flex:1">' + esc(t('mo_another')) + '</button>' +
      '<button class="btn btn-primary" type="button" id="moDoneBtn" style="flex:1">' + esc(t('mo_back_orders')) + '</button></div></div>';
    body.innerHTML = inner;
    $('#moBackBtn').addEventListener('click', () => loadManage('orders'));
    $$('[data-mo-copy]', body).forEach((b) => b.addEventListener('click', () => {
      const val = b.dataset.moCopy;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(val).then(() => toast(t('copied'))).catch(() => toast(val));
      else toast(val);
    }));
    $('#moAgainBtn').addEventListener('click', () => { mgManualReset(); renderManualOrder(body); });
    $('#moDoneBtn').addEventListener('click', () => loadManage('orders'));
    return;
  }
  if (m.step === 1) {
    inner += '<div class="mg-card"><h3 style="margin:0 0 4px">' + esc(t('mo_step_customer')) + '</h3>' +
      '<div class="muted" style="margin-bottom:10px">' + esc(t('mo_search_hint')) + '</div>' +
      '<div class="row-flex"><input id="moCustSearch" type="search" placeholder="' + esc(t('mo_search_customer')) + '" style="flex:1;padding:10px 12px;border:1.5px solid var(--line);border-radius:10px;min-width:160px">' +
      '<button class="btn btn-primary" type="button" id="moCustSearchBtn">' + esc(t('search_btn')) + '</button></div>' +
      '<div id="moCustResults" style="margin-top:12px"></div>' +
      '<div id="moNewCust" style="margin-top:12px"></div>' +
      '<div style="margin-top:10px"><button class="btn btn-outline" type="button" id="moShowNewBtn">+ ' + esc(t('mo_new_customer')) + '</button></div></div>' +
      '<div style="margin-top:12px"><button class="btn btn-primary btn-block" type="button" id="moNextBtn" disabled>' + esc(t('mo_next')) + '</button></div>';
    body.innerHTML = inner;
    $('#moBackBtn').addEventListener('click', () => loadManage('orders'));
    const doSearch = () => {
      const q = $('#moCustSearch').value.trim();
      if (!q) return;
      mgManualSearchCustomer(q);
    };
    $('#moCustSearchBtn').addEventListener('click', doSearch);
    $('#moCustSearch').addEventListener('keydown', (e) => { if (e.key === 'Enter') doSearch(); });
    $('#moShowNewBtn').addEventListener('click', () => mgManualShowNewCustomer($('#moCustSearch').value.trim()));
    $('#moNextBtn').addEventListener('click', () => { mgManual.step = 2; renderManualOrder(body); });
    return;
  }
  if (m.step === 2) {
    inner += '<div class="mg-card"><h3 style="margin:0 0 4px">' + esc(t('mo_step_products')) + '</h3>' +
      '<div class="muted" style="margin-bottom:10px">' + esc(m.customer.name) + ' • ' + esc(m.customer.phone) + (m.customer.vipActive ? ' • ' + esc(t('mo_vip_member')) : '') + '</div>' +
      '<div class="row-flex"><input id="moProdSearch" type="search" placeholder="' + esc(t('mo_search_products')) + '" style="flex:1;padding:10px 12px;border:1.5px solid var(--line);border-radius:10px;min-width:160px">' +
      '<button class="btn btn-primary" type="button" id="moProdSearchBtn">' + esc(t('search_btn')) + '</button></div>' +
      '<div id="moProdResults" style="margin-top:12px"></div></div>' +
      '<div class="mg-card" style="margin-top:12px"><div style="font-weight:700;margin-bottom:8px">' + esc(t('mo_added_items')) + '</div>' +
      '<div id="moPicked"></div>' +
      '<div class="line"><span>' + esc(t('subtotal')) + '</span><span id="moPickedTotal">' + fmt(mgManualSubtotal()) + '</span></div></div>' +
      '<div class="row-flex" style="margin-top:12px"><button class="btn btn-outline" type="button" id="moPrevBtn">' + esc(t('mo_back')) + '</button>' +
      '<button class="btn btn-primary" type="button" id="moNextBtn" style="flex:1"' + (m.items.length ? '' : ' disabled') + '>' + esc(t('mo_next')) + '</button></div>';
    body.innerHTML = inner;
    $('#moBackBtn').addEventListener('click', () => loadManage('orders'));
    mgManualPickRender();
    let prodTimer = null;
    const doProdSearch = () => {
      const q = $('#moProdSearch').value.trim();
      if (!q) return;
      mgManualSearchProducts(q);
    };
    $('#moProdSearchBtn').addEventListener('click', doProdSearch);
    $('#moProdSearch').addEventListener('keydown', (e) => { if (e.key === 'Enter') doProdSearch(); });
    $('#moProdSearch').addEventListener('input', () => {
      clearTimeout(prodTimer);
      prodTimer = setTimeout(doProdSearch, 400);
    });
    $('#moPrevBtn').addEventListener('click', () => { mgManual.step = 1; renderManualOrder(body); });
    $('#moNextBtn').addEventListener('click', () => { mgManual.step = 3; renderManualOrder(body); });
    return;
  }
  if (m.step === 3) {
    inner += '<div class="mg-card"><h3 style="margin:0 0 8px">' + esc(t('delivery')) + '</h3>' +
      Object.keys(DELIVERY).map((k) =>
        '<label class="radio-line"><input type="radio" name="moDelivery" value="' + k + '"' + (k === m.delivery ? ' checked' : '') + '>' +
        '<span><span class="rl-title">' + esc(t('delivery_' + (k === 'yangon_inner' ? 'inner' : k === 'yangon_outer' ? 'outer' : k === 'outside_yangon' ? 'outside' : 'pickup'))) + '</span><br>' +
        '<span class="rl-note">' + esc(t(DELIVERY[k].noteKey)) + '</span></span></label>').join('') +
      '<div class="field"><label>' + esc(t('address')) + ' <span class="req">*</span></label><textarea id="moAddress" rows="2">' + esc(m.address) + '</textarea></div>' +
      '<div class="field"><label>' + esc(t('order_note')) + '</label><textarea id="moNote" rows="2" maxlength="200" placeholder="' + esc(t('order_note_placeholder')) + '">' + esc(m.note) + '</textarea></div></div>' +
      '<div class="mg-card" style="margin-top:12px"><h3 style="margin:0 0 8px">' + esc(t('payment')) + '</h3>' +
      '<label class="radio-line"><input type="radio" name="moPayment" value="cod"' + (m.payment === 'cod' ? ' checked' : '') + '><span><span class="rl-title">' + esc(t('cod')) + '</span></span></label>' +
      '<label class="radio-line"><input type="radio" name="moPayment" value="transfer"' + (m.payment === 'transfer' ? ' checked' : '') + '><span><span class="rl-title">' + esc(t('transfer')) + '</span></span></label>' +
      '<label class="radio-line"><input type="radio" name="moPayment" value="in_store"' + (m.payment === 'in_store' ? ' checked' : '') + '><span><span class="rl-title">' + esc(t('in_store')) + '</span></span></label>' +
      '<div id="moTransferBox"' + (m.payment === 'transfer' ? '' : ' hidden') + '>' +
      '<div class="muted" style="margin:8px 0">' + esc(t('mo_transfer_hint')) + '</div>' +
      '<label class="radio-line"><input type="radio" name="moTransferStatus" value="paid"' + (m.transferStatus === 'paid' ? ' checked' : '') + '><span><span class="rl-title">' + esc(t('mo_transfer_paid')) + '</span></span></label>' +
      '<label class="radio-line"><input type="radio" name="moTransferStatus" value="pending"' + (m.transferStatus === 'pending' ? ' checked' : '') + '><span><span class="rl-title">' + esc(t('mo_transfer_pending')) + '</span></span></label>' +
      // fb128: optional screenshots for the record (never required here).
      '<div class="field" style="margin-top:10px"><label>' + esc(t('upload_screenshot')) + '</label>' +
      '<div id="moShotThumbs" class="shot-thumbs"></div>' +
      '<input id="moShotInput" class="shot-input" type="file" accept="image/*">' +
      '<div class="shot-hint">' + esc(t('shot_hint_max')) + '</div></div></div></div>' +
      '<div id="moStep3Err" class="error-text" hidden></div>' +
      '<div class="row-flex" style="margin-top:12px"><button class="btn btn-outline" type="button" id="moPrevBtn">' + esc(t('mo_back')) + '</button>' +
      '<button class="btn btn-primary" type="button" id="moNextBtn" style="flex:1">' + esc(t('mo_next')) + '</button></div>';
    body.innerHTML = inner;
    $('#moBackBtn').addEventListener('click', () => loadManage('orders'));
    $$('input[name="moPayment"]', body).forEach((r) => r.addEventListener('change', () => {
      mgManual.payment = r.value;
      if (r.value !== 'transfer') mgManual.screenshots = [];
      const box = $('#moTransferBox');
      if (box) box.hidden = r.value !== 'transfer';
      paintMoShots();
    }));
    paintMoShots();
    const moShotInput = $('#moShotInput');
    if (moShotInput) moShotInput.addEventListener('change', async (ev) => {
      const file = ev.target.files && ev.target.files[0];
      ev.target.value = '';
      if (!file || mgManual.screenshots.length >= MAX_SCREENSHOTS) return;
      if (!file.type || file.type.indexOf('image/') !== 0) { toast(t('screenshot')); return; }
      const dataUrl = await screenshotFileToDataUrl(file);
      if (mgManual.screenshots.length < MAX_SCREENSHOTS) mgManual.screenshots.push(dataUrl);
      paintMoShots();
    });
    $$('input[name="moTransferStatus"]', body).forEach((r) => r.addEventListener('change', () => { mgManual.transferStatus = r.value; }));
    $$('input[name="moDelivery"]', body).forEach((r) => r.addEventListener('change', () => { mgManual.delivery = r.value; }));
    $('#moPrevBtn').addEventListener('click', () => {
      mgManual.address = $('#moAddress').value.trim();
      mgManual.note = $('#moNote').value.trim();
      mgManual.step = 2; renderManualOrder(body);
    });
    $('#moNextBtn').addEventListener('click', async () => {
      const btn = $('#moNextBtn');
      const err = $('#moStep3Err');
      const addr = $('#moAddress').value.trim();
      const delivery = ($('input[name="moDelivery"]:checked') || {}).value || mgManual.delivery;
      mgManual.delivery = delivery;
      mgManual.address = addr;
      mgManual.note = $('#moNote').value.trim();
      if (delivery !== 'pickup' && !addr) {
        err.hidden = false; err.textContent = t('mo_address_required'); return;
      }
      btn.disabled = true; btn.textContent = t('loading');
      await mgManualRefreshPreview();
      mgManual.step = 4; renderManualOrder(body);
    });
    return;
  }
  // Step 4 — review. Totals come from the server preview (never computed
  // client-side for the VIP discount); the create call re-computes them.
  const p = m.preview;
  const subtotal = p ? p.subtotal : mgManualSubtotal();
  const vipDiscount = p ? p.vip_discount : 0;
  const total = p ? p.total : subtotal;
  inner += '<div class="mg-card"><h3 style="margin:0 0 8px">' + esc(t('mo_step_review')) + '</h3>' +
    '<div class="line"><span>' + esc(t('name')) + '</span><strong>' + esc(m.customer.name) + '</strong></div>' +
    '<div class="line"><span>' + esc(t('phone')) + '</span><span>' + esc(m.customer.phone) + '</span></div>' +
    (m.customer.vipActive ? '<div class="line"><span>VIP</span><span>' + esc(t('mo_vip_member')) + '</span></div>' : '') +
    '<hr>' +
    // fb117: render from the server preview's allocated lines when
    // present — their line_total already blends discounted + full-price
    // units, and the split note explains the mix.
    ((p && p.items && p.items.length) ? p.items : m.items).map((it) => {
      const lineTotal = it.line_total != null ? it.line_total : it.unit_price * it.qty;
      const splitNote = orderLineSplitNote(it);
      return '<div class="line"><span>' + esc(it.product_name) + (it.option_label ? ' (' + esc(it.option_label) + ')' : '') + ' × ' + it.qty + (splitNote ? '<br><span class="cart-split">' + esc(splitNote) + '</span>' : '') + '</span><span>' + fmt(lineTotal) + '</span></div>';
    }).join('') +
    '<hr>' +
    '<div class="line"><span>' + esc(t('subtotal')) + '</span><span>' + fmt(subtotal) + '</span></div>' +
    (vipDiscount > 0 ? '<div class="line"><span>' + esc(t('vip_discount')) + (p && p.vip_pct ? ' ' + p.vip_pct + '%' : '') + '</span><span>−' + fmt(vipDiscount) + '</span></div>' : '') +
    (p && (p.promo_discount || 0) > 0 ? '<div class="line"><span>' + esc(t('promo_discount')) + (p.promo_pct ? ' ' + p.promo_pct + '%' : '') + '</span><span>−' + fmt(p.promo_discount) + '</span></div>' : '') +
    (p && (p.revlon_discount || 0) > 0 ? '<div class="line"><span>' + esc(t('revlon_discount')) + '</span><span>−' + fmt(p.revlon_discount) + '</span></div>' : '') +
    (p && (p.mega_sale_discount || 0) > 0 ? '<div class="line"><span>' + esc(t('mega_sale_discount')) + (p.mega_sale_pct ? ' ' + p.mega_sale_pct + '%' : '') + '</span><span>−' + fmt(p.mega_sale_discount) + '</span></div>' : '') +
    '<div class="line"><strong>' + esc(t('total')) + '</strong><strong>' + fmt(total) + '</strong></div>' +
    '<div class="delivery-line">' + esc(deliveryLabel(m.delivery)) + ' — ' + esc(t(DELIVERY[m.delivery].noteKey)) + '</div>' +
    '<div class="line"><span>' + esc(t('payment')) + '</span><span>' + esc(t(m.payment)) + (m.payment === 'transfer' ? ' — ' + esc(t(m.transferStatus === 'paid' ? 'mo_transfer_paid' : 'mo_transfer_pending')) : '') + '</span></div>' +
    (m.payment === 'transfer' && m.screenshots.length ? '<div class="line"><span>' + esc(t('screenshot')) + '</span><span>' + m.screenshots.length + '</span></div>' : '') +
    (m.note ? '<div class="order-note"><div class="order-note-label">' + esc(t('order_note')) + '</div>' + esc(m.note) + '</div>' : '') +
    '</div>' +
    '<div id="moCreateErr" class="error-text" hidden></div>' +
    '<div class="row-flex" style="margin-top:12px"><button class="btn btn-outline" type="button" id="moPrevBtn">' + esc(t('mo_back')) + '</button>' +
    '<button class="btn btn-primary" type="button" id="moCreateBtn" style="flex:1">' + esc(t('mo_create_voucher')) + '</button></div>';
  body.innerHTML = inner;
  $('#moBackBtn').addEventListener('click', () => loadManage('orders'));
  $('#moPrevBtn').addEventListener('click', () => { mgManual.step = 3; renderManualOrder(body); });
  $('#moCreateBtn').addEventListener('click', async () => {
    const btn = $('#moCreateBtn');
    const err = $('#moCreateErr');
    btn.disabled = true; btn.textContent = t('loading');
    try {
      // fix-batch-83: order creation is NEVER retried after a timeout —
      // a slow response may already have created the order, and a retry
      // would create a second voucher.
      const res = await api('/manage/orders', { method: 'POST', body: JSON.stringify({
        customer_phone: m.customer.phone,
        customer_name: m.isNew ? m.customer.name : undefined,
        items: m.items.map((i) => ({ product_id: i.product_id, option_label: i.option_label, qty: i.qty })),
        delivery_method: m.delivery,
        address: m.delivery === 'pickup' ? '' : m.address,
        payment: { method: m.payment, transfer_status: m.payment === 'transfer' ? m.transferStatus : undefined, screenshot_datas: m.payment === 'transfer' && m.screenshots.length ? m.screenshots.slice() : undefined },
        note: m.note,
      }) });
      mgManual.created = res;
      renderManualOrder(body);
    } catch (e) {
      btn.disabled = false; btn.textContent = t('mo_create_voucher');
      err.hidden = false;
      err.textContent = t('error_load') + (e && e.data && e.data.error ? ' (' + e.data.error + ')' : '');
    }
  });
}
async function mgManualSearchCustomer(q) {
  const res = $('#moCustResults');
  if (!res) return;
  const newBox = $('#moNewCust');
  if (newBox) newBox.innerHTML = '';
  res.innerHTML = '<div class="loading">' + esc(t('loading')) + '</div>';
  try {
    const data = await api('/manage/users?q=' + encodeURIComponent(q) + '&limit=10');
    const list = data.users || [];
    if (!list.length) {
      res.innerHTML = '<div class="empty">' + esc(t('mo_no_customer')) + '</div>';
      mgManualShowNewCustomer(q);
      return;
    }
    res.innerHTML = list.map((u) => {
      const vip = u.is_vip && u.vip_until && Date.parse(u.vip_until) > Date.now();
      return '<button type="button" class="mo-cust" data-phone="' + esc(u.phone) + '">' +
        '<div style="font-weight:700">' + esc(u.name) + (vip ? ' <span class="status-pill">' + esc(t('mo_vip_member')) + '</span>' : '') + '</div>' +
        '<div class="muted">' + esc(u.phone) + (u.vip_code ? ' • ' + esc(u.vip_code) : '') + ' • ' + (u.orders_count || 0) + ' ' + esc(t('nav_orders')) + '</div>' +
        (u.address || u.last_address ? '<div class="muted">' + esc(u.address || u.last_address) + '</div>' : '') + '</button>';
    }).join('');
    $$('#moCustResults .mo-cust').forEach((b) => b.addEventListener('click', () => {
      const u = list.find((x) => x.phone === b.dataset.phone);
      if (!u) return;
      mgManual.customer = Object.assign({}, u, { vipActive: !!(u.is_vip && u.vip_until && Date.parse(u.vip_until) > Date.now()) });
      mgManual.isNew = false; mgManual.address = u.address || u.last_address || '';
      $$('#moCustResults .mo-cust').forEach((x) => x.classList.toggle('sel', x === b));
      const nb = $('#moNextBtn');
      if (nb) nb.disabled = false;
    }));
  } catch (e) {
    res.innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>';
  }
}
function mgManualShowNewCustomer(q) {
  const box = $('#moNewCust');
  if (!box) return;
  const clean = String(q || '').replace(/[\s-]/g, '');
  const isPhone = /^09\d{7,9}$/.test(clean);
  box.innerHTML =
    '<div class="mg-card" style="background:#FDF7FC"><div style="font-weight:700">' + esc(t('mo_new_customer')) + '</div>' +
    '<div class="muted" style="margin:6px 0">' + esc(t('mo_new_customer_hint')) + '</div>' +
    '<div class="field"><label>' + esc(t('name')) + ' <span class="req">*</span></label><input id="moNewName" type="text"></div>' +
    '<div class="field"><label>' + esc(t('phone')) + ' <span class="req">*</span></label><input id="moNewPhone" type="tel" value="' + esc(isPhone ? clean : '') + '" placeholder="09xxxxxxxxx"></div>' +
    '<div id="moNewErr" class="error-text" hidden></div>' +
    '<button class="btn btn-primary btn-block" type="button" id="moNewGoBtn">' + esc(t('mo_use_customer')) + '</button></div>';
  $('#moNewGoBtn').addEventListener('click', () => {
    const name = $('#moNewName').value.trim();
    const phone = $('#moNewPhone').value.replace(/[\s-]/g, '');
    const err = $('#moNewErr');
    if (!name) { err.hidden = false; err.textContent = t('mo_name_required'); return; }
    if (!/^09\d{7,9}$/.test(phone)) { err.hidden = false; err.textContent = t('mo_phone_invalid'); return; }
    mgManual.customer = { name, phone, is_vip: false, vipActive: false, address: '' };
    mgManual.isNew = true; mgManual.address = '';
    mgManual.step = 2;
    renderManualOrder($('#manageBody'));
  });
}
async function mgManualSearchProducts(q) {
  const res = $('#moProdResults');
  if (!res) return;
  res.innerHTML = '<div class="loading">' + esc(t('loading')) + '</div>';
  try {
    const data = await api('/manage/products?q=' + encodeURIComponent(q) + '&limit=10');
    const list = (data.items || []).filter((p) => !p.deleted);
    if (!list.length) {
      res.innerHTML = '<div class="empty">' + esc(t('mo_no_products')) + '</div>';
      return;
    }
    res.innerHTML = list.map((p) => {
      const hasOpts = Array.isArray(p.options) && p.options.length;
      const price = hasOpts ? displayPrice(p) : unitPrice(p);
      const off = !p.in_stock;
      return '<div class="mo-prod"><div class="mo-prod-info"><div class="mo-prod-name">' + esc(p.name) + '</div>' +
        '<div class="mo-prod-meta">' + esc(p.brand || '') + ' • ' + fmt(price) + (hasOpts ? ' ~' : '') + (off ? ' • ' + esc(t('out_stock')) : '') + (p.paused ? ' • ' + esc(t('mo_paused_tag')) : '') + '</div>' +
        (hasOpts ? '<select class="mo-opt" data-pid="' + esc(p.id) + '" style="margin-top:6px;padding:8px;border:1.5px solid var(--line);border-radius:8px;max-width:100%">' +
          p.options.map((o) => '<option value="' + esc(o.label) + '" data-price="' + optionPrice(o, p) + '">' + esc(o.label) + ' — ' + fmt(optionPrice(o, p)) + (optionSalePrice(o, p) != null ? ' (was ' + fmt(o.price) + ')' : '') + '</option>').join('') + '</select>' : '') +
        '</div>' +
        '<div class="mo-add"><input type="number" class="mo-qty-input" data-pid="' + esc(p.id) + '" value="1" min="1" max="99" style="width:52px;padding:8px;border:1.5px solid var(--line);border-radius:8px">' +
        '<button type="button" class="btn btn-primary" data-mo-add="' + esc(p.id) + '"' + (off ? ' disabled' : '') + '>' + esc(t('mo_add')) + '</button></div></div>';
    }).join('');
    $$('#moProdResults [data-mo-add]').forEach((b) => b.addEventListener('click', () => {
      const pid = b.dataset.moAdd;
      const p = list.find((x) => x.id === pid);
      if (!p) return;
      const sel = $('#moProdResults .mo-opt[data-pid="' + pid + '"]');
      const optLabel = sel ? sel.value : null;
      const optPrice = sel && sel.selectedOptions.length ? Number(sel.selectedOptions[0].dataset.price) : null;
      const qtyInput = $('#moProdResults .mo-qty-input[data-pid="' + pid + '"]');
      const qty = Math.max(1, Math.min(99, parseInt(qtyInput && qtyInput.value, 10) || 1));
      const price = optPrice != null ? optPrice : unitPrice(p);
      const existing = mgManual.items.find((i) => i.product_id === pid && (i.option_label || null) === (optLabel || null));
      if (existing) existing.qty = Math.min(99, existing.qty + qty);
      else mgManual.items.push({ product_id: pid, product_name: p.name, option_label: optLabel, qty, unit_price: price });
      mgManual.preview = null;
      mgManualPickRender();
      toast(t('saved'));
    }));
  } catch (e) {
    res.innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>';
  }
}

async function openAdminOrder(id) {
  openOverlay('#orderOverlay', '#orderModal');
  $('#orderBody').innerHTML = '<div class="loading">' + esc(t('loading')) + '</div>';
  try {
    const data = await api('/manage/orders/' + encodeURIComponent(id));
    const o = data.order || data;
    const items = o.items || [];
    const c = o.customer || {};
    const pay = o.payment || {};
    // fix-batch-75: VIP scan code (the server attaches the member's current
    // vip_code/vip_until to the order). Shown only when this order used a
    // VIP discount or the buyer is currently a VIP member.
    const vipScan = vipBarcodePayload(o.vip_code, o.vip_until);
    const showVipScan = !!(vipScan && ((o.vip_discount || 0) > 0 || o.vip_is_vip));
    const isOwner = state.user && (state.user.is_owner || state.user.phone === '095117366');
    const isManager = !!(state.user && state.user.is_manager);
    // fix-batch-87: transfer orders get the screenshot upload + paid /
    // pending controls (manager only); other orders keep the old display.
    const isTransfer = pay.method === 'transfer';
    // fb128: up to MAX_SCREENSHOTS images, each tappable to enlarge;
    // the late-attach upload stays available until the cap is reached
    // (attaching appends — a second receipt from Messenger).
    const shotCount = o.screenshot_count || (o.has_screenshot ? 1 : 0);
    const shotSection = isTransfer
      ? '<hr><div style="font-weight:700;margin-bottom:8px">' + esc(t('screenshot')) + '</div>' +
        (shotCount
          ? '<div id="adminShots"></div>'
          : '<div class="empty" id="adminShotEmpty">' + esc(t('no_screenshot')) + '</div>') +
        (isManager && shotCount < MAX_SCREENSHOTS
          ? '<div id="adminShotUploadBox"><div class="field" style="margin-top:10px"><label>' + esc(t('upload_screenshot')) + '</label><input id="adminShotInput" type="file" accept="image/*"><div class="muted" style="font-size:12px;margin-top:4px">' + esc(t('screenshot_upload_hint')) + '</div></div>' +
            '<div class="row-flex" style="margin-top:6px"><button type="button" class="btn btn-primary" id="adminShotUpload">' + esc(t('upload_screenshot')) + '</button><span id="adminShotMsg" style="font-size:13px;color:var(--muted)"></span></div></div>'
          : '') +
        (isManager
          ? '<div style="margin-top:10px"><div class="muted" style="font-size:13px;margin-bottom:6px">' + esc(t('transfer')) + '</div><div class="row-flex">' +
            '<button type="button" class="btn ' + (pay.transfer_status === 'paid' ? 'btn-primary' : 'btn-outline') + '" data-transferstatus="paid">' + esc(t('transfer_paid')) + '</button>' +
            '<button type="button" class="btn ' + (pay.transfer_status === 'paid' ? 'btn-outline' : 'btn-primary') + '" data-transferstatus="pending">' + esc(t('transfer_pending')) + '</button></div></div>'
          : '')
      : (o.has_screenshot
        ? '<hr><div style="font-weight:700;margin-bottom:8px">' + esc(t('screenshot')) + '</div><div id="adminShots"></div>'
        : '<hr><div class="empty">' + esc(t('no_screenshot')) + '</div>');
    $('#orderBody').innerHTML =
      '<div class="line"><span>' + esc(t('order_id')) + '</span><strong>' + esc(o.id) + '</strong></div>' +
      (o.created_by_admin ? '<div class="line"><span>' + esc(t('mo_created_by')) + '</span><span>' + esc(t('admin_created')) + (o.created_by_phone ? ' — ' + esc(o.created_by_phone) : '') + '</span></div>' : '') +
      '<div class="line"><span>' + esc(t('status')) + '</span><span class="status-pill" id="adminOrderPill">' + esc(statusLabel(o.status)) + '</span></div>' +
      (isOwner ? '<div style="margin-top:10px"><button type="button" class="btn btn-outline btn-block" id="adminHistoryBtn">' + esc(t('view_history')) + '</button></div>' : '') +
      '<div style="margin-top:10px"><button type="button" class="btn btn-outline btn-block" id="adminPrintBtn">🖨️ ' + esc(t('print_voucher')) + '</button><div class="muted" style="font-size:12px;margin-top:4px">' + esc(t('print_hint')) + '</div></div>' +
      '<div class="line"><span>' + esc(t('date')) + '</span><span>' + esc(fmtDate(o.created_at)) + '</span></div>' +
      ((c.name || c.phone || c.address) ?
        '<hr>' +
        (c.name ? '<div class="line"><span>' + esc(t('name')) + '</span><strong>' + esc(c.name) + '</strong></div>' : '') +
        (c.phone ? '<div class="line"><span>' + esc(t('phone')) + '</span><span>' + esc(c.phone) + '</span></div>' : '') +
        (c.address ? '<div class="line"><span>' + esc(t('address')) + '</span><span>' + esc(c.address) + '</span></div>' : '') : '') +
      // fix-batch-79 item 3: the customer note, PROMINENT right under the
      // address — the voucher cutter sees it before packing and can tell
      // the delivery (date, no voucher, office hours, ...).
      (o.note ? '<div class="order-note"><div class="order-note-label">' + esc(t('order_note')) + '</div>' + esc(o.note) + '</div>' : '') +
      // fix-batch-87 (1): admin note — managers edit it here (the customer
      // sees it in My Orders and on the printed voucher); everyone else
      // who can open the order just reads it.
      (isManager
        ? '<div class="field" style="margin-top:10px"><label>' + esc(t('admin_note')) + '</label><textarea id="adminNoteInput" rows="2" maxlength="500" placeholder="' + esc(t('admin_note_placeholder')) + '">' + esc(o.admin_note || '') + '</textarea><div class="muted" style="font-size:12px;margin-top:4px">' + esc(t('admin_note_hint')) + '</div></div>' +
          '<div class="row-flex" style="margin-top:6px"><button type="button" class="btn btn-primary" id="adminNoteSave">' + esc(t('save')) + '</button><span id="adminNoteMsg" style="font-size:13px;color:var(--muted)"></span></div>'
        : (o.admin_note ? '<div class="order-note"><div class="order-note-label">' + esc(t('admin_note')) + '</div>' + esc(o.admin_note) + '</div>' : '')) +
      (o.delivery && o.delivery.method ? '<div class="line"><span>' + esc(t('delivery')) + '</span><strong>' + esc(deliveryLabel(o.delivery.method)) + '</strong></div>' : '') +
      (pay.method ? '<div class="line"><span>' + esc(t('payment')) + '</span><span>' + esc(t(pay.method)) + (pay.account ? ' — ' + esc(pay.account) : '') + (pay.method === 'transfer' ? ' — <span id="adminTransferState">' + esc(t(pay.transfer_status === 'paid' ? 'transfer_paid' : 'transfer_pending')) + '</span>' : '') + '</span></div>' : '') +
      '<hr><div style="font-weight:700;margin-bottom:8px">' + esc(t('pos_voucher')) + '</div>' +
      '<div class="row-flex"><input id="adminPosVoucher" type="text" placeholder="' + esc(t('pos_voucher_hint')) + '" value="' + esc(o.pos_voucher || '') + '" style="flex:1;padding:10px 12px;border:1.5px solid var(--line);border-radius:10px;min-width:140px">' +
      '<button type="button" class="btn btn-primary" id="adminPosSave">' + esc(t('save')) + '</button></div>' +
      '<div id="adminPosNote" style="margin-top:6px;font-size:13px;color:var(--muted)"></div>' +
      (showVipScan ? '<div class="line" style="margin-top:10px"><span>' + esc(t('vip_scan_code')) + '</span><span><strong>' + esc(vipScan) + '</strong> <button type="button" class="copy-btn" data-copy="' + esc(vipScan) + '">' + esc(t('copy')) + '</button></span></div>' : '') +
      '<hr>' +
      items.map((it) => {
        const lineTotal = it.line_total != null ? it.line_total : (it.unit_price != null ? it.unit_price : (it.price || 0)) * (it.qty || 1);
        const splitNote = orderLineSplitNote(it); // fb117
        return '<div class="line"><span>' + esc(it.product_name || it.name || it.product_id) + (it.option_label ? ' (' + esc(it.option_label) + ')' : '') + ' × ' + (it.qty || 1) + (splitNote ? '<br><span class="cart-split">' + esc(splitNote) + '</span>' : '') + '</span><span>' + fmt(lineTotal) + '</span></div>';
      }).join('') +
      (o.status !== 'delivered' && o.status !== 'cancelled' ? '<div style="margin-top:10px"><button type="button" class="btn btn-outline btn-block" id="adminEditItemsBtn">✏️ ' + esc(t('edit_items')) + '</button></div>' : '') +
      (o.status !== 'delivered' && o.status !== 'cancelled' ? '<hr><div style="font-weight:700;margin-bottom:8px">' + esc(t('coupon')) + '</div>' +
      '<div class="row-flex"><select id="adminCouponSel" style="flex:1;padding:10px 12px;border:1.5px solid var(--line);border-radius:10px;min-width:140px"><option value="">—</option></select>' +
      '<button type="button" class="btn btn-primary" id="adminCouponApply">' + esc(t('apply')) + '</button>' +
      (o.coupon_code ? '<button type="button" class="btn btn-outline" id="adminCouponRemove">' + esc(t('remove_coupon')) + '</button>' : '') + '</div>' +
      '<div id="adminCouponNote" style="margin-top:6px;font-size:13px;color:var(--muted)"></div>' : '') +
      '<hr>' +
      '<div class="line"><span>' + esc(t('subtotal')) + '</span><span>' + fmt(o.subtotal) + '</span></div>' +
      ((o.vip_discount || 0) > 0 ? '<div class="line"><span>' + esc(t('vip_discount')) + (o.vip_pct ? ' ' + o.vip_pct + '%' : '') + '</span><span>−' + fmt(o.vip_discount) + '</span></div>' : '') +
      (o.discount ? '<div class="line"><span>' + esc(t('discount')) + '</span><span>−' + fmt(o.discount) + '</span></div>' : '') +
      ((o.checkin_discount || 0) > 0 ? '<div class="line"><span>' + esc(t('checkin_discount')) + '</span><span>−' + fmt(o.checkin_discount) + '</span></div>' : '') +
      ((o.promo_discount || 0) > 0 ? '<div class="line"><span>' + esc(t('promo_discount')) + (o.promo_pct ? ' ' + o.promo_pct + '%' : '') + '</span><span>−' + fmt(o.promo_discount) + '</span></div>' : '') +
      ((o.revlon_discount || 0) > 0 ? '<div class="line"><span>' + esc(t('revlon_discount')) + '</span><span>−' + fmt(o.revlon_discount) + '</span></div>' : '') +
      ((o.mega_sale_discount || 0) > 0 ? '<div class="line"><span>' + esc(t('mega_sale_discount')) + (o.mega_sale_pct ? ' ' + o.mega_sale_pct + '%' : '') + '</span><span>−' + fmt(o.mega_sale_discount) + '</span></div>' : '') +
      '<div class="line"><strong>' + esc(t('total')) + '</strong><strong>' + fmt(o.total) + '</strong></div>' +
      '<div class="delivery-line">' + esc(o.delivery_note || (o.delivery_fee != null && o.delivery_fee > 0 ? t('delivery_fee') + ' ' + fmt(o.delivery_fee) + ' — ' + t('pay_on_delivery') : '')) + '</div>' +
      shotSection +
      '<hr><div style="font-weight:700;margin-bottom:8px">' + esc(t('change_status')) + '</div>' +
      '<div class="row-flex" style="flex-wrap:wrap">' + ORDER_STATUSES.map((s) =>
        '<button type="button" class="btn ' + (o.status === s ? 'btn-primary' : 'btn-outline') + '" data-mgstatus="' + s + '">' + esc(statusLabel(s)) + '</button>').join('') + '</div>' +
      // fix-batch-90: owner-only per-order delete (Pyae 2026-12-02).
      // Managers never see it; delivered orders can never be deleted.
      (isOwner && o.status !== 'delivered'
        ? '<hr><div style="margin-top:10px"><button type="button" class="btn btn-danger btn-block" id="adminOrderDeleteBtn">🗑️ ' + esc(t('order_delete')) + '</button></div>'
        : '');
    if (o.has_screenshot) loadAdminScreenshot(o.id, shotCount);
    // fix-batch-87 (3): print the voucher on the shop's 80mm thermal
    // printer via the browser print dialog — anyone who can open the
    // order can print it. fix-batch-88: each print is logged in the
    // Activity log (order_print) from inside printVoucher().
    const printBtn = $('#adminPrintBtn');
    if (printBtn) printBtn.addEventListener('click', () => printVoucher(o, vipScan, showVipScan));
    // fix-batch-90: delete this order (owner only). The server refuses
    // delivered orders (400) and non-owners (403). The call is idempotent
    // (fb83), so a retry after a timeout that already deleted returns ok.
    const delBtn = $('#adminOrderDeleteBtn');
    if (delBtn) delBtn.addEventListener('click', async () => {
      if (!window.confirm(o.id + ' — ' + fmt(o.total) + '\n' + t('order_delete_confirm'))) return;
      try {
        await api('/manage/orders/' + encodeURIComponent(o.id), { method: 'DELETE', idempotent: true });
        toast(t('order_delete_done'));
        closeOverlay('#orderOverlay', '#orderModal');
        loadMgOrders(true);
      } catch (e) {
        const code = (e && e.data && e.data.error) || '';
        toast(code === 'cannot_delete_delivered' ? t('order_delete_delivered') : e.status === 403 ? t('owner_only') : t('error_load'));
      }
    });
    // fix-batch-87 (1): save the admin note. Same-value PATCH, so it is
    // idempotent (fb83) and safe to retry after a slow-request abort.
    const noteSaveBtn = $('#adminNoteSave');
    if (noteSaveBtn) noteSaveBtn.addEventListener('click', async () => {
      const input = $('#adminNoteInput');
      const msg = $('#adminNoteMsg');
      try {
        const res = await api('/manage/orders/' + encodeURIComponent(o.id) + '/note', { method: 'PATCH', body: JSON.stringify({ admin_note: input ? input.value : '' }), idempotent: true });
        o.admin_note = res.order ? res.order.admin_note : (input ? input.value.trim() : '');
        if (msg) msg.textContent = t('saved');
        toast(t('saved'));
        loadMgOrders(true);
      } catch (e) {
        if (msg) msg.textContent = t(e && e.data && e.data.error === 'admin_note_too_long' ? 'admin_note_too_long' : 'error_load');
      }
    });
    // fix-batch-87 (2): upload a transfer screenshot after the fact.
    // Same fb81 rules as checkout: downscale to 1280 JPEG 0.82 first
    // (raw fallback if compression fails), server rejects decoded images
    // over 2MB, oversized bodies get the clean 413. NOT idempotent —
    // a creation-style POST must never retry after a timeout abort.
    const shotUploadBtn = $('#adminShotUpload');
    if (shotUploadBtn) shotUploadBtn.addEventListener('click', async () => {
      const input = $('#adminShotInput');
      const msg = $('#adminShotMsg');
      const file = input && input.files && input.files[0];
      if (!file || !file.type || file.type.indexOf('image/') !== 0) { if (msg) msg.textContent = t('screenshot'); return; }
      if (msg) msg.textContent = t('loading');
      const dataUrl = await screenshotFileToDataUrl(file);
      try {
        // fb128: the server appends up to MAX_SCREENSHOTS total.
        const res = await api('/manage/orders/' + encodeURIComponent(o.id) + '/screenshot', { method: 'POST', body: JSON.stringify({ screenshot_data: dataUrl }) });
        o.has_screenshot = true;
        o.screenshot_count = (res.order && res.order.screenshot_count) || ((o.screenshot_count || 0) + 1);
        const empty = $('#adminShotEmpty');
        if (empty) empty.outerHTML = '<div id="adminShots"></div>';
        loadAdminScreenshot(o.id, o.screenshot_count);
        if (o.screenshot_count >= MAX_SCREENSHOTS) {
          const uploadBox = $('#adminShotUploadBox');
          if (uploadBox) uploadBox.hidden = true;
        }
        if (msg) msg.textContent = t('saved');
        toast(t('saved'));
        loadMgOrders(true);
      } catch (e) {
        if (msg) msg.textContent = (e.data && e.data.error === 'too_many_screenshots')
          ? t('shot_too_many')
          : (e.status === 413 || (e.data && (e.data.error === 'payload_too_large' || e.data.error === 'screenshot_too_large'))) ? t('screenshot_too_big') : t('error_load');
      }
    });
    // fix-batch-87 (2b): mark the transfer paid / pending. Same-value
    // PATCH, so idempotent (fb83).
    $$('[data-transferstatus]').forEach((b) => b.addEventListener('click', async () => {
      const value = b.dataset.transferstatus;
      try {
        const res = await api('/manage/orders/' + encodeURIComponent(o.id) + '/transfer', { method: 'PATCH', body: JSON.stringify({ transfer_status: value }), idempotent: true });
        if (res.order && res.order.payment) o.payment = res.order.payment;
        $$('[data-transferstatus]').forEach((x) => {
          x.classList.toggle('btn-primary', x.dataset.transferstatus === value);
          x.classList.toggle('btn-outline', x.dataset.transferstatus !== value);
        });
        const stateEl = $('#adminTransferState');
        if (stateEl) stateEl.textContent = t(value === 'paid' ? 'transfer_paid' : 'transfer_pending');
        toast(t('saved'));
        loadMgOrders(true);
      } catch (e) { toast(t('error_load')); }
    }));
    // POS voucher number (fix-batch-46): staff type the UltimatePOS
    // voucher no. here; it is staff-only and activity-logged.
    const posInput = $('#adminPosVoucher');
    const posSaveBtn = $('#adminPosSave');
    if (posSaveBtn) posSaveBtn.addEventListener('click', async () => {
      const note = $('#adminPosNote');
      try {
        const res = await api('/manage/orders/' + encodeURIComponent(o.id) + '/pos-voucher', { method: 'PATCH', body: JSON.stringify({ pos_voucher: posInput ? posInput.value : '' }), idempotent: true });
        o.pos_voucher = res.order ? res.order.pos_voucher : (posInput ? posInput.value.trim() : '');
        if (note) note.textContent = t('saved');
        toast(t('saved'));
        loadMgOrders(true);
      } catch (e) { if (note) note.textContent = t('error_load'); }
    });
    const historyBtn = $('#adminHistoryBtn');
    if (historyBtn) historyBtn.addEventListener('click', () => {
      // Jump to the Activity log with this voucher no. already searched —
      // the log search matches the voucher no. against every entry.
      closeOverlay('#orderOverlay', '#orderModal');
      state.activityPrefill = o.id;
      loadManage('activity');
    });
    const editBtn = $('#adminEditItemsBtn');
    if (editBtn) editBtn.addEventListener('click', () => renderAdminOrderEdit(o));
    // Coupon apply / remove (admin only, same lock as item editing).
    const couponSel = $('#adminCouponSel');
    if (couponSel) {
      const fillCoupons = async () => {
        try {
          const data = await api('/manage/coupons');
          const list = data.coupons || data.items || (Array.isArray(data) ? data : []);
          const active = list.filter((c) => couponIsUsableClient(c));
          couponSel.innerHTML = '<option value="">—</option>' + active.map((c) =>
            '<option value="' + esc(c.code) + '"' + (o.coupon_code === c.code ? ' selected' : '') + '>' + esc(c.code) + ' — ' + esc(c.type) + ' ' + esc(String(c.value)) + (c.type === 'percent' ? '%' : ' Ks') + '</option>').join('');
        } catch (e) { /* select stays empty */ }
      };
      fillCoupons();
      const showCouponResult = async (res) => {
        const diff = res.new_total - res.old_total;
        loadMgOrders(true);
        await openAdminOrder(o.id);
        const nb = $('#orderBody');
        if (nb && diff !== 0) {
          const diffText = (diff > 0 ? '+' : '') + fmt(diff) + ' Ks';
          const warn = (o.payment && o.payment.method === 'transfer') ? ' — ' + esc(t('total_diff_hint')) : '';
          nb.insertAdjacentHTML('afterbegin', '<div class="mg-card" style="background:#FDE7F0;margin-bottom:10px"><strong>' + esc(t('total_changed')) + ':</strong> ' + fmt(res.old_total) + ' → ' + fmt(res.new_total) + ' Ks (' + diffText + ')' + warn + '</div>');
        }
        toast(t('saved'));
      };
      const couponNote = () => $('#adminCouponNote');
      $('#adminCouponApply').addEventListener('click', async () => {
        const code = couponSel.value;
        if (!code) { if (couponNote()) couponNote().textContent = t('coupon_invalid'); return; }
        try {
          const res = await api('/manage/orders/' + encodeURIComponent(o.id) + '/coupon', { method: 'PATCH', body: JSON.stringify({ coupon_code: code }), idempotent: true });
          await showCouponResult(res);
        } catch (e) {
          if (couponNote()) couponNote().textContent = t(couponErrorKey(e));
        }
      });
      const remBtn = $('#adminCouponRemove');
      if (remBtn) remBtn.addEventListener('click', async () => {
        try {
          const res = await api('/manage/orders/' + encodeURIComponent(o.id) + '/coupon', { method: 'PATCH', body: JSON.stringify({ coupon_code: null }), idempotent: true });
          await showCouponResult(res);
        } catch (e) { if (couponNote()) couponNote().textContent = t(e && e.message === 'order_locked' ? 'order_locked' : 'error_load'); }
      });
    }
    $$('[data-mgstatus]').forEach((btn) => btn.addEventListener('click', async () => {
      try {
        const res = await api('/manage/orders/' + encodeURIComponent(o.id), { method: 'PATCH', body: JSON.stringify({ status: btn.dataset.mgstatus }), idempotent: true });
        const pill = $('#adminOrderPill');
        if (pill) pill.textContent = statusLabel(res.order.status);
        $$('[data-mgstatus]').forEach((b) => {
          b.classList.toggle('btn-primary', b.dataset.mgstatus === res.order.status);
          b.classList.toggle('btn-outline', b.dataset.mgstatus !== res.order.status);
        });
        toast(t('status_changed'));
        loadMgOrders(true);
      } catch (e) { toast(t('error_load')); }
    }));
  } catch (e) {
    $('#orderBody').innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>';
  }
}
/* Admin edits an order's items: qty −/+, remove, add by search.
   Prices shown are the order's snapshot prices; a newly added line is
   priced at the current catalog price. Total is recomputed server-side. */
function renderAdminOrderEdit(o) {
  const editItems = (o.items || []).map((it) => ({ ...it }));
  const body = $('#orderBody');
  const paint = () => {
    const subtotal = editItems.reduce((a, it) => a + (it.unit_price || 0) * (it.qty || 1), 0);
    body.innerHTML =
      '<div class="line"><span>' + esc(t('order_id')) + '</span><strong>' + esc(o.id) + '</strong></div>' +
      '<div style="font-weight:700;margin:10px 0 8px">' + esc(t('edit_items')) + '</div>' +
      '<div id="adminEditRows">' + editItems.map((it, i) =>
        '<div class="order-card" style="margin-bottom:8px"><div class="kv-row"><span>' + esc(it.product_name || it.name || it.product_id) + (it.option_label ? ' (' + esc(it.option_label) + ')' : '') + '</span><span>' + fmt((it.unit_price || 0) * (it.qty || 1)) + '</span></div>' +
        '<div class="row-flex" style="margin-top:8px"><button type="button" class="btn btn-outline mini" data-eqty="-1" data-ei="' + i + '">−</button>' +
        '<span style="min-width:28px;text-align:center;font-weight:700">' + (it.qty || 1) + '</span>' +
        '<button type="button" class="btn btn-outline mini" data-eqty="1" data-ei="' + i + '">+</button>' +
        '<span style="color:var(--muted);font-size:12px">' + fmt(it.unit_price || 0) + ' Ks</span>' +
        '<button type="button" class="btn btn-danger mini" data-erem="' + i + '" style="margin-left:auto">✕</button></div></div>').join('') + '</div>' +
      (editItems.length ? '' : '<div class="empty">' + esc(t('no_items')) + '</div>') +
      '<div class="row-flex" style="margin-top:10px"><input id="adminAddSearch" type="search" placeholder="' + esc(t('search_products_ph')) + '" style="flex:1;padding:10px 12px;border:1.5px solid var(--line);border-radius:10px;min-width:140px">' +
      '<button class="btn btn-outline" type="button" id="adminAddSearchBtn">' + esc(t('search_btn')) + '</button></div>' +
      '<div id="adminAddResults" style="margin-top:6px"></div>' +
      '<div class="line" style="margin-top:12px"><strong>' + esc(t('subtotal')) + '</strong><strong>' + fmt(subtotal) + '</strong></div>' +
      '<div class="row-flex" style="margin-top:12px"><button type="button" class="btn btn-primary" id="adminEditSave" style="flex:1">' + esc(t('save_changes')) + '</button>' +
      '<button type="button" class="btn btn-outline" id="adminEditCancel">' + esc(t('cancel')) + '</button></div>' +
      '<div id="adminEditNote" style="margin-top:8px;font-size:13px;color:var(--muted)"></div>';
    $$('[data-eqty]', body).forEach((b) => b.addEventListener('click', () => {
      const it = editItems[Number(b.dataset.ei)];
      if (!it) return;
      it.qty = Math.max(1, Math.min(99, (it.qty || 1) + Number(b.dataset.eqty)));
      paint();
    }));
    $$('[data-erem]', body).forEach((b) => b.addEventListener('click', () => {
      editItems.splice(Number(b.dataset.erem), 1);
      paint();
    }));
    const doAddSearch = async () => {
      const q = $('#adminAddSearch').value.trim();
      const res = $('#adminAddResults');
      if (!q) { res.innerHTML = ''; return; }
      res.innerHTML = '<div class="loading">' + esc(t('loading')) + '</div>';
      try {
        const data = await api('/manage/products?q=' + encodeURIComponent(q) + '&limit=10');
        const items = data.items || [];
        if (!items.length) { res.innerHTML = '<div class="empty">' + esc(t('no_products_found')) + '</div>'; return; }
        res.innerHTML = items.map((p) => '<button type="button" class="order-card" data-addprod="' + esc(String(p.id)) + '" style="text-align:left"><span>' + esc(p.name) + '</span><div class="oc-meta">' + esc(p.brand || '') + ' • ' + fmt(p.price) + '</div>' +
          (Array.isArray(p.options) && p.options.length ? '<div style="margin-top:6px">' + p.options.map((op) => '<span class="chip" data-addopt="' + esc(String(p.id)) + '" data-optlabel="' + esc(op.label) + '" style="cursor:pointer">' + esc(op.label) + ' — ' + (optionSalePrice(op, p) != null ? '<span class="was">' + fmt(op.price) + '</span> ' + fmt(optionSalePrice(op, p)) : fmt(op.price)) + '</span>').join(' ') + '</div>' : '') + '</button>').join('');
        $$('[data-addprod]', res).forEach((b) => b.addEventListener('click', () => {
          const prod = items.find((x) => String(x.id) === b.dataset.addprod);
          if (!prod || (Array.isArray(prod.options) && prod.options.length)) return; // option products use their option chips
          const unit = unitPrice(prod);
          editItems.push({ product_id: prod.id, product_name: prod.name, option_label: null, qty: 1, unit_price: unit, line_total: unit });
          paint();
        }));
        $$('[data-addopt]', res).forEach((ch) => ch.addEventListener('click', (ev) => {
          ev.stopPropagation();
          const prod = items.find((x) => String(x.id) === ch.dataset.addopt);
          const opt = prod && (prod.options || []).find((x) => x.label === ch.dataset.optlabel);
          if (!prod || !opt) return;
          editItems.push({ product_id: prod.id, product_name: prod.name, option_label: opt.label, qty: 1, unit_price: optionPrice(opt, prod), line_total: optionPrice(opt, prod) });
          paint();
        }));
      } catch (e) { res.innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>'; }
    };
    $('#adminAddSearchBtn').addEventListener('click', doAddSearch);
    $('#adminAddSearch').addEventListener('keydown', (e) => { if (e.key === 'Enter') doAddSearch(); });
    $('#adminEditCancel').addEventListener('click', () => openAdminOrder(o.id));
    $('#adminEditSave').addEventListener('click', async () => {
      if (!editItems.length) { toast(t('no_items')); return; }
      const note = $('#adminEditNote');
      try {
        const res = await api('/manage/orders/' + encodeURIComponent(o.id) + '/items', { method: 'PATCH', body: JSON.stringify({ items: editItems.map((it) => ({ product_id: it.product_id, qty: it.qty, option_label: it.option_label || undefined })) }), idempotent: true });
        const diff = res.new_total - res.old_total;
        loadMgOrders(true);
        await openAdminOrder(o.id);
        const nb = $('#orderBody');
        if (nb && diff !== 0) {
          const diffText = (diff > 0 ? '+' : '') + fmt(diff) + ' Ks';
          const warn = (o.payment && o.payment.method === 'transfer') ? ' — ' + esc(t('total_diff_hint')) : '';
          nb.insertAdjacentHTML('afterbegin', '<div class="mg-card" style="background:#FDE7F0;margin-bottom:10px"><strong>' + esc(t('total_changed')) + ':</strong> ' + fmt(res.old_total) + ' → ' + fmt(res.new_total) + ' Ks (' + diffText + ')' + warn + '</div>');
        }
        toast(t('saved'));
      } catch (e) {
        if (note) note.textContent = t(e && e.message === 'order_locked' ? 'order_locked' : 'error_load');
        else toast(t('error_load'));
      }
    });
  };
  paint();
}
async function loadAdminScreenshot(orderId, count) {
  // fb128: every screenshot (the recorded-but-gone case — orders placed
  // before screenshots moved to the database — still ends in the
  // "no screenshot" note inside loadOrderScreenshots).
  await loadOrderScreenshots('adminShots', '/api/manage/orders/' + encodeURIComponent(orderId) + '/screenshot', count || 1);
}

// fix-batch-87 (2): the customer sees their own order's screenshots in
// My Orders — same images as the admin view, fetched from the customer
// screenshot endpoint (ownership-checked on the server).
async function loadCustomerScreenshot(orderId, count) {
  await loadOrderScreenshots('custShots', '/api/orders/' + encodeURIComponent(orderId) + '/screenshot', count || 1);
}

/* ---------------- fix-batch-87 (3): print the voucher on an 80mm
   thermal printer ----------------
   The shop's thermal printer is on the laptop, not in the app — so the
   print goes through the browser's print dialog (window.print), which
   picks the installed thermal printer and 80mm paper. The layout is a
   plain black-on-white 80mm voucher: no app chrome, no colours (thermal
   printers are monochrome), delivery fee as a separate "pay on delivery"
   line — NEVER added to the total. The #voucherPrint container is
   display:none on screen and only appears in @media print (styles.css),
   so printing never shows the shop page behind it. */
function voucherPrintHTML(o, vipScan, showVipScan, printedBy) {
  const c = o.customer || {};
  const pay = o.payment || {};
  const items = o.items || [];
  const row = (label, value) => '<div class="vp-row"><span>' + esc(label) + '</span><span>' + esc(value) + '</span></div>';
  const lines = [];
  lines.push('<div class="vp-shop">Beauty &amp; Me</div>');
  lines.push('<div class="vp-center">တိုက် ၇ အခန်း ၂၊ ယုဇနအိမ်ယာ၊ သံသုမာလမ်းမကြီး</div>');
  lines.push('<div class="vp-center">ဖုန်း: 09765117366 · နေ့စဉ် မနက် ၉ နာရီ – ညနေ ၆ နာရီ</div>');
  lines.push('<div class="vp-div"></div>');
  lines.push('<div class="vp-title">VOUCHER</div>');
  lines.push(row(t('order_id'), o.id));
  lines.push(row(t('date'), fmtDate(o.created_at)));
  lines.push(row(t('status'), statusLabel(o.status)));
  if (c.name) lines.push(row(t('name'), c.name));
  if (c.phone) lines.push(row(t('phone'), c.phone));
  if (c.address) lines.push(row(t('address'), c.address));
  if (o.delivery && o.delivery.method) lines.push(row(t('delivery'), deliveryLabel(o.delivery.method)));
  lines.push(row(t('payment'), t(pay.method) + (pay.method === 'transfer' ? ' — ' + t(pay.transfer_status === 'paid' ? 'transfer_paid' : 'transfer_pending') : '') + (pay.account ? ' — ' + pay.account : '')));
  if (o.pos_voucher) lines.push(row(t('pos_voucher'), o.pos_voucher));
  if (showVipScan && vipScan) lines.push(row(t('vip_scan_code'), vipScan));
  lines.push('<div class="vp-div"></div>');
  items.forEach((it) => {
    const lineTotal = it.line_total != null ? it.line_total : (it.unit_price != null ? it.unit_price : (it.price || 0)) * (it.qty || 1);
    const splitNote = orderLineSplitNote(it); // fb117
    lines.push('<div class="vp-item"><span>' + esc((it.product_name || it.name || it.product_id) + (it.option_label ? ' (' + it.option_label + ')' : '') + ' × ' + (it.qty || 1)) + (splitNote ? ' — ' + splitNote : '') + '</span><span>' + esc(fmt(lineTotal)) + '</span></div>');
  });
  lines.push('<div class="vp-div"></div>');
  lines.push(row(t('subtotal'), fmt(o.subtotal)));
  if (o.vip_discount) lines.push(row(t('vip_discount') + (o.vip_pct ? ' ' + o.vip_pct + '%' : ''), '−' + fmt(o.vip_discount)));
  if (o.discount) lines.push(row(t('discount'), '−' + fmt(o.discount)));
  if (o.checkin_discount) lines.push(row(t('checkin_discount'), '−' + fmt(o.checkin_discount)));
  if (o.promo_discount) lines.push(row(t('promo_discount') + (o.promo_pct ? ' ' + o.promo_pct + '%' : ''), '−' + fmt(o.promo_discount)));
  if (o.revlon_discount) lines.push(row(t('revlon_discount'), '−' + fmt(o.revlon_discount)));
  if (o.mega_sale_discount) lines.push(row(t('mega_sale_discount') + (o.mega_sale_pct ? ' ' + o.mega_sale_pct + '%' : ''), '−' + fmt(o.mega_sale_discount)));
  lines.push('<div class="vp-row vp-total"><span>' + esc(t('total')) + '</span><span>' + esc(fmt(o.total)) + '</span></div>');
  if (o.delivery_fee != null && o.delivery_fee > 0) lines.push('<div class="vp-center">' + esc(t('delivery_fee') + ' ' + fmt(o.delivery_fee) + ' — ' + t('pay_on_delivery')) + '</div>');
  if (o.note) lines.push('<div class="vp-note"><strong>' + esc(t('order_note')) + ':</strong> ' + esc(o.note) + '</div>');
  if (o.admin_note) lines.push('<div class="vp-note"><strong>' + esc(t('admin_note')) + ':</strong> ' + esc(o.admin_note) + '</div>');
  // fix-batch-88: who handled this voucher — the admin who opened the
  // order (creator) and the staff member who printed it (cutter). The two
  // are different people by design; both lines sit together at the bottom
  // so a wrong voucher can be traced to whoever cut it.
  if (o.created_by_admin) lines.push(row(t('mo_created_by'), 'Admin' + (o.created_by_phone ? ' — ' + o.created_by_phone : '')));
  if (printedBy && printedBy.name) lines.push(row(t('printed_by'), printedBy.name + (printedBy.at ? ' — ' + fmtDate(printedBy.at) : '')));
  lines.push('<div class="vp-div"></div>');
  lines.push('<div class="vp-center">ကျေးဇူးတင်ပါတယ်!</div>');
  return lines.join('');
}

function printVoucher(o, vipScan, showVipScan) {
  // fix-batch-88: log the print in the Activity log (who cut this voucher)
  // — fire-and-forget; the print dialog opens even if the call fails.
  // The printed voucher shows the printer's account name (phone fallback).
  const printerName = (state.user && (state.user.name || state.user.phone)) || '';
  const printedAt = new Date().toISOString();
  try {
    fetch('/api/manage/orders/' + encodeURIComponent(o.id) + '/print', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + state.token, 'Content-Type': 'application/json' },
      body: '{}',
    }).catch(() => { /* print anyway */ });
  } catch (e) { /* print anyway */ }
  let box = $('#voucherPrint');
  if (!box) {
    box = document.createElement('div');
    box.id = 'voucherPrint';
    document.body.appendChild(box);
  }
  box.innerHTML = voucherPrintHTML(o, vipScan, showVipScan, { name: printerName, at: printedAt });
  window.print();
}

/* ---------------- manage: users ---------------- */
let mgUsers = { q: '', offset: 0, items: [] };
async function renderManageUsers(body) {
  const isOwner = state.user && state.user.phone === '095117366';
  body.innerHTML =
    (isOwner ? '<div class="mg-card"><h3>' + esc(t('managers_title')) + '</h3><div id="mgManagersWrap"><div class="loading">' + esc(t('loading')) + '</div></div>' +
      '<div class="row-flex" style="margin-top:12px"><input id="mgAddManagerPhone" type="tel" placeholder="' + esc(t('add_manager_ph')) + '" style="flex:1;padding:10px 12px;border:1.5px solid var(--line);border-radius:10px;min-width:160px">' +
      '<button class="btn btn-primary btn-sm" type="button" id="mgAddManagerBtn">' + esc(t('add')) + '</button></div>' +
      '<div style="margin-top:6px;font-size:12px;color:var(--muted)">' + esc(t('manager_hint')) + '</div></div>' : '') +
    (isOwner ? '<div class="mg-card"><h3>' + esc(t('staff_title')) + '</h3><div id="mgStaffWrap"><div class="loading">' + esc(t('loading')) + '</div></div>' +
      '<div class="row-flex" style="margin-top:12px"><input id="mgAddStaffPhone" type="tel" placeholder="' + esc(t('add_manager_ph')) + '" style="flex:1;padding:10px 12px;border:1.5px solid var(--line);border-radius:10px;min-width:160px">' +
      '<button class="btn btn-primary btn-sm" type="button" id="mgAddStaffBtn">' + esc(t('add')) + '</button></div>' +
      '<div style="margin-top:6px;font-size:12px;color:var(--muted)">' + esc(t('staff_hint')) + '</div></div>' : '') +
    '<div class="mg-card"><div class="row-flex">' +
    '<input id="mgUserSearch" type="search" placeholder="' + esc(t('search_users')) + '" style="flex:1;padding:10px 12px;border:1.5px solid var(--line);border-radius:10px;min-width:160px">' +
    '<button class="btn btn-primary btn-sm" type="button" id="mgUserSearchBtn">' + esc(t('search_btn')) + '</button>' +
    '</div><div class="chips" id="mgUserFilterChips" style="margin-top:10px">' +
    '<button type="button" class="chip active" data-userfilter="all">' + esc(t('filter_all')) + '</button>' +
    '<button type="button" class="chip" data-userfilter="vip">' + esc(t('filter_vip')) + '</button>' +
    '<button type="button" class="chip" data-userfilter="expiring">' + esc(t('filter_expiring')) + '</button>' +
    '</div><div id="mgUserWrap" style="margin-top:12px"></div>' +
    '<div class="center" style="margin-top:12px"><button class="btn btn-outline btn-sm" type="button" id="mgUserMoreBtn">' + esc(t('more')) + '</button></div></div>';
  mgUsers = { q: '', filter: 'all', offset: 0, items: [] };
  const doSearch = () => {
    mgUsers.q = $('#mgUserSearch').value.trim();
    mgUsers.offset = 0; mgUsers.items = [];
    loadMgUsers(true);
  };
  $('#mgUserSearchBtn').addEventListener('click', doSearch);
  $('#mgUserSearch').addEventListener('keydown', (e) => { if (e.key === 'Enter') doSearch(); });
  // VIP filter (fix-batch-58): VIP-only and expiring-soon (≤30 days) views
  // for renewal marketing calls — VIP lists sort by nearest expiry first.
  $$('#mgUserFilterChips [data-userfilter]').forEach((b) => b.addEventListener('click', () => {
    mgUsers.filter = b.dataset.userfilter;
    $$('#mgUserFilterChips [data-userfilter]').forEach((x) => x.classList.toggle('active', x === b));
    loadMgUsers(true);
  }));
  $('#mgUserMoreBtn').addEventListener('click', () => loadMgUsers(false));
  if (isOwner) {
    loadMgManagers();
    loadMgStaff();
    $('#mgAddManagerBtn').addEventListener('click', async () => {
      const phone = $('#mgAddManagerPhone').value.trim();
      if (!phone) return;
      try {
        await api('/manage/managers', { method: 'POST', body: JSON.stringify({ phone }) });
        $('#mgAddManagerPhone').value = '';
        toast(t('saved'));
        loadMgManagers();
        loadMgUsers(true);
      } catch (e) {
        toast(e.status === 404 ? t('user_not_found') : t('error_load'));
      }
    });
    $('#mgAddStaffBtn').addEventListener('click', async () => {
      const phone = $('#mgAddStaffPhone').value.trim();
      if (!phone) return;
      try {
        await api('/manage/sale-staff', { method: 'POST', body: JSON.stringify({ phone }) });
        $('#mgAddStaffPhone').value = '';
        toast(t('saved'));
        loadMgStaff();
        loadMgUsers(true);
      } catch (e) {
        toast(e.status === 404 ? t('user_not_found') : t('error_load'));
      }
    });
  }
  loadMgUsers(true);
}
async function loadMgStaff() {
  const wrap = $('#mgStaffWrap');
  if (!wrap) return;
  try {
    const data = await api('/manage/sale-staff');
    const list = data.staff || [];
    wrap.innerHTML =
      (list.length ? list.map((m) =>
        '<div class="kv-row"><span><strong>' + esc(m.name || m.phone) + '</strong> — ' + esc(m.phone) + '</span><button type="button" class="btn btn-outline" data-mgdelstaff="' + esc(m.phone) + '">' + esc(t('remove_staff')) + '</button></div>').join('')
        : '<div class="empty">' + esc(t('no_users')) + '</div>');
    $$('[data-mgdelstaff]', wrap).forEach((b) => b.addEventListener('click', async () => {
      try {
        await api('/manage/sale-staff/' + encodeURIComponent(b.dataset.mgdelstaff), { method: 'DELETE', idempotent: true });
        toast(t('deleted'));
        loadMgStaff();
        loadMgUsers(true);
      } catch (e) { toast(t('error_load')); }
    }));
  } catch (e) {
    wrap.innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>';
  }
}
async function loadMgManagers() {
  const wrap = $('#mgManagersWrap');
  if (!wrap) return;
  try {
    const data = await api('/manage/managers');
    const list = data.managers || [];
    wrap.innerHTML = '<div class="kv-row"><span>' + esc(t('owner')) + '</span><strong>095117366</strong></div>' +
      (list.length ? list.map((m) =>
        '<div class="kv-row"><span><strong>' + esc(m.name || m.phone) + '</strong> — ' + esc(m.phone) + '</span><button type="button" class="btn btn-outline" data-mgdel="' + esc(m.phone) + '">' + esc(t('remove_manager')) + '</button></div>').join('')
        : '<div class="empty">' + esc(t('no_users')) + '</div>');
    $$('[data-mgdel]', wrap).forEach((b) => b.addEventListener('click', async () => {
      try {
        await api('/manage/managers/' + encodeURIComponent(b.dataset.mgdel), { method: 'DELETE', idempotent: true });
        toast(t('deleted'));
        loadMgManagers();
        loadMgUsers(true);
      } catch (e) { toast(t('error_load')); }
    }));
  } catch (e) {
    wrap.innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>';
  }
}
// VIP expiry date (fix-batch-69): local YYYY-MM-DD helpers. toISOString()
// is UTC, which is the previous day in Yangon before 06:30, so dates are
// built from local parts instead of UTC.
function vipDateStr(d) {
  const p = (n) => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
}
function vipAddMonths(dateStr, months) {
  const m = String(dateStr || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return '';
  return vipDateStr(new Date(+m[1], +m[2] - 1 + months, +m[3]));
}
function vipDefaultExpiry() { return vipAddMonths(vipDateStr(new Date()), 12); }
function vipDaysLeft(dateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(dateStr || ''))) return null;
  return Math.ceil((Date.parse(dateStr + 'T23:59:59.999Z') - Date.now()) / 86400000);
}
function vipValidDateStr(v) {
  const m = String(v || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return false;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return !Number.isNaN(d.getTime()) && d.getUTCFullYear() === +m[1] && d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3] && +m[1] >= 2000 && +m[1] <= 2100;
}
function paintVipExpirySummary(wrap, phone) {
  const inp = wrap.querySelector('[data-vipexpiryinput="' + phone + '"]');
  const sum = wrap.querySelector('[data-vipexpirysummary="' + phone + '"]');
  if (!inp || !sum) return;
  const v = inp.value.trim();
  if (!vipValidDateStr(v)) { sum.textContent = ''; return; }
  const left = vipDaysLeft(v);
  sum.textContent = v + ' · ' + (left != null && left >= 0 ? left + ' ' + t('vip_days_left') : t('vip_expired'));
}
async function loadMgUsers(reset) {
  const wrap = $('#mgUserWrap');
  if (!wrap) return;
  if (reset) { mgUsers.offset = 0; mgUsers.items = []; wrap.innerHTML = '<div class="loading">' + esc(t('loading')) + '</div>'; }
  const params = new URLSearchParams({ limit: String(PAGE), offset: String(mgUsers.offset) });
  if (mgUsers.q) params.set('q', mgUsers.q);
  if (mgUsers.filter && mgUsers.filter !== 'all') params.set('vip', mgUsers.filter);
  const isOwner = state.user && state.user.phone === '095117366';
  const isManager = !!(state.user && state.user.is_manager);
  try {
    const data = await api('/manage/users?' + params.toString());
    const items = data.users || [];
    if (reset) mgUsers.items = items; else mgUsers.items = mgUsers.items.concat(items);
    mgUsers.offset += items.length;
    const moreBtn = $('#mgUserMoreBtn');
    if (moreBtn) moreBtn.style.display = (data.total != null && mgUsers.offset < data.total) ? '' : 'none';
    if (!mgUsers.items.length) { wrap.innerHTML = '<div class="empty">' + esc(t('no_users')) + '</div>'; return; }
    wrap.innerHTML = mgUsers.items.map((u) =>
      '<div class="mg-card" style="margin-bottom:10px"><div class="kv-row"><span><strong>' + esc(u.name || '') + '</strong> <button type="button" class="btn btn-outline btn-sm" data-mgname="' + esc(u.phone) + '" title="' + esc(t('edit_name')) + '">✏️</button> — <a href="tel:' + esc(u.phone) + '" style="color:inherit">' + esc(u.phone) + '</a></span><span>' + esc(t('orders')) + ': ' + (u.orders_count || 0) + '</span></div>' +
      // fix-batch-103: second phone, tappable like the primary.
      (u.phone2 ? '<div style="font-size:13px;color:var(--muted);margin-top:2px">' + esc(t('phone2')) + ': <a href="tel:' + esc(u.phone2) + '" style="color:inherit">' + esc(u.phone2) + '</a></div>' : '') +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">' +
      (u.is_owner ? '<span class="badge" style="background:#FDE7F0;color:var(--pink)">' + esc(t('owner')) + '</span>' : '') +
      (u.is_manager && !u.is_owner ? '<span class="badge" style="background:#FDE7F0;color:var(--pink)">' + esc(t('manager')) + '</span>' : '') +
      (u.is_sale_staff && !u.is_owner && !u.is_manager ? '<span class="badge" style="background:#FDE7F0;color:var(--pink)">' + esc(t('sale_staff')) + '</span>' : '') +
      '</div>' +
      '<div style="font-size:12px;color:var(--muted);margin-top:4px">' + esc(t('vip_lifetime')) + ': ' + fmt(u.lifetime_total || 0) +
      (u.is_vip ? ' · 💎 ' + esc(t('vip_member')) + (u.vip_code ? ' · ' + esc(t('vip_code')) + ' ' + esc(u.vip_code) : '') + (u.vip_until ? ' — ' + esc(t('vip_valid_until')) + ' ' + esc(u.vip_until.slice(0, 10)) + ' · ' + Math.max(0, Math.ceil((Date.parse(u.vip_until) - Date.now()) / 86400000)) + ' ' + esc(t('vip_days_left')) : '') : '') + (u.vip_birthday ? ' · 🎂 ' + esc(t('vip_birthday')) + ' ' + esc(u.vip_birthday.slice(0, 10)) : '') + '</div>' +
      // fix-batch-80 item 1: VIP actions were owner-only. fix-batch-90
      // (Pyae 2026-12-02): managers can GRANT a VIP card (first grant
      // only). fix-batch-91: managers can also EXTEND a VIP card (+1 yr
      // from the current expiry, or from today if expired). fix-batch-109
      // (Pyae 2026-12-10): managers can also set a birthday, but ONLY
      // the first time (the customer has none yet). Revoke, expiry-edit
      // and changing an existing birthday stay owner-only; the server
      // enforces the same split (403).
      ((isOwner || isManager) ?
      '<div class="row-flex" style="margin-top:8px;flex-wrap:wrap">' +
      ((isOwner || !u.is_vip) ? '<button type="button" class="btn btn-outline btn-sm" data-vipgrant="' + esc(u.phone) + '" data-isvip="' + (u.is_vip ? '1' : '0') + '">' + esc(u.is_vip ? t('vip_revoke') : t('vip_grant')) + '</button>' : '') +
      (u.is_vip ? '<button type="button" class="btn btn-outline btn-sm" data-vipextend="' + esc(u.phone) + '">' + esc(t('vip_extend')) + '</button>' : '') +
      (isOwner && u.is_vip ? '<button type="button" class="btn btn-outline btn-sm" data-vipexpiryedit="' + esc(u.phone) + '">' + esc(t('vip_expiry_edit')) + '</button>' : '') +
      ((isOwner || (isManager && u.is_vip && !u.vip_birthday)) ? '<label class="bday-field">🎂 ' + esc(t('vip_birthday')) + ' <input type="date" value="' + esc(u.vip_birthday || '') + '" data-vipbday="' + esc(u.phone) + '"></label>' +
      '<button type="button" class="btn btn-outline btn-sm" data-vipbdaysave="' + esc(u.phone) + '">' + esc(t('save')) + '</button>' : '') +
      '</div>' +
      // VIP expiry form (fix-batch-69): grant opens it with the default
      // (today + 1 year); edit opens it prefilled with the current date.
      // Quick chips set the date; the summary shows days left live.
      // Managers never need it for a VIP (extend takes no date), so it
      // renders only for the owner or for a grant.
      ((isOwner || !u.is_vip) ? '<div data-vipexpiryform="' + esc(u.phone) + '" data-vipexpirymode="' + (u.is_vip ? 'edit' : 'grant') + '" data-vipexpirycurrent="' + esc(u.vip_until ? u.vip_until.slice(0, 10) : '') + '" data-vipbdayhas="' + (u.vip_birthday ? '1' : '') + '" hidden style="margin-top:10px">' +
      '<div style="font-size:13px;color:var(--muted);margin-bottom:6px">' + esc(t('vip_expiry_hint')) + '</div>' +
      '<div class="row-flex">' +
      '<label class="bday-field">' + esc(t('vip_expiry_date')) + ' <input type="date" value="' + (u.is_vip && u.vip_until ? esc(u.vip_until.slice(0, 10)) : vipDefaultExpiry()) + '" data-vipexpiryinput="' + esc(u.phone) + '"></label>' +
      '</div>' +
      // fix-batch-109: grant mode also takes the birthday (first set only
      // for managers; the save handler only sends it when the customer
      // has none yet). Edit mode needs no copy — the standalone birthday
      // field above already covers it.
      (!u.is_vip ? '<div class="row-flex" style="margin-top:6px"><label class="bday-field">🎂 ' + esc(t('vip_birthday')) + ' <input type="date" value="' + esc(u.vip_birthday || '') + '" data-vipbdayform="' + esc(u.phone) + '"></label></div>' : '') +
      '<div class="row-flex" style="margin-top:6px">' +
      '<button type="button" class="chip" data-vipexpirychip="6" data-phone="' + esc(u.phone) + '">' + esc(t('vip_chip_6mo')) + '</button>' +
      '<button type="button" class="chip" data-vipexpirychip="12" data-phone="' + esc(u.phone) + '">' + esc(t('vip_chip_1yr')) + '</button>' +
      '<button type="button" class="chip" data-vipexpirychip="24" data-phone="' + esc(u.phone) + '">' + esc(t('vip_chip_2yr')) + '</button>' +
      (u.is_vip && u.vip_until ? '<button type="button" class="chip" data-vipexpirychip="current" data-phone="' + esc(u.phone) + '">' + esc(t('vip_chip_from_current')) + '</button>' : '') +
      '</div>' +
      '<div data-vipexpirysummary="' + esc(u.phone) + '" style="font-size:13px;color:var(--muted);margin-top:6px"></div>' +
      '<div class="row-flex" style="margin-top:8px"><button type="button" class="btn btn-primary btn-sm" data-vipexpirysave="' + esc(u.phone) + '">' + esc(u.is_vip ? t('save') : t('vip_grant')) + '</button></div>' +
      '</div>' : '') : '') +
      '<div class="row-flex" style="margin-top:10px;flex-wrap:wrap">' +
      '<button type="button" class="btn btn-outline btn-sm" data-mgpw="' + esc(u.phone) + '">' + esc(t('set_password')) + '</button>' +
      (isOwner && !u.is_owner ? '<button type="button" class="btn btn-outline btn-sm" data-mgmgr="' + esc(u.phone) + '" data-ismgr="' + (u.is_manager ? '1' : '0') + '">' + esc(u.is_manager ? t('remove_manager') : t('make_manager')) + '</button>' : '') +
      (isOwner && !u.is_owner && !u.is_manager ? '<button type="button" class="btn btn-outline btn-sm" data-mgstaff="' + esc(u.phone) + '" data-isstaff="' + (u.is_sale_staff ? '1' : '0') + '">' + esc(u.is_sale_staff ? t('remove_staff') : t('make_staff')) + '</button>' : '') +
      (isOwner && !u.is_owner ? '<button type="button" class="btn btn-outline btn-sm" data-mguserdel="' + esc(u.phone) + '">🗑️ ' + esc(t('user_delete')) + '</button>' : '') +
      '</div>' +
      '<div data-pwform="' + esc(u.phone) + '" hidden style="margin-top:10px"><div class="row-flex">' +
      '<input type="text" placeholder="' + esc(t('new_password')) + '" style="flex:1;padding:10px 12px;border:1.5px solid var(--line);border-radius:10px;min-width:140px">' +
      '<button type="button" class="btn btn-primary btn-sm" data-pwsave="' + esc(u.phone) + '">' + esc(t('save')) + '</button>' +
      '</div><div style="margin-top:6px;color:var(--muted);font-size:13px">' + esc(t('pw_reset_hint')) + '</div></div>' +
      '<div data-nameform="' + esc(u.phone) + '" hidden style="margin-top:10px"><div class="row-flex">' +
      '<input type="text" value="' + esc(u.name || '') + '" style="flex:1;padding:8px 10px;border:1.5px solid var(--line);border-radius:10px;min-width:140px">' +
      '<button type="button" class="btn btn-primary btn-sm" data-namesave="' + esc(u.phone) + '">' + esc(t('save')) + '</button>' +
      '</div></div>' +
      '</div>').join('');
    $$('[data-mgpw]', wrap).forEach((b) => b.addEventListener('click', () => {
      const form = wrap.querySelector('[data-pwform="' + b.dataset.mgpw + '"]');
      if (form) form.hidden = !form.hidden;
    }));
    $$('[data-pwsave]', wrap).forEach((b) => b.addEventListener('click', async () => {
      const form = wrap.querySelector('[data-pwform="' + b.dataset.pwsave + '"]');
      const inp = form ? form.querySelector('input') : null;
      const val = inp ? inp.value.trim() : '';
      if (val.length < 4) { toast(t('password_too_short')); return; }
      try {
        await api('/manage/users/' + encodeURIComponent(b.dataset.pwsave) + '/password', { method: 'PATCH', body: JSON.stringify({ password: val }), idempotent: true });
        toast(t('password_changed'));
        if (form) form.hidden = true;
        if (inp) inp.value = '';
      } catch (e) { toast(e.status === 403 ? t('owner_only') : t('error_load')); }
    }));
    // Customer-name edit (fix-batch-60): pencil toggles the inline form;
    // saving PATCHes /manage/users/:phone/name and reloads the list so
    // the corrected name shows everywhere (rows, VIP card, orders).
    $$('[data-mgname]', wrap).forEach((b) => b.addEventListener('click', () => {
      const form = wrap.querySelector('[data-nameform="' + b.dataset.mgname + '"]');
      if (form) form.hidden = !form.hidden;
    }));
    $$('[data-namesave]', wrap).forEach((b) => b.addEventListener('click', async () => {
      const form = wrap.querySelector('[data-nameform="' + b.dataset.namesave + '"]');
      const inp = form ? form.querySelector('input') : null;
      const val = inp ? inp.value.trim() : '';
      if (!val) { toast(t('name_empty')); return; }
      try {
        await api('/manage/users/' + encodeURIComponent(b.dataset.namesave) + '/name', { method: 'PATCH', body: JSON.stringify({ name: val }), idempotent: true });
        toast(t('name_updated'));
        loadMgUsers(true);
      } catch (e) { toast(e.status === 403 ? t('owner_only') : t('error_load')); }
    }));
    // Delete a user (fix-batch-71): owner only, one tap + confirm. The
    // server refuses VIPs, users with orders, the owner and self-deletes —
    // the toast names the reason so the owner knows why it stayed.
    $$('[data-mguserdel]', wrap).forEach((b) => b.addEventListener('click', async () => {
      if (!window.confirm(t('user_delete_confirm') + ' — ' + b.dataset.mguserdel + '?')) return;
      try {
        await api('/manage/users/' + encodeURIComponent(b.dataset.mguserdel), { method: 'DELETE', idempotent: true });
        toast(t('user_deleted'));
        loadMgUsers(true);
      } catch (e) {
        const code = (e && e.data && e.data.error) || '';
        toast(code === 'has_orders' ? t('user_delete_has_orders') : code === 'is_vip' ? t('user_delete_is_vip') : code === 'cannot_delete_owner' ? t('user_delete_cannot_owner') : code === 'cannot_delete_self' ? t('user_delete_cannot_self') : e.status === 403 ? t('owner_only') : t('error_load'));
      }
    }));
    // VIP controls (fix-batch-52): grant/revoke + birthday (admin-only) +
    // manual 1-year extension. The user list reloads so the badge, expiry
    // and lifetime total stay in sync.
    // fix-batch-69: granting opens the expiry form instead of granting at
    // once — the admin picks the real expiry date from the physical card
    // (default: today + 1 year). Revoking still confirms and PATCHes
    // {is_vip:false} directly.
    $$('[data-vipgrant]', wrap).forEach((b) => b.addEventListener('click', async () => {
      const makeVip = b.dataset.isvip !== '1';
      if (!makeVip) {
        if (!window.confirm(t('vip_revoke') + ' — ' + b.dataset.vipgrant + '?')) return;
        try {
          await api('/manage/users/' + encodeURIComponent(b.dataset.vipgrant) + '/vip', { method: 'PATCH', body: JSON.stringify({ is_vip: false }), idempotent: true });
          toast(t('saved'));
          loadMgUsers(true);
        } catch (e) { toast(t('error_load')); }
        return;
      }
      const form = wrap.querySelector('[data-vipexpiryform="' + b.dataset.vipgrant + '"]');
      if (form) { form.hidden = !form.hidden; paintVipExpirySummary(wrap, b.dataset.vipgrant); }
    }));
    $$('[data-vipextend]', wrap).forEach((b) => b.addEventListener('click', async () => {
      if (!window.confirm(t('vip_extend') + ' — ' + b.dataset.vipextend + '?')) return;
      try {
        await api('/manage/users/' + encodeURIComponent(b.dataset.vipextend) + '/vip-extend', { method: 'POST', body: JSON.stringify({}) });
        toast(t('vip_extended'));
        loadMgUsers(true);
      } catch (e) { toast(t('error_load')); }
    }));
    // fix-batch-69: expiry form — edit button opens it prefilled with the
    // current date; chips set the date from today (or from the current
    // expiry); save PATCHes the date (granting at the same time for a
    // non-VIP). The list reloads so the row shows the new date + days left.
    $$('[data-vipexpiryedit]', wrap).forEach((b) => b.addEventListener('click', () => {
      const form = wrap.querySelector('[data-vipexpiryform="' + b.dataset.vipexpiryedit + '"]');
      if (form) { form.hidden = !form.hidden; paintVipExpirySummary(wrap, b.dataset.vipexpiryedit); }
    }));
    $$('[data-vipexpiryinput]', wrap).forEach((inp) => inp.addEventListener('change', () => paintVipExpirySummary(wrap, inp.dataset.vipexpiryinput)));
    $$('[data-vipexpirychip]', wrap).forEach((b) => b.addEventListener('click', () => {
      const phone = b.dataset.phone;
      const form = wrap.querySelector('[data-vipexpiryform="' + phone + '"]');
      const inp = wrap.querySelector('[data-vipexpiryinput="' + phone + '"]');
      if (!form || !inp) return;
      let v = '';
      if (b.dataset.vipexpirychip === 'current') v = vipAddMonths(form.dataset.vipexpirycurrent || '', 12);
      else v = vipAddMonths(vipDateStr(new Date()), Number(b.dataset.vipexpirychip) || 0);
      if (v) { inp.value = v; paintVipExpirySummary(wrap, phone); }
    }));
    $$('[data-vipexpirysave]', wrap).forEach((b) => b.addEventListener('click', async () => {
      const phone = b.dataset.vipexpirysave;
      const form = wrap.querySelector('[data-vipexpiryform="' + phone + '"]');
      const inp = wrap.querySelector('[data-vipexpiryinput="' + phone + '"]');
      const v = inp ? inp.value.trim() : '';
      if (!vipValidDateStr(v)) { toast(t('vip_invalid_date')); return; }
      const isGrant = form && form.dataset.vipexpirymode === 'grant';
      try {
        // fix-batch-109: a birthday typed in the grant form rides along
        // only when the customer has none yet (first set); the server
        // 403s any other manager birthday change.
        const bdayInp = wrap.querySelector('[data-vipbdayform="' + phone + '"]');
        const bdayVal = bdayInp ? bdayInp.value.trim() : '';
        const body = isGrant ? { is_vip: true, vip_until: v } : { vip_until: v };
        if (isGrant && bdayVal && vipValidDateStr(bdayVal) && !(form && form.dataset.vipbdayhas)) body.vip_birthday = bdayVal;
        await api('/manage/users/' + encodeURIComponent(phone) + '/vip', { method: 'PATCH', body: JSON.stringify(body), idempotent: true });
        toast(t(isGrant ? 'vip_granted' : 'vip_expiry_updated'));
        loadMgUsers(true);
      } catch (e) { toast(t('error_load')); }
    }));
    $$('[data-vipbdaysave]', wrap).forEach((b) => b.addEventListener('click', async () => {
      const inp = wrap.querySelector('[data-vipbday="' + b.dataset.vipbdaysave + '"]');
      const val = inp ? inp.value.trim() : '';
      // fix-batch-109: a manager's field only exists when there is no
      // birthday yet, so an empty save from a manager is a no-op, not a
      // clear (clearing stays owner-only on the server too).
      if (!val && !isOwner) { toast(t('vip_invalid_date')); return; }
      try {
        await api('/manage/users/' + encodeURIComponent(b.dataset.vipbdaysave) + '/vip', { method: 'PATCH', body: JSON.stringify({ vip_birthday: val || null }), idempotent: true });
        toast(t('saved'));
        loadMgUsers(true);
      } catch (e) { toast(t('error_load')); }
    }));
    $$('[data-mgmgr]', wrap).forEach((b) => b.addEventListener('click', async () => {
      try {
        if (b.dataset.ismgr === '1') await api('/manage/managers/' + encodeURIComponent(b.dataset.mgmgr), { method: 'DELETE', idempotent: true });
        else await api('/manage/managers', { method: 'POST', body: JSON.stringify({ phone: b.dataset.mgmgr }) });
        toast(t('saved'));
        loadMgManagers();
        loadMgUsers(true);
      } catch (e) { toast(e.status === 404 ? t('user_not_found') : t('error_load')); }
    }));
    $$('[data-mgstaff]', wrap).forEach((b) => b.addEventListener('click', async () => {
      try {
        if (b.dataset.isstaff === '1') await api('/manage/sale-staff/' + encodeURIComponent(b.dataset.mgstaff), { method: 'DELETE', idempotent: true });
        else await api('/manage/sale-staff', { method: 'POST', body: JSON.stringify({ phone: b.dataset.mgstaff }) });
        toast(t('saved'));
        loadMgStaff();
        loadMgUsers(true);
      } catch (e) { toast(e.status === 404 ? t('user_not_found') : t('error_load')); }
    }));
  } catch (e) {
    wrap.innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>';
  }
}

/* ---------------- manage: activity log (owner only) ---------------- */
const ACTIVITY_ACTIONS = ['order_create', 'order_status', 'order_edit', 'order_coupon', 'order_delete', 'password_reset', 'manager_add', 'manager_remove', 'staff_add', 'staff_remove', 'product_create', 'product_update', 'product_photo_add', 'product_photo_remove', 'coupon_create', 'coupon_delete', 'payments_update', 'app_links_update', 'woocommerce_settings', 'woocommerce_import', 'image_migrate'];
function activityLabel(a) { return t('action_' + a); }
let mgActivity = { q: '', action: '', offset: 0, items: [] };
async function renderManageActivity(body) {
  body.innerHTML =
    '<div class="mg-card"><div class="row-flex">' +
    '<input id="mgActSearch" type="search" placeholder="' + esc(t('search_activity')) + '" style="flex:1;padding:10px 12px;border:1.5px solid var(--line);border-radius:10px;min-width:160px">' +
    '<select id="mgActFilter" style="padding:10px 12px;border:1.5px solid var(--line);border-radius:10px">' +
    '<option value="">' + esc(t('all_actions')) + '</option>' +
    ACTIVITY_ACTIONS.map((a) => '<option value="' + a + '">' + esc(activityLabel(a)) + '</option>').join('') +
    '</select>' +
    '<button class="btn btn-primary" type="button" id="mgActSearchBtn">' + esc(t('search_btn')) + '</button>' +
    '</div><div id="mgActWrap" style="margin-top:12px"></div>' +
    '<div class="center" style="margin-top:12px"><button class="btn btn-outline" type="button" id="mgActMoreBtn">' + esc(t('more')) + '</button></div></div>';
  mgActivity = { q: '', action: '', offset: 0, items: [] };
  // Jumped here from an order's History button: search that voucher no.
  if (state.activityPrefill) {
    mgActivity.q = state.activityPrefill;
    $('#mgActSearch').value = state.activityPrefill;
    state.activityPrefill = null;
  }
  const doSearch = () => {
    mgActivity.q = $('#mgActSearch').value.trim();
    mgActivity.action = $('#mgActFilter').value;
    mgActivity.offset = 0; mgActivity.items = [];
    loadMgActivity(true);
  };
  $('#mgActSearchBtn').addEventListener('click', doSearch);
  $('#mgActSearch').addEventListener('keydown', (e) => { if (e.key === 'Enter') doSearch(); });
  $('#mgActFilter').addEventListener('change', doSearch);
  $('#mgActMoreBtn').addEventListener('click', () => loadMgActivity(false));
  loadMgActivity(true);
}
async function loadMgActivity(reset) {
  const wrap = $('#mgActWrap');
  if (!wrap) return;
  if (reset) { mgActivity.offset = 0; mgActivity.items = []; wrap.innerHTML = '<div class="loading">' + esc(t('loading')) + '</div>'; }
  const params = new URLSearchParams({ limit: String(PAGE), offset: String(mgActivity.offset) });
  if (mgActivity.q) params.set('q', mgActivity.q);
  if (mgActivity.action) params.set('action', mgActivity.action);
  try {
    const data = await api('/manage/activity?' + params.toString());
    const items = data.activity || [];
    if (reset) mgActivity.items = items; else mgActivity.items = mgActivity.items.concat(items);
    mgActivity.offset += items.length;
    const moreBtn = $('#mgActMoreBtn');
    if (moreBtn) moreBtn.style.display = (data.total != null && mgActivity.offset < data.total) ? '' : 'none';
    if (!mgActivity.items.length) { wrap.innerHTML = '<div class="empty">' + esc(t('no_activity')) + '</div>'; return; }
    wrap.innerHTML = mgActivity.items.map((e) =>
      '<div class="mg-card" style="margin-bottom:10px">' +
      '<div class="kv-row"><span><strong>' + esc(e.user_name || '') + '</strong> — ' + esc(e.user_phone || '') + '</span><span style="color:var(--muted);font-size:12px">' + esc(fmtDate(e.created_at)) + '</span></div>' +
      '<div style="margin-top:4px"><span class="badge" style="background:#FDE7F0;color:var(--pink)">' + esc(activityLabel(e.action)) + '</span>' +
      (e.target_id ? ' <strong>' + esc(e.target_id) + '</strong>' : '') + '</div>' +
      (e.details ? '<div style="margin-top:4px;color:var(--muted);font-size:13px">' + esc(e.details) + '</div>' : '') +
      '</div>').join('');
  } catch (e) {
    wrap.innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>';
  }
}

let mgDashPeriod = 'today';
async function renderManageDashboard(body) {
  body.innerHTML =
    '<div class="chips" id="mgDashChips">' +
    ['today', 'week', 'month', 'all'].map((p) =>
      '<button type="button" class="chip' + (mgDashPeriod === p ? ' active' : '') + '" data-dashperiod="' + p + '">' + esc(t('period_' + p)) + '</button>').join('') +
    '</div><div id="mgDashStats" style="margin-top:12px"><div class="loading">' + esc(t('loading')) + '</div></div>';
  const load = async () => {
    const box = $('#mgDashStats');
    try {
      const s = await api('/manage/stats?period=' + mgDashPeriod);
      const card = (num, lbl) => '<div class="stat"><div class="num">' + num + '</div><div class="lbl">' + esc(lbl) + '</div></div>';
      box.innerHTML =
        '<div class="stat-grid">' +
        card(esc(String(s.orders || 0)), t('orders')) +
        card(fmt(s.revenue || 0), t('sales')) +
        card(fmt(s.avg_order || 0), t('avg_order')) +
        card(esc(String(s.pending || 0)), t('pending_orders')) +
        '</div><div class="stat-grid" style="margin-top:12px">' +
        card(esc(String(s.products || 0)), t('products')) +
        card(esc(String(s.users || 0)), t('customers')) +
        '</div>';
    } catch (e) {
      box.innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>';
    }
  };
  $$('#mgDashChips .chip').forEach((chip) => chip.addEventListener('click', () => {
    mgDashPeriod = chip.getAttribute('data-dashperiod');
    $$('#mgDashChips .chip').forEach((c) => c.classList.toggle('active', c === chip));
    load();
  }));
  await load();
}
let mgCatalog = { q: '', filter: 'all', brands: [], offset: 0, items: [] };
// --- Brand / category rename (fix-batch-41) ---
// Renames a brand (or stored category) on EVERY product that carries it.
// The panel lists each value with its product count; the server applies the
// rename, updates coupon brand scoping, and logs one activity entry.
async function renameCatalogValue(kind, from, to) {
  return api('/manage/' + (kind === 'brand' ? 'brands' : 'categories') + '/rename', { method: 'POST', body: JSON.stringify({ from, to }) });
}
let mgRenameBrands = [], mgRenameCats = [];
async function renderRenamePanel() {
  const box = $('#mgRenamePanel');
  if (!box) return;
  box.innerHTML = '<div class="loading">' + esc(t('loading')) + '</div>';
  try {
    const [brands, cats] = await Promise.all([api('/brands'), api('/manage/category-values')]);
    mgRenameBrands = brands || [];
    mgRenameCats = cats || [];
    const opts = (list) => list.map((v) => '<option value="' + esc(v.name) + '">' + esc(v.name) + ' (' + v.count + ')</option>').join('');
    // fix-batch-80 item 3: rename rows a touch smaller — 13px labels and
    // fields, small ပြင်မယ် buttons (they were big pink pills).
    const row = (kind, list, labelKey) =>
      '<div style="font-weight:700;font-size:13px;margin-bottom:6px">' + esc(t(labelKey)) + '</div>' +
      '<div class="row-flex">' +
      '<select id="mgRename' + (kind === 'brand' ? 'Brand' : 'Cat') + 'From" style="flex:1;padding:8px 10px;border:1.5px solid var(--line);border-radius:10px;min-width:120px;font-size:13px">' + opts(list) + '</select>' +
      '<input id="mgRename' + (kind === 'brand' ? 'Brand' : 'Cat') + 'To" type="text" placeholder="' + esc(t('rename_new_name')) + '" style="flex:1;padding:8px 10px;border:1.5px solid var(--line);border-radius:10px;min-width:120px;font-size:13px">' +
      '<button class="btn btn-primary btn-sm" type="button" id="mgRename' + (kind === 'brand' ? 'Brand' : 'Cat') + 'Btn">' + esc(t('rename_btn')) + '</button>' +
      '</div>';
    box.innerHTML =
      '<div style="border:1.5px solid var(--line);border-radius:12px;padding:12px">' +
      '<div style="font-weight:800;font-size:14px;margin-bottom:10px">' + esc(t('rename_title')) + '</div>' +
      row('brand', mgRenameBrands, 'brand') +
      '<div style="height:10px"></div>' +
      row('category', mgRenameCats, 'category') +
      '<div id="mgRenameResult" style="margin-top:10px"></div></div>';
    const wire = (kind) => {
      const cap = kind === 'brand' ? 'Brand' : 'Cat';
      $('#mgRename' + cap + 'Btn').addEventListener('click', async () => {
        const from = $('#mgRename' + cap + 'From').value;
        const to = $('#mgRename' + cap + 'To').value.trim();
        const list = kind === 'brand' ? mgRenameBrands : mgRenameCats;
        const entry = list.find((v) => v.name === from);
        const result = $('#mgRenameResult');
        if (!to) { result.innerHTML = '<div class="error-box">' + esc(t('fill_all')) + '</div>'; return; }
        if (!entry || !confirm(from + ' → ' + to + ' (' + entry.count + ' ' + t('products') + ')')) return;
        result.innerHTML = '<div class="loading">' + esc(t('loading')) + '</div>';
        try {
          const res = await renameCatalogValue(kind, from, to);
          result.innerHTML = '<div style="color:green;font-weight:700">' + esc(t('rename_done')) + ' — ' + res.changed + ' ' + esc(t('products')) + '</div>';
          $('#mgRename' + cap + 'To').value = '';
          await renderRenamePanel();
          state.brands = []; state.categories = [];
          loadBrands(); loadMgCatalog(true);
        } catch (e) {
          // Show the REAL error (HTTP status + server message, or the
          // timeout message) instead of the generic line — a rename that
          // fails live needs its cause visible, not hidden.
          const detail = (e && e.status) ? ('HTTP ' + e.status + ' — ' + (e.message || t('error_load'))) : (e && e.message ? e.message : t('error_load'));
          result.innerHTML = '<div class="error-box">' + esc(detail) + '</div>';
        }
      });
    };
    wire('brand');
    wire('category');
  } catch (e) {
    box.innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>';
  }
}
async function renderManageCatalog(body) {
  body.innerHTML =
    '<div class="mg-card"><div class="row-flex">' +
    '<input id="mgSearch" type="search" placeholder="' + esc(t('search_products')) + '" style="flex:1;padding:10px 12px;border:1.5px solid var(--line);border-radius:10px;min-width:160px">' +
    '<button class="btn btn-primary" type="button" id="mgSearchBtn">' + esc(t('search_btn')) + '</button>' +
    (window.Html5Qrcode ? '<button class="btn btn-outline" type="button" id="mgScanBtn">📷 ' + esc(t('scan')) + '</button>' : '') +
    '</div><button class="btn btn-primary btn-block" type="button" id="mgAddBtn" style="margin-top:10px">+ ' + esc(t('add_product')) + '</button>' +
    '<div class="row-flex" style="margin-top:10px">' +
    '<button class="btn btn-outline" type="button" id="mgExportBtn" style="flex:1">' + esc(t('excel_export')) + '</button>' +
    '<button class="btn btn-outline" type="button" id="mgImportBtn" style="flex:1">' + esc(t('excel_import')) + '</button>' +
    '</div><input id="mgImportFile" type="file" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" hidden>' +
    '<div id="mgExcelPanel" style="margin-top:10px"></div>' +
    '<div id="mgRenamePanel" style="margin-top:12px"></div>' +
    '<div class="chips" style="margin-top:10px" id="mgBrandChips"></div>' +
    '<div class="chips" style="margin-top:10px" id="mgFilterChips">' +
    '<button type="button" class="chip active" data-mgfilter="all">' + esc(t('filter_all')) + ' <span data-mgcount="all"></span></button>' +
    '<button type="button" class="chip" data-mgfilter="in">' + esc(t('filter_in_stock')) + ' <span data-mgcount="in_stock"></span></button>' +
    '<button type="button" class="chip" data-mgfilter="out">' + esc(t('filter_out_stock')) + ' <span data-mgcount="out_of_stock"></span></button>' +
    '<button type="button" class="chip" data-mgfilter="sale">' + esc(t('filter_sale')) + ' <span data-mgcount="sale"></span></button>' +
    '<button type="button" class="chip" data-mgfilter="paused">' + esc(t('filter_paused')) + ' <span data-mgcount="paused"></span></button>' +
    '</div><div id="mgTableWrap" class="table-wrap mg-cat-wrap" style="margin-top:12px"></div>' +
    '<div class="center" style="margin-top:12px"><button class="btn btn-outline" type="button" id="mgMoreBtn">' + esc(t('more')) + '</button></div>' +
    '<input id="mgPhotoInput" type="file" accept="image/*" hidden></div>';
  mgCatalog = { q: '', filter: 'all', brands: [], offset: 0, items: [] };
  // Brand chips (fix-batch-67): multi-select — tap 2-3 brands and the
  // list shows only those; the Excel export follows the same selection.
  renderMgBrandChips();
  loadBrands().then(renderMgBrandChips);
  const doSearch = () => {
    mgCatalog.q = $('#mgSearch').value.trim();
    mgCatalog.offset = 0; mgCatalog.items = [];
    loadMgCatalog(true);
  };
  $('#mgSearchBtn').addEventListener('click', doSearch);
  $('#mgSearch').addEventListener('keydown', (e) => { if (e.key === 'Enter') doSearch(); });
  const mgScanBtn = $('#mgScanBtn');
  if (mgScanBtn) mgScanBtn.addEventListener('click', () => openBarcodeScanner((code) => { $('#mgSearch').value = code; doSearch(); }));
  $('#mgAddBtn').addEventListener('click', openAddProduct);
  // --- Catalog Excel export / import ---
  let mgImportFile = null;
  function excelFieldLabel(field) {
    return field === 'price' ? t('price') : field === 'sale_price' ? t('sale_price') : t('stock_qty');
  }
  function renderExcelPreview(d) {
    const panel = $('#mgExcelPanel');
    const fieldLine = (c) => esc(c.name) + ' — ' + esc(excelFieldLabel(c.field)) + ': ' + (c.from == null ? '—' : esc(String(c.from))) + ' → ' + esc(String(c.to));
    let html = '<div class="mg-card" style="margin-top:0"><h3>' + esc(t('excel_preview')) + '</h3>' +
      '<div class="meta-line">' + esc(t('excel_to_change')) + ': ' + d.products_changed + ' · ' + esc(t('price')) + ': ' + d.counts.price + ' · ' + esc(t('sale_price')) + ': ' + d.counts.sale_price + ' · ' + esc(t('stock_qty')) + ': ' + d.counts.stock + ' · ' + esc(t('excel_skipped')) + ': ' + d.skipped_total + '</div>';
    if (d.changes.length) html += '<div style="font-size:13px;margin-top:8px">' + d.changes.slice(0, 10).map(fieldLine).join('<br>') + (d.changes.length > 10 ? '<br>…' : '') + '</div>';
    else html += '<div class="meta-line" style="margin-top:8px">' + esc(t('excel_no_changes')) + '</div>';
    if (d.skipped.length) html += '<div style="font-size:13px;margin-top:8px;color:var(--muted)">' + d.skipped.slice(0, 10).map((s) => esc(t('excel_reason_' + s.reason) || s.reason) + (s.name ? ' — ' + esc(s.name) : '') + (s.id ? ' (' + esc(String(s.id)) + ')' : '')).join('<br>') + (d.skipped.length > 10 ? '<br>…' : '') + '</div>';
    html += '<div class="row-flex" style="margin-top:10px"><button class="btn btn-primary" type="button" id="mgExcelApply" ' + (d.products_changed ? '' : 'disabled') + '>' + esc(t('excel_apply')) + '</button>' +
      '<button class="btn btn-outline" type="button" id="mgExcelCancel">' + esc(t('excel_cancel')) + '</button></div></div>';
    panel.innerHTML = html;
    $('#mgExcelCancel').addEventListener('click', () => { panel.innerHTML = ''; mgImportFile = null; });
    const applyBtn = $('#mgExcelApply');
    if (applyBtn) applyBtn.addEventListener('click', async () => {
      if (!mgImportFile) return;
      applyBtn.disabled = true;
      try {
        const res = await fetch('/api/manage/products/import?dry_run=0', { method: 'POST', headers: { Authorization: 'Bearer ' + state.token, 'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }, body: mgImportFile });
        const r = await res.json();
        if (!res.ok) throw new Error((r && r.error) || ('HTTP ' + res.status));
        panel.innerHTML = '<div class="meta-line">' + esc(t('excel_imported')) + ' — ' + r.products_changed + '</div>';
        mgImportFile = null;
        loadMgCatalog(true); loadBrands(); loadTypes(); loadHomeGrid(true);
      } catch (e) { panel.innerHTML = '<div class="error-box">' + esc(t('error_load')) + (e && e.message ? ' (' + esc(e.message) + ')' : '') + '</div>'; }
    });
  }
  $('#mgExportBtn').addEventListener('click', async () => {
    try {
      // Export follows the brand chips: selected brands only, or
      // everything when nothing is selected (fix-batch-67).
      const brandQ = (mgCatalog.brands && mgCatalog.brands.length) ? ('?brand=' + encodeURIComponent(mgCatalog.brands.join(','))) : '';
      const res = await fetch('/api/manage/products/export' + brandQ, { headers: { Authorization: 'Bearer ' + state.token } });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const blob = await res.blob();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      const cd = res.headers.get('content-disposition') || '';
      const m = cd.match(/filename="([^"]+)"/);
      a.download = m ? m[1] : 'beauty-me-catalog.xlsx';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    } catch (e) { toast(t('error_load')); }
  });
  $('#mgImportBtn').addEventListener('click', () => { $('#mgImportFile').click(); });
  $('#mgImportFile').addEventListener('change', async () => {
    const f = $('#mgImportFile').files[0];
    $('#mgImportFile').value = '';
    if (!f) return;
    mgImportFile = f;
    const panel = $('#mgExcelPanel');
    panel.innerHTML = '<div class="meta-line">' + esc(t('loading')) + '</div>';
    try {
      const res = await fetch('/api/manage/products/import?dry_run=1', { method: 'POST', headers: { Authorization: 'Bearer ' + state.token, 'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }, body: f });
      const d = await res.json();
      if (!res.ok) throw new Error((d && d.error) || ('HTTP ' + res.status));
      renderExcelPreview(d);
    } catch (e) { panel.innerHTML = '<div class="error-box">' + esc(t('error_load')) + (e && e.message ? ' (' + esc(e.message) + ')' : '') + '</div>'; }
  });
  // Status filter: one list, one tap — and it combines with the search above
  // (e.g. ANUA + ကုန်ပြီ finds the ANUA items to restock). The reset reloads
  // from offset 0, so the list can never vanish the way it did in v15.
  $$('[data-mgfilter]').forEach((b) => b.addEventListener('click', () => {
    mgCatalog.filter = b.dataset.mgfilter;
    $$('[data-mgfilter]').forEach((x) => x.classList.toggle('active', x === b));
    loadMgCatalog(true);
  }));
  $('#mgMoreBtn').addEventListener('click', () => loadMgCatalog(false));
  $('#mgPhotoInput').addEventListener('change', async () => {
    const input = $('#mgPhotoInput');
    const file = input.files && input.files[0];
    const pid = input.dataset.pid;
    input.value = '';
    if (!file || !pid) return;
    try {
      const dataUrl = await downscaleImage(file);
      const res = await api('/manage/products/' + encodeURIComponent(pid) + '/image', { method: 'POST', body: JSON.stringify({ image_data: dataUrl }), idempotent: true });
      const item = mgCatalog.items.find((x) => String(x.id) === pid);
      if (item) item.image_url = res.image_url || dataUrl;
      paintMgCatalog();
      toast(t('saved'));
    } catch (e) { toast(t('error_load')); }
  });
  loadMgCatalog(true);
  renderRenamePanel();
}
// Downscale a picked photo to max `max`px JPEG before upload — keeps the
// upload small and the stored image a sensible size for product cards.
// The hero banner uses a bigger max (1200) so it stays sharp full-width.
function downscaleImage(file, max) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const limit = max || 800;
        const scale = Math.min(1, limit / Math.max(img.naturalWidth, img.naturalHeight));
        const w = Math.max(1, Math.round(img.naturalWidth * scale));
        const h = Math.max(1, Math.round(img.naturalHeight * scale));
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        resolve(c.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => reject(new Error('bad_image'));
      img.src = reader.result;
    };
    reader.onerror = () => reject(new Error('bad_image'));
    reader.readAsDataURL(file);
  });
}
// Add a NEW product from Manage: name + brand + price (+ optional sale
// price, stock, photo, and size/shade options). With options, the price
// comes from the options and the sale-price field hides (sale prices do not
// apply to option lines at checkout). After saving, the filter resets to
// All so the new product is visible right away.
// Barcode scanner (fix-batch-51): the phone camera reads a barcode into a
// field. html5-qrcode is bundled locally (public/html5-qrcode.min.js) — no
// CDN needed. A barcode's check digit means a misread fails instead of
// filling a wrong number. If the library or the camera is unavailable, the
// scan buttons stay hidden and typing still works.
let scanQr = null;
function openBarcodeScanner(onDecoded) {
  if (!window.Html5Qrcode) { toast(t('scan_failed')); return; }
  let modal = $('#scanModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'scanModal';
    modal.className = 'scan-modal';
    modal.innerHTML = '<div class="scan-box"><h3>' + esc(t('scan_title')) + '</h3>' +
      '<div id="scanReader"></div>' +
      '<div class="meta-line" style="margin-top:8px">' + esc(t('scan_hint')) + '</div>' +
      '<button class="btn btn-outline btn-block" type="button" id="scanClose" style="margin-top:10px">' + esc(t('cancel')) + '</button></div>';
    document.body.appendChild(modal);
    modal.querySelector('#scanClose').addEventListener('click', closeBarcodeScanner);
  }
  // fix-batch-79 item 8: the scanner MUST open above the topmost overlay.
  // openOverlay() numbers its overlays from layerZ = 100 upward (the Add
  // Product modal sits at 103+), while this modal's stylesheet z-index is
  // only 70 — so it always opened UNDER the form, invisible, and staff
  // could never aim the camera, so no barcode ever reached the SKU box.
  // Raise it above the current top layer on open; reset on close.
  modal.style.zIndex = String(layerZ + 2);
  modal.style.display = 'flex';
  const qr = new Html5Qrcode('scanReader');
  scanQr = qr;
  qr.start({ facingMode: 'environment' }, { fps: 10, qrbox: { width: 250, height: 140 }, formatsToSupport: [Html5QrcodeSupportedFormats.EAN_13, Html5QrcodeSupportedFormats.EAN_8, Html5QrcodeSupportedFormats.UPC_A, Html5QrcodeSupportedFormats.UPC_E, Html5QrcodeSupportedFormats.CODE_128, Html5QrcodeSupportedFormats.CODE_39] }, (text) => {
    const code = String(text || '').trim();
    if (!code) return;
    closeBarcodeScanner();
    onDecoded(code);
  }, () => {}).catch(() => { closeBarcodeScanner(); toast(t('scan_failed')); });
}
async function closeBarcodeScanner() {
  const modal = $('#scanModal');
  if (modal) { modal.style.display = 'none'; modal.style.zIndex = ''; }
  if (scanQr) { try { await scanQr.stop(); } catch (e) {} try { scanQr.clear(); } catch (e) {} scanQr = null; }
}
async function openAddProduct() {
  if (!state.brands || !state.brands.length) {
    try { state.brands = await api('/brands'); } catch (e) { state.brands = []; }
  }
  if (!state.categories || !state.categories.length) {
    try { state.categories = await api('/categories'); } catch (e) { state.categories = []; }
  }
  const brandOpts = (state.brands || []).map((b) => '<option value="' + esc(b.name) + '">' + esc(b.name) + '</option>').join('');
  const catOpts = (state.categories || []).map((c) => '<option value="' + esc(c.label) + '">' + esc(c.label) + '</option>').join('');
  $('#addProductTitle').textContent = t('add_product');
  $('#addProductBody').innerHTML =
    '<div class="field"><label>' + esc(t('product_name')) + ' *</label><input id="apName" type="text" placeholder="e.g. ANUA Heartleaf Toner 200 ml"></div>' +
    '<div class="field"><label>' + esc(t('brand')) + ' *</label><select id="apBrand">' + brandOpts + '<option value="__new">' + esc(t('new_brand')) + '</option></select></div>' +
    '<div class="field" id="apNewBrandField" hidden><label>' + esc(t('new_brand')) + '</label><input id="apNewBrand" type="text" placeholder="e.g. MEDICUBE"></div>' +
    '<div class="field"><label>' + esc(t('category')) + '</label><select id="apCategory">' + catOpts + '<option value="__new">' + esc(t('new_category')) + '</option></select></div>' +
    '<div class="field" id="apNewCatField" hidden><label>' + esc(t('new_category')) + '</label><input id="apNewCategory" type="text" placeholder="e.g. Toner"></div>' +
    '<div class="field"><label>' + esc(t('description')) + '</label><input id="apNote" type="text" placeholder="e.g. Skin type — all skin types"></div>' +
    '<div class="field"><label>' + esc(t('price')) + ' (Ks) *</label><input id="apPrice" type="number" min="1" step="500" placeholder="67000"></div>' +
    '<div class="field" id="apSaleField"><label>' + esc(t('sale_price')) + ' (Ks)</label><input id="apSale" type="number" min="0" step="500" placeholder=""></div>' +
    '<div class="field" id="apSaleLimitField"><label>' + esc(t('sale_limit_qty')) + '</label><input id="apSaleLimit" type="number" min="1" step="1" placeholder="—"><div class="hint">' + esc(t('sale_limit_hint')) + '</div></div>' +
    '<div class="field"><label>' + esc(t('stock_qty')) + '</label><input id="apStock" type="number" min="0" step="1" placeholder="—"></div>' +
    '<div class="field"><label>' + esc(t('sku')) + '</label><div style="display:flex;gap:6px"><input id="apSku" type="text" placeholder="e.g. 8809213803383" style="flex:1;min-width:0">' + (window.Html5Qrcode ? '<button type="button" class="btn btn-outline" id="apScanBtn">📷 ' + esc(t('scan')) + '</button>' : '') + '</div></div>' +
    '<div class="field"><label>' + esc(t('add_photo')) + '</label><input id="apPhoto" type="file" accept="image/*"><div id="apPhotoPreview" style="margin-top:8px"></div></div>' +
    '<div class="field"><label>' + esc(t('select_option')) + '</label><div id="apOptions"></div><button type="button" class="btn btn-outline" id="apAddOpt" style="margin-top:6px">+ ' + esc(t('add_option')) + '</button></div>' +
    '<div class="error-box" id="apError" hidden></div>' +
    '<button class="btn btn-primary btn-block" type="button" id="apSubmit">' + esc(t('add_product')) + '</button>';
  $('#apBrand').addEventListener('change', () => { $('#apNewBrandField').hidden = $('#apBrand').value !== '__new'; });
  const syncApCatField = () => { $('#apNewCatField').hidden = $('#apCategory').value !== '__new'; };
  $('#apCategory').addEventListener('change', syncApCatField);
  syncApCatField();
  const syncApSaleField = () => { const hasOpts = $('#apOptions').children.length > 0; $('#apSaleField').hidden = hasOpts; $('#apSaleLimitField').hidden = hasOpts; };
  const addOptRow = () => {
    const row = document.createElement('div');
    row.className = 'ap-opt-row';
    // fb123: same deterministic pattern as the catalog option rows —
    // label + price/sale/limit/stock on line 1 (label own line on
    // phones, boxes shrink instead of wrapping), barcode + 📷 + ✕ on
    // their own line below. Layout lives in styles.css (.ap-opt-row).
    row.innerHTML =
      '<input type="text" data-aplabel placeholder="' + esc(t('option_label')) + '" style="padding:8px 10px;border:1.5px solid var(--line);border-radius:8px">' +
      '<input type="number" min="1" step="500" data-apprice placeholder="Ks" style="padding:8px 10px;border:1.5px solid var(--line);border-radius:8px">' +
      // fb111: each new option can carry its own sale price.
      '<input type="number" min="0" step="500" data-apsale placeholder="' + esc(t('sale_price')) + '" style="padding:8px 10px;border:1.5px solid var(--line);border-radius:8px">' +
      // fb118: each new option can carry its own sale limit.
      '<input type="number" min="1" step="1" data-aplmit placeholder="' + esc(t('sale_limit_qty')) + '" style="padding:8px 10px;border:1.5px solid var(--line);border-radius:8px">' +
      '<input type="number" min="0" step="1" data-apstock placeholder="—" style="padding:8px 10px;border:1.5px solid var(--line);border-radius:8px">' +
      '<span class="ap-opt-skuwrap">' +
      '<input type="text" data-apsku placeholder="SKU" style="padding:8px 10px;border:1.5px solid var(--line);border-radius:8px">' +
      // fb119: each new option gets its own 📷 scan button, like #apSku.
      (window.Html5Qrcode ? '<button type="button" data-apscansku title="' + esc(t('scan_title')) + '" style="border:1.5px solid var(--line);background:#fff;border-radius:8px;padding:8px 10px;font-size:14px;flex:none">📷</button>' : '') +
      '<button type="button" data-aprm style="border:0;background:none;color:var(--muted);font-size:16px;padding:0 4px;flex:none">✕</button>' +
      '</span>';
    row.querySelector('[data-aprm]').addEventListener('click', () => { row.remove(); syncApSaleField(); });
    // fb119: scan fills THIS row's SKU input (rows are added/removed
    // dynamically, so the handler is attached per row at creation).
    const apScan = row.querySelector('[data-apscansku]');
    if (apScan) apScan.addEventListener('click', () => openBarcodeScanner((code) => { const inp = row.querySelector('[data-apsku]'); if (inp) { inp.value = code; inp.scrollIntoView({ block: 'nearest' }); } }));
    $('#apOptions').appendChild(row);
    syncApSaleField();
  };
  $('#apAddOpt').addEventListener('click', addOptRow);
  let apPhotoData = null;
  $('#apPhoto').addEventListener('change', async () => {
    const f = $('#apPhoto').files && $('#apPhoto').files[0];
    if (!f) { apPhotoData = null; $('#apPhotoPreview').innerHTML = ''; return; }
    try {
      apPhotoData = await downscaleImage(f);
      $('#apPhotoPreview').innerHTML = '<img src="' + esc(apPhotoData) + '" style="width:80px;height:80px;object-fit:cover;border-radius:8px">';
    } catch (e) { apPhotoData = null; $('#apPhotoPreview').innerHTML = ''; }
  });
  $('#apSubmit').addEventListener('click', async () => {
    const err = $('#apError'); err.hidden = true;
    const name = $('#apName').value.trim();
    const brandSel = $('#apBrand').value;
    const brand = brandSel === '__new' ? $('#apNewBrand').value.trim() : brandSel;
    const catSel = $('#apCategory').value;
    const category = catSel === '__new' ? $('#apNewCategory').value.trim() : catSel;
    const price = Number($('#apPrice').value);
    const saleRaw = $('#apSale').value.trim();
    // fb117: sale limit qty — blank = no limit, integer >= 1 = cap.
    const limitRaw = $('#apSaleLimit').value.trim();
    const limitVal = limitRaw === '' ? null : Number(limitRaw);
    const stockRaw = $('#apStock').value.trim();
    const options = $$('#apOptions .ap-opt-row').map((row) => ({
      label: row.querySelector('[data-aplabel]').value.trim(),
      price: Number(row.querySelector('[data-apprice]').value),
      sale_price: row.querySelector('[data-apsale]').value.trim() === '' ? null : Number(row.querySelector('[data-apsale]').value),
      // fb118: per-option sale limit — blank = no limit for this option.
      sale_limit_qty: row.querySelector('[data-aplmit]').value.trim() === '' ? null : Number(row.querySelector('[data-aplmit]').value),
      stock: row.querySelector('[data-apstock]').value.trim() === '' ? null : Number(row.querySelector('[data-apstock]').value),
      sku: row.querySelector('[data-apsku]').value.trim() || null,
    }));
    const stockVal = stockRaw === '' ? null : Number(stockRaw);
    const badOptLimit = options.some((o) => o.sale_limit_qty !== null && (!Number.isInteger(o.sale_limit_qty) || o.sale_limit_qty < 1));
    if (!name || !brand || (!options.length && (!price || price <= 0)) ||
      options.some((o) => !o.label || !o.price || o.price <= 0 || (o.stock !== null && (!Number.isInteger(o.stock) || o.stock < 0)) || (o.sale_price !== null && (!Number.isFinite(o.sale_price) || o.sale_price < 0))) ||
      (stockVal !== null && (!Number.isInteger(stockVal) || stockVal < 0)) ||
      (limitVal !== null && (!Number.isInteger(limitVal) || limitVal < 1)) || badOptLimit) {
      err.textContent = ((limitVal !== null && (!Number.isInteger(limitVal) || limitVal < 1)) || badOptLimit) ? t('invalid_sale_limit') : t('fill_all'); err.hidden = false; return;
    }
    const payload = {
      name, brand, category,
      note: $('#apNote').value.trim(),
      price: options.length ? undefined : price,
      sale_price: (options.length || saleRaw === '') ? null : Number(saleRaw),
      sale_limit_qty: limitVal, // fb117
      stock: stockVal,
      sku: $('#apSku').value.trim() || null,
      options: options.length ? options : undefined,
    };
    if (apPhotoData) payload.image_data = apPhotoData;
    const btn = $('#apSubmit'); btn.disabled = true;
    try {
      await api('/manage/products', { method: 'POST', body: JSON.stringify(payload) });
      closeOverlay('#addProductOverlay', '#addProductModal');
      toast(t('product_added'));
      mgCatalog.filter = 'all';
      $$('[data-mgfilter]').forEach((x) => x.classList.toggle('active', x.dataset.mgfilter === 'all'));
      loadMgCatalog(true);
    } catch (e) {
      btn.disabled = false;
      err.textContent = (e.data && e.data.error === 'duplicate_product') ? t('duplicate_product') : (e.data && e.data.error === 'duplicate_sku') ? t('duplicate_sku') : t('error_load');
      err.hidden = false;
    }
  });
  const apScanBtn = $('#apScanBtn');
  // fix-batch-79 item 8: on a successful scan the decoded value goes into
  // THIS form's SKU box, the scanner closes, and the field scrolls back
  // into view so the value is visible in the box.
  if (apScanBtn) apScanBtn.addEventListener('click', () => openBarcodeScanner((code) => { const inp = $('#apSku'); if (inp) { inp.value = code; inp.scrollIntoView({ block: 'nearest' }); } }));
  openOverlay('#addProductOverlay', '#addProductModal');
}
// Edit an existing product: name, brand, category and description.
// The product id (slug) never changes on rename — orders, wishlists and
// carts reference it, and the slug is invisible in the shop. Price, stock
// and photo stay editable inline in the catalog table as before.
// Reuses the Add Product modal shell (#addProductOverlay/#addProductModal).
async function openEditProduct(id) {
  const p = (mgCatalog.items || []).find((x) => String(x.id) === String(id));
  if (!p) { toast(t('error_load')); return; }
  if (!state.brands || !state.brands.length) {
    try { state.brands = await api('/brands'); } catch (e) { state.brands = []; }
  }
  if (!state.categories || !state.categories.length) {
    try { state.categories = await api('/categories'); } catch (e) { state.categories = []; }
  }
  const brandOpts = (state.brands || []).map((b) => '<option value="' + esc(b.name) + '"' + (b.name === p.brand ? ' selected' : '') + '>' + esc(b.name) + '</option>').join('');
  const labels = (state.categories || []).map((c) => c.label);
  // The stored category may be an old POS value (e.g. ANUA, SERUM) that is
  // not one of the 16 clean labels — keep it as the selected option so the
  // form shows what the product has today instead of silently changing it.
  const curCat = p.category || '';
  const catOpts = (curCat && !labels.includes(curCat)
    ? '<option value="' + esc(curCat) + '" selected>' + esc(curCat) + '</option>' : '') +
    labels.map((l) => '<option value="' + esc(l) + '"' + (l === curCat ? ' selected' : '') + '>' + esc(l) + '</option>').join('');
  $('#addProductTitle').textContent = t('edit_product');
  $('#addProductBody').innerHTML =
    '<div class="field"><label>' + esc(t('product_name')) + ' *</label><input id="epName" type="text" value="' + esc(p.name) + '"></div>' +
    '<div class="field"><label>' + esc(t('brand')) + ' *</label><select id="epBrand">' + brandOpts + '<option value="__new">' + esc(t('new_brand')) + '</option></select></div>' +
    '<div class="field" id="epNewBrandField" hidden><label>' + esc(t('new_brand')) + '</label><input id="epNewBrand" type="text" placeholder="e.g. MEDICUBE"></div>' +
    '<div class="field"><label>' + esc(t('category')) + '</label><select id="epCategory">' + catOpts + '<option value="__new">' + esc(t('new_category')) + '</option></select></div>' +
    '<div class="field" id="epNewCatField" hidden><label>' + esc(t('new_category')) + '</label><input id="epNewCategory" type="text" placeholder="e.g. Toner"></div>' +
    '<div class="field"><label>' + esc(t('description')) + '</label><input id="epNote" type="text" value="' + esc(p.note || '') + '" placeholder="e.g. Skin type — all skin types"></div>' +
    // fb117: sale limit qty — blank clears the limit. The sold count
    // comes from the catalog list (sale_sold).
    // fb118: option products set the limit per option in the catalog
    // table (next to each option's sale price), so the product-level
    // field is not shown here — only the hint.
    (Array.isArray(p.options) && p.options.length
      ? '<div class="field"><label>' + esc(t('sale_limit_qty')) + '</label><div class="hint">' + esc(t('sale_limit_opt_hint')) + '</div></div>'
      : '<div class="field"><label>' + esc(t('sale_limit_qty')) + '</label><input id="epSaleLimit" type="number" min="1" step="1" value="' + (p.sale_limit_qty != null ? p.sale_limit_qty : '') + '" placeholder="—">' +
        (p.sale_limit_qty != null ? '<div class="hint">' + esc(t('sale_sold_of').replace('{s}', String(p.sale_sold || 0)).replace('{l}', String(p.sale_limit_qty))) + '</div>' : '<div class="hint">' + esc(t('sale_limit_hint')) + '</div>') + '</div>') +
    '<div class="error-box" id="epError" hidden></div>' +
    '<button class="btn btn-primary btn-block" type="button" id="epSubmit">' + esc(t('save_changes')) + '</button>';
  $('#epBrand').addEventListener('change', () => { $('#epNewBrandField').hidden = $('#epBrand').value !== '__new'; });
  $('#epCategory').addEventListener('change', () => { $('#epNewCatField').hidden = $('#epCategory').value !== '__new'; });
  $('#epSubmit').addEventListener('click', async () => {
    const err = $('#epError'); err.hidden = true;
    const name = $('#epName').value.trim();
    const brandSel = $('#epBrand').value;
    const brand = brandSel === '__new' ? $('#epNewBrand').value.trim() : brandSel;
    const catSel = $('#epCategory').value;
    const category = catSel === '__new' ? $('#epNewCategory').value.trim() : catSel;
    const note = $('#epNote').value.trim();
    // fb117: sale limit qty — blank clears the limit, integer >= 1 = cap.
    // fb118: the field is absent for option products (no product-level
    // limit there), so limitVal stays undefined and is not sent.
    const limitEl = $('#epSaleLimit');
    const limitRaw = limitEl ? limitEl.value.trim() : '';
    const limitVal = limitEl ? (limitRaw === '' ? null : Number(limitRaw)) : undefined;
    if (!name || !brand) { err.textContent = t('fill_all'); err.hidden = false; return; }
    if (limitVal !== undefined && limitVal !== null && (!Number.isInteger(limitVal) || limitVal < 1)) { err.textContent = t('invalid_sale_limit'); err.hidden = false; return; }
    const btn = $('#epSubmit'); btn.disabled = true;
    try {
      const body = { name, brand, category, note };
      if (limitVal !== undefined) body.sale_limit_qty = limitVal;
      const updated = await api('/manage/products/' + encodeURIComponent(p.id), { method: 'PATCH', body: JSON.stringify(body), idempotent: true });
      Object.assign(p, updated);
      paintMgCatalog();
      closeOverlay('#addProductOverlay', '#addProductModal');
      toast(t('saved'));
    } catch (e) {
      btn.disabled = false;
      err.textContent = (e.data && e.data.error === 'duplicate_product') ? t('duplicate_product') : t('error_load');
      err.hidden = false;
    }
  });
  openOverlay('#addProductOverlay', '#addProductModal');
}
async function loadMgCatalog(reset) {
  const wrap = $('#mgTableWrap');
  if (reset) { mgCatalog.offset = 0; mgCatalog.items = []; wrap.innerHTML = '<div class="loading">' + esc(t('loading')) + '</div>'; }
  const params = new URLSearchParams({ limit: String(PAGE), offset: String(mgCatalog.offset) });
  if (mgCatalog.q) params.set('q', mgCatalog.q);
  if (mgCatalog.brands && mgCatalog.brands.length) params.set('brand', mgCatalog.brands.join(','));
  if (mgCatalog.filter === 'in' || mgCatalog.filter === 'out') params.set('stock', mgCatalog.filter);
  if (mgCatalog.filter === 'sale') params.set('sale', '1');
  if (mgCatalog.filter === 'paused') params.set('paused', '1');
  try {
    const data = await api('/manage/products?' + params.toString());
    const items = data.items || [];
    if (data.counts) {
      for (const [k, v] of Object.entries(data.counts)) {
        const el = document.querySelector('[data-mgcount="' + k + '"]');
        if (el) el.textContent = '(' + v + ')';
      }
    }
    if (reset) mgCatalog.items = items; else mgCatalog.items = mgCatalog.items.concat(items);
    mgCatalog.offset += items.length;
    $('#mgMoreBtn').style.display = (data.total != null && mgCatalog.offset < data.total) ? '' : 'none';
    paintMgCatalog();
  } catch (e) {
    if (reset) wrap.innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>';
  }
}
// Brand chips for the catalog (fix-batch-67): multi-select, official 5
// pinned first then A–Z (the /brands list, same as the shop front).
// Tapping a brand toggles it; "Brand အကုန်" clears the selection. The
// selection filters the list AND the Excel export — what you see is what
// you export. Search + status chips still combine with it.
function renderMgBrandChips() {
  const wrap = $('#mgBrandChips');
  if (!wrap) return;
  const brands = state.brands || [];
  const sel = mgCatalog.brands || [];
  let html = '<button type="button" class="chip' + (sel.length ? '' : ' active') + '" data-mgbrand="">' + esc(t('filter_all_brands')) + '</button>';
  html += brands.map((b) => '<button type="button" class="chip' + (sel.includes(b.name) ? ' active' : '') + '" data-mgbrand="' + esc(b.name) + '">' + esc(b.name) + (b.count != null ? ' (' + b.count + ')' : '') + '</button>').join('');
  wrap.innerHTML = html;
  $$('[data-mgbrand]', wrap).forEach((btn) => btn.addEventListener('click', () => {
    const name = btn.dataset.mgbrand;
    if (!name) mgCatalog.brands = [];
    else {
      const i = mgCatalog.brands.indexOf(name);
      if (i >= 0) mgCatalog.brands.splice(i, 1); else mgCatalog.brands.push(name);
    }
    renderMgBrandChips();
    loadMgCatalog(true);
  }));
}
function paintMgCatalog() {
  const wrap = $('#mgTableWrap');
  if (!wrap) return;
  // fix-batch-82: the product delete button is owner-only, like user delete.
  const isOwner = state.user && (state.user.is_owner || state.user.phone === '095117366');
  if (!mgCatalog.items.length) { wrap.innerHTML = '<div class="empty">' + esc(t('empty')) + '</div>'; return; }
  // fb122: sticky desktop table header sits below the sticky site
  // header — measure it instead of hard-coding a height that drifts.
  const appHdr = document.querySelector('.app-header');
  wrap.style.setProperty('--mg-sticky-top', (appHdr ? appHdr.offsetHeight : 0) + 'px');
  // fb120: mg-cat-table + mg-c-* cell classes scope the compact grouped
  // phone layout (styles.css mobile grid: Price+Stock, Sale Price+Sale
  // Limit, 3 toggles in one row). DOM/desktop column order is unchanged;
  // other Manage tables (Devices) keep the plain stacked rows.
  // fb121: option-product rows carry mg-row-opts so phones can hide the
  // product-level summary rows (cheapest price / stock total / "—" sale
  // and limit) that duplicate the option rows in the header cell.
  wrap.innerHTML = '<table class="mg-table mg-cat-table"><thead><tr><th>' + esc(t('products')) + '</th><th>' + esc(t('price')) + '</th><th>' + esc(t('sale_price')) + '</th><th>' + esc(t('sale_limit_qty')) + '</th><th>' + esc(t('stock_qty')) + '</th><th>' + esc(t('selling')) + '</th><th>' + esc(t('sale_featured')) + '</th><th>' + esc(t('best_seller')) + '</th></tr></thead><tbody>' +
    mgCatalog.items.map((p) =>
      '<tr' + (Array.isArray(p.options) && p.options.length ? ' class="mg-row-opts"' : '') + '><td class="mg-c-head"><div style="display:flex;gap:8px;align-items:flex-start">' +
      '<div data-photo="' + esc(String(p.id)) + '" title="' + esc(p.image_url ? t('change_photo') : t('add_photo')) + '" style="flex:none;cursor:pointer">' +
      (p.image_url
        ? '<img src="' + esc(p.image_url) + '" alt="" style="width:44px;height:44px;object-fit:cover;border-radius:8px;border:1px solid var(--line);display:block">'
        : '<span style="width:44px;height:44px;display:flex;align-items:center;justify-content:center;border:1.5px dashed var(--line);border-radius:8px;color:var(--muted);font-size:22px;line-height:1">+</span>') +
      '</div><div style="min-width:0"><strong>' + esc(p.name) + '</strong>' + (p.paused ? ' <span style="background:#FDECEA;color:#C62828;border-radius:999px;padding:2px 8px;font-size:11px;font-weight:700">' + esc(t('paused')) + '</span>' : '') + '<br><span style="color:var(--muted);font-size:12px">' + esc(p.brand || '') + '</span>' +
      ' <button type="button" data-edit="' + esc(String(p.id)) + '" style="border:0;background:none;color:var(--accent);font-size:12px;padding:0 2px;cursor:pointer">✏️ ' + esc(t('edit_product')) + '</button>' +
      // fix-batch-82: small red delete button, owner only — never a big pink
      // pill, so it cannot be tapped by accident. Soft delete on the server:
      // sold vouchers keep the product exactly as it was.
      (isOwner ? ' <button type="button" data-mgproddel="' + esc(String(p.id)) + '" title="' + esc(t('product_delete')) + '" style="border:0;background:none;color:#C62828;font-size:12px;padding:0 2px;cursor:pointer">🗑️ ' + esc(t('product_delete')) + '</button>' : '') +
      (p.image_url ? ' <button type="button" data-rmphoto="' + esc(String(p.id)) + '" title="' + esc(t('remove_photo')) + '" style="border:0;background:none;color:var(--muted);font-size:13px;padding:0 2px">✕</button>' : '') +
      (Array.isArray(p.options) && p.options.length ? '' :
        '<div class="mg-sku-row" style="display:flex;gap:6px;align-items:center;margin-top:4px">' +
        '<input type="text" value="' + esc(p.sku || '') + '" placeholder="SKU / Barcode" data-sku="' + esc(String(p.id)) + '" style="flex:1;min-width:0;padding:6px 8px;border:1.5px solid var(--line);border-radius:8px;font-size:12px">' +
        (window.Html5Qrcode ? '<button type="button" data-scansku="' + esc(String(p.id)) + '" title="' + esc(t('scan_title')) + '" style="border:1.5px solid var(--line);background:#fff;border-radius:8px;padding:6px 8px;font-size:14px;flex:none">📷</button>' : '') +
        '</div>') +
      (Array.isArray(p.options) && p.options.length ? '<div style="margin-top:6px">' + p.options.map((o, oi) =>
        // fix-batch-80 item 4: option rows get their own classes — on a
        // narrow Android screen the label takes its own line and the three
        // inputs share the line below, so nothing is cut off or overlaps.
        // fb111: a fourth input — the option's OWN sale price.
        // fb118: a fifth input — the option's OWN sale limit qty, with
        // the sold count beside it when a limit is set.
        // fb123: deterministic rows on every screen (Pyae's iPhone /
        // Android / desktop screenshots all wrapped differently):
        // label + price/sale/limit/stock on line 1 (label own line on
        // phones, the 4 boxes always one row), barcode + 📷 together
        // on their own line below, like individual products. The sold
        // note gets its own line under the numeric row so it can never
        // break the 4-across row. Layout lives in styles.css
        // (.mg-opt-skuwrap / .mg-opt-sold).
        '<div class="mg-opt-row"><span class="mg-opt-label">' + esc(o.label) + '</span>' +
        '<input class="mg-opt-price" type="number" min="1" step="500" value="' + o.price + '" data-optprice="' + esc(String(p.id)) + '" data-label="' + esc(o.label) + '">' +
        '<input class="mg-opt-sale" type="number" min="0" step="500" value="' + (o.sale_price != null ? o.sale_price : (oi === optionSalePrefillIdx(p) ? p.sale_price : '')) + '" placeholder="—" title="' + esc(t('sale_price')) + '" data-optsale="' + esc(String(p.id)) + '" data-label="' + esc(o.label) + '">' +
        '<input class="mg-opt-limit" type="number" min="1" step="1" value="' + (o.sale_limit_qty != null ? o.sale_limit_qty : '') + '" placeholder="—" title="' + esc(t('sale_limit_qty')) + '" data-optlimit="' + esc(String(p.id)) + '" data-label="' + esc(o.label) + '">' +
        (o.sale_limit_qty != null ? '<span class="mg-opt-sold" style="font-size:11px;color:var(--muted)">' + esc(t('sale_sold_of').replace('{s}', String(o.sale_sold || 0)).replace('{l}', String(o.sale_limit_qty))) + '</span>' : '') +
        '<input class="mg-opt-stock" type="number" min="0" step="1" value="' + (o.stock != null ? o.stock : '') + '" placeholder="—" title="' + esc(t('stock_qty')) + ' — 0 = ' + esc(t('out_stock')) + '" data-optstock="' + esc(String(p.id)) + '" data-label="' + esc(o.label) + '">' +
        '<span class="mg-opt-skuwrap">' +
        '<input class="mg-opt-sku" type="text" value="' + esc(o.sku || '') + '" placeholder="SKU" data-optsku="' + esc(String(p.id)) + '" data-label="' + esc(o.label) + '">' +
        // fb119: each option SKU gets its own 📷 scan button, like the
        // main SKU above — same style, same Html5Qrcode condition.
        (window.Html5Qrcode ? '<button type="button" data-scanoptsku="' + esc(String(p.id)) + '" data-label="' + esc(o.label) + '" title="' + esc(t('scan_title')) + '" style="border:1.5px solid var(--line);background:#fff;border-radius:8px;padding:6px 8px;font-size:14px;flex:none">📷</button>' : '') +
        '</span></div>').join('') + '</div>' : '') +
      '</div></div></td>' +
      // fb122: variation rows leave the product-level price/sale/limit
      // cells blank on desktop too (stock total below stays) — the
      // cheapest-price text and dashes only duplicated the option rows.
      '<td class="mg-c-price" data-label="' + esc(t('price')) + '">' + (Array.isArray(p.options) && p.options.length
        ? ''
        : '<input type="number" min="1" step="500" value="' + p.price + '" data-price="' + esc(String(p.id)) + '" style="width:92px;padding:6px 8px;border:1.5px solid var(--line);border-radius:8px">') + '</td>' +
      '<td class="mg-c-sale" data-label="' + esc(t('sale_price')) + '">' + (Array.isArray(p.options) && p.options.length
        // fb111: option products keep their sale per option (the boxes
        // under the name) — a product-level value here would set a price
        // nothing charges.
        ? ''
        : '<input type="number" min="0" step="500" value="' + (p.sale_price != null ? p.sale_price : '') + '" placeholder="—" data-sale="' + esc(String(p.id)) + '">') + '</td>' +
      // fb117: sale limit qty — one cap per product. Blank = no limit.
      // The sold count comes from the server (sale_sold on the manage
      // list). fb118: option products keep their limits per option (the
      // boxes under the name) — a product-level value here would set a
      // cap nothing charges, so the cell stays blank like sale_price.
      '<td class="mg-c-limit" data-label="' + esc(t('sale_limit_qty')) + '">' + (Array.isArray(p.options) && p.options.length
        ? ''
        : '<input type="number" min="1" step="1" value="' + (p.sale_limit_qty != null ? p.sale_limit_qty : '') + '" placeholder="—" data-limit="' + esc(String(p.id)) + '" style="width:64px;padding:6px 8px;border:1.5px solid var(--line);border-radius:8px">' +
          (p.sale_limit_qty != null ? '<div style="font-size:11px;color:var(--muted);margin-top:2px">' + esc(t('sale_sold_of').replace('{s}', String(p.sale_sold || 0)).replace('{l}', String(p.sale_limit_qty))) + '</div>' : '')) + '</td>' +
      '<td class="mg-c-stock" data-label="' + esc(t('stock_qty')) + '">' + (Array.isArray(p.options) && p.options.length
        // Option products keep stock per option (inputs under the name); the
        // cell just shows the total of the managed option stocks.
        ? '<strong>' + esc(String(p.options.every((o) => o.stock == null) ? '—' : p.options.reduce((a, o) => a + (o.stock || 0), 0))) + '</strong>'
        // Empty = not managed on the website (today's behaviour); 0 = sold out.
        : '<input type="number" min="0" step="1" value="' + (p.stock != null ? p.stock : '') + '" placeholder="—" data-stock="' + esc(String(p.id)) + '" style="width:76px;padding:6px 8px;border:1.5px solid var(--line);border-radius:8px">') + '</td>' +
      // Selling switch (fix-batch-66): ON = selling, OFF = paused. Pausing
      // overrides stock — the product reads sold out to customers and
      // cannot be ordered — but the stock number stays untouched, so
      // unpausing restores it. One tap, no edit form.
      '<td class="mg-c-selling" data-label="' + esc(t('selling')) + '"><button type="button" class="toggle' + (p.paused ? '' : ' on') + '" data-tgl="paused" data-id="' + esc(String(p.id)) + '" aria-label="' + esc(t('selling')) + '"></button></td>' +
      '<td class="mg-c-salefeatured" data-label="' + esc(t('sale_featured')) + '"><button type="button" class="toggle' + (p.sale_featured ? ' on' : '') + '" data-tgl="sale_featured" data-id="' + esc(String(p.id)) + '" aria-label="' + esc(t('sale_featured')) + '"></button></td>' +
      '<td class="mg-c-bestseller" data-label="' + esc(t('best_seller')) + '"><button type="button" class="toggle' + (p.best_seller ? ' on' : '') + '" data-tgl="best_seller" data-id="' + esc(String(p.id)) + '" aria-label="' + esc(t('best_seller')) + '"></button></td>' +
      '</tr>').join('') + '</tbody></table>';
  $$('[data-sale]', wrap).forEach((inp) => {
    inp.addEventListener('change', async () => {
      const val = inp.value === '' ? null : Number(inp.value);
      try {
        await api('/manage/products/' + encodeURIComponent(inp.dataset.sale), { method: 'PATCH', body: JSON.stringify({ sale_price: val }), idempotent: true });
        toast(t('saved'));
      } catch (e) { toast(t('error_load')); }
    });
  });
  // fb117: sale limit qty — blank clears the limit, integer >= 1 sets
  // the cap. 0 / negative / non-integer is refused client-side (the
  // server refuses it too).
  $$('[data-limit]', wrap).forEach((inp) => {
    inp.addEventListener('change', async () => {
      const raw = inp.value.trim();
      const val = raw === '' ? null : Number(raw);
      if (val !== null && (!Number.isInteger(val) || val < 1)) { toast(t('invalid_sale_limit')); paintMgCatalog(); return; }
      try {
        const updated = await api('/manage/products/' + encodeURIComponent(inp.dataset.limit), { method: 'PATCH', body: JSON.stringify({ sale_limit_qty: val }), idempotent: true });
        const item = mgCatalog.items.find((x) => String(x.id) === inp.dataset.limit);
        if (item && updated) { Object.assign(item, updated); paintMgCatalog(); }
        toast(t('saved'));
      } catch (e) { toast((e.data && e.data.error === 'invalid_sale_limit') ? t('invalid_sale_limit') : t('error_load')); paintMgCatalog(); }
    });
  });
  // Selling price: editable for single-price products. For products with
  // options the customer pays the OPTION price, so each option has its own
  // price input under the product name instead.
  $$('[data-price]', wrap).forEach((inp) => {
    inp.addEventListener('change', async () => {
      const val = Number(inp.value);
      if (!val || val <= 0) { toast(t('error_load')); paintMgCatalog(); return; }
      try {
        await api('/manage/products/' + encodeURIComponent(inp.dataset.price), { method: 'PATCH', body: JSON.stringify({ price: val }), idempotent: true });
        const item = mgCatalog.items.find((x) => String(x.id) === inp.dataset.price);
        if (item) item.price = val;
        paintMgCatalog();
        toast(t('saved'));
      } catch (e) { toast(t('error_load')); paintMgCatalog(); }
    });
  });
  $$('[data-optprice]', wrap).forEach((inp) => {
    inp.addEventListener('change', async () => {
      const val = Number(inp.value);
      if (!val || val <= 0) { toast(t('error_load')); paintMgCatalog(); return; }
      try {
        const updated = await api('/manage/products/' + encodeURIComponent(inp.dataset.optprice), { method: 'PATCH', body: JSON.stringify({ option_prices: { [inp.dataset.label]: val } }), idempotent: true });
        const item = mgCatalog.items.find((x) => String(x.id) === inp.dataset.optprice);
        if (item && updated) { Object.assign(item, updated); paintMgCatalog(); }
        toast(t('saved'));
      } catch (e) { toast(t('error_load')); paintMgCatalog(); }
    });
  });
  // fb111: per-option sale price — sends the FULL map so a prefilled
  // cheapest-option sale (carried over from the old product-level sale
  // price) is persisted, not lost. Empty = no sale for that option.
  $$('[data-optsale]', wrap).forEach((inp) => {
    inp.addEventListener('change', async () => {
      const pid = inp.dataset.optsale;
      const map = {};
      let bad = false;
      $$('[data-optsale="' + pid + '"]', wrap).forEach((el) => {
        const raw = el.value.trim();
        const v = raw === '' ? null : Number(raw);
        if (v !== null && (!Number.isFinite(v) || v < 0)) bad = true;
        map[el.dataset.label] = v;
      });
      if (bad) { toast(t('error_load')); paintMgCatalog(); return; }
      try {
        const updated = await api('/manage/products/' + encodeURIComponent(pid), { method: 'PATCH', body: JSON.stringify({ option_sale_prices: map }), idempotent: true });
        const item = mgCatalog.items.find((x) => String(x.id) === pid);
        if (item && updated) { Object.assign(item, updated); paintMgCatalog(); }
        toast(t('saved'));
      } catch (e) { toast(t('error_load')); paintMgCatalog(); }
    });
  });
  // fb118: per-option sale limit — sends the FULL map so editing one
  // option never loses the others' limits. Empty = no limit for that
  // option. The PATCH also clears any stale product-level limit.
  $$('[data-optlimit]', wrap).forEach((inp) => {
    inp.addEventListener('change', async () => {
      const pid = inp.dataset.optlimit;
      const map = {};
      let bad = false;
      $$('[data-optlimit="' + pid + '"]', wrap).forEach((el) => {
        const raw = el.value.trim();
        const v = raw === '' ? null : Number(raw);
        if (v !== null && (!Number.isInteger(v) || v < 1)) bad = true;
        map[el.dataset.label] = v;
      });
      if (bad) { toast(t('invalid_sale_limit')); paintMgCatalog(); return; }
      try {
        const updated = await api('/manage/products/' + encodeURIComponent(pid), { method: 'PATCH', body: JSON.stringify({ option_sale_limits: map }), idempotent: true });
        const item = mgCatalog.items.find((x) => String(x.id) === pid);
        if (item && updated) {
          // The PATCH response is the stored record — it carries no
          // per-option sold counts, so keep the ones the list had and
          // recompute the remaining from the new limit.
          const oldOpts = item.options || [];
          Object.assign(item, updated);
          if (Array.isArray(item.options)) item.options.forEach((o) => {
            const old = oldOpts.find((x) => x.label === o.label);
            if (old && old.sale_sold != null) {
              o.sale_sold = old.sale_sold;
              if (o.sale_limit_qty != null) o.sale_remaining = Math.max(0, o.sale_limit_qty - old.sale_sold);
            }
          });
          paintMgCatalog();
        }
        toast(t('saved'));
      } catch (e) { toast((e.data && e.data.error === 'invalid_sale_limit') ? t('invalid_sale_limit') : t('error_load')); paintMgCatalog(); }
    });
  });
  // Website stock: empty = not managed on the website, 0 = sold out.
  // A customer order takes units out of this number; cancelling returns them.
  $$('[data-stock]', wrap).forEach((inp) => {
    inp.addEventListener('change', async () => {
      const raw = inp.value.trim();
      const val = raw === '' ? null : Number(raw);
      if (val !== null && (!Number.isInteger(val) || val < 0)) { toast(t('error_load')); paintMgCatalog(); return; }
      try {
        const updated = await api('/manage/products/' + encodeURIComponent(inp.dataset.stock), { method: 'PATCH', body: JSON.stringify({ stock: val }), idempotent: true });
        const item = mgCatalog.items.find((x) => String(x.id) === inp.dataset.stock);
        if (item && updated) { Object.assign(item, updated); paintMgCatalog(); }
        toast(t('saved'));
      } catch (e) { toast(t('error_load')); paintMgCatalog(); }
    });
  });
  $$('[data-optstock]', wrap).forEach((inp) => {
    inp.addEventListener('change', async () => {
      const raw = inp.value.trim();
      const val = raw === '' ? null : Number(raw);
      if (val !== null && (!Number.isInteger(val) || val < 0)) { toast(t('error_load')); paintMgCatalog(); return; }
      try {
        const updated = await api('/manage/products/' + encodeURIComponent(inp.dataset.optstock), { method: 'PATCH', body: JSON.stringify({ option_stock: { [inp.dataset.label]: val } }), idempotent: true });
        const item = mgCatalog.items.find((x) => String(x.id) === inp.dataset.optstock);
        if (item && updated) { Object.assign(item, updated); paintMgCatalog(); }
        toast(t('saved'));
      } catch (e) { toast(t('error_load')); paintMgCatalog(); }
    });
  });
  $$('[data-tgl]', wrap).forEach((btn) => {
    btn.addEventListener('click', async () => {
      const field = btn.dataset.tgl;
      const on = !btn.classList.contains('on');
      // The selling switch reads the other way round: ON = selling, so the
      // stored flag (paused) is the opposite of the switch position.
      const val = field === 'paused' ? !on : on;
      try {
        // fix-batch-80 item 5: use the returned product — unpausing an
        // unmanaged item restores in_stock server-side, and the row must
        // repaint from the fresh record, not stale local state.
        const updated = await api('/manage/products/' + encodeURIComponent(btn.dataset.id), { method: 'PATCH', body: JSON.stringify({ [field]: val }), idempotent: true });
        btn.classList.toggle('on', on);
        // Pausing also flips the red tag in the row, so repaint it.
        if (field === 'paused') {
          const item = mgCatalog.items.find((x) => String(x.id) === btn.dataset.id);
          if (item) { Object.assign(item, updated || { paused: val }); paintMgCatalog(); }
        }
      } catch (e) { toast(t('error_load')); }
    });
  });
  // SKU / barcode (fix-batch-51): editable inline, like price and stock.
  // A duplicate barcode is refused by the server (duplicate_sku).
  $$('[data-sku]', wrap).forEach((inp) => {
    inp.addEventListener('change', async () => {
      const val = inp.value.trim();
      try {
        await api('/manage/products/' + encodeURIComponent(inp.dataset.sku), { method: 'PATCH', body: JSON.stringify({ sku: val || null }), idempotent: true });
        const item = mgCatalog.items.find((x) => String(x.id) === inp.dataset.sku);
        if (item) item.sku = val || null;
        toast(t('saved'));
      } catch (e) { toast((e.data && e.data.error === 'duplicate_sku') ? t('duplicate_sku') : t('error_load')); paintMgCatalog(); }
    });
  });
  $$('[data-optsku]', wrap).forEach((inp) => {
    inp.addEventListener('change', async () => {
      const val = inp.value.trim();
      try {
        const updated = await api('/manage/products/' + encodeURIComponent(inp.dataset.optsku), { method: 'PATCH', body: JSON.stringify({ option_skus: { [inp.dataset.label]: val || null } }), idempotent: true });
        const item = mgCatalog.items.find((x) => String(x.id) === inp.dataset.optsku);
        if (item && updated) { Object.assign(item, updated); paintMgCatalog(); }
        toast(t('saved'));
      } catch (e) { toast((e.data && e.data.error === 'duplicate_sku') ? t('duplicate_sku') : t('error_load')); paintMgCatalog(); }
    });
  });
  $$('[data-scansku]', wrap).forEach((b) => {
    b.addEventListener('click', () => openBarcodeScanner((code) => {
      const inp = wrap.querySelector('[data-sku="' + b.dataset.scansku + '"]');
      if (!inp) return;
      inp.value = code;
      inp.dispatchEvent(new Event('change'));
    }));
  });
  // fb119: per-option SKU scan buttons — fill THAT option's SKU input
  // (the input in the same .mg-opt-row) and fire change, so the existing
  // data-optsku handler PATCHes option_skus, duplicate_sku toast included.
  $$('[data-scanoptsku]', wrap).forEach((b) => {
    b.addEventListener('click', () => openBarcodeScanner((code) => {
      const row = b.closest('.mg-opt-row');
      const inp = row ? row.querySelector('[data-optsku]') : null;
      if (!inp) return;
      inp.value = code;
      inp.dispatchEvent(new Event('change'));
    }));
  });
  // Photo upload: tap a thumbnail (or the + box) to pick a photo for that product.
  $$('[data-photo]', wrap).forEach((th) => th.addEventListener('click', () => {
    const input = $('#mgPhotoInput');
    if (!input) return;
    input.dataset.pid = th.dataset.photo;
    input.click();
  }));
  $$('[data-rmphoto]', wrap).forEach((b) => b.addEventListener('click', async () => {
    if (!window.confirm(t('remove_photo') + '?')) return;
    try {
      await api('/manage/products/' + encodeURIComponent(b.dataset.rmphoto) + '/image', { method: 'DELETE', idempotent: true });
      const item = mgCatalog.items.find((x) => String(x.id) === b.dataset.rmphoto);
      if (item) item.image_url = null;
      paintMgCatalog();
      toast(t('deleted'));
    } catch (e) { toast(t('error_load')); }
  }));
  // Edit name / brand / category / description for a product.
  $$('[data-edit]', wrap).forEach((b) => b.addEventListener('click', () => openEditProduct(b.dataset.edit)));
  // Delete a product (fix-batch-82): owner only, confirm first — the
  // confirm names the guarantee (sold vouchers never change). One tap
  // alone never deletes anything.
  $$('[data-mgproddel]', wrap).forEach((b) => b.addEventListener('click', async () => {
    const item = mgCatalog.items.find((x) => String(x.id) === b.dataset.mgproddel);
    if (!window.confirm(t('product_delete_confirm') + (item ? '\n' + item.name : ''))) return;
    try {
      await api('/manage/products/' + encodeURIComponent(b.dataset.mgproddel), { method: 'DELETE', idempotent: true });
      toast(t('product_deleted'));
      loadMgCatalog(true);
    } catch (e) { toast(e.status === 403 ? t('owner_only') : t('error_load')); }
  }));
}
async function renderManageCoupons(body) {
  body.innerHTML = '<div class="mg-card"><h3>Coupons</h3>' +
    '<div class="row-flex">' +
    '<input id="cpCode" type="text" placeholder="' + esc(t('coupon_code')) + '" style="text-transform:uppercase;padding:10px 12px;border:1.5px solid var(--line);border-radius:10px;flex:1;min-width:170px">' +
    '<select id="cpType" style="padding:10px;border:1.5px solid var(--line);border-radius:10px;width:150px;flex-shrink:0"><option value="percent">' + esc(t('percent')) + '</option><option value="fixed">' + esc(t('fixed')) + '</option></select>' +
    '<input id="cpValue" type="number" min="0" placeholder="' + esc(t('coupon_value')) + '" style="padding:10px 12px;border:1.5px solid var(--line);border-radius:10px;width:110px">' +
    '</div>' +
    '<div style="margin-top:14px;font-weight:700">' + esc(t('coupon_validity')) + '</div>' +
    '<div class="cp-date-row" style="margin-top:6px">' +
    '<label style="flex:1;min-width:280px;max-width:320px"><span style="font-size:13px;color:var(--muted)">' + esc(t('coupon_valid_from')) + '</span>' +
    '<input id="cpValidFrom" type="datetime-local" style="width:100%;padding:8px 10px;border:1.5px solid var(--line);border-radius:10px;margin-top:4px;font-size:13px;background:#fff;text-align:left"></label>' +
    '<label style="flex:1;min-width:280px;max-width:320px"><span style="font-size:13px;color:var(--muted)">' + esc(t('coupon_valid_until')) + '</span>' +
    '<input id="cpValidUntil" type="datetime-local" style="width:100%;padding:8px 10px;border:1.5px solid var(--line);border-radius:10px;margin-top:4px;font-size:13px;background:#fff;text-align:left"></label></div>' +
    '<div style="margin-top:4px;font-size:12px;color:var(--muted)">' + esc(t('coupon_validity_hint')) + '</div>' +
    '<div style="margin-top:14px;font-weight:700">' + esc(t('coupon_usage_limit')) + '</div>' +
    '<div class="row-flex" style="margin-top:6px"><input id="cpUsageLimit" type="number" min="1" placeholder="' + esc(t('coupon_usage_limit')) + '" style="padding:10px 12px;border:1.5px solid var(--line);border-radius:10px;width:140px">' +
    '<label style="display:flex;align-items:center;gap:8px;font-size:14px"><input id="cpNewOnly" type="checkbox" style="width:18px;height:18px"> ' + esc(t('coupon_new_customer_only')) + '</label></div>' +
    '<div style="margin-top:4px;font-size:12px;color:var(--muted)">' + esc(t('coupon_usage_limit_hint')) + '</div>' +
    '<div style="margin-top:10px"><label style="display:flex;gap:8px;align-items:flex-start;font-size:14px"><input id="cpStackable" type="checkbox" style="width:18px;height:18px;margin-top:2px"> <span>' + esc(t('coupon_stackable')) + '<br><span style="font-size:12px;color:var(--muted)">' + esc(t('coupon_stackable_hint')) + '</span></span></label></div>' +
    '<div style="margin-top:14px;font-weight:700">' + esc(t('coupon_scope')) + '</div>' +
    '<div style="margin-top:8px;font-size:13px;color:var(--muted)">' + esc(t('scope_brands')) + '</div>' +
    '<div id="cpBrandChips" class="chips" style="margin-top:4px"></div>' +
    '<div style="margin-top:10px;font-size:13px;color:var(--muted)">' + esc(t('scope_products')) + '</div>' +
    '<div class="row-flex" style="margin-top:4px"><input id="cpProdSearch" type="search" placeholder="' + esc(t('search_products_ph')) + '" style="flex:1;padding:10px 12px;border:1.5px solid var(--line);border-radius:10px;min-width:140px">' +
    '<button class="btn btn-outline" type="button" id="cpProdSearchBtn">' + esc(t('search_btn')) + '</button></div>' +
    '<div id="cpProdResults" style="margin-top:6px"></div>' +
    '<div id="cpProdPicked" style="margin-top:6px"></div>' +
    '<div style="margin-top:4px;font-size:12px;color:var(--muted)">' + esc(t('coupon_product_qty_hint')) + '</div>' +
    '<div style="margin-top:10px;font-size:13px;color:var(--muted)">' + esc(t('scope_customers')) + '</div>' +
    '<div class="row-flex" style="margin-top:4px"><input id="cpCustPhone" type="tel" placeholder="09…" style="flex:1;padding:10px 12px;border:1.5px solid var(--line);border-radius:10px;min-width:140px">' +
    '<button class="btn btn-outline" type="button" id="cpCustAddBtn">' + esc(t('add')) + '</button></div>' +
    '<div style="margin-top:4px;font-size:12px;color:var(--muted)">' + esc(t('scope_customers_hint')) + '</div>' +
    '<div id="cpCustPicked" class="chips" style="margin-top:6px"></div>' +
    '<div style="margin-top:16px"><button class="btn btn-primary" type="button" id="cpAddBtn" style="width:100%;padding:12px">' + esc(t('add')) + '</button>' +
    '<button class="btn ghost" type="button" id="cpCancelEdit" hidden style="width:100%;padding:10px;margin-top:8px">' + esc(t('cancel')) + '</button></div>' +
    '<div id="cpList" style="margin-top:14px"></div></div>';
  const selBrands = new Set();
  const selProducts = new Map();
  const selProductQtys = new Map();
  const selCustomers = new Set();
  let editingCode = null;
  let couponsCache = [];
  // Brand chips (tap to toggle).
  try { if (!state.brands || !state.brands.length) await loadBrands(); } catch (e) { /* brands stay empty */ }
  const brandWrap = $('#cpBrandChips');
  const brands = (state.brands || []);
  brandWrap.innerHTML = brands.length ? brands.map((b) =>
    '<button type="button" class="chip" data-cpbrand="' + esc(b.name) + '">' + esc(b.name) + '</button>').join('')
    : '<span style="color:var(--muted);font-size:13px">—</span>';
  $$('[data-cpbrand]', brandWrap).forEach((chip) => chip.addEventListener('click', () => {
    const b = chip.dataset.cpbrand;
    if (selBrands.has(b)) { selBrands.delete(b); chip.classList.remove('active'); }
    else { selBrands.add(b); chip.classList.add('active'); }
  }));
  const paintPicked = () => {
    // Picked products are a vertical list (fix-batch-49): full name + qty
    // box beside each one, so long names stay readable and the cap is set
    // right where the product is. Brand chips and customer phones stay as
    // pills — they are short.
    $('#cpProdPicked').innerHTML = Array.from(selProducts.entries()).map(([id, p]) =>
      '<div class="cp-picked-row"><div class="cp-picked-info"><div class="cp-picked-name">' + esc(p.name) + '</div>' +
      ((p.brand || p.price) ? '<div class="cp-picked-meta">' + esc(p.brand || '') + ((p.brand && p.price) ? ' • ' : '') + (p.price ? fmt(p.price) : '') + '</div>' : '') + '</div>' +
      '<input type="number" min="1" class="cp-picked-qty" data-qtyprod="' + esc(String(id)) + '" placeholder="' + esc(t('coupon_product_qty')) + '" value="' + esc(selProductQtys.has(id) ? String(selProductQtys.get(id)) : '') + '">' +
      '<button type="button" class="cp-picked-x" data-unpick="' + esc(String(id)) + '">✕</button></div>').join('');
    $$('[data-unpick]', $('#cpProdPicked')).forEach((b) => b.addEventListener('click', () => { selProducts.delete(b.dataset.unpick); selProductQtys.delete(b.dataset.unpick); paintPicked(); }));
    $$('[data-qtyprod]', $('#cpProdPicked')).forEach((inp) => inp.addEventListener('input', () => {
      const v = inp.value.trim();
      if (v === '') selProductQtys.delete(inp.dataset.qtyprod);
      else selProductQtys.set(inp.dataset.qtyprod, Number(v));
    }));
    $('#cpCustPicked').innerHTML = Array.from(selCustomers).map((ph) =>
      '<span class="chip active">' + esc(ph) + ' <button type="button" data-uncust="' + esc(ph) + '" style="border:0;background:none;color:inherit;font-size:14px;padding:0 2px">✕</button></span>').join('');
    $$('[data-uncust]', $('#cpCustPicked')).forEach((b) => b.addEventListener('click', () => { selCustomers.delete(b.dataset.uncust); paintPicked(); }));
  };
  // Live autocomplete (fix-batch-49): typing searches automatically (300ms
  // debounce, min 2 chars); picking clears the box and the results. The
  // Search button and Enter still work the same way.
  let cpSearchSeq = 0;
  let cpSearchTimer = null;
  const searchProducts = async () => {
    const q = $('#cpProdSearch').value.trim();
    const res = $('#cpProdResults');
    if (!q || q.length < 2) { res.innerHTML = ''; return; }
    const seq = ++cpSearchSeq;
    res.innerHTML = '<div class="loading">' + esc(t('loading')) + '</div>';
    try {
      const data = await api('/manage/products?q=' + encodeURIComponent(q) + '&limit=10');
      if (seq !== cpSearchSeq) return;
      const items = data.items || [];
      if (!items.length) { res.innerHTML = '<div class="empty">' + esc(t('no_products_found')) + '</div>'; return; }
      res.innerHTML = items.map((p) => '<button type="button" class="order-card" data-pickprod="' + esc(String(p.id)) + '" data-pickname="' + esc(p.name) + '" data-pickbrand="' + esc(p.brand || '') + '" data-pickprice="' + esc(String(p.price)) + '" style="text-align:left"><span>' + esc(p.name) + '</span><div class="oc-meta">' + esc(p.brand || '') + ' • ' + fmt(p.price) + '</div></button>').join('');
      $$('[data-pickprod]', res).forEach((b) => b.addEventListener('click', () => {
        if (!selProducts.has(b.dataset.pickprod)) selProducts.set(b.dataset.pickprod, { name: b.dataset.pickname, brand: b.dataset.pickbrand || '', price: Number(b.dataset.pickprice) || 0 });
        paintPicked();
        $('#cpProdSearch').value = '';
        res.innerHTML = '';
      }));
    } catch (e) { if (seq === cpSearchSeq) res.innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>'; }
  };
  $('#cpProdSearch').addEventListener('input', () => {
    clearTimeout(cpSearchTimer);
    cpSearchTimer = setTimeout(searchProducts, 300);
  });
  $('#cpProdSearchBtn').addEventListener('click', searchProducts);
  $('#cpProdSearch').addEventListener('keydown', (e) => { if (e.key === 'Enter') searchProducts(); });
  $('#cpCustAddBtn').addEventListener('click', () => {
    const ph = $('#cpCustPhone').value.trim().replace(/[\s-]/g, '');
    if (!ph) return;
    selCustomers.add(ph);
    $('#cpCustPhone').value = '';
    paintPicked();
  });
  const load = async () => {
    const listEl = $('#cpList');
    listEl.innerHTML = '<div class="loading">' + esc(t('loading')) + '</div>';
    try {
      const data = await api('/manage/coupons');
      const list = data.coupons || data.items || (Array.isArray(data) ? data : []);
      couponsCache = list;
      if (!list.length) { listEl.innerHTML = '<div class="empty">' + esc(t('no_coupons')) + '</div>'; return; }
      listEl.innerHTML = list.map((c) =>
        '<div class="pay-account"><div class="pa-info"><div class="pa-method">' + esc(c.code) + '</div>' +
        '<div class="pa-name">' + esc(c.type) + ' — ' + esc(String(c.value)) + (c.type === 'percent' ? '%' : ' Ks') + '</div>' +
        '<div class="pa-name" style="font-size:12px;color:var(--muted)">' + esc(couponScopeText(c)) + '</div>' +
        '<div class="pa-name" style="font-size:12px;color:var(--muted)">' + esc(couponValidityText(c)) + ' • ' + esc(couponValidityTag(c)) + (c.stackable === false ? ' • ' + esc(t('coupon_not_stackable')) : '') + '</div>' +
        '<div class="pa-name" style="font-size:12px;color:var(--muted)">' + esc(couponUsageText(c)) + '</div>' +
        (couponProductQtyText(c) ? '<div class="pa-name" style="font-size:12px;color:var(--muted)">' + esc(couponProductQtyText(c)) + '</div>' : '') + '</div>' +
        '<div style="display:flex;flex-direction:column;gap:6px">' +
        '<button type="button" class="btn btn-outline mini" data-editcp="' + esc(c.code) + '">' + esc(t('coupon_edit')) + '</button>' +
        '<button type="button" class="btn btn-danger mini" data-delcp="' + esc(c.code) + '">' + esc(t('del')) + '</button></div></div>').join('');
      $$('[data-delcp]', listEl).forEach((b) => b.addEventListener('click', async () => {
        if (!window.confirm(t('confirm_delete'))) return;
        try {
          await api('/manage/coupons/' + encodeURIComponent(b.dataset.delcp), { method: 'DELETE', idempotent: true });
          toast(t('deleted')); load();
        } catch (e) { toast(t('error_load')); }
      }));
      $$('[data-editcp]', listEl).forEach((b) => b.addEventListener('click', () => startEdit(b.dataset.editcp)));
    } catch (e) { listEl.innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>'; }
  };
  const resetForm = () => {
    editingCode = null;
    $('#cpCode').value = ''; $('#cpCode').disabled = false;
    $('#cpType').value = 'percent'; $('#cpValue').value = '';
    $('#cpValidFrom').value = ''; $('#cpValidUntil').value = '';
    $('#cpUsageLimit').value = ''; $('#cpNewOnly').checked = false; $('#cpStackable').checked = false;
    selBrands.clear(); selProducts.clear(); selProductQtys.clear(); selCustomers.clear();
    $$('[data-cpbrand]', brandWrap).forEach((ch) => ch.classList.remove('active'));
    paintPicked();
    $('#cpAddBtn').textContent = t('add');
    $('#cpCancelEdit').hidden = true;
  };
  // Edit mode (fix-batch-48): pre-fill the form with the coupon's values.
  // The code is the coupon's identity, so it stays locked while editing.
  const startEdit = (code) => {
    const c = couponsCache.find((x) => x.code === code);
    if (!c) return;
    editingCode = c.code;
    $('#cpCode').value = c.code; $('#cpCode').disabled = true;
    $('#cpType').value = c.type || 'percent'; $('#cpValue').value = String(c.value);
    $('#cpValidFrom').value = isoToYangonInput(c.valid_from);
    $('#cpValidUntil').value = isoToYangonInput(c.valid_until);
    $('#cpUsageLimit').value = c.usage_limit != null ? String(c.usage_limit) : '';
    $('#cpNewOnly').checked = !!c.new_customer_only;
    $('#cpStackable').checked = c.stackable !== false;
    selBrands.clear(); (c.brands || []).forEach((b) => selBrands.add(b));
    selProducts.clear();
    (c.products || []).forEach((id, i) => selProducts.set(id, { name: (c.product_names && c.product_names[i]) || id, brand: '', price: 0 }));
    selProductQtys.clear();
    if (c.product_qtys) Object.entries(c.product_qtys).forEach(([id, q]) => selProductQtys.set(id, q));
    selCustomers.clear(); (c.customers || []).forEach((p) => selCustomers.add(p));
    $$('[data-cpbrand]', brandWrap).forEach((ch) => ch.classList.toggle('active', selBrands.has(ch.dataset.cpbrand)));
    paintPicked();
    $('#cpAddBtn').textContent = t('save');
    $('#cpCancelEdit').hidden = false;
    $('#cpCode').scrollIntoView({ block: 'center' });
  };
  $('#cpAddBtn').addEventListener('click', async () => {
    const code = $('#cpCode').value.trim().toUpperCase();
    const type = $('#cpType').value;
    const value = Number($('#cpValue').value);
    if (!code || !value) { toast(t('fill_all')); return; }
    const productQtys = {};
    selProductQtys.forEach((v, k) => { if (Number.isInteger(v) && v >= 1) productQtys[k] = v; });
    const body = { code: code, type: type, value: value, valid_from: yangonInputToISO($('#cpValidFrom').value), valid_until: yangonInputToISO($('#cpValidUntil').value), usage_limit: $('#cpUsageLimit').value ? Number($('#cpUsageLimit').value) : null, new_customer_only: $('#cpNewOnly').checked, stackable: $('#cpStackable').checked, product_qtys: Object.keys(productQtys).length ? productQtys : null, brands: Array.from(selBrands), products: Array.from(selProducts.keys()), customers: Array.from(selCustomers) };
    try {
      if (editingCode) await api('/manage/coupons/' + encodeURIComponent(editingCode), { method: 'PUT', body: JSON.stringify(body), idempotent: true });
      else await api('/manage/coupons', { method: 'POST', body: JSON.stringify(body) });
      toast(t('saved'));
      resetForm();
      load();
    } catch (e) { toast(t('error_load')); }
  });
  $('#cpCancelEdit').addEventListener('click', resetForm);
  paintPicked();
  load();
}
/* ---------------- manage: hero banner (fix-batch-44) ---------------- */
/* ---------------- manage: VIP settings ---------------- */
// VIP program rules (fix-batch-52): the tiers and thresholds change often,
// so the admin edits them here. Saved to settings; future orders use the
// new values, placed orders keep theirs.
async function renderManageVip(body) {
  body.innerHTML = '<div class="mg-card"><h3>' + esc(t('vip_settings')) + '</h3><div id="vipSettingsWrap"><div class="loading">' + esc(t('loading')) + '</div></div></div>';
  const wrap = $('#vipSettingsWrap');
  let s;
  try { s = await api('/manage/vip-settings'); } catch (e) { wrap.innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>'; return; }
  const tiers = (s.tiers || []).slice(0, 5);
  while (tiers.length < 3) tiers.push({ min: 0, pct: 0 });
  wrap.innerHTML =
    '<div class="field"><label><input type="checkbox" id="vipEnabled"' + (s.enabled !== false ? ' checked' : '') + '> ' + esc(t('vip_enabled')) + '</label></div>' +
    '<div class="field"><label>' + esc(t('vip_grant_threshold')) + ' (Ks)</label><input id="vipGrant" type="number" min="0" step="1000" value="' + (s.grant_threshold || 0) + '"></div>' +
    '<div class="field"><label>' + esc(t('vip_renewal_threshold')) + ' (Ks)</label><input id="vipRenewal" type="number" min="0" step="1000" value="' + (s.renewal_threshold || 0) + '"></div>' +
    '<div class="field"><label>' + esc(t('vip_validity_months')) + '</label><input id="vipValidity" type="number" min="1" max="60" step="1" value="' + (s.validity_months || 12) + '"></div>' +
    '<div class="field"><label>' + esc(t('vip_birthday_extra')) + '</label><input id="vipBdayExtra" type="number" min="0" max="100" step="1" value="' + (s.birthday_extra_pct || 0) + '"></div>' +
    '<div style="font-size:13px;font-weight:700;margin:12px 0 6px">' + esc(t('vip')) + ' %</div>' +
    tiers.map((tier, i) =>
      '<div class="row-flex" style="margin-top:6px;align-items:center"><span style="min-width:52px;font-size:13px">Tier ' + (i + 1) + '</span>' +
      '<input type="number" min="0" step="1000" data-vipmin="' + i + '" value="' + tier.min + '" placeholder="Ks" style="flex:1;padding:8px 10px;border:1.5px solid var(--line);border-radius:8px;min-width:0">' +
      '<input type="number" min="0" max="100" step="1" data-vippct="' + i + '" value="' + tier.pct + '" placeholder="%" style="width:84px;padding:8px 10px;border:1.5px solid var(--line);border-radius:8px">%</div>').join('') +
    '<div class="hint" style="margin-top:8px">' + esc(t('vip_tier_hint')) + '</div>' +
    '<div class="error-box" id="vipSettingsError" hidden></div>' +
    '<button class="btn btn-primary btn-block" type="button" id="vipSettingsSave" style="margin-top:12px">' + esc(t('save')) + '</button>';
  $('#vipSettingsSave').addEventListener('click', async () => {
    const err = $('#vipSettingsError'); err.hidden = true;
    const newTiers = $$('[data-vipmin]').map((inp, i) => ({
      min: Number(inp.value),
      pct: Number(document.querySelector('[data-vippct="' + i + '"]').value),
    }));
    const btn = $('#vipSettingsSave'); btn.disabled = true;
    try {
      await api('/manage/vip-settings', { method: 'PUT', idempotent: true, body: JSON.stringify({
        enabled: $('#vipEnabled').checked,
        grant_threshold: Number($('#vipGrant').value),
        renewal_threshold: Number($('#vipRenewal').value),
        validity_months: Number($('#vipValidity').value),
        birthday_extra_pct: Number($('#vipBdayExtra').value),
        tiers: newTiers,
      }) });
      toast(t('saved'));
      loadManage('vip');
    } catch (e) {
      btn.disabled = false;
      err.textContent = t('error_load');
      err.hidden = false;
    }
  });
}
async function renderManageBanner(body) {
  body.innerHTML =
    '<div class="mg-card">' +
    '<h3 style="margin:0 0 6px">' + esc(t('hero_banner')) + '</h3>' +
    '<div class="hint" style="margin-bottom:10px">' + esc(t('hero_banner_hint')) + '</div>' +
    '<div id="mgHeroPreview" style="margin-bottom:10px"></div>' +
    '<div class="row-flex">' +
    '<label class="btn" style="cursor:pointer">' + esc(t('hero_upload')) +
    '<input id="mgHeroInput" type="file" accept="image/*" hidden></label>' +
    '<button id="mgHeroRemove" class="btn ghost" type="button">' + esc(t('hero_remove')) + '</button>' +
    '</div>' +
    '<div id="mgHeroMsg" class="hint" style="margin-top:8px"></div>' +
    '</div>';
  const preview = $('#mgHeroPreview');
  const msg = $('#mgHeroMsg');
  async function refresh() {
    try {
      const data = await api('/hero');
      preview.innerHTML = (data && data.image_url)
        ? '<img src="' + esc(data.image_url) + '" alt="banner" style="display:block;width:100%;height:auto;border-radius:12px">'
        : '<div class="empty">' + esc(t('hero_no_image')) + '</div>';
    } catch (e) {
      preview.innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>';
    }
  }
  await refresh();
  $('#mgHeroInput').addEventListener('change', async (ev) => {
    const file = ev.target.files && ev.target.files[0];
    if (!file) return;
    if (!file.type || file.type.indexOf('image/') !== 0) { msg.textContent = t('error_load'); return; }
    msg.textContent = t('loading');
    try {
      const dataUrl = await downscaleImage(file, 1200);
      await api('/manage/hero', { method: 'PUT', body: JSON.stringify({ image_url: dataUrl }), idempotent: true });
      msg.textContent = t('hero_saved');
      await refresh();
      loadHero();
    } catch (e) {
      msg.textContent = t('error_load') + (e && e.message ? ' (' + e.message + ')' : '');
    }
    ev.target.value = '';
  });
  $('#mgHeroRemove').addEventListener('click', async () => {
    if (!window.confirm(t('hero_remove') + '?')) return;
    msg.textContent = t('loading');
    try {
      await api('/manage/hero', { method: 'PUT', body: JSON.stringify({ image_url: null }), idempotent: true });
      msg.textContent = t('hero_saved');
      await refresh();
      loadHero();
    } catch (e) {
      msg.textContent = t('error_load') + (e && e.message ? ' (' + e.message + ')' : '');
    }
  });
}

async function renderManagePayments(body) {
  body.innerHTML = '<div class="mg-card"><h3>' + esc(t('payment')) + '</h3><div id="mgPayList"></div>' +
    '<button class="btn btn-primary btn-block" type="button" id="mgPaySave" style="margin-top:12px">' + esc(t('save')) + '</button></div>';
  const listEl = $('#mgPayList');
  listEl.innerHTML = '<div class="loading">' + esc(t('loading')) + '</div>';
  try {
    const data = await api('/manage/payments');
    const list = data.payments || data.items || (Array.isArray(data) ? data : []);
    listEl.innerHTML = list.map((a, i) =>
      '<div class="mg-card" style="margin-bottom:10px"><strong>' + esc(a.method) + '</strong>' +
      '<div class="field" style="margin-top:8px"><label>' + esc(t('account_name')) + '</label><input type="text" data-pf="account_name" data-pi="' + i + '" value="' + esc(a.account_name || '') + '"></div>' +
      '<div class="field"><label>' + esc(t('account_number')) + '</label><input type="text" data-pf="account_number" data-pi="' + i + '" value="' + esc(a.account_number || '') + '"></div>' +
      '<div class="field"><label>' + esc(t('note')) + '</label><input type="text" data-pf="note" data-pi="' + i + '" value="' + esc(a.note || '') + '"></div></div>').join('');
    $('#mgPaySave').addEventListener('click', async () => {
      const updated = list.map((a, i) => {
        const row = Object.assign({}, a);
        $$('[data-pi="' + i + '"]').forEach((inp) => { row[inp.dataset.pf] = inp.value; });
        return row;
      });
      try {
        await api('/manage/payments', { method: 'PUT', body: JSON.stringify(updated), idempotent: true });
        toast(t('saved'));
      } catch (e) { toast(t('error_load')); }
    });
  } catch (e) { listEl.innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>'; }
}
async function renderManageAppLinks(body) {
  body.innerHTML = '<div class="mg-card"><h3>App link</h3>' +
    '<div class="field"><label>' + esc(t('play_store')) + '</label><input id="alPlay" type="url" placeholder="https://play.google.com/store/apps/details?id=…"></div>' +
    '<div class="field"><label>' + esc(t('app_store')) + '</label><input id="alApp" type="url" placeholder="https://apps.apple.com/…"></div>' +
    '<button class="btn btn-primary btn-block" type="button" id="alSave">' + esc(t('save')) + '</button></div>';
  try {
    const data = await api('/manage/app-links');
    $('#alPlay').value = data.play_store_url || '';
    $('#alApp').value = data.app_store_url || '';
  } catch (e) { /* leave blank */ }
  $('#alSave').addEventListener('click', async () => {
    try {
      await api('/manage/app-links', { method: 'PUT', body: JSON.stringify({ play_store_url: $('#alPlay').value.trim(), app_store_url: $('#alApp').value.trim() }), idempotent: true });
      toast(t('saved'));
      loadShopInfo();
    } catch (e) { toast(t('error_load')); }
  });
}
/* ---------------- AI chat assistant (fb129) ----------------
   Floating 💬 bubble + chat panel (approved preview 2026-12-12). The
   bubble only appears when the server says the chat is available
   (ANTHROPIC_API_KEY set + owner toggle on + daily cap not reached) —
   without a key the whole feature is invisible. Hidden on Checkout
   and Manage so it can never cover Place Order or staff controls;
   it stacks above the Messenger FAB, which stays where it was.
   Conversation lives in memory only — never stored. */
async function loadChatStatus() {
  try {
    const data = await api('/chat/status', { retryAttempts: 1 });
    state.chatAvailable = Boolean(data && data.available);
    state.chatLoginOnly = Boolean(data && data.login_only);
  } catch (e) { state.chatAvailable = false; }
  updateChatVisibility();
}
function updateChatVisibility() {
  const bubble = $('#chatBubble');
  const pill = $('#chatPill');
  if (!bubble) return;
  const view = state.currentView || 'home';
  const show = state.chatAvailable && !state.chatOpen && view !== 'checkout' && view !== 'manage';
  bubble.hidden = !show;
  if (pill) { pill.textContent = t('chat_greeting_pill'); pill.hidden = !show || Boolean(localStorage.getItem('bm_chat_seen')); }
  const panel = $('#chatPanel');
  if (panel && (view === 'checkout' || view === 'manage')) {
    state.chatOpen = false;
    panel.hidden = true;
  }
}
function openChat() {
  state.chatOpen = true;
  localStorage.setItem('bm_chat_seen', '1');
  $('#chatPanel').hidden = false;
  paintChat();
  updateChatVisibility();
  const input = $('#chatInput');
  if (input) input.focus();
}
function closeChat() {
  state.chatOpen = false;
  const panel = $('#chatPanel');
  panel.hidden = true;
  panel.classList.remove('chat-kb');
  panel.style.bottom = '';
  panel.style.height = '';
  updateChatVisibility();
}
// fb132: fit the panel to the visual viewport while the keyboard is
// open. iOS WKWebView keeps the layout viewport (and dvh) full height
// behind the keyboard, so the fixed panel used to extend behind the
// keyboard/accessory bar — input hidden, view looked zoomed until the
// user scrolled. visualViewport reports the actually-visible area:
// hiddenBelow = layout height below the visible bottom edge (the
// keyboard). Park the panel just above it and shrink its height to
// the visible area; clear the inline size when the keyboard closes
// so the CSS position (above the bottom nav) takes over again.
function fitChatPanel() {
  const panel = $('#chatPanel');
  if (!panel || panel.hidden) return;
  const vv = window.visualViewport;
  if (!vv) return; // older browsers: CSS dvh sizing only
  const hiddenBelow = window.innerHeight - (vv.offsetTop + vv.height);
  const inputFocused = document.activeElement === $('#chatInput');
  // Keyboard open (iOS: hiddenBelow is the keyboard height; Android
  // resizes the layout viewport instead, so hiddenBelow stays ~0 but
  // the visible height shrinks while the input is focused).
  if (hiddenBelow > 80 || (inputFocused && vv.width <= 700 && vv.height < window.innerHeight - 80)) {
    panel.classList.add('chat-kb');
    panel.style.bottom = Math.max(0, Math.round(hiddenBelow) + 8) + 'px';
    panel.style.height = Math.max(240, Math.min(560, Math.round(vv.height) - 16)) + 'px';
    scrollChatToBottom();
  } else if (panel.classList.contains('chat-kb')) {
    panel.classList.remove('chat-kb');
    panel.style.bottom = '';
    panel.style.height = '';
  }
}
function paintChat() {
  $('#chatTitle').textContent = t('chat_title');
  $('#chatSubtitle').textContent = t('chat_subtitle');
  $('#chatInput').placeholder = t('chat_placeholder');
  $('#chatSend').setAttribute('aria-label', t('chat_send'));
  $('#chatBubble').setAttribute('aria-label', t('chat_bubble_label'));
  $('#chatPill').textContent = t('chat_greeting_pill');
  renderChatMessages();
}
function chatTextHtml(text) {
  return esc(text).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
}
function chatCardHtml(p) {
  const img = p.image_url
    ? '<img class="chat-card-img" src="' + esc(p.image_url) + '" alt="" onerror="this.style.display=\'none\'">'
    : '<span class="chat-card-img chat-card-noimg">BM</span>';
  const was = p.was_price != null && p.was_price > p.price
    ? '<span class="was">' + fmt(p.was_price) + '</span> ' : '';
  return '<div class="chat-card">' + img +
    '<div class="chat-card-info"><div class="chat-card-name">' + esc(p.name) + '</div>' +
    '<div class="chat-card-meta">' + was + '<strong>' + fmt(p.price) + '</strong> · ' +
    esc(p.in_stock ? t('in_stock') : t('out_stock')) + '</div></div>' +
    '<button type="button" class="chat-card-btn" data-chat-product="' + esc(p.id) + '">' + esc(t('chat_view')) + '</button></div>';
}
function chatLoginBlocked() {
  return state.chatLoginOnly && !state.user;
}
function renderChatMessages() {
  const box = $('#chatMessages');
  if (!box) return;
  const input = $('#chatInput');
  const sendBtn = $('#chatSend');
  if (input) input.disabled = chatLoginBlocked();
  if (sendBtn) sendBtn.disabled = chatLoginBlocked();
  let html = '<div class="chat-msg chat-msg-bot">' + chatTextHtml(t('chat_greeting')) + '</div>';
  const hasUser = state.chatMessages.some((m) => m.role === 'user');
  if (chatLoginBlocked()) {
    html += '<div class="chat-msg chat-msg-bot">' + chatTextHtml(t('chat_login_required')) +
      '<br><button type="button" class="chat-login-btn" data-chat-login="1">' + esc(t('chat_login_btn')) + '</button></div>';
  } else if (!hasUser) {
    html += '<div class="chat-chips">' +
      '<button type="button" class="chat-chip" data-chat-chip="chat_chip_find_msg">' + esc(t('chat_chip_find')) + '</button>' +
      '<button type="button" class="chat-chip" data-chat-chip="chat_chip_delivery_msg">' + esc(t('chat_chip_delivery')) + '</button>' +
      '<button type="button" class="chat-chip" data-chat-chip="chat_chip_address_msg">' + esc(t('chat_chip_address')) + '</button></div>';
  }
  for (const m of state.chatMessages) {
    if (m.role === 'user') {
      html += '<div class="chat-msg chat-msg-user">' + chatTextHtml(m.content) + '</div>';
    } else {
      html += '<div class="chat-msg chat-msg-bot">' + chatTextHtml(m.content) +
        (m.messenger ? '<br><button type="button" class="chat-msgr-btn" data-chat-messenger="1">' + esc(t('chat_messenger_btn')) + '</button>' : '') +
        (m.login ? '<br><button type="button" class="chat-login-btn" data-chat-login="1">' + esc(t('chat_login_btn')) + '</button>' : '') +
        '</div>';
      if (m.products && m.products.length) {
        html += m.products.map(chatCardHtml).join('');
      }
    }
  }
  if (state.chatBusy) {
    html += '<div class="chat-msg chat-msg-bot chat-typing">' + esc(t('chat_typing')) + '</div>';
  }
  box.innerHTML = html;
  $$('[data-chat-chip]', box).forEach((b) => b.addEventListener('click', () => sendChat(t(b.dataset.chatChip))));
  $$('[data-chat-product]', box).forEach((b) => b.addEventListener('click', () => {
    closeChat();
    openProduct(b.dataset.chatProduct);
  }));
  $$('[data-chat-messenger]', box).forEach((b) => b.addEventListener('click', (ev) => openMessenger(ev)));
  $$('[data-chat-login]', box).forEach((b) => b.addEventListener('click', () => { closeChat(); openAuth(); }));
  scrollChatToBottom(box);
}
// fb130: keep the newest message/cards in view. Card images load
// after the first scroll and grow the box, so scroll again on the
// next frame and whenever a card image finishes loading.
function scrollChatToBottom(box) {
  const el = box || $('#chatMessages');
  if (!el) return;
  el.scrollTop = el.scrollHeight;
  requestAnimationFrame(() => { el.scrollTop = el.scrollHeight; });
  $$('img', el).forEach((img) => {
    if (!img.complete) img.addEventListener('load', () => { el.scrollTop = el.scrollHeight; }, { once: true });
  });
}
async function sendChat(text) {
  const content = String(text || '').trim();
  if (!content || state.chatBusy) return;
  if (content.length > 1000) { toast(t('chat_too_long')); return; }
  state.chatMessages.push({ role: 'user', content });
  state.chatBusy = true;
  renderChatMessages();
  try {
    // retryAttempts 1: a chat POST consumes daily cap + API credit, so
    // api() must never silently re-send it (its 503 retry would also
    // turn chat_not_configured into a "server waking" loop).
    const data = await api('/chat', {
      method: 'POST',
      retryAttempts: 1,
      timeoutMs: 45000,
      body: JSON.stringify({
        messages: state.chatMessages.slice(-10).map((m) => ({ role: m.role, content: m.content })),
      }),
    });
    state.chatMessages.push({
      role: 'assistant',
      content: (data && data.reply) || '…',
      products: (data && data.products) || [],
    });
  } catch (e) {
    if (e && e.message === 'chat_message_too_long') {
      toast(t('chat_too_long'));
    } else if (e && e.message === 'chat_guest_limit') {
      state.chatMessages.push({ role: 'assistant', content: t('chat_guest_limit'), login: true });
    } else if (e && e.message === 'chat_member_limit') {
      state.chatMessages.push({ role: 'assistant', content: t('chat_member_limit'), messenger: true });
    } else if (e && e.message === 'chat_login_required') {
      state.chatLoginOnly = true;
      state.chatMessages.push({ role: 'assistant', content: t('chat_login_required'), login: true });
    } else {
      state.chatMessages.push({ role: 'assistant', content: t('chat_error'), messenger: true });
      if (e && (e.message === 'chat_not_configured' || e.message === 'chat_disabled' || e.message === 'chat_daily_cap')) {
        state.chatAvailable = false; // bubble hides once the panel closes
      }
    }
  } finally {
    state.chatBusy = false;
    renderChatMessages();
  }
}
function wireChat() {
  const bubble = $('#chatBubble');
  if (!bubble) return;
  bubble.addEventListener('click', openChat);
  $('#chatPill').addEventListener('click', openChat);
  $('#chatClose').addEventListener('click', closeChat);
  const submit = () => {
    const input = $('#chatInput');
    const text = input.value;
    input.value = '';
    sendChat(text);
  };
  $('#chatSend').addEventListener('click', submit);
  const input = $('#chatInput');
  input.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); submit(); }
  });
  // fb132: keyboard open/close resizes the visual viewport; refit the
  // panel each time, and on focus scroll the newest message into view
  // once the keyboard has finished animating.
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', fitChatPanel);
    window.visualViewport.addEventListener('scroll', fitChatPanel);
  }
  input.addEventListener('focus', () => {
    setTimeout(() => { fitChatPanel(); scrollChatToBottom(); }, 60);
    setTimeout(() => { fitChatPanel(); scrollChatToBottom(); }, 350);
  });
  input.addEventListener('blur', () => { setTimeout(fitChatPanel, 60); });
}

/* ---------------- manage: AI chat (fb129, owner only) ---------------- */
async function renderManageAiChat(body) {
  body.innerHTML = '<div class="mg-card"><h3>' + esc(t('ai_chat_title')) + '</h3>' +
    '<p class="meta-line">' + esc(t('ai_chat_hint')) + '</p>' +
    '<p class="meta-line" id="acKeyStatus"></p>' +
    '<div class="field"><label><input id="acEnabled" type="checkbox"> ' + esc(t('ai_chat_enabled')) + '</label></div>' +
    '<div class="field"><label>' + esc(t('ai_chat_daily_cap')) + '</label><input id="acCap" type="number" min="1" max="100000" step="1" inputmode="numeric"></div>' +
    '<div class="field"><label>' + esc(t('ai_chat_guest_limit')) + '</label><input id="acGuestLimit" type="number" min="1" max="100000" step="1" inputmode="numeric"></div>' +
    '<div class="field"><label>' + esc(t('ai_chat_member_limit')) + '</label><input id="acMemberLimit" type="number" min="1" max="100000" step="1" inputmode="numeric"></div>' +
    '<div class="field"><label><input id="acLoginOnly" type="checkbox"> ' + esc(t('ai_chat_login_only')) + '</label></div>' +
    '<p class="meta-line" id="acUsed"></p>' +
    '<button class="btn btn-primary btn-block" type="button" id="acSave">' + esc(t('save')) + '</button></div>';
  const paint = (data) => {
    $('#acEnabled').checked = Boolean(data.enabled);
    $('#acCap').value = data.daily_cap;
    $('#acGuestLimit').value = data.guest_daily_limit != null ? data.guest_daily_limit : 10;
    $('#acMemberLimit').value = data.member_daily_limit != null ? data.member_daily_limit : 50;
    $('#acLoginOnly').checked = Boolean(data.login_only);
    $('#acUsed').textContent = t('ai_chat_used_today') + ': ' + (data.used_today || 0) + ' / ' + data.daily_cap;
    $('#acKeyStatus').textContent = data.key_configured ? t('ai_chat_key_ok') : t('ai_chat_key_missing');
  };
  try { paint(await api('/manage/ai-chat')); } catch (e) { /* leave defaults */ }
  $('#acSave').addEventListener('click', async () => {
    const cap = parseInt($('#acCap').value, 10);
    const guestLimit = parseInt($('#acGuestLimit').value, 10);
    const memberLimit = parseInt($('#acMemberLimit').value, 10);
    const validLimit = (n) => Number.isInteger(n) && n >= 1 && n <= 100000;
    if (!validLimit(cap) || !validLimit(guestLimit) || !validLimit(memberLimit)) { toast(t('ai_chat_invalid_cap')); return; }
    try {
      const data = await api('/manage/ai-chat', {
        method: 'PUT',
        idempotent: true,
        body: JSON.stringify({
          enabled: $('#acEnabled').checked,
          daily_cap: cap,
          guest_daily_limit: guestLimit,
          member_daily_limit: memberLimit,
          login_only: $('#acLoginOnly').checked,
        }),
      });
      paint(data);
      toast(t('saved'));
      loadChatStatus();
    } catch (e) { toast(t('error_load')); }
  });
}

/* ---------------- wiring / init ---------------- */
function wire() {
  $('#logoHome').addEventListener('click', () => { showView('home'); });
  wireChat(); // fb129
  $('#langToggle').addEventListener('click', () => {
    lang = lang === 'my' ? 'en' : 'my';
    localStorage.setItem('bm_lang', lang);
    applyI18n();
    if (state.chatOpen) paintChat(); else updateChatVisibility(); // fb129
    renderChips($('#brandChips'));
    renderTypeChips($('#typeChips'));
    loadHomeGrid(true);
    if (!$('#view-wishlist').hidden) loadWishlist();
    // fb92: re-render the page the user is on, so the switch applies at once.
    // Checkout input is safe — wireCheckout saves every keystroke to
    // state.coForm and openCheckout rebuilds from it; scroll is restored.
    if (!$('#view-orders').hidden) loadOrders();
    else if (!$('#view-account').hidden) renderAccount();
    else if (!$('#view-manage').hidden) loadManage(state.manageTab);
    else if (!$('#view-checkout').hidden) { const y = window.scrollY; openCheckout().then(() => window.scrollTo(0, y)); }
    else { paintVipStrip(); paintCheckinRow(); }
  });
  $('#cartClose').addEventListener('click', closeCart);
  $('#cartOverlay').addEventListener('click', (ev) => { if (ev.target === $('#cartOverlay')) closeCart(); });
  $('#authBtn').addEventListener('click', () => {
    if (state.user) showView('account');
    else openAuth();
  });
  // VIP welcome strip (fix-batch-58): tapping it opens My Account, where
  // the VIP card (with the member code) lives.
  $('#vipStrip').addEventListener('click', () => showView('account'));
  // Daily Check-in row (fix-batch-93): tapping it opens the panel.
  $('#checkinRow').addEventListener('click', openCheckin);
  $('#checkinClose').addEventListener('click', () => closeOverlay('#checkinOverlay', '#checkinModal'));
  $('#checkinOverlay').addEventListener('click', (ev) => { if (ev.target === $('#checkinOverlay')) closeOverlay('#checkinOverlay', '#checkinModal'); });
  // fb115: Mega Sale strip tap opens the detail sheet; ✕ and backdrop close it.
  $('#megaSaleStrip').addEventListener('click', openMegaSheet);
  $('#megaClose').addEventListener('click', () => closeOverlay('#megaOverlay', '#megaModal'));
  $('#megaOverlay').addEventListener('click', (ev) => { if (ev.target === $('#megaOverlay')) closeOverlay('#megaOverlay', '#megaModal'); });
  $('#notifBell').addEventListener('click', openNotifications);
  $('#notifClose').addEventListener('click', () => closeOverlay('#notifOverlay', '#notifModal'));
  // Foreground push banner (fix-batch-31): tap → that order (or the
  // inbox); × dismisses. The banner itself is only ever shown from a
  // push, so these handlers are harmless on the plain website.
  $('#pushBannerBody').addEventListener('click', () => {
    const orderId = pushBannerOrderId;
    hidePushBanner();
    try { goToNotificationOrder(orderId); } catch (e) { /* navigation must never break the shop */ }
  });
  $('#pushBannerClose').addEventListener('click', () => hidePushBanner());
  $('#notifOverlay').addEventListener('click', (ev) => { if (ev.target === $('#notifOverlay')) closeOverlay('#notifOverlay', '#notifModal'); });
  // Coming back to the tab/app refreshes the bell — a notification that
  // arrived while the page was hidden shows up without waiting for the
  // 30s poll.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && state.token && state.user) loadNotifications();
  });
  $('#authClose').addEventListener('click', closeAuth);
  $('#authOverlay').addEventListener('click', (ev) => { if (ev.target === $('#authOverlay')) closeAuth(); });
  $$('#authTabs .tab').forEach((b) => b.addEventListener('click', () => setAuthTab(b.dataset.atab)));
  $('#authSubmit').addEventListener('click', submitAuth);
  $('#authForgotLink').addEventListener('click', showForgotPanel);
  $('#authPass').addEventListener('keydown', (e) => { if (e.key === 'Enter') submitAuth(); });
  $('#detailClose').addEventListener('click', () => closeOverlay('#detailOverlay', '#detailModal'));
  $('#detailOverlay').addEventListener('click', (ev) => { if (ev.target === $('#detailOverlay')) closeOverlay('#detailOverlay', '#detailModal'); });
  $('#orderClose').addEventListener('click', () => closeOverlay('#orderOverlay', '#orderModal'));
  $('#orderOverlay').addEventListener('click', (ev) => { if (ev.target === $('#orderOverlay')) closeOverlay('#orderOverlay', '#orderModal'); });
  // fix-batch-75: Copy buttons inside the order modal (VIP scan code) —
  // one delegated listener, so it works for every order opened.
  $('#orderBody').addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-copy]');
    if (!b) return;
    const val = b.dataset.copy;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(() => toast(t('copied'))).catch(() => toast(val));
    } else toast(val);
  });
  // fix-batch-79 item 1: password eye toggles (login/register, change
  // password, WooCommerce keys) — one delegated listener, so dynamically
  // rendered fields work too. Swaps the SVG eye / eye-off + aria-label.
  document.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-pw-eye]');
    if (!b) return;
    const inp = document.getElementById(b.dataset.pwEye);
    if (!inp) return;
    const show = inp.type === 'password';
    inp.type = show ? 'text' : 'password';
    b.innerHTML = show ? PW_EYE_OFF : PW_EYE_OPEN;
    b.setAttribute('aria-label', show ? t('hide_password') : t('show_password'));
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeTopLayer(); });
  $('#couponApplyBtn').addEventListener('click', applyCoupon);
  $('#couponInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') applyCoupon(); });
  $('#couponListBtn').addEventListener('click', openCouponList);
  $('#couponClose').addEventListener('click', () => closeOverlay('#couponOverlay', '#couponModal'));
  $('#couponOverlay').addEventListener('click', (ev) => { if (ev.target === $('#couponOverlay')) closeOverlay('#couponOverlay', '#couponModal'); });
  $('#addProductClose').addEventListener('click', () => closeOverlay('#addProductOverlay', '#addProductModal'));
  $('#addProductOverlay').addEventListener('click', (ev) => { if (ev.target === $('#addProductOverlay')) closeOverlay('#addProductOverlay', '#addProductModal'); });
  $('#checkoutBtn').addEventListener('click', () => { if (state.cart.length) openCheckout(); });
  $('#playStoreBtn').addEventListener('click', () => onAppButton('play_store_url'));
  $('#appStoreBtn').addEventListener('click', () => onAppButton('app_store_url'));
  hideStoreButtonsOnIOSApp(); // fb116: no store buttons inside the iOS app
  // Messenger links (floating button + footer): try the Messenger app first,
  // fall back to the web link if the app is not installed.
  ['#msgFabLink', '#messengerLink'].forEach((sel) => { const el = $(sel); if (el) el.addEventListener('click', openMessenger); });
  $$('.nav-item').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.view === 'cart') { openCart(); return; }
    closeCart();
    if (b.dataset.view === 'checkout') { openCheckout(); return; }
    showView(b.dataset.view);
  }));
  $$('#manageTabs .tab').forEach((b) => b.addEventListener('click', () => loadManage(b.dataset.mtab)));
  $$('[data-viewall]').forEach((b) => b.addEventListener('click', () => {
    state.brandFilter = '';
    state.typeFilter = '';
    state.sectionFilter = b.dataset.viewall;
    state.searchQuery = '';
    $('#searchInput').value = '';
    renderChips($('#brandChips'));
    renderTypeChips($('#typeChips'));
    showView('home');
    loadHomeGrid(true);
    const g = $('#gridHome');
    if (g) g.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  $('#homeMoreBtn').addEventListener('click', () => loadHomeGrid(false));
  $('#homeClearBtn').addEventListener('click', clearHomeFilters);
  let searchTimer = null;
  const doSearch = (closeSuggest) => {
    if (closeSuggest) hideSuggest();
    const q = $('#searchInput').value.trim();
    state.searchQuery = q.length >= 2 ? q : '';
    state.sectionFilter = '';
    showView('home');
    loadHomeGrid(true);
  };
  // fb101: live search suggestions — a popup under the search box with the
  // top matching products (thumb + name + price). Tap a row to open that
  // product; tap the footer row for the full results. It reuses the same
  // /products?q= search as the grid (same matching: name/brand/category/
  // type/options/SKU, case-insensitive substring). It only *shows* matches
  // — the Search button, Enter and the auto grid reload all work as before.
  // The debounced auto-search deliberately does NOT close the popup (it
  // would flash away 200 ms after appearing); only an explicit action does.
  let suggTimer = null;
  let suggSeq = 0;
  const hideSuggest = () => { const b = $('#searchSuggest'); if (b) b.hidden = true; };
  const suggPriceHTML = (p) => {
    const hasOpts = Array.isArray(p.options) && p.options.length > 0;
    // fb111: show the first in-stock option's effective price (with its
    // strike-through when that option is on sale).
    // fb117: the sale is dead once the product's limit is used up.
    if (hasOpts) {
      const opt = p.options.find((o) => o.in_stock) || p.options[0];
      const s = optionSalePrice(opt, p);
      if (s != null) return '<span class="was">' + fmt(opt.price) + '</span>' + fmt(s);
      const mg = megaDisplayPrice(p, opt); // fb115, fb117: limit-aware
      if (mg != null) return '<span class="was">' + fmt(opt.price) + '</span>' + fmt(mg);
      return fmt(optionPrice(opt, p));
    }
    const hasSale = p.sale_price != null && p.sale_price !== '' && Number(p.sale_price) < Number(p.price) && saleLimitActive(p);
    if (hasSale) return '<span class="was">' + fmt(p.price) + '</span>' + fmt(p.sale_price);
    const mg = megaDisplayPrice(p, null); // fb115, fb117: limit-aware
    if (mg != null) return '<span class="was">' + fmt(p.price) + '</span>' + fmt(mg);
    return fmt(displayPrice(p));
  };
  const paintSuggest = (items, q) => {
    const box = $('#searchSuggest');
    if (!box) return;
    if ($('#searchInput').value.trim() !== q) return; // typed on already
    if (!items.length) {
      box.innerHTML = '<div class="sugg-empty">' + esc(t('no_products_found')) + '</div>';
      box.hidden = false;
      return;
    }
    box.innerHTML = items.map((p) =>
      '<button type="button" class="sugg-row" data-sugg="' + esc(String(p.id)) + '">' +
      (p.image_url ? '<img class="sugg-thumb" src="' + esc(p.image_url) + '" alt="" loading="lazy" onerror="this.remove()">' : '<span class="sugg-thumb-ph">🖼</span>') +
      '<span class="sugg-name">' + esc(p.name) + '</span>' +
      '<span class="sugg-price">' + suggPriceHTML(p) + '</span></button>'
    ).join('') +
    '<button type="button" class="sugg-row sugg-all" data-sugg-all="1">🔍 ' + esc(t('search_all_for').replace('{q}', q)) + '</button>';
    box.hidden = false;
  };
  const fetchSuggest = async (q) => {
    const seq = ++suggSeq;
    try {
      const data = await api('/products?q=' + encodeURIComponent(q) + '&limit=6');
      if (seq !== suggSeq) return; // a newer keystroke already fired
      paintSuggest(data.items || [], q);
    } catch (e) { /* suggestions are best-effort; the grid search still works */ }
  };
  $('#searchBtn').addEventListener('click', () => doSearch(true));
  $('#searchInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') doSearch(true); else if (e.key === 'Escape') hideSuggest(); });
  $('#searchInput').addEventListener('input', () => {
    clearTimeout(searchTimer);
    clearTimeout(suggTimer);
    const v = $('#searchInput').value.trim();
    if (v.length < 2) { hideSuggest(); return; }
    suggTimer = setTimeout(() => fetchSuggest(v), 300);
    searchTimer = setTimeout(() => {
      if ($('#searchInput').value.trim().length >= 2) doSearch();
    }, 500);
  });
  $('#searchSuggest').addEventListener('click', (e) => {
    const all = e.target.closest('[data-sugg-all]');
    if (all) { hideSuggest(); $('#searchInput').blur(); doSearch(); return; }
    const row = e.target.closest('[data-sugg]');
    if (!row) return;
    hideSuggest();
    $('#searchInput').blur();
    openProduct(row.dataset.sugg);
  });
  document.addEventListener('click', (e) => {
    const box = $('#searchSuggest');
    if (box && !box.hidden && !e.target.closest('.search-row')) hideSuggest();
  });
}

/* ---------------- push notifications (fix-batch-29, staff order alerts) ----------------
   Runs ONLY inside the Capacitor app: the shop website in a normal browser
   has no window.Capacitor, so this is a no-op there. When the native app
   is present, ask for push permission, register with FCM and send the
   device token to the shop server (only while logged in). Every failure
   is swallowed silently — push must never break the shop.
   Token delivery uses the normal api() (with its auto-retry), and the
   server upserts by token, so re-registering is harmless. */
let pushRegistered = false;
/* fb106: push registration used to fail silently — the phone never got a
   token and nothing said why. Record each step (kept in localStorage so
   Manage → Devices can show it on the same device) without ever changing
   shop behaviour: failures still never break the shop. */
let pushDiag = null;
function setPushDiag(status, detail) {
  try {
    pushDiag = { status: status, detail: detail || '', at: new Date().toISOString(),
      platform: (window.Capacitor && window.Capacitor.getPlatform && window.Capacitor.getPlatform()) || '' };
    localStorage.setItem('bm_push_diag', JSON.stringify(pushDiag));
  } catch (e) { /* diagnostic only */ }
}
function readPushDiag() {
  if (pushDiag) return pushDiag;
  try {
    const raw = localStorage.getItem('bm_push_diag');
    if (raw) pushDiag = JSON.parse(raw);
  } catch (e) { /* ignore */ }
  return pushDiag;
}
function pushDiagText(d) {
  if (!d) return 'Not attempted yet';
  switch (d.status) {
    case 'not_app': return 'Not the app (no push plugin)';
    case 'not_logged_in': return 'Not logged in';
    case 'permission_denied': return 'Permission not granted' + (d.detail ? ' (' + d.detail + ')' : '');
    case 'waiting': return 'Waiting for APNs token…';
    case 'registered': return 'Token received ✓';
    case 'send_failed': return 'Token received but NOT saved on server';
    case 'register_error': return 'Registration failed';
    case 'register_threw': return 'Register call failed';
    default: return d.status;
  }
}
async function registerPushToken() {
  try {
    if (pushRegistered || !state.token) { if (!state.token) setPushDiag('not_logged_in', ''); return; }
    const cap = typeof window !== 'undefined' ? window.Capacitor : null;
    const PN = cap && cap.Plugins && cap.Plugins.PushNotifications;
    if (!PN) { setPushDiag('not_app', ''); return; }
    const platform = (cap.getPlatform && cap.getPlatform()) || 'android';
    if (platform !== 'android' && platform !== 'ios') return;
    pushRegistered = true; // one registration attempt per page load
    const perm = await PN.requestPermissions();
    if (!perm || perm.receive !== 'granted') { setPushDiag('permission_denied', perm && perm.receive ? String(perm.receive) : ''); return; }
    // Foreground + tap handlers (fix-batch-31): added once per page load,
    // next to the token registration, so a push that arrives while the
    // app is open (or is tapped from the system tray) is never lost.
    if (!pushListenersAdded) {
      pushListenersAdded = true;
      try { PN.addListener('pushNotificationReceived', onForegroundPush); } catch (e) { /* silent */ }
      try { PN.addListener('pushNotificationActionPerformed', onPushActionPerformed); } catch (e) { /* silent */ }
    }
    PN.addListener('registration', async (reg) => {
      try {
        if (reg && reg.value) {
          setPushDiag('registered', 'token ' + String(reg.value).slice(0, 8) + '…' + String(reg.value).slice(-4));
          await api('/devices/register', { method: 'POST', body: JSON.stringify({ token: reg.value, platform }), idempotent: true });
        } else {
          setPushDiag('register_error', 'empty token from APNs');
        }
      } catch (e) { /* token delivery must never break the shop */
        setPushDiag('send_failed', e && e.message ? String(e.message).slice(0, 120) : '');
      }
    });
    PN.addListener('registrationError', (err) => {
      setPushDiag('register_error', err && (err.message || err.error) ? String(err.message || err.error).slice(0, 160) : 'no detail from iOS');
    });
    try {
      await PN.register();
      setPushDiag('waiting', 'asked iOS for a token');
    } catch (e) {
      setPushDiag('register_threw', e && e.message ? String(e.message).slice(0, 160) : '');
    }
  } catch (e) { /* push unavailable — shop works exactly as before */ }
}

/* ---------------- foreground push banner (fix-batch-31) ----------------
   Android shows NO system notification while the app is open — the
   Capacitor plugin hands the message to the app via
   pushNotificationReceived instead, and without a listener nothing
   visible happens (that's why Test push said 1 ✓ / 0 ✗ but nothing
   appeared on the tablet). The banner below is the visible half:
   title + body, tap → that order (or the inbox), × / 6s auto-dismiss.
   pushNotificationActionPerformed covers the system-notification tap
   (background / killed app). Every handler is wrapped so push handling
   can never break the shop. */
let pushBannerTimer = null;
let pushBannerOrderId = null;
let pushListenersAdded = false;

function showPushBanner(title, body, orderId) {
  try {
    const bar = $('#pushBanner');
    const titleEl = $('#pushBannerTitle');
    const textEl = $('#pushBannerText');
    if (!bar || !titleEl || !textEl) return;
    titleEl.textContent = title || t('notif_title');
    textEl.textContent = body || '';
    const closeBtn = $('#pushBannerClose');
    if (closeBtn) closeBtn.setAttribute('aria-label', t('push_banner_close'));
    pushBannerOrderId = orderId || null;
    bar.hidden = false;
    if (pushBannerTimer) clearTimeout(pushBannerTimer);
    pushBannerTimer = setTimeout(hidePushBanner, 6000);
  } catch (e) { /* banner must never break the shop */ }
}

function hidePushBanner() {
  try {
    if (pushBannerTimer) { clearTimeout(pushBannerTimer); pushBannerTimer = null; }
    const bar = $('#pushBanner');
    if (bar) bar.hidden = true;
    pushBannerOrderId = null;
  } catch (e) { /* silent */ }
}

function onForegroundPush(notification) {
  try {
    if (!notification) return;
    const title = notification.title || '';
    const body = notification.body || '';
    const orderId = notification.data && notification.data.order_id ? String(notification.data.order_id) : null;
    if (title || body) showPushBanner(title, body, orderId);
    loadNotifications();
  } catch (e) { /* push handling must never break the shop */ }
}

function onPushActionPerformed(action) {
  try {
    const n = action && action.notification;
    const orderId = n && n.data && n.data.order_id ? String(n.data.order_id) : null;
    goToNotificationOrder(orderId);
  } catch (e) { /* silent */ }
}

/* ---------------- notification inbox (fix-batch-30) ----------------
   The reliable half of order alerts: the server stores one inbox row per
   recipient phone on every order and status change, and the app polls
   for them. Unlike the FCM push (permission / token / key can each
   silently break it), a row the server wrote is always there when the
   app opens. Bell badge = unread count; tapping a row marks it read
   and jumps to that order (staff → Manage order, customer → My Orders). */
let notifUnread = 0;
let notifPollTimer = null;
let notifPollBusy = false;

function updateNotifBadge() {
  const bell = $('#notifBell');
  const badge = $('#notifBadge');
  if (!bell || !badge) return;
  bell.hidden = !state.user;
  if (notifUnread > 0) {
    badge.hidden = false;
    badge.textContent = notifUnread > 99 ? '99+' : String(notifUnread);
  } else {
    badge.hidden = true;
  }
}

async function loadNotifications() {
  if (!state.token || !state.user) return;
  try {
    const data = await api('/notifications');
    notifUnread = data.unread || 0;
    updateNotifBadge();
  } catch (e) { /* polling must never break the shop */ }
}

function startNotifPolling() {
  stopNotifPolling();
  if (!state.token || !state.user) return;
  notifPollTimer = setInterval(() => {
    if (notifPollBusy) return;
    notifPollBusy = true;
    loadNotifications().finally(() => { notifPollBusy = false; });
  }, 30000);
}

function stopNotifPolling() {
  if (notifPollTimer) { clearInterval(notifPollTimer); notifPollTimer = null; }
}

function openNotifications() {
  openOverlay('#notifOverlay', '#notifModal');
  renderNotifications();
}

async function renderNotifications() {
  const body = $('#notifBody');
  if (!body) return;
  body.innerHTML = '<div class="loading">' + esc(t('loading')) + '</div>';
  try {
    const data = await api('/notifications');
    const items = data.notifications || [];
    notifUnread = data.unread || 0;
    updateNotifBadge();
    if (!items.length) {
      body.innerHTML = '<div class="empty">' + esc(t('notif_empty')) + '</div>';
      return;
    }
    body.innerHTML =
      (notifUnread > 0
        ? '<div class="center" style="margin-bottom:10px"><button class="link-btn" type="button" id="notifReadAllBtn">' + esc(t('notif_mark_all')) + '</button></div>'
        : '') +
      items.map((n) =>
        '<button type="button" class="notif-row' + (n.is_read ? '' : ' unread') + '" data-notif="' + esc(String(n.id)) + '" data-order="' + esc(String(n.order_id || '')) + '">' +
        '<div class="nt-title">' + esc(n.title) + '</div>' +
        '<div class="nt-body">' + esc(n.body) + '</div>' +
        '<div class="nt-time">' + esc(fmtDate(n.created_at)) + '</div>' +
        '</button>').join('');
    const readAll = $('#notifReadAllBtn');
    if (readAll) readAll.addEventListener('click', async () => {
      try { await api('/notifications/read-all', { method: 'POST', idempotent: true }); } catch (e) { /* silent */ }
      renderNotifications();
    });
    $$('[data-notif]', body).forEach((b) => b.addEventListener('click', () => openNotificationOrder(b)));
  } catch (e) {
    body.innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>';
  }
}

/* Shared tap-to-order navigation for inbox rows, the foreground push
   banner and system-notification taps: staff → Manage order detail,
   customer → My Orders detail, no order → the inbox. */
function goToNotificationOrder(orderId) {
  if (!orderId) { openNotifications(); return; }
  if (!state.user) { openNotifications(); return; }
  const isStaff = !!(state.user.is_manager || state.user.is_sale_staff);
  if (isStaff) {
    showView('manage');
    loadManage('orders');
    openAdminOrder(orderId);
  } else {
    showView('orders');
    openOrderDetail(orderId);
  }
}

async function openNotificationOrder(btn) {
  const id = btn.dataset.notif;
  const orderId = btn.dataset.order;
  try { await api('/notifications/' + encodeURIComponent(id) + '/read', { method: 'POST', idempotent: true }); } catch (e) { /* silent */ }
  notifUnread = Math.max(0, notifUnread - 1);
  updateNotifBadge();
  if (!orderId) { renderNotifications(); return; }
  closeOverlay('#notifOverlay', '#notifModal');
  goToNotificationOrder(orderId);
}

/* ---------------- manage: devices (fix-batch-30) ----------------
   Registered push devices + the test-push diagnostic. Tokens are
   masked by the server — the full token never reaches this screen. */
// Email diagnostics (fix-batch-54): one line describing the last send
// attempt, or that no mail has been sent since the server started.
function mailLastSendText(last) {
  if (!last) return t('mail_never_sent');
  const when = last.at ? fmtDate(last.at) : '';
  const via = last.via === 'gmail-api' ? ' (Gmail API)' : last.via === 'smtp' ? ' (SMTP)' : '';
  if (last.sent) return (when ? when + ' — ' : '') + '✓ ' + (last.to || '') + via;
  const rk = last.reason === 'timeout' ? 'mail_reason_timeout'
    : last.reason === 'not_configured' ? 'mail_reason_not_configured'
    : 'mail_reason_send_failed';
  return (when ? when + ' — ' : '') + '✗ ' + t(rk) + (last.detail ? ' (' + last.detail + ')' : '');
}
async function renderManageDevices(body) {
  body.innerHTML = '<div class="mg-card"><h3>' + esc(t('devices_title')) + '</h3><div id="mgDevicesWrap"><div class="loading">' + esc(t('loading')) + '</div></div></div>';
  try {
    const data = await api('/manage/devices');
    // fb108: newest first — a just-registered device (e.g. the iOS row
    // after a rebuild) sits on top instead of at the bottom of the list.
    const devices = (data.devices || []).slice().sort((a, b) => {
      const ta = new Date((a && (a.last_seen || a.created_at)) || 0).getTime() || 0;
      const tb = new Date((b && (b.last_seen || b.created_at)) || 0).getTime() || 0;
      return tb - ta;
    });
    const wrap = $('#mgDevicesWrap');
    const statusKey = data.push_status === 'configured' ? 'devices_status_ok'
      : data.push_status === 'not_configured' ? 'devices_reason_not_configured'
      : (data.push_status === 'invalid_config' || data.push_status === 'init_failed') ? 'devices_reason_invalid_config'
      : 'devices_status_unknown';
    const diag = readPushDiag();
    const diagHtml = diag
      ? '<div class="line"><span>' + esc(t('devices_this_device')) + '</span><strong>' + esc((diag.platform ? diag.platform + ' — ' : '') + pushDiagText(diag)) + '</strong></div>' +
        (diag.detail ? '<div class="meta-line">' + esc(diag.detail) + (diag.at ? ' · ' + esc(fmtDate(diag.at)) : '') + '</div>' : '')
      : '<div class="line"><span>' + esc(t('devices_this_device')) + '</span><strong>Not attempted yet</strong></div>';
    wrap.innerHTML =
      '<div class="line"><span>' + esc(t('devices_status')) + '</span><strong>' + esc(t(statusKey)) + '</strong></div>' +
      '<div class="line"><span>' + esc(t('devices_apns')) + '</span><strong>' + esc(t(data.apns_status === 'configured' ? 'devices_apns_ok' : 'devices_apns_missing')) + '</strong></div>' +
      diagHtml +
      '<div style="margin:12px 0"><button class="btn btn-primary" type="button" id="mgTestPushBtn">' + esc(t('devices_test')) + '</button></div>' +
      '<div id="mgTestPushResult" class="meta-line"></div>' +
      (devices.length
        ? '<div class="table-wrap"><table class="mg-table"><thead><tr><th>' + esc(t('phone')) + '</th><th>Platform</th><th>' + esc(t('devices_last_seen')) + '</th><th>Token</th><th></th></tr></thead><tbody>' +
          devices.map((d) =>
            '<tr><td data-label="' + esc(t('phone')) + '">' + esc(d.user_phone || '') + '</td>' +
            '<td data-label="Platform">' + esc(d.platform || '') + '</td>' +
            '<td data-label="' + esc(t('devices_last_seen')) + '">' + esc(fmtDate(d.last_seen)) + '</td>' +
            '<td data-label="Token"><span class="masked">' + esc(d.token_masked || '') + '</span></td>' +
            '<td data-label="">' + (d.is_staff ? '<span class="status-pill">' + esc(t('devices_staff')) + '</span>' : '') + '</td></tr>').join('') +
          '</tbody></table></div>'
        : '<div class="empty">' + esc(t('devices_none')) + '</div>') +
      '<hr style="margin:18px 0">' +
      '<h3 style="margin:0 0 8px">' + esc(t('mail_title')) + '</h3>' +
      '<div id="mgMailWrap"><div class="loading">' + esc(t('loading')) + '</div></div>';
    $('#mgTestPushBtn').addEventListener('click', async () => {
      const btn = $('#mgTestPushBtn');
      const out = $('#mgTestPushResult');
      btn.disabled = true;
      btn.textContent = t('devices_testing');
      try {
        const res = await api('/manage/devices/test-push', { method: 'POST' });
        if (res.sent) {
          out.textContent = t('devices_test_ok') + ' — ' + (res.success || 0) + ' ✓ / ' + (res.failure || 0) + ' ✗';
          toast(t('devices_test_ok'));
        } else {
          const rk = res.reason === 'no_tokens' ? 'devices_reason_no_tokens'
            : res.reason === 'not_configured' ? 'devices_reason_not_configured'
            : (res.reason === 'invalid_config' || res.reason === 'init_failed') ? 'devices_reason_invalid_config'
            : 'devices_reason_send_failed';
          out.textContent = t('devices_test_fail') + ' — ' + t(rk) + (res.detail ? ' (' + res.detail + ')' : '');
        }
      } catch (e) {
        out.textContent = t('devices_test_fail') + ' — ' + t('error_load');
      }
      btn.disabled = false;
      btn.textContent = t('devices_test');
    });
    // Email diagnostics (fix-batch-54): show Gmail status + last send,
    // with a one-tap test mail to the shop's own inbox.
    const mailWrap = $('#mgMailWrap');
    async function refreshMailStatus() {
      try {
        const m = await api('/manage/mail-status');
        const st = m.status === 'configured' ? 'mail_configured' : 'mail_not_configured';
        const modeSuffix = m.mode === 'gmail-api' ? ' · Gmail API' : m.mode === 'smtp' ? ' · SMTP' : '';
        mailWrap.innerHTML =
          '<div class="line"><span>' + esc(t('mail_status')) + '</span><strong>' + esc(t(st)) + modeSuffix + '</strong></div>' +
          '<div class="line"><span>' + esc(t('mail_from')) + '</span><strong>' + esc(m.from || '—') + '</strong></div>' +
          '<div class="line"><span>' + esc(t('mail_last_send')) + '</span><span>' + esc(mailLastSendText(m.last)) + '</span></div>' +
          '<div style="margin:12px 0"><button class="btn btn-primary" type="button" id="mgTestMailBtn">' + esc(t('mail_test')) + '</button></div>' +
          '<div id="mgTestMailResult" class="meta-line"></div>';
        $('#mgTestMailBtn').addEventListener('click', async () => {
          const b = $('#mgTestMailBtn'); const o = $('#mgTestMailResult');
          b.disabled = true; b.textContent = t('mail_testing');
          try {
            const r = await api('/manage/mail-test', { method: 'POST' });
            if (r.sent) { o.textContent = t('mail_test_ok'); toast(t('mail_test_ok')); }
            else {
              const rk = r.reason === 'timeout' ? 'mail_reason_timeout'
                : r.reason === 'not_configured' ? 'mail_reason_not_configured'
                : 'mail_reason_send_failed';
              o.textContent = t('mail_test_fail') + ' — ' + t(rk);
            }
          } catch (e) { o.textContent = t('mail_test_fail') + ' — ' + t('error_load'); }
          b.disabled = false; b.textContent = t('mail_test');
          refreshMailStatus();
        });
      } catch (e) {
        if (mailWrap) mailWrap.innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>';
      }
    }
    refreshMailStatus();
  } catch (e) {
    const wrap = $('#mgDevicesWrap');
    if (wrap) wrap.innerHTML = '<div class="error-box">' + esc(t('error_load')) + '</div>';
  }
}

// Native splash (Capacitor app only): hide once the shop has rendered, so the
// splash stays up while Render wakes instead of a long white screen. No-op in
// a normal browser (window.Capacitor is undefined there). Safety timeout hides
// it after 20s no matter what, so it can never stick forever.
let splashHidden = false;
function hideSplash() {
  if (splashHidden) return;
  splashHidden = true;
  try {
    const ss = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.SplashScreen;
    if (ss && ss.hide) { const p = ss.hide(); if (p && p.catch) p.catch(function(){}); }
  } catch (e) {}
}
setTimeout(hideSplash, 20000);
async function init() {
  wire();
  applyI18n();
  updateCartBadge();
  updateWishlistBadge();
  renderCart();
  await restoreSession();
  registerPushToken();
  loadNotifications();
  startNotifPolling();
  await loadShopInfo();
  loadChatStatus(); // fb129: bubble appears only when the chat is available
  await loadBrands();
  await loadTypes();
  await refreshMegaSale(); // fb115: server time for the countdown + prices
  megaStripTimer = setInterval(paintMegaStrip, 1000);
  loadHome();
}
document.addEventListener('DOMContentLoaded', init);
