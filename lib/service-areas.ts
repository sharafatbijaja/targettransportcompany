import type { Locale } from "@/lib/content";
import type { IndustryServiceSlug } from "@/lib/industry-services";

type Localized = Record<Locale, string>;
type LocalizedList = Record<Locale, string[]>;
type RegionKey = "central" | "western" | "eastern" | "northern" | "southern";

export type ServiceCity = {
  slug: string;
  name: Localized;
  seoName: Localized;
  region: RegionKey;
  images: string[];
  keywords: LocalizedList;
  districts: LocalizedList;
  industrialHubs: LocalizedList;
  corridors: LocalizedList;
  descriptionArea: Localized;
  serviceSlugs: IndustryServiceSlug[];
};

export const serviceAreaRegions: {
  key: RegionKey;
  name: Localized;
}[] = [
  { key: "central", name: { en: "Central Saudi Arabia", ar: "وسط المملكة" } },
  { key: "western", name: { en: "Western Saudi Arabia", ar: "غرب المملكة" } },
  { key: "eastern", name: { en: "Eastern Saudi Arabia", ar: "شرق المملكة" } },
  { key: "northern", name: { en: "Northern Saudi Arabia", ar: "شمال المملكة" } },
  { key: "southern", name: { en: "Southern Saudi Arabia", ar: "جنوب المملكة" } },
];

export const serviceCities: ServiceCity[] = [
  {
    slug: "riyadh",
    name: { en: "Riyadh", ar: "الرياض" },
    seoName: { en: "Riyadh", ar: "الرياض" },
    region: "central",
    images: ["/images/images-of-location/Riyadh.webp", "/images/images-of-location/riyadh v2.webp"],
    keywords: {
      en: ["bus rental Riyadh", "Coaster rental Riyadh", "staff transport Riyadh"],
      ar: ["تأجير باصات الرياض", "حافلات الرياض", "نقل موظفين الرياض", "باص الرياض"],
    },
    districts: {
      en: ["Utaiqah dispatch hub", "KAFD and Olaya offices", "Diriyah and Qiddiya project access"],
      ar: ["مركز الإرسال في العتيقة", "مكاتب مركز الملك عبدالله المالي والعليا", "مواقع الدرعية والقدية"],
    },
    industrialHubs: {
      en: ["MODON Riyadh 1, 2 and 3", "Riyadh industrial and logistics districts"],
      ar: ["مدن الرياض الأولى والثانية والثالثة", "المناطق الصناعية واللوجستية بالرياض"],
    },
    corridors: {
      en: ["King Khalid International Airport (RUH)", "Riyadh–Qiddiya and Riyadh–Diriyah routes"],
      ar: ["مطار الملك خالد الدولي", "مسارات الرياض–القدية والرياض–الدرعية"],
    },
    descriptionArea: { en: "KAFD and MODON", ar: "مركز الملك عبدالله المالي ومدن" },
    serviceSlugs: ["corporate-staff-transportation", "industrial-factory-transport-modon", "construction-mega-projects-transport"],
  },
  {
    slug: "dammam",
    name: { en: "Dammam", ar: "الدمام" },
    seoName: { en: "Dammam", ar: "الدمام" },
    region: "eastern",
    images: ["/images/images-of-location/Dammam.webp", "/images/images-of-location/dammam v2.webp"],
    keywords: {
      en: ["bus rental Dammam", "Coaster bus rental Dammam", "Dammam to Riyadh bus"],
      ar: ["تأجير باصات الدمام", "نقل موظفين الدمام", "ايجار كوستر الدمام"],
    },
    districts: {
      en: ["Dammam business and residential districts", "Dammam 1, 2 and 3 industrial areas"],
      ar: ["أحياء ومناطق الأعمال في الدمام", "المناطق الصناعية بالدمام الأولى والثانية والثالثة"],
    },
    industrialHubs: {
      en: ["MODON Dammam 1, 2 and 3", "King Abdulaziz Port logistics zone"],
      ar: ["مدن الدمام الأولى والثانية والثالثة", "منطقة الخدمات اللوجستية بميناء الملك عبدالعزيز"],
    },
    corridors: {
      en: ["King Fahd International Airport (DMM)", "Dammam–Riyadh and Dammam–Jubail routes"],
      ar: ["مطار الملك فهد الدولي", "مسارات الدمام–الرياض والدمام–الجبيل"],
    },
    descriptionArea: { en: "MODON Dammam and King Abdulaziz Port", ar: "مدن الدمام وميناء الملك عبدالعزيز" },
    serviceSlugs: ["industrial-factory-transport-modon", "corporate-staff-transportation", "oil-gas-contractors-transport"],
  },
  {
    slug: "jeddah",
    name: { en: "Jeddah", ar: "جدة" },
    seoName: { en: "Jeddah", ar: "جدة" },
    region: "western",
    images: ["/images/images-of-location/Jeddah.webp", "/images/images-of-location/jeddah v2.webp", "/images/images-of-location/Jeddah 2.webp"],
    keywords: {
      en: ["bus rental Jeddah", "Coaster rental Jeddah", "Jeddah to Makkah group bus"],
      ar: ["حافلات جدة", "تأجير باصات جدة", "ايجار كوستر جدة"],
    },
    districts: {
      en: ["Obhur and North Jeddah", "South Jeddah commercial and industrial districts"],
      ar: ["أبحر وشمال جدة", "المناطق التجارية والصناعية جنوب جدة"],
    },
    industrialHubs: {
      en: ["Jeddah 1st and 2nd Industrial Cities", "Jeddah Islamic Port logistics area"],
      ar: ["المدينتان الصناعيتان الأولى والثانية بجدة", "منطقة الخدمات اللوجستية بميناء جدة الإسلامي"],
    },
    corridors: {
      en: ["King Abdulaziz International Airport (JED)", "Jeddah–Makkah and Jeddah–Rabigh routes"],
      ar: ["مطار الملك عبدالعزيز الدولي", "مسارات جدة–مكة وجدة–رابغ"],
    },
    descriptionArea: { en: "Obhur and Jeddah Industrial Cities", ar: "أبحر والمدن الصناعية بجدة" },
    serviceSlugs: ["corporate-staff-transportation", "industrial-factory-transport-modon", "hajj-umrah-bus-transport"],
  },
  {
    slug: "makkah",
    name: { en: "Makkah", ar: "مكة المكرمة" },
    seoName: { en: "Makkah", ar: "مكة" },
    region: "western",
    images: ["/images/images-of-location/makkah.webp", "/images/images-of-location/makkah v2.webp"],
    keywords: {
      en: ["Makkah bus rental", "Umrah group Coaster Makkah", "Makkah to Madinah bus"],
      ar: ["تأجير باصات مكة", "نقل معتمرين مكة والمدينة", "باصات كوستر مكة"],
    },
    districts: {
      en: ["Aziziyah and Kudai", "Central Haram and pilgrim hotel zones"],
      ar: ["العزيزية والكعكية", "المنطقة المركزية ومناطق فنادق المعتمرين"],
    },
    industrialHubs: {
      en: ["Makkah industrial and service districts", "Pilgrim accommodation and catering clusters"],
      ar: ["المناطق الصناعية والخدمية بمكة", "مراكز إسكان وخدمات ضيوف الرحمن"],
    },
    corridors: {
      en: ["Haram-area access and designated shuttle corridors", "Makkah–Jeddah and Makkah–Madinah routes"],
      ar: ["ممرات الوصول إلى الحرم ومسارات الحافلات المحددة", "مسارات مكة–جدة ومكة–المدينة"],
    },
    descriptionArea: { en: "Aziziyah and Haram hotel zones", ar: "العزيزية ومناطق فنادق الحرم" },
    serviceSlugs: ["hajj-umrah-bus-transport", "events-exhibitions-vip-transport", "corporate-staff-transportation"],
  },
  {
    slug: "madinah",
    name: { en: "Madinah", ar: "المدينة المنورة" },
    seoName: { en: "Madinah", ar: "المدينة" },
    region: "western",
    images: ["/images/images-of-location/Madinah.webp", "/images/images-of-location/madinah v2.webp"],
    keywords: {
      en: ["Madinah bus rental", "pilgrim shuttle Madinah", "Madinah to Riyadh group bus"],
      ar: ["حافلات المدينة", "تأجير باصات المدينة المنورة", "نقل زوار المدينة المنورة"],
    },
    districts: {
      en: ["Central Haram and hotel zone", "Quba and visitor accommodation districts"],
      ar: ["المنطقة المركزية والحرم النبوي", "قباء ومناطق إسكان الزوار"],
    },
    industrialHubs: {
      en: ["Madinah Industrial City", "Date, food processing and logistics facilities"],
      ar: ["المدينة الصناعية بالمدينة المنورة", "مرافق التمور والصناعات الغذائية والخدمات اللوجستية"],
    },
    corridors: {
      en: ["Prince Mohammad bin Abdulaziz Airport (MED)", "Quba, Miqat Dhul Hulayfah and Madinah–Riyadh routes"],
      ar: ["مطار الأمير محمد بن عبدالعزيز", "مسارات قباء وميقات ذي الحليفة والمدينة–الرياض"],
    },
    descriptionArea: { en: "Central Haram and Quba", ar: "المنطقة المركزية وقباء" },
    serviceSlugs: ["hajj-umrah-bus-transport", "corporate-staff-transportation", "events-exhibitions-vip-transport"],
  },
  {
    slug: "taif",
    name: { en: "Taif", ar: "الطائف" },
    seoName: { en: "Taif", ar: "الطائف" },
    region: "western",
    images: ["/images/images-of-location/Taif.webp", "/images/images-of-location/taif v2.webp"],
    keywords: {
      en: ["bus rental Taif", "Taif tourist Coaster rental", "Makkah to Taif group bus"],
      ar: ["تأجير باصات الطائف", "ايجار كوستر الطائف", "نقل سياحي الطائف"],
    },
    districts: {
      en: ["Central Taif and Taif University", "Al Hada and Al Shafa visitor routes"],
      ar: ["وسط الطائف وجامعة الطائف", "مسارات الزوار في الهدا والشفا"],
    },
    industrialHubs: {
      en: ["Taif Industrial City", "Taif Airport and local service facilities"],
      ar: ["المدينة الصناعية بالطائف", "مطار الطائف ومرافق الخدمات المحلية"],
    },
    corridors: {
      en: ["Al Hada mountain road and Makkah–Taif corridor", "Miqat Qarn al-Manazil access"],
      ar: ["طريق الهدا الجبلي ومسار مكة–الطائف", "مسار ميقات قرن المنازل"],
    },
    descriptionArea: { en: "Al Hada and Taif University", ar: "الهدا وجامعة الطائف" },
    serviceSlugs: ["events-exhibitions-vip-transport", "hajj-umrah-bus-transport", "corporate-staff-transportation"],
  },
  {
    slug: "tabuk",
    name: { en: "Tabuk", ar: "تبوك" },
    seoName: { en: "Tabuk", ar: "تبوك" },
    region: "northern",
    images: ["/images/images-of-location/tabuk.webp", "/images/images-of-location/tabuk v2.webp"],
    keywords: {
      en: ["bus rental Tabuk", "Tabuk contractor staff transport", "Tabuk to NEOM shuttle"],
      ar: ["تأجير باصات تبوك", "نقل موظفين ومقاولين تبوك", "باصات تبوك نيوم"],
    },
    districts: {
      en: ["Tabuk city business districts", "Contractor accommodation and project staging areas"],
      ar: ["مناطق الأعمال في مدينة تبوك", "مساكن المقاولين ومناطق تجهيز المشاريع"],
    },
    industrialHubs: {
      en: ["Tabuk Industrial City", "Red Sea and NEOM project logistics corridor"],
      ar: ["المدينة الصناعية بتبوك", "ممر الخدمات اللوجستية لمشاريع البحر الأحمر ونيوم"],
    },
    corridors: {
      en: ["Tabuk Regional Airport (TUU)", "Tabuk–NEOM and Red Sea project routes"],
      ar: ["مطار الأمير سلطان بن عبدالعزيز الإقليمي", "مسارات تبوك–نيوم ومشاريع البحر الأحمر"],
    },
    descriptionArea: { en: "TUU Airport and NEOM logistics corridor", ar: "مطار تبوك وممر نيوم اللوجستي" },
    serviceSlugs: ["construction-mega-projects-transport", "corporate-staff-transportation", "airport-crew-shuttle-riyadh"],
  },
  {
    slug: "hafar-al-batin",
    name: { en: "Hafar Al Batin", ar: "حفر الباطن" },
    seoName: { en: "Hafar Al Batin", ar: "حفر الباطن" },
    region: "eastern",
    images: ["/images/images-of-location/hafar-al-batin.webp", "/images/images-of-location/hafar v2.webp"],
    keywords: {
      en: ["bus rental Hafar Al Batin", "staff Coaster Hafar Al Batin"],
      ar: ["تأجير باصات حفر الباطن", "نقل موظفين حفر الباطن"],
    },
    districts: {
      en: ["Hafar Al Batin city and contractor accommodation", "Northern workforce camps and service areas"],
      ar: ["مدينة حفر الباطن ومساكن المقاولين", "مخيمات العمال ومناطق الخدمات شمالاً"],
    },
    industrialHubs: {
      en: ["Hafar Al Batin industrial and logistics sites", "King Khalid Military City contractor corridor"],
      ar: ["المواقع الصناعية واللوجستية بحفر الباطن", "ممر المقاولين بمدينة الملك خالد العسكرية"],
    },
    corridors: {
      en: ["King Khalid Military City (KKMC) access", "Hafar Al Batin–Dammam and northern border routes"],
      ar: ["طرق الوصول إلى مدينة الملك خالد العسكرية", "مسارات حفر الباطن–الدمام والمناطق الشمالية"],
    },
    descriptionArea: { en: "KKMC contractor corridor", ar: "ممر المقاولين بمدينة الملك خالد العسكرية" },
    serviceSlugs: ["construction-mega-projects-transport", "corporate-staff-transportation", "industrial-factory-transport-modon"],
  },
  {
    slug: "abha",
    name: { en: "Abha", ar: "أبها" },
    seoName: { en: "Abha", ar: "أبها" },
    region: "southern",
    images: ["/images/images-of-location/abha.webp", "/images/images-of-location/abha v2.webp"],
    keywords: {
      en: ["bus rental Abha", "Asir tourist Coaster rental", "Abha staff shuttle"],
      ar: ["تأجير باصات أبها", "نقل سياحي وموظفين أبها عسير"],
    },
    districts: {
      en: ["Abha city and King Khalid University", "Soudah and Asir tourism destinations"],
      ar: ["مدينة أبها وجامعة الملك خالد", "السودة والوجهات السياحية في عسير"],
    },
    industrialHubs: {
      en: ["Asir Industrial City", "Abha regional business and service districts"],
      ar: ["المدينة الصناعية بعسير", "مناطق الأعمال والخدمات الإقليمية بأبها"],
    },
    corridors: {
      en: ["Abha International Airport (AHB)", "Abha–Soudah and Abha–Khamis Mushait routes"],
      ar: ["مطار أبها الدولي", "مسارات أبها–السودة وأبها–خميس مشيط"],
    },
    descriptionArea: { en: "King Khalid University and Soudah", ar: "جامعة الملك خالد والسودة" },
    serviceSlugs: ["events-exhibitions-vip-transport", "corporate-staff-transportation", "construction-mega-projects-transport"],
  },
  {
    slug: "jubail",
    name: { en: "Jubail", ar: "الجبيل" },
    seoName: { en: "Jubail", ar: "الجبيل" },
    region: "eastern",
    images: ["/images/images-of-location/Jubail-Saudi.webp", "/images/images-of-location/jubail v2.webp"],
    keywords: {
      en: ["Jubail Industrial City bus rental", "Jubail contractor Coaster", "Dammam to Jubail bus"],
      ar: ["تأجير باصات الجبيل الصناعية", "نقل عمال شركات الجبيل", "باصات مقاولين الجبيل"],
    },
    districts: {
      en: ["Jubail Industrial City 1 and 2", "Jubail commercial center and contractor housing"],
      ar: ["الجبيل الصناعية الأولى والثانية", "وسط الجبيل التجاري ومساكن المقاولين"],
    },
    industrialHubs: {
      en: ["Royal Commission Jubail 1 and 2", "Petrochemical, refining and energy contractor sites"],
      ar: ["مدينتا الهيئة الملكية بالجبيل الأولى والثانية", "مواقع البتروكيماويات والتكرير ومقاولي الطاقة"],
    },
    corridors: {
      en: ["Jubail Commercial Port and King Fahd Industrial Port", "Dammam–Jubail industrial route"],
      ar: ["ميناء الجبيل التجاري وميناء الملك فهد الصناعي", "المسار الصناعي الدمام–الجبيل"],
    },
    descriptionArea: { en: "Royal Commission Jubail and petrochemical sites", ar: "الهيئة الملكية ومواقع البتروكيماويات بالجبيل" },
    serviceSlugs: ["industrial-factory-transport-modon", "oil-gas-contractors-transport", "corporate-staff-transportation"],
  },
  {
    slug: "al-khobar",
    name: { en: "Al Khobar", ar: "الخبر" },
    seoName: { en: "Al Khobar", ar: "الخبر" },
    region: "eastern",
    images: ["/images/images-of-location/Al Khobar.webp", "/images/images-of-location/khobar v2.webp"],
    keywords: {
      en: ["bus rental Al Khobar", "corporate shuttle Khobar", "Khobar Coaster rental"],
      ar: ["تأجير باصات الخبر", "نقل موظفين شركات الخبر", "ايجار كوستر الخبر"],
    },
    districts: {
      en: ["Corniche business towers", "Thuqbah and Al Aqrabiyah office districts"],
      ar: ["أبراج الأعمال على الكورنيش", "الثقبة والعقربية ومناطق المكاتب"],
    },
    industrialHubs: {
      en: ["Al Khobar commercial and business districts", "Dammam 1st Industrial City connections"],
      ar: ["المناطق التجارية ومراكز الأعمال بالخبر", "الاتصال بالمدينة الصناعية الأولى بالدمام"],
    },
    corridors: {
      en: ["King Fahd Causeway approach", "Al Khobar–Dhahran–Dammam corporate routes"],
      ar: ["مسار جسر الملك فهد", "مسارات الشركات الخبر–الظهران–الدمام"],
    },
    descriptionArea: { en: "Corniche towers and Thuqbah", ar: "أبراج الكورنيش والثقبة" },
    serviceSlugs: ["corporate-staff-transportation", "airport-crew-shuttle-riyadh", "oil-gas-contractors-transport"],
  },
  {
    slug: "yanbu",
    name: { en: "Yanbu", ar: "ينبع" },
    seoName: { en: "Yanbu", ar: "ينبع" },
    region: "western",
    images: ["/images/images-of-location/Yanbu.webp", "/images/images-of-location/yanbu v2.webp"],
    keywords: {
      en: ["Yanbu industrial bus rental", "MODON Yanbu worker transport", "Yanbu contractor Coaster"],
      ar: ["تأجير باصات ينبع الصناعية", "نقل عمال مصانع ينبع"],
    },
    districts: {
      en: ["Yanbu Al-Bahr and Royal Commission residential districts", "Industrial workforce accommodation"],
      ar: ["ينبع البحر وأحياء الهيئة الملكية", "مساكن العاملين في القطاع الصناعي"],
    },
    industrialHubs: {
      en: ["Royal Commission Yanbu Industrial City", "Refineries, petrochemical facilities and Red Sea industrial port"],
      ar: ["مدينة الهيئة الملكية بينبع الصناعية", "المصافي ومرافق البتروكيماويات والميناء الصناعي على البحر الأحمر"],
    },
    corridors: {
      en: ["Yanbu Airport (YNB)", "Yanbu–Madinah and coastal industrial routes"],
      ar: ["مطار ينبع", "مسارات ينبع–المدينة والطرق الصناعية الساحلية"],
    },
    descriptionArea: { en: "Royal Commission Yanbu and refineries", ar: "الهيئة الملكية والمصافي بينبع" },
    serviceSlugs: ["industrial-factory-transport-modon", "oil-gas-contractors-transport", "corporate-staff-transportation"],
  },
  {
    slug: "neom-sharma",
    name: { en: "NEOM Sharma", ar: "نيوم شرما" },
    seoName: { en: "NEOM Sharma", ar: "نيوم شرما" },
    region: "northern",
    images: ["/images/images-of-location/neom-sharma.webp", "/images/images-of-location/neom v2.webp"],
    keywords: {
      en: ["NEOM bus rental", "Sharma Oxagon contractor transport", "NEOM Coaster lease"],
      ar: ["تأجير باصات نيوم شرما", "نقل مهندسين ومقاولين مشاريع نيوم"],
    },
    districts: {
      en: ["Sharma and project staging locations", "The Line and Trojena contractor access routes"],
      ar: ["شرما ومناطق تجهيز المشاريع", "مسارات المقاولين إلى ذا لاين وتروجينا"],
    },
    industrialHubs: {
      en: ["Oxagon logistics and industrial operations", "NEOM project contractor and workforce compounds"],
      ar: ["العمليات الصناعية واللوجستية في أوكساغون", "مساكن المقاولين والعاملين بمشاريع نيوم"],
    },
    corridors: {
      en: ["Sharma and Sindalah marine logistics", "NEOM–Tabuk and Red Sea project routes"],
      ar: ["شرما والخدمات اللوجستية البحرية لجزيرة سندالة", "مسارات نيوم–تبوك ومشاريع البحر الأحمر"],
    },
    descriptionArea: { en: "Sharma and NEOM contractor logistics", ar: "شرما والخدمات اللوجستية لمقاولي نيوم" },
    serviceSlugs: ["construction-mega-projects-transport", "oil-gas-contractors-transport", "corporate-staff-transportation"],
  },
  {
    slug: "al-kharj",
    name: { en: "Al Kharj", ar: "الخرج" },
    seoName: { en: "Al Kharj", ar: "الخرج" },
    region: "central",
    images: ["/images/images-of-location/al-kharj.webp", "/images/images-of-location/alkharj v2.webp"],
    keywords: {
      en: ["bus rental Al Kharj", "Al Kharj industrial worker bus", "Riyadh to Al Kharj shuttle"],
      ar: ["تأجير باصات الخرج", "نقل عمال وموظفين الخرج"],
    },
    districts: {
      en: ["Al Kharj city and Prince Sattam bin Abdulaziz University", "Industrial and agricultural employment areas"],
      ar: ["مدينة الخرج وجامعة الأمير سطام بن عبدالعزيز", "مناطق العمل الصناعية والزراعية"],
    },
    industrialHubs: {
      en: ["MODON Al Kharj Industrial City", "Dairy, food processing and agricultural plants"],
      ar: ["مدينة مدن الصناعية بالخرج", "مصانع الألبان والأغذية والمنشآت الزراعية"],
    },
    corridors: {
      en: ["Riyadh–Al Kharj highway staff shuttle", "Al Kharj–Dammam Road industrial access"],
      ar: ["مسار نقل الموظفين على طريق الرياض–الخرج", "طريق الخرج–الدمام والمواقع الصناعية"],
    },
    descriptionArea: { en: "MODON Al Kharj and Prince Sattam University", ar: "مدن الخرج وجامعة الأمير سطام" },
    serviceSlugs: ["industrial-factory-transport-modon", "corporate-staff-transportation", "school-university-bus-rental"],
  },
  {
    slug: "buraydah-qassim",
    name: { en: "Buraydah, Qassim", ar: "بريدة، القصيم" },
    seoName: { en: "Buraydah-Qassim", ar: "بريدة القصيم" },
    region: "central",
    images: ["/images/images-of-location/buraydah.webp", "/images/images-of-location/buraydah v2.webp"],
    keywords: {
      en: ["bus rental Buraydah Qassim", "Qassim staff transport", "Buraidah to Riyadh bus"],
      ar: ["تأجير باصات بريدة القصيم", "نقل موظفين وطلاب القصيم"],
    },
    districts: {
      en: ["Buraydah business districts", "Qassim University and nearby campus routes"],
      ar: ["مناطق الأعمال في بريدة", "جامعة القصيم ومسارات الحرم الجامعي"],
    },
    industrialHubs: {
      en: ["Qassim Industrial City", "Food, agricultural and distribution facilities"],
      ar: ["المدينة الصناعية بالقصيم", "مرافق الصناعات الغذائية والزراعية والتوزيع"],
    },
    corridors: {
      en: ["Prince Nayef bin Abdulaziz Regional Airport (ELQ)", "Buraydah–Riyadh and Qassim intercity routes"],
      ar: ["مطار الأمير نايف بن عبدالعزيز الإقليمي", "مسارات بريدة–الرياض وبين مدن القصيم"],
    },
    descriptionArea: { en: "Qassim Industrial City and Qassim University", ar: "المدينة الصناعية وجامعة القصيم" },
    serviceSlugs: ["corporate-staff-transportation", "industrial-factory-transport-modon", "school-university-bus-rental"],
  },
  {
    slug: "al-ahsa-hofuf",
    name: { en: "Al-Ahsa (Hofuf)", ar: "الأحساء (الهفوف)" },
    seoName: { en: "Al-Ahsa Hofuf", ar: "الأحساء الهفوف" },
    region: "eastern",
    images: ["/images/images-of-location/al-ahsa-hofuf.webp", "/images/images-of-location/ahsa v2.webp"],
    keywords: {
      en: ["bus rental Al Ahsa Hofuf", "Eastern Province staff shuttle Hofuf"],
      ar: ["تأجير باصات الاحساء الهفوف", "نقل موظفين وعمال الاحساء"],
    },
    districts: {
      en: ["Hofuf and Al-Mubarraz", "King Faisal University and surrounding staff routes"],
      ar: ["الهفوف والمبرز", "جامعة الملك فيصل ومسارات الموظفين المحيطة"],
    },
    industrialHubs: {
      en: ["Al-Ahsa Industrial City", "Energy, agriculture and industrial service sites"],
      ar: ["المدينة الصناعية بالأحساء", "مواقع الطاقة والزراعة والخدمات الصناعية"],
    },
    corridors: {
      en: ["Al-Ahsa Airport (HOF)", "Hofuf–Dammam and Hofuf–Riyadh routes"],
      ar: ["مطار الأحساء", "مسارات الهفوف–الدمام والهفوف–الرياض"],
    },
    descriptionArea: { en: "Hofuf, Al-Mubarraz and King Faisal University", ar: "الهفوف والمبرز وجامعة الملك فيصل" },
    serviceSlugs: ["corporate-staff-transportation", "industrial-factory-transport-modon", "oil-gas-contractors-transport"],
  },
  {
    slug: "dhahran",
    name: { en: "Dhahran", ar: "الظهران" },
    seoName: { en: "Dhahran", ar: "الظهران" },
    region: "eastern",
    images: ["/images/images-of-location/dhahran.webp", "/images/images-of-location/dhahran v2.webp"],
    keywords: {
      en: ["bus rental Dhahran", "energy contractor bus Dhahran", "Dhahran staff Coaster"],
      ar: ["تأجير باصات الظهران", "نقل موظفين ومقاولين الظهران"],
    },
    districts: {
      en: ["Dhahran Techno Valley", "KFUPM campus and energy contractor compounds"],
      ar: ["وادي الظهران للتقنية", "جامعة الملك فهد للبترول والمعادن ومجمعات مقاولي الطاقة"],
    },
    industrialHubs: {
      en: ["Energy-sector offices and contractor compounds", "Dammam 2nd Industrial City connections"],
      ar: ["مكاتب قطاع الطاقة ومجمعات المقاولين", "مسارات المدينة الصناعية الثانية بالدمام"],
    },
    corridors: {
      en: ["Dhahran–Al Khobar–Dammam business corridor", "King Fahd International Airport (DMM)"],
      ar: ["ممر الأعمال الظهران–الخبر–الدمام", "مطار الملك فهد الدولي"],
    },
    descriptionArea: { en: "Dhahran Techno Valley and KFUPM", ar: "وادي الظهران وجامعة الملك فهد" },
    serviceSlugs: ["oil-gas-contractors-transport", "corporate-staff-transportation", "school-university-bus-rental"],
  },
  {
    slug: "rabigh-kaec",
    name: { en: "Rabigh and KAEC", ar: "رابغ ومدينة الملك عبدالله الاقتصادية" },
    seoName: { en: "Rabigh-KAEC", ar: "رابغ وKAEC" },
    region: "western",
    images: ["/images/images-of-location/rabigh-kaec.webp", "/images/images-of-location/rabigh v2.webp"],
    keywords: {
      en: ["Rabigh bus rental", "KAEC staff transport", "King Abdullah Economic City shuttle"],
      ar: ["تأجير باصات رابغ", "نقل موظفين مدينة الملك عبدالله الاقتصادية"],
    },
    districts: {
      en: ["King Abdullah Economic City business districts", "Rabigh town and Industrial Valley"],
      ar: ["مناطق الأعمال بمدينة الملك عبدالله الاقتصادية", "مدينة رابغ والوادي الصناعي"],
    },
    industrialHubs: {
      en: ["King Abdullah Port and KAEC logistics zone", "Petro Rabigh and Industrial Valley"],
      ar: ["ميناء الملك عبدالله والمنطقة اللوجستية", "بترو رابغ والوادي الصناعي"],
    },
    corridors: {
      en: ["KAEC–Jeddah and Rabigh–Makkah routes", "King Abdulaziz International Airport (JED) connections"],
      ar: ["مسارات مدينة الملك عبدالله–جدة ورابغ–مكة", "مسارات الربط بمطار الملك عبدالعزيز الدولي"],
    },
    descriptionArea: { en: "KAEC Industrial Valley and King Abdullah Port", ar: "الوادي الصناعي وميناء الملك عبدالله" },
    serviceSlugs: ["industrial-factory-transport-modon", "corporate-staff-transportation", "construction-mega-projects-transport"],
  },
  {
    slug: "khamis-mushait",
    name: { en: "Khamis Mushait", ar: "خميس مشيط" },
    seoName: { en: "Khamis Mushait", ar: "خميس مشيط" },
    region: "southern",
    images: ["/images/images-of-location/khamis-mushait.webp", "/images/images-of-location/khamis v2.webp"],
    keywords: {
      en: ["bus rental Khamis Mushait", "Khamis Mushait staff worker bus"],
      ar: ["تأجير باصات خميس مشيط", "نقل عمال وموظفين خميس مشيط"],
    },
    districts: {
      en: ["Khamis Mushait commercial center", "Abha–Khamis business and workforce corridor"],
      ar: ["وسط خميس مشيط التجاري", "ممر الأعمال والقوى العاملة بين أبها وخميس مشيط"],
    },
    industrialHubs: {
      en: ["Asir Industrial City", "Regional distribution, construction and service employers"],
      ar: ["المدينة الصناعية بعسير", "جهات التوزيع والإنشاءات والخدمات بالمنطقة"],
    },
    corridors: {
      en: ["Abha International Airport (AHB) connections", "Abha–Khamis Mushait and southern regional routes"],
      ar: ["مسارات الربط بمطار أبها الدولي", "مسارات أبها–خميس مشيط والطرق الإقليمية الجنوبية"],
    },
    descriptionArea: { en: "Asir Industrial City and Abha–Khamis corridor", ar: "مدينة عسير الصناعية وممر أبها–خميس" },
    serviceSlugs: ["industrial-factory-transport-modon", "corporate-staff-transportation", "construction-mega-projects-transport"],
  },
  {
    slug: "jazan",
    name: { en: "Jazan", ar: "جازان" },
    seoName: { en: "Jazan", ar: "جازان" },
    region: "southern",
    images: ["/images/images-of-location/jazan.webp", "/images/images-of-location/jazan v2.webp"],
    keywords: {
      en: ["Jazan Economic City bus rental", "Jizan industrial contractor shuttle"],
      ar: ["تأجير باصات جازان", "نقل عمال مدينة جازان الاقتصادية"],
    },
    districts: {
      en: ["Jazan city and economic-city workforce areas", "Jizan Port commercial and service zone"],
      ar: ["مدينة جازان ومناطق العاملين بالمدينة الاقتصادية", "منطقة الخدمات والأعمال بميناء جازان"],
    },
    industrialHubs: {
      en: ["Jazan City for Primary and Downstream Industries", "Industrial, energy and contractor sites"],
      ar: ["مدينة جازان للصناعات الأساسية والتحويلية", "المواقع الصناعية ومواقع الطاقة والمقاولين"],
    },
    corridors: {
      en: ["Jizan Port", "King Abdullah bin Abdulaziz Airport (GIZ) and southern coastal routes"],
      ar: ["ميناء جازان", "مطار الملك عبدالله بن عبدالعزيز والطرق الساحلية الجنوبية"],
    },
    descriptionArea: { en: "Jazan Economic City and Jizan Port", ar: "مدينة جازان الاقتصادية وميناء جازان" },
    serviceSlugs: ["industrial-factory-transport-modon", "oil-gas-contractors-transport", "corporate-staff-transportation"],
  },
];

export function getServiceCity(slug: string): ServiceCity | undefined {
  return serviceCities.find((city) => city.slug === slug);
}

export function getCityFAQs(city: ServiceCity, locale: Locale) {
  const district = city.districts[locale][0];
  const industrialHub = city.industrialHubs[locale][0];
  const corridor = city.corridors[locale][0];

  if (locale === "en") {
    return [
      {
        question: `Which districts can a staff shuttle cover in ${city.name.en}?`,
        answer: `Routes can be planned for ${district} and nearby pickup points. Share employee locations, shift times and passenger numbers so dispatch can confirm practical stops and a suitable vehicle.`,
      },
      {
        question: `Can you arrange contractor or factory transport near ${industrialHub}?`,
        answer: `Yes, you can request a scheduled Coaster or Higer service for ${industrialHub}. Site access, shift changes, route timing and vehicle availability are reviewed before a contract is confirmed.`,
      },
      {
        question: `Can groups travel between ${city.name.en} and ${corridor}?`,
        answer: `Intercity and airport-related trips can be requested for ${corridor}. Send the dates, pickup point and group size; dispatch will confirm the route, availability and quote before booking.`,
      },
    ];
  }

  return [
    {
      question: `ما الأحياء التي يمكن أن تشملها خدمة نقل الموظفين في ${city.name.ar}؟`,
      answer: `يمكن تخطيط المسارات لتشمل ${district} ونقاط تجمع قريبة. أرسل مواقع الموظفين ومواعيد الورديات وعدد الركاب ليؤكد فريق الإرسال نقاط التوقف المناسبة والمركبة المتاحة.`,
    },
    {
      question: `هل يمكن ترتيب نقل المقاولين أو العاملين قرب ${industrialHub}؟`,
      answer: `يمكن طلب خدمة مجدولة بحافلة كوستر أو هايجر إلى ${industrialHub}. تتم مراجعة الدخول للموقع ومواعيد الورديات وتوقيت المسار وتوفر المركبات قبل تأكيد العقد.`,
    },
    {
      question: `هل يمكن ترتيب رحلة جماعية بين ${city.name.ar} و${corridor}؟`,
      answer: `يمكن طلب رحلات بين المدن أو إلى المطار عبر ${corridor}. أرسل التواريخ ونقطة الانطلاق وعدد المجموعة ليؤكد فريق الإرسال المسار والتوفر والسعر قبل الحجز.`,
    },
  ];
}

export function getCityQuickAnswer(city: ServiceCity, locale: Locale) {
  if (locale === "en") {
    return `Target Transport arranges bus rental in ${city.name.en} for ${city.descriptionArea.en}, with 22- and 30-seat Toyota Coaster buses and 51-seat Higer coaches. A professional company driver and fuel are included, and 24/7 dispatch coordinates schedules. Share passenger counts and route details to confirm availability and contract pricing.`;
  }
  return `ترتب تارجت ترانسبورت تأجير الحافلات في ${city.name.ar} لخدمة ${city.descriptionArea.ar}، باستخدام كوستر تويوتا 22 و30 راكباً وحافلات هايجر 51 راكباً. يشمل التشغيل سائقاً محترفاً ووقوداً، مع دعم الإرسال على مدار الساعة. أرسل عدد الركاب والمسار لتأكيد التوفر والسعر وشروط العقد.`;
}
