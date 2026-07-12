import React, { useEffect, useState } from 'react'
import { 
    Container, Typography, Paper, Table, TableBody, TableCell, TextField,
    TableContainer, TableHead, TableRow, TablePagination, Button, Box,
    CircularProgress, Alert, Dialog, DialogTitle, DialogContent, DialogActions, DialogContentText
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import { libroService } from '../services/libroService'
import type { LibroResponse } from '../models/libro.types'

export default function MisLibros() {
    const [libros, setLibros] = useState<LibroResponse[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)

    const [page, setPage] = useState<number>(0)
    const [totalRegistros, setTotalRegistros] = useState<number>(0)
    const rowsPerPage = 10

    const [openModal, setOpenModal] = useState<boolean>(false)
    const [nombre, setNombre] = useState<string>('')
    const [descripcion, setDescripcion] = useState<string>('')

    const [nombreError, setNombreError] = useState<string>('')
    const [descripcionError, setDescripcionError] = useState<string>('')
    const [formApiError, setFormApiError] = useState<string>('')

    const [libroEditar, setLibroEditar] = useState<LibroResponse | null>(null)

    const [openDeleteModal, setOpenDeleteModal] = useState<boolean>(false)
    const [libroEliminar, setLibroEliminar] = useState<LibroResponse | null>(null)
    const [deleteApiError, setDeleteApiError] = useState<string | null>(null)

    const cargarLibros = async (paginaActual: number) => {
        setLoading(true)
        setError(null)
        try {
            const res = await libroService.getMisLibros(paginaActual)
            setLibros(res.datos || [])
            setTotalRegistros(res.total_registros)
        } catch (err: any) {
            console.error(err)
            setError('Hubo un error al cargar la lista de libros.')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        cargarLibros(page)
    }, [page])

    const handleChangePage = (_event: React.MouseEvent<HTMLButtonElement> | null, newPage: number) => {
        setPage(newPage)
    }

    const handleOpenModal = () => {
        setOpenModal(true)
    }

    const handleOpenEditar = (libro: LibroResponse) => {
        setLibroEditar(libro)
        setNombre(libro.nombre)
        setDescripcion(libro.descripcion)
        setOpenModal(true)
    }

    const handleCloseModal = () => {
        setOpenModal(false)
        
        setNombre('')
        setDescripcion('')
        setNombreError('')
        setDescripcionError('')
        setFormApiError('')
    }

    const handleOpenEliminar = (libro: LibroResponse) => {
        setLibroEliminar(libro)
        setOpenDeleteModal(true)
    }

    const handleCloseDeleteModal = () => {
        setOpenDeleteModal(false)
        setLibroEliminar(null)
        setDeleteApiError(null)
    }

    const handleConfirmarEliminar = async () => {
        if (!libroEliminar) return
        setDeleteApiError(null)

        try {
            // Ejecutamos la baja en el backend
            await libroService.deleteLibro(libroEliminar.id)
            
            handleCloseDeleteModal()
            // Recargamos la lista. Si borramos el último registro de una página, idealmente se recalculaba,
            // pero manteniendo 'page' refresca la grilla al instante.
            cargarLibros(page) 
        } catch (err: any) {
            console.error(err)
            if (err.response && err.response.data && err.response.data.detail) {
                setDeleteApiError(err.response.data.detail)
            } else {
                setDeleteApiError('No se pudo eliminar el libro. Intentá de nuevo.')
            }
        }
    }
    
    const handleGuardarLibro = async (e: React.SyntheticEvent) => {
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

        try {
            if (libroEditar) {
                await libroService.updateLibro(libroEditar.id, { nombre, descripcion })
            } else {
                await libroService.createLibro({ nombre, descripcion })
            }
            
            handleCloseModal()
            cargarLibros(page) 
        } catch (err: any) {
            console.error(err)
            if (err.response && err.response.data && err.response.data.detail) {
                setFormApiError(err.response.data.detail)
            } else {
                setFormApiError('No se pudo guardar el libro. Intentá de nuevo.')
            }
        }
    }

    return (
        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h4" component="h1" sx={{ fontWeight: "bold" }}>
                    Mis Libros
                </Typography>

                <Button variant="contained" color="primary" onClick={handleOpenModal}>
                    Añadir Libro
                </Button>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <CircularProgress />
                </Box>
            ) : (
                <TableContainer component={Paper} elevation={3} sx={{ borderRadius: 2 }}>
                <Table sx={{ minWidth: 650 }} aria-label="tabla de libros">
                    <TableHead sx={{ bgcolor: 'action.hover' }}>
                    <TableRow>
                        <TableCell style={{ fontWeight: 'bold' }}>Nombre</TableCell>
                        <TableCell style={{ fontWeight: 'bold' }}>Descripción</TableCell>
                        <TableCell style={{ fontWeight: 'bold' }} align="center">Acciones</TableCell>
                    </TableRow>
                    </TableHead>
                    <TableBody>
                    {libros.length === 0 ? (
                        <TableRow>
                        <TableCell colSpan={3} align="center">
                            No tenés ningún libro registrado todavía.
                        </TableCell>
                        </TableRow>
                    ) : (
                        libros.map((libro) => (
                        <TableRow key={libro.id} hover>
                            <TableCell sx={{ fontWeight: 'medium' }}>{libro.nombre}</TableCell>
                            <TableCell>{libro.descripcion}</TableCell>
                            <TableCell align="center">
                            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
                                <Button
                                size="small"
                                variant="text"
                                startIcon={<EditIcon />}
                                color="info"
                                onClick={() => handleOpenEditar(libro)}
                                >
                                    Editar
                                </Button>
                                <Button
                                    size="small"
                                    variant="text"
                                    startIcon={<DeleteIcon />}
                                    color="error"
                                    onClick={() => handleOpenEliminar(libro)}
                                >
                                    Borrar
                                </Button>
                            </Box>
                            </TableCell>
                        </TableRow>
                        ))
                    )}
                    </TableBody>
                </Table>
                
                {/* Componente nativo de paginación de Material UI */}
                <TablePagination
                    rowsPerPageOptions={[10]} // Bloqueado de a 10 filas por el requerimiento
                    component="div"
                    count={totalRegistros}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    labelDisplayedRows={({ from, to, count }) => `${from}-${to} de ${count}`}
                />
                </TableContainer>
            )}

            <Dialog open={openModal} onClose={handleCloseModal} maxWidth="xs" fullWidth>
                <DialogTitle sx={{ fontWeight: 'bold' }}>
                    {libroEditar ? 'Editar Libro' : 'Añadir Nuevo Libro'}
                </DialogTitle>
                
                <Box component="form" onSubmit={handleGuardarLibro} noValidate>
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
                        />
                    </DialogContent>

                    <DialogActions sx={{ px: 3, py: 2 }}>
                        <Button onClick={handleCloseModal} color="error">
                            Cancelar
                        </Button>
                        <Button type="submit" variant="contained" color="primary">
                            {libroEditar ? 'Guardar Cambios' : 'Agregar'}
                        </Button>
                    </DialogActions>
                </Box>
            </Dialog>

            <Dialog
                open={openDeleteModal}
                onClose={handleCloseDeleteModal}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
                maxWidth="xs"
                fullWidth
            >
                <DialogTitle id="alert-dialog-title" sx={{ fontWeight: 'bold' }}>
                    ¿Eliminar este libro?
                </DialogTitle>
                <DialogContent>
                    {deleteApiError && (
                        <Alert severity="error" sx={{ mb: 2 }}>{deleteApiError}</Alert>
                    )}
                    <DialogContentText id="alert-dialog-description">
                        ¿Estás seguro de que querés eliminar el libro <strong>"{libroEliminar?.nombre}"</strong>? 
                        Esta acción no se puede deshacer.
                    </DialogContentText>
                </DialogContent>
                <DialogActions sx={{ px: 3, py: 2 }}>
                    <Button onClick={handleCloseDeleteModal} color="primary">
                        Cancelar
                    </Button>
                    <Button onClick={handleConfirmarEliminar} variant="contained" color="error" autoFocus>
                        Eliminar
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    )
}