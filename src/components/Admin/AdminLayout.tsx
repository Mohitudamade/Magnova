import { ReactNode, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  Bell, 
  Search, 
  TrendingUp, 
  DollarSign, 
  ShoppingBag, 
  ArrowUpRight,
  Filter,
  MoreVertical,
  Plus,
  Tag,
  Truck,
  Percent,
  Trash2
} from 'lucide-react';
import { Badge } from '../UI';

interface AdminLayoutProps {
  children: ReactNode;
}

export const AdminLayout = ({ children }: AdminLayoutProps) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('Dashboard');

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'Orders', icon: ShoppingBag, badge: '12' },
    { name: 'Products', icon: Package },
    { name: 'Customers', icon: Users },
    { name: 'Coupons', icon: Tag },
    { name: 'Shipping', icon: Truck },
    { name: 'Tax Settings', icon: Percent },
    { name: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 flex">
      {/* Sidebar */}
      <AnimatePresence mode="wait">
        {isSidebarOpen && (
          <motion.aside
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            className="w-72 bg-white border-r border-zinc-100 flex flex-col sticky top-0 h-screen z-50"
          >
            <div className="p-8 border-b border-zinc-50 flex items-center justify-between">
              <span className="font-display font-bold text-2xl tracking-widest text-brand-primary uppercase">MAGNOVA</span>
              <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 hover:bg-zinc-50 rounded-xl transition-colors">
                <X size={20} className="text-zinc-400" />
              </button>
            </div>

            <nav className="flex-1 p-6 space-y-2 overflow-y-auto custom-scrollbar">
              {menuItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => setActiveTab(item.name)}
                  className={`
                    w-full flex items-center justify-between p-4 rounded-2xl transition-all duration-300 group
                    ${activeTab === item.name 
                      ? 'bg-brand-primary text-white shadow-xl shadow-zinc-900/20' 
                      : 'text-zinc-500 hover:bg-zinc-100 hover:text-brand-primary'
                    }
                  `}
                >
                  <div className="flex items-center gap-4">
                    <item.icon size={20} strokeWidth={activeTab === item.name ? 2 : 1.5} />
                    <span className="font-medium tracking-wide">{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className={`
                      px-2 py-0.5 rounded-full text-[10px] font-bold
                      ${activeTab === item.name ? 'bg-white/20 text-white' : 'bg-brand-secondary/20 text-brand-primary'}
                    `}>
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}
            </nav>

            <div className="p-6 border-t border-zinc-50">
              <button className="w-full flex items-center gap-4 p-4 text-red-500 hover:bg-red-50 rounded-2xl transition-all duration-300 group">
                <LogOut size={20} className="group-hover:translate-x-1 transition-transform" />
                <span className="font-medium tracking-wide">Logout</span>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-24 bg-white/80 backdrop-blur-xl border-b border-zinc-100 sticky top-0 z-40 px-8 flex items-center justify-between">
          <div className="flex items-center gap-6">
            {!isSidebarOpen && (
              <button onClick={() => setIsSidebarOpen(true)} className="p-3 bg-brand-primary text-white rounded-2xl shadow-xl shadow-zinc-900/20 hover:bg-brand-button-hover transition-all">
                <Menu size={20} />
              </button>
            )}
            <div className="relative hidden md:block group">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-brand-primary transition-colors" />
              <input 
                type="text" 
                placeholder="Search anything..." 
                className="pl-12 pr-6 py-3 bg-zinc-50 border border-zinc-100 rounded-2xl outline-none focus:bg-white focus:border-brand-primary/20 focus:ring-4 focus:ring-brand-primary/10 transition-all w-80 font-medium text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-3 hover:bg-zinc-50 rounded-2xl transition-all relative group">
              <Bell size={20} className="text-zinc-400 group-hover:text-brand-primary transition-colors" />
              <span className="absolute top-3 right-3 w-2 h-2 bg-brand-primary rounded-full border-2 border-white"></span>
            </button>
            <div className="h-10 w-[1px] bg-zinc-100 mx-2"></div>
            <div className="flex items-center gap-4 pl-2 group cursor-pointer">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-brand-primary">Admin User</p>
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Super Admin</p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-brand-secondary/20 border-2 border-white shadow-soft flex items-center justify-center font-display font-bold text-brand-primary text-lg group-hover:scale-105 transition-transform">
                A
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
};

export const AdminDashboard = () => {
  const [activeSubTab, setActiveSubTab] = useState('Overview');

  const stats = [
    { name: 'Total Revenue', value: '₹1,24,500', trend: '+12.5%', icon: DollarSign, color: 'text-emerald-600 bg-emerald-50' },
    { name: 'Total Orders', value: '1,240', trend: '+8.2%', icon: ShoppingBag, color: 'text-brand-600 bg-brand-50' },
    { name: 'Active Customers', value: '842', trend: '+5.4%', icon: Users, color: 'text-blue-600 bg-blue-50' },
    { name: 'Conversion Rate', value: '3.2%', trend: '-1.2%', icon: TrendingUp, color: 'text-purple-600 bg-purple-50' },
  ];

  const recentOrders = [
    { id: '#ORD-7241', customer: 'Riya Sharma', product: 'Spotify Magnet', amount: '₹169', status: 'Paid', date: '2 mins ago' },
    { id: '#ORD-7240', customer: 'Aman Verma', product: 'Mini Square Magnet', amount: '₹99', status: 'Shipped', date: '15 mins ago' },
    { id: '#ORD-7239', customer: 'Priya Patel', product: 'Polaroid Print', amount: '₹49', status: 'Delivered', date: '1 hour ago' },
    { id: '#ORD-7238', customer: 'Rahul Gupta', product: 'Heart Shape Magnet', amount: '₹179', status: 'Pending', date: '3 hours ago' },
  ];

  const products = [
    { id: 'P-101', name: 'Classic Square Magnet', category: 'Magnets', price: '₹149', stock: 450, status: 'Active' },
    { id: 'P-102', name: 'Spotify Memory Magnet', category: 'Special', price: '₹169', stock: 120, status: 'Active' },
    { id: 'P-103', name: '3-Photo Strip', category: 'Strips', price: '₹99', stock: 85, status: 'Low Stock' },
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-display font-bold text-brand-primary mb-2">Admin Control Center</h1>
          <p className="text-zinc-500 font-light">Manage your premium keepsake business with precision.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-6 py-3 bg-white border border-zinc-200 text-zinc-600 rounded-2xl font-medium hover:bg-zinc-50 transition-all flex items-center gap-2">
            <Filter size={18} /> Filter
          </button>
          <button className="px-6 py-3 bg-brand-primary text-white rounded-2xl font-medium hover:bg-brand-button-hover shadow-xl shadow-zinc-900/20 transition-all flex items-center gap-2">
            <Plus size={18} /> Add New
          </button>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex gap-8 border-b border-zinc-100">
        {['Overview', 'Products', 'Coupons', 'Shipping'].map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveSubTab(tab)}
            className={`pb-4 text-sm font-bold uppercase tracking-widest transition-all relative ${activeSubTab === tab ? 'text-brand-primary' : 'text-zinc-400 hover:text-zinc-600'}`}
          >
            {tab}
            {activeSubTab === tab && (
              <motion.div layoutId="adminSubTab" className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-primary" />
            )}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeSubTab === 'Overview' && (
          <motion.div 
            key="overview"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-10"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <div key={stat.name} className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-soft hover:shadow-premium transition-all duration-500 group">
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform duration-500`}>
                      <stat.icon size={24} strokeWidth={1.5} />
                    </div>
                    <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg ${stat.trend.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                      {stat.trend} <ArrowUpRight size={12} className={stat.trend.startsWith('-') ? 'rotate-90' : ''} />
                    </div>
                  </div>
                  <p className="text-zinc-500 text-sm font-medium uppercase tracking-widest mb-1">{stat.name}</p>
                  <p className="text-3xl font-display font-bold text-brand-primary">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Recent Orders Table */}
            <div className="bg-white rounded-[2.5rem] border border-zinc-100 shadow-soft overflow-hidden">
              <div className="p-8 border-b border-zinc-50 flex items-center justify-between">
                <h3 className="text-xl font-display font-bold text-brand-primary">Recent Orders</h3>
                <button className="text-brand-primary font-bold text-sm hover:text-brand-primary/80 transition-colors">View All Orders</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-zinc-50/50">
                      <th className="p-6 font-bold text-zinc-400 uppercase text-[10px] tracking-[0.2em]">Order ID</th>
                      <th className="p-6 font-bold text-zinc-400 uppercase text-[10px] tracking-[0.2em]">Customer</th>
                      <th className="p-6 font-bold text-zinc-400 uppercase text-[10px] tracking-[0.2em]">Product</th>
                      <th className="p-6 font-bold text-zinc-400 uppercase text-[10px] tracking-[0.2em]">Amount</th>
                      <th className="p-6 font-bold text-zinc-400 uppercase text-[10px] tracking-[0.2em]">Status</th>
                      <th className="p-6 font-bold text-zinc-400 uppercase text-[10px] tracking-[0.2em]">Date</th>
                      <th className="p-6 font-bold text-zinc-400 uppercase text-[10px] tracking-[0.2em]"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-50">
                    {recentOrders.map((order) => (
                      <tr key={order.id} className="group hover:bg-zinc-50/50 transition-colors">
                        <td className="p-6 font-mono text-sm font-bold text-brand-primary">{order.id}</td>
                        <td className="p-6">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center font-bold text-zinc-500 text-xs">
                              {order.customer.charAt(0)}
                            </div>
                            <span className="font-medium text-brand-primary">{order.customer}</span>
                          </div>
                        </td>
                        <td className="p-6 text-zinc-500 font-medium">{order.product}</td>
                        <td className="p-6 font-bold text-brand-primary">{order.amount}</td>
                        <td className="p-6">
                          <Badge variant={
                            order.status === 'Paid' ? 'success' : 
                            order.status === 'Shipped' ? 'primary' : 
                            order.status === 'Delivered' ? 'secondary' : 'warning'
                          }>
                            {order.status}
                          </Badge>
                        </td>
                        <td className="p-6 text-zinc-400 text-sm">{order.date}</td>
                        <td className="p-6 text-right">
                          <button className="p-2 hover:bg-zinc-100 rounded-xl transition-colors text-zinc-400 hover:text-brand-primary">
                            <MoreVertical size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {activeSubTab === 'Products' && (
          <motion.div 
            key="products"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white rounded-[2.5rem] border border-zinc-100 shadow-soft overflow-hidden"
          >
            <div className="p-8 border-b border-zinc-50 flex items-center justify-between">
              <h3 className="text-xl font-display font-bold text-brand-primary">Product Inventory</h3>
              <div className="flex gap-4">
                <button className="p-2 hover:bg-zinc-50 rounded-xl transition-all text-zinc-400 hover:text-brand-primary border border-zinc-100">
                  <Search size={18} />
                </button>
                <button className="p-2 hover:bg-zinc-50 rounded-xl transition-all text-zinc-400 hover:text-brand-primary border border-zinc-100">
                  <Filter size={18} />
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-zinc-50/50">
                    <th className="p-6 font-bold text-zinc-400 uppercase text-[10px] tracking-[0.2em]">ID</th>
                    <th className="p-6 font-bold text-zinc-400 uppercase text-[10px] tracking-[0.2em]">Product</th>
                    <th className="p-6 font-bold text-zinc-400 uppercase text-[10px] tracking-[0.2em]">Category</th>
                    <th className="p-6 font-bold text-zinc-400 uppercase text-[10px] tracking-[0.2em]">Price</th>
                    <th className="p-6 font-bold text-zinc-400 uppercase text-[10px] tracking-[0.2em]">Stock</th>
                    <th className="p-6 font-bold text-zinc-400 uppercase text-[10px] tracking-[0.2em]">Status</th>
                    <th className="p-6 font-bold text-zinc-400 uppercase text-[10px] tracking-[0.2em]"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-50">
                  {products.map((product) => (
                    <tr key={product.id} className="group hover:bg-zinc-50/50 transition-colors">
                      <td className="p-6 font-mono text-xs font-bold text-zinc-400">{product.id}</td>
                      <td className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-zinc-50 border border-zinc-100 overflow-hidden">
                            <img src="https://picsum.photos/seed/magnet/100/100" className="w-full h-full object-cover" alt={product.name} />
                          </div>
                          <span className="font-bold text-brand-primary">{product.name}</span>
                        </div>
                      </td>
                      <td className="p-6 text-zinc-500 font-medium">{product.category}</td>
                      <td className="p-6 font-bold text-brand-primary">{product.price}</td>
                      <td className="p-6">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${product.stock < 100 ? 'bg-amber-500' : 'bg-emerald-500'}`}></div>
                          <span className="font-medium text-zinc-600">{product.stock} units</span>
                        </div>
                      </td>
                      <td className="p-6">
                        <Badge variant={product.status === 'Active' ? 'success' : 'warning'}>{product.status}</Badge>
                      </td>
                      <td className="p-6 text-right">
                        <button className="px-4 py-2 bg-zinc-50 text-zinc-600 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-brand-primary hover:text-white transition-all">
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {activeSubTab === 'Coupons' && (
          <motion.div 
            key="coupons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid md:grid-cols-2 gap-8"
          >
            {[
              { code: 'FIRST10', discount: '10% OFF', usage: '1.2k times', status: 'Active', color: 'bg-emerald-50 text-emerald-600' },
              { code: 'LOVE20', discount: '₹200 OFF', usage: '450 times', status: 'Active', color: 'bg-brand-50 text-brand-600' },
              { code: 'FESTIVE50', discount: '50% OFF', usage: '0 times', status: 'Scheduled', color: 'bg-blue-50 text-blue-600' },
            ].map(coupon => (
              <div key={coupon.code} className="bg-white p-8 rounded-[2.5rem] border border-zinc-100 shadow-soft hover:shadow-premium transition-all duration-500 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-zinc-50 rounded-full blur-3xl -mr-16 -mt-16"></div>
                <div className="flex justify-between items-start mb-8 relative z-10">
                  <div className={`px-4 py-2 rounded-xl font-mono font-bold text-lg ${coupon.color}`}>
                    {coupon.code}
                  </div>
                  <Badge variant={coupon.status === 'Active' ? 'success' : 'primary'}>{coupon.status}</Badge>
                </div>
                <div className="space-y-2 relative z-10">
                  <p className="text-2xl font-display font-bold text-zinc-900">{coupon.discount}</p>
                  <p className="text-zinc-400 text-sm font-light">Used {coupon.usage} so far</p>
                </div>
                <div className="mt-8 pt-8 border-t border-zinc-50 flex justify-between items-center relative z-10">
                  <button className="text-zinc-400 hover:text-zinc-900 transition-colors font-bold text-xs uppercase tracking-widest">Edit Details</button>
                  <button className="p-2 hover:bg-red-50 text-zinc-300 hover:text-red-500 rounded-xl transition-all">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
            <button className="border-2 border-dashed border-zinc-200 rounded-[2.5rem] p-8 flex flex-col items-center justify-center gap-4 text-zinc-400 hover:border-brand-300 hover:text-brand-600 hover:bg-brand-50/10 transition-all group">
              <div className="w-16 h-16 bg-zinc-50 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Plus size={32} strokeWidth={1.5} />
              </div>
              <span className="font-bold uppercase tracking-widest text-xs">Create New Coupon</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
