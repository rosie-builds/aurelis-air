export type Bi = { en: string; ar: string }

export type Destination = {
  slug: string
  airport: string
  countrySlug: string
  image: string
  tagline: Bi
  blurb: Bi
  highlights: Bi[]
}

export type Country = { slug: string; name: Bi; intro: Bi; region: string }

export const COUNTRIES: Country[] = [
  {
    slug: 'egypt', name: { en: 'Egypt', ar: 'مصر' }, region: 'Africa',
    intro: {
      en: 'Our home. Cairo is where Aurelis began, and the city still sets the pace: river light at dusk, stone that has outlasted empires, and a skyline that keeps rebuilding itself.',
      ar: 'وطننا. من القاهرة بدأت أوريليس، وما زالت المدينة تضع الإيقاع: ضوء النيل عند الغروب، وحجر أقدم من الإمبراطوريات، وأفق يعيد بناء نفسه كل عقد.',
    },
  },
  {
    slug: 'portugal', name: { en: 'Portugal', ar: 'البرتغال' }, region: 'Europe',
    intro: {
      en: 'Our second home in the west. Lisbon runs on tiled facades, steep streets and the Atlantic at the end of every view. It is a city built for walking slowly and eating late.',
      ar: 'بيتنا الثاني في الغرب. لشبونة مبنية من الواجهات المزخرفة والشوارع الصاعدة، والمحيط الأطلسي في نهاية كل منظر. مدينة صُنعت للسير البطيء والعشاء المتأخر.',
    },
  },
  {
    slug: 'uae', name: { en: 'United Arab Emirates', ar: 'الإمارات العربية المتحدة' }, region: 'Middle East',
    intro: {
      en: 'A short hop across the Gulf and a different century. Dubai is glass, desert and long evenings on the water.',
      ar: 'رحلة قصيرة عبر الخليج إلى قرن مختلف. دبي زجاج وصحراء وأمسيات طويلة على الماء.',
    },
  },
  {
    slug: 'turkiye', name: { en: 'Türkiye', ar: 'تركيا' }, region: 'Europe',
    intro: {
      en: 'Istanbul sits on two continents and refuses to choose. Ferries, domes, breakfast that lasts until noon.',
      ar: 'إسطنبول على قارتين وترفض الاختيار. عبّارات وقباب وفطور يمتد إلى الظهيرة.',
    },
  },
  {
    slug: 'greece', name: { en: 'Greece', ar: 'اليونان' }, region: 'Europe',
    intro: {
      en: 'Athens is stone, sun and rooftop tables with the Acropolis in the corner of your eye. The islands are a ferry ride further.',
      ar: 'أثينا حجر وشمس وطاولات على الأسطح والأكروبوليس في طرف العين. والجزر على بعد عبّارة.',
    },
  },
  {
    slug: 'italy', name: { en: 'Italy', ar: 'إيطاليا' }, region: 'Europe',
    intro: {
      en: 'Rome rewards the unhurried: a fountain on the way to lunch, a courtyard behind an unmarked door, the same street looking entirely different after dark.',
      ar: 'روما تكافئ من لا يستعجل: نافورة في طريقك إلى الغداء، وفناء خلف باب بلا لافتة، والشارع نفسه يبدو مختلفًا تمامًا بعد العشاء.',
    },
  },
  {
    slug: 'france', name: { en: 'France', ar: 'فرنسا' }, region: 'Europe',
    intro: {
      en: 'Paris is best read at walking height: bakery counters, courtyard doors, the river doing its slow work under the bridges.',
      ar: 'باريس تُقرأ على ارتفاع المشاة: مناضد المخابز، وأبواب الأفنية، والنهر يجري ببطء تحت الجسور.',
    },
  },
  {
    slug: 'united-kingdom', name: { en: 'United Kingdom', ar: 'المملكة المتحدة' }, region: 'Europe',
    intro: {
      en: 'London in layers: markets in the morning, museums at noon, and a park for every mile between them.',
      ar: 'لندن طبقات: أسواق في الصباح، ومتاحف في الظهيرة، وحديقة لكل ميل بينهما.',
    },
  },
  {
    slug: 'spain', name: { en: 'Spain', ar: 'إسبانيا' }, region: 'Europe',
    intro: {
      en: 'Madrid runs late and runs well: long lunches, wide boulevards, galleries that swallow an afternoon whole.',
      ar: 'مدريد تتأخر في كل شيء وتُتقنه: غداء طويل، وشوارع واسعة، ومتاحف تبتلع عصرًا كاملًا.',
    },
  },
  {
    slug: 'netherlands', name: { en: 'Netherlands', ar: 'هولندا' }, region: 'Europe',
    intro: {
      en: 'Amsterdam is a city at bicycle speed, built on water and measured in canal bridges.',
      ar: 'أمستردام مدينة بسرعة الدراجة، مبنية على الماء وتُقاس بجسور القنوات.',
    },
  },
  {
    slug: 'switzerland', name: { en: 'Switzerland', ar: 'سويسرا' }, region: 'Europe',
    intro: {
      en: 'Zurich is precision with a lake in the middle: clean lines, cold water, and mountains an hour away in any direction.',
      ar: 'زيوريخ دقة وبحيرة في الوسط: خطوط نظيفة، وماء بارد، وجبال على بعد ساعة في أي اتجاه.',
    },
  },
  {
    slug: 'morocco', name: { en: 'Morocco', ar: 'المغرب' }, region: 'Africa',
    intro: {
      en: 'Two cities, two moods. Casablanca is Atlantic modernism; Marrakech is courtyards, souks and the Atlas on the horizon.',
      ar: 'مدينتان ومزاجان. الدار البيضاء حداثة أطلسية، ومراكش أفنية وأسواق وجبال الأطلس في الأفق.',
    },
  },
  {
    slug: 'tunisia', name: { en: 'Tunisia', ar: 'تونس' }, region: 'Africa',
    intro: {
      en: 'Tunis keeps its old city close: blue doors, tiled courtyards, and the sea a short tram ride from the medina.',
      ar: 'تونس تحتفظ بمدينتها العتيقة قريبة: أبواب زرقاء، وأفنية مزيّنة، والبحر على بعد رحلة ترام من المدينة القديمة.',
    },
  },
  {
    slug: 'kenya', name: { en: 'Kenya', ar: 'كينيا' }, region: 'Africa',
    intro: {
      en: 'Nairobi is a capital with a national park at its edge: acacias, high air, and the feeling that the wild is a short drive away.',
      ar: 'نيروبي عاصمة تحدّها حديقة وطنية: أشجار السنط، وهواء المرتفعات، وإحساس بأن البرية على بعد مشوار قصير.',
    },
  },
  {
    slug: 'tanzania', name: { en: 'Tanzania', ar: 'تنزانيا' }, region: 'Africa',
    intro: {
      en: 'Zanzibar is the slow island: turquoise shallows, dhow sails, spice in the air of Stone Town.',
      ar: 'زنجبار الجزيرة البطيئة: مياه فيروزية ضحلة، وأشرعة دهو، ورائحة التوابل في هواء ستون تاون.',
    },
  },
  {
    slug: 'south-africa', name: { en: 'South Africa', ar: 'جنوب أفريقيا' }, region: 'Africa',
    intro: {
      en: 'Cape Town has a mountain in the middle of the city and two oceans arguing at the edge of it. Johannesburg is the country at full volume.',
      ar: 'كيب تاون جبل في وسط المدينة ومحيطان يتجادلان عند طرفها. وجوهانسبرغ البلد بأقصى صوته.',
    },
  },
  {
    slug: 'maldives', name: { en: 'Maldives', ar: 'المالديف' }, region: 'Asia',
    intro: {
      en: 'Malé is the doorway: a small capital, a fast boat, and then nothing but water in every direction.',
      ar: 'ماليه هي الباب: عاصمة صغيرة، وقارب سريع، ثم لا شيء سوى الماء في كل اتجاه.',
    },
  },
  {
    slug: 'india', name: { en: 'India', ar: 'الهند' }, region: 'Asia',
    intro: {
      en: 'Mumbai moves: art deco along the sea, trains that never quite stop, and food that starts on the street and ends in a dining room.',
      ar: 'مومباي تتحرك: آرت ديكو على البحر، وقطارات لا تتوقف تمامًا، وطعام يبدأ في الشارع وينتهي في صالة طعام.',
    },
  },
  {
    slug: 'thailand', name: { en: 'Thailand', ar: 'تايلاند' }, region: 'Asia',
    intro: {
      en: 'Bangkok is river and heat and rooftops: temples at dawn, markets after dark, and the skytrain threading through it all.',
      ar: 'بانكوك نهر وحرارة وأسطح: معابد عند الفجر، وأسواق بعد المغرب، والقطار المعلق يمر بينها.',
    },
  },
  {
    slug: 'singapore', name: { en: 'Singapore', ar: 'سنغافورة' }, region: 'Asia',
    intro: {
      en: 'Singapore is a city that works: hawker centres, gardens grown indoors, and a skyline you can walk around in a night.',
      ar: 'سنغافورة مدينة تعمل بانتظام: مراكز طعام شعبي، وحدائق تُزرع في الداخل، وأفق يمكنك الطواف حوله في ليلة.',
    },
  },
  {
    slug: 'japan', name: { en: 'Japan', ar: 'اليابان' }, region: 'Asia',
    intro: {
      en: 'Tokyo is a hundred neighbourhoods that each feel like a city: quiet shrines, neon crossings, and food counters with three seats.',
      ar: 'طوكيو مئة حي، كل واحد منها يبدو مدينة: أضرحة هادئة، وتقاطعات نيون، ومطاعم بثلاثة مقاعد.',
    },
  },
  {
    slug: 'united-states', name: { en: 'United States', ar: 'الولايات المتحدة' }, region: 'Americas',
    intro: {
      en: 'New York at street level: delis, galleries, the park in the middle of everything, and bridges worth the walk.',
      ar: 'نيويورك على مستوى الشارع: دكاكين، وصالات فن، وحديقة في وسط كل شيء، وجسور تستحق المشي.',
    },
  },
]

export const DESTINATIONS: Destination[] = [
  {
    slug: 'cairo', airport: 'CAI', countrySlug: 'egypt', image: '/img/dest-cairo.webp',
    tagline: { en: 'River light, stone city', ar: 'ضوء النهر ومدينة الحجر' },
    blurb: {
      en: 'Our home base and the easiest place to start. Cairo rewards a slow first evening: a walk along the Corniche, dinner late, and the city glowing back at you.',
      ar: 'قاعدتنا الرئيسية وأسهل نقطة بداية. القاهرة تكافئ أول مساء هادئ: مشي على الكورنيش، وعشاء متأخر، والمدينة تتوهج في وجهك.',
    },
    highlights: [{ en: 'Nile-side evenings', ar: 'أمسيات على النيل' }, { en: 'Old Cairo lanes', ar: 'أزقة القاهرة القديمة' }, { en: 'Late-night food', ar: 'أكل حتى منتصف الليل' }],
  },
  {
    slug: 'lisbon', airport: 'LIS', countrySlug: 'portugal', image: '/img/dest-lisbon.webp',
    tagline: { en: 'Tiles, hills, Atlantic', ar: 'قيشاني وتلال وأطلسي' },
    blurb: {
      en: 'Our western hub. Seven hills, a river wide enough to look like a sea, and trams that climb streets you would not walk.',
      ar: 'مركزنا الغربي. سبعة تلال، ونهر عريض يبدو كبحر، وترامات تصعد شوارع لا تمشيها بالقدم.',
    },
    highlights: [{ en: 'Alfama at golden hour', ar: 'ألفاما وقت الغروب' }, { en: 'Pastéis and coffee', ar: 'باستيل وكافيه' }, { en: 'Belém by the water', ar: 'بيليم على الماء' }],
  },
  {
    slug: 'dubai', airport: 'DXB', countrySlug: 'uae', image: '/img/dest-dubai.webp',
    tagline: { en: 'Desert, glass, water', ar: 'صحراء وزجاج وماء' },
    blurb: {
      en: 'A three-hour hop that feels like another century. Mornings in the old creek, evenings on a rooftop with the desert behind the skyline.',
      ar: 'ثلاث ساعات تجعلك في قرن آخر. صباحات على الخور القديم، وأمسيات على سطح والمطار خلف الأفق.',
    },
    highlights: [{ en: 'Creek abra crossing', ar: 'عبور الخور بالعبرة' }, { en: 'Desert at sunset', ar: 'الصحراء عند الغروب' }, { en: 'Design district', ar: 'حي التصميم' }],
  },
  {
    slug: 'istanbul', airport: 'IST', countrySlug: 'turkiye', image: '/img/dest-istanbul.webp',
    tagline: { en: 'Two continents, one city', ar: 'قارتان ومدينة واحدة' },
    blurb: {
      en: 'A city you can cross by ferry. Breakfast runs long, the Bosphorus does most of the work, and every street ends in water or a view of it.',
      ar: 'مدينة تعبرها بالعبّارة. الفطور يمتد طويلًا، والبوسفور يقوم بمعظم العمل، وكل شارع ينتهي بماء أو بمنظر إليه.',
    },
    highlights: [{ en: 'Ferry to the Asian side', ar: 'عبّارة إلى الجانب الآسيوي' }, { en: 'Bazaar mornings', ar: 'صباحات البازار' }, { en: 'Bosphorus at dusk', ar: 'البوسفور عند المغرب' }],
  },
  {
    slug: 'athens', airport: 'ATH', countrySlug: 'greece', image: '/img/dest-athens.webp',
    tagline: { en: 'Stone, sun, rooftops', ar: 'حجر وشمس وأسطح' },
    blurb: {
      en: 'Athens is warm, walkable and best from a rooftop table. The islands are a ferry away if the city is not enough.',
      ar: 'أثينا دافئة وقابلة للمشي، وأجمل ما فيها طاولة على سطح. والجزر على بعد عبّارة إن لم تكفِ المدينة.',
    },
    highlights: [{ en: 'Acropolis at opening', ar: 'الأكروبوليس عند الفتح' }, { en: 'Plaka evenings', ar: 'أمسيات بلاكا' }, { en: 'Riviera swim stops', ar: 'سباحة على الريفييرا' }],
  },
  {
    slug: 'rome', airport: 'FCO', countrySlug: 'italy', image: '/img/dest-rome.webp',
    tagline: { en: 'A city you read slowly', ar: 'مدينة تُقرأ ببطء' },
    blurb: {
      en: 'Rome does not need a plan, only time. Walk between fountains, eat where the menu is short, and let the afternoon run out.',
      ar: 'روما لا تحتاج خطة، بل وقتًا. امشِ بين النوافير، وكُل حيث القائمة قصيرة، واترك العصر ينفد.',
    },
    highlights: [{ en: 'Trastevere after dark', ar: 'تراستيفيري بعد المغرب' }, { en: 'Morning espresso counters', ar: 'مناضد الإسبريسو الصباحية' }, { en: 'Villa gardens', ar: 'حدائق الفيلات' }],
  },
  {
    slug: 'paris', airport: 'CDG', countrySlug: 'france', image: '/img/dest-paris.webp',
    tagline: { en: 'Rooftops at dawn', ar: 'أسطح عند الفجر' },
    blurb: {
      en: 'Paris is a walking city that happens to have museums. Get up early once, take the river path, and let the rest of the day arrive on its own.',
      ar: 'باريس مدينة للمشي وبها متاحف. استيقظ مبكرًا مرة، وخُذ طريق النهر، واترك بقية اليوم يأتي وحده.',
    },
    highlights: [{ en: 'River walks', ar: 'مشي على النهر' }, { en: 'Neighbourhood bakeries', ar: 'مخابز الأحياء' }, { en: 'Courtyard cafés', ar: 'مقاهي الأفنية' }],
  },
  {
    slug: 'london', airport: 'LHR', countrySlug: 'united-kingdom', image: '/img/dest-london.webp',
    tagline: { en: 'Parks, markets, museums', ar: 'حدائق وأسواق ومتاحف' },
    blurb: {
      en: 'London is best on foot between two fixed points: a market in the morning, a gallery in the afternoon, and a park in between.',
      ar: 'لندن أجمل مشيًا بين نقطتين: سوق في الصباح، ومعرض بعد الظهر، وحديقة بينهما.',
    },
    highlights: [{ en: 'Saturday markets', ar: 'أسواق السبت' }, { en: 'Free museums', ar: 'متاحف مجانية' }, { en: 'Riverside walks', ar: 'مشي على ضفة النهر' }],
  },
  {
    slug: 'madrid', airport: 'MAD', countrySlug: 'spain', image: '/img/dest-madrid.webp',
    tagline: { en: 'Late lunches, wide light', ar: 'غداء متأخر وضوء واسع' },
    blurb: {
      en: 'Madrid keeps museum hours and dinner hours that barely overlap. Plan one, then the other, and walk the boulevards in between.',
      ar: 'مدريد تحتفظ بمواعيد متاحف ومواعيد عشاء لا تتقاطع كثيرًا. اختر واحدة ثم الأخرى، وامشِ الشوارع بينهما.',
    },
    highlights: [{ en: 'Gallery afternoons', ar: 'عصر في المعارض' }, { en: 'Retiro mornings', ar: 'صباحات الريتيiro' }, { en: 'Tapas counters', ar: 'مناضد التاباس' }],
  },
  {
    slug: 'amsterdam', airport: 'AMS', countrySlug: 'netherlands', image: '/img/dest-amsterdam.webp',
    tagline: { en: 'Canal bridges, bicycle pace', ar: 'جسور القنوات وسرعة الدراجة' },
    blurb: {
      en: 'Amsterdam is small enough to cross twice in a day and layered enough that you will want to. Rent a bicycle, or at least walk like one.',
      ar: 'أمستردام صغيرة بما يكفي لتعبرها مرتين في يوم، وطبقية بما يكفي لترغب في ذلك. استأجر دراجة، أو امشِ بسرعتها على الأقل.',
    },
    highlights: [{ en: 'Canal ring at dusk', ar: 'حلقة القنوات عند المغرب' }, { en: 'Noord by ferry', ar: 'الشمال بالعبّارة' }, { en: 'Market mornings', ar: 'صباحات الأسواق' }],
  },
  {
    slug: 'zurich', airport: 'ZRH', countrySlug: 'switzerland', image: '/img/dest-zurich.webp',
    tagline: { en: 'Lake, precision, mountains', ar: 'بحيرة ودقة وجبال' },
    blurb: {
      en: 'Zurich is compact and calm, with a lake you can swim in and mountains close enough for a day trip before dinner.',
      ar: 'زيوريخ متكاملة وهادئة، ببحيرة يمكنك السباحة فيها وجبال قريبة تكفي لرحلة يوم قبل العشاء.',
    },
    highlights: [{ en: 'Lake swims', ar: 'سباحة في البحيرة' }, { en: 'Old town lanes', ar: 'أزقة البلدة القديمة' }, { en: 'Mountain day trips', ar: 'رحلات جبلية' }],
  },
  {
    slug: 'marrakech', airport: 'RAK', countrySlug: 'morocco', image: '/img/dest-marrakech.webp',
    tagline: { en: 'Courtyards and souks', ar: 'أفنية وأسواق' },
    blurb: {
      en: 'Marrakech is a city of interiors: a plain door opens into a tiled courtyard, and the noise of the souk stays outside.',
      ar: 'مراكش مدينة الداخل: باب عادي يفتح على فناء مزيّن، وصخب السوق يبقى في الخارج.',
    },
    highlights: [{ en: 'Riad courtyards', ar: 'أفنية الرياض' }, { en: 'Atlas day trips', ar: 'رحلات الأطلس' }, { en: 'Evening food stalls', ar: 'بسطات العشاء' }],
  },
  {
    slug: 'casablanca', airport: 'CMN', countrySlug: 'morocco', image: '/img/dest-casablanca.webp',
    tagline: { en: 'Atlantic modernism', ar: 'حداثة أطلسية' },
    blurb: {
      en: 'Casablanca is architecture first: white facades, art deco boulevards, and a coastline that keeps the city cool.',
      ar: 'الدار البيضاء معمار أولًا: واجهات بيضاء، وشوارع آرت ديكو، وساحل يبقي المدينة باردة.',
    },
    highlights: [{ en: 'Art deco walks', ar: 'مشي بين مباني آرت ديكو' }, { en: 'Corniche evenings', ar: 'أمسيات الكورنيش' }, { en: 'Seafood by the port', ar: 'مأكولات بحرية عند الميناء' }],
  },
  {
    slug: 'tunis', airport: 'TUN', countrySlug: 'tunisia', image: '/img/dest-tunis.webp',
    tagline: { en: 'Blue doors, old city', ar: 'أبواب زرقاء ومدينة قديمة' },
    blurb: {
      en: 'Tunis is a working capital with a medina that still sells what it always sold, and a coast twenty minutes from the centre.',
      ar: 'تونس عاصمة تعمل، بمدينة عتيقة ما زالت تبيع ما كانت تبيعه دائمًا، وساحل على عشرين دقيقة من المركز.',
    },
    highlights: [{ en: 'Medina walks', ar: 'مشي في المدينة العتيقة' }, { en: 'Sidi Bou Said blue', ar: 'أزرق سيدي بوسعيد' }, { en: 'Carthage ruins', ar: 'آثار قرطاج' }],
  },
  {
    slug: 'nairobi', airport: 'NBO', countrySlug: 'kenya', image: '/img/dest-nairobi.webp',
    tagline: { en: 'High air, acacias', ar: 'هواء المرتفعات والسنط' },
    blurb: {
      en: 'Nairobi is the rare capital with wildlife inside its boundary. Coffee in the morning, a park at noon, and the Rift Valley a drive away.',
      ar: 'نيروبي عاصمة نادرة تحمل الحياة البرية داخل حدودها. قهوة في الصباح، وحديقة في الظهيرة، والوادي المتصدع على بعد مشوار.',
    },
    highlights: [{ en: 'City national park', ar: 'الحديقة الوطنية داخل المدينة' }, { en: 'Coffee culture', ar: 'ثقافة القهوة' }, { en: 'Rift Valley drives', ar: 'طرق الوادي المتصدع' }],
  },
  {
    slug: 'zanzibar', airport: 'ZNZ', countrySlug: 'tanzania', image: '/img/dest-zanzibar.webp',
    tagline: { en: 'Turquoise, dhow sails', ar: 'فيروزي وأشرعة الدهو' },
    blurb: {
      en: 'Zanzibar is the island you stop planning on. Shallow water that stays warm for hours, dhow sails at dusk, spice in the air of Stone Town.',
      ar: 'زنجبار الجزيرة التي تتوقف فيها عن التخطيط. ماء ضحل يبقى دافئًا ساعات، وأشرعة دهو عند الغروب، وتوابل في هواء ستون تاون.',
    },
    highlights: [{ en: 'Tidal swimming', ar: 'سباحة مع المد والجزر' }, { en: 'Stone Town', ar: 'ستون تاون' }, { en: 'Spice farms', ar: 'مزارع التوابل' }],
  },
  {
    slug: 'cape-town', airport: 'CPT', countrySlug: 'south-africa', image: '/img/dest-capetown.webp',
    tagline: { en: 'A mountain in the city', ar: 'جبل في وسط المدينة' },
    blurb: {
      en: 'Cape Town puts a mountain in the middle of the city and two oceans at its edge. Mornings are for the mountain, afternoons for the coast.',
      ar: 'كيب تاون تضع جبلًا في وسط المدينة ومحيطين على طرفها. الصباح للجبل، والعصر للساحل.',
    },
    highlights: [{ en: 'Table Mountain mornings', ar: 'صباحات تيبل ماونتن' }, { en: 'Coastal drives', ar: 'طرق ساحلية' }, { en: 'Wine country', ar: 'إقليم النبيذ' }],
  },
  {
    slug: 'johannesburg', airport: 'JNB', countrySlug: 'south-africa', image: '/img/dest-johannesburg.webp',
    tagline: { en: 'The country at volume', ar: 'البلد بأقصى صوته' },
    blurb: {
      en: 'Johannesburg is art, food and music in a city built on a gold reef. It is direct and loud and worth more than a stopover.',
      ar: 'جوهانسبرغ فن وطعام وموسيقى في مدينة بُنيت على عرق ذهبي. صريحة وصاخبة وتستحق أكثر من توقف عابر.',
    },
    highlights: [{ en: 'Gallery districts', ar: 'أحياء المعارض' }, { en: 'Live music', ar: 'موسيقى حية' }, { en: 'Soweto tours', ar: 'جولات سويتو' }],
  },
  {
    slug: 'male', airport: 'MLE', countrySlug: 'maldives', image: '/img/dest-male.webp',
    tagline: { en: 'Water in every direction', ar: 'ماء في كل اتجاه' },
    blurb: {
      en: 'Malé is a doorway: a compact capital, a speedboat or seaplane, and then water in every direction for as long as you stay.',
      ar: 'ماليه باب: عاصمة صغيرة، وقارب سريع أو طائرة مائية، ثم ماء في كل اتجاه ما دمت هناك.',
    },
    highlights: [{ en: 'Seaplane transfers', ar: 'الطائرة المائية' }, { en: 'Reef snorkelling', ar: 'غطس على الشعاب' }, { en: 'Local island stays', ar: 'إقامة في جزر محلية' }],
  },
  {
    slug: 'mumbai', airport: 'BOM', countrySlug: 'india', image: '/img/dest-mumbai.webp',
    tagline: { en: 'A city that moves', ar: 'مدينة تتحرك' },
    blurb: {
      en: 'Mumbai runs along the Arabian Sea with art deco on one side and markets on the other. Nothing here is slow except the sunset.',
      ar: 'مومباي تمتد على بحر العرب بآرت ديكو في جانب وأسواق في الجانب الآخر. لا شيء هنا بطيء إلا الغروب.',
    },
    highlights: [{ en: 'Marine Drive at dusk', ar: 'مارين درايف عند المغرب' }, { en: 'Street food routes', ar: 'مسارات أكل الشارع' }, { en: 'Colaba architecture', ar: 'معمار كولابا' }],
  },
  {
    slug: 'bangkok', airport: 'BKK', countrySlug: 'thailand', image: '/img/dest-bangkok.webp',
    tagline: { en: 'River, heat, rooftops', ar: 'نهر وحرارة وأسطح' },
    blurb: {
      en: 'Bangkok is a river city that happens to have skyscrapers. Boats are the fastest way across, and food is the reason to stay.',
      ar: 'بانكوك مدينة نهرية بها ناطحات سحاب. القوارب أسرع طريق للعبور، والطعام سبب البقاء.',
    },
    highlights: [{ en: 'River boats', ar: 'قوارب النهر' }, { en: 'Night markets', ar: 'أسواق ليلية' }, { en: 'Rooftop bars', ar: 'بارات على الأسطح' }],
  },
  {
    slug: 'singapore', airport: 'SIN', countrySlug: 'singapore', image: '/img/dest-singapore.webp',
    tagline: { en: 'A city that works', ar: 'مدينة تعمل' },
    blurb: {
      en: 'Singapore is the easiest big city in Asia: hawker centres with a hundred years of practice, gardens that grow indoors, and a waterfront you can loop on foot.',
      ar: 'سنغافورة أسهل مدينة كبيرة في آسيا: مراكز طعام شعبي بخبرة قرن، وحدائق تُزرع في الداخل، وواجهة مائية يمكن الطواف حولها مشيًا.',
    },
    highlights: [{ en: 'Hawker centres', ar: 'مراكز الطعام الشعبي' }, { en: 'Gardens by the Bay', ar: 'حدائق الخليج' }, { en: 'Night waterfront', ar: 'الواجهة المائية ليلًا' }],
  },
  {
    slug: 'tokyo', airport: 'HND', countrySlug: 'japan', image: '/img/dest-tokyo.webp',
    tagline: { en: 'A hundred neighbourhoods', ar: 'مئة حي' },
    blurb: {
      en: 'Tokyo is not one city but a hundred that share a rail map. Pick two a day, walk between the stations, and eat where there is a queue.',
      ar: 'طوكيو ليست مدينة واحدة بل مئة تشترك في خريطة قطارات. اختر اثنتين يوميًا، وامشِ بين المحطتين، وكُل حيث يوجد طابور.',
    },
    highlights: [{ en: 'Late-night counters', ar: 'مطاعم الليل' }, { en: 'Quiet shrines', ar: 'أضرحة هادئة' }, { en: 'Design stores', ar: 'متاجر تصميم' }],
  },
  {
    slug: 'new-york', airport: 'JFK', countrySlug: 'united-states', image: '/img/dest-newyork.webp',
    tagline: { en: 'Street level, all night', ar: 'على مستوى الشارع، طوال الليل' },
    blurb: {
      en: 'New York is a grid you can walk and a schedule that never closes. The park is in the middle of everything; the bridges are worth the detour.',
      ar: 'نيويورك شبكة يمكن مشيها وجدول لا يُغلق. الحديقة في وسط كل شيء، والجسور تستحق الالتفاف.',
    },
    highlights: [{ en: 'Park mornings', ar: 'صباحات الحديقة' }, { en: 'Gallery afternoons', ar: 'عصر في المعارض' }, { en: 'Bridge walks', ar: 'مشي على الجسور' }],
  },
]

export const destinationBySlug = (slug: string) => DESTINATIONS.find((d) => d.slug === slug)
export const destinationsByCountry = (countrySlug: string) => DESTINATIONS.filter((d) => d.countrySlug === countrySlug)
export const countryBySlug = (slug: string) => COUNTRIES.find((c) => c.slug === slug)
