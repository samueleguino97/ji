import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Download, Plus, Trash2, Check, X, Search,
  Copy, LogOut, Calendar, UserCheck, Settings, Clock,
  Church, Sparkles, Music, Utensils, PartyPopper, Heart,
  Save, Edit2, PlusCircle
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

interface ScheduleItem {
  time: string;
  event: string;
  description: string;
  icon?: string;
}

const EnhancedAdminPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'guests' | 'config'>('guests');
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
  
  // Wedding Config States
  const [weddingConfig, setWeddingConfig] = useState<any>(null);
  const [isLoadingConfig, setIsLoadingConfig] = useState(false);
  const [isSavingConfig, setIsSavingConfig] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(false);
  const [scheduleItems, setScheduleItems] = useState<ScheduleItem[]>([]);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchGuests();
      fetchWeddingConfig();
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

  const fetchWeddingConfig = async () => {
    setIsLoadingConfig(true);
    try {
      const response = await fetch('/api/wedding-config');
      if (!response.ok) throw new Error('Failed to fetch');
      const data = await response.json();
      setWeddingConfig(data);
      setScheduleItems(data.details?.schedule || []);
    } catch (error) {
      console.error('Error fetching config:', error);
    } finally {
      setIsLoadingConfig(false);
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
      console.error('Error logging in:', error);
      alert('Error al iniciar sesión');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { 
      method: 'POST',
      credentials: 'include'
    });
    setIsAuthenticated(false);
  };

  const handleAddGuest = async () => {
    if (!newGuestName.trim()) return;
    
    setIsAddingGuest(true);
    try {
      const response = await fetch('/api/guests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          name: newGuestName.trim(),
          maxGuests: newGuestMaxGuests
        })
      });
      
      if (response.ok) {
        const newGuest = await response.json();
        setGuests([...guests, newGuest]);
        setNewGuestName('');
        setNewGuestMaxGuests(2);
        setShowAddGuest(false);
      }
    } catch (error) {
      console.error('Error adding guest:', error);
      alert('Error al agregar invitado');
    } finally {
      setIsAddingGuest(false);
    }
  };

  const handleDeleteGuest = async (guestId: string) => {
    setIsDeletingGuest(guestId);
    try {
      const response = await fetch(`/api/guests/${guestId}`, {
        method: 'DELETE'
      });
      
      if (response.ok) {
        setGuests(guests.filter(g => g.id !== guestId));
        setShowDeleteConfirm(null);
      }
    } catch (error) {
      console.error('Error deleting guest:', error);
      alert('Error al eliminar invitado');
    } finally {
      setIsDeletingGuest(null);
    }
  };

  const copyInvitationLink = (guestId: string) => {
    const link = `${window.location.origin}/?invitee=${guestId}`;
    navigator.clipboard.writeText(link);
    setCopiedGuestId(guestId);
    setTimeout(() => setCopiedGuestId(null), 2000);
  };

  const exportToCSV = () => {
    const csv = [
      ['Nombre', 'Estado', 'Confirmados', 'Máximo', 'Mensaje', 'Fecha RSVP'],
      ...guests.map(g => [
        g.name,
        g.confirmed ? (g.attending ? 'Asistirá' : 'No asistirá') : 'Pendiente',
        g.guestCount || '-',
        g.maxGuests || 2,
        g.message || '-',
        g.rsvpDate ? format(new Date(g.rsvpDate), "d 'de' MMMM yyyy HH:mm", { locale: es }) : '-'
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `invitados_boda_${format(new Date(), 'yyyy-MM-dd')}.csv`;
    a.click();
  };

  // Schedule Management Functions
  const handleAddScheduleItem = () => {
    setScheduleItems([...scheduleItems, { time: '', event: '', description: '' }]);
  };

  const handleUpdateScheduleItem = (index: number, field: keyof ScheduleItem, value: string) => {
    const updated = [...scheduleItems];
    updated[index] = { ...updated[index], [field]: value };
    setScheduleItems(updated);
  };

  const handleRemoveScheduleItem = (index: number) => {
    setScheduleItems(scheduleItems.filter((_, i) => i !== index));
  };

  const handleSaveSchedule = async () => {
    setIsSavingConfig(true);
    try {
      const updatedConfig = {
        ...weddingConfig,
        details: {
          ...weddingConfig.details,
          schedule: scheduleItems.filter(item => item.time && item.event)
        }
      };

      const response = await fetch('/api/wedding-config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedConfig)
      });

      if (response.ok) {
        setWeddingConfig(updatedConfig);
        setEditingSchedule(false);
        alert('Itinerario actualizado exitosamente');
      }
    } catch (error) {
      console.error('Error saving schedule:', error);
      alert('Error al guardar el itinerario');
    } finally {
      setIsSavingConfig(false);
    }
  };

  const getIconForEvent = (eventName: string) => {
    const eventLower = eventName.toLowerCase();
    if (eventLower.includes('llegada') || eventLower.includes('invitados')) {
      return <Users className="w-5 h-5 text-gold-600" />;
    } else if (eventLower.includes('ceremonia')) {
      return <Church className="w-5 h-5 text-gold-600" />;
    } else if (eventLower.includes('cóctel') || eventLower.includes('cocktail')) {
      return <Sparkles className="w-5 h-5 text-gold-600" />;
    } else if (eventLower.includes('recepción') || eventLower.includes('cena')) {
      return <Utensils className="w-5 h-5 text-gold-600" />;
    } else if (eventLower.includes('baile') || eventLower.includes('música')) {
      return <Music className="w-5 h-5 text-gold-600" />;
    } else if (eventLower.includes('despedida') || eventLower.includes('final')) {
      return <PartyPopper className="w-5 h-5 text-gold-600" />;
    }
    return <Heart className="w-5 h-5 text-gold-600" />;
  };

  const stats = {
    totalInvited: guests.length,
    confirmed: guests.filter(g => g.confirmed).length,
    attending: guests.filter(g => g.attending).length,
    notAttending: guests.filter(g => g.confirmed && !g.attending).length,
    pending: guests.filter(g => !g.confirmed).length,
    totalGuests: guests.reduce((sum, g) => sum + (g.guestCount || 0), 0)
  };

  // Loading state
  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-rose-50 to-white flex items-center justify-center">
        <LoadingSpinner size="large" text="Verificando sesión..." />
      </div>
    );
  }

  // Login form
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
              className="w-full bg-gold-500 text-white py-3 rounded-lg font-semibold hover:bg-gold-600 transition-colors disabled:opacity-50"
            >
              {isLoggingIn ? 'Ingresando...' : 'Ingresar'}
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

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <div className="flex space-x-4 border-b">
          <button
            onClick={() => setActiveTab('guests')}
            className={`pb-3 px-4 font-medium transition-colors ${
              activeTab === 'guests' 
                ? 'text-gold-600 border-b-2 border-gold-600' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5" />
              <span>Invitados</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab('config')}
            className={`pb-3 px-4 font-medium transition-colors ${
              activeTab === 'config' 
                ? 'text-gold-600 border-b-2 border-gold-600' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <div className="flex items-center space-x-2">
              <Settings className="w-5 h-5" />
              <span>Configuración</span>
            </div>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'guests' ? (
          <>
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
                              {guest.guestCount || '-'}
                            </td>
                            <td className="py-3 px-4">
                              {guest.maxGuests || 2}
                            </td>
                            <td className="py-3 px-4">
                              {guest.message || '-'}
                            </td>
                            <td className="py-3 px-4">
                              {guest.rsvpDate ? format(new Date(guest.rsvpDate), "d 'de' MMM", { locale: es }) : '-'}
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => copyInvitationLink(guest.id)}
                                  className="text-blue-600 hover:text-blue-800"
                                >
                                  {copiedGuestId === guest.id ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                                </button>
                                <button
                                  onClick={() => setShowDeleteConfirm(guest.id)}
                                  className="text-red-600 hover:text-red-800"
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
              </div>
            </div>
          </>
        ) : (
          /* Configuration Tab */
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-800">Itinerario del Evento</h2>
              {!editingSchedule ? (
                <button
                  onClick={() => setEditingSchedule(true)}
                  className="flex items-center space-x-2 bg-gold-500 text-white px-4 py-2 rounded-lg hover:bg-gold-600"
                >
                  <Edit2 className="w-5 h-5" />
                  <span>Editar</span>
                </button>
              ) : (
                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      setScheduleItems(weddingConfig.details?.schedule || []);
                      setEditingSchedule(false);
                    }}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleSaveSchedule}
                    disabled={isSavingConfig}
                    className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
                  >
                    <Save className="w-5 h-5" />
                    <span>{isSavingConfig ? 'Guardando...' : 'Guardar'}</span>
                  </button>
                </div>
              )}
            </div>

            {isLoadingConfig ? (
              <div className="flex justify-center py-8">
                <LoadingSpinner size="medium" />
              </div>
            ) : (
              <div className="space-y-4">
                {editingSchedule ? (
                  <>
                    {scheduleItems.map((item, index) => (
                      <div key={index} className="flex items-start space-x-4 p-4 border rounded-lg">
                        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                          <input
                            type="text"
                            value={item.time}
                            onChange={(e) => handleUpdateScheduleItem(index, 'time', e.target.value)}
                            placeholder="Hora (ej: 4:00 PM)"
                            className="px-3 py-2 border border-gray-300 rounded-lg"
                          />
                          <input
                            type="text"
                            value={item.event}
                            onChange={(e) => handleUpdateScheduleItem(index, 'event', e.target.value)}
                            placeholder="Evento"
                            className="px-3 py-2 border border-gray-300 rounded-lg"
                          />
                          <input
                            type="text"
                            value={item.description}
                            onChange={(e) => handleUpdateScheduleItem(index, 'description', e.target.value)}
                            placeholder="Descripción"
                            className="px-3 py-2 border border-gray-300 rounded-lg"
                          />
                        </div>
                        <button
                          onClick={() => handleRemoveScheduleItem(index)}
                          className="text-red-600 hover:text-red-800 mt-2"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={handleAddScheduleItem}
                      className="flex items-center space-x-2 text-gold-600 hover:text-gold-700"
                    >
                      <PlusCircle className="w-5 h-5" />
                      <span>Agregar Evento</span>
                    </button>
                  </>
                ) : (
                  scheduleItems.map((item, index) => (
                    <div key={index} className="flex items-center space-x-4 p-4 hover:bg-gray-50 rounded-lg">
                      <div className="w-24 text-right font-semibold text-gold-600">
                        {item.time}
                      </div>
                      <div className="w-px h-12 bg-gold-300"></div>
                      <div className="flex items-center justify-center w-12 h-12 bg-gold-50 rounded-full">
                        {getIconForEvent(item.event)}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-800">{item.event}</p>
                        <p className="text-sm text-gray-600">{item.description}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Add Guest Modal */}
      <AnimatePresence>
        {showAddGuest && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-white rounded-lg p-6 max-w-md w-full"
            >
              <h3 className="text-xl font-semibold mb-4">Agregar Invitado</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2">Nombre</label>
                  <input
                    type="text"
                    value={newGuestName}
                    onChange={(e) => setNewGuestName(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    placeholder="Nombre del invitado"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Máximo de acompañantes</label>
                  <input
                    type="number"
                    value={newGuestMaxGuests}
                    onChange={(e) => setNewGuestMaxGuests(parseInt(e.target.value) || 1)}
                    min="1"
                    max="10"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowAddGuest(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleAddGuest}
                    disabled={isAddingGuest || !newGuestName.trim()}
                    className="flex-1 bg-gold-500 text-white px-4 py-2 rounded-lg hover:bg-gold-600 disabled:opacity-50"
                  >
                    {isAddingGuest ? 'Agregando...' : 'Agregar'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showDeleteConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-white rounded-lg p-6 max-w-sm w-full"
            >
              <h3 className="text-xl font-semibold mb-4">Confirmar Eliminación</h3>
              <p className="text-gray-600 mb-6">¿Estás seguro de que deseas eliminar este invitado?</p>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowDeleteConfirm(null)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => handleDeleteGuest(showDeleteConfirm)}
                  disabled={isDeletingGuest === showDeleteConfirm}
                  className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 disabled:opacity-50"
                >
                  {isDeletingGuest === showDeleteConfirm ? 'Eliminando...' : 'Eliminar'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EnhancedAdminPanel;