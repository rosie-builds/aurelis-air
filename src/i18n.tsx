import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

export type Lang = 'en' | 'ar'
type Pair = { en: string; ar: string }

export const DICT: Record<string, Pair> = {
  /* brand + shell */
  'brand.name': { en: 'AURELIS', ar: 'أوريليس' },
  'brand.air': { en: 'AIR', ar: 'للطيران' },
  'nav.book': { en: 'Book', ar: 'احجز' },
  'nav.destinations': { en: 'Destinations', ar: 'الوجهات' },
  'nav.map': { en: 'Route map', ar: 'خريطة الخطوط' },
  'nav.onboard': { en: 'Onboard', ar: 'على المتن' },
  'nav.fleet': { en: 'Fleet', ar: 'الأسطول' },
  'nav.loyalty': { en: 'Loyalty', ar: 'الولاء' },
  'nav.help': { en: 'Help', ar: 'المساعدة' },
  'nav.status': { en: 'Flight status', ar: 'حالة الرحلة' },
  'nav.manage': { en: 'Manage booking', ar: 'إدارة الحجز' },
  'nav.menu': { en: 'Menu', ar: 'القائمة' },
  'nav.close': { en: 'Close', ar: 'إغلاق' },
  'nav.skip': { en: 'Skip to content', ar: 'تخطَّ إلى المحتوى' },
  'theme.toggle': { en: 'Switch theme', ar: 'تغيير المظهر' },
  'lang.toggle': { en: 'العربية', ar: 'English' },

  /* common */
  'c.from': { en: 'From', ar: 'من' },
  'c.to': { en: 'To', ar: 'إلى' },
  'c.depart': { en: 'Departing', ar: 'المغادرة' },
  'c.arrive': { en: 'Arriving', ar: 'الوصول' },
  'c.return': { en: 'Returning', ar: 'العودة' },
  'c.passengers': { en: 'Passengers', ar: 'المسافرون' },
  'c.passenger': { en: 'passenger', ar: 'مسافر' },
  'c.cabin': { en: 'Cabin', ar: 'الدرجة' },
  'c.economy': { en: 'Economy', ar: 'الاقتصادية' },
  'c.premium': { en: 'Premium economy', ar: 'الاقتصادية الممتازة' },
  'c.business': { en: 'Business', ar: 'الأعمال' },
  'c.oneWay': { en: 'One way', ar: 'ذهاب فقط' },
  'c.roundTrip': { en: 'Return', ar: 'ذهاب وعودة' },
  'c.adults': { en: 'Adults', ar: 'بالغون' },
  'c.adult': { en: 'adult', ar: 'بالغ' },
  'c.child': { en: 'child', ar: 'طفل' },
  'c.infant': { en: 'infant', ar: 'رضيع' },
  'c.children': { en: 'Children', ar: 'أطفال' },
  'c.infants': { en: 'Infants', ar: 'رضّع' },
  'c.search': { en: 'Search flights', ar: 'ابحث عن رحلات' },
  'c.seeAll': { en: 'See all', ar: 'عرض الكل' },
  'c.learnMore': { en: 'Learn more', ar: 'اعرف أكثر' },
  'c.next': { en: 'Continue', ar: 'متابعة' },
  'c.back': { en: 'Back', ar: 'رجوع' },
  'c.cancel': { en: 'Cancel', ar: 'إلغاء' },
  'c.total': { en: 'Total', ar: 'الإجمالي' },
  'c.subtotal': { en: 'Subtotal', ar: 'المجموع الفرعي' },
  'c.taxes': { en: 'Taxes and carrier charges', ar: 'الضرائب ورسوم النقل' },
  'c.fare': { en: 'Fare', ar: 'الأجرة' },
  'c.included': { en: 'Included', ar: 'مشمول' },
  'c.notIncluded': { en: 'Not included', ar: 'غير مشمول' },
  'c.select': { en: 'Select', ar: 'اختر' },
  'c.selected': { en: 'Selected', ar: 'مختار' },
  'c.perPerson': { en: 'per traveller', ar: 'للمسافر' },
  'c.free': { en: 'Free', ar: 'مجانًا' },
  'c.none': { en: 'None', ar: 'لا شيء' },
  'c.yes': { en: 'Yes', ar: 'نعم' },
  'c.no': { en: 'No', ar: 'لا' },
  'c.min': { en: 'min', ar: 'د' },
  'c.hour': { en: 'h', ar: 'س' },
  'c.direct': { en: 'Direct', ar: 'مباشر' },
  'c.stops': { en: '1 stop', ar: 'توقف واحد' },
  'c.via': { en: 'via', ar: 'عبر' },
  'c.perBag': { en: 'per bag', ar: 'للحقيبة' },
  'c.fromPrice': { en: 'from', ar: 'ابتداءً من' },
  'c.required': { en: 'Required', ar: 'مطلوب' },
  'c.optional': { en: 'Optional', ar: 'اختياري' },
  'c.reference': { en: 'Booking reference', ar: 'رقم الحجز' },
  'c.duration': { en: 'Duration', ar: 'المدة' },
  'c.aircraft': { en: 'Aircraft', ar: 'الطائرة' },
  'c.date': { en: 'Date', ar: 'التاريخ' },
  'c.surname': { en: 'Last name', ar: 'اسم العائلة' },
  'c.email': { en: 'Email', ar: 'البريد الإلكتروني' },
  'c.phone': { en: 'Mobile', ar: 'الجوال' },
  'c.name': { en: 'Name', ar: 'الاسم' },
  'c.seat': { en: 'Seat', ar: 'المقعد' },
  'c.gate': { en: 'Gate', ar: 'البوابة' },
  'c.terminal': { en: 'Terminal', ar: 'الصالة' },
  'c.boarding': { en: 'Boarding', ar: 'الصعود' },
  'c.print': { en: 'Print', ar: 'طباعة' },
  'c.copy': { en: 'Copy', ar: 'نسخ' },
  'c.copied': { en: 'Copied', ar: 'تم النسخ' },
  'c.demo': { en: 'Demo', ar: 'تجريبي' },
  'c.filters': { en: 'Filters', ar: 'المرشحات' },
  'c.reset': { en: 'Reset', ar: 'إعادة تعيين' },
  'c.results': { en: 'results', ar: 'نتيجة' },
  'c.sortBy': { en: 'Sort by', ar: 'الترتيب' },
  'c.cheapest': { en: 'Cheapest', ar: 'الأرخص' },
  'c.fastest': { en: 'Fastest', ar: 'الأسرع' },
  'c.earliest': { en: 'Earliest', ar: 'الأبكر' },

  /* home */
  'home.tag': { en: 'A fictional airline, built to be explored', ar: 'شركة طيران خيالية، صُنعت لتُستكشف' },
  'home.title1': { en: 'Fly the ', ar: 'نطير إلى ' },
  'home.title2': { en: 'long light', ar: 'الضوء البعيد' },
  'home.title3': { en: '.', ar: '.' },
  'home.sub': {
    en: 'Thirty-six cities across four continents, one quiet standard of service. Search a fare, choose how you fly, and we take it from there.',
    ar: 'ست وثلاثون مدينة على أربع قارات، ومعيار واحد هادئ للخدمة. ابحث عن سعر، واختر كيف تسافر، ونحن نتولى الباقي.',
  },
  'home.cta1': { en: 'Search flights', ar: 'ابحث عن رحلات' },
  'home.cta2': { en: 'Explore the network', ar: 'استكشف شبكة الخطوط' },
  'home.marquee1': { en: 'Two hubs: Cairo and Lisbon', ar: 'مركزان: القاهرة ولشبونة' },
  'home.marquee2': { en: 'Fare families from Light to Flex', ar: 'فئات أسعار من لايت إلى فليكس' },
  'home.marquee3': { en: 'Seats chosen at booking', ar: 'اختيار المقعد عند الحجز' },
  'home.marquee4': { en: 'Boarding pass in your browser', ar: 'بطاقة الصعود في متصفحك' },
  'home.marquee5': { en: 'Four tiers of loyalty', ar: 'أربع درجات في برنامج الولاء' },

  'home.promise.eyebrow': { en: 'The Aurelis way', ar: 'طريقة أوريليس' },
  'home.promise.title': { en: 'A small airline with a long reach', ar: 'شركة صغيرة بمدى بعيد' },
  'home.promise.body': {
    en: 'We fly one fleet family, one cabin standard and one idea of service: fewer decisions for you, made properly. Everything below is real in the browser, from fare families to the boarding pass.',
    ar: 'نطير بأسطول واحد ومعيار واحد للدرجات وفكرة واحدة عن الخدمة: قرارات أقل لك، تُتخذ بإتقان. كل ما بالأسفل يعمل فعليًا في المتصفح، من فئات الأسعار إلى بطاقة الصعود.',
  },
  'home.p1.t': { en: 'Fare families, clearly split', ar: 'فئات أسعار واضحة' },
  'home.p1.d': { en: 'Light, Classic and Flex, each with its own bag, seat and change rules shown before you pay.', ar: 'لايت وكلاسيك وفليكس، لكل منها قواعدها في الأمتعة والمقاعد والتغيير قبل الدفع.' },
  'home.p2.t': { en: 'Seats you pick yourself', ar: 'مقاعد تختارها بنفسك' },
  'home.p2.d': { en: 'A live seat map with extra-legroom rows, priced up front and stored with your booking.', ar: 'خريطة مقاعد حية مع صفوف بمساحة إضافية، بسعر معلن ومحفوظ مع حجزك.' },
  'home.p3.t': { en: 'Check-in without an app', ar: 'تسجيل وصول دون تطبيق' },
  'home.p3.d': { en: 'Check in here, choose a seat, and carry a boarding pass that prints properly.', ar: 'سجّل وصولك هنا، واختر مقعدًا، واحمل بطاقة صعود تُطبع بشكل صحيح.' },

  'home.dest.eyebrow': { en: 'Where we fly', ar: 'إلى أين نطير' },
  'home.dest.title': { en: 'Thirty-six cities, four continents', ar: 'ست وثلاثون مدينة، أربع قارات' },
  'home.dest.body': { en: 'Two hubs, one network. Every city below has its own page with routes, timing and the reason to go.', ar: 'مركزان وشبكة واحدة. لكل مدينة بالأسفل صفحتها الخاصة بخطوطها وتوقيتها وسبب زيارتها.' },

  'home.map.eyebrow': { en: 'The network', ar: 'الشبكة' },
  'home.map.title': { en: 'Two hubs, drawn from Cairo and Lisbon', ar: 'مركزان، ينطلقان من القاهرة ولشبونة' },
  'home.map.body': { en: 'Every route we fly, with nonstop times. Tap a city to read its page.', ar: 'كل خط نطيره، مع زمن الرحلة المباشرة. اضغط على مدينة لقراءة صفحتها.' },

  'home.cabin.eyebrow': { en: 'Onboard', ar: 'على المتن' },
  'home.cabin.title': { en: 'Three cabins, one standard', ar: 'ثلاث درجات، معيار واحد' },
  'home.cabin.business': { en: 'Business', ar: 'الأعمال' },
  'home.cabin.business.d': { en: 'A private suite, a made bed, and a cabin that stays quiet.', ar: 'جناح خاص، وسرير مُهيأ، ومقصورة تبقى هادئة.' },
  'home.cabin.premium': { en: 'Premium economy', ar: 'الاقتصادية الممتازة' },
  'home.cabin.premium.d': { en: 'A wider seat, more recline, and your own armrest on both sides.', ar: 'مقعد أوسع، وميل أكبر، ومسند ذراع خاص بك على الجانبين.' },
  'home.cabin.economy': { en: 'Economy', ar: 'الاقتصادية' },
  'home.cabin.economy.d': { en: 'Slim seats, real legroom, and a window that is worth paying attention to.', ar: 'مقاعد نحيلة، ومساحة حقيقية للساقين، ونافذة تستحق الانتباه.' },

  'home.loyalty.eyebrow': { en: 'Aurelis Miles', ar: 'أميال أوريليس' },
  'home.loyalty.title': { en: 'Four tiers. One that suits how you fly.', ar: 'أربع درجات. واحدة تناسب طريقة سفرك.' },
  'home.loyalty.body': { en: 'Horizon, Meridian, Zenith and Apex. Miles never expire while your account stays open, and every tier adds something you actually use.', ar: 'الأفق وخط الزوال والذروة والقمة. الأميال لا تنتهي ما دام حسابك مفتوحًا، وكل درجة تضيف شيئًا تستخدمه فعلًا.' },

  'home.status.eyebrow': { en: 'Today', ar: 'اليوم' },
  'home.status.title': { en: 'Where is my flight?', ar: 'أين رحلتي؟' },
  'home.status.body': { en: 'Look up any Aurelis flight number for gate, terminal and timing.', ar: 'ابحث عن أي رقم رحلة لأوريليس لمعرفة البوابة والصالة والتوقيت.' },

  'home.bags.eyebrow': { en: 'Plan ahead', ar: 'خطّط مسبقًا' },
  'home.bags.title': { en: 'Know the bag rules before the airport', ar: 'اعرف قواعد الأمتعة قبل المطار' },
  'home.bags.body': { en: 'Allowances by cabin and fare family, plus a calculator for extra bags and seats.', ar: 'المسموحات حسب الدرجة وفئة السعر، مع حاسبة للأمتعة والمقاعد الإضافية.' },

  /* search page */
  'search.title': { en: 'Choose your flight', ar: 'اختر رحلتك' },
  'search.modify': { en: 'Modify search', ar: 'تعديل البحث' },
  'search.resultsFor': { en: 'Flights', ar: 'رحلات' },
  'search.noFlights': { en: 'No flights match that search. Try another date or a different pair of cities.', ar: 'لا توجد رحلات مطابقة. جرّب تاريخًا آخر أو مدينتين مختلفتين.' },
  'search.filters.price': { en: 'Maximum fare', ar: 'أعلى سعر' },
  'search.filters.stops': { en: 'Stops', ar: 'التوقفات' },
  'search.filters.directOnly': { en: 'Nonstop only', ar: 'مباشر فقط' },
  'search.filters.departWindow': { en: 'Departure window', ar: 'نافذة المغادرة' },
  'search.filters.any': { en: 'Any time', ar: 'أي وقت' },
  'search.filters.morning': { en: 'Morning 06–12', ar: 'صباحًا ٦–١٢' },
  'search.filters.afternoon': { en: 'Afternoon 12–18', ar: 'بعد الظهر ١٢–١٨' },
  'search.filters.evening': { en: 'Evening 18–24', ar: 'مساءً ١٨–٢٤' },
  'search.fareFamily': { en: 'Fare family', ar: 'فئة السعر' },
  'search.selectFare': { en: 'Select', ar: 'اختر' },
  'search.seatsLeft': { en: 'seats left at this fare', ar: 'مقعدًا متبقيًا بهذا السعر' },
  'search.light': { en: 'Light', ar: 'لايت' },
  'search.classic': { en: 'Classic', ar: 'كلاسيك' },
  'search.flex': { en: 'Flex', ar: 'فليكس' },
  'search.light.d': { en: 'Personal item only', ar: 'حقيبة شخصية فقط' },
  'search.classic.d': { en: '1 checked bag · seat choice', ar: 'حقيبة مسجّلة · اختيار مقعد' },
  'search.flex.d': { en: '2 bags · free changes · refundable', ar: 'حقيبتان · تغيير مجاني · قابلة للاسترداد' },

  /* booking */
  'book.step1': { en: 'Passengers', ar: 'المسافرون' },
  'book.step2': { en: 'Seats and bags', ar: 'المقاعد والأمتعة' },
  'book.step3': { en: 'Payment', ar: 'الدفع' },
  'book.step4': { en: 'Confirmed', ar: 'تم التأكيد' },
  'book.yourTrip': { en: 'Your trip', ar: 'رحلتك' },
  'book.passenger': { en: 'Passenger', ar: 'المسافر' },
  'book.title': { en: 'Title', ar: 'اللقب' },
  'book.first': { en: 'First name', ar: 'الاسم الأول' },
  'book.last': { en: 'Last name', ar: 'اسم العائلة' },
  'book.dob': { en: 'Date of birth', ar: 'تاريخ الميلاد' },
  'book.contactTitle': { en: 'Contact details', ar: 'بيانات التواصل' },
  'book.contactNote': { en: 'Your booking confirmation is stored in this browser. No email is sent in this demo.', ar: 'يُحفظ تأكيد الحجز في هذا المتصفح. لا يُرسل بريد في هذا العرض.' },
  'book.adult': { en: 'Adult', ar: 'بالغ' },
  'book.child': { en: 'Child', ar: 'طفل' },
  'book.infant': { en: 'Infant', ar: 'رضيع' },
  'book.seatsTitle': { en: 'Choose your seats', ar: 'اختر مقاعدك' },
  'book.seatsNote': { en: 'Seats are held with your booking. Rows 1–3 and the exit rows have more room.', ar: 'تُحفظ المقاعد مع حجزك. الصفوف ١–٣ ومخارج الطوارئ بها مساحة أكبر.' },
  'book.bagsTitle': { en: 'Checked bags', ar: 'الأمتعة المسجّلة' },
  'book.bagsNote': { en: 'Each traveller gets {n} checked bag included with this fare.', ar: 'يحصل كل مسافر على {n} حقيبة مسجّلة مع هذه الفئة.' },
  'book.bagsNone': { en: 'This fare does not include a checked bag. Add one here, or travel with cabin baggage only.', ar: 'هذه الفئة لا تشمل حقيبة مسجّلة. أضف واحدة هنا، أو سافر بأمتعة المقصورة فقط.' },
  'book.addBag': { en: 'Add a bag', ar: 'أضف حقيبة' },
  'book.removeBag': { en: 'Remove', ar: 'إزالة' },
  'book.legroom': { en: 'Extra legroom', ar: 'مساحة إضافية للساقين' },
  'book.front': { en: 'Front of cabin', ar: 'مقدمة المقصورة' },
  'book.standard': { en: 'Standard', ar: 'قياسي' },
  'book.payTitle': { en: 'Payment', ar: 'الدفع' },
  'book.payNote': { en: 'This is a demo checkout. No card is charged and no details are stored or sent anywhere.', ar: 'هذه عملية دفع تجريبية. لا يُخصم أي مبلغ ولا تُحفظ البيانات أو تُرسل.' },
  'book.cardName': { en: 'Name on card', ar: 'الاسم على البطاقة' },
  'book.cardNumber': { en: 'Card number', ar: 'رقم البطاقة' },
  'book.expiry': { en: 'Expiry (MM/YY)', ar: 'الانتهاء (شهر/سنة)' },
  'book.cvc': { en: 'CVC', ar: 'رمز الأمان' },
  'book.demoCard': { en: 'Use a demo card', ar: 'استخدم بطاقة تجريبية' },
  'book.pay': { en: 'Pay and confirm', ar: 'ادفع وأكّد' },
  'book.agree': { en: 'I understand this is a fictional airline and no real travel is booked.', ar: 'أفهم أن هذه شركة طيران خيالية وأنه لا يُحجز سفر حقيقي.' },
  'book.summary': { en: 'Price summary', ar: 'ملخص السعر' },
  'book.missing': { en: 'Fill in the missing fields to continue.', ar: 'أكمل الحقول الناقصة للمتابعة.' },
  'book.confirmTitle': { en: 'You are booked', ar: 'تم الحجز' },
  'book.confirmBody': { en: 'Keep this reference. You can find it again under Manage booking, in this browser.', ar: 'احتفظ بهذا الرقم. يمكنك الوصول إليه في «إدارة الحجز» من هذا المتصفح.' },
  'book.boardingPass': { en: 'View boarding pass', ar: 'عرض بطاقة الصعود' },
  'book.manageCta': { en: 'Manage this booking', ar: 'إدارة هذا الحجز' },
  'book.confirmEmail': { en: 'Confirmation for', ar: 'تأكيد لـ' },

  /* manage */
  'manage.title': { en: 'Manage booking', ar: 'إدارة الحجز' },
  'manage.sub': { en: 'Find a booking by reference and surname, then add bags, choose seats or check in.', ar: 'ابحث عن حجز برقم الحجز واسم العائلة، ثم أضف أمتعة أو اختر مقاعد أو سجّل الوصول.' },
  'manage.find': { en: 'Find booking', ar: 'ابحث عن الحجز' },
  'manage.notFound': { en: 'No booking found with that reference and surname. Check the reference, or open Manage booking in the browser where you booked.', ar: 'لا يوجد حجز بهذا الرقم واسم العائلة. تحقق من الرقم، أو افتح إدارة الحجز في المتصفح الذي حجزت منه.' },
  'manage.yourBookings': { en: 'Bookings in this browser', ar: 'الحجوزات في هذا المتصفح' },
  'manage.empty': { en: 'No bookings yet. Search a flight to create one.', ar: 'لا توجد حجوزات بعد. ابحث عن رحلة لإنشاء حجز.' },
  'manage.itinerary': { en: 'Itinerary', ar: 'تفاصيل الرحلة' },
  'manage.checkin': { en: 'Check in', ar: 'تسجيل الوصول' },
  'manage.checkinOpen': { en: 'Check-in is open for this flight.', ar: 'تسجيل الوصول متاح لهذه الرحلة.' },
  'manage.checkinClosed': { en: 'Check-in opens 48 hours before departure. This demo keeps it open so you can see the flow.', ar: 'يفتح تسجيل الوصول قبل ٤٨ ساعة من المغادرة. يبقى مفتوحًا في هذا العرض لترى التجربة.' },
  'manage.addBagDone': { en: 'Bag added', ar: 'أُضيفت الحقيبة' },
  'manage.cancelBooking': { en: 'Cancel booking', ar: 'إلغاء الحجز' },
  'manage.cancelNote': { en: 'Cancelling removes the booking from this browser.', ar: 'الإلغاء يحذف الحجز من هذا المتصفح.' },
  'manage.cancelled': { en: 'Booking cancelled.', ar: 'أُلغي الحجز.' },
  'manage.checkedIn': { en: 'Checked in', ar: 'تم تسجيل الوصول' },
  'manage.passengers': { en: 'Passengers', ar: 'المسافرون' },

  /* check-in + boarding pass */
  'ci.title': { en: 'Online check-in', ar: 'تسجيل الوصول' },
  'ci.sub': { en: 'Confirm your details, choose a seat if you have not, and collect a boarding pass.', ar: 'أكّد بياناتك، واختر مقعدًا إن لم تختر، واحصل على بطاقة الصعود.' },
  'ci.confirm': { en: 'Check in and get boarding pass', ar: 'سجّل الوصول واحصل على البطاقة' },
  'ci.done': { en: 'You are checked in', ar: 'تم تسجيل وصولك' },
  'ci.passTitle': { en: 'Boarding pass', ar: 'بطاقة الصعود' },
  'ci.passNote': { en: 'Boarding closes 20 minutes before departure.', ar: 'يُغلق الصعود قبل ٢٠ دقيقة من المغادرة.' },
  'ci.gate': { en: 'Gate', ar: 'البوابة' },
  'ci.zone': { en: 'Zone', ar: 'المنطقة' },
  'ci.sequence': { en: 'Sequence', ar: 'التسلسل' },
  'ci.boardingTime': { en: 'Boarding', ar: 'الصعود' },
  'ci.bagDrop': { en: 'Bag drop closes 45 minutes before departure.', ar: 'يُغلق تسليم الأمتعة قبل ٤٥ دقيقة من المغادرة.' },
  'ci.seatChange': { en: 'Change seat', ar: 'تغيير المقعد' },

  /* destinations */
  'dest.title': { en: 'Destinations', ar: 'الوجهات' },
  'dest.sub': { en: 'Every city we fly to, grouped by country. Nonstop times are shown from our nearest hub.', ar: 'كل مدينة نطير إليها، مرتبة حسب البلد. الأزمنة المباشرة معروضة من أقرب مركز لنا.' },
  'dest.all': { en: 'All destinations', ar: 'كل الوجهات' },
  'dest.countries': { en: 'Countries', ar: 'البلدان' },
  'dest.byCountry': { en: 'Cities in', ar: 'مدن في' },
  'dest.flightsFrom': { en: 'Flights from', ar: 'رحلات من' },
  'dest.nonstop': { en: 'Nonstop', ar: 'مباشر' },
  'dest.oneStop': { en: 'One stop', ar: 'توقف واحد' },
  'dest.bookThis': { en: 'Search flights to', ar: 'ابحث عن رحلات إلى' },
  'dest.highlights': { en: 'Worth your time', ar: 'يستحق وقتك' },
  'dest.otherCities': { en: 'More destinations', ar: 'وجهات أخرى' },
  'dest.backToAll': { en: 'All destinations', ar: 'كل الوجهات' },
  'dest.airport': { en: 'Airport', ar: 'المطار' },
  'dest.region': { en: 'Region', ar: 'المنطقة' },
  'dest.countryPage': { en: 'Country guide', ar: 'دليل البلد' },

  /* route map */
  'map.title': { en: 'The route map', ar: 'خريطة الخطوط' },
  'map.sub': { en: 'Every nonstop route in the network, drawn from our two hubs. Choose a region to narrow it down.', ar: 'كل خط مباشر في الشبكة، مرسوم من مركزينا. اختر منطقة لتضييق النطاق.' },
  'map.all': { en: 'All regions', ar: 'كل المناطق' },
  'map.hubs': { en: 'Hubs', ar: 'المراكز' },
  'map.destinations': { en: 'Destinations', ar: 'الوجهات' },
  'map.routeList': { en: 'Nonstop routes', ar: 'الخطوط المباشرة' },
  'map.routeFrom': { en: 'from', ar: 'من' },
  'map.routeTo': { en: 'to', ar: 'إلى' },
  'map.nonstopTime': { en: 'Nonstop time', ar: 'زمن مباشر' },
  'map.book': { en: 'Search', ar: 'بحث' },
  'map.count': { en: 'routes shown', ar: 'خطًا معروضًا' },

  /* baggage + calculator */
  'bag.title': { en: 'Baggage', ar: 'الأمتعة' },
  'bag.sub': { en: 'What is included, what it costs to add, and what cannot fly. Rules below apply to every Aurelis fare.', ar: 'ما هو مشمول، وكم يكلف الإضافة، وما لا يمكن نقله. القواعد بالأسفل تسري على كل فئات أوريليس.' },
  'bag.cabinTitle': { en: 'Cabin baggage', ar: 'أمتعة المقصورة' },
  'bag.checkedTitle': { en: 'Checked baggage', ar: 'الأمتعة المسجّلة' },
  'bag.calcTitle': { en: 'Bag and fare calculator', ar: 'حاسبة الأمتعة والسعر' },
  'bag.calcSub': { en: 'Pick a route, cabin and fare family to see the full price including bags and seats.', ar: 'اختر خطًا ودرجة وفئة سعر لترى السعر الكامل مع الأمتعة والمقاعد.' },
  'bag.extraBags': { en: 'Extra bags', ar: 'أمتعة إضافية' },
  'bag.legroomSeats': { en: 'Extra-legroom seats', ar: 'مقاعد بمساحة إضافية' },
  'bag.estimate': { en: 'Estimated total', ar: 'الإجمالي التقديري' },
  'bag.special': { en: 'Special items', ar: 'أغراض خاصة' },
  'bag.restricted': { en: 'Restricted and dangerous goods', ar: 'المواد المقيدة والخطرة' },
  'bag.cabinRule': { en: 'One cabin bag plus one personal item. Cabin bags must fit 55 × 40 × 20 cm.', ar: 'حقيبة مقصورة واحدة مع حقيبة شخصية. يجب ألا تتجاوز أبعاد حقيبة المقصورة ٥٥ × ٤٠ × ٢٠ سم.' },
  'bag.weight': { en: 'Weight limit', ar: 'حد الوزن' },
  'bag.dimensions': { en: 'Dimensions', ar: 'الأبعاد' },
  'bag.firstBag': { en: 'First bag', ar: 'الحقيبة الأولى' },
  'bag.secondBag': { en: 'Second bag', ar: 'الحقيبة الثانية' },
  'bag.thirdBag': { en: 'Third bag', ar: 'الحقيبة الثالثة' },
  'bag.overweight': { en: 'Overweight (23–32 kg)', ar: 'وزن زائد (٢٣–٣٢ كجم)' },
  'bag.oversize': { en: 'Oversize (158–203 cm total)', ar: 'أبعاد زائدة (١٥٨–٢٠٣ سم)' },

  /* loyalty */
  'loy.title': { en: 'Aurelis Miles', ar: 'أميال أوريليس' },
  'loy.sub': { en: 'One account for every flight, fare and cabin. Four tiers, each with benefits that show up on the day you need them.', ar: 'حساب واحد لكل رحلة وفئة ودرجة. أربع درجات، كل منها بمزايا تظهر في اليوم الذي تحتاجها.' },
  'loy.earn': { en: 'How you earn', ar: 'كيف تكسب' },
  'loy.earn1': { en: 'Miles on every flight, by distance and fare family', ar: 'أميال على كل رحلة حسب المسافة وفئة السعر' },
  'loy.earn2': { en: 'Bonus miles in Premium economy and Business', ar: 'أميال إضافية في الاقتصادية الممتازة والأعمال' },
  'loy.earn3': { en: 'Qualifying miles count toward your tier', ar: 'الأميال المؤهلة تُحتسب لدرجتك' },
  'loy.tiers': { en: 'The tiers', ar: 'الدرجات' },
  'loy.benefits': { en: 'Tier benefits', ar: 'مزايا الدرجات' },
  'loy.yourTier': { en: 'Your tier', ar: 'درجتك' },
  'loy.progress': { en: 'Progress to next tier', ar: 'التقدم إلى الدرجة التالية' },
  'loy.qualifying': { en: 'Qualifying miles', ar: 'أميال مؤهلة' },
  'loy.balance': { en: 'Miles balance', ar: 'رصيد الأميال' },
  'loy.next': { en: 'to', ar: 'إلى' },
  'loy.topTier': { en: 'You are at the top tier.', ar: 'أنت في أعلى درجة.' },
  'loy.join': { en: 'Join the programme', ar: 'انضم إلى البرنامج' },
  'loy.joinNote': { en: 'This demo keeps a sample account in your browser. Joining adds 3,200 qualifying miles so you can see the tiers move.', ar: 'يحفظ هذا العرض حسابًا تجريبيًا في متصفحك. الانضمام يضيف ٣٢٠٠ ميل مؤهل لترى الدرجات تتحرك.' },
  'loy.joined': { en: 'You are a member', ar: 'أنت عضو' },
  'loy.addMiles': { en: 'Simulate a flight (+2,400 miles)', ar: 'حاكِ رحلة (+٢٤٠٠ ميل)' },
  'loy.leave': { en: 'Reset demo account', ar: 'إعادة تعيين الحساب التجريبي' },
  'loy.benefit.1': { en: 'Priority check-in', ar: 'أولوية تسجيل الوصول' },
  'loy.benefit.2': { en: 'Extra checked bag', ar: 'حقيبة مسجّلة إضافية' },
  'loy.benefit.3': { en: 'Preferred seats free', ar: 'مقاعد مفضلة مجانًا' },
  'loy.benefit.4': { en: 'Lounge access', ar: 'دخول الصالات' },
  'loy.benefit.5': { en: 'Fast-track security', ar: 'مسار أمني سريع' },
  'loy.benefit.6': { en: 'Guaranteed seat on sold-out flights', ar: 'مقعد مضمون على الرحلات المكتملة' },
  'loy.benefit.7': { en: 'Upgrade credits each year', ar: 'أرصدة ترقية كل عام' },
  'loy.benefit.8': { en: 'Dedicated support line', ar: 'خط دعم مخصص' },

  /* onboard + fleet */
  'onb.title': { en: 'Onboard', ar: 'على المتن' },
  'onb.sub': { en: 'Three cabins, one kitchen standard, and a cabin crew who know the difference between quiet and cold.', ar: 'ثلاث درجات، ومعيار واحد للمطبخ، وطاقم يعرف الفرق بين الهدوء والبرود.' },
  'onb.dining': { en: 'Dining', ar: 'الطعام' },
  'onb.diningBody': { en: 'A short menu, changed by route and season. Everything is served on real plates, with real cutlery, in every cabin.', ar: 'قائمة قصيرة تتغير حسب الخط والموسم. يُقدَّم كل شيء في أطباق حقيقية وبأدوات معدنية في كل الدرجات.' },
  'onb.entertainment': { en: 'Entertainment', ar: 'الترفيه' },
  'onb.entertainmentBody': { en: 'Seat-back screens with a curated library, plus a browser playlist you can open on your own device before boarding.', ar: 'شاشات في مسند المقعد بمكتبة مختارة، وقائمة تشغيل تفتحها على جهازك قبل الصعود.' },
  'onb.connectivity': { en: 'Connectivity', ar: 'الاتصال' },
  'onb.connectivityBody': { en: 'Messaging is free for every passenger on equipped aircraft. Full-speed streaming is sold by the flight, not the minute.', ar: 'المراسلة مجانية لكل مسافر على الطائرات المجهزة. البث بسرعة كاملة يُباع للرحلة لا بالدقيقة.' },
  'onb.family': { en: 'Families', ar: 'العائلات' },
  'onb.familyBody': { en: 'Children board first, family rows sit together at no extra cost, and strollers travel free in the hold.', ar: 'يصعد الأطفال أولًا، وتجلس العائلات معًا دون تكلفة إضافية، وتُسافر عربات الأطفال مجانًا في العنبر.' },
  'onb.access': { en: 'Accessibility', ar: 'إمكانية الوصول' },
  'onb.accessBody': { en: 'Assistance from kerb to seat can be requested at booking. Aisle chairs, accessible lavatories and Braille safety cards on every aircraft.', ar: 'يمكن طلب المساعدة من الرصيف إلى المقعد عند الحجز. كراسي ممرات ودورات مياه ميسّرة وبطاقات سلامة بطريقة برايل على كل طائرة.' },
  'fleet.title': { en: 'The fleet', ar: 'الأسطول' },
  'fleet.sub': { en: 'One family of aircraft, three sizes, one cabin standard. Specifications below are Aurelis fleet reference figures.', ar: 'عائلة واحدة من الطائرات، ثلاثة أحجام، ومعيار واحد للمقصورة. المواصفات بالأسفل هي أرقام مرجعية لأسطول أوريليس.' },
  'fleet.seats': { en: 'Seats', ar: 'المقاعد' },
  'fleet.range': { en: 'Range', ar: 'المدى' },
  'fleet.speed': { en: 'Cruise speed', ar: 'سرعة الطيران' },
  'fleet.length': { en: 'Length', ar: 'الطول' },
  'fleet.cabins': { en: 'Cabin layout', ar: 'توزيع الدرجات' },
  'fleet.usedOn': { en: 'Typical routes', ar: 'خطوط نموذجية' },
  'fleet.viewCabins': { en: 'See the cabins', ar: 'شاهد الدرجات' },

  /* help */
  'help.title': { en: 'Help centre', ar: 'مركز المساعدة' },
  'help.sub': { en: 'Answers to the questions that come up most. Search below, or pick a topic.', ar: 'إجابات عن أكثر الأسئلة تكرارًا. ابحث بالأسفل أو اختر موضوعًا.' },
  'help.search': { en: 'Search the help centre', ar: 'ابحث في مركز المساعدة' },
  'help.all': { en: 'All topics', ar: 'كل المواضيع' },
  'help.noResults': { en: 'Nothing matched that search. Try fewer words, or browse a topic.', ar: 'لا نتائج لهذا البحث. جرّب كلمات أقل أو تصفح موضوعًا.' },
  'help.stillStuck': { en: 'Still stuck?', ar: 'لم تجد إجابتك؟' },
  'help.stillStuckBody': { en: 'Our service desk answers in English and Arabic, around the clock. This is a demo site, so the contact details below are fictional.', ar: 'يجيب مكتب الخدمة بالإنجليزية والعربية على مدار الساعة. هذا موقع تجريبي، لذا بيانات التواصل بالأسفل خيالية.' },
  'help.contact': { en: 'Contact', ar: 'تواصل' },
  'help.results': { en: 'answers', ar: 'إجابة' },
  'help.askAbout': { en: 'Ask about', ar: 'اسأل عن' },

  /* status */
  'st.title': { en: 'Flight status', ar: 'حالة الرحلة' },
  'st.sub': { en: 'Enter an Aurelis flight number and date. Try AU 214 or AU 705.', ar: 'أدخل رقم رحلة أوريليس والتاريخ. جرّب AU 214 أو AU 705.' },
  'st.flightNo': { en: 'Flight number', ar: 'رقم الرحلة' },
  'st.check': { en: 'Check status', ar: 'تحقق من الحالة' },
  'st.notFound': { en: 'That does not look like an Aurelis flight number. Use the format AU 123.', ar: 'لا يبدو هذا رقم رحلة أوريليس. استخدم الشكل AU 123.' },
  'st.on-time': { en: 'On time', ar: 'في الموعد' },
  'st.boarding': { en: 'Boarding', ar: 'الصعود' },
  'st.departed': { en: 'Departed', ar: 'أقلعت' },
  'st.landed': { en: 'Landed', ar: 'هبطت' },
  'st.delayed': { en: 'Delayed', ar: 'متأخرة' },
  'st.delayOf': { en: 'Delayed by', ar: 'تأخير بـ' },
  'st.belt': { en: 'Baggage belt', ar: 'حزام الأمتعة' },
  'st.updates': { en: 'This page reads from the demo schedule in your browser; no live data is involved.', ar: 'تقرأ هذه الصفحة من الجدول التجريبي في متصفحك؛ لا توجد بيانات حية.' },

  /* legal + footer */
  'foot.tagline': { en: 'A fictional airline, built as a design and engineering demo.', ar: 'شركة طيران خيالية، صُنعت كنموذج تصميم وهندسة.' },
  'foot.fly': { en: 'Fly', ar: 'السفر' },
  'foot.experience': { en: 'Experience', ar: 'التجربة' },
  'foot.help': { en: 'Help', ar: 'المساعدة' },
  'foot.company': { en: 'The airline', ar: 'الشركة' },
  'foot.bookFlight': { en: 'Book a flight', ar: 'احجز رحلة' },
  'foot.manage': { en: 'Manage booking', ar: 'إدارة الحجز' },
  'foot.checkin': { en: 'Online check-in', ar: 'تسجيل الوصول' },
  'foot.status': { en: 'Flight status', ar: 'حالة الرحلة' },
  'foot.baggage': { en: 'Baggage', ar: 'الأمتعة' },
  'foot.cabins': { en: 'Cabins and dining', ar: 'الدرجات والطعام' },
  'foot.fleet': { en: 'Fleet', ar: 'الأسطول' },
  'foot.loyalty': { en: 'Aurelis Miles', ar: 'أميال أوريليس' },
  'foot.map': { en: 'Route map', ar: 'خريطة الخطوط' },
  'foot.faq': { en: 'Help centre', ar: 'مركز المساعدة' },
  'foot.legal': { en: 'Legal and privacy', ar: 'الشروط والخصوصية' },
  'foot.about': { en: 'About this site', ar: 'عن هذا الموقع' },
  'foot.fictional': {
    en: 'AURELIS AIR is a fictional airline created for a design demo. It is not a real carrier, it has no flights, and no booking made here is valid for travel.',
    ar: 'أوريليس للطيران شركة خيالية صُنعت لعرض تصميمي. ليست ناقلًا حقيقيًا، ولا رحلات لها، ولا يصح أي حجز يتم هنا للسفر.',
  },
  'foot.rights': { en: 'All content is fictional and for demonstration.', ar: 'كل المحتوى خيالي ولأغراض العرض.' },

  'legal.title': { en: 'Legal and privacy', ar: 'الشروط والخصوصية' },
  'legal.sub': { en: 'What this site is, what it stores, and what it does not do.', ar: 'ما هذا الموقع، وما يحفظه، وما لا يفعله.' },
  'legal.demoTitle': { en: 'This is a demonstration', ar: 'هذا عرض تجريبي' },
  'legal.demoBody': {
    en: 'AURELIS AIR does not exist. Fares, schedules, flight numbers, aircraft names and loyalty tiers on this site are invented for the demo. No payment is taken, no ticket is issued and no data leaves your browser.',
    ar: 'أوريليس للطيران غير موجودة. الأسعار والجداول وأرقام الرحلات وأسماء الطائرات ودرجات الولاء في هذا الموقع مُختلقة للعرض. لا يُخصم أي مبلغ ولا يُصدر تذكرة ولا تغادر أي بيانات متصفحك.',
  },
  'legal.storageTitle': { en: 'What is stored in your browser', ar: 'ما يُحفظ في متصفحك' },
  'legal.storageBody': {
    en: 'Your theme, your language, bookings you create and the sample loyalty account are kept in local storage on this device. Clearing site data removes them. Nothing is sent to a server.',
    ar: 'مظهرك ولغتك والحجوزات التي تنشئها والحساب التجريبي للولاء تُحفظ في التخزين المحلي على هذا الجهاز. مسح بيانات الموقع يحذفها. لا يُرسل شيء إلى خادم.',
  },
  'legal.imagesTitle': { en: 'Imagery', ar: 'الصور' },
  'legal.imagesBody': { en: 'All imagery on this site was generated for the demo. No stock photography is used.', ar: 'كل الصور في هذا الموقع وُلّدت للعرض. لا تُستخدم صور جاهزة من مكتبات.' },
  'legal.aboutTitle': { en: 'About the build', ar: 'عن البناء' },
  'legal.aboutBody': {
    en: 'A React single-page application with a full Arabic interface, a light and dark theme, and a search-to-boarding-pass flow that runs entirely in the browser.',
    ar: 'تطبيق React بصفحة واحدة، بواجهة عربية كاملة، ومظهر فاتح وآخر داكن، ومسار من البحث إلى بطاقة الصعود يعمل بالكامل في المتصفح.',
  },

  'nf.title': { en: 'This gate is closed', ar: 'هذه البوابة مغلقة' },
  'nf.body': { en: 'The page you asked for is not part of the network. Try the home page or the route map.', ar: 'الصفحة المطلوبة ليست جزءًا من الشبكة. جرّب الصفحة الرئيسية أو خريطة الخطوط.' },
  'nf.home': { en: 'Back to home', ar: 'إلى الصفحة الرئيسية' },
}

type Ctx = {
  lang: Lang
  dir: 'ltr' | 'rtl'
  setLang: (l: Lang) => void
  toggleLang: () => void
  t: (key: string, vars?: Record<string, string | number>) => string
  L: (pair: Pair | undefined) => string
}

const I18nContext = createContext<Ctx | null>(null)

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return (localStorage.getItem('aurelis.lang') as Lang) || 'en'
    } catch {
      return 'en'
    }
  })

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang)
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr')
    try {
      localStorage.setItem('aurelis.lang', lang)
    } catch {}
  }, [lang])

  const value = useMemo<Ctx>(() => {
    const t = (key: string, vars?: Record<string, string | number>) => {
      const entry = DICT[key]
      let out = entry ? entry[lang] ?? entry.en : key
      if (vars) for (const k of Object.keys(vars)) out = out.replace(`{${k}}`, String(vars[k]))
      return out
    }
    return {
      lang,
      dir: lang === 'ar' ? 'rtl' : 'ltr',
      setLang: setLangState,
      toggleLang: () => setLangState((l) => (l === 'en' ? 'ar' : 'en')),
      t,
      L: (pair?: Pair) => (pair ? pair[lang] ?? pair.en : ''),
    }
  }, [lang])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n outside provider')
  return ctx
}

export function useTheme() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      return (document.documentElement.getAttribute('data-theme') as 'light' | 'dark') || 'light'
    } catch {
      return 'light'
    }
  })
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('aurelis.theme', theme)
    } catch {}
  }, [theme])
  return { theme, setTheme, toggle: () => setTheme((t) => (t === 'light' ? 'dark' : 'light')) }
}
