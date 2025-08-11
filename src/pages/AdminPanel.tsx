import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, Settings, Calendar, MapPin, Gift, Mail, 
  Download, Plus, Trash2, Edit, Check, X, Search,
  Eye, EyeOff, LogOut, Save, Upload, Copy, Link
} from 'lucide-react';
import { format } from 'date-fns';

interface Guest {
  id: string;
  name: string;
  email: string;
  phone: string;
  attending: boolean | null;
  mealChoice: string;
  plusOneName?: string;
  plusOneMeal?: string;
  dietaryRestrictions: string;
  message: string;
}

interface InvitedGuest {
  id: string;
  name: string;
  email: string;
  phone?: string;
  invitationSent: boolean;
  plusOneAllowed: boolean;
}

const AdminPanel: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [rsvps, setRsvps] = useState<Guest[]>([]);
  const [invitedGuests, setInvitedGuests] = useState<InvitedGuest[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddGuest, setShowAddGuest] = useState(false);
  const [editingConfig, setEditingConfig] = useState(false);
  const [weddingConfig, setWeddingConfig] = useState<any>(null);
  const [newGuest, setNewGuest] = useState<InvitedGuest>({
    id: '',
    name: '',
    email: '',
    phone: '',
    invitationSent: false,
    plusOneAllowed: true
  });

  useEffect(() => {
    // Load data from localStorage
    const savedRSVPs = JSON.parse(localStorage.getItem('weddingRSVPs') || '[]');
    const savedInvited = JSON.parse(localStorage.getItem('invitedGuests') || '[]');
    const savedConfig = JSON.parse(localStorage.getItem('weddingConfig') || 'null');
    
    setRsvps(savedRSVPs);
    setInvitedGuests(savedInvited);
    
    if (savedConfig) {
      setWeddingConfig(savedConfig);
    } else {
      import('../weddingConfig.json').then(config => {
        setWeddingConfig(config.default);
        localStorage.setItem('weddingConfig', JSON.stringify(config.default));
      });
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple password check (in production, use proper authentication)
    if (password === 'wedding2024') {
      setIsAuthenticated(true);
    } else {
      alert('Incorrect password');
    }
  };

  const handleAddGuest = () => {
    const guestId = `guest_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const guest = { ...newGuest, id: guestId };
    const updated = [...invitedGuests, guest];
    setInvitedGuests(updated);
    localStorage.setItem('invitedGuests', JSON.stringify(updated));
    setNewGuest({
      id: '',
      name: '',
      email: '',
      phone: '',
      invitationSent: false,
      plusOneAllowed: true
    });
    setShowAddGuest(false);
  };

  const copyInvitationLink = (guestId: string) => {
    const baseUrl = window.location.origin;
    const invitationUrl = `${baseUrl}/?invitee=${guestId}`;
    navigator.clipboard.writeText(invitationUrl);
    alert('Invitation link copied to clipboard!');
  };

  const handleDeleteGuest = (id: string) => {
    const updated = invitedGuests.filter(g => g.id !== id);
    setInvitedGuests(updated);
    localStorage.setItem('invitedGuests', JSON.stringify(updated));
  };

  const exportToCSV = () => {
    const headers = ['Name', 'Email', 'Phone', 'Attending', 'Meal Choice', 'Plus One', 'Plus One Meal', 'Dietary Restrictions'];
    const rows = rsvps.map(r => [
      r.name,
      r.email,
      r.phone,
      r.attending ? 'Yes' : 'No',
      r.mealChoice,
      r.plusOneName || '',
      r.plusOneMeal || '',
      r.dietaryRestrictions
    ]);
    
    const csvContent = [headers, ...rows]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wedding-rsvps-${format(new Date(), 'yyyy-MM-dd')}.csv`;
    a.click();
  };

  const saveConfig = () => {
    localStorage.setItem('weddingConfig', JSON.stringify(weddingConfig));
    setEditingConfig(false);
    alert('Configuration saved successfully!');
  };

  const stats = {
    totalInvited: invitedGuests.length,
    totalRSVPs: rsvps.length,
    attending: rsvps.filter(r => r.attending).length,
    notAttending: rsvps.filter(r => !r.attending).length,
    pending: invitedGuests.length - rsvps.length,
    plusOnes: rsvps.filter(r => r.plusOneName).length
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-rose-50 to-white flex items-center justify-center px-4">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full"
        >
          <h2 className="text-3xl font-serif text-gray-800 mb-6 text-center">Admin Login</h2>
          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold-500"
                placeholder="Enter admin password"
              />
              <p className="text-xs text-gray-500 mt-2">Hint: wedding2024</p>
            </div>
            <button
              type="submit"
              className="w-full bg-gold-500 text-white py-3 rounded-lg font-semibold hover:bg-gold-600 transition-colors"
            >
              Login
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
            <h1 className="text-2xl font-serif text-gray-800">Wedding Admin Panel</h1>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-8">
            {['dashboard', 'guests', 'rsvps', 'settings'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-2 border-b-2 transition-colors capitalize ${
                  activeTab === tab
                    ? 'border-gold-500 text-gold-600'
                    : 'border-transparent text-gray-600 hover:text-gray-800'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <Users className="w-10 h-10 text-gold-500" />
                <span className="text-3xl font-bold text-gray-800">{stats.totalInvited}</span>
              </div>
              <h3 className="text-gray-600 font-semibold">Total Invited</h3>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <Mail className="w-10 h-10 text-green-500" />
                <span className="text-3xl font-bold text-gray-800">{stats.totalRSVPs}</span>
              </div>
              <h3 className="text-gray-600 font-semibold">RSVPs Received</h3>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <Check className="w-10 h-10 text-blue-500" />
                <span className="text-3xl font-bold text-gray-800">{stats.attending}</span>
              </div>
              <h3 className="text-gray-600 font-semibold">Attending</h3>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <X className="w-10 h-10 text-red-500" />
                <span className="text-3xl font-bold text-gray-800">{stats.notAttending}</span>
              </div>
              <h3 className="text-gray-600 font-semibold">Not Attending</h3>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <Calendar className="w-10 h-10 text-yellow-500" />
                <span className="text-3xl font-bold text-gray-800">{stats.pending}</span>
              </div>
              <h3 className="text-gray-600 font-semibold">Pending</h3>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <Users className="w-10 h-10 text-purple-500" />
                <span className="text-3xl font-bold text-gray-800">{stats.plusOnes}</span>
              </div>
              <h3 className="text-gray-600 font-semibold">Plus Ones</h3>
            </div>

            {/* Meal Choices Summary */}
            <div className="bg-white rounded-lg shadow p-6 col-span-full">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Meal Selections</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {weddingConfig?.rsvp?.mealOptions?.map((meal: string) => {
                  const count = rsvps.filter(r => r.mealChoice === meal).length +
                               rsvps.filter(r => r.plusOneMeal === meal).length;
                  return (
                    <div key={meal} className="text-center">
                      <p className="text-2xl font-bold text-gray-800">{count}</p>
                      <p className="text-sm text-gray-600">{meal}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* Guests Tab */}
        {activeTab === 'guests' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold text-gray-800">Guest List</h2>
                  <button
                    onClick={() => setShowAddGuest(true)}
                    className="flex items-center space-x-2 bg-gold-500 text-white px-4 py-2 rounded-lg hover:bg-gold-600"
                  >
                    <Plus className="w-5 h-5" />
                    <span>Add Guest</span>
                  </button>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-4">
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

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4">Name</th>
                        <th className="text-left py-3 px-4">Email</th>
                        <th className="text-left py-3 px-4">Phone</th>
                        <th className="text-left py-3 px-4">Plus One</th>
                        <th className="text-left py-3 px-4">Invitation</th>
                        <th className="text-left py-3 px-4">Link</th>
                        <th className="text-left py-3 px-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {invitedGuests
                        .filter(g => g.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                    g.email.toLowerCase().includes(searchTerm.toLowerCase()))
                        .map(guest => (
                          <tr key={guest.id} className="border-b hover:bg-gray-50">
                            <td className="py-3 px-4">{guest.name}</td>
                            <td className="py-3 px-4">{guest.email}</td>
                            <td className="py-3 px-4">{guest.phone || '-'}</td>
                            <td className="py-3 px-4">
                              {guest.plusOneAllowed ? (
                                <Check className="w-5 h-5 text-green-600" />
                              ) : (
                                <X className="w-5 h-5 text-red-600" />
                              )}
                            </td>
                            <td className="py-3 px-4">
                              <span className={`px-2 py-1 rounded-full text-xs ${
                                guest.invitationSent
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {guest.invitationSent ? 'Sent' : 'Pending'}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <button
                                onClick={() => copyInvitationLink(guest.id)}
                                className="text-blue-600 hover:text-blue-800"
                                title="Copy invitation link"
                              >
                                <Copy className="w-5 h-5" />
                              </button>
                            </td>
                            <td className="py-3 px-4">
                              <button
                                onClick={() => handleDeleteGuest(guest.id)}
                                className="text-red-600 hover:text-red-800"
                              >
                                <Trash2 className="w-5 h-5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Add Guest Modal */}
            {showAddGuest && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-white rounded-lg p-6 max-w-md w-full mx-4"
                >
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Add New Guest</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-700 mb-2">Name</label>
                      <input
                        type="text"
                        value={newGuest.name}
                        onChange={(e) => setNewGuest({...newGuest, name: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-2">Email</label>
                      <input
                        type="email"
                        value={newGuest.email}
                        onChange={(e) => setNewGuest({...newGuest, email: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-2">Phone (Optional)</label>
                      <input
                        type="tel"
                        value={newGuest.phone}
                        onChange={(e) => setNewGuest({...newGuest, phone: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="plusOne"
                        checked={newGuest.plusOneAllowed}
                        onChange={(e) => setNewGuest({...newGuest, plusOneAllowed: e.target.checked})}
                        className="w-4 h-4"
                      />
                      <label htmlFor="plusOne" className="text-gray-700">Allow Plus One</label>
                    </div>
                  </div>
                  <div className="flex justify-end space-x-4 mt-6">
                    <button
                      onClick={() => setShowAddGuest(false)}
                      className="px-4 py-2 text-gray-600 hover:text-gray-800"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleAddGuest}
                      className="px-4 py-2 bg-gold-500 text-white rounded-lg hover:bg-gold-600"
                    >
                      Add Guest
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </motion.div>
        )}

        {/* RSVPs Tab */}
        {activeTab === 'rsvps' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold text-gray-800">RSVP Responses</h2>
                  <button
                    onClick={exportToCSV}
                    className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                  >
                    <Download className="w-5 h-5" />
                    <span>Export CSV</span>
                  </button>
                </div>
              </div>

              <div className="p-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4">Name</th>
                        <th className="text-left py-3 px-4">Email</th>
                        <th className="text-left py-3 px-4">Attending</th>
                        <th className="text-left py-3 px-4">Meal</th>
                        <th className="text-left py-3 px-4">Plus One</th>
                        <th className="text-left py-3 px-4">Dietary</th>
                        <th className="text-left py-3 px-4">Message</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rsvps.map(rsvp => (
                        <tr key={rsvp.id} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4">{rsvp.name}</td>
                          <td className="py-3 px-4">{rsvp.email}</td>
                          <td className="py-3 px-4">
                            {rsvp.attending ? (
                              <span className="text-green-600 font-semibold">Yes</span>
                            ) : (
                              <span className="text-red-600 font-semibold">No</span>
                            )}
                          </td>
                          <td className="py-3 px-4">{rsvp.mealChoice || '-'}</td>
                          <td className="py-3 px-4">{rsvp.plusOneName || '-'}</td>
                          <td className="py-3 px-4">{rsvp.dietaryRestrictions || '-'}</td>
                          <td className="py-3 px-4">
                            {rsvp.message && (
                              <button
                                onClick={() => alert(rsvp.message)}
                                className="text-blue-600 hover:text-blue-800"
                              >
                                <Eye className="w-5 h-5" />
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && weddingConfig && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg shadow p-6"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-800">Wedding Configuration</h2>
              <div className="space-x-4">
                {editingConfig ? (
                  <>
                    <button
                      onClick={() => setEditingConfig(false)}
                      className="px-4 py-2 text-gray-600 hover:text-gray-800"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={saveConfig}
                      className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                    >
                      <Save className="w-5 h-5" />
                      <span>Save Changes</span>
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setEditingConfig(true)}
                    className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                  >
                    <Edit className="w-5 h-5" />
                    <span>Edit Configuration</span>
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Couple Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Bride's Name</label>
                    <input
                      type="text"
                      value={weddingConfig.couple.bride.name}
                      onChange={(e) => setWeddingConfig({
                        ...weddingConfig,
                        couple: {
                          ...weddingConfig.couple,
                          bride: { ...weddingConfig.couple.bride, name: e.target.value }
                        }
                      })}
                      disabled={!editingConfig}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg disabled:bg-gray-100"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Groom's Name</label>
                    <input
                      type="text"
                      value={weddingConfig.couple.groom.name}
                      onChange={(e) => setWeddingConfig({
                        ...weddingConfig,
                        couple: {
                          ...weddingConfig.couple,
                          groom: { ...weddingConfig.couple.groom, name: e.target.value }
                        }
                      })}
                      disabled={!editingConfig}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg disabled:bg-gray-100"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Event Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Wedding Date</label>
                    <input
                      type="date"
                      value={weddingConfig.event.date}
                      onChange={(e) => setWeddingConfig({
                        ...weddingConfig,
                        event: { ...weddingConfig.event, date: e.target.value }
                      })}
                      disabled={!editingConfig}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg disabled:bg-gray-100"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">RSVP Deadline</label>
                    <input
                      type="date"
                      value={weddingConfig.rsvp.deadline}
                      onChange={(e) => setWeddingConfig({
                        ...weddingConfig,
                        rsvp: { ...weddingConfig.rsvp, deadline: e.target.value }
                      })}
                      disabled={!editingConfig}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg disabled:bg-gray-100"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Venue Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 mb-2">Ceremony Venue</label>
                    <input
                      type="text"
                      value={weddingConfig.event.ceremony.venue}
                      onChange={(e) => setWeddingConfig({
                        ...weddingConfig,
                        event: {
                          ...weddingConfig.event,
                          ceremony: { ...weddingConfig.event.ceremony, venue: e.target.value }
                        }
                      })}
                      disabled={!editingConfig}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg disabled:bg-gray-100"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Reception Venue</label>
                    <input
                      type="text"
                      value={weddingConfig.event.reception.venue}
                      onChange={(e) => setWeddingConfig({
                        ...weddingConfig,
                        event: {
                          ...weddingConfig.event,
                          reception: { ...weddingConfig.event.reception, venue: e.target.value }
                        }
                      })}
                      disabled={!editingConfig}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg disabled:bg-gray-100"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;