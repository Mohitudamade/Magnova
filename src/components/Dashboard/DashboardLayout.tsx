import React, { ReactNode, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  ShoppingBag, 
  MapPin, 
  Heart, 
  Settings, 
  LogOut, 
  ChevronRight,
  Clock,
  Package,
  CreditCard,
  X,
  Camera,
  Check,
  AlertCircle
} from 'lucide-react';
import { Badge, Input, Button } from '../UI';
import { supabase } from '../../supabaseClient.ts';

interface DashboardLayoutProps {
  children: ReactNode;
}

export const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [stats, setStats] = useState({ totalOrders: 0, totalSpent: 0 });
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [editForm, setEditForm] = useState({
    full_name: '',
    phone: ''
  });

  const fetchUserAndStats = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setUser(user);

    if (user) {
      // Fetch profile
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();
      
      if (profileData) {
        setProfile(profileData);
        setEditForm({
          full_name: profileData.full_name || user.user_metadata?.full_name || '',
          phone: profileData.phone || ''
        });
      } else {
        // Create profile if it doesn't exist
        const { data: newProfile } = await supabase
          .from('profiles')
          .insert([{ id: user.id, full_name: user.user_metadata?.full_name || '', email: user.email }])
          .select()
          .single();
        
        if (newProfile) {
          setProfile(newProfile);
          setEditForm({
            full_name: newProfile.full_name || '',
            phone: newProfile.phone || ''
          });
        }
      }

      // Fetch stats
      const { data: orders } = await supabase
        .from('orders')
        .select('price')
        .eq('user_id', user.id);
      
      if (orders) {
        const total = orders.reduce((sum, o) => sum + (Number(o.price) || 0), 0);
        setStats({ totalOrders: orders.length, totalSpent: total });
      }
    }
  };

  useEffect(() => {
    fetchUserAndStats();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) fetchUserAndStats();
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setIsSaving(true);
    try {
      // 1. Update profiles table
      const { error: profileError } = await supabase
        .from('profiles')
        .upsert({
          id: user.id,
          full_name: editForm.full_name,
          phone: editForm.phone,
          updated_at: new Date().toISOString()
        });

      if (profileError) throw profileError;

      // 2. Update auth metadata
      const { error: authError } = await supabase.auth.updateUser({
        data: { full_name: editForm.full_name }
      });

      if (authError) throw authError;

      setSaveSuccess(true);
      await fetchUserAndStats();
      setTimeout(() => {
        setSaveSuccess(false);
        setIsEditModalOpen(false);
      }, 1500);
    } catch (error: any) {
      console.error("Error updating profile:", error);
      alert(error.message || "Failed to update profile");
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-brand-background pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-4 gap-10 items-start">
        {/* Sidebar: Profile Section */}
        <aside className="lg:col-span-1 space-y-8 lg:sticky lg:top-32">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-soft text-center overflow-hidden relative"
          >
            <div className="absolute top-0 left-0 w-full h-24 bg-brand-primary"></div>
            <div className="relative z-10">
              <div className="w-24 h-24 rounded-3xl bg-white border-4 border-white shadow-premium mx-auto mb-6 flex items-center justify-center font-display font-bold text-brand-primary text-3xl overflow-hidden">
                {profile?.avatar_url ? (
                  <img src={profile.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  user?.email?.charAt(0).toUpperCase() || 'U'
                )}
              </div>
              
              <div className="space-y-1 mb-6">
                <h3 className="text-xl font-display font-bold text-brand-primary truncate px-2">
                  {profile?.full_name || user?.user_metadata?.full_name || user?.email?.split('@')[0] || "User"}
                </h3>
                <p className="text-zinc-400 text-xs font-medium truncate px-4">
                  {user?.email}
                </p>
                {profile?.phone && (
                  <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-widest mt-1">
                    {profile.phone}
                  </p>
                )}
                <p className="text-zinc-300 text-[8px] font-bold uppercase tracking-widest mt-2">
                  Member since {new Date(user?.created_at || '').toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8 border-t border-zinc-50 pt-6">
                <div className="text-center">
                  <p className="text-2xl font-display font-bold text-brand-primary">{stats.totalOrders}</p>
                  <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest">Orders</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-display font-bold text-brand-primary">₹{stats.totalSpent}</p>
                  <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest">Spent</p>
                </div>
              </div>

              <div className="space-y-3">
                <button 
                  onClick={() => setIsEditModalOpen(true)}
                  className="w-full py-3 bg-zinc-50 text-brand-primary rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-zinc-100 transition-all flex items-center justify-center gap-2"
                >
                  <Settings size={14} /> Edit Profile
                </button>
                <button 
                  onClick={handleLogout}
                  className="w-full py-3 bg-red-50 text-red-600 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-red-100 transition-all flex items-center justify-center gap-2"
                >
                  <LogOut size={14} /> Logout
                </button>
              </div>
            </div>
          </motion.div>

          <div className="bg-brand-secondary/30 p-8 rounded-[2.5rem] border border-brand-secondary/20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-secondary/50 rounded-full blur-3xl -mr-16 -mt-16"></div>
            <h4 className="font-display font-bold text-brand-primary text-lg mb-2 relative z-10">Premium Member</h4>
            <p className="text-zinc-500 text-xs font-light mb-4 relative z-10">You have access to exclusive designs and faster delivery.</p>
            <Badge variant="primary" className="relative z-10">Active</Badge>
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {children}
        </div>
      </div>

      {/* Edit Profile Modal */}
      <AnimatePresence>
        {isEditModalOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEditModalOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-[3rem] shadow-premium z-[110] overflow-hidden"
            >
              <div className="p-10">
                <div className="flex justify-between items-center mb-10">
                  <h3 className="text-3xl font-display font-bold text-brand-primary">Edit Profile</h3>
                  <button onClick={() => setIsEditModalOpen(false)} className="p-3 hover:bg-zinc-50 rounded-2xl transition-all">
                    <X size={24} className="text-zinc-400" />
                  </button>
                </div>

                <form onSubmit={handleSaveProfile} className="space-y-8">
                  <div className="flex justify-center mb-10">
                    <div className="relative group">
                      <div className="w-32 h-32 rounded-[2.5rem] bg-zinc-50 border-4 border-white shadow-premium flex items-center justify-center font-display font-bold text-zinc-300 text-4xl overflow-hidden">
                        {profile?.avatar_url ? (
                          <img src={profile.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
                        ) : (
                          user?.email?.charAt(0).toUpperCase()
                        )}
                      </div>
                      <button type="button" className="absolute bottom-0 right-0 w-10 h-10 bg-brand-primary text-white rounded-xl flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
                        <Camera size={18} />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <Input 
                      label="Full Name" 
                      value={editForm.full_name}
                      onChange={(e) => setEditForm({...editForm, full_name: e.target.value})}
                      placeholder="Enter your full name"
                    />
                    <Input 
                      label="Email Address (Read-only)" 
                      value={user?.email || ''}
                      readOnly
                      className="bg-zinc-50 opacity-60 cursor-not-allowed"
                    />
                    <Input 
                      label="Phone Number" 
                      value={editForm.phone}
                      onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                      placeholder="Enter your 10-digit phone"
                    />
                  </div>

                  <div className="pt-4">
                    <Button 
                      type="submit" 
                      className="w-full py-5 text-lg" 
                      disabled={isSaving}
                    >
                      {isSaving ? (
                        <div className="flex items-center gap-3">
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <span>Saving Changes...</span>
                        </div>
                      ) : saveSuccess ? (
                        <div className="flex items-center gap-2">
                          <Check size={20} />
                          <span>Saved Successfully!</span>
                        </div>
                      ) : (
                        "Save Profile"
                      )}
                    </Button>
                  </div>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export const UserProfile = ({ section }: { section: string }) => {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({ total: 0, spent: 0 });
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      setIsLoading(true);
      const { data: { user: authUser } } = await supabase.auth.getUser();
      if (!authUser) return;
      setUser(authUser);

      // First get profile
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', authUser.id)
        .single();
      
      setProfile(profileData);

      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', authUser.id)
        .order('created_at', { ascending: false });

      if (data) {
        setOrders(data);
        const totalSpent = data.reduce((sum, o) => sum + (Number(o.price) || 0), 0);
        setStats({ total: data.length, spent: totalSpent });
      }
      setIsLoading(false);
    };

    fetchOrders();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-10 h-10 border-4 border-brand-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (section === 'profile') {
    return (
      <div className="space-y-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-10 rounded-[3rem] border border-zinc-100 shadow-soft"
        >
          <h3 className="text-3xl font-display font-bold text-brand-primary mb-8">Profile Information</h3>
          <div className="grid md:grid-cols-2 gap-10">
            <div className="space-y-6">
              <div>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">Full Name</p>
                <p className="text-xl font-display font-bold text-brand-primary">{profile?.full_name || user?.user_metadata?.full_name || 'Not set'}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">Email Address</p>
                <p className="text-xl font-display font-bold text-brand-primary">{user?.email}</p>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">Phone Number</p>
                <p className="text-xl font-display font-bold text-brand-primary">{profile?.phone || 'Not set'}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">Account Created</p>
                <p className="text-xl font-display font-bold text-brand-primary">
                  {new Date(user?.created_at || '').toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-brand-secondary/20 p-8 rounded-[2.5rem] border border-brand-secondary/10">
            <h4 className="font-display font-bold text-brand-primary text-xl mb-2">Order Summary</h4>
            <p className="text-zinc-500 text-sm font-light mb-6">You have placed {stats.total} orders with us.</p>
            <Button onClick={() => window.location.href = "/dashboard"} variant="primary" size="sm">View Orders</Button>
          </div>
          <div className="bg-zinc-50 p-8 rounded-[2.5rem] border border-zinc-100">
            <h4 className="font-display font-bold text-brand-primary text-xl mb-2">Need Help?</h4>
            <p className="text-zinc-500 text-sm font-light mb-6">Our support team is always here to assist you.</p>
            <Button onClick={() => window.location.href = "/contact-us"} className="bg-white text-brand-primary border-zinc-200" size="sm">Contact Us</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="grid md:grid-cols-2 gap-6">
        {[
          { label: 'Total Orders', value: stats.total.toString(), icon: Package, color: 'text-brand-600 bg-brand-50' },
          { label: 'Total Spent', value: `₹${stats.spent}`, icon: CreditCard, color: 'text-emerald-600 bg-emerald-50' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-soft hover:shadow-premium transition-all duration-500 group"
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${stat.color} group-hover:scale-110 transition-transform duration-500`}>
              <stat.icon size={20} strokeWidth={1.5} />
            </div>
            <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest mb-1">{stat.label}</p>
            <p className="text-3xl font-display font-bold text-brand-primary">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="bg-white rounded-[2.5rem] border border-zinc-100 shadow-soft overflow-hidden">
        <div className="p-8 border-b border-zinc-50 flex items-center justify-between">
          <h3 className="text-xl font-display font-bold text-brand-primary">My Orders</h3>
          <Badge variant="primary">{orders.length} Total</Badge>
        </div>
        
        {orders.length === 0 ? (
          <div className="p-20 text-center">
            <div className="w-20 h-20 bg-zinc-50 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-inner">
              <ShoppingBag size={32} className="text-zinc-300" />
            </div>
            <h3 className="text-2xl font-display font-bold text-brand-primary mb-2">No orders yet</h3>
            <p className="text-zinc-500 font-light mb-8">Your memories are waiting to be printed.</p>
            <button 
              onClick={() => window.location.href = "/shop"}
              className="px-8 py-4 bg-brand-primary text-white rounded-2xl font-bold shadow-xl shadow-zinc-900/20 hover:scale-105 transition-all"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-50/50">
                  <th className="p-6 font-bold text-zinc-400 uppercase text-[10px] tracking-[0.2em]">Order ID</th>
                  <th className="p-6 font-bold text-zinc-400 uppercase text-[10px] tracking-[0.2em]">Date</th>
                  <th className="p-6 font-bold text-zinc-400 uppercase text-[10px] tracking-[0.2em]">Items</th>
                  <th className="p-6 font-bold text-zinc-400 uppercase text-[10px] tracking-[0.2em]">Total</th>
                  <th className="p-6 font-bold text-zinc-400 uppercase text-[10px] tracking-[0.2em]">Payment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50">
                {orders.map((order) => (
                  <tr 
                    key={order.id} 
                    className="hover:bg-zinc-50/50 transition-colors group cursor-pointer"
                    onClick={() => setSelectedOrder(order)}
                  >
                    <td className="p-6">
                      <span className="font-mono font-bold text-brand-primary text-sm">#{order.order_id || order.id.substring(0, 8)}</span>
                    </td>
                    <td className="p-6">
                      <span className="text-zinc-500 text-sm font-medium">
                        {new Date(order.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                      </span>
                    </td>
                    <td className="p-6">
                      <span className="text-brand-primary font-bold text-sm truncate max-w-[200px] block">{order.product_name}</span>
                    </td>
                    <td className="p-6">
                      <span className="text-brand-primary font-bold text-sm">₹{order.price}</span>
                    </td>
                    <td className="p-6">
                      <Badge variant={order.payment_method === 'ONLINE' ? 'primary' : 'warning'} className="text-[9px]">
                        {order.payment_method}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="bg-brand-primary p-10 rounded-[3rem] shadow-premium text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-md">
            <h3 className="text-2xl font-display font-bold mb-2">Need Help with an Order?</h3>
            <p className="text-zinc-400 font-light leading-relaxed">Our support team is available 24/7 to help you with your memories.</p>
          </div>
          <button 
            onClick={() => alert("Support team will be with you shortly!")}
            className="px-10 py-5 bg-white text-brand-primary rounded-2xl font-bold hover:bg-brand-secondary/20 hover:text-white transition-all shadow-xl whitespace-nowrap"
          >
            Contact Support
          </button>
        </div>
      </div>

      {/* Order Details Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrder(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-[120]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-white rounded-[3rem] shadow-premium z-[130] overflow-hidden"
            >
              <div className="p-10">
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h3 className="text-3xl font-display font-bold text-brand-primary">Order Details</h3>
                    <p className="text-zinc-400 font-mono text-sm mt-1">#{selectedOrder.order_id || selectedOrder.id}</p>
                  </div>
                  <button onClick={() => setSelectedOrder(null)} className="p-3 hover:bg-zinc-50 rounded-2xl transition-all">
                    <X size={24} className="text-zinc-400" />
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <div className="aspect-square rounded-[2rem] overflow-hidden bg-zinc-50 border border-zinc-100 shadow-inner">
                      <img src={selectedOrder.photo_url} className="w-full h-full object-cover" alt="Order" />
                    </div>
                    <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
                      <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">Payment Status</p>
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${selectedOrder.payment_method === 'ONLINE' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                        <span className="font-bold text-brand-primary">{selectedOrder.payment_method === 'ONLINE' ? 'Paid' : 'Pending (COD)'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <div>
                      <h4 className="text-xl font-display font-bold text-brand-primary mb-4">{selectedOrder.product_name}</h4>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-zinc-400 text-sm">Quantity</span>
                          <span className="font-bold text-brand-primary">{selectedOrder.quantity}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-zinc-400 text-sm">Order Date</span>
                          <span className="font-bold text-brand-primary">
                            {new Date(selectedOrder.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                          </span>
                        </div>
                        <div className="flex justify-between items-center pt-4 border-t border-zinc-100">
                          <span className="text-zinc-400 text-sm">Total Price</span>
                          <span className="text-2xl font-display font-bold text-brand-primary">₹{selectedOrder.price}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h5 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Shipping Address</h5>
                      <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
                        <p className="text-sm text-zinc-600 leading-relaxed">{selectedOrder.address}</p>
                      </div>
                    </div>

                    <Button 
                      className="w-full" 
                      onClick={() => alert("Tracking feature coming soon!")}
                    >
                      Track Order
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
