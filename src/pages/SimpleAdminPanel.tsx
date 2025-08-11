import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, Save, Plus, Trash2, Check, X, Search,
  Download, Copy, LogOut, Edit, Link, MapPin, Calendar, Gift
} from 'lucide-react';
import { format } from 'date-fns';

interface Guest {
  id: string;
  name: string;
  email: string;
  phone?: string;
  plusOneAllowed: boolean;
  confirmed: boolean;
  attending?: boolean;
  mealChoice?: string;
  plusOneName?: string;
  plusOneMeal?: string;
  dietaryRestrictions?: string;
  message?: string;
  rsvpDate?: string;
}

const SimpleAdminPanel: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [guests, setGuests] = useState<Guest[]>([]);
  const [weddingConfig, setWeddingConfig] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddGuest, setShowAddGuest] = useState(false);
  const [editingDetails, setEditingDetails] = useState(false);
  const [loading, setLoading] = useState(false);
  const [newGuest, setNewGuest] = useState<Partial<Guest>>({
    name: '',
    email: '',
    phone: '',
    plusOneAllowed: true
  });

  // Fetch guests and config on mount
  useEffect(() => {
    if (isAuthenticated) {
      fetchGuests();
      fetchWeddingConfig();
    }
  }, [isAuthenticated]);

  const fetchGuests = async () => {
    try {
      const response = await fetch('/api/guests');
      const data = await response.json();
      setGuests(data);
    } catch (error) {
      console.error('Error fetching guests:', error);
    }
  };

  const fetchWeddingConfig = async () => {
    try {
      const response = await fetch('/api/wedding-config');
      const data = await response.json();
      setWeddingConfig(data);
    } catch (error) {
      console.error('Error fetching wedding config:', error);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      
      const data = await response.json();
      if (data.success) {
        setIsAuthenticated(true);
        localStorage.setItem('adminToken', data.token);
      } else {
        alert('Incorrect password');
      }
    } catch (error) {
      alert('Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleAddGuest = async () => {
    try {
      const response = await fetch('/api/guests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newGuest)
      });
      
      const guest = await response.json();
      setGuests([...guests, guest]);
      setNewGuest({ name: '', email: '', phone: '', plusOneAllowed: true });
      setShowAddGuest(false);
    } catch (error) {
      alert('Failed to add guest');
    }
  };

  const handleDeleteGuest = async (id: string) => {
    if (!confirm('Are you sure you want to delete this guest?')) return;
    
    try {
      await fetch(`/api/guests/${id}`, { method: 'DELETE' });
      setGuests(guests.filter(g => g.id !== id));
    } catch (error) {
      alert('Failed to delete guest');
    }
  };

  const copyInvitationLink = (guestId: string) => {
    const baseUrl = window.location.origin;
    const invitationUrl = `${baseUrl}/?invitee=${guestId}`;
    navigator.clipboard.writeText(invitationUrl);
    alert('Invitation link copied!');
  };

  const saveWeddingDetails = async () => {
    setLoading(true);
    try {
      await fetch('/api/wedding-config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(weddingConfig)
      });
      setEditingDetails(false);
      alert('Wedding details saved!');
    } catch (error) {
      alert('Failed to save wedding details');
    } finally {
      setLoading(false);
    }
  };

  const exportGuestList = () => {
    const headers = ['Name', 'Email', 'Phone', 'Plus One', 'Confirmed', 'Attending'];
    const rows = guests.map(g => [
      g.name,
      g.email,
      g.phone || '',
      g.plusOneAllowed ? 'Yes' : 'No',
      g.confirmed ? 'Yes' : 'No',
      g.attending === undefined ? 'Pending' : g.attending ? 'Yes' : 'No'
    ]);
    
    const csvContent = [headers, ...rows]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `guest-list-${format(new Date(), 'yyyy-MM-dd')}.csv`;
    a.click();
  };

  const filteredGuests = guests.filter(g => 
    g.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    g.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-rose-50 to-white flex items-center justify-center px-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full"
        >
          <h2 className="text-3xl font-serif text-gray-800 mb-6 text-center">Admin Panel</h2>
          <form onSubmit={handleLogin}>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500 mb-4"
              placeholder="Enter password"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gold-500 text-white py-3 rounded-lg font-semibold hover:bg-gold-600 transition-colors disabled:opacity-50"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-serif text-gray-800">Wedding Admin</h1>
            <div className="flex items-center space-x-4">
              <button
                onClick={exportGuestList}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-800"
              >
                <Download className="w-5 h-5" />
                <span className="hidden sm:inline">Export</span>
              </button>
              <button
                onClick={() => setIsAuthenticated(false)}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-800"
              >
                <LogOut className="w-5 h-5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Wedding Details Section */}
        {weddingConfig && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg shadow-lg p-6"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-800">Wedding Details</h2>
              {editingDetails ? (
                <div className="space-x-2">
                  <button
                    onClick={() => setEditingDetails(false)}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={saveWeddingDetails}
                    disabled={loading}
                    className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setEditingDetails(true)}
                  className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  <Edit className="w-4 h-4" />
                  <span>Edit</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Basic Info */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input
                  type="date"
                  value={weddingConfig.event.date}
                  onChange={(e) => setWeddingConfig({
                    ...weddingConfig,
                    event: { ...weddingConfig.event, date: e.target.value }
                  })}
                  disabled={!editingDetails}
                  className="w-full px-3 py-2 border rounded-lg disabled:bg-gray-50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">RSVP Deadline</label>
                <input
                  type="date"
                  value={weddingConfig.rsvp.deadline}
                  onChange={(e) => setWeddingConfig({
                    ...weddingConfig,
                    rsvp: { ...weddingConfig.rsvp, deadline: e.target.value }
                  })}
                  disabled={!editingDetails}
                  className="w-full px-3 py-2 border rounded-lg disabled:bg-gray-50"
                />
              </div>

              {/* Venue Links */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ceremony Map Link</label>
                <input
                  type="url"
                  value={weddingConfig.event.ceremony.mapLink}
                  onChange={(e) => setWeddingConfig({
                    ...weddingConfig,
                    event: {
                      ...weddingConfig.event,
                      ceremony: { ...weddingConfig.event.ceremony, mapLink: e.target.value }
                    }
                  })}
                  disabled={!editingDetails}
                  className="w-full px-3 py-2 border rounded-lg disabled:bg-gray-50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Reception Map Link</label>
                <input
                  type="url"
                  value={weddingConfig.event.reception.mapLink}
                  onChange={(e) => setWeddingConfig({
                    ...weddingConfig,
                    event: {
                      ...weddingConfig.event,
                      reception: { ...weddingConfig.event.reception, mapLink: e.target.value }
                    }
                  })}
                  disabled={!editingDetails}
                  className="w-full px-3 py-2 border rounded-lg disabled:bg-gray-50"
                />
              </div>

              {/* Registry Links */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Registry Links</label>
                {weddingConfig.details?.registry?.map((reg: any, idx: number) => (
                  <div key={idx} className="flex space-x-2 mb-2">
                    <input
                      type="text"
                      value={reg.name}
                      onChange={(e) => {
                        const newRegistry = [...weddingConfig.details.registry];
                        newRegistry[idx].name = e.target.value;
                        setWeddingConfig({
                          ...weddingConfig,
                          details: { ...weddingConfig.details, registry: newRegistry }
                        });
                      }}
                      disabled={!editingDetails}
                      placeholder="Store Name"
                      className="flex-1 px-3 py-2 border rounded-lg disabled:bg-gray-50"
                    />
                    <input
                      type="url"
                      value={reg.link}
                      onChange={(e) => {
                        const newRegistry = [...weddingConfig.details.registry];
                        newRegistry[idx].link = e.target.value;
                        setWeddingConfig({
                          ...weddingConfig,
                          details: { ...weddingConfig.details, registry: newRegistry }
                        });
                      }}
                      disabled={!editingDetails}
                      placeholder="Registry URL"
                      className="flex-1 px-3 py-2 border rounded-lg disabled:bg-gray-50"
                    />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Guest List Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg shadow-lg"
        >
          <div className="p-6 border-b">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
              <div>
                <h2 className="text-xl font-semibold text-gray-800">Guest List</h2>
                <p className="text-sm text-gray-600 mt-1">
                  {guests.length} guests • {guests.filter(g => g.confirmed).length} confirmed
                </p>
              </div>
              <button
                onClick={() => setShowAddGuest(true)}
                className="flex items-center space-x-2 bg-gold-500 text-white px-4 py-2 rounded-lg hover:bg-gold-600"
              >
                <Plus className="w-5 h-5" />
                <span>Add Guest</span>
              </button>
            </div>

            <div className="mt-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search guests..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="text-left py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="text-left py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">Phone</th>
                  <th className="text-center py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="text-center py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">Plus One</th>
                  <th className="text-center py-3 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredGuests.map(guest => (
                  <tr key={guest.id} className="hover:bg-gray-50">
                    <td className="py-4 px-6">
                      <div className="font-medium text-gray-900">{guest.name}</div>
                      {guest.plusOneName && (
                        <div className="text-sm text-gray-500">+ {guest.plusOneName}</div>
                      )}
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-600">{guest.email}</td>
                    <td className="py-4 px-6 text-sm text-gray-600 hidden sm:table-cell">{guest.phone || '-'}</td>
                    <td className="py-4 px-6 text-center">
                      {guest.confirmed ? (
                        guest.attending ? (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            <Check className="w-3 h-3 mr-1" />
                            Attending
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                            <X className="w-3 h-3 mr-1" />
                            Not Attending
                          </span>
                        )
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                          Pending
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-center">
                      {guest.plusOneAllowed ? (
                        <Check className="w-5 h-5 text-green-600 mx-auto" />
                      ) : (
                        <X className="w-5 h-5 text-gray-400 mx-auto" />
                      )}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-center space-x-2">
                        <button
                          onClick={() => copyInvitationLink(guest.id)}
                          className="text-blue-600 hover:text-blue-800"
                          title="Copy invitation link"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteGuest(guest.id)}
                          className="text-red-600 hover:text-red-800"
                          title="Delete guest"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredGuests.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                {searchTerm ? 'No guests found matching your search' : 'No guests added yet'}
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Add Guest Modal */}
      {showAddGuest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-lg p-6 max-w-md w-full"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Add New Guest</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  value={newGuest.name}
                  onChange={(e) => setNewGuest({...newGuest, name: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="Guest name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={newGuest.email}
                  onChange={(e) => setNewGuest({...newGuest, email: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="guest@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone (Optional)</label>
                <input
                  type="tel"
                  value={newGuest.phone}
                  onChange={(e) => setNewGuest({...newGuest, phone: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg"
                  placeholder="+1 234 567 8900"
                />
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="plusOne"
                  checked={newGuest.plusOneAllowed}
                  onChange={(e) => setNewGuest({...newGuest, plusOneAllowed: e.target.checked})}
                  className="w-4 h-4 text-gold-600 rounded"
                />
                <label htmlFor="plusOne" className="ml-2 text-sm text-gray-700">
                  Allow Plus One
                </label>
              </div>
            </div>
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => {
                  setShowAddGuest(false);
                  setNewGuest({ name: '', email: '', phone: '', plusOneAllowed: true });
                }}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
              <button
                onClick={handleAddGuest}
                disabled={!newGuest.name || !newGuest.email}
                className="px-4 py-2 bg-gold-500 text-white rounded-lg hover:bg-gold-600 disabled:opacity-50"
              >
                Add Guest
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default SimpleAdminPanel;