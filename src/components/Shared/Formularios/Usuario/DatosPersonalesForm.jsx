import React from 'react';
import { IdentificationIcon } from '@heroicons/react/24/outline';
import { onlyLetters } from 'utilities/Validations/validations';

const DatosPersonalesForm = ({ data, handleNestedChange, isEditing = false }) => {
    const d = data.datos;
    const onD = (field, value) => handleNestedChange('datos', field, value);
    const inputClass = "w-full p-3 text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-red outline-none";

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-full">
            <h3 className="text-base font-black text-slate-800 flex items-center gap-2 mb-5 uppercase tracking-wide">
                <IdentificationIcon className="w-5 h-5 text-brand-red" /> Datos Personales
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Nombres *</label>
                    <input
                        type="text"
                        value={d.nombre || ''}
                        onChange={(e) => onD('nombre', onlyLetters(e.target.value))}
                        className={inputClass}
                        required
                    />
                </div>
                <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Ap. Paterno *</label>
                    <input
                        type="text"
                        value={d.apellidoPaterno || ''}
                        onChange={(e) => onD('apellidoPaterno', onlyLetters(e.target.value))}
                        className={inputClass}
                        required
                    />
                </div>
                <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">Ap. Materno *</label>
                    <input
                        type="text"
                        value={d.apellidoMaterno || ''}
                        onChange={(e) => onD('apellidoMaterno', onlyLetters(e.target.value))}
                        className={inputClass}
                        required
                    />
                </div>
                <div className="sm:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">F. Nacimiento *</label>
                    <input
                        type="date"
                        value={d.fechaNacimiento || ''}
                        onChange={(e) => onD('fechaNacimiento', e.target.value)}
                        className={inputClass}
                        required
                    />
                </div>
            </div>
        </div>
    );
};

export default DatosPersonalesForm;