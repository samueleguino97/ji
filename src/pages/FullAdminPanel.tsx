import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Download,
  Plus,
  Trash2,
  Check,
  X,
  Search,
  Copy,
  LogOut,
  Calendar,
  UserCheck,
  Settings,
  Clock,
  Church,
  Sparkles,
  Music,
  Utensils,
  PartyPopper,
  Heart,
  Save,
  Edit2,
  PlusCircle,
  Image,
  MapPin,
  Quote,
  Gift,
  Upload,
} from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import LoadingSpinner from "../components/LoadingSpinner";
import TableSkeleton from "../components/TableSkeleton";
import ErrorState from "../components/ErrorState";
import PhotoUpload, { MultiPhotoUpload } from "../components/PhotoUpload";
import SinglePhotoUpload from "../components/SinglePhotoUpload";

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
}

const FullAdminPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"guests" | "config">("guests");
  const [activeConfigSection, setActiveConfigSection] = useState<
    "couple" | "event" | "schedule" | "details" | "gallery" | "gifts"
  >("couple");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [password, setPassword] = useState("");
  const [guests, setGuests] = useState<Guest[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddGuest, setShowAddGuest] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(
    null,
  );
  const [newGuestName, setNewGuestName] = useState("");
  const [newGuestMaxGuests, setNewGuestMaxGuests] = useState(2);
  const [isLoadingGuests, setIsLoadingGuests] = useState(false);
  const [isAddingGuest, setIsAddingGuest] = useState(false);
  const [isDeletingGuest, setIsDeletingGuest] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [copiedGuestId, setCopiedGuestId] = useState<string | null>(null);

  // Wedding Config States
  const [weddingConfig, setWeddingConfig] = useState<any>(null);
  const [editedConfig, setEditedConfig] = useState<any>(null);
  const [isLoadingConfig, setIsLoadingConfig] = useState(false);
  const [isSavingConfig, setIsSavingConfig] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  // Wedding Quote
  const [weddingQuote, setWeddingQuote] = useState({
    text: "El amor no consiste en mirarse el uno al otro, sino en mirar juntos en la misma dirección",
    author: "Antoine de Saint-Exupéry",
  });

  // Gift Management States
  const [gifts, setGifts] = useState<any[]>([]);
  const [isLoadingGifts, setIsLoadingGifts] = useState(false);
  const [showAddGift, setShowAddGift] = useState(false);
  const [editingGift, setEditingGift] = useState<any>(null);
  const [newGift, setNewGift] = useState({
    name: "",
    description: "",
    image: "",
    price: "",
    priority: "medium",
    category: "hogar",
  });

  useEffect(() => {
    checkAuthStatus();
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchGuests();
      fetchWeddingConfig();
      fetchGifts();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (weddingConfig && editedConfig) {
      const configWithQuote = {
        ...editedConfig,
        weddingQuote,
      };
      setHasChanges(
        JSON.stringify(weddingConfig) !== JSON.stringify(configWithQuote),
      );
    }
  }, [weddingConfig, editedConfig, weddingQuote]);

  const checkAuthStatus = async () => {
    try {
      const response = await fetch("/api/admin/check", {
        credentials: "include",
      });
      const data = await response.json();
      if (data.authenticated) {
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error("Error checking auth:", error);
    } finally {
      setIsCheckingAuth(false);
    }
  };

  const fetchGuests = async () => {
    setIsLoadingGuests(true);
    setLoadError(false);
    try {
      const response = await fetch("/api/guests");
      if (!response.ok) throw new Error("Failed to fetch");
      const data = await response.json();
      setGuests(data);
    } catch (error) {
      console.error("Error fetching guests:", error);
      setLoadError(true);
    } finally {
      setIsLoadingGuests(false);
    }
  };

  const fetchWeddingConfig = async () => {
    setIsLoadingConfig(true);
    try {
      const response = await fetch("/api/wedding-config");
      if (!response.ok) throw new Error("Failed to fetch");
      const data = await response.json();
      setWeddingConfig(data);
      setEditedConfig(JSON.parse(JSON.stringify(data))); // Deep clone
      if (data.weddingQuote) {
        setWeddingQuote(data.weddingQuote);
      }
    } catch (error) {
      console.error("Error fetching config:", error);
    } finally {
      setIsLoadingConfig(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ password }),
      });
      const data = await response.json();
      if (data.success) {
        setIsAuthenticated(true);
        setPassword("");
      } else {
        alert("Contraseña incorrecta");
      }
    } catch (error) {
      console.error("Error logging in:", error);
      alert("Error al iniciar sesión");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", {
      method: "POST",
      credentials: "include",
    });
    setIsAuthenticated(false);
  };

  const handleAddGuest = async () => {
    if (!newGuestName.trim()) return;

    setIsAddingGuest(true);
    try {
      const response = await fetch("/api/guests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newGuestName.trim(),
          maxGuests: newGuestMaxGuests,
        }),
      });

      if (response.ok) {
        const newGuest = await response.json();
        setGuests([...guests, newGuest]);
        setNewGuestName("");
        setNewGuestMaxGuests(2);
        setShowAddGuest(false);
      }
    } catch (error) {
      console.error("Error adding guest:", error);
      alert("Error al agregar invitado");
    } finally {
      setIsAddingGuest(false);
    }
  };

  const handleDeleteGuest = async (guestId: string) => {
    setIsDeletingGuest(guestId);
    try {
      const response = await fetch(`/api/guests/${guestId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setGuests(guests.filter((g) => g.id !== guestId));
        setShowDeleteConfirm(null);
      }
    } catch (error) {
      console.error("Error deleting guest:", error);
      alert("Error al eliminar invitado");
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
      ["Nombre", "Estado", "Confirmados", "Máximo", "Mensaje", "Fecha RSVP"],
      ...guests.map((g) => [
        g.name,
        g.confirmed ? (g.attending ? "Asistirá" : "No asistirá") : "Pendiente",
        g.guestCount || "-",
        g.maxGuests || 2,
        g.message || "-",
        g.rsvpDate
          ? format(new Date(g.rsvpDate), "d 'de' MMMM yyyy HH:mm", {
              locale: es,
            })
          : "-",
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `invitados_boda_${format(new Date(), "yyyy-MM-dd")}.csv`;
    a.click();
  };

  const handleSaveConfig = async () => {
    setIsSavingConfig(true);
    try {
      const configToSave = {
        ...editedConfig,
        weddingQuote,
      };

      const response = await fetch("/api/wedding-config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(configToSave),
      });

      if (response.ok) {
        setWeddingConfig(configToSave);
        setHasChanges(false);
        alert("Configuración actualizada exitosamente");
      }
    } catch (error) {
      console.error("Error saving config:", error);
      alert("Error al guardar la configuración");
    } finally {
      setIsSavingConfig(false);
    }
  };

  const updateNestedConfig = (path: string, value: any) => {
    const keys = path.split(".");
    const newConfig = { ...editedConfig };
    let current = newConfig;

    for (let i = 0; i < keys.length - 1; i++) {
      if (!current[keys[i]]) {
        current[keys[i]] = {};
      }
      current = current[keys[i]];
    }

    current[keys[keys.length - 1]] = value;
    setEditedConfig(newConfig);
  };

  // Gift Management Functions
  const fetchGifts = async () => {
    setIsLoadingGifts(true);
    try {
      const response = await fetch("/api/gifts");
      if (!response.ok) throw new Error("Failed to fetch");
      const data = await response.json();
      setGifts(data);
    } catch (error) {
      console.error("Error fetching gifts:", error);
    } finally {
      setIsLoadingGifts(false);
    }
  };

  const handleAddGift = async () => {
    if (!newGift.name.trim()) return;

    try {
      const response = await fetch("/api/gifts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newGift),
      });

      if (response.ok) {
        const gift = await response.json();
        setGifts([...gifts, gift]);
        setNewGift({
          name: "",
          description: "",
          image: "",
          price: "",
          priority: "medium",
          category: "hogar",
        });
        setShowAddGift(false);
      }
    } catch (error) {
      console.error("Error adding gift:", error);
      alert("Error al agregar regalo");
    }
  };

  const handleUpdateGift = async (giftId: string, updates: any) => {
    try {
      const response = await fetch(`/api/gifts/${giftId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });

      if (response.ok) {
        const updatedGift = await response.json();
        setGifts(gifts.map((g) => (g.id === giftId ? updatedGift : g)));
        setEditingGift(null);
      }
    } catch (error) {
      console.error("Error updating gift:", error);
      alert("Error al actualizar regalo");
    }
  };

  const handleDeleteGift = async (giftId: string) => {
    try {
      const response = await fetch(`/api/gifts/${giftId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setGifts(gifts.filter((g) => g.id !== giftId));
      }
    } catch (error) {
      console.error("Error deleting gift:", error);
      alert("Error al eliminar regalo");
    }
  };

  const getIconForEvent = (eventName: string) => {
    const eventLower = eventName.toLowerCase();
    if (eventLower.includes("llegada") || eventLower.includes("invitados")) {
      return <Users className="w-5 h-5 text-gold-600" />;
    } else if (eventLower.includes("ceremonia")) {
      return <Church className="w-5 h-5 text-gold-600" />;
    } else if (
      eventLower.includes("cóctel") ||
      eventLower.includes("cocktail")
    ) {
      return <Sparkles className="w-5 h-5 text-gold-600" />;
    } else if (
      eventLower.includes("recepción") ||
      eventLower.includes("cena")
    ) {
      return <Utensils className="w-5 h-5 text-gold-600" />;
    } else if (eventLower.includes("baile") || eventLower.includes("música")) {
      return <Music className="w-5 h-5 text-gold-600" />;
    } else if (
      eventLower.includes("despedida") ||
      eventLower.includes("final")
    ) {
      return <PartyPopper className="w-5 h-5 text-gold-600" />;
    }
    return <Heart className="w-5 h-5 text-gold-600" />;
  };

  const stats = {
    totalInvited: guests.length,
    confirmed: guests.filter((g) => g.confirmed).length,
    attending: guests.filter((g) => g.attending).length,
    notAttending: guests.filter((g) => g.confirmed && !g.attending).length,
    pending: guests.filter((g) => !g.confirmed).length,
    totalGuests: guests.reduce((sum, g) => sum + (g.guestCount || 0), 0),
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
          <h2 className="text-3xl font-serif text-gray-800 mb-6 text-center">
            Acceso Administrador
          </h2>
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
              {isLoggingIn ? "Ingresando..." : "Ingresar"}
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
            <h1 className="text-2xl font-serif text-gray-800">
              Panel de Administración - Boda
            </h1>
            <div className="flex items-center space-x-4">
              {hasChanges && activeTab === "config" && (
                <span className="text-sm text-orange-600">
                  Cambios sin guardar
                </span>
              )}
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
      </div>

      {/* Main Tabs */}
      <div className="max-w-7xl mx-auto px-4 pt-6">
        <div className="flex space-x-4 border-b">
          <button
            onClick={() => setActiveTab("guests")}
            className={`pb-3 px-4 font-medium transition-colors ${
              activeTab === "guests"
                ? "text-gold-600 border-b-2 border-gold-600"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5" />
              <span>Invitados</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab("config")}
            className={`pb-3 px-4 font-medium transition-colors ${
              activeTab === "config"
                ? "text-gold-600 border-b-2 border-gold-600"
                : "text-gray-600 hover:text-gray-800"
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
        {activeTab === "guests" ? (
          <>
            {/* Stats Dashboard */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-2">
                  <Users className="w-8 h-8 text-blue-500" />
                  <span className="text-2xl font-bold text-gray-800">
                    {stats.totalInvited}
                  </span>
                </div>
                <h3 className="text-sm text-gray-600">Total Invitados</h3>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-2">
                  <UserCheck className="w-8 h-8 text-green-500" />
                  <span className="text-2xl font-bold text-gray-800">
                    {stats.confirmed}
                  </span>
                </div>
                <h3 className="text-sm text-gray-600">Confirmados</h3>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-2">
                  <Check className="w-8 h-8 text-green-600" />
                  <span className="text-2xl font-bold text-gray-800">
                    {stats.attending}
                  </span>
                </div>
                <h3 className="text-sm text-gray-600">Asistirán</h3>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-2">
                  <X className="w-8 h-8 text-red-500" />
                  <span className="text-2xl font-bold text-gray-800">
                    {stats.notAttending}
                  </span>
                </div>
                <h3 className="text-sm text-gray-600">No Asistirán</h3>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-2">
                  <Calendar className="w-8 h-8 text-yellow-500" />
                  <span className="text-2xl font-bold text-gray-800">
                    {stats.pending}
                  </span>
                </div>
                <h3 className="text-sm text-gray-600">Pendientes</h3>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-2">
                  <Users className="w-8 h-8 text-purple-500" />
                  <span className="text-2xl font-bold text-gray-800">
                    {stats.totalGuests}
                  </span>
                </div>
                <h3 className="text-sm text-gray-600">Total Personas</h3>
              </div>
            </div>

            {/* Guest List */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                  <h2 className="text-xl font-semibold text-gray-800">
                    Lista de Invitados
                  </h2>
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
                        .filter((g) =>
                          g.name
                            .toLowerCase()
                            .includes(searchTerm.toLowerCase()),
                        )
                        .map((guest) => (
                          <tr
                            key={guest.id}
                            className="border-b hover:bg-gray-50"
                          >
                            <td className="py-3 px-4 font-medium">
                              {guest.name}
                            </td>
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
                              {guest.guestCount || "-"}
                            </td>
                            <td className="py-3 px-4">
                              {guest.maxGuests || 2}
                            </td>
                            <td className="py-3 px-4">
                              {guest.message || "-"}
                            </td>
                            <td className="py-3 px-4">
                              {guest.rsvpDate
                                ? format(
                                    new Date(guest.rsvpDate),
                                    "d 'de' MMM",
                                    { locale: es },
                                  )
                                : "-"}
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => copyInvitationLink(guest.id)}
                                  className="text-blue-600 hover:text-blue-800"
                                >
                                  {copiedGuestId === guest.id ? (
                                    <Check className="w-5 h-5" />
                                  ) : (
                                    <Copy className="w-5 h-5" />
                                  )}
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
          <div className="flex gap-6">
            {/* Config Sidebar */}
            <div className="w-64 bg-white rounded-lg shadow p-4">
              <h3 className="font-semibold text-gray-800 mb-4">Secciones</h3>
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveConfigSection("couple")}
                  className={`w-full text-left px-3 py-2 rounded ${
                    activeConfigSection === "couple"
                      ? "bg-gold-100 text-gold-700"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Heart className="w-4 h-4" />
                    <span>Pareja y Foto Principal</span>
                  </div>
                </button>
                <button
                  onClick={() => setActiveConfigSection("event")}
                  className={`w-full text-left px-3 py-2 rounded ${
                    activeConfigSection === "event"
                      ? "bg-gold-100 text-gold-700"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>Evento</span>
                  </div>
                </button>
                <button
                  onClick={() => setActiveConfigSection("schedule")}
                  className={`w-full text-left px-3 py-2 rounded ${
                    activeConfigSection === "schedule"
                      ? "bg-gold-100 text-gold-700"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>Itinerario</span>
                  </div>
                </button>
                <button
                  onClick={() => setActiveConfigSection("details")}
                  className={`w-full text-left px-3 py-2 rounded ${
                    activeConfigSection === "details"
                      ? "bg-gold-100 text-gold-700"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Gift className="w-4 h-4" />
                    <span>Detalles</span>
                  </div>
                </button>
                <button
                  onClick={() => setActiveConfigSection("gallery")}
                  className={`w-full text-left px-3 py-2 rounded ${
                    activeConfigSection === "gallery"
                      ? "bg-gold-100 text-gold-700"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Image className="w-4 h-4" />
                    <span>Galería</span>
                  </div>
                </button>
                <button
                  onClick={() => setActiveConfigSection("gifts")}
                  className={`w-full text-left px-3 py-2 rounded ${
                    activeConfigSection === "gifts"
                      ? "bg-gold-100 text-gold-700"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Gift className="w-4 h-4" />
                    <span>Regalos</span>
                  </div>
                </button>
              </nav>
            </div>

            {/* Config Content */}
            <div className="flex-1 bg-white rounded-lg shadow p-6">
              {isLoadingConfig ? (
                <div className="flex justify-center py-8">
                  <LoadingSpinner size="medium" />
                </div>
              ) : (
                editedConfig && (
                  <>
                    {/* Couple Section */}
                    {activeConfigSection === "couple" && (
                      <div className="space-y-6">
                        <h3 className="text-xl font-semibold text-gray-800 mb-4">
                          Información de la Pareja
                        </h3>

                        {/* Wedding Quote */}
                        <div className="border-b pb-6">
                          <h4 className="font-medium text-gray-700 mb-3">
                            Cita de Boda
                          </h4>
                          <div className="space-y-3">
                            <div>
                              <label className="block text-sm text-gray-600 mb-1">
                                Texto de la Cita
                              </label>
                              <textarea
                                value={weddingQuote.text}
                                onChange={(e) =>
                                  setWeddingQuote({
                                    ...weddingQuote,
                                    text: e.target.value,
                                  })
                                }
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                                rows={2}
                              />
                            </div>
                            <div>
                              <label className="block text-sm text-gray-600 mb-1">
                                Autor
                              </label>
                              <input
                                type="text"
                                value={weddingQuote.author}
                                onChange={(e) =>
                                  setWeddingQuote({
                                    ...weddingQuote,
                                    author: e.target.value,
                                  })
                                }
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Bride Info */}
                        <div>
                          <h4 className="font-medium text-gray-700 mb-3">
                            Novia
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm text-gray-600 mb-1">
                                Nombre Completo
                              </label>
                              <input
                                type="text"
                                value={editedConfig.couple?.bride?.name || ""}
                                onChange={(e) =>
                                  updateNestedConfig(
                                    "couple.bride.name",
                                    e.target.value,
                                  )
                                }
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                              />
                            </div>
                            <div>
                              <label className="block text-sm text-gray-600 mb-1">
                                Padres
                              </label>
                              <input
                                type="text"
                                value={
                                  editedConfig.couple?.bride?.parents || ""
                                }
                                onChange={(e) =>
                                  updateNestedConfig(
                                    "couple.bride.parents",
                                    e.target.value,
                                  )
                                }
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                              />
                            </div>
                            <div className="md:col-span-2">
                              <SinglePhotoUpload
                                value={editedConfig.couple?.bride?.photo || ""}
                                onChange={(url) =>
                                  updateNestedConfig("couple.bride.photo", url)
                                }
                                label="Foto de la Novia"
                                placeholder="URL o sube una foto"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Groom Info */}
                        <div>
                          <h4 className="font-medium text-gray-700 mb-3">
                            Novio
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm text-gray-600 mb-1">
                                Nombre Completo
                              </label>
                              <input
                                type="text"
                                value={editedConfig.couple?.groom?.name || ""}
                                onChange={(e) =>
                                  updateNestedConfig(
                                    "couple.groom.name",
                                    e.target.value,
                                  )
                                }
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                              />
                            </div>
                            <div>
                              <label className="block text-sm text-gray-600 mb-1">
                                Padres
                              </label>
                              <input
                                type="text"
                                value={
                                  editedConfig.couple?.groom?.parents || ""
                                }
                                onChange={(e) =>
                                  updateNestedConfig(
                                    "couple.groom.parents",
                                    e.target.value,
                                  )
                                }
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                              />
                            </div>
                            <div className="md:col-span-2">
                              <SinglePhotoUpload
                                value={editedConfig.couple?.groom?.photo || ""}
                                onChange={(url) =>
                                  updateNestedConfig("couple.groom.photo", url)
                                }
                                label="Foto del Novio"
                                placeholder="URL o sube una foto"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Hero/Main Photo - More Prominent */}
                        <div className="border-2 border-gold-200 bg-gold-50 rounded-lg p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h4 className="text-lg font-semibold text-gray-800 flex items-center space-x-2">
                                <Sparkles className="w-5 h-5 text-gold-600" />
                                <span>Imagen Principal (Hero)</span>
                              </h4>
                              <p className="text-sm text-gray-600 mt-1">
                                Esta es la imagen de fondo principal que aparece
                                en la página de inicio
                              </p>
                            </div>
                          </div>

                          {/* Large Preview */}
                          {editedConfig.couple?.couplePhoto && (
                            <div className="mb-4">
                              <img
                                src={editedConfig.couple.couplePhoto}
                                alt="Vista previa Hero"
                                className="w-full max-h-64 object-cover rounded-lg shadow-lg"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).style.display =
                                    "none";
                                }}
                              />
                            </div>
                          )}

                          <SinglePhotoUpload
                            value={editedConfig.couple?.couplePhoto || ""}
                            onChange={(url) =>
                              updateNestedConfig("couple.couplePhoto", url)
                            }
                            label=""
                            placeholder="URL o sube la foto principal"
                          />

                          <div className="mt-3 text-xs text-gray-500">
                            💡 Recomendado: Imagen horizontal de alta calidad
                            (mínimo 1920x1080)
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Event Section */}
                    {activeConfigSection === "event" && (
                      <div className="space-y-6">
                        <h3 className="text-xl font-semibold text-gray-800 mb-4">
                          Detalles del Evento
                        </h3>

                        {/* Event Date */}
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">
                            Fecha del Evento
                          </label>
                          <input
                            type="date"
                            value={editedConfig.event?.date || ""}
                            onChange={(e) =>
                              updateNestedConfig("event.date", e.target.value)
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          />
                        </div>

                        {/* Ceremony */}
                        <div>
                          <h4 className="font-medium text-gray-700 mb-3">
                            Ceremonia
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm text-gray-600 mb-1">
                                Lugar
                              </label>
                              <input
                                type="text"
                                value={
                                  editedConfig.event?.ceremony?.venue || ""
                                }
                                onChange={(e) =>
                                  updateNestedConfig(
                                    "event.ceremony.venue",
                                    e.target.value,
                                  )
                                }
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                              />
                            </div>
                            <div>
                              <label className="block text-sm text-gray-600 mb-1">
                                Hora
                              </label>
                              <input
                                type="text"
                                value={editedConfig.event?.ceremony?.time || ""}
                                onChange={(e) =>
                                  updateNestedConfig(
                                    "event.ceremony.time",
                                    e.target.value,
                                  )
                                }
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                              />
                            </div>
                            <div className="md:col-span-2">
                              <label className="block text-sm text-gray-600 mb-1">
                                Dirección
                              </label>
                              <input
                                type="text"
                                value={
                                  editedConfig.event?.ceremony?.address || ""
                                }
                                onChange={(e) =>
                                  updateNestedConfig(
                                    "event.ceremony.address",
                                    e.target.value,
                                  )
                                }
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                              />
                            </div>
                            <div className="md:col-span-2">
                              <label className="block text-sm text-gray-600 mb-1">
                                Link del Mapa
                              </label>
                              <input
                                type="text"
                                value={
                                  editedConfig.event?.ceremony?.mapLink || ""
                                }
                                onChange={(e) =>
                                  updateNestedConfig(
                                    "event.ceremony.mapLink",
                                    e.target.value,
                                  )
                                }
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Reception */}
                        <div>
                          <h4 className="font-medium text-gray-700 mb-3">
                            Recepción
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm text-gray-600 mb-1">
                                Lugar
                              </label>
                              <input
                                type="text"
                                value={
                                  editedConfig.event?.reception?.venue || ""
                                }
                                onChange={(e) =>
                                  updateNestedConfig(
                                    "event.reception.venue",
                                    e.target.value,
                                  )
                                }
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                              />
                            </div>
                            <div>
                              <label className="block text-sm text-gray-600 mb-1">
                                Hora
                              </label>
                              <input
                                type="text"
                                value={
                                  editedConfig.event?.reception?.time || ""
                                }
                                onChange={(e) =>
                                  updateNestedConfig(
                                    "event.reception.time",
                                    e.target.value,
                                  )
                                }
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                              />
                            </div>
                            <div className="md:col-span-2">
                              <label className="block text-sm text-gray-600 mb-1">
                                Dirección
                              </label>
                              <input
                                type="text"
                                value={
                                  editedConfig.event?.reception?.address || ""
                                }
                                onChange={(e) =>
                                  updateNestedConfig(
                                    "event.reception.address",
                                    e.target.value,
                                  )
                                }
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                              />
                            </div>
                            <div className="md:col-span-2">
                              <label className="block text-sm text-gray-600 mb-1">
                                Link del Mapa
                              </label>
                              <input
                                type="text"
                                value={
                                  editedConfig.event?.reception?.mapLink || ""
                                }
                                onChange={(e) =>
                                  updateNestedConfig(
                                    "event.reception.mapLink",
                                    e.target.value,
                                  )
                                }
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Schedule Section */}
                    {activeConfigSection === "schedule" && (
                      <div className="space-y-6">
                        <h3 className="text-xl font-semibold text-gray-800 mb-4">
                          Itinerario del Evento
                        </h3>

                        <div className="space-y-4">
                          {editedConfig.details?.schedule?.map(
                            (item: ScheduleItem, index: number) => (
                              <div
                                key={index}
                                className="flex items-start space-x-4 p-4 border rounded-lg"
                              >
                                <div className="flex items-center justify-center w-10 h-10 bg-gold-50 rounded-full flex-shrink-0">
                                  {getIconForEvent(item.event)}
                                </div>
                                <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                                  <input
                                    type="text"
                                    value={item.time}
                                    onChange={(e) => {
                                      const newSchedule = [
                                        ...editedConfig.details.schedule,
                                      ];
                                      newSchedule[index].time = e.target.value;
                                      updateNestedConfig(
                                        "details.schedule",
                                        newSchedule,
                                      );
                                    }}
                                    placeholder="Hora"
                                    className="px-3 py-2 border border-gray-300 rounded-lg"
                                  />
                                  <input
                                    type="text"
                                    value={item.event}
                                    onChange={(e) => {
                                      const newSchedule = [
                                        ...editedConfig.details.schedule,
                                      ];
                                      newSchedule[index].event = e.target.value;
                                      updateNestedConfig(
                                        "details.schedule",
                                        newSchedule,
                                      );
                                    }}
                                    placeholder="Evento"
                                    className="px-3 py-2 border border-gray-300 rounded-lg"
                                  />
                                  <input
                                    type="text"
                                    value={item.description}
                                    onChange={(e) => {
                                      const newSchedule = [
                                        ...editedConfig.details.schedule,
                                      ];
                                      newSchedule[index].description =
                                        e.target.value;
                                      updateNestedConfig(
                                        "details.schedule",
                                        newSchedule,
                                      );
                                    }}
                                    placeholder="Descripción"
                                    className="px-3 py-2 border border-gray-300 rounded-lg"
                                  />
                                </div>
                                <button
                                  onClick={() => {
                                    const newSchedule =
                                      editedConfig.details.schedule.filter(
                                        (_: any, i: number) => i !== index,
                                      );
                                    updateNestedConfig(
                                      "details.schedule",
                                      newSchedule,
                                    );
                                  }}
                                  className="text-red-600 hover:text-red-800"
                                >
                                  <Trash2 className="w-5 h-5" />
                                </button>
                              </div>
                            ),
                          )}
                          <button
                            onClick={() => {
                              const newSchedule = [
                                ...(editedConfig.details?.schedule || []),
                                { time: "", event: "", description: "" },
                              ];
                              updateNestedConfig(
                                "details.schedule",
                                newSchedule,
                              );
                            }}
                            className="flex items-center space-x-2 text-gold-600 hover:text-gold-700"
                          >
                            <PlusCircle className="w-5 h-5" />
                            <span>Agregar Evento</span>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Details Section */}
                    {activeConfigSection === "details" && (
                      <div className="space-y-6">
                        <h3 className="text-xl font-semibold text-gray-800 mb-4">
                          Detalles Adicionales
                        </h3>

                        {/* Dress Code */}
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">
                            Código de Vestimenta
                          </label>
                          <input
                            type="text"
                            value={editedConfig.details?.dressCode || ""}
                            onChange={(e) =>
                              updateNestedConfig(
                                "details.dressCode",
                                e.target.value,
                              )
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          />
                        </div>

                        {/* Registry */}
                        <div>
                          <h4 className="font-medium text-gray-700 mb-3">
                            Mesa de Regalos
                          </h4>
                          <div className="space-y-3">
                            {editedConfig.details?.registry?.map(
                              (registry: any, index: number) => (
                                <div
                                  key={index}
                                  className="flex items-center space-x-3"
                                >
                                  <input
                                    type="text"
                                    value={registry.name}
                                    onChange={(e) => {
                                      const newRegistry = [
                                        ...editedConfig.details.registry,
                                      ];
                                      newRegistry[index].name = e.target.value;
                                      updateNestedConfig(
                                        "details.registry",
                                        newRegistry,
                                      );
                                    }}
                                    placeholder="Nombre de la tienda"
                                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg"
                                  />
                                  <input
                                    type="text"
                                    value={registry.link}
                                    onChange={(e) => {
                                      const newRegistry = [
                                        ...editedConfig.details.registry,
                                      ];
                                      newRegistry[index].link = e.target.value;
                                      updateNestedConfig(
                                        "details.registry",
                                        newRegistry,
                                      );
                                    }}
                                    placeholder="Link"
                                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg"
                                  />
                                  <button
                                    onClick={() => {
                                      const newRegistry =
                                        editedConfig.details.registry.filter(
                                          (_: any, i: number) => i !== index,
                                        );
                                      updateNestedConfig(
                                        "details.registry",
                                        newRegistry,
                                      );
                                    }}
                                    className="text-red-600 hover:text-red-800"
                                  >
                                    <Trash2 className="w-5 h-5" />
                                  </button>
                                </div>
                              ),
                            )}
                            <button
                              onClick={() => {
                                const newRegistry = [
                                  ...(editedConfig.details?.registry || []),
                                  { name: "", link: "" },
                                ];
                                updateNestedConfig(
                                  "details.registry",
                                  newRegistry,
                                );
                              }}
                              className="flex items-center space-x-2 text-gold-600 hover:text-gold-700"
                            >
                              <PlusCircle className="w-5 h-5" />
                              <span>Agregar Tienda</span>
                            </button>
                          </div>
                        </div>

                        {/* RSVP Deadline */}
                        <div>
                          <label className="block text-sm text-gray-600 mb-1">
                            Fecha Límite RSVP
                          </label>
                          <input
                            type="date"
                            value={editedConfig.rsvp?.deadline || ""}
                            onChange={(e) =>
                              updateNestedConfig(
                                "rsvp.deadline",
                                e.target.value,
                              )
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          />
                        </div>
                      </div>
                    )}

                    {/* Gallery Section */}
                    {activeConfigSection === "gallery" && (
                      <div className="space-y-6">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-xl font-semibold text-gray-800">
                            Galería de Fotos
                          </h3>
                          <div className="text-sm text-gray-500">
                            Sube fotos o usa URLs externas
                          </div>
                        </div>

                        {/* Photo Upload Component */}
                        <MultiPhotoUpload
                          photos={editedConfig.gallery || []}
                          onChange={(newGallery) =>
                            updateNestedConfig("gallery", newGallery)
                          }
                          maxPhotos={20}
                        />

                        {/* Manual URL Input Option */}
                        <details className="border-t pt-4">
                          <summary className="cursor-pointer text-sm text-gray-600 hover:text-gray-800">
                            Agregar URL manualmente
                          </summary>
                          <div className="mt-4 space-y-3">
                            <div className="flex items-center space-x-3">
                              <input
                                type="text"
                                placeholder="https://ejemplo.com/imagen.jpg"
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg"
                                onKeyPress={(e) => {
                                  if (e.key === "Enter") {
                                    const input = e.target as HTMLInputElement;
                                    if (input.value.trim()) {
                                      const newGallery = [
                                        ...(editedConfig.gallery || []),
                                        input.value.trim(),
                                      ];
                                      updateNestedConfig("gallery", newGallery);
                                      input.value = "";
                                    }
                                  }
                                }}
                              />
                              <button
                                onClick={(e) => {
                                  const input = e.currentTarget
                                    .previousElementSibling as HTMLInputElement;
                                  if (input.value.trim()) {
                                    const newGallery = [
                                      ...(editedConfig.gallery || []),
                                      input.value.trim(),
                                    ];
                                    updateNestedConfig("gallery", newGallery);
                                    input.value = "";
                                  }
                                }}
                                className="px-4 py-2 bg-gold-500 text-white rounded-lg hover:bg-gold-600"
                              >
                                Agregar
                              </button>
                            </div>
                          </div>
                        </details>
                      </div>
                    )}

                    {/* Gifts Section */}
                    {activeConfigSection === "gifts" && (
                      <div className="space-y-6">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-800">
                              Gestión de Regalos
                            </h3>
                            <p className="text-sm text-gray-600 mt-1">
                              Los cambios en regalos se guardan automáticamente
                            </p>
                          </div>
                          <button
                            onClick={() => setShowAddGift(true)}
                            className="flex items-center space-x-2 bg-gold-500 text-white px-4 py-2 rounded-lg hover:bg-gold-600"
                          >
                            <PlusCircle className="w-4 h-4" />
                            <span>Agregar Regalo</span>
                          </button>
                        </div>

                        {isLoadingGifts ? (
                          <div className="text-center py-8">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gold-500 mx-auto"></div>
                            <p className="text-gray-500 mt-2">Cargando regalos...</p>
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {gifts.map((gift) => (
                              <div
                                key={gift.id}
                                className={`bg-white rounded-lg shadow p-4 border ${
                                  gift.purchased ? "opacity-60" : ""
                                }`}
                              >
                                {gift.image && (
                                  <img
                                    src={gift.image}
                                    alt={gift.name}
                                    className="w-full h-32 object-cover rounded mb-3"
                                    onError={(e) => {
                                      (e.target as HTMLImageElement).style.display = "none";
                                    }}
                                  />
                                )}
                                {!gift.image && (
                                  <div className="w-full h-32 bg-gray-100 rounded mb-3 flex items-center justify-center">
                                    <Image className="w-8 h-8 text-gray-400" />
                                  </div>
                                )}
                                <h4 className="font-medium text-gray-800 mb-2">
                                  {gift.name}
                                </h4>
                                <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                                  {gift.description}
                                </p>
                                <div className="flex items-center justify-between mb-3">
                                  <span className="text-sm font-medium text-sage-600">
                                    {gift.price || "Sin precio"}
                                  </span>
                                  <span
                                    className={`px-2 py-1 text-xs rounded-full ${
                                      gift.priority === "high"
                                        ? "bg-red-100 text-red-800"
                                        : gift.priority === "medium"
                                        ? "bg-yellow-100 text-yellow-800"
                                        : "bg-green-100 text-green-800"
                                    }`}
                                  >
                                    {gift.priority === "high"
                                      ? "Alta"
                                      : gift.priority === "medium"
                                      ? "Media"
                                      : "Baja"}
                                  </span>
                                </div>
                                <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                                  <span className="capitalize">{gift.category}</span>
                                  {gift.purchased && (
                                    <span className="text-green-600 font-medium">
                                      Por: {gift.purchaser}
                                    </span>
                                  )}
                                </div>
                                <div className="flex space-x-2">
                                  <button
                                    onClick={() => setEditingGift(gift)}
                                    className="flex-1 text-xs bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                                  >
                                    Editar
                                  </button>
                                  <button
                                    onClick={() => handleDeleteGift(gift.id)}
                                    className="flex-1 text-xs bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                                  >
                                    Eliminar
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {gifts.length === 0 && !isLoadingGifts && (
                          <div className="text-center py-12 text-gray-500">
                            <Gift className="w-12 h-12 mx-auto mb-3 opacity-50" />
                            <p>No hay regalos agregados aún</p>
                            <button
                              onClick={() => setShowAddGift(true)}
                              className="mt-3 text-gold-600 hover:text-gold-700"
                            >
                              Agregar el primer regalo
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Save Button - Hidden for gifts section since gifts auto-save */}
                    {activeConfigSection !== "gifts" && (
                      <div className="mt-8 pt-6 border-t flex justify-end">
                        <button
                          onClick={handleSaveConfig}
                          disabled={isSavingConfig || !hasChanges}
                          className="flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Save className="w-5 h-5" />
                          <span>
                            {isSavingConfig ? "Guardando..." : "Guardar Cambios"}
                          </span>
                        </button>
                      </div>
                    )}
                  </>
                )
              )}
            </div>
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
                  <label className="block text-gray-700 mb-2">
                    Máximo de acompañantes
                  </label>
                  <input
                    type="number"
                    value={newGuestMaxGuests}
                    onChange={(e) =>
                      setNewGuestMaxGuests(parseInt(e.target.value) || 1)
                    }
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
                    {isAddingGuest ? "Agregando..." : "Agregar"}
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
              <h3 className="text-xl font-semibold mb-4">
                Confirmar Eliminación
              </h3>
              <p className="text-gray-600 mb-6">
                ¿Estás seguro de que deseas eliminar este invitado?
              </p>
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
                  {isDeletingGuest === showDeleteConfirm
                    ? "Eliminando..."
                    : "Eliminar"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Gift Modal */}
      <AnimatePresence>
        {showAddGift && (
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
              className="bg-white rounded-lg p-6 max-w-md w-full max-h-[90vh] overflow-y-auto"
            >
              <h3 className="text-xl font-semibold mb-4">Agregar Nuevo Regalo</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2">Nombre *</label>
                  <input
                    type="text"
                    value={newGift.name}
                    onChange={(e) => setNewGift({ ...newGift, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    placeholder="Ej: Licuadora Oster"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Descripción</label>
                  <textarea
                    value={newGift.description}
                    onChange={(e) => setNewGift({ ...newGift, description: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    rows={3}
                    placeholder="Descripción del regalo..."
                  />
                </div>
                <div>
                  <SinglePhotoUpload
                    value={newGift.image}
                    onChange={(url) => setNewGift({ ...newGift, image: url })}
                    label="Imagen del Regalo"
                    placeholder="URL o sube una imagen"
                  />
                  {newGift.image && (
                    <div className="mt-3">
                      <p className="text-sm text-gray-600 mb-2">Vista previa:</p>
                      <img
                        src={newGift.image}
                        alt="Vista previa"
                        className="w-full max-h-40 object-cover rounded-lg"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                        }}
                      />
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Precio (opcional)</label>
                  <input
                    type="text"
                    value={newGift.price}
                    onChange={(e) => setNewGift({ ...newGift, price: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    placeholder="Ej: $500 MXN"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Prioridad</label>
                    <select
                      value={newGift.priority}
                      onChange={(e) => setNewGift({ ...newGift, priority: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="low">Baja</option>
                      <option value="medium">Media</option>
                      <option value="high">Alta</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Categoría</label>
                    <select
                      value={newGift.category}
                      onChange={(e) => setNewGift({ ...newGift, category: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="hogar">Hogar</option>
                      <option value="cocina">Cocina</option>
                      <option value="decoracion">Decoración</option>
                      <option value="experiencias">Experiencias</option>
                    </select>
                  </div>
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowAddGift(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleAddGift}
                    disabled={!newGift.name.trim()}
                    className="flex-1 bg-gold-500 text-white px-4 py-2 rounded-lg hover:bg-gold-600 disabled:opacity-50"
                  >
                    Agregar
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit Gift Modal */}
      <AnimatePresence>
        {editingGift && (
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
              className="bg-white rounded-lg p-6 max-w-md w-full max-h-[90vh] overflow-y-auto"
            >
              <h3 className="text-xl font-semibold mb-4">Editar Regalo</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2">Nombre *</label>
                  <input
                    type="text"
                    value={editingGift.name}
                    onChange={(e) => setEditingGift({ ...editingGift, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Descripción</label>
                  <textarea
                    value={editingGift.description}
                    onChange={(e) => setEditingGift({ ...editingGift, description: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    rows={3}
                  />
                </div>
                <div>
                  <SinglePhotoUpload
                    value={editingGift.image}
                    onChange={(url) => setEditingGift({ ...editingGift, image: url })}
                    label="Imagen del Regalo"
                    placeholder="URL o sube una imagen"
                  />
                  {editingGift.image && (
                    <div className="mt-3">
                      <p className="text-sm text-gray-600 mb-2">Vista previa:</p>
                      <img
                        src={editingGift.image}
                        alt="Vista previa"
                        className="w-full max-h-40 object-cover rounded-lg"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                        }}
                      />
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Precio</label>
                  <input
                    type="text"
                    value={editingGift.price}
                    onChange={(e) => setEditingGift({ ...editingGift, price: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Prioridad</label>
                    <select
                      value={editingGift.priority}
                      onChange={(e) => setEditingGift({ ...editingGift, priority: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="low">Baja</option>
                      <option value="medium">Media</option>
                      <option value="high">Alta</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Categoría</label>
                    <select
                      value={editingGift.category}
                      onChange={(e) => setEditingGift({ ...editingGift, category: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="hogar">Hogar</option>
                      <option value="cocina">Cocina</option>
                      <option value="decoracion">Decoración</option>
                      <option value="experiencias">Experiencias</option>
                    </select>
                  </div>
                </div>
                {editingGift.purchased && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <p className="text-green-800 text-sm">
                      <strong>Regalo reservado por:</strong> {editingGift.purchaser}
                    </p>
                  </div>
                )}
                <div className="flex space-x-3">
                  <button
                    onClick={() => setEditingGift(null)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={() => handleUpdateGift(editingGift.id, editingGift)}
                    disabled={!editingGift.name.trim()}
                    className="flex-1 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 disabled:opacity-50"
                  >
                    Guardar
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FullAdminPanel;

