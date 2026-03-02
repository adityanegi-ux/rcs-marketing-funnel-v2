export const DEFAULT_LOGO_URL =
  'https://api.dicebear.com/9.x/shapes/png?seed=engati&backgroundColor=f2f4f7';
export const DEFAULT_BANNER_URL =
  'https://dummyimage.com/900x260/f4e8ec/ab294d.png&text=Engati+Business+Header';

export interface RcsUserFormValues {
  businessName: string;
  shortDescription: string;
  businessLogoUrl: string;
  headerImageUrl: string;
  callLabel: string;
  callValue: string;
  websiteLabel: string;
  websiteValue: string;
  emailLabel: string;
  emailValue: string;
  infoSummary: string;
  supportHours: string;
  supportAddress: string;
  showNotification: boolean;
  showBlockSpam: boolean;
  showPrivacyPolicy: boolean;
  showTerms: boolean;
}

export type OptionFieldName =
  | 'showNotification'
  | 'showBlockSpam'
  | 'showPrivacyPolicy'
  | 'showTerms';

type RequiredFieldName =
  | 'businessName'
  | 'shortDescription'
  | 'callValue'
  | 'websiteValue'
  | 'emailValue';

export type RcsFormFieldName = Exclude<keyof RcsUserFormValues, OptionFieldName>;

export type RcsFieldType = 'text' | 'url' | 'email' | 'textarea';

export interface FormFieldMeta {
  name: RcsFormFieldName;
  label: string;
  placeholder: string;
  required?: boolean;
  type?: RcsFieldType;
  rows?: number;
  fullWidth?: boolean;
}

export interface FormSection {
  title: string;
  fields: FormFieldMeta[];
}

export interface OptionField {
  key: OptionFieldName;
  label: string;
}

export interface CompletionStats {
  done: number;
  percent: number;
  total: number;
}

export interface PreviewValues {
  businessName: string;
  shortDescription: string;
  logoUrl: string;
  bannerUrl: string;
  callLabel: string;
  websiteLabel: string;
  emailLabel: string;
  callValue: string;
  websiteValue: string;
  emailValue: string;
}

export const REQUIRED_FIELD_RULES: Record<RequiredFieldName, string> = {
  businessName: 'Business name is required',
  shortDescription: 'Short description is required',
  callValue: 'Call value is required',
  websiteValue: 'Website value is required',
  emailValue: 'Email value is required',
};

export const DEFAULT_FORM_VALUES: RcsUserFormValues = {
  businessName: '',
  shortDescription: '',
  businessLogoUrl: '',
  headerImageUrl: '',
  callLabel: '',
  callValue: '',
  websiteLabel: '',
  websiteValue: '',
  emailLabel: '',
  emailValue: '',
  infoSummary: '',
  supportHours: '',
  supportAddress: '',
  showNotification: false,
  showBlockSpam: false,
  showPrivacyPolicy: false,
  showTerms: false,
};

export const FIELD_SECTIONS: FormSection[] = [
  {
    title: 'Business Profile',
    fields: [
      {
        name: 'businessName',
        label: 'Business Name',
        placeholder: 'Enter your name',
        required: true,
      },
      {
        name: 'shortDescription',
        label: 'Short Description',
        placeholder: 'Add short business description',
        required: true,
      },
      {
        name: 'businessLogoUrl',
        label: 'Logo URL (PNG)',
        placeholder: 'https://example.com/logo.png',
        type: 'url',
        fullWidth: true,
      },
      {
        name: 'headerImageUrl',
        label: 'Header Image URL (PNG)',
        placeholder: 'https://example.com/header.png',
        type: 'url',
        fullWidth: true,
      },
    ],
  },
  {
    title: 'Contact Actions',
    fields: [
      {
        name: 'callLabel',
        label: 'Call Label',
        placeholder: 'Call',
      },
      {
        name: 'callValue',
        label: 'Call Value',
        placeholder: '+1 415 555 0142',
        required: true,
      },
      {
        name: 'websiteLabel',
        label: 'Website Label',
        placeholder: 'Website',
      },
      {
        name: 'websiteValue',
        label: 'Website Value',
        placeholder: 'https://engati.com',
        type: 'url',
        required: true,
      },
      {
        name: 'emailLabel',
        label: 'Email Label',
        placeholder: 'Email',
      },
      {
        name: 'emailValue',
        label: 'Email Value',
        placeholder: 'hello@engati.com',
        type: 'email',
        required: true,
      },
    ],
  },
  {
    title: 'Info Tab Content',
    fields: [
      {
        name: 'infoSummary',
        label: 'Info Summary',
        placeholder: 'Write how your business helps users',
        type: 'textarea',
        rows: 3,
        fullWidth: true,
      },
      {
        name: 'supportHours',
        label: 'Support Hours',
        placeholder: 'Mon-Fri, 9 AM - 6 PM',
      },
      {
        name: 'supportAddress',
        label: 'Support Address',
        placeholder: 'Add your support address',
      },
    ],
  },
];

export const OPTION_FIELDS: OptionField[] = [
  { key: 'showNotification', label: 'Notification' },
  { key: 'showBlockSpam', label: 'Block & report spam' },
  { key: 'showPrivacyPolicy', label: 'View Privacy Policy' },
  { key: 'showTerms', label: 'View Terms of Services' },
];

export const getFieldRules = (fieldName: RcsFormFieldName): { required: string } | undefined => {
  const requiredMessage = REQUIRED_FIELD_RULES[fieldName as RequiredFieldName];

  if (!requiredMessage) {
    return undefined;
  }

  return { required: requiredMessage };
};

export const getCompletion = (formData: RcsUserFormValues): CompletionStats => {
  const requiredFields = Object.keys(REQUIRED_FIELD_RULES) as RequiredFieldName[];
  const done = requiredFields.filter((field) => String(formData[field] || '').trim().length > 0).length;

  return {
    done,
    percent: Math.round((done / requiredFields.length) * 100),
    total: requiredFields.length,
  };
};

export const getEnabledOptions = (formData: RcsUserFormValues): OptionField[] =>
  OPTION_FIELDS.filter((option) => Boolean(formData[option.key]));

export const getInfoRows = (formData: RcsUserFormValues): string[] =>
  [
    formData.infoSummary?.trim(),
    formData.supportHours?.trim() ? `Support hours: ${formData.supportHours.trim()}` : '',
    formData.supportAddress?.trim() ? `Address: ${formData.supportAddress.trim()}` : '',
  ].filter(Boolean);

export const getPreviewValues = (formData: RcsUserFormValues): PreviewValues => ({
  businessName: formData.businessName?.trim() || 'Enter your name',
  shortDescription: formData.shortDescription?.trim() || 'Short description',
  logoUrl: formData.businessLogoUrl?.trim() || DEFAULT_LOGO_URL,
  bannerUrl: formData.headerImageUrl?.trim() || DEFAULT_BANNER_URL,
  callLabel: formData.callLabel?.trim() || 'Call',
  websiteLabel: formData.websiteLabel?.trim() || 'Website',
  emailLabel: formData.emailLabel?.trim() || 'Email',
  callValue: formData.callValue?.trim() || 'Add number',
  websiteValue: formData.websiteValue?.trim() || 'Add URL',
  emailValue: formData.emailValue?.trim() || 'Add email',
});

export const placeholderCreateUserApi = async (
  payload: RcsUserFormValues
): Promise<{ success: boolean }> => {
  console.log('placeholderCreateUserApi payload:', payload);

  await new Promise((resolve) => setTimeout(resolve, 600));

  return { success: true };
};
