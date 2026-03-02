import { useMemo, useState } from 'react';
import {
  type Control,
  Controller,
  type SubmitHandler,
  useForm,
  useWatch,
} from 'react-hook-form';

import {
  DEFAULT_FORM_VALUES,
  FIELD_SECTIONS,
  OPTION_FIELDS,
  getCompletion,
  getEnabledOptions,
  getFieldRules,
  getInfoRows,
  getPreviewValues,
  placeholderCreateUserApi,
  type FormFieldMeta,
  type OptionFieldName,
  type RcsFormFieldName,
  type RcsUserFormValues,
} from '../../helpers/createRcsUserHelpers';

interface ControlledFieldProps {
  control: Control<RcsUserFormValues>;
  meta: FormFieldMeta;
}

const ControlledField = ({ control, meta }: ControlledFieldProps) => (
  <label className={meta.fullWidth ? 'field-span' : undefined}>
    <span className='label-title'>
      {meta.label}
      {meta.required ? <span className='required'> *</span> : null}
    </span>
    <Controller<RcsUserFormValues, RcsFormFieldName>
      name={meta.name}
      control={control}
      rules={getFieldRules(meta.name)}
      render={({ field, fieldState }) => (
        <>
          {meta.type === 'textarea' ? (
            <textarea
              {...field}
              value={typeof field.value === 'string' ? field.value : ''}
              rows={meta.rows || 3}
              placeholder={meta.placeholder}
            />
          ) : (
            <input
              {...field}
              value={typeof field.value === 'string' ? field.value : ''}
              type={meta.type || 'text'}
              placeholder={meta.placeholder}
            />
          )}
          {fieldState.error && <small className='field-error'>{String(fieldState.error.message)}</small>}
        </>
      )}
    />
  </label>
);

function CreateRcsUser() {
  const [activeTab, setActiveTab] = useState<'info' | 'options'>('info');

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<RcsUserFormValues>({
    mode: 'onChange',
    defaultValues: DEFAULT_FORM_VALUES,
  });

  const watchedValues = useWatch({ control });
  const formData = useMemo<RcsUserFormValues>(
    () => ({ ...DEFAULT_FORM_VALUES, ...(watchedValues ?? {}) }),
    [watchedValues]
  );

  const completion = useMemo(() => getCompletion(formData), [formData]);
  const enabledOptions = useMemo(() => getEnabledOptions(formData), [formData]);
  const infoRows = useMemo(() => getInfoRows(formData), [formData]);
  const preview = useMemo(() => getPreviewValues(formData), [formData]);

  const onSubmit: SubmitHandler<RcsUserFormValues> = async (values) => {
    const payload = { ...values };
    const response = await placeholderCreateUserApi(payload);

    console.log('placeholderCreateUserApi response:', response);
  };

  return (
    <div className='page-shell'>
      <header className='page-header'>
        <div>
          <p className='eyebrow'>Engati Theme</p>
          <h1>Create RCS User</h1>
          <p className='subtitle'>Live mobile preview is powered by `useWatch` and updates as you type.</p>
        </div>
        <div className='step-pill-wrap'>
          <span className='step-pill active'>Step 1: Profile Setup</span>
          <span className='step-pill'>Step 2: Submit</span>
        </div>
      </header>

      <main className='experience-layout'>
        <section className='form-column'>
          <form onSubmit={handleSubmit(onSubmit)}>
            {FIELD_SECTIONS.map((section) => (
              <article className='form-section' key={section.title}>
                <h2>{section.title}</h2>
                <div className='field-grid'>
                  {section.fields.map((field) => (
                    <ControlledField key={field.name} control={control} meta={field} />
                  ))}
                </div>
              </article>
            ))}

            <article className='form-section'>
              <h2>Options Tab Toggles</h2>
              <div className='toggle-list'>
                {OPTION_FIELDS.map((option) => (
                  <Controller<RcsUserFormValues, OptionFieldName>
                    key={option.key}
                    name={option.key}
                    control={control}
                    render={({ field }) => (
                      <label className='toggle-item'>
                        <span>{option.label}</span>
                        <input
                          name={field.name}
                          type='checkbox'
                          checked={Boolean(field.value)}
                          onChange={(event) => field.onChange(event.target.checked)}
                          onBlur={field.onBlur}
                          ref={field.ref}
                        />
                      </label>
                    )}
                  />
                ))}
              </div>
            </article>

            <article className='form-section submit-section'>
              <button type='submit' className='submit-btn' disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </button>
            </article>
          </form>
        </section>

        <aside className='preview-column'>
          <div className='preview-sticky'>
            <h3 className='preview-title'>Preview of Business info</h3>

            <div className='phone-frame'>
              <div className='phone-notch' />
              <div className='phone-camera' />

              <div className='phone-screen'>
                <div className='mobile-header'>
                  <span aria-hidden='true'>←</span>
                  <strong>Info &amp; Options</strong>
                  <div className='header-icons' aria-hidden='true'>
                    <span>✓</span>
                    <span>⋮</span>
                  </div>
                </div>

                <div className='business-card'>
                  <img className='banner-img' src={preview.bannerUrl} alt='Business header' />
                  <img className='logo-img' src={preview.logoUrl} alt='Business logo' />
                  <h4>{preview.businessName}</h4>
                  <p className='desc'>{preview.shortDescription}</p>

                  <div className='actions-row'>
                    <div className='action-item'>
                      <span aria-hidden='true'>📞</span>
                      <b>{preview.callLabel}</b>
                      <small>{preview.callValue}</small>
                    </div>
                    <div className='action-item'>
                      <span aria-hidden='true'>🌐</span>
                      <b>{preview.websiteLabel}</b>
                      <small>{preview.websiteValue}</small>
                    </div>
                    <div className='action-item'>
                      <span aria-hidden='true'>✉️</span>
                      <b>{preview.emailLabel}</b>
                      <small>{preview.emailValue}</small>
                    </div>
                  </div>

                  <div className='tabs'>
                    <button
                      type='button'
                      className={activeTab === 'info' ? 'tab active' : 'tab'}
                      onClick={() => setActiveTab('info')}
                    >
                      Info
                    </button>
                    <button
                      type='button'
                      className={activeTab === 'options' ? 'tab active' : 'tab'}
                      onClick={() => setActiveTab('options')}
                    >
                      Options
                    </button>
                  </div>

                  {activeTab === 'info' ? (
                    <div className='tab-content'>
                      {infoRows.length > 0 ? (
                        infoRows.map((row) => <p key={row}>{row}</p>)
                      ) : (
                        <p className='placeholder'>Info section is empty. Add details from the left form.</p>
                      )}
                    </div>
                  ) : (
                    <ul className='tab-content options-list'>
                      {enabledOptions.length > 0 ? (
                        enabledOptions.map((option) => <li key={option.key}>{option.label}</li>)
                      ) : (
                        <li className='placeholder'>No options enabled. Toggle options from the left form.</li>
                      )}
                    </ul>
                  )}
                </div>
              </div>
            </div>

            <div className='completion-block'>
              <div className='completion-head'>
                <span>Submission Readiness</span>
                <strong>{completion.percent}%</strong>
              </div>
              <div className='completion-track'>
                <span style={{ width: `${completion.percent}%` }} />
              </div>
              <p>
                {completion.done}/{completion.total} required fields complete
              </p>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}

export default CreateRcsUser;
