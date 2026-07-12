import React, { useState, useEffect } from 'react'
import { 
    Dialog, DialogTitle, DialogContent, DialogActions, 
    TextField, Button, Alert, Box 
} from '@mui/material'
import type { LibroResponse } from '../models/libro.types'

interface FormLibroModalProps {
    open: boolean
    onClose: () => void
    libroEditar: LibroResponse | null
    onGuardar: (nombre: string, descripcion: string) => Promise<void>
}

export default function FormLibroModal({ open, onClose, libroEditar, onGuardar }: FormLibroModalProps) {
    const [nombre, setNombre] = useState<string>('')
    const [descripcion, setDescripcion] = useState<string>('')
    
    const [nombreError, setNombreError] = useState<string>('')
    const [descripcionError, setDescripcionError] = useState<string>('')
    const [formApiError, setFormApiError] = useState<string>('')
    const [submitting, setSubmitting] = useState<boolean>(false)

    // Efecto para rellenar los campos si entra en modo edición
    useEffect(() => {
        if (open) {
            setNombre(libroEditar ? libroEditar.nombre : '')
            setDescripcion(libroEditar ? libroEditar.descripcion : '')
            setNombreError('')
            setDescripcionError('')
            setFormApiError('')
        }
    }, [open, libroEditar])

    const handleSubmit = async (e: React.SyntheticEvent) => {
        e.preventDefault()
        setNombreError('')
        setDescripcionError('')
        setFormApiError('')

        let isValid = true

        if (!nombre.trim()) {
            setNombreError('El nombre es obligatorio')
            isValid = false
        } else if (nombre.length > 30) {
            setNombreError('El nombre no puede superar los 30 caracteres')
            isValid = false
        }

        if (!descripcion.trim()) {
            setDescripcionError('La descripción es obligatoria')
            isValid = false
        } else if (descripcion.length < 10 || descripcion.length > 100) {
            setDescripcionError('La descripción debe tener entre 10 y 100 caracteres')
            isValid = false
        }

        if (!isValid) return

        setSubmitting(true)
        try {
            await onGuardar(nombre, descripcion)
            onClose()
        } catch (err: any) {
            console.error(err)
            if (err.response?.data?.detail) {
                setFormApiError(err.response.data.detail)
            } else {
                setFormApiError('No se pudo guardar el libro. Intentá de nuevo.')
            }
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
            <DialogTitle sx={{ fontWeight: 'bold' }}>
                {libroEditar ? 'Editar Libro' : 'Añadir Nuevo Libro'}
            </DialogTitle>
            
            <Box component="form" onSubmit={handleSubmit} noValidate>
                <DialogContent dividers>
                    {formApiError && (
                        <Alert severity="error" sx={{ mb: 2 }}>{formApiError}</Alert>
                    )}

                    <TextField
                        margin="normal"
                        required
                        fullWidth
                        id="nombre"
                        label="Nombre del Libro"
                        name="nombre"
                        autoFocus={!libroEditar}
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        error={Boolean(nombreError)}
                        helperText={nombreError || `${nombre.length}/30 carac.`}
                        slotProps={{ htmlInput: { maxLength: 30 } }}
                        disabled={submitting}
                    />

                    <TextField
                        margin="normal"
                        required
                        fullWidth
                        id="descripcion"
                        label="Descripción"
                        name="descripcion"
                        multiline
                        rows={3}
                        value={descripcion}
                        onChange={(e) => setDescripcion(e.target.value)}
                        error={Boolean(descripcionError)}
                        helperText={descripcionError || `${descripcion.length}/100 carac. (Min 10)`}
                        slotProps={{ htmlInput: { maxLength: 100 } }}
                        disabled={submitting}
                    />
                </DialogContent>

                <DialogActions sx={{ px: 3, py: 2 }}>
                    <Button onClick={onClose} color="inherit" disabled={submitting}>
                        Cancelar
                    </Button>
                    <Button type="submit" variant="contained" color="primary" disabled={submitting}>
                        {libroEditar ? 'Guardar Cambios' : 'Agregar'}
                    </Button>
                </DialogActions>
            </Box>
        </Dialog>
    )
}