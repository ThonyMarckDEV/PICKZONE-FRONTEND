import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { show, update } from 'services/clienteService';
import { handleApiError } from 'utilities/Errors/apiErrorHandler';

export const useUpdate = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [loading, setSaving] = useState(true);
    const [saving,  setLoading] = useState(false);
    const [alert,   setAlert]  = useState(null);

    const [formData, setFormData] = useState({
        datos: {
            nombre:          '',
            apellidoPaterno: '',
            apellidoMaterno: '',
            fechaNacimiento: '',
        },
        usuario: { username: '', password: '', password_confirmation: '' },
    });

    useEffect(() => {
        const loadUsuario = async () => {
            try {
                const response = await show(id);
                const data = response.data || response;

                setFormData({
                    datos: {
                        nombre:          data.datos?.nombre          || '',
                        apellidoPaterno: data.datos?.apellidoPaterno || '',
                        apellidoMaterno: data.datos?.apellidoMaterno || '',
                        fechaNacimiento: data.datos?.fechaNacimiento || '',
                    },
                    usuario: {
                        username:              data.usuario?.username || '',
                        password:              '',
                        password_confirmation: ''
                    },
                });
            } catch (err) {
                setAlert(handleApiError(err, 'No se pudo cargar la información del usuario.'));
            } finally {
                setSaving(false);
            }
        };
        if (id) loadUsuario();
    }, [id]);

    const handleNestedChange = (section, field, value) => {
        if (field === null) {
            setFormData(prev => ({ ...prev, [section]: value }));
        } else {
            setFormData(prev => ({ ...prev, [section]: { ...prev[section], [field]: value } }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.usuario.password && formData.usuario.password !== formData.usuario.password_confirmation) {
            return setAlert({ type: 'error', message: 'Las contraseñas no coinciden.' });
        }

        setLoading(true);
        setAlert(null);
        try {
            await update(id, formData);
            setAlert({ type: 'success', message: 'Usuario actualizado correctamente.' });
            setTimeout(() => navigate('/usuario/listar'), 1500);
        } catch (err) {
            setAlert(handleApiError(err, 'Error al actualizar el usuario'));
        } finally {
            setLoading(false);
        }
    };

    return { formData, setFormData, loading, saving, alert, setAlert, handleNestedChange, handleSubmit, navigate };
};