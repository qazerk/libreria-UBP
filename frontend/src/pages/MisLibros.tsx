import React, { useEffect, useState } from 'react'
import { 
    Container, Typography, Paper, Table, TableBody, TableCell,
    TableContainer, TableHead, TableRow, TablePagination, Button, Box,
    CircularProgress, Alert
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import { libroService } from '../services/libroService'
import type { LibroResponse } from '../models/libro.types'
import FormLibroModal from '../components/FormLibroModal'
import ConfirmDeleteModal from '../components/ConfirmDeleteModal'

export default function MisLibros() {
    const [libros, setLibros] = useState<LibroResponse[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)

    const [page, setPage] = useState<number>(0)
    const [totalRegistros, setTotalRegistros] = useState<number>(0)
    const rowsPerPage = 10

    const [openFormModal, setOpenFormModal] = useState<boolean>(false)
    const [openDeleteModal, setOpenDeleteModal] = useState<boolean>(false)
    
    const [libroEditar, setLibroEditar] = useState<LibroResponse | null>(null)
    const [libroEliminar, setLibroEliminar] = useState<LibroResponse | null>(null)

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

    const handleOpenAlta = () => {
        setLibroEditar(null)
        setOpenFormModal(true)
    }

    const handleOpenEditar = (libro: LibroResponse) => {
        setLibroEditar(libro)
        setOpenFormModal(true)
    }

    const handleOpenEliminar = (libro: LibroResponse) => {
        setLibroEliminar(libro)
        setOpenDeleteModal(true)
    }

    const handleGuardarLibro = async (nombre: string, descripcion: string) => {
        if (libroEditar) {
            await libroService.updateLibro(libroEditar.id, { nombre, descripcion })
        } else {
            await libroService.createLibro({ nombre, descripcion })
        }
        cargarLibros(page)
    }

    const handleConfirmarEliminar = async () => {
        if (libroEliminar) {
            await libroService.deleteLibro(libroEliminar.id)
            cargarLibros(page)
        }
    }

    return (
        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h4" component="h1" sx={{ fontWeight: "bold" }}>
                    Mis Libros
                </Typography>

                <Button variant="contained" color="primary" onClick={handleOpenAlta}>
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

            <FormLibroModal 
                open={openFormModal} 
                onClose={() => setOpenFormModal(false)} 
                libroEditar={libroEditar} 
                onGuardar={handleGuardarLibro} 
            />

            <ConfirmDeleteModal 
                open={openDeleteModal} 
                onClose={() => setOpenDeleteModal(false)} 
                libroEliminar={libroEliminar} 
                onConfirmar={handleConfirmarEliminar} 
            />
        </Container>
    )
}