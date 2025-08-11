import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Download, Plus, Trash2, Check, X, Search,
  Copy, LogOut, Calendar, UserCheck
} from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import LoadingSpinner from '../components/LoadingSpinner';
import TableSkeleton from '../components/TableSkeleton';
import ErrorState from '../components/ErrorState';

interface Guest {
  id: string;
  name: string;
  confirmed: boolean;
  attending?: boolean;
  guestCount?: number;
  maxGuests?: number;
  message?: string;
  rsvpDate?: string;
}

const SimplifiedAdminPanel: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [password, setPassword] = useState('');
  const [guests, setGuests] = useState<Guest[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddGuest, setShowAddGuest] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [newGuestName, setNewGuestName] = useState('');
  const [newGuestMaxGuests, setNewGuestMaxGuests] = useState(2);
  const [isLoadingGuests, setIsLoadingGuests] = useState(false);
  const [isAddingGuest, setIsAddingGuest] = useState(false);
  const [isDeletingGuest, setIsDeletingGuest] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [copiedGuestId, setCopiedGuestId] = useState<string | null>(null);

  useEffect(() => {
    // Check if user is already authenticated
    checkAuthStatus();
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchGuests();
    }
  }, [isAuthenticated]);

  const checkAuthStatus = async () => {
    try {
      const response = await fetch('/api/admin/check', {
        credentials: 'include'
      });
      const data = await response.json();
      if (data.authenticated) {
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Error checking auth:', error);
    } finally {
      setIsCheckingAuth(false);
    }
  };

  const fetchGuests = async () => {
    setIsLoadingGuests(true);
    setLoadError(false);
    try {
      const response = await fetch('/api/guests');
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      setGuests(data);
    } catch (error) {
      console.error('Error fetching guests:', error);
      setLoadError(true);
    } finally {
      setIsLoadingGuests(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ password })
      });
      const data = await response.json();
      if (data.success) {
        setIsAuthenticated(true);
        setPassword('');
      } else {
        alert('Contraseña incorrecta');
      }
    } catch (error) {
      alert('Error al iniciar sesión');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', {
        method: 'POST',
        credentials: 'include'
      });
      setIsAuthenticated(false);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  const handleAddGuest = async () => {
    if (!newGuestName.trim()) return;
    
    setIsAddingGuest(true);
    try {
      const response = await fetch('/api/guests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          name: newGuestName,
          maxGuests: newGuestMaxGuests 
        })
      });
      const newGuest = await response.json();
      setGuests([...guests, newGuest]);
      setNewGuestName('');
      setNewGuestMaxGuests(2);
      setShowAddGuest(false);
    } catch (error) {
      alert('Error al agregar invitado');
    } finally {
      setIsAddingGuest(false);
    }
  };

  const handleDeleteGuest = async (id: string) => {
    setIsDeletingGuest(id);
    try {
      await fetch(`/api/guests/${id}`, { method: 'DELETE' });
      setGuests(guests.filter(g => g.id !== id));
      setShowDeleteConfirm(null);
    } catch (error) {
      alert('Error al eliminar invitado');
    } finally {
      setIsDeletingGuest(null);
    }
  };

  const copyInvitationLink = async (guestId: string) => {
    const baseUrl = window.location.origin;
    const invitationUrl = `${baseUrl}/?invitee=${guestId}`;
    try {
      await navigator.clipboard.writeText(invitationUrl);
      setCopiedGuestId(guestId);
      setTimeout(() => {
        setCopiedGuestId(null);
      }, 2000);
    } catch (err) {
      alert('Error al copiar el enlace');
    }
  };

  const exportToCSV = () => {
    const headers = ['Nombre', 'Confirmado', 'Asistirá', 'Número de Personas', 'Mensaje', 'Fecha RSVP'];
    const rows = guests.map(g => [
      g.name,
      g.confirmed ? 'Sí' : 'No',
      g.attending === true ? 'Sí' : g.attending === false ? 'No' : 'Pendiente',
      g.guestCount || '',
      g.message || '',
      g.rsvpDate ? format(new Date(g.rsvpDate), 'dd/MM/yyyy HH:mm') : ''
    ]);
    
    const csvContent = [headers, ...rows]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `invitados-boda-${format(new Date(), 'yyyy-MM-dd')}.csv`;
    a.click();
  };

  const stats = {
    totalInvited: guests.length,
    confirmed: guests.filter(g => g.confirmed).length,
    attending: guests.filter(g => g.attending === true).length,
    notAttending: guests.filter(g => g.attending === false).length,
    pending: guests.filter(g => !g.confirmed).length,
    totalGuests: guests.reduce((sum, g) => sum + (g.guestCount || 0), 0)
  };

  // Show loading while checking auth
  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-rose-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-gold-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Verificando sesión...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-rose-50 to-white flex items-center justify-center px-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full"
        >
          <h2 className="text-3xl font-serif text-gray-800 mb-6 text-center">Acceso Administrador</h2>
          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Contraseña</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500"
                placeholder="Ingresa la contraseña"
              />
              <p className="text-xs text-gray-500 mt-2">Pista: wedding2024</p>
            </div>
            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full bg-gold-500 text-white py-3 rounded-lg font-semibold hover:bg-gold-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isLoggingIn ? (
                <>
                  <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Ingresando...
                </>
              ) : (
                'Ingresar'
              )}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-serif text-gray-800">Panel de Administración - Boda</h1>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800"
            >
              <LogOut className="w-5 h-5" />
              <span>Salir</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8 text-blue-500" />
              <span className="text-2xl font-bold text-gray-800">{stats.totalInvited}</span>
            </div>
            <h3 className="text-sm text-gray-600">Total Invitados</h3>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <UserCheck className="w-8 h-8 text-green-500" />
              <span className="text-2xl font-bold text-gray-800">{stats.confirmed}</span>
            </div>
            <h3 className="text-sm text-gray-600">Confirmados</h3>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <Check className="w-8 h-8 text-green-600" />
              <span className="text-2xl font-bold text-gray-800">{stats.attending}</span>
            </div>
            <h3 className="text-sm text-gray-600">Asistirán</h3>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <X className="w-8 h-8 text-red-500" />
              <span className="text-2xl font-bold text-gray-800">{stats.notAttending}</span>
            </div>
            <h3 className="text-sm text-gray-600">No Asistirán</h3>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <Calendar className="w-8 h-8 text-yellow-500" />
              <span className="text-2xl font-bold text-gray-800">{stats.pending}</span>
            </div>
            <h3 className="text-sm text-gray-600">Pendientes</h3>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8 text-purple-500" />
              <span className="text-2xl font-bold text-gray-800">{stats.totalGuests}</span>
            </div>
            <h3 className="text-sm text-gray-600">Total Personas</h3>
          </div>
        </div>

        {/* Guest List */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
              <h2 className="text-xl font-semibold text-gray-800">Lista de Invitados</h2>
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
                <div className="relative flex-1 sm:flex-initial">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Buscar..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <button
                  onClick={() => setShowAddGuest(true)}
                  className="flex items-center justify-center space-x-2 bg-gold-500 text-white px-4 py-2 rounded-lg hover:bg-gold-600"
                >
                  <Plus className="w-5 h-5" />
                  <span>Agregar</span>
                </button>
                <button
                  onClick={exportToCSV}
                  className="flex items-center justify-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                >
                  <Download className="w-5 h-5" />
                  <span>CSV</span>
                </button>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            {isLoadingGuests ? (
              <TableSkeleton rows={5} columns={7} />
            ) : loadError ? (
              <ErrorState 
                title="Error al cargar invitados"
                message="No pudimos cargar la lista de invitados. Por favor intenta de nuevo."
                onRetry={fetchGuests}
              />
            ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="text-left py-3 px-4">Nombre</th>
                  <th className="text-left py-3 px-4">Estado</th>
                  <th className="text-left py-3 px-4">Confirmado</th>
                  <th className="text-left py-3 px-4">Máx.</th>
                  <th className="text-left py-3 px-4">Mensaje</th>
                  <th className="text-left py-3 px-4">Fecha</th>
                  <th className="text-left py-3 px-4">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {guests
                  .filter(g => g.name.toLowerCase().includes(searchTerm.toLowerCase()))
                  .map(guest => (
                    <tr key={guest.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium">{guest.name}</td>
                      <td className="py-3 px-4">
                        {guest.confirmed ? (
                          guest.attending ? (
                            <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                              ✓ Asistirá
                            </span>
                          ) : (
                            <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs">
                              ✗ No asistirá
                            </span>
                          )
                        ) : (
                          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">
                            Pendiente
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        {guest.guestCount ? (
                          <span className="font-semibold">{guest.guestCount}</span>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-sm text-gray-600">{guest.maxGuests || 2}</span>
                      </td>
                      <td className="py-3 px-4">
                        {guest.message ? (
                          <span className="text-sm text-gray-600 truncate max-w-xs block">
                            {guest.message}
                          </span>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        {guest.rsvpDate ? (
                          <span className="text-sm">
                            {format(new Date(guest.rsvpDate), "d 'de' MMM, HH:mm", { locale: es })}
                          </span>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => copyInvitationLink(guest.id)}
                            className="text-blue-600 hover:text-blue-800 relative"
                            title="Copiar enlace de invitación"
                          >
                            {copiedGuestId === guest.id ? (
                              <Check className="w-5 h-5 text-green-600" />
                            ) : (
                              <Copy className="w-5 h-5" />
                            )}
                          </button>
                          <button
                            onClick={() => setShowDeleteConfirm(guest.id)}
                            className="text-red-600 hover:text-red-800"
                            title="Eliminar"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
            )}
            {!isLoadingGuests && !loadError && guests.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                No hay invitados registrados aún
              </div>
            )}
          </div>
        </div>

        {/* Add Guest Modal */}
        {showAddGuest && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-lg p-6 max-w-md w-full"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Agregar Invitado</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2">Nombre del Invitado</label>
                  <input
                    type="text"
                    value={newGuestName}
                    onChange={(e) => setNewGuestName(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500"
                    placeholder="Ej: Juan Pérez"
                    autoFocus
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Máximo de Personas Permitidas</label>
                  <div className="flex items-center space-x-4">
                    <button
                      type="button"
                      onClick={() => setNewGuestMaxGuests(Math.max(1, newGuestMaxGuests - 1))}
                      className="w-10 h-10 rounded-full border-2 border-gray-300 hover:border-gold-500 flex items-center justify-center"
                    >
                      -
                    </button>
                    <span className="text-xl font-semibold w-8 text-center">{newGuestMaxGuests}</span>
                    <button
                      type="button"
                      onClick={() => setNewGuestMaxGuests(Math.min(10, newGuestMaxGuests + 1))}
                      className="w-10 h-10 rounded-full border-2 border-gray-300 hover:border-gold-500 flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    El invitado podrá confirmar hasta {newGuestMaxGuests} persona{newGuestMaxGuests > 1 ? 's' : ''}
                  </p>
                </div>
              </div>
              <div className="flex justify-end space-x-4 mt-6">
                <button
                  onClick={() => {
                    setShowAddGuest(false);
                    setNewGuestName('');
                    setNewGuestMaxGuests(2);
                  }}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleAddGuest}
                  disabled={!newGuestName.trim() || isAddingGuest}
                  className="px-4 py-2 bg-gold-500 text-white rounded-lg hover:bg-gold-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                >
                  {isAddingGuest ? (
                    <>
                      <svg className="animate-spin h-4 w-4 mr-2" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Agregando...
                    </>
                  ) : (
                    'Agregar'
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-lg p-6 max-w-sm w-full"
            >
              <div className="mb-4">
                <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
                  <Trash2 className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 text-center mb-2">
                  Confirmar Eliminación
                </h3>
                <p className="text-gray-600 text-center">
                  ¿Estás seguro de que deseas eliminar a{' '}
                  <span className="font-semibold">
                    {guests.find(g => g.id === showDeleteConfirm)?.name}
                  </span>?
                </p>
                <p className="text-sm text-gray-500 text-center mt-2">
                  Esta acción no se puede deshacer.
                </p>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowDeleteConfirm(null)}
                  className="flex-1 px-4 py-2 text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => handleDeleteGuest(showDeleteConfirm)}
                  disabled={isDeletingGuest === showDeleteConfirm}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isDeletingGuest === showDeleteConfirm ? (
                    <>
                      <svg className="animate-spin h-4 w-4 mr-2" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Eliminando...
                    </>
                  ) : (
                    'Eliminar'
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* Copy Success Toast */}
        <AnimatePresence>
          {copiedGuestId && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="fixed bottom-4 right-4 bg-green-600 text-white px-4 py-3 rounded-lg shadow-lg flex items-center space-x-2 z-50"
            >
              <Check className="w-5 h-5" />
              <span>¡Enlace copiado!</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SimplifiedAdminPanel;