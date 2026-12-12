import type { Locale } from "@/lib/content";

export const industryServiceSlugs = [
  "construction-mega-projects-transport",
  "corporate-staff-transportation",
  "industrial-factory-transport-modon",
  "school-university-bus-rental",
  "hospital-healthcare-staff-transport",
  "hajj-umrah-bus-transport",
  "events-exhibitions-vip-transport",
  "manpower-agency-bus-leasing",
  "airport-crew-shuttle-riyadh",
  "oil-gas-contractors-transport",
] as const;

export type IndustryServiceSlug = (typeof industryServiceSlugs)[number];

type Localized = Record<Locale, string>;

type IndustryService = {
  name: Localized;
  title: Localized;
  description: Localized;
  keywords: Record<Locale, string[]>;
  heading: Localized;
  summary: Localized;
  challenge: Localized;
  imageAlts: [Localized, Localized];
  faqs: Record<Locale, { question: string; answer: string }[]>;
};

const industryServiceImageFiles: Record<IndustryServiceSlug, string> = {
  "construction-mega-projects-transport": "Construction & Mega-Projects Transport.webp",
  "corporate-staff-transportation": "Corporate & Staff Transportation.webp",
  "industrial-factory-transport-modon": "Industrial & Factory Logistics (MODON).webp",
  "school-university-bus-rental": "Schools, Universities & Academic Fleets.webp",
  "hospital-healthcare-staff-transport": "Hospital & Healthcare Staff Shuttles.webp",
  "hajj-umrah-bus-transport": "Hajj, Umrah & Religious Tourism Transport.webp",
  "events-exhibitions-vip-transport": "Hotels, Events & Exhibitions Transport.webp",
  "manpower-agency-bus-leasing": "Manpower & Recruitment Agency Fleets.webp",
  "airport-crew-shuttle-riyadh": "Aviation Crew & Airport Ground Operations.webp",
  "oil-gas-contractors-transport": "Oil, Gas & Energy Contractors Transport.webp",
};

export function getIndustryServiceImage(slug: IndustryServiceSlug) {
  return `/images/Industry-Transport-Services-Graphics/${encodeURIComponent(industryServiceImageFiles[slug])}`;
}

export const industryServices: Record<IndustryServiceSlug, IndustryService> = {
  "construction-mega-projects-transport": {
    name: { en: "Construction & mega-project transport", ar: "نقل مشاريع الإنشاءات والمشاريع الكبرى" },
    title: { en: "Construction Project Bus Transport in Saudi Arabia", ar: "نقل حافلات مشاريع الإنشاءات في المملكة العربية السعودية" },
    description: {
      en: "Riyadh & KSA construction bus routes: 2019–2026 fleet, GPS, driver, fuel, backup SLA, 24/7 dispatch. Request a tailored route quote today from our team.",
      ar: "نقل عمال المشاريع بالرياض والسعودية: حافلات 2019–2026، تتبع GPS، سائق ووقود، مركبة احتياطية ودعم على مدار الساعة. اطلب عرضاً مخصصاً لمسارك اليوم من فريقنا.",
    },
    keywords: {
      en: ["construction worker bus transport saudi arabia", "neom bus rental contractor", "qiddiya diriyah staff shuttle", "project engineer coaster transport", "monthly bus lease construction ksa"],
      ar: ["نقل عمال مقاولات الرياض", "تأجير باصات مشاريع نيوم والقدية", "نقل مهندسين ومقاولين", "باصات للايجار الشهري للمشاريع", "عقود نقل عمال شركات المقاولات"],
    },
    heading: { en: "Construction worker transport for Saudi mega-projects", ar: "نقل عمال الإنشاءات لمشاريع المملكة الكبرى" },
    summary: {
      en: "Target Transport arranges scheduled bus and Coaster transport for construction workers, engineers and contractor teams in Riyadh and across Saudi Arabia. Share site locations, shift times, passenger counts and contract duration to match a 22-seat, 30-seat or 51-seat vehicle. Driver, fuel, GPS tracking and 24/7 dispatch are included; availability and backup arrangements are confirmed for each project.",
      ar: "ترتب تارجت ترانسبورت نقل عمال الإنشاءات والمهندسين وفرق المقاولين بالحافلات والكوستر في الرياض ومناطق المملكة. شارك مواقع المشروع ومواعيد الورديات وعدد الركاب ومدة العقد لاختيار مركبة 22 أو 30 أو 51 راكباً. يشمل التشغيل السائق والوقود وتتبع GPS ودعم الإرسال على مدار الساعة، مع تأكيد التوفر والترتيبات الاحتياطية لكل مشروع.",
    },
    challenge: {
      en: "Construction programs coordinate changing work fronts, remote site access, early starts and multiple contractor shifts. Routes and vehicle capacity are planned around the site access points and workforce schedule, with operating details confirmed before deployment.",
      ar: "تتطلب مشاريع الإنشاء تنسيق مواقع عمل متغيرة ومداخل بعيدة وبدايات مبكرة وورديات متعددة للمقاولين. نخطط المسارات والسعة وفق نقاط دخول الموقع وجداول القوى العاملة، مع تأكيد تفاصيل التشغيل قبل بدء الخدمة.",
    },
    imageAlts: [
      { en: "Construction worker bus transport in Saudi Arabia for mega-project contractors", ar: "نقل عمال مقاولات الرياض بحافلات مخصصة للمشاريع الكبرى" },
      { en: "NEOM and Qiddiya contractor staff shuttle with project engineer Coaster transport", ar: "تأجير باصات مشاريع نيوم والقدية لنقل المهندسين والمقاولين" },
    ],
    faqs: {
      en: [
        { question: "Can you arrange monthly bus leases for construction projects?", answer: "Yes. Monthly contracts can be scoped around project routes, workforce numbers, shift schedules and contract duration. Fleet availability and the final rate are confirmed after reviewing the project details." },
        { question: "Do you provide transport to NEOM, Qiddiya and Diriyah sites?", answer: "Project transport can be requested for these and other Saudi locations. Share site access points, operating dates and passenger counts so dispatch can confirm routing and availability." },
        { question: "Are drivers, fuel and backup vehicles included?", answer: "A company driver and fuel are included. GPS tracking and 24/7 dispatch support are provided; backup vehicle response and service-level terms are confirmed in the project contract." },
      ],
      ar: [
        { question: "هل توفرون عقود باصات شهرية لمشاريع الإنشاء؟", answer: "نعم، يمكن إعداد عقد شهري وفق مسارات المشروع وعدد العاملين والورديات والمدة. يتم تأكيد توفر الأسطول والسعر النهائي بعد مراجعة تفاصيل التشغيل." },
        { question: "هل يمكن ترتيب النقل إلى مواقع نيوم والقدية والدرعية؟", answer: "يمكن طلب النقل لهذه المواقع وغيرها في المملكة. أرسل نقاط الدخول ومواعيد التشغيل وعدد الركاب ليؤكد فريق الإرسال المسارات والتوفر." },
        { question: "هل يشمل العقد السائق والوقود والمركبة الاحتياطية؟", answer: "يشمل التشغيل سائقاً من الشركة والوقود، مع تتبع GPS ودعم على مدار الساعة. يتم تأكيد استجابة المركبة الاحتياطية وشروط مستوى الخدمة في العقد." },
      ],
    },
  },
  "corporate-staff-transportation": {
    name: { en: "Corporate staff transportation", ar: "نقل موظفي الشركات" },
    title: { en: "Corporate Staff Transport Contracts in Riyadh and KSA", ar: "نقل موظفي الشركات بالرياض وعقود الحافلات الشهرية بالسعودية" },
    description: {
      en: "Riyadh & KSA corporate staff transport: 2019–2026 fleet, GPS, driver, fuel, backup SLA, 24/7 dispatch. Request a tailored route quote today from our team.",
      ar: "نقل موظفي الشركات بالرياض والسعودية: حافلات 2019–2026، تتبع GPS، سائق ووقود، مركبة احتياطية ودعم على مدار الساعة. اطلب عرضاً مخصصاً لمسارك اليوم من فريقنا.",
    },
    keywords: {
      en: ["corporate staff transport riyadh", "employee shuttle service saudi arabia", "monthly company bus contract riyadh", "office commute coaster rental", "executive staff transport ksa"],
      ar: ["نقل موظفين الرياض", "تأجير حافلات شركات", "عقود نقل موظفين شهري", "توصيل موظفين شركات بالرياض", "شركة نقل موظفين الرياض"],
    },
    heading: { en: "Corporate staff shuttles built around the workday", ar: "نقل موظفي الشركات وفق جداول العمل" },
    summary: {
      en: "Target Transport plans corporate staff shuttle services for Riyadh offices and business locations across Saudi Arabia. Employers can share pickup zones, work hours, passenger totals and monthly contract needs to select 22-seat, 30-seat or 51-seat buses. Company drivers, fuel, GPS tracking and 24/7 dispatch are included, while routes, vehicle availability and service terms are confirmed before the contract starts.",
      ar: "تخطط تارجت ترانسبورت لخدمات نقل موظفي الشركات إلى المكاتب ومواقع الأعمال في الرياض ومناطق السعودية. يمكن للشركات مشاركة مناطق التجمع وساعات العمل وأعداد الموظفين واحتياجات العقد الشهري لاختيار حافلات 22 أو 30 أو 51 راكباً. يشمل التشغيل السائقين والوقود وتتبع GPS ودعم الإرسال على مدار الساعة، وتؤكد المسارات والتوفر والشروط قبل بدء العقد.",
    },
    challenge: {
      en: "Office transport needs consistent arrival windows, useful pickup points and reliable return trips despite traffic and changing staff rosters. Route planning starts with shift times and employee distribution, then is confirmed against the requested fleet and contract scope.",
      ar: "يتطلب نقل المكاتب مواعيد وصول ثابتة ونقاط تجمع مناسبة ورحلات عودة موثوقة رغم الازدحام وتغير قوائم الموظفين. يبدأ تخطيط المسار بمواعيد الدوام وتوزيع الموظفين ثم يؤكد وفق الأسطول المطلوب ونطاق العقد.",
    },
    imageAlts: [
      { en: "Corporate staff transport in Riyadh with monthly company bus contracts", ar: "نقل موظفين الرياض بعقود شهرية وحافلات مخصصة للشركات" },
      { en: "Employee shuttle service in Saudi Arabia for office commutes and executives", ar: "تأجير حافلات شركات لتوصيل الموظفين ومشاوير المكاتب في السعودية" },
    ],
    faqs: {
      en: [
        { question: "Can a company set up a monthly employee bus contract?", answer: "Yes. Monthly transport can be quoted based on employee locations, office destinations, shift times, passenger counts and the number of vehicles required." },
        { question: "Which vehicles are available for corporate commuting?", answer: "The service can be planned with 22-seat or 30-seat Coasters and 51-seat Higer buses. The suitable vehicle and availability are confirmed against your route and headcount." },
        { question: "Does the staff shuttle include a driver and fuel?", answer: "A company driver and fuel are included, along with GPS tracking and 24/7 dispatch. Share route and schedule details to receive the applicable contract terms." },
      ],
      ar: [
        { question: "هل يمكن إعداد عقد شهري لنقل موظفي الشركة؟", answer: "نعم، يتم إعداد عرض شهري وفق مواقع الموظفين ووجهات المكاتب والورديات وعدد الركاب والمركبات المطلوبة." },
        { question: "ما الحافلات المتاحة لتنقلات الموظفين؟", answer: "يمكن التخطيط باستخدام كوستر 22 أو 30 راكباً وحافلات هايجر 51 راكباً. يتم تأكيد المركبة المناسبة والتوفر بحسب المسار والعدد." },
        { question: "هل تشمل خدمة نقل الموظفين السائق والوقود؟", answer: "يشمل التشغيل سائقاً من الشركة والوقود وتتبع GPS ودعم الإرسال على مدار الساعة. أرسل المسارات والجداول لاستلام شروط العقد المناسبة." },
      ],
    },
  },
  "industrial-factory-transport-modon": {
    name: { en: "Industrial and MODON factory transport", ar: "نقل المصانع والمدن الصناعية" },
    title: { en: "MODON Factory Bus Rental & Staff Transport in Saudi Arabia", ar: "نقل عمال مصانع مدن وتأجير الحافلات الصناعية السعودية" },
    description: {
      en: "Riyadh & KSA MODON factory transport: 2019–2026 fleet, GPS, driver, fuel, backup SLA, 24/7 dispatch. Request a tailored route quote today from our team.",
      ar: "نقل عمال المصانع بالرياض والسعودية: حافلات 2019–2026، تتبع GPS، سائق ووقود، مركبة احتياطية ودعم على مدار الساعة. اطلب عرضاً مخصصاً لمسارك اليوم من فريقنا.",
    },
    keywords: {
      en: ["modon factory worker transport", "industrial city bus rental saudi arabia", "multi shift factory staff shuttle", "warehouse worker bus contract riyadh", "jubail yanbu industrial bus lease"],
      ar: ["نقل عمال مصانع مدن", "تأجير باصات المدن الصناعية", "نقل موظفين مستودعات ومصانع", "باصات ورديات للمصانع السعودية", "عقود نقل عمال مدن الصناعية"],
    },
    heading: { en: "Factory and industrial city staff transport", ar: "نقل موظفي المصانع والمدن الصناعية" },
    summary: {
      en: "Target Transport organizes staff buses for factories, warehouses and industrial-city operations across Saudi Arabia. Share MODON or other site locations, shift change times, passenger counts and contract duration to plan 22-seat, 30-seat or 51-seat vehicles. Driver, fuel, GPS tracking and 24/7 dispatch are included; route access, fleet availability and backup response are confirmed for the operating plan.",
      ar: "تنظم تارجت ترانسبورت نقل العاملين للمصانع والمستودعات والمدن الصناعية في السعودية. شارك مواقع مدن أو المواقع الأخرى ومواعيد تبديل الورديات وأعداد الركاب ومدة العقد لتخطيط مركبات 22 أو 30 أو 51 راكباً. يشمل التشغيل السائق والوقود وتتبع GPS ودعم الإرسال على مدار الساعة، مع تأكيد دخول المسارات والتوفر والاستجابة الاحتياطية ضمن خطة التشغيل.",
    },
    challenge: {
      en: "Industrial sites often run staggered shifts and need predictable handovers at controlled access points. The transport plan maps pickup areas to shift start and finish times, with passenger loads and site entry requirements reviewed before dispatch.",
      ar: "تعمل المواقع الصناعية غالباً بورديات متداخلة وتحتاج إلى تبديل منتظم عند نقاط دخول محددة. تربط خطة النقل مناطق التجمع بمواعيد بدء وانتهاء الورديات، مع مراجعة أعداد الركاب ومتطلبات دخول الموقع قبل الإرسال.",
    },
    imageAlts: [
      { en: "MODON factory worker transport and industrial city bus rental in Saudi Arabia", ar: "نقل عمال مصانع مدن وتأجير باصات للمدن الصناعية في السعودية" },
      { en: "Multi-shift factory and warehouse employee shuttle across industrial cities", ar: "نقل موظفي المستودعات والمصانع بحافلات الورديات في المدن الصناعية" },
    ],
    faqs: {
      en: [
        { question: "Can factory buses cover multiple shifts?", answer: "Routes can be planned around multiple shift start and finish times. Provide the roster, pickup zones, site access details and passenger count for an operating proposal." },
        { question: "Do you serve MODON, Jubail and Yanbu industrial locations?", answer: "You can request transport for industrial locations across KSA, including MODON, Jubail and Yanbu. Dispatch confirms coverage and availability for the submitted route." },
        { question: "What is included in an industrial bus contract?", answer: "A company driver, fuel, GPS tracking and 24/7 dispatch are included. Backup vehicle response times and other service-level commitments are set in the contract." },
      ],
      ar: [
        { question: "هل يمكن تشغيل الباصات لعدة ورديات في المصنع؟", answer: "يمكن تخطيط المسارات حول أوقات بدء وانتهاء الورديات المتعددة. أرسل الجدول ونقاط التجمع والدخول وعدد الركاب لإعداد خطة التشغيل." },
        { question: "هل تغطون مدن ومواقع مدن والجبيل وينبع؟", answer: "يمكن طلب النقل للمواقع الصناعية في المملكة، بما فيها مدن والجبيل وينبع. يؤكد فريق الإرسال التغطية والتوفر للمسار المطلوب." },
        { question: "ما الذي يشمله عقد نقل المصنع؟", answer: "يشمل العقد سائقاً من الشركة والوقود وتتبع GPS ودعم الإرسال على مدار الساعة. تحدد أوقات الاستجابة الاحتياطية والتزامات الخدمة في العقد." },
      ],
    },
  },
  "school-university-bus-rental": {
    name: { en: "School and university bus rental", ar: "تأجير باصات المدارس والجامعات" },
    title: { en: "School and University Bus Rental in Saudi Arabia KSA", ar: "تأجير حافلات المدارس والجامعات ونقل الطلاب في السعودية" },
    description: {
      en: "Riyadh & KSA school bus rental: 2019–2026 fleet, GPS, driver, fuel, backup SLA, 24/7 dispatch. Request a tailored route quote today from our team.",
      ar: "باص نقل مدرسي بالرياض والسعودية: حافلات 2019–2026، تتبع GPS، سائق ووقود، مركبة احتياطية ودعم على مدار الساعة. اطلب عرضاً مخصصاً لمسارك اليوم من فريقنا.",
    },
    keywords: {
      en: ["school bus rental riyadh", "university student shuttle saudi arabia", "private school bus contractor ksa", "gps tracked school coaster rental", "faculty bus transport riyadh"],
      ar: ["باص نقل مدرسي الرياض", "شركات نقل مدرسي", "شركات نقل طلاب مدارس", "تأجير باصات جامعات ومدارس", "عقود نقل طالبات وموظفات المدارس"],
    },
    heading: { en: "School and university transport planned by route", ar: "نقل المدارس والجامعات وفق المسار والجدول" },
    summary: {
      en: "Target Transport arranges bus and Coaster services for schools, universities, students, faculty and campus employees in Riyadh and across Saudi Arabia. Institutions submit campuses, pickup zones, dates, passenger counts and operating times to select 22-seat, 30-seat or 51-seat vehicles. GPS tracking, professional drivers, fuel and 24/7 dispatch are included; safeguarding protocols and route terms are agreed with the institution.",
      ar: "ترتب تارجت ترانسبورت خدمات الحافلات والكوستر للمدارس والجامعات والطلاب وأعضاء هيئة التدريس والعاملين في الرياض ومناطق المملكة. يمكن للمؤسسة إرسال مواقع الحرم ونقاط التجمع ومواعيد الفصول وأعداد الركاب وأوقات التشغيل لاختيار مركبات مناسبة بسعة 22 أو 30 أو 51 راكباً. يشمل التشغيل GPS وسائقين محترفين ووقوداً ودعم الإرسال على مدار الساعة، وتُتفق إجراءات السلامة والمسارات مع المؤسسة.",
    },
    challenge: {
      en: "Education routes must align with bell times, term calendars, campus access and passenger pickup areas. Institutions share their schedules and operating requirements so the route plan, vehicle capacities and handover instructions can be confirmed before service.",
      ar: "تحتاج مسارات التعليم إلى التوافق مع أوقات الدراسة والتقويم الدراسي ومداخل الحرم ونقاط تجمع الركاب. تشارك المؤسسة جداولها ومتطلبات التشغيل لتأكيد المسار وسعة المركبات وتعليمات التسليم قبل بدء الخدمة.",
    },
    imageAlts: [
      { en: "School bus rental in Riyadh for student and faculty transport", ar: "باص نقل مدرسي الرياض لنقل الطلاب والهيئة التعليمية" },
      { en: "GPS-tracked university student shuttle and school Coaster rental in Saudi Arabia", ar: "تأجير باصات جامعات ومدارس مع تتبع GPS لنقل الطلاب والموظفات" },
    ],
    faqs: {
      en: [
        { question: "Can you arrange daily transport for schools and universities?", answer: "Yes. Institutions can request daily routes based on campuses, pickup areas, passenger numbers, academic calendars and start and finish times." },
        { question: "Are school and campus vehicles GPS tracked?", answer: "GPS tracking is included in the operating service. The institution should confirm its safeguarding, notification and authorized pickup procedures as part of the service plan." },
        { question: "Can you transport students and faculty on separate routes?", answer: "Routes and vehicle capacities can be planned around separate student, faculty or staff schedules. Share the passenger groups and timetables to confirm availability and terms." },
      ],
      ar: [
        { question: "هل ترتبون نقلاً يومياً للمدارس والجامعات؟", answer: "نعم، يمكن للمؤسسات طلب مسارات يومية وفق مواقع الحرم ونقاط التجمع وأعداد الركاب والتقويم الدراسي ومواعيد الحضور والانصراف." },
        { question: "هل تتوفر خدمة تتبع GPS لحافلات المدارس؟", answer: "يشمل التشغيل تتبع GPS. ينبغي للمؤسسة تأكيد إجراءات السلامة والإشعارات والاستلام من الأشخاص المخولين ضمن خطة الخدمة." },
        { question: "هل يمكن فصل مسارات الطلاب عن أعضاء هيئة التدريس؟", answer: "يمكن تخطيط المسارات وسعة المركبات وفق جداول الطلاب والهيئة التعليمية والموظفين. أرسل الفئات والجداول لتأكيد التوفر والشروط." },
      ],
    },
  },
  "hospital-healthcare-staff-transport": {
    name: { en: "Hospital and healthcare staff transport", ar: "نقل كوادر المستشفيات والرعاية الصحية" },
    title: { en: "Hospital Staff Shuttle and Healthcare Bus Rental KSA", ar: "نقل كوادر المستشفيات وتأجير حافلات القطاع الصحي بالرياض" },
    description: {
      en: "Riyadh & KSA hospital staff shuttle: 2019–2026 fleet, GPS, driver, fuel, backup SLA, 24/7 dispatch. Request a tailored route quote today from our team.",
      ar: "نقل طاقم المستشفى بالرياض والسعودية: حافلات 2019–2026، تتبع GPS، سائق ووقود، مركبة احتياطية ودعم على مدار الساعة. اطلب عرضاً مخصصاً لمسارك اليوم من فريقنا.",
    },
    keywords: {
      en: ["hospital staff shuttle riyadh", "healthcare nurse bus transport ksa", "24/7 medical staff coaster rental", "doctor shift transport saudi arabia", "clinic employee bus lease"],
      ar: ["نقل كوادر طبية الرياض", "نقل ممرضات وموظفي مستشفيات", "تأجير باصات للمستشفيات 24 ساعة", "عقود نقل القطاع الصحي السعودية", "كوستر نقل طاقم طبي"],
    },
    heading: { en: "Healthcare staff transport for rotating shifts", ar: "نقل كوادر الرعاية الصحية وفق الورديات" },
    summary: {
      en: "Target Transport plans staff shuttles for hospitals, clinics and healthcare facilities in Riyadh and across Saudi Arabia. Share staff pickup zones, shift changes, passenger volumes and facility access instructions to arrange suitable Coasters or buses. Company drivers, fuel, GPS tracking and 24/7 dispatch are included. Routes, vehicle availability, backup response and service-level terms are confirmed with each healthcare provider.",
      ar: "تخطط تارجت ترانسبورت لنقل العاملين في المستشفيات والعيادات والمنشآت الصحية بالرياض ومناطق المملكة. شارك مناطق تجمع الموظفين ومواعيد تبديل الورديات وأعداد الركاب وتعليمات دخول المنشأة لترتيب حافلات أو كوستر مناسبة. يشمل التشغيل سائقين من الشركة ووقوداً وتتبع GPS ودعم الإرسال على مدار الساعة، وتؤكد المسارات والتوفر والاستجابة الاحتياطية وشروط الخدمة مع المنشأة الصحية.",
    },
    challenge: {
      en: "Healthcare facilities operate around the clock and need staff arrivals aligned with shift handovers, including nights and weekends. The service plan maps each facility entrance and shift schedule while confirming route coverage and response arrangements with the provider.",
      ar: "تعمل المنشآت الصحية على مدار الساعة وتحتاج إلى وصول الموظفين بالتزامن مع تسليم الورديات، بما فيها الليل وعطلات نهاية الأسبوع. تحدد خطة الخدمة مداخل المنشأة والجداول مع تأكيد تغطية المسارات وترتيبات الاستجابة مع مقدم الرعاية.",
    },
    imageAlts: [
      { en: "Hospital staff shuttle in Riyadh for doctors, nurses and healthcare teams", ar: "نقل كوادر طبية الرياض للأطباء والممرضات وفرق المستشفيات" },
      { en: "24-hour medical staff Coaster rental and healthcare shift transport in Saudi Arabia", ar: "تأجير باصات للمستشفيات 24 ساعة ونقل طاقم طبي بالكوستر" },
    ],
    faqs: {
      en: [
        { question: "Can hospital transport operate for day and night shifts?", answer: "Routes can be planned for rotating or overnight shifts, subject to the confirmed operating schedule and fleet availability. Share shift handovers and facility access details when requesting a quote." },
        { question: "Are drivers and fuel included in healthcare staff transport?", answer: "Yes. A company driver and fuel are included, as are GPS tracking and 24/7 dispatch support. Contract scope and any backup response terms are confirmed before service." },
        { question: "Can you transport staff between clinics and hospitals?", answer: "Multi-stop or inter-facility routes can be requested. Provide locations, schedules, passenger counts and access instructions so the operating plan can be reviewed." },
      ],
      ar: [
        { question: "هل يمكن تشغيل نقل المستشفى للورديات النهارية والليلية؟", answer: "يمكن تخطيط المسارات للورديات المتغيرة أو الليلية وفق الجدول المؤكد وتوفر الأسطول. أرسل مواعيد التسليم وتعليمات دخول المنشأة عند طلب العرض." },
        { question: "هل يشمل نقل الكوادر الصحية السائق والوقود؟", answer: "نعم، يشمل التشغيل سائقاً من الشركة والوقود وتتبع GPS ودعم الإرسال على مدار الساعة. تؤكد تفاصيل العقد وشروط الاستجابة الاحتياطية قبل بدء الخدمة." },
        { question: "هل يمكن نقل الموظفين بين العيادات والمستشفيات؟", answer: "يمكن طلب مسارات متعددة المحطات أو بين المنشآت. أرسل المواقع والجداول والأعداد وتعليمات الدخول لمراجعة خطة التشغيل." },
      ],
    },
  },
  "hajj-umrah-bus-transport": {
    name: { en: "Hajj and Umrah bus transport", ar: "نقل الحجاج والمعتمرين بالحافلات" },
    title: { en: "Hajj and Umrah Group Bus Transport in Saudi Arabia", ar: "نقل مجموعات الحج والعمرة بالحافلات في السعودية مكة والمدينة" },
    description: {
      en: "Riyadh & KSA Hajj Umrah bus rental: 2019–2026 fleet, GPS, driver, fuel, backup SLA, 24/7 dispatch. Request a tailored route quote today from our team.",
      ar: "باصات الحج والعمرة بالرياض والسعودية: حافلات 2019–2026، تتبع GPS، سائق ووقود، مركبة احتياطية ودعم على مدار الساعة. اطلب عرضاً مخصصاً لمسارك اليوم من فريقنا.",
    },
    keywords: {
      en: ["umrah bus rental saudi arabia", "makkah madinah group bus charter", "umrah bus service from riyadh", "hajj pilgrim coaster transport", "jeddah to makkah group bus rental"],
      ar: ["باصات vip للعمرة", "تأجير باصات عمرة من الرياض", "نقل معتمرين مكة والمدينة", "تأجير باص كوستر للعمرة", "حافلات سياحة دينية وحج وعمرة"],
    },
    heading: { en: "Group bus transport for Hajj and Umrah journeys", ar: "نقل المجموعات لرحلات الحج والعمرة" },
    summary: {
      en: "Target Transport arranges group buses and Coasters for Hajj, Umrah and religious tourism journeys between Riyadh, Jeddah, Makkah and Madinah. Share the itinerary, travel dates, group size, luggage needs and stop schedule to select a suitable vehicle. Company drivers, fuel, GPS tracking and 24/7 dispatch are included; route availability, permits and journey terms are confirmed for the requested dates.",
      ar: "ترتب تارجت ترانسبورت حافلات وكوستر للمجموعات في رحلات الحج والعمرة والسياحة الدينية بين الرياض وجدة ومكة والمدينة. شارك خط السير وتواريخ السفر وحجم المجموعة والأمتعة ومحطات التوقف لاختيار مركبة مناسبة. يشمل التشغيل سائقين من الشركة ووقوداً وتتبع GPS ودعم الإرسال على مدار الساعة، وتؤكد المسارات والتصاريح وشروط الرحلة للتواريخ المطلوبة.",
    },
    challenge: {
      en: "Pilgrim journeys coordinate intercity legs, group meeting points, luggage and time-sensitive transfers around busy travel periods. Planning uses the full itinerary and passenger count, with route access, any required permits and vehicle availability confirmed before departure.",
      ar: "تنسق رحلات الحجاج والمعتمرين بين المدن ونقاط تجمع المجموعات والأمتعة والتنقلات المحددة بالوقت خلال مواسم الازدحام. تعتمد الخطة على خط السير الكامل وعدد الركاب، مع تأكيد دخول المسارات وأي تصاريح لازمة وتوفر المركبة قبل الانطلاق.",
    },
    imageAlts: [
      { en: "Umrah bus rental in Saudi Arabia for Makkah and Madinah group journeys", ar: "تأجير باصات عمرة لنقل المعتمرين بين مكة والمدينة في السعودية" },
      { en: "Hajj pilgrim Coaster transport and group bus charter from Riyadh to Makkah", ar: "تأجير باص كوستر للعمرة ونقل الحجاج من الرياض إلى مكة" },
    ],
    faqs: {
      en: [
        { question: "Can you arrange group buses between Riyadh, Makkah and Madinah?", answer: "You can request intercity charter transport for these routes. Provide travel dates, itinerary, passenger count, luggage requirements and stops to confirm vehicle and route availability." },
        { question: "What bus sizes can be requested for Umrah groups?", answer: "Options include 22-seat and 30-seat Coasters and 51-seat Higer buses, subject to availability and suitability for the itinerary and group size." },
        { question: "Are seasonal access and permit requirements included?", answer: "The required route access and permits depend on the date and applicable rules. Share your itinerary early so requirements, availability and contract terms can be checked." },
      ],
      ar: [
        { question: "هل ترتبون حافلات للمجموعات بين الرياض ومكة والمدينة؟", answer: "يمكن طلب النقل بين المدن لهذه المسارات. أرسل التواريخ وخط السير وعدد الركاب والأمتعة والمحطات لتأكيد المركبة وتوفر المسار." },
        { question: "ما سعات الحافلات المتاحة لمجموعات العمرة؟", answer: "تشمل الخيارات كوستر 22 و30 راكباً وحافلات هايجر 51 راكباً، حسب التوفر وملاءمة خط السير وحجم المجموعة." },
        { question: "هل تشمل الخدمة متطلبات التصاريح والدخول الموسمية؟", answer: "تختلف متطلبات المسارات والتصاريح بحسب التاريخ والأنظمة المعمول بها. أرسل خط السير مبكراً للتحقق من المتطلبات والتوفر وشروط العقد." },
      ],
    },
  },
  "events-exhibitions-vip-transport": {
    name: { en: "Events, exhibitions and VIP transport", ar: "نقل الفعاليات والمعارض وكبار الشخصيات" },
    title: { en: "Event Shuttle and VIP Transport for Riyadh Events KSA", ar: "نقل الفعاليات والمعارض وخدمات كبار الشخصيات بالرياض" },
    description: {
      en: "Riyadh & KSA event shuttle VIP transport: 2019–2026 fleet, GPS, driver, fuel, backup SLA, 24/7 dispatch. Request a tailored route quote today from our team.",
      ar: "نقل الفعاليات VIP بالرياض والسعودية: حافلات 2019–2026، تتبع GPS، سائق ووقود، مركبة احتياطية ودعم على مدار الساعة. اطلب عرضاً مخصصاً لمسارك اليوم من فريقنا.",
    },
    keywords: {
      en: ["event shuttle bus rental riyadh", "exhibition conference bus charter ksa", "vip gmc transfer riyadh", "hotel guest coaster transport", "riyadh season delegation bus rental"],
      ar: ["تأجير باصات معارض ومؤتمرات", "تأجير باصات vip أسعار", "سيارة جمس vip مع سائق الرياض", "فان مرسيدس مع سائق الرياض", "نقل ضيوف فنادق وفعاليات الرياض"],
    },
    heading: { en: "Event shuttles and VIP group transport in Riyadh", ar: "نقل الفعاليات والمجموعات وخدمات VIP في الرياض" },
    summary: {
      en: "Target Transport organizes event, exhibition, conference and hotel guest transport in Riyadh and across Saudi Arabia. Event teams provide venue access, session times, guest totals, VIP requirements and shuttle frequency to plan Coasters, buses or executive vehicles. Drivers, fuel, GPS tracking and 24/7 dispatch are included; schedules, vehicle availability, pickup instructions and service levels are confirmed with the event organizer.",
      ar: "تنظم تارجت ترانسبورت نقل الفعاليات والمعارض والمؤتمرات ونزلاء الفنادق في الرياض ومناطق المملكة. يمكن لفريق الفعالية تقديم مداخل الموقع ومواعيد الجلسات وأعداد الضيوف ومتطلبات كبار الشخصيات وتواتر الرحلات لتخطيط الكوستر أو الحافلات أو المركبات التنفيذية المتاحة. يشمل التشغيل السائقين والوقود وتتبع GPS ودعم الإرسال على مدار الساعة، وتؤكد الجداول والتوفر وتعليمات الاستقبال ومستوى الخدمة مع المنظم.",
    },
    challenge: {
      en: "Events need timed arrivals, venue-specific access and flexible service around changing programs and guest volumes. Shuttle frequency and vehicle sizes are planned against the run sheet, with VIP pickup locations and organizer instructions confirmed before service.",
      ar: "تحتاج الفعاليات إلى وصول في مواعيد محددة ومداخل خاصة بالموقع ومرونة مع تغير البرنامج وأعداد الضيوف. يخطط تواتر الرحلات وأحجام المركبات وفق جدول الفعالية، مع تأكيد مواقع استقبال VIP وتعليمات المنظم قبل الخدمة.",
    },
    imageAlts: [
      { en: "Event shuttle bus rental in Riyadh for exhibitions and conferences", ar: "تأجير باصات معارض ومؤتمرات لنقل الفعاليات في الرياض" },
      { en: "VIP GMC and hotel guest Coaster transport for Riyadh events", ar: "سيارة جمس VIP مع سائق ونقل ضيوف فنادق وفعاليات الرياض" },
    ],
    faqs: {
      en: [
        { question: "Can you provide shuttle buses for a Riyadh exhibition or conference?", answer: "Yes. Share the event venue, program, guest count, shuttle frequency, pickup points and service dates so fleet availability and an operating plan can be confirmed." },
        { question: "Can you arrange VIP GMC or executive guest transfers?", answer: "VIP and executive transport can be requested, subject to vehicle availability. Include passenger numbers, pickup locations, timing and any specific vehicle requirements in your quote request." },
        { question: "Can hotel transfers and event shuttles run together?", answer: "A combined schedule can be requested for hotels, venues and other event locations. The organizer should provide the guest itinerary and access instructions for review." },
      ],
      ar: [
        { question: "هل توفرون باصات لمعرض أو مؤتمر في الرياض؟", answer: "نعم، أرسل موقع الفعالية والبرنامج وعدد الضيوف وتواتر الرحلات ونقاط التجمع والتواريخ لتأكيد التوفر وخطة التشغيل." },
        { question: "هل يمكن ترتيب تنقلات VIP بسيارة جمس أو مركبة تنفيذية؟", answer: "يمكن طلب نقل كبار الشخصيات والتنفيذيين حسب توفر المركبة. أضف أعداد الركاب ومواقع الاستقبال والتوقيت ومتطلبات المركبة في الطلب." },
        { question: "هل يمكن تنسيق نقل الفنادق مع حافلات الفعالية؟", answer: "يمكن طلب جدول موحد للفنادق والمواقع الأخرى. على المنظم إرسال خط سير الضيوف وتعليمات الدخول لمراجعته." },
      ],
    },
  },
  "manpower-agency-bus-leasing": {
    name: { en: "Manpower agency bus leasing", ar: "تأجير الحافلات لوكالات القوى العاملة" },
    title: { en: "Manpower Agency Bus Leasing and Staff Shuttles KSA", ar: "تأجير حافلات وكالات القوى العاملة ونقل العمالة في المملكة" },
    description: {
      en: "Riyadh & KSA manpower bus leasing: 2019–2026 fleet, GPS, driver, fuel, backup SLA, 24/7 dispatch. Request a tailored route quote today from our team.",
      ar: "نقل عمالة الشركات بالرياض والسعودية: حافلات 2019–2026، تتبع GPS، سائق ووقود، مركبة احتياطية ودعم على مدار الساعة. اطلب عرضاً مخصصاً لمسارك اليوم من فريقنا.",
    },
    keywords: {
      en: ["manpower agency bus rental saudi arabia", "recruitment company staff shuttle", "scalable monthly coaster lease ksa", "hr labor transport contract riyadh", "worker fleet leasing saudi"],
      ar: ["تأجير باصات شركات الموارد البشرية", "نقل عمالة شركات الاستقدام", "عقود باصات شهرية لشركات القوى العاملة", "ايجار باصات عمالة بالرياض", "تأجير حافلات شركات التشغيل"],
    },
    heading: { en: "Scalable bus leasing for manpower providers", ar: "تأجير حافلات مرن لشركات القوى العاملة" },
    summary: {
      en: "Target Transport helps manpower, recruitment and HR providers plan staff transport across Riyadh and Saudi Arabia. Agencies can submit workforce locations, client sites, contract duration, shift patterns and monthly passenger changes to scale 22-seat, 30-seat or 51-seat vehicles. Company drivers, fuel, GPS tracking and 24/7 dispatch are included; fleet counts, substitutions and backup response terms are confirmed for each agreement.",
      ar: "تساعد تارجت ترانسبورت شركات القوى العاملة والاستقدام والموارد البشرية على تخطيط نقل الموظفين في الرياض ومناطق السعودية. يمكن للوكالات إرسال مواقع العاملين ومواقع العملاء ومدة العقد والورديات وتغير الأعداد شهرياً لتحديد مركبات 22 أو 30 أو 51 راكباً. يشمل التشغيل السائقين والوقود وتتبع GPS ودعم الإرسال على مدار الساعة، وتؤكد أعداد الأسطول والاستبدال والاستجابة الاحتياطية في الاتفاق.",
    },
    challenge: {
      en: "Manpower contracts can shift in headcount, client locations and work schedules, requiring transport capacity to adapt without losing route clarity. Share forecast volumes and change windows so fleet quantities, routing and contract adjustment terms can be agreed.",
      ar: "قد تتغير عقود القوى العاملة في الأعداد ومواقع العملاء وجداول الدوام، ما يتطلب تكييف السعة مع وضوح المسار. شارك توقعات الأعداد ومواعيد التغيير للاتفاق على حجم الأسطول والمسارات وآلية تعديل العقد.",
    },
    imageAlts: [
      { en: "Manpower agency bus rental in Saudi Arabia for recruitment company staff", ar: "تأجير باصات شركات الموارد البشرية ونقل عمالة شركات الاستقدام" },
      { en: "Scalable monthly Coaster lease and HR labor transport contract in Riyadh", ar: "عقود باصات شهرية لشركات القوى العاملة وتأجير حافلات التشغيل" },
    ],
    faqs: {
      en: [
        { question: "Can the leased fleet scale as worker numbers change?", answer: "Fleet changes can be discussed through the contract according to availability and agreed notice periods. Include headcount forecasts and client-site locations in the request." },
        { question: "Can buses serve different client locations and shifts?", answer: "Routes may be planned for multiple destinations and shifts. Share site locations, rosters, pickup areas and expected passenger volumes for review." },
        { question: "What is included in monthly manpower bus leasing?", answer: "A company driver, fuel, GPS tracking and 24/7 dispatch are included. Fleet quantities, replacement provisions, pricing and notice terms are finalized in the agreement." },
      ],
      ar: [
        { question: "هل يمكن زيادة أو خفض الأسطول عند تغير عدد العمال؟", answer: "يمكن مناقشة تعديل الأسطول في العقد حسب التوفر ومهلة الإشعار المتفق عليها. أضف توقعات الأعداد ومواقع العملاء إلى الطلب." },
        { question: "هل تخدم الحافلات مواقع عمل وورديات متعددة؟", answer: "يمكن تخطيط المسارات لوجهات وورديات متعددة. أرسل المواقع والجداول ونقاط التجمع وأعداد الركاب المتوقعة للمراجعة." },
        { question: "ماذا يشمل تأجير حافلات القوى العاملة شهرياً؟", answer: "يشمل التشغيل سائقاً من الشركة والوقود وتتبع GPS ودعم الإرسال على مدار الساعة. تثبت أعداد الأسطول والاستبدال والسعر ومهلة الإشعار في الاتفاق." },
      ],
    },
  },
  "airport-crew-shuttle-riyadh": {
    name: { en: "Airport crew shuttle in Riyadh", ar: "نقل أطقم الطيران في الرياض" },
    title: { en: "Riyadh Airport Crew Shuttle and Aviation Transport", ar: "نقل أطقم الطيران وخدمات مطار الرياض على مدار الساعة" },
    description: {
      en: "Riyadh & KSA airport crew shuttle: 2019–2026 fleet, GPS, driver, fuel, backup SLA, 24/7 dispatch. Request a tailored route quote today from our team.",
      ar: "نقل طاقم المطار بالرياض والسعودية: حافلات 2019–2026، تتبع GPS، سائق ووقود، مركبة احتياطية ودعم على مدار الساعة. اطلب عرضاً مخصصاً لمسارك اليوم من فريقنا.",
    },
    keywords: {
      en: ["airport crew shuttle riyadh ruh", "airline cabin crew bus transport ksa", "king khalid airport staff transfer", "24/7 aviation ground crew coaster", "jeddah dammam airport crew bus"],
      ar: ["نقل طاقم طيران مطار الملك خالد", "توصيل موظفي المطارات الرياض", "باصات نقل طواقم جوية 24 ساعة", "عقود نقل خدمات ارضية مطار الرياض", "نقل طاقم ضيافة مطارات السعودية"],
    },
    heading: { en: "Airport crew shuttles aligned with flight operations", ar: "نقل أطقم المطارات بما يلائم جداول الرحلات" },
    summary: {
      en: "Target Transport arranges shuttle services for airline cabin crews, airport employees and ground operations teams at King Khalid International Airport and Saudi airports. Share terminal pickup points, shift rosters, flight-linked timings, passenger counts and access requirements to plan Coasters or buses. Drivers, fuel, GPS tracking and 24/7 dispatch are included; airport access, routes and operating availability are confirmed before service.",
      ar: "ترتب تارجت ترانسبورت خدمات نقل مجدولة لأطقم الضيافة الجوية وموظفي المطارات وفرق العمليات الأرضية في مطار الملك خالد الدولي ومطارات السعودية. شارك نقاط الاستقبال بالمحطات وجداول الورديات ومواعيد الرحلات وأعداد الركاب ومتطلبات الدخول لتخطيط الكوستر أو الحافلات. يشمل التشغيل سائقين من الشركة ووقوداً وتتبع GPS ودعم الإرسال على مدار الساعة، وتؤكد تصاريح المطار والمسارات والتوفر قبل الخدمة.",
    },
    challenge: {
      en: "Aviation schedules change with flight operations and include early, late and overnight staff movements between terminals, facilities and pickup points. Route planning uses roster and access details, with dispatch timing and airport operating requirements confirmed in advance.",
      ar: "تتغير جداول الطيران مع حركة الرحلات وتشمل تنقلات مبكرة ومتأخرة وليلية بين المحطات والمنشآت ونقاط التجمع. يعتمد تخطيط المسار على الورديات ومتطلبات الدخول، مع تأكيد مواعيد الإرسال وشروط تشغيل المطار مسبقاً.",
    },
    imageAlts: [
      { en: "Riyadh RUH airport crew shuttle for airline cabin and ground staff", ar: "نقل طاقم طيران مطار الملك خالد وموظفي العمليات الأرضية" },
      { en: "24/7 aviation staff Coaster transfer for King Khalid Airport in Riyadh", ar: "باصات نقل طواقم جوية 24 ساعة وتوصيل موظفي المطارات بالرياض" },
    ],
    faqs: {
      en: [
        { question: "Can crew shuttles operate around the clock at RUH?", answer: "You can request day, night and 24/7 coverage based on roster requirements. Dispatch confirms the schedule, airport access arrangements and fleet availability for the proposed service." },
        { question: "Can the service transport both cabin crew and ground staff?", answer: "Yes, requests can include cabin crew, airport employees and ground operations staff. Provide terminals, staff totals, shift times and pickup locations for route planning." },
        { question: "Do you provide airport transfers outside Riyadh?", answer: "Airport staff transport can be requested in other Saudi cities, including Jeddah and Dammam, subject to route and fleet availability confirmation." },
      ],
      ar: [
        { question: "هل تعمل حافلات الأطقم على مدار الساعة في مطار RUH؟", answer: "يمكن طلب تغطية نهارية أو ليلية أو على مدار الساعة وفق الورديات. يؤكد فريق الإرسال الجدول وترتيبات دخول المطار وتوفر الأسطول." },
        { question: "هل تنقل الخدمة أطقم الضيافة والعمليات الأرضية؟", answer: "نعم، يمكن أن يشمل الطلب أطقم الضيافة الجوية وموظفي المطار والعمليات الأرضية. أرسل المحطات والأعداد والورديات ومواقع الاستقبال لتخطيط المسار." },
        { question: "هل توفرون نقل أطقم المطارات خارج الرياض؟", answer: "يمكن طلب نقل موظفي المطارات في مدن سعودية أخرى، بما فيها جدة والدمام، مع تأكيد المسار وتوفر الأسطول." },
      ],
    },
  },
  "oil-gas-contractors-transport": {
    name: { en: "Oil, gas and energy contractor transport", ar: "نقل مقاولي النفط والغاز والطاقة" },
    title: { en: "Oil and Gas Contractor Bus Transport in Saudi Arabia", ar: "نقل مقاولي النفط والغاز والطاقة للشركات في السعودية" },
    description: {
      en: "Riyadh & KSA oil gas contractor transport: 2019–2026 fleet, GPS, driver, fuel, backup SLA, 24/7 dispatch. Request a tailored route quote today from our team.",
      ar: "نقل مقاولي الطاقة بالرياض والسعودية: حافلات 2019–2026، تتبع GPS، سائق ووقود، مركبة احتياطية ودعم على مدار الساعة. اطلب عرضاً مخصصاً لمسارك اليوم من فريقنا.",
    },
    keywords: {
      en: ["oil gas contractor bus rental ksa", "energy mining staff transport saudi", "hse compliant bus lease jubail dhahran", "2019-2026 safety fleet charter ksa", "energy contractor coaster rental"],
      ar: ["نقل عمال شركات النفط والغاز", "تأجير باصات مقاولين الجبيل والظهران", "حافلات مطابقة لمعايير السلامة والطاقة", "نقل موظفين شركات التعدين والطاقة", "عقود باصات قطاع الطاقة السعودية"],
    },
    heading: { en: "Energy contractor transport with safety planning", ar: "نقل مقاولي الطاقة وفق متطلبات السلامة" },
    summary: {
      en: "Target Transport plans contractor buses for oil, gas, mining and energy operations in Saudi Arabia, including Jubail and Dhahran. Share site access rules, HSE requirements, shift schedules, passenger totals and route details to scope 22-, 30- or 51-seat vehicles. Driver, fuel, GPS tracking and 24/7 dispatch are included; vehicle suitability, compliance documents and backup service levels are confirmed before deployment.",
      ar: "تخطط تارجت ترانسبورت لنقل موظفي ومقاولي النفط والغاز والتعدين والطاقة في السعودية، بما فيها المسارات قرب الجبيل والظهران. شارك قواعد دخول الموقع ومتطلبات الصحة والسلامة والبيئة والورديات وأعداد الركاب وتفاصيل المسار لتحديد مركبات 22 أو 30 أو 51 راكباً. يشمل التشغيل السائق والوقود وتتبع GPS ودعم الإرسال على مدار الساعة، وتؤكد ملاءمة المركبة ووثائق الامتثال ومستوى الخدمة الاحتياطية قبل التشغيل.",
    },
    challenge: {
      en: "Energy and mining sites may require controlled access, safety documentation, fixed shift handovers and long-distance routes. Operating requirements are reviewed with the contractor so vehicle suitability, driver instructions, route access and service response terms are documented before deployment.",
      ar: "قد تتطلب مواقع الطاقة والتعدين دخولاً منظماً ووثائق سلامة وتسليم ورديات ثابتاً ومسارات طويلة. تتم مراجعة المتطلبات مع المقاول لتوثيق ملاءمة المركبة وتعليمات السائق ودخول المسار وشروط الاستجابة قبل التشغيل.",
    },
    imageAlts: [
      { en: "Oil and gas contractor bus rental in KSA for energy and mining staff transport", ar: "نقل عمال شركات النفط والغاز وموظفي التعدين والطاقة في السعودية" },
      { en: "Safety-focused 2019–2026 bus lease for Jubail and Dhahran contractors", ar: "تأجير باصات مقاولين الجبيل والظهران وفق معايير السلامة والطاقة" },
    ],
    faqs: {
      en: [
        { question: "Can buses serve oil, gas and mining contractor sites?", answer: "Transport can be requested for energy and mining locations across KSA. Submit site access rules, route details, shift schedules and passenger totals to confirm coverage and fleet availability." },
        { question: "Can you review HSE and site entry requirements?", answer: "Yes. Share the contractor's applicable HSE criteria and access documentation requirements so vehicle suitability and supporting documents can be reviewed before deployment." },
        { question: "Are backup vehicle response terms guaranteed?", answer: "Backup response and service levels depend on the route and contract scope. They are reviewed with the contractor and documented in the agreement before the service begins." },
      ],
      ar: [
        { question: "هل تخدم الحافلات مواقع مقاولي النفط والغاز والتعدين؟", answer: "يمكن طلب النقل لمواقع الطاقة والتعدين في المملكة. أرسل قواعد الدخول والمسارات والورديات والأعداد لتأكيد التغطية وتوفر الأسطول." },
        { question: "هل تراجعون متطلبات الصحة والسلامة ودخول الموقع؟", answer: "نعم، شارك معايير الصحة والسلامة والبيئة ومتطلبات وثائق الدخول لدى المقاول لمراجعة ملاءمة المركبة والمستندات قبل التشغيل." },
        { question: "هل تضمنون زمن استجابة المركبة الاحتياطية؟", answer: "تعتمد الاستجابة الاحتياطية ومستوى الخدمة على المسار ونطاق العقد. تتم مراجعتها مع المقاول وتوثيقها في الاتفاق قبل بدء الخدمة." },
      ],
    },
  },
};

export function isIndustryServiceSlug(value: string): value is IndustryServiceSlug {
  return industryServiceSlugs.some((slug) => slug === value);
}

export function getIndustryService(slug: IndustryServiceSlug) {
  return industryServices[slug];
}
