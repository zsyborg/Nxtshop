"use client";
import React, { useState } from 'react';
import { ArrowLeft, Bell, Plus, Trash2, Edit } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { toast } from '../hooks/use-toast';
import { Toaster } from '../components/ui/toaster';

const AlertsPage = () => {
  // const navigate = useNavigate();
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      product: "Britannia Bread 400g",
      targetPrice: 40,
      currentPrice: 45,
      platform: "Any",
      active: true
    },
    {
      id: 2,
      product: "Mother Dairy Milk 1L",
      targetPrice: 60,
      currentPrice: 63,
      platform: "Blinkit",
      active: true
    }
  ]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newAlert, setNewAlert] = useState({ product: '', targetPrice: '', platform: 'Any' });
  const [notificationMethod, setNotificationMethod] = useState('ui');
  const [showSignup, setShowSignup] = useState(false);

  const handleCreateAlert = (e) => {
    e.preventDefault();
    if (!newAlert.product || !newAlert.targetPrice) {
      toast({
        title: "Missing information",
        description: "Please fill all fields",
        variant: "destructive"
      });
      return;
    }

    const alert = {
      id: Date.now(),
      product: newAlert.product,
      targetPrice: parseFloat(newAlert.targetPrice),
      currentPrice: parseFloat(newAlert.targetPrice) + 10,
      platform: newAlert.platform,
      active: true
    };

    setAlerts([alert, ...alerts]);
    setNewAlert({ product: '', targetPrice: '', platform: 'Any' });
    setIsDialogOpen(false);
    
    toast({
      title: "Alert created!",
      description: `We'll notify you when ${alert.product} reaches ₹${alert.targetPrice}`
    });
  };

  const handleDeleteAlert = (id) => {
    setAlerts(alerts.filter(a => a.id !== id));
    toast({
      title: "Alert deleted",
      description: "Price alert has been removed"
    });
  };

  const handleNotificationChange = (method) => {
    setNotificationMethod(method);
    if (method !== 'ui') {
      setShowSignup(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      <Toaster />
      
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
          <button
            // onClick={() => navigate('/')}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-gray-700" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Price Drop Alerts</h1>
            <p className="text-sm text-gray-500">Never miss a deal again</p>
          </div>
        </div>
      </header>

      {/* Notification Settings */}
      <section className="px-4 py-6 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <h3 className="font-semibold text-gray-900 mb-3">Get notified via:</h3>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => handleNotificationChange('ui')}
              className={`px-4 py-2 rounded-xl font-medium transition-colors ${
                notificationMethod === 'ui'
                  ? 'bg-[#FBC02D] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              In-App Notifications
            </button>
            <button
              onClick={() => handleNotificationChange('whatsapp')}
              className={`px-4 py-2 rounded-xl font-medium transition-colors ${
                notificationMethod === 'whatsapp'
                  ? 'bg-[#FBC02D] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              WhatsApp
            </button>
            <button
              onClick={() => handleNotificationChange('email')}
              className={`px-4 py-2 rounded-xl font-medium transition-colors ${
                notificationMethod === 'email'
                  ? 'bg-[#FBC02D] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Email
            </button>
          </div>
          {showSignup && notificationMethod !== 'ui' && (
            <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-xl">
              <p className="text-sm text-blue-900 font-medium">
                Sign up to receive alerts via {notificationMethod === 'whatsapp' ? 'WhatsApp' : 'Email'}
              </p>
              <Button
                onClick={() => toast({ title: "Sign up", description: "Feature coming soon!" })}
                className="mt-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl"
              >
                Sign Up Now
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Active Alerts */}
      <section className="px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900">Active Alerts ({alerts.length})</h3>
            <Button
              onClick={() => setIsDialogOpen(true)}
              className="bg-[#FBC02D] hover:bg-[#F9A825] text-white rounded-xl"
            >
              <Plus className="w-5 h-5 mr-2" />
              Create Alert
            </Button>
          </div>

          {alerts.length === 0 ? (
            <Card className="p-12 text-center">
              <Bell className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <h4 className="text-lg font-semibold text-gray-900 mb-2">No alerts yet</h4>
              <p className="text-gray-500 mb-6">Create your first price alert and save money!</p>
              <Button
                onClick={() => setIsDialogOpen(true)}
                className="bg-[#FBC02D] hover:bg-[#F9A825] text-white rounded-xl"
              >
                <Plus className="w-5 h-5 mr-2" />
                Create Alert
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {alerts.map((alert) => (
                <Card key={alert.id} className="border-2 border-gray-100 hover:border-[#FBC02D] transition-colors">
                  <CardContent className="p-5 space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 mb-1">{alert.product}</h4>
                        <Badge variant="secondary" className="text-xs">{alert.platform}</Badge>
                      </div>
                      <button
                        onClick={() => handleDeleteAlert(alert.id)}
                        className="p-2 hover:bg-red-50 rounded-lg text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Target Price:</span>
                        <span className="font-bold text-green-600">₹{alert.targetPrice}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Current Price:</span>
                        <span className="font-bold text-gray-900">₹{alert.currentPrice}</span>
                      </div>
                      {alert.currentPrice <= alert.targetPrice ? (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
                          <p className="text-sm font-semibold text-green-700">🎉 Target reached!</p>
                        </div>
                      ) : (
                        <div className="bg-gray-50 rounded-lg p-3 text-center">
                          <p className="text-xs text-gray-600">₹{alert.currentPrice - alert.targetPrice} away from target</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Create Alert Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl">Create Price Alert</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCreateAlert} className="space-y-4 mt-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Product Name</label>
              <Input
                type="text"
                placeholder="e.g., Britannia Bread 400g"
                value={newAlert.product}
                onChange={(e) => setNewAlert({ ...newAlert, product: e.target.value })}
                className="h-12 rounded-xl"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Target Price (₹)</label>
              <Input
                type="number"
                placeholder="e.g., 40"
                value={newAlert.targetPrice}
                onChange={(e) => setNewAlert({ ...newAlert, targetPrice: e.target.value })}
                className="h-12 rounded-xl"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">Platform</label>
              <select
                value={newAlert.platform}
                onChange={(e) => setNewAlert({ ...newAlert, platform: e.target.value })}
                className="w-full h-12 px-4 border border-gray-300 rounded-xl"
              >
                <option>Any</option>
                <option>Blinkit</option>
                <option>Zepto</option>
                <option>Amazon</option>
                <option>BigBasket</option>
              </select>
            </div>
            <Button
              type="submit"
              className="w-full h-12 bg-[#FBC02D] hover:bg-[#F9A825] text-white font-semibold rounded-xl"
            >
              Create Alert
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AlertsPage;