import React, { useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Document, Page, pdfjs } from 'react-pdf';
import { motion, AnimatePresence } from 'framer-motion';
import { setActiveField } from '../store/action';

import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export default function PdfViewer({ pdfUrl }) {
    const dispatch = useDispatch();
    const schema = useSelector((state) => state.schema);
    const activeFieldId = useSelector((state) => state.activeFieldId);
    console.log('activeFieldId', activeFieldId)
    const pdfContainerRef = useRef(null);
    const activeOverlayRef = useRef(null);

    useEffect(() => {
        if (activeFieldId && activeOverlayRef.current && pdfContainerRef.current) {
            const container = pdfContainerRef.current;
            const overlay = activeOverlayRef.current;
            container.scrollTo({
                top: overlay.offsetTop - container.clientHeight / 3,
                behavior: 'smooth',
            });
        }
    }, [activeFieldId]);

    return (
        <div className="flex flex-col h-full bg-white border-r border-slate-200 overflow-hidden">
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center shrink-0">
                <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wide"> PDF Viewer </h2>
            </div>

            <div ref={pdfContainerRef} className="flex-1 overflow-y-auto p-8 flex justify-center relative bg-slate-100/60 scroll-smooth">
                <div className="relative shadow-xl rounded border border-slate-200 bg-white h-fit">
                    <Document file={pdfUrl} loading={<div className="p-20 text-slate-500 text-sm font-medium">Parsing PDF layers...</div>}>
                        <Page pageNumber={1} width={620} renderTextLayer={false} renderAnnotationLayer={false} />
                    </Document>

                    <div className="absolute inset-0 pointer-events-none">
                        {schema.fields.map((field) => {
                            const isActive = activeFieldId === field.id;
                            const { top, left, width, height } = field.boundingBox;
                            return (
                                <div
                                    key={field.id}
                                    ref={isActive ? activeOverlayRef : null}
                                    className="absolute pointer-events-auto cursor-pointer"
                                    style={{ top: `${top}%`, left: `${left}%`, width: `${width}%`, height: `${height}%` }}
                                    onClick={() => dispatch(setActiveField(field.id))}
                                >

                                    <div className={`absolute inset-0 rounded border ${isActive ? 'border-transparent' : 'border-indigo-400/40 bg-indigo-500/5 hover:bg-indigo-500/10'}`} />
                                    <AnimatePresence>
                                        {isActive && (
                                            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1.04, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="absolute -inset-1.5 rounded border-2 border-indigo-600 bg-indigo-600/10 shadow-[0_0_15px_rgba(79,70,229,0.3)] z-20">
                                                <span className="absolute -top-6 left-0 bg-indigo-600 text-white font-semibold text-[10px] px-1.5 py-0.5 rounded whitespace-nowrap shadow-sm">
                                                    {field.label}
                                                </span>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}