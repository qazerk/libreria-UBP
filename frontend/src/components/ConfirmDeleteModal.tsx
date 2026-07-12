import { useState, useEffect } from 'react'
import { 
    Dialog, DialogTitle, DialogContent, DialogContentText, 
    DialogActions, Button, Alert 
} from '@mui/material'
import type { LibroResponse } from '../models/libro.types'

interface ConfirmDeleteModalProps {
    open: boolean
    onClose: () => void
    libroEliminar: LibroResponse | null
    onConfirmar: () => Promise<void>
}

export default function ConfirmDeleteModal({ open, onClose, libroEliminar, onConfirmar }: ConfirmDeleteModalProps) {
    const [deleteApiError, setDeleteApiError] = useState<string | null>(null)
    const [submitting, setSubmitting] = useState<boolean>(false)

    useEffect(() => {
        if (open) setDeleteApiError(null)
    }, [open])

    const handleConfirmar = async () => {
        setSubmitting(true)
        setDeleteApiError(null)
        try {
            await onConfirmar()
            onClose()
        } catch (err: any) {
            console.error(err)
            if (err.response?.data?.detail) {
                setDeleteApiError(err.response.data.detail)
            } else {
                setDeleteApiError('No se pudo eliminar el libro. Intentá de nuevo.')
            }
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
            <DialogTitle sx={{ fontWeight: 'bold' }}>
                ¿Eliminar este libro?
            </DialogTitle>
            <DialogContent>
                {deleteApiError && (
                    <Alert severity="error" sx={{ mb: 2 }}>{deleteApiError}</Alert>
                )}
                <DialogContentText>
                    ¿Estás seguro de que querés eliminar el libro <strong>"{libroEliminar?.nombre}"</strong>? 
                    Esta acción no se puede deshacer.
                </DialogContentText>
            </DialogContent>
            <DialogActions sx={{ px: 3, py: 2 }}>
                <Button onClick={onClose} color="inherit" disabled={submitting}>
                    Cancelar
                </Button>
                <Button onClick={handleConfirmar} variant="contained" color="error" autoFocus disabled={submitting}>
                    Eliminar
                </Button>
            </DialogActions>
        </Dialog>
    )
}