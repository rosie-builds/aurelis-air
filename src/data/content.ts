import { Bi } from './destinations'

/* ------------------------------------------------------------------ */
/* fleet                                                              */
/* ------------------------------------------------------------------ */
export type Aircraft = {
  id: string
  name: string
  family: Bi
  image: string
  seats: number
  layout: { en: string; ar: string }[]
  specs: { label: Bi; value: Bi }[]
  routes: string[]
  blurb: Bi
}

export const FLEET: Aircraft[] = [
  {
    id: 'meridian',
    name: 'Aurelis Meridian 330',
    family: { en: 'Long haul', ar: 'المدى الطويل' },
    image: '/img/fleet-widebody.webp',
    seats: 292,
    layout: [
      { en: 'Business · 34 suites, 1-2-1', ar: 'الأعمال · ٣٤ جناحًا، ١-٢-١' },
      { en: 'Premium economy · 24 seats, 2-3-2', ar: 'الاقتصادية الممتازة · ٢٤ مقعدًا، ٢-٣-٢' },
      { en: 'Economy · 234 seats, 3-3-3', ar: 'الاقتصادية · ٢٣٤ مقعدًا، ٣-٣-٣' },
    ],
    specs: [
      { label: { en: 'Range', ar: 'المدى' }, value: { en: '11,800 km', ar: '١١٨٠٠ كم' } },
      { label: { en: 'Cruise speed', ar: 'سرعة الطيران' }, value: { en: '880 km/h', ar: '٨٨٠ كم/س' } },
      { label: { en: 'Length', ar: 'الطول' }, value: { en: '63.4 m', ar: '٦٣٫٤ م' } },
      { label: { en: 'Cabin altitude', ar: 'ارتفاع المقصورة' }, value: { en: '1,800 m', ar: '١٨٠٠ م' } },
    ],
    routes: ['CAI–JFK', 'CAI–BKK', 'LIS–GRU', 'CAI–CPT'],
    blurb: {
      en: 'Our long-haul aircraft: a quiet twin-aisle cabin with suites at the front, a separate premium cabin, and windows large enough to watch a sunrise twice.',
      ar: 'طائرتنا للمدى الطويل: مقصورة هادئة بممرين وأجنحة في المقدمة، ودرجة ممتازة منفصلة، ونوافذ كبيرة بما يكفي لترى الشروق مرتين.',
    },
  },
  {
    id: 'skyline',
    name: 'Aurelis Skyline 320',
    family: { en: 'Medium haul', ar: 'المدى المتوسط' },
    image: '/img/fleet-narrowbody.webp',
    seats: 174,
    layout: [
      { en: 'Business · 12 seats, 2-2', ar: 'الأعمال · ١٢ مقعدًا، ٢-٢' },
      { en: 'Economy · 162 seats, 3-3', ar: 'الاقتصادية · ١٦٢ مقعدًا، ٣-٣' },
    ],
    specs: [
      { label: { en: 'Range', ar: 'المدى' }, value: { en: '6,100 km', ar: '٦١٠٠ كم' } },
      { label: { en: 'Cruise speed', ar: 'سرعة الطيران' }, value: { en: '840 km/h', ar: '٨٤٠ كم/س' } },
      { label: { en: 'Length', ar: 'الطول' }, value: { en: '37.6 m', ar: '٣٧٫٦ م' } },
      { label: { en: 'Cabin altitude', ar: 'ارتفاع المقصورة' }, value: { en: '1,900 m', ar: '١٩٠٠ م' } },
    ],
    routes: ['CAI–LHR', 'CAI–IST', 'LIS–CDG', 'CAI–DXB'],
    blurb: {
      en: 'The aircraft that does most of the work: single aisle, quick turnarounds, and the same seat and service standard as the long-haul cabin.',
      ar: 'الطائرة التي تقوم بمعظم العمل: ممر واحد، وتحويل سريع، والمعيار نفسه في المقعد والخدمة كالمدى الطويل.',
    },
  },
  {
    id: 'horizon',
    name: 'Aurelis Horizon 190',
    family: { en: 'Regional', ar: 'الإقليمي' },
    image: '/img/fleet-regional.webp',
    seats: 88,
    layout: [
      { en: 'Economy · 88 seats, 2-2', ar: 'الاقتصادية · ٨٨ مقعدًا، ٢-٢' },
    ],
    specs: [
      { label: { en: 'Range', ar: 'المدى' }, value: { en: '3,300 km', ar: '٣٣٠٠ كم' } },
      { label: { en: 'Cruise speed', ar: 'سرعة الطيران' }, value: { en: '790 km/h', ar: '٧٩٠ كم/س' } },
      { label: { en: 'Length', ar: 'الطول' }, value: { en: '29.8 m', ar: '٢٩٫٨ م' } },
      { label: { en: 'Cabin altitude', ar: 'ارتفاع المقصورة' }, value: { en: '2,000 m', ar: '٢٠٠٠ م' } },
    ],
    routes: ['CAI–AMM', 'CAI–TUN', 'LIS–MAD', 'CAI–BEY'],
    blurb: {
      en: 'Short sectors where the overhead bin still closes easily: two seats either side of the aisle, and no middle seat anywhere on the aircraft.',
      ar: 'قطاعات قصيرة تُغلق فيها الحقيبة العلوية بسهولة: مقعدان على كل جانب من الممر، ولا مقعد وسط في الطائرة.',
    },
  },
]

/* ------------------------------------------------------------------ */
/* baggage                                                            */
/* ------------------------------------------------------------------ */
export const BAGGAGE = {
  cabin: [
    { item: { en: 'Personal item (under the seat)', ar: 'حقيبة شخصية (تحت المقعد)' }, size: { en: '40 × 30 × 15 cm', ar: '٤٠ × ٣٠ × ١٥ سم' }, all: true },
    { item: { en: 'Cabin bag, Classic and Flex', ar: 'حقيبة مقصورة، كلاسيك وفليكس' }, size: { en: '55 × 40 × 20 cm · 8 kg', ar: '٥٥ × ٤٠ × ٢٠ سم · ٨ كجم' }, all: false },
    { item: { en: 'Cabin bag, Business', ar: 'حقيبة مقصورة، الأعمال' }, size: { en: '55 × 40 × 20 cm · 10 kg', ar: '٥٥ × ٤٠ × ٢٠ سم · ١٠ كجم' }, all: false },
  ],
  checked: [
    { family: 'light', allowance: { en: 'None included', ar: 'لا شيء مشمول' }, weight: { en: '23 kg per bag purchased', ar: '٢٣ كجم لكل حقيبة تُشترى' } },
    { family: 'classic', allowance: { en: '1 bag, 23 kg', ar: 'حقيبة واحدة، ٢٣ كجم' }, weight: { en: '23 kg', ar: '٢٣ كجم' } },
    { family: 'flex', allowance: { en: '2 bags, 23 kg each', ar: 'حقيبتان، ٢٣ كجم لكل منهما' }, weight: { en: '23 kg each', ar: '٢٣ كجم لكل حقيبة' } },
  ],
  special: [
    { en: 'Sports equipment (bicycle, golf, skis) is accepted as a checked bag with an equipment fee, and must be booked at least 24 hours before departure.', ar: 'تُقبل معدات الرياضة (دراجة، غولف، تزلج) كحقيبة مسجّلة برسم معدات، ويجب حجزها قبل ٢٤ ساعة على الأقل من المغادرة.' },
    { en: 'Musical instruments up to 40 kg may travel in the cabin if a seat is purchased for them.', ar: 'يمكن نقل الآلات الموسيقية حتى ٤٠ كجم في المقصورة إذا شُري مقعد لها.' },
    { en: 'Strollers and car seats travel free in the hold, and can be gate-checked.', ar: 'تُسافر عربات الأطفال ومقاعد السيارات مجانًا في العنبر، ويمكن تسليمها عند البوابة.' },
    { en: 'Mobility aids travel free and do not count toward your allowance.', ar: 'تسافر أدوات الحركة مجانًا ولا تُحسب ضمن المسموح.' },
  ],
  restricted: [
    { en: 'Lithium batteries, power banks and e-cigarettes must travel in the cabin, never in checked baggage.', ar: 'يجب نقل بطاريات الليثيوم وبنوك الطاقة والسجائر الإلكترونية في المقصورة، لا في الأمتعة المسجّلة.' },
    { en: 'Liquids in cabin baggage are limited to containers of 100 ml in one clear bag of 1 litre.', ar: 'السوائل في أمتعة المقصورة محدودة بعبوات ١٠٠ مل في كيس شفاف واحد سعة لتر.' },
    { en: 'Sharp objects, tools longer than 6 cm and sporting goods are not permitted in the cabin.', ar: 'لا يُسمح بالأدوات الحادة أو الأدوات الأطول من ٦ سم أو الأدوات الرياضية في المقصورة.' },
    { en: 'Dangerous goods such as flammable liquids, aerosols over 2 kg and gas cylinders are not accepted in any baggage.', ar: 'لا تُقبل المواد الخطرة كالسوائل القابلة للاشتعال والهباءات فوق ٢ كجم وأسطوانات الغاز في أي أمتعة.' },
  ],
}

/* ------------------------------------------------------------------ */
/* loyalty                                                            */
/* ------------------------------------------------------------------ */
export const TIER_BENEFITS: { benefit: string; tiers: boolean[] }[] = [
  { benefit: 'loy.benefit.1', tiers: [true, true, true, true] },
  { benefit: 'loy.benefit.3', tiers: [false, true, true, true] },
  { benefit: 'loy.benefit.2', tiers: [false, false, true, true] },
  { benefit: 'loy.benefit.5', tiers: [false, false, true, true] },
  { benefit: 'loy.benefit.4', tiers: [false, false, false, true] },
  { benefit: 'loy.benefit.6', tiers: [false, false, false, true] },
  { benefit: 'loy.benefit.7', tiers: [false, true, true, true] },
  { benefit: 'loy.benefit.8', tiers: [false, false, true, true] },
]

export const TIER_NOTES: Record<string, Bi> = {
  horizon: { en: 'Where every account starts. Miles, a personal item, and priority check-in.', ar: 'حيث يبدأ كل حساب. أميال، وحقيبة شخصية، وأولوية تسجيل الوصول.' },
  meridian: { en: '8,000 qualifying miles. Preferred seats and an extra checked bag.', ar: '٨٠٠٠ ميل مؤهل. مقاعد مفضلة وحقيبة مسجّلة إضافية.' },
  zenith: { en: '26,000 qualifying miles. Lounge access, fast-track security and a dedicated line.', ar: '٢٦٠٠٠ ميل مؤهل. دخول الصالات، ومسار أمني سريع، وخط دعم مخصص.' },
  apex: { en: '60,000 qualifying miles. Guaranteed seats, upgrade credits and the quietest corner of the lounge.', ar: '٦٠٠٠٠ ميل مؤهل. مقاعد مضمونة، وأرصدة ترقية، وأهدأ ركن في الصالة.' },
}

/* ------------------------------------------------------------------ */
/* help centre                                                        */
/* ------------------------------------------------------------------ */
export type Faq = { id: string; cat: string; q: Bi; a: Bi }

export const FAQ_CATEGORIES: { id: string; label: Bi }[] = [
  { id: 'booking', label: { en: 'Booking', ar: 'الحجز' } },
  { id: 'baggage', label: { en: 'Baggage', ar: 'الأمتعة' } },
  { id: 'checkin', label: { en: 'Check-in', ar: 'تسجيل الوصول' } },
  { id: 'changes', label: { en: 'Changes and refunds', ar: 'التغيير والاسترداد' } },
  { id: 'loyalty', label: { en: 'Aurelis Miles', ar: 'أميال أوريليس' } },
  { id: 'onboard', label: { en: 'Onboard', ar: 'على المتن' } },
  { id: 'access', label: { en: 'Accessibility', ar: 'إمكانية الوصول' } },
]

export const FAQS: Faq[] = [
  {
    id: 'f1', cat: 'booking',
    q: { en: 'How do I book a flight on this site?', ar: 'كيف أحجز رحلة على هذا الموقع؟' },
    a: { en: 'Enter your cities and dates in the search panel, pick a flight, then choose a fare family. The next three steps collect passenger names, seats and bags, and payment. The site then gives you a booking reference and a boarding pass you can open again under Manage booking.', ar: 'أدخل المدينتين والتواريخ في لوحة البحث، واختر رحلة، ثم اختر فئة السعر. تجمع الخطوات الثلاث التالية أسماء المسافرين والمقاعد والأمتعة، ثم الدفع. بعدها يعطيك الموقع رقم حجز وبطاقة صعود يمكنك فتحها مجددًا من «إدارة الحجز».' },
  },
  {
    id: 'f2', cat: 'booking',
    q: { en: 'Is this a real airline?', ar: 'هل هذه شركة طيران حقيقية؟' },
    a: { en: 'No. Aurelis is a fictional airline built as a design and engineering demo. Fares, schedules and flight numbers are invented, no payment is taken, and no ticket is issued.', ar: 'لا. أوريليس شركة خيالية صُنعت كنموذج تصميم وهندسة. الأسعار والجداول وأرقام الرحلات مُختلقة، ولا يُخصم مبلغ ولا تُصدر تذكرة.' },
  },
  {
    id: 'f3', cat: 'booking',
    q: { en: 'Where is my booking saved?', ar: 'أين يُحفظ حجزي؟' },
    a: { en: 'In your browser, on this device. There is no account and no server: if you clear site data or open the site in another browser, the booking will not be there.', ar: 'في متصفحك على هذا الجهاز. لا يوجد حساب ولا خادم: إذا مسحت بيانات الموقع أو فتحته في متصفح آخر فلن تجد الحجز.' },
  },
  {
    id: 'f4', cat: 'booking',
    q: { en: 'How many passengers can I book at once?', ar: 'كم مسافرًا يمكنني حجزه في المرة؟' },
    a: { en: 'Up to six travellers in one booking, with any mix of adults, children and infants. Each infant must travel with an adult.', ar: 'حتى ستة مسافرين في حجز واحد، بأي مزيج من البالغين والأطفال والرضّع. يجب أن يسافر كل رضيع مع شخص بالغ.' },
  },
  {
    id: 'f5', cat: 'baggage',
    q: { en: 'What is included with a Light fare?', ar: 'ما المشمول في فئة لايت؟' },
    a: { en: 'A personal item that fits under the seat, and nothing else. A cabin bag and a checked bag can be added during booking or later under Manage booking.', ar: 'حقيبة شخصية تحت المقعد، ولا شيء غيرها. يمكن إضافة حقيبة مقصورة وحقيبة مسجّلة أثناء الحجز أو لاحقًا من «إدارة الحجز».' },
  },
  {
    id: 'f6', cat: 'baggage',
    q: { en: 'How much does an extra checked bag cost?', ar: 'كم تكلفة حقيبة مسجّلة إضافية؟' },
    a: { en: 'It depends on the route length: longer flights cost more. The Baggage page has a calculator that prices bags, seats and the fare together for your exact route.', ar: 'يعتمد على طول الخط: الرحلات الأطول أعلى سعرًا. في صفحة الأمتعة حاسبة تسعّر الأمتعة والمقاعد والأجرة معًا لخطك بالضبط.' },
  },
  {
    id: 'f7', cat: 'baggage',
    q: { en: 'Can I take a power bank?', ar: 'هل يمكنني أخذ بنك طاقة؟' },
    a: { en: 'Yes, but only in the cabin. Lithium batteries, power banks and e-cigarettes are never allowed in checked baggage.', ar: 'نعم، لكن في المقصورة فقط. لا يُسمح ببطاريات الليثيوم وبنوك الطاقة والسجائر الإلكترونية في الأمتعة المسجّلة أبدًا.' },
  },
  {
    id: 'f8', cat: 'baggage',
    q: { en: 'What happens if my bag is over the weight limit?', ar: 'ماذا يحدث إذا تجاوزت حقيبتي حد الوزن؟' },
    a: { en: 'Bags between 23 kg and 32 kg carry an overweight fee at the airport. Anything above 32 kg must be sent as cargo.', ar: 'تُفرض رسوم وزن زائد في المطار على الحقائب بين ٢٣ و٣٢ كجم. وما زاد على ٣٢ كجم يُرسل كشحن جوي.' },
  },
  {
    id: 'f9', cat: 'checkin',
    q: { en: 'When does check-in open?', ar: 'متى يُفتح تسجيل الوصول؟' },
    a: { en: '48 hours before departure and closes 60 minutes before it. In this demo check-in stays open so you can walk the whole flow.', ar: 'قبل ٤٨ ساعة من المغادرة ويُغلق قبلها ٦٠ دقيقة. يبقى تسجيل الوصول مفتوحًا في هذا العرض لتجربة المسار كاملًا.' },
  },
  {
    id: 'f10', cat: 'checkin',
    q: { en: 'Do I need to print my boarding pass?', ar: 'هل أحتاج لطباعة بطاقة الصعود؟' },
    a: { en: 'No. The boarding pass on this site prints cleanly on one page, and can also be shown on screen. Both carry the same reference and seat.', ar: 'لا. بطاقة الصعود في هذا الموقع تُطبع على صفحة واحدة، ويمكن عرضها على الشاشة أيضًا. كلتاهما تحمل الرقم والمقعد نفسيهما.' },
  },
  {
    id: 'f11', cat: 'checkin',
    q: { en: 'Can I change my seat after checking in?', ar: 'هل يمكنني تغيير مقعدي بعد تسجيل الوصول؟' },
    a: { en: 'Yes, from Manage booking, as long as the flight has not departed. The boarding pass updates with the new seat.', ar: 'نعم، من «إدارة الحجز»، ما دامت الرحلة لم تقلع. تتحدث بطاقة الصعود بالمقعد الجديد.' },
  },
  {
    id: 'f12', cat: 'changes',
    q: { en: 'What does each fare family allow?', ar: 'ما الذي تسمح به كل فئة سعر؟' },
    a: { en: 'Light: changes for a fee, no refund. Classic: changes for a fee, taxes refundable. Flex: free changes and a full refund. The rules are shown on every fare before you select it.', ar: 'لايت: تغيير برسوم، دون استرداد. كلاسيك: تغيير برسوم، والضرائب قابلة للاسترداد. فليكس: تغيير مجاني واسترداد كامل. تُعرض القواعد مع كل فئة قبل اختيارها.' },
  },
  {
    id: 'f13', cat: 'changes',
    q: { en: 'How do I cancel a booking?', ar: 'كيف ألغي حجزًا؟' },
    a: { en: 'Open Manage booking, find the booking by reference and surname, and use Cancel booking. In this demo that removes it from your browser immediately.', ar: 'افتح «إدارة الحجز»، وابحث بالرقم واسم العائلة، واستخدم «إلغاء الحجز». في هذا العرض يُحذف من متصفحك فورًا.' },
  },
  {
    id: 'f14', cat: 'changes',
    q: { en: 'What if I miss my flight?', ar: 'ماذا لو فاتتني الرحلة؟' },
    a: { en: 'On Classic and Flex fares you can move to a later flight the same day for a change fee, subject to seats. Light fares are forfeited.', ar: 'في فئتي كلاسيك وفليكس يمكنك الانتقال إلى رحلة لاحقة في اليوم نفسه برسم تغيير، حسب توفر المقاعد. تُفقد فئة لايت.' },
  },
  {
    id: 'f15', cat: 'loyalty',
    q: { en: 'How do miles work?', ar: 'كيف تعمل الأميال؟' },
    a: { en: 'You earn miles on every flight based on distance and fare family, more in Premium economy and Business. Miles are your balance; qualifying miles decide your tier.', ar: 'تكسب أميالًا على كل رحلة حسب المسافة وفئة السعر، وأكثر في الاقتصادية الممتازة والأعمال. الأميال هي رصيدك، والأميال المؤهلة تحدد درجتك.' },
  },
  {
    id: 'f16', cat: 'loyalty',
    q: { en: 'Do miles expire?', ar: 'هل تنتهي الأميال؟' },
    a: { en: 'No, while your account stays open. Tier status is reviewed each year against qualifying miles.', ar: 'لا، ما دام حسابك مفتوحًا. تُراجع الدرجة سنويًا مقابل الأميال المؤهلة.' },
  },
  {
    id: 'f17', cat: 'loyalty',
    q: { en: 'Can I use miles for an upgrade?', ar: 'هل أستخدم الأميال للترقية؟' },
    a: { en: 'Yes, from Classic and Flex fares, subject to availability. Apex members get upgrade credits each year that work without a fare restriction.', ar: 'نعم، من فئتي كلاسيك وفليكس، حسب التوفر. يحصل أعضاء القمة على أرصدة ترقية سنويًا تعمل دون قيد على الفئة.' },
  },
  {
    id: 'f18', cat: 'onboard',
    q: { en: 'Is food included in every cabin?', ar: 'هل الطعام مشمول في كل الدرجات؟' },
    a: { en: 'A meal and drinks are included on every flight over two hours in all cabins. Shorter flights carry a snack service.', ar: 'الوجبة والمشروبات مشمولة في كل رحلة تزيد على ساعتين وفي كل الدرجات. الرحلات الأقصر تقدم خدمة وجبة خفيفة.' },
  },
  {
    id: 'f19', cat: 'onboard',
    q: { en: 'Can I bring my own food?', ar: 'هل يمكنني إحضار طعامي؟' },
    a: { en: 'Yes. If you have an allergy, tell us at booking and the crew will brief the cabin and adjust the meal service around your row.', ar: 'نعم. إن كانت لديك حساسية، أخبرنا عند الحجز وسيُحيط الطاقم المقصورة ويعيد ترتيب خدمة الطعام حول صفك.' },
  },
  {
    id: 'f20', cat: 'onboard',
    q: { en: 'Is there Wi-Fi?', ar: 'هل يوجد واي فاي؟' },
    a: { en: 'On every aircraft. Messaging is free for all passengers; full-speed streaming is sold per flight.', ar: 'على كل الطائرات. المراسلة مجانية لكل المسافرين؛ والبث بسرعة كاملة يُباع للرحلة.' },
  },
  {
    id: 'f21', cat: 'onboard',
    q: { en: 'Can I charge my phone at my seat?', ar: 'هل أشحن هاتفي من مقعدي؟' },
    a: { en: 'Every seat has a universal power socket and a USB-C port. Business suites add wireless charging.', ar: 'لكل مقعد مقبس طاقة عام ومنفذ USB-C. وتضيف أجنحة الأعمال شحنًا لاسلكيًا.' },
  },
  {
    id: 'f22', cat: 'onboard',
    q: { en: 'How do families sit together?', ar: 'كيف تجلس العائلات معًا؟' },
    a: { en: 'Family rows are held back from paid seat selection, and children under 12 are seated with an adult at no extra cost.', ar: 'تُحفظ صفوف العائلات من الاختيار المدفوع، ويُجلس الأطفال تحت ١٢ عامًا مع شخص بالغ دون تكلفة إضافية.' },
  },
  {
    id: 'f23', cat: 'access',
    q: { en: 'Can I request assistance at the airport?', ar: 'هل أطلب مساعدة في المطار؟' },
    a: { en: 'Yes, when you book or any time before departure under Manage booking. Assistance runs from the kerb to your seat, including boarding and connecting.', ar: 'نعم، عند الحجز أو في أي وقت قبل المغادرة من «إدارة الحجز». تمتد المساعدة من الرصيف إلى مقعدك، بما في ذلك الصعود والربط.' },
  },
  {
    id: 'f24', cat: 'access',
    q: { en: 'Can I travel with a wheelchair or mobility aid?', ar: 'هل أسافر بكرسي متحرك أو أداة حركة؟' },
    a: { en: 'Yes. Mobility aids travel free and are not counted in your baggage allowance. Tell us the dimensions and battery type at booking so the aircraft can be prepared.', ar: 'نعم. تسافر أدوات الحركة مجانًا ولا تُحسب في مسموح الأمتعة. أخبرنا بالأبعاد ونوع البطارية عند الحجز لتُجهز الطائرة.' },
  },
  {
    id: 'f25', cat: 'access',
    q: { en: 'Is the site accessible with a screen reader?', ar: 'هل الموقع متاح لقارئ الشاشة؟' },
    a: { en: 'The site uses semantic landmarks, labelled controls and visible focus states, and it supports a full right-to-left Arabic interface with its own typeface.', ar: 'يستخدم الموقع معالم دلالية وعناصر موسومة وحالات تركيز مرئية، ويدعم واجهة عربية كاملة من اليمين إلى اليسار بخط مخصص.' },
  },
  {
    id: 'f26', cat: 'booking',
    q: { en: 'Which cities do you fly to?', ar: 'إلى أي مدن تطيرون؟' },
    a: { en: 'Thirty-six airports across four continents, from two hubs: Cairo and Lisbon. The route map shows every nonstop line and its time.', ar: 'ستة وثلاثون مطارًا على أربع قارات، من مركزين: القاهرة ولشبونة. تعرض خريطة الخطوط كل خط مباشر وزمنه.' },
  },
]
