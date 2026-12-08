// Country dial codes, India first (primary market), then alphabetical.
// Caribbean / NANP countries include their area code (e.g. +1242) so the
// full number built by fullPhoneNumber() stays correct.
export const countryCodes = [
  { code: '+91', iso: 'IN', name: 'India' },
  { code: '+93', iso: 'AF', name: 'Afghanistan' },
  { code: '+355', iso: 'AL', name: 'Albania' },
  { code: '+213', iso: 'DZ', name: 'Algeria' },
  { code: '+1684', iso: 'AS', name: 'American Samoa' },
  { code: '+376', iso: 'AD', name: 'Andorra' },
  { code: '+244', iso: 'AO', name: 'Angola' },
  { code: '+1264', iso: 'AI', name: 'Anguilla' },
  { code: '+1268', iso: 'AG', name: 'Antigua and Barbuda' },
  { code: '+54', iso: 'AR', name: 'Argentina' },
  { code: '+374', iso: 'AM', name: 'Armenia' },
  { code: '+297', iso: 'AW', name: 'Aruba' },
  { code: '+61', iso: 'AU', name: 'Australia' },
  { code: '+43', iso: 'AT', name: 'Austria' },
  { code: '+994', iso: 'AZ', name: 'Azerbaijan' },
  { code: '+1242', iso: 'BS', name: 'Bahamas' },
  { code: '+973', iso: 'BH', name: 'Bahrain' },
  { code: '+880', iso: 'BD', name: 'Bangladesh' },
  { code: '+1246', iso: 'BB', name: 'Barbados' },
  { code: '+375', iso: 'BY', name: 'Belarus' },
  { code: '+32', iso: 'BE', name: 'Belgium' },
  { code: '+501', iso: 'BZ', name: 'Belize' },
  { code: '+229', iso: 'BJ', name: 'Benin' },
  { code: '+1441', iso: 'BM', name: 'Bermuda' },
  { code: '+975', iso: 'BT', name: 'Bhutan' },
  { code: '+591', iso: 'BO', name: 'Bolivia' },
  { code: '+387', iso: 'BA', name: 'Bosnia and Herzegovina' },
  { code: '+267', iso: 'BW', name: 'Botswana' },
  { code: '+55', iso: 'BR', name: 'Brazil' },
  { code: '+1284', iso: 'VG', name: 'British Virgin Islands' },
  { code: '+673', iso: 'BN', name: 'Brunei' },
  { code: '+359', iso: 'BG', name: 'Bulgaria' },
  { code: '+226', iso: 'BF', name: 'Burkina Faso' },
  { code: '+257', iso: 'BI', name: 'Burundi' },
  { code: '+855', iso: 'KH', name: 'Cambodia' },
  { code: '+237', iso: 'CM', name: 'Cameroon' },
  { code: '+1', iso: 'CA', name: 'Canada' },
  { code: '+238', iso: 'CV', name: 'Cape Verde' },
  { code: '+1345', iso: 'KY', name: 'Cayman Islands' },
  { code: '+236', iso: 'CF', name: 'Central African Republic' },
  { code: '+235', iso: 'TD', name: 'Chad' },
  { code: '+56', iso: 'CL', name: 'Chile' },
  { code: '+86', iso: 'CN', name: 'China' },
  { code: '+57', iso: 'CO', name: 'Colombia' },
  { code: '+269', iso: 'KM', name: 'Comoros' },
  { code: '+243', iso: 'CD', name: 'Congo (DRC)' },
  { code: '+242', iso: 'CG', name: 'Congo (Republic)' },
  { code: '+682', iso: 'CK', name: 'Cook Islands' },
  { code: '+506', iso: 'CR', name: 'Costa Rica' },
  { code: '+225', iso: 'CI', name: "Côte d'Ivoire" },
  { code: '+385', iso: 'HR', name: 'Croatia' },
  { code: '+53', iso: 'CU', name: 'Cuba' },
  { code: '+599', iso: 'CW', name: 'Curaçao' },
  { code: '+357', iso: 'CY', name: 'Cyprus' },
  { code: '+420', iso: 'CZ', name: 'Czech Republic' },
  { code: '+45', iso: 'DK', name: 'Denmark' },
  { code: '+253', iso: 'DJ', name: 'Djibouti' },
  { code: '+1767', iso: 'DM', name: 'Dominica' },
  { code: '+1809', iso: 'DO', name: 'Dominican Republic' },
  { code: '+593', iso: 'EC', name: 'Ecuador' },
  { code: '+20', iso: 'EG', name: 'Egypt' },
  { code: '+503', iso: 'SV', name: 'El Salvador' },
  { code: '+240', iso: 'GQ', name: 'Equatorial Guinea' },
  { code: '+291', iso: 'ER', name: 'Eritrea' },
  { code: '+372', iso: 'EE', name: 'Estonia' },
  { code: '+268', iso: 'SZ', name: 'Eswatini' },
  { code: '+251', iso: 'ET', name: 'Ethiopia' },
  { code: '+500', iso: 'FK', name: 'Falkland Islands' },
  { code: '+298', iso: 'FO', name: 'Faroe Islands' },
  { code: '+679', iso: 'FJ', name: 'Fiji' },
  { code: '+358', iso: 'FI', name: 'Finland' },
  { code: '+33', iso: 'FR', name: 'France' },
  { code: '+594', iso: 'GF', name: 'French Guiana' },
  { code: '+689', iso: 'PF', name: 'French Polynesia' },
  { code: '+241', iso: 'GA', name: 'Gabon' },
  { code: '+220', iso: 'GM', name: 'Gambia' },
  { code: '+995', iso: 'GE', name: 'Georgia' },
  { code: '+49', iso: 'DE', name: 'Germany' },
  { code: '+233', iso: 'GH', name: 'Ghana' },
  { code: '+350', iso: 'GI', name: 'Gibraltar' },
  { code: '+30', iso: 'GR', name: 'Greece' },
  { code: '+299', iso: 'GL', name: 'Greenland' },
  { code: '+1473', iso: 'GD', name: 'Grenada' },
  { code: '+590', iso: 'GP', name: 'Guadeloupe' },
  { code: '+1671', iso: 'GU', name: 'Guam' },
  { code: '+502', iso: 'GT', name: 'Guatemala' },
  { code: '+44', iso: 'GG', name: 'Guernsey' },
  { code: '+224', iso: 'GN', name: 'Guinea' },
  { code: '+245', iso: 'GW', name: 'Guinea-Bissau' },
  { code: '+592', iso: 'GY', name: 'Guyana' },
  { code: '+509', iso: 'HT', name: 'Haiti' },
  { code: '+504', iso: 'HN', name: 'Honduras' },
  { code: '+852', iso: 'HK', name: 'Hong Kong' },
  { code: '+36', iso: 'HU', name: 'Hungary' },
  { code: '+354', iso: 'IS', name: 'Iceland' },
  { code: '+62', iso: 'ID', name: 'Indonesia' },
  { code: '+98', iso: 'IR', name: 'Iran' },
  { code: '+964', iso: 'IQ', name: 'Iraq' },
  { code: '+353', iso: 'IE', name: 'Ireland' },
  { code: '+44', iso: 'IM', name: 'Isle of Man' },
  { code: '+972', iso: 'IL', name: 'Israel' },
  { code: '+39', iso: 'IT', name: 'Italy' },
  { code: '+1876', iso: 'JM', name: 'Jamaica' },
  { code: '+81', iso: 'JP', name: 'Japan' },
  { code: '+44', iso: 'JE', name: 'Jersey' },
  { code: '+962', iso: 'JO', name: 'Jordan' },
  { code: '+7', iso: 'KZ', name: 'Kazakhstan' },
  { code: '+254', iso: 'KE', name: 'Kenya' },
  { code: '+686', iso: 'KI', name: 'Kiribati' },
  { code: '+383', iso: 'XK', name: 'Kosovo' },
  { code: '+965', iso: 'KW', name: 'Kuwait' },
  { code: '+996', iso: 'KG', name: 'Kyrgyzstan' },
  { code: '+856', iso: 'LA', name: 'Laos' },
  { code: '+371', iso: 'LV', name: 'Latvia' },
  { code: '+961', iso: 'LB', name: 'Lebanon' },
  { code: '+266', iso: 'LS', name: 'Lesotho' },
  { code: '+231', iso: 'LR', name: 'Liberia' },
  { code: '+218', iso: 'LY', name: 'Libya' },
  { code: '+423', iso: 'LI', name: 'Liechtenstein' },
  { code: '+370', iso: 'LT', name: 'Lithuania' },
  { code: '+352', iso: 'LU', name: 'Luxembourg' },
  { code: '+853', iso: 'MO', name: 'Macau' },
  { code: '+261', iso: 'MG', name: 'Madagascar' },
  { code: '+265', iso: 'MW', name: 'Malawi' },
  { code: '+60', iso: 'MY', name: 'Malaysia' },
  { code: '+960', iso: 'MV', name: 'Maldives' },
  { code: '+223', iso: 'ML', name: 'Mali' },
  { code: '+356', iso: 'MT', name: 'Malta' },
  { code: '+692', iso: 'MH', name: 'Marshall Islands' },
  { code: '+596', iso: 'MQ', name: 'Martinique' },
  { code: '+222', iso: 'MR', name: 'Mauritania' },
  { code: '+230', iso: 'MU', name: 'Mauritius' },
  { code: '+262', iso: 'YT', name: 'Mayotte' },
  { code: '+52', iso: 'MX', name: 'Mexico' },
  { code: '+691', iso: 'FM', name: 'Micronesia' },
  { code: '+373', iso: 'MD', name: 'Moldova' },
  { code: '+377', iso: 'MC', name: 'Monaco' },
  { code: '+976', iso: 'MN', name: 'Mongolia' },
  { code: '+382', iso: 'ME', name: 'Montenegro' },
  { code: '+1664', iso: 'MS', name: 'Montserrat' },
  { code: '+212', iso: 'MA', name: 'Morocco' },
  { code: '+258', iso: 'MZ', name: 'Mozambique' },
  { code: '+95', iso: 'MM', name: 'Myanmar' },
  { code: '+264', iso: 'NA', name: 'Namibia' },
  { code: '+674', iso: 'NR', name: 'Nauru' },
  { code: '+977', iso: 'NP', name: 'Nepal' },
  { code: '+31', iso: 'NL', name: 'Netherlands' },
  { code: '+687', iso: 'NC', name: 'New Caledonia' },
  { code: '+64', iso: 'NZ', name: 'New Zealand' },
  { code: '+505', iso: 'NI', name: 'Nicaragua' },
  { code: '+227', iso: 'NE', name: 'Niger' },
  { code: '+234', iso: 'NG', name: 'Nigeria' },
  { code: '+683', iso: 'NU', name: 'Niue' },
  { code: '+850', iso: 'KP', name: 'North Korea' },
  { code: '+389', iso: 'MK', name: 'North Macedonia' },
  { code: '+1670', iso: 'MP', name: 'Northern Mariana Islands' },
  { code: '+47', iso: 'NO', name: 'Norway' },
  { code: '+968', iso: 'OM', name: 'Oman' },
  { code: '+92', iso: 'PK', name: 'Pakistan' },
  { code: '+680', iso: 'PW', name: 'Palau' },
  { code: '+970', iso: 'PS', name: 'Palestine' },
  { code: '+507', iso: 'PA', name: 'Panama' },
  { code: '+675', iso: 'PG', name: 'Papua New Guinea' },
  { code: '+595', iso: 'PY', name: 'Paraguay' },
  { code: '+51', iso: 'PE', name: 'Peru' },
  { code: '+63', iso: 'PH', name: 'Philippines' },
  { code: '+48', iso: 'PL', name: 'Poland' },
  { code: '+351', iso: 'PT', name: 'Portugal' },
  { code: '+1787', iso: 'PR', name: 'Puerto Rico' },
  { code: '+974', iso: 'QA', name: 'Qatar' },
  { code: '+262', iso: 'RE', name: 'Réunion' },
  { code: '+40', iso: 'RO', name: 'Romania' },
  { code: '+7', iso: 'RU', name: 'Russia' },
  { code: '+250', iso: 'RW', name: 'Rwanda' },
  { code: '+1869', iso: 'KN', name: 'Saint Kitts and Nevis' },
  { code: '+1758', iso: 'LC', name: 'Saint Lucia' },
  { code: '+508', iso: 'PM', name: 'Saint Pierre and Miquelon' },
  { code: '+1784', iso: 'VC', name: 'Saint Vincent and the Grenadines' },
  { code: '+685', iso: 'WS', name: 'Samoa' },
  { code: '+378', iso: 'SM', name: 'San Marino' },
  { code: '+239', iso: 'ST', name: 'São Tomé and Príncipe' },
  { code: '+966', iso: 'SA', name: 'Saudi Arabia' },
  { code: '+221', iso: 'SN', name: 'Senegal' },
  { code: '+381', iso: 'RS', name: 'Serbia' },
  { code: '+248', iso: 'SC', name: 'Seychelles' },
  { code: '+232', iso: 'SL', name: 'Sierra Leone' },
  { code: '+65', iso: 'SG', name: 'Singapore' },
  { code: '+1721', iso: 'SX', name: 'Sint Maarten' },
  { code: '+421', iso: 'SK', name: 'Slovakia' },
  { code: '+386', iso: 'SI', name: 'Slovenia' },
  { code: '+677', iso: 'SB', name: 'Solomon Islands' },
  { code: '+252', iso: 'SO', name: 'Somalia' },
  { code: '+27', iso: 'ZA', name: 'South Africa' },
  { code: '+82', iso: 'KR', name: 'South Korea' },
  { code: '+211', iso: 'SS', name: 'South Sudan' },
  { code: '+34', iso: 'ES', name: 'Spain' },
  { code: '+94', iso: 'LK', name: 'Sri Lanka' },
  { code: '+249', iso: 'SD', name: 'Sudan' },
  { code: '+597', iso: 'SR', name: 'Suriname' },
  { code: '+46', iso: 'SE', name: 'Sweden' },
  { code: '+41', iso: 'CH', name: 'Switzerland' },
  { code: '+963', iso: 'SY', name: 'Syria' },
  { code: '+886', iso: 'TW', name: 'Taiwan' },
  { code: '+992', iso: 'TJ', name: 'Tajikistan' },
  { code: '+255', iso: 'TZ', name: 'Tanzania' },
  { code: '+66', iso: 'TH', name: 'Thailand' },
  { code: '+670', iso: 'TL', name: 'Timor-Leste' },
  { code: '+228', iso: 'TG', name: 'Togo' },
  { code: '+676', iso: 'TO', name: 'Tonga' },
  { code: '+1868', iso: 'TT', name: 'Trinidad and Tobago' },
  { code: '+216', iso: 'TN', name: 'Tunisia' },
  { code: '+90', iso: 'TR', name: 'Turkey' },
  { code: '+993', iso: 'TM', name: 'Turkmenistan' },
  { code: '+1649', iso: 'TC', name: 'Turks and Caicos Islands' },
  { code: '+688', iso: 'TV', name: 'Tuvalu' },
  { code: '+971', iso: 'AE', name: 'UAE' },
  { code: '+256', iso: 'UG', name: 'Uganda' },
  { code: '+380', iso: 'UA', name: 'Ukraine' },
  { code: '+44', iso: 'GB', name: 'United Kingdom' },
  { code: '+1', iso: 'US', name: 'United States' },
  { code: '+598', iso: 'UY', name: 'Uruguay' },
  { code: '+1340', iso: 'VI', name: 'US Virgin Islands' },
  { code: '+998', iso: 'UZ', name: 'Uzbekistan' },
  { code: '+678', iso: 'VU', name: 'Vanuatu' },
  { code: '+379', iso: 'VA', name: 'Vatican City' },
  { code: '+58', iso: 'VE', name: 'Venezuela' },
  { code: '+84', iso: 'VN', name: 'Vietnam' },
  { code: '+967', iso: 'YE', name: 'Yemen' },
  { code: '+260', iso: 'ZM', name: 'Zambia' },
  { code: '+263', iso: 'ZW', name: 'Zimbabwe' },
];

export const defaultCountryIso = 'IN';

/** Country name for an ISO code, e.g. "IN" -> "India". Empty string if unknown. */
export const countryNameFor = (iso) =>
  countryCodes.find((country) => country.iso === iso)?.name ?? '';

const CACHE_KEY = 'detected_country_iso';

const isSupported = (iso) => countryCodes.some((c) => c.iso === iso);

/** Offline guess from browser timezone / language, used if the IP lookup fails. */
const guessCountryFromBrowser = () => {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta') return 'IN';

    const lang = navigator.language || (navigator.languages && navigator.languages[0]);
    const region = lang ? new Intl.Locale(lang).region : null;
    if (region && isSupported(region)) return region;
  } catch (e) {
    // ignore, fall through to default
  }
  return null;
};

/**
 * Detects the visitor's country (ISO code) so the phone field can start with
 * the right dial code. Always resolves to a supported ISO, never throws.
 * Order: cached value -> IP geolocation -> browser timezone/language -> default.
 */
export const detectCountryIso = async () => {
  try {
    const cached = sessionStorage.getItem(CACHE_KEY);
    if (cached && isSupported(cached)) return cached;
  } catch (e) {
    // sessionStorage may be blocked; continue
  }

  let iso = null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3000);

  try {
    const res = await fetch('https://ipwho.is/', { signal: controller.signal });
    if (res.ok) {
      const data = await res.json();
      const found = String(data.country_code || '').toUpperCase();
      if (data.success !== false && isSupported(found)) iso = found;
    }
  } catch (e) {
    // network error, timeout or blocked: use fallback below
  } finally {
    clearTimeout(timer);
  }

  if (!iso) iso = guessCountryFromBrowser();
  if (!iso) iso = defaultCountryIso;

  try {
    sessionStorage.setItem(CACHE_KEY, iso);
  } catch (e) {
    // ignore
  }
  return iso;
};