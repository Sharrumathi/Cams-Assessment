import React, { useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { motion } from 'framer-motion';
import { updateFieldValue, setActiveField, clearActiveField } from '../store/action';
import { buildFormValidationSchema } from '../validation/formValidation';
import { ShieldCheck, Info, FileText } from 'lucide-react';

export default function RightPanel() {
    const dispatch = useDispatch();

    const schema = useSelector((state) => state.schema);
    const formData = useSelector((state) => state.formData);
    const activeFieldId = useSelector((state) => state.activeFieldId);

    const validationSchema = useMemo(() => buildFormValidationSchema(schema), [schema]);


    console.log('schema------', schema)
        console.log('formData====', formData)
        console.log('activeFieldId====', activeFieldId)
    return (
        <div className="flex flex-col h-full bg-white overflow-hidden">

            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-col gap-1 shrink-0">
                <div className="flex items-center gap-2 text-indigo-600"></div>
                <h2 className="text-sm font-bold text-slate-800 truncate">{schema.documentTitle}</h2>
            </div>

            <div className="flex-1 overflow-y-auto p-6 max-w-xl mx-auto w-full">
                <Formik
                    initialValues={formData}
                    validationSchema={validationSchema}
                    onSubmit={(values) => alert(`Verified Indian Post Office Submission Package:\n\n${JSON.stringify(values, null, 2)}`)}
                >
                    {({ handleChange, setFieldValue, values }) => (
                        <Form className="space-y-5">
                            {schema.fields.map((field) => {
                                const isFocused = activeFieldId === field.id;

                                return (
                                    <motion.div
                                        key={field.id}
                                        className={`p-4 rounded-xl border transition-all duration-200 ${isFocused
                                                ? 'border-indigo-600 shadow-[0_4px_20px_rgba(79,70,229,0.08)] bg-slate-50/50'
                                                : 'border-slate-200 bg-white hover:border-slate-300'
                                            }`}
                                        animate={{ scale: isFocused ? 1.01 : 1 }}
                                        onFocus={() => dispatch(setActiveField(field.id))}
                                        onBlur={() => dispatch(clearActiveField())}
                                    >
                                        <label className="block text-xs font-bold text-slate-500 tracking-wide mb-2 uppercase">
                                            {field.label} {field.validation?.required && <span className="text-rose-500">*</span>}
                                        </label>

                                        {field.type === 'radio' ? (
                                            <div className="flex flex-wrap gap-5 py-1">
                                                {field.options?.map((opt) => (
                                                    <label key={opt} className="flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer">
                                                        <input
                                                            type="radio"
                                                            name={field.id}
                                                            value={opt}
                                                            checked={values[field.id] === opt}
                                                            className="w-4 h-4 text-indigo-600 border-slate-300 focus:ring-indigo-500"
                                                            onChange={(e) => {
                                                                handleChange(e);
                                                                dispatch(updateFieldValue(field.id, e.target.value));
                                                            }}
                                                        />
                                                        {opt}
                                                    </label>
                                                ))}
                                            </div>
                                        ) : field.type === 'select' ? (
                                            <Field
                                                as="select"
                                                name={field.id}
                                                className="w-full bg-white text-slate-800 border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 transition-colors"
                                                onChange={(e) => {
                                                    handleChange(e);
                                                    dispatch(updateFieldValue(field.id, e.target.value));
                                                }}
                                            >
                                                {field.options?.map((opt) => (
                                                    <option key={opt} value={opt} className="bg-white text-slate-800">{opt}</option>
                                                ))}
                                            </Field>
                                        ) : (
                                            <Field
                                                type={field.type}
                                                name={field.id}
                                                className="w-full bg-white text-slate-800 border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 transition-colors placeholder-slate-400"
                                                placeholder={`Enter ${field.label}`}
                                                onChange={(e) => {
                                                    handleChange(e);
                                                    dispatch(updateFieldValue(field.id, e.target.value));
                                                }}
                                            />
                                        )}

                                        <ErrorMessage name={field.id}>
                                            {(msg) => (
                                                <div className="mt-2 text-xs text-rose-600 flex items-center gap-1 font-medium">
                                                    <Info className="w-3.5 h-3.5" /> {msg}
                                                </div>
                                            )}
                                        </ErrorMessage>
                                    </motion.div>
                                );
                            })}

                            <button
                                type="submit"
                                className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm py-3 px-4 rounded-xl shadow-md shadow-indigo-600/10 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
                            >
                                <ShieldCheck className="w-4 h-4" /> Finalize Service Records Verification
                            </button>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    );
}